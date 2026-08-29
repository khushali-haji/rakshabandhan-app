import { NextResponse } from "next/server";
import {
  columnIndex,
  getSheetsClient,
  isSheetsConfigured,
  PEOPLE_TAB,
  SHEET_ID,
} from "@/lib/sheets";
import { bestNameDistance } from "@/lib/match";
import { people as demoPeople } from "@/app/rakhi-data";

// status: "exact" (proceed), "close" (probably a typo), "none" (not on the list)
// On "exact", also returns `language` so the app can switch the UI's static
// copy (starting from the password screen) before the passcode is even checked.
export async function POST(request) {
  const { name } = await request.json();

  if (!name || !name.trim()) {
    return NextResponse.json({ status: "none" });
  }

  if (!isSheetsConfigured()) {
    return NextResponse.json({
      status: "exact",
      language: demoPeople.demo.language,
      demoMode: true,
    });
  }

  const sheets = await getSheetsClient();
  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${PEOPLE_TAB}!A:Z`,
  });

  const [header, ...rows] = data.values || [];
  if (!header) {
    return NextResponse.json({ status: "none" });
  }

  const col = columnIndex(header);
  const trimmed = name.trim().toLowerCase();
  const exactRow = rows.find(
    (row) => (row[col["person"]] || "").trim().toLowerCase() === trimmed
  );
  if (exactRow) {
    return NextResponse.json({
      status: "exact",
      language: exactRow[col["language"]] || "English",
      demoMode: false,
    });
  }

  const names = rows.map((row) => row[col["person"]]).filter(Boolean);
  const distance = bestNameDistance(name, names);
  if (distance <= 2) {
    return NextResponse.json({ status: "close" });
  }
  return NextResponse.json({ status: "none" });
}
