import { NextResponse } from "next/server";

const SHEET_ID = "1QUEuL86soUeJThQMXzJAnPK3mRlesp14m8a-KApIl6Y";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sheetName = searchParams.get("sheet") || "Sheet1";

  try {
    const url = `https://opensheet.elk.sh/${SHEET_ID}/${encodeURIComponent(sheetName)}`;
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // 缓存 1 小时
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch sheet data: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching Google Sheet data:", error);
    return NextResponse.json(
      { error: "Failed to fetch sheet data" },
      { status: 500 }
    );
  }
}
