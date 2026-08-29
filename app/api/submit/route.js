import { NextResponse } from "next/server";
import {
  getSheetsClient,
  isSheetsConfigured,
  RESPONSES_TAB,
  SHEET_ID,
} from "@/lib/sheets";

export async function POST(request) {
  const { name, category, note, awesomeScore, improvement } =
    await request.json();

  if (!name) {
    return NextResponse.json({ error: "Missing name" }, { status: 400 });
  }

  if (!isSheetsConfigured()) {
    console.log("[demo mode] response not saved to a sheet:", {
      name,
      category,
      note,
      awesomeScore,
      improvement,
    });
    return NextResponse.json({ ok: true, demo: true });
  }

  const sheets = await getSheetsClient();
  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: `${RESPONSES_TAB}!A:F`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [new Date().toISOString(), name, category, note, awesomeScore, improvement],
      ],
    },
  });

  return NextResponse.json({ ok: true });
}
