import { NextResponse } from "next/server";
import {
  columnIndex,
  getSheetsClient,
  isSheetsConfigured,
  PEOPLE_TAB,
  SHEET_ID,
} from "@/lib/sheets";
import { people as demoPeople } from "@/app/rakhi-data";
import { formatPersonName, personMatches } from "@/lib/match";

export async function POST(request) {
  const { name, passcode } = await request.json();

  if (!name || !passcode) {
    return NextResponse.json(
      { error: "Missing name or passcode" },
      { status: 400 }
    );
  }

  if (!isSheetsConfigured()) {
    const demo = demoPeople.demo;
    if (passcode.trim() === demo.password) {
      return NextResponse.json({
        name: demo.firstName,
        category: demo.category,
        language: demo.language,
        awardTitle: demo.awardTitle,
        memory: demo.memory,
        followUpAfterMemory: demo.followUpAfterMemory,
        finalMessage: demo.finalMessage,
        tone: demo.tone,
        contract: demo.contract || "",
      });
    }
    return NextResponse.json(
      { error: "Invalid name or passcode" },
      { status: 401 }
    );
  }

  const sheets = await getSheetsClient();
  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${PEOPLE_TAB}!A:Z`,
  });

  const [header, ...rows] = data.values || [];
  if (!header) {
    return NextResponse.json(
      { error: "People sheet has no header row" },
      { status: 500 }
    );
  }

  const col = columnIndex(header);
  const match = rows.find(
    (row) =>
      personMatches(name, row[col["person"]]) &&
      (row[col["passcode"]] || "").trim() === passcode.trim()
  );

  if (!match) {
    return NextResponse.json(
      { error: "Invalid name or passcode" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    name: formatPersonName(match[col["person"]]),
    category: match[col["category"]] || "",
    language: match[col["language"]] || "",
    awardTitle: match[col["award"]] || "",
    memory: match[col["memory"]] || "",
    followUpAfterMemory: match[col["follow up after memory"]] || "",
    finalMessage: match[col["final message"]] || "",
    tone: match[col["tone for agent"]] || "",
    contract: match[col["contract"]] || "",
  });
}
