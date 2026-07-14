import { readFileSync } from "fs";
import { google } from "googleapis";

function loadEnvLocal() {
  try {
    const content = readFileSync(".env.local", "utf8");
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      process.env[key] ??= value;
    }
  } catch {
    console.error("Could not read .env.local");
    process.exit(1);
  }
}

loadEnvLocal();

const required = [
  "GOOGLE_SHEET_ID",
  "GOOGLE_SERVICE_ACCOUNT_EMAIL",
  "GOOGLE_PRIVATE_KEY",
];

for (const key of required) {
  if (!process.env[key]?.trim()) {
    console.error(`Missing or empty: ${key}`);
    process.exit(1);
  }
}

const sheetId = process.env.GOOGLE_SHEET_ID;
const sheetTab = process.env.GOOGLE_SHEET_TAB ?? "Submissions";
const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const privateKey = process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n");

console.log("Config check:");
console.log(`  GOOGLE_SHEET_ID: ${sheetId.slice(0, 8)}...`);
console.log(`  GOOGLE_SHEET_TAB: ${sheetTab}`);
console.log(`  GOOGLE_SERVICE_ACCOUNT_EMAIL: ${email}`);
console.log(
  `  GOOGLE_PRIVATE_KEY: ${privateKey.includes("BEGIN PRIVATE KEY") ? "OK (has PEM header)" : "WARN (missing PEM header)"}`
);

const auth = new google.auth.GoogleAuth({
  credentials: { client_email: email, private_key: privateKey },
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const sheets = google.sheets({ version: "v4", auth });

try {
  const meta = await sheets.spreadsheets.get({ spreadsheetId: sheetId });
  const tabNames = meta.data.sheets?.map((s) => s.properties?.title) ?? [];
  console.log("\nSheet tabs found:", tabNames.join(", "));

  if (!tabNames.includes(sheetTab)) {
    console.error(
      `\nERROR: Tab "${sheetTab}" not found. Rename a tab or set GOOGLE_SHEET_TAB.`
    );
    process.exit(1);
  }

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: `${sheetTab}!A:D`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
          "Test User",
          "Debug test",
          "If you see this row, Google Sheets is connected!",
        ],
      ],
    },
  });

  console.log("\nSUCCESS: Test row appended to Google Sheet.");
} catch (err) {
  const message = err?.response?.data?.error?.message ?? err.message;
  console.error("\nFAILED:", message);

  if (message.includes("permission") || message.includes("403")) {
    console.error(
      "\nFix: Share the Google Sheet with the service account email as Editor."
    );
  }
  if (message.includes("Unable to parse") || message.includes("DECODER")) {
    console.error(
      "\nFix: Check GOOGLE_PRIVATE_KEY formatting — use \\n for line breaks inside quotes."
    );
  }
  process.exit(1);
}
