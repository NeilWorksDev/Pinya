
import prisma from "@/app/libs/prismadb";
import { NextRequest, NextResponse } from "next/server";
import { NextApiRequest, NextApiResponse } from 'next';

export async function POST(request: NextRequest) {
  try {
    const adminreg = await request.json();
    const { firstName, lastName, username, email, password, fileUrl, imgKey} = adminreg;

    const newAdmin = await prisma.admin.create({
      data: {
        firstName,
        lastName,
        username,
        email,
        password,
        fileUrl,
        lastLogin: new Date(),
        imgKey,
      },
    });

    return NextResponse.json(newAdmin);

  } catch (err) {
    return NextResponse.json(
      { message: "Error Registering New Admin", err },
      { status: 500 }
    );
  }
};

export const PATCH = async (request: { json: () => any }) => {
  try {
    const adminData = await request.json();
    const { fileUrl, imgKey} = adminData; 

    const verifyArtist = await prisma.admin.update({
      where: {
        username: adminData.username
      },
      data: {
        fileUrl,
        imgKey
      },
    });
    return NextResponse.json(verifyArtist);
  } catch (err) {
    return NextResponse.json(
      { message: "Error verification", err },
      { status: 500 }
    );
  }
};


export const GET = async () => {
  try {
    const adminData = await prisma.admin.findMany({
      where: {
        deleted: false,
      },
    });
    return NextResponse.json(adminData);
  } catch (err) {
    return NextResponse.json(
      { message: "Error Retrieving Data", err },
      { status: 500 }
    );
  }
};