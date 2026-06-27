import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { ReportStatus } from "@prisma/client";
import { sendStatusUpdateEmail } from "@/lib/email";

export async function PATCH(
  request: Request,
  { params }: { params: { reportId: string } }
) {
  try {
    // Check if user is authenticated
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { reportId } = params;
    const { status } = await request.json();

    // Validate status
    if (!Object.values(ReportStatus).includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    // Fetch the current report to get old status and user email
    const currentReport = await prisma.report.findUnique({
      where: { id: reportId },
    });

    if (!currentReport) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    const oldStatus = currentReport.status;

    // Don't send email if status is not changing
    if (oldStatus === status) {
      return NextResponse.json(
        { message: "Status is already at this value" },
        { status: 200 }
      );
    }

    // Update report status
    const updatedReport = await prisma.report.update({
      where: { id: reportId },
      data: { status },
    });

    // Send status update email asynchronously (don't wait for it)
    if (currentReport.userEmail) {
      sendStatusUpdateEmail(
        currentReport.userEmail,
        currentReport.title, // Using title as fallback if userName not available
        currentReport.reportId,
        currentReport.title,
        oldStatus,
        status
      ).then((success) => {
        if (success) {
          // Track that we sent an email for this status
          const statusEmailsSent = currentReport.statusEmailsSent as any || {};
          statusEmailsSent[status] = new Date().toISOString();
          
          prisma.report.update({
            where: { id: reportId },
            data: { statusEmailsSent },
          }).catch((err) => console.error("Failed to update statusEmailsSent:", err));
        }
      });
    }

    return NextResponse.json(updatedReport);
  } catch (error: any) {
    console.error("Update report error:", error);
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }
    if (error.code === "P1001") {
      return NextResponse.json({ error: "Cannot connect to database" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to update report" }, { status: 500 });
  } finally {
    if (process.env.VERCEL) await prisma.$disconnect();
  }
}
