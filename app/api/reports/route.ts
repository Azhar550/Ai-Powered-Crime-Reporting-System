import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    // Check if user is authenticated
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch all reports for admin dashboard
    const reports = await prisma.report.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(reports);
  } catch (error: any) {
    console.error("Fetch reports error:", error);
    if (error.code === "P1001") {
      return NextResponse.json({ error: "Cannot connect to database" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to fetch reports" }, { status: 500 });
  } finally {
    if (process.env.VERCEL) await prisma.$disconnect();
  }
}
