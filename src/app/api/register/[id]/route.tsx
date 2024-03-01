import prisma from "@/app/libs/prismadb";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  try {
    const { id } = params;

    const adminData = await prisma.admin.findUnique({
      where: {
        adminId: id,
      },
    });

    if (!adminData) {
      return NextResponse.json({ message: "Admin Not Found" }, { status: 404 });
    }

    return NextResponse.json(adminData);
  } catch (err) {
    return NextResponse.json(
      { message: "Error Retrieving Data", err },
      { status: 500 }
    );
  }
};

export const PATCH = async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  try {
    const adminData = await request.json();
    const { firstName, lastName, username, email, password } = adminData;

    const { id } = params;

    const updateAdmin = await prisma.admin.update({
      where: {
        adminId: id,
      },
      data: {
        firstName,
        lastName,
        username,
        email,
        password,
        lastLogin: new Date(),
      },
    });

    if (!updateAdmin) {
      return NextResponse.json(updateAdmin);
    }

    return NextResponse.json(updateAdmin);
  } catch (err) {
    return NextResponse.json(
      { message: "Error Posting Data to Database", err },
      { status: 500 }
    );
  }
};

export const DELETE = async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  try {
    const { id } = params;

    await prisma.admin.delete({
      where: {
        adminId: id,
      },
    });

    return NextResponse.json("adminData Deleted");
  } catch (err) {
    return NextResponse.json(
      { message: "Error Deleting Data", err },
      { status: 500 }
    );
  }
};
