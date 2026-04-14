import connectDB from "@/lib/databaseConnection";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // 🧠 Step 1: Connect to DB
    await connectDB();

    // 🧠 Step 2: Get request body
    const { name, email, password } = await request.json();

    // 🧠 Step 3: Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "Invalid email format" },
        { status: 400 }
      );
    }

    // Password validation
    if (password.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    // 🧠 Step 4: Normalize email (important)
    const normalizedEmail = email.toLowerCase();

    // 🧠 Step 5: Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    // 🧠 Step 6: Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🧠 Step 7: Create new user
    const newUser = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role: "user", // default role
    });

    // 🧠 Step 8: Remove password before sending response
    const { password: _, ...safeUser } = newUser.toObject();

    // 🧠 Step 9: Send response
    return NextResponse.json(
      {
        message: "User registered successfully",
        user: safeUser,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}