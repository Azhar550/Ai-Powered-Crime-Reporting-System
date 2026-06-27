import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { sendReportConfirmationEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const {
      reportId,
      type,
      specificType,
      title,
      description,
      location,
      latitude,
      longitude,
      image,
      status,
    } = await request.json();

    // Basic validation
    const missing: string[] = [];
    if (!reportId) missing.push("reportId");
    if (!type) missing.push("type");
    if (!title) missing.push("title");
    if (!description) missing.push("description");
    if (missing.length > 0) {
      return NextResponse.json({ error: `Missing required fields: ${missing.join(", ")}` }, { status: 400 });
    }

    // Get user email and ID from session
    const userEmail = session.user.email || "";
    const userName = session.user.name || "User";
    
    // Fetch user from database to get the ID
    const user = await prisma.user.findUnique({
      where: { email: userEmail },
    });

    const report = await prisma.report.create({
      data: {
        reportId,
        type: type as any,
        title,
        description,
        reportType: specificType || "",
        location: location || null,
        latitude: latitude || null,
        longitude: longitude || null,
        image: image || null,
        status: (status || "PENDING") as any,
        userEmail: userEmail,
        userId: user?.id || null,
      },
    });

    // Send confirmation email asynchronously (don't wait for it)
    sendReportConfirmationEmail(
      userEmail,
      userName,
      reportId,
      title,
      description,
      type
    ).then((success) => {
      if (success) {
        // Update the emailSent flag in database
        prisma.report.update({
          where: { id: report.id },
          data: { emailSent: true },
        }).catch((err) => console.error("Failed to update emailSent flag:", err));
      }
    });

    return NextResponse.json(report, { status: 201 });
  } catch (error: unknown) {
    const err = error as Error & { code?: string };
    console.error("Create report error:", err?.message ?? error);
    
    if (err?.code === "P1001") {
      return NextResponse.json({ error: "Cannot connect to database" }, { status: 503 });
    }
    if (err?.code === "P2002") {
      return NextResponse.json({ error: "Report ID already exists" }, { status: 400 });
    }
    
    // In development, return the actual error message for debugging
    const isDev = process.env.NODE_ENV === "development";
    const errorMsg = isDev ? (err?.message ?? "Unknown error") : "Failed to create report";
    
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  } finally {
    if (process.env.VERCEL) await prisma.$disconnect();
  }
}

