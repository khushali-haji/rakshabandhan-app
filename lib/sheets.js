import { google } from "googleapis";

export const SHEET_ID = process.env.GOOGLE_SHEET_ID;
export const PEOPLE_TAB = "Content";
export const RESPONSES_TAB = "Responses";

let cachedClient = null;

export function isSheetsConfigured() {
  return Boolean(
    process.env.GOOGLE_SHEET_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY
  );
}

export async function getSheetsClient() {
  if (cachedClient) return cachedClient;

  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  cachedClient = google.sheets({ version: "v4", auth });
  return cachedClient;
}

// Turns a header row like ["Name","Category","Passcode",...] into a
// { name: 0, category: 1, passcode: 2, ... } lookup so column order in the
// sheet doesn't matter, only the header labels do.
export function columnIndex(headerRow) {
  const map = {};
  headerRow.forEach((label, i) => {
    map[label.trim().toLowerCase()] = i;
  });
  return map;
}
