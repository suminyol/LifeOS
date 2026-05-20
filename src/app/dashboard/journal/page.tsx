"use client";

import { useEffect, useState } from "react";

export default function JournalPage() {
  const today = new Date().toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
    }
  );

  const [journalText, setJournalText] =
    useState(() => {
      if (typeof window === "undefined") {
        return "";
      }

      const savedJournal =
        localStorage.getItem("lifeos-journal");

      return savedJournal
        ? JSON.parse(savedJournal)
        : "";
    });

  useEffect(() => {
    localStorage.setItem(
      "lifeos-journal",
      JSON.stringify(journalText)
    );
  }, [journalText]);

  return (
    <div className="max-w-4xl mx-auto py-10">
      <div>
        <p className="text-sm text-zinc-500">
          {today}
        </p>

        <h1 className="text-4xl font-bold tracking-tight mt-3">
          Journal
        </h1>
      </div>

      <div className="mt-10 rounded-3xl border border-zinc-800/80 bg-zinc-900/30 backdrop-blur-sm p-8">
        <textarea
          placeholder="What’s on your mind today?"
          value={journalText}
          onChange={(e) => {
            setJournalText(e.target.value);
          }}
          className="w-full min-h-[55vh] bg-transparent text-zinc-100 text-lg leading-9 outline-none resize-none placeholder:text-zinc-700"
        />
      </div>
    </div>
  );
}