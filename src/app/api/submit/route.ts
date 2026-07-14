import { NextResponse } from "next/server";
import { appendSubmission, ensureSheetHeaders } from "@/lib/googleSheets";
import {
  MAX_STORY_LENGTH,
  STORY_CATEGORIES,
  type StoryCategory,
  type SubmissionPayload,
} from "@/lib/types";

const VALID_CATEGORIES = new Set(
  STORY_CATEGORIES.map((item) => item.value)
);

function validatePayload(body: unknown): {
  valid: boolean;
  data?: SubmissionPayload;
  error?: string;
} {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Invalid request body." };
  }

  const { name, category, story } = body as Record<string, unknown>;

  if (typeof name !== "string" || !name.trim()) {
    return { valid: false, error: "Name is required." };
  }

  if (typeof category !== "string" || !VALID_CATEGORIES.has(category as StoryCategory)) {
    return { valid: false, error: "Please select a valid story type." };
  }

  if (typeof story !== "string" || !story.trim()) {
    return { valid: false, error: "Please write your story before submitting." };
  }

  if (story.trim().length > MAX_STORY_LENGTH) {
    return {
      valid: false,
      error: `Story must be ${MAX_STORY_LENGTH} characters or fewer.`,
    };
  }

  return {
    valid: true,
    data: {
      name: name.trim(),
      category: category as StoryCategory,
      story: story.trim(),
    },
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = validatePayload(body);

    if (!result.valid || !result.data) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }

    const { name, category, story } = result.data;

    const isDemoMode =
      process.env.NODE_ENV === "development" &&
      !process.env.GOOGLE_SHEET_ID;

    if (isDemoMode) {
      console.log("[Demo mode] Submission received:", {
        name,
        category,
        story,
      });
    } else {
      await ensureSheetHeaders();
      await appendSubmission(name, category, story);
    }

    return NextResponse.json({
      success: true,
      message: "Your story has been submitted! See you at the reunion dinner 🎉",
    });
  } catch (error) {
    console.error("Submission error:", error);

    const message =
      error instanceof Error ? error.message : "Something went wrong.";

    return NextResponse.json(
      {
        success: false,
        error:
          process.env.NODE_ENV === "development"
            ? message
            : "Unable to save your story right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
