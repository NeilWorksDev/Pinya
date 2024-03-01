import prisma from "@/app/libs/prismadb";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: { json: () => any }) => {
  try {
    const adminreg = await request.json();
    const { firstName, lastName, username, email, password } = adminreg;

    const newAdmin = await prisma.admin.create({
      data: {
        firstName,
        lastName,
        username,
        email,
        password,
        lastLogin: new Date(),
      },
    });
    return NextResponse.json(newAdmin);
  } catch (err) {
    console.error("Error creating admin:", err);
    return NextResponse.json(
      { message: "Error Posting Data to Database", err },
      { status: 500 }
    );
  }
};

export const GET = async () => {
  try {
    const adminData = await prisma.admin.findMany({});
    return NextResponse.json(adminData);
  } catch (err) {
    return NextResponse.json(
      { message: "Error Retrieving Data", err },
      { status: 500 }
    );
  }
};
