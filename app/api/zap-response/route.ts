import { NextResponse } from "next/server";

let latestResponse: any = null;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    latestResponse = body;

    console.log("Received from Zapier:", body);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(latestResponse || {});
}