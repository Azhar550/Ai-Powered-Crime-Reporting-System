
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
	try {
		const { name, email, password, role } = await request.json();

		// Basic validation
		if (!email || !password || !name) {
			return NextResponse.json(
				{ error: "Missing required fields" },
				{ status: 400 }
			);
		}

		// Check if email is already registered
		const existingUser = await prisma.user.findUnique({ where: { email } });

		if (existingUser) {
			return NextResponse.json(
				{ error: "Email already in use" },
				{ status: 400 }
			);
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(password, 10);

		// Create user
		const user = await prisma.user.create({
			data: {
				email,
				name,
				password: hashedPassword,
				role: (role as string) || "USER",
			},
		});

		// Remove password from response
		const { password: _pw, ...userWithoutPassword } = user;

		return NextResponse.json(userWithoutPassword, { status: 201 });
	} catch (error: any) {
		const err = error as Error;
		console.error("Signup error:", err?.message ?? error);
		return NextResponse.json({ error: "Error creating user" }, { status: 500 });
	}
}

