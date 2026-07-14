"use client";

import { useState } from "react";
import {
  ACHIEVEMENT_NUDGES,
  MAX_STORY_LENGTH,
  STORY_CATEGORIES,
  type StoryCategory,
  type SubmissionResponse,
} from "@/lib/types";

const INITIAL_FORM = {
  name: "",
  category: "" as StoryCategory | "",
  story: "",
};

export default function MemoryForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const remainingChars = MAX_STORY_LENGTH - form.story.length;
  const showAchievementNudges = form.category === "achievement_trivia";

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data: SubmissionResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error ?? "Submission failed.");
      }

      setIsSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleAnotherEntry() {
    setForm(INITIAL_FORM);
    setIsSuccess(false);
    setError(null);
  }

  if (isSuccess) {
    return (
      <div className="animate-bounce-in text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-sunshine to-peach text-5xl shadow-lg">
          🎊
        </div>
        <h2 className="font-display text-3xl font-bold text-coral sm:text-4xl">
          Story submitted!
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink/80">
          Your entry is locked in for the reunion guessing game. We can&apos;t
          wait to see if your batchmates figure out it was you!
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={handleAnotherEntry}
            className="rounded-full bg-gradient-to-r from-sky to-mint px-8 py-3 font-display text-lg font-semibold text-ink shadow-md transition hover:scale-105 hover:shadow-lg active:scale-95"
          >
            ✨ Submit another entry
          </button>
        </div>
        <p className="mt-6 text-sm text-ink/60">
          Feel free to share as many stories as you like!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div className="rounded-2xl border-2 border-peach/60 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
        <label
          htmlFor="name"
          className="flex items-center gap-2 font-display text-lg font-semibold text-ink"
        >
          <span className="text-2xl">📝</span> Your name
        </label>
        <input
          id="name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Enter your name"
          className="mt-3 w-full rounded-xl border-2 border-peach/40 bg-cream/50 px-4 py-3 text-ink placeholder:text-ink/40 focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30"
        />
        <p className="mt-2 flex items-start gap-2 text-sm text-ink/65">
          <span className="mt-0.5 shrink-0">🔒</span>
          <span>
            Your name is only used behind the scenes — stories stay anonymous
            until the reunion dinner when we reveal who wrote what!
          </span>
        </p>
      </div>

      {/* Category */}
      <div className="rounded-2xl border-2 border-lavender/50 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
        <label
          htmlFor="category"
          className="flex items-center gap-2 font-display text-lg font-semibold text-ink"
        >
          <span className="text-2xl">🎯</span> Pick your story vibe
        </label>
        <p className="mt-1 text-sm text-ink/60">
          We especially love post-school adventures, achievements, and fun
          trivia — the weirder, the better for guessing!
        </p>
        <div className="relative mt-3">
          <select
            id="category"
            required
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value as StoryCategory })
            }
            className={`w-full cursor-pointer appearance-none rounded-xl border-2 border-lavender/60 bg-white py-3.5 pl-4 pr-12 text-base shadow-sm transition focus:border-lavender focus:outline-none focus:ring-2 focus:ring-lavender/30 ${
              form.category ? "text-ink" : "text-ink/45"
            }`}
          >
            <option value="" disabled>
              Pick a category…
            </option>
            {STORY_CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.emoji} {item.label}
              </option>
            ))}
          </select>
          <span
            className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-ink/50"
            aria-hidden
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path
                fillRule="evenodd"
                d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </div>
      </div>

      {/* Achievement nudges */}
      {showAchievementNudges && (
        <div className="animate-bounce-in rounded-2xl border-2 border-dashed border-sunshine/70 bg-sunshine/15 p-4">
          <p className="font-display font-semibold text-ink">
            🎉 Yes! Give us the good stuff — think:
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {ACHIEVEMENT_NUDGES.map((nudge) => (
              <li
                key={nudge}
                className="rounded-full bg-white/70 px-3 py-1 text-sm text-ink/80"
              >
                {nudge}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Story */}
      <div className="rounded-2xl border-2 border-sky/50 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
        <label
          htmlFor="story"
          className="flex items-center gap-2 font-display text-lg font-semibold text-ink"
        >
          <span className="text-2xl">✍️</span> Your story
        </label>
        <textarea
          id="story"
          required
          rows={6}
          maxLength={MAX_STORY_LENGTH}
          value={form.story}
          onChange={(e) => setForm({ ...form, story: e.target.value })}
          placeholder="Write your memory or achievement here…"
          className="mt-3 w-full resize-y rounded-xl border-2 border-sky/40 bg-cream/50 px-4 py-3 text-ink placeholder:text-ink/40 focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30"
        />
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-sm text-ink/65">
            <span className="mt-0.5 shrink-0">🎭</span>
            <span>
              Tip: Write in the third person (&quot;They climbed…&quot;) or use
              &quot;I&quot; — either works! Just keep it fun and anonymous.
            </span>
          </p>
          <span
            className={`shrink-0 text-sm font-medium ${
              remainingChars < 50 ? "text-coral" : "text-ink/50"
            }`}
          >
            {remainingChars} chars left
          </span>
        </div>
      </div>

      {error && (
        <div className="animate-wiggle rounded-xl border-2 border-coral/50 bg-coral/10 px-4 py-3 text-sm font-medium text-coral">
          ⚠️ {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-gradient-to-r from-coral via-peach to-sunshine px-8 py-4 font-display text-xl font-bold text-ink shadow-lg transition hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending your story… 🚀" : "Submit my story 🎉"}
      </button>
    </form>
  );
}
