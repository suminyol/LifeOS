"use client";

import { useState, useEffect } from "react";

import GoalCard from "@/components/goals/GoalCard";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Goal = {
  id: string;
  title: string;
  progress: number;
  category: string;
};

export default function GoalsPage() {
  const [open, setOpen] = useState(false);

  const [goalTitle, setGoalTitle] = useState("");

  const [goals, setGoals] = useState<Goal[]>(() => {
    if (typeof window === "undefined") {
        return [];
    }

    const savedGoals =
        localStorage.getItem("lifeos-goals");

    return savedGoals
        ? JSON.parse(savedGoals)
        : [];
    });

  const isInvalidGoal =
    !goalTitle.trim() ||
    goals.some(
      (goal) =>
        goal.title.toLowerCase() ===
        goalTitle.toLowerCase().trim()
    );
  useEffect(() => {
    localStorage.setItem(
      "lifeos-goals",
      JSON.stringify(goals)
    );
  }, [goals]);

  const detectCategory = (title: string) => {
    const lowerTitle = title.toLowerCase();

    if (
      lowerTitle.includes("gym") ||
      lowerTitle.includes("workout") ||
      lowerTitle.includes("exercise") ||
      lowerTitle.includes("run")
    ) {
      return "Fitness";
    }

    if (
      lowerTitle.includes("study") ||
      lowerTitle.includes("learn") ||
      lowerTitle.includes("course") ||
      lowerTitle.includes("react")
    ) {
      return "Learning";
    }

    if (
      lowerTitle.includes("project") ||
      lowerTitle.includes("meeting") ||
      lowerTitle.includes("internship") ||
      lowerTitle.includes("work")
    ) {
      return "Work";
    }

    return "Personal";
  };

  const handleAddGoal = () => {
    if (!goalTitle.trim()) return;

    const newGoal: Goal = {
      id: crypto.randomUUID(),
      title: goalTitle.trim(),
      progress: 0,
      category: detectCategory(goalTitle),
    };

    setGoals((prev) => [...prev, newGoal]);

    setGoalTitle("");

    setOpen(false);
  };

  const handleDeleteGoal = (
    idToDelete: string
  ) => {
    const updatedGoals = goals.filter(
      (goal) => goal.id !== idToDelete
    );

    setGoals(updatedGoals);
  };

  const handleProgressChange = (
    idToUpdate: string,
    value: number
  ) => {
    const updatedGoals = goals.map((goal) => {
      if (goal.id === idToUpdate) {
        return {
          ...goal,
          progress: value,
        };
      }

      return goal;
    });

    setGoals(updatedGoals);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-5xl font-bold">
          Goals
        </h1>

        <Dialog
          open={open}
          onOpenChange={setOpen}
        >
          <DialogTrigger asChild>
            <button className="bg-violet-500 hover:bg-violet-400 text-white px-5 py-3 rounded-xl font-semibold transition-colors">
              Add Goal
            </button>
          </DialogTrigger>

          <DialogContent className="bg-card border-border text-card-foreground">
            <DialogHeader>
              <DialogTitle className="text-2xl">
                Create New Goal
              </DialogTitle>

              <DialogDescription className="text-muted-foreground">
                Add a new goal to track your
                progress.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-5">
              <input
                type="text"
                placeholder="Enter goal title"
                value={goalTitle}
                onChange={(e) =>
                  setGoalTitle(e.target.value)
                }
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none"
              />

              {isInvalidGoal &&
                goalTitle.trim() && (
                  <p className="text-red-400 text-sm mt-3">
                    Goal already exists.
                  </p>
                )}

              <button
                onClick={handleAddGoal}
                disabled={isInvalidGoal}
                className={`w-full py-3 rounded-xl font-semibold mt-5 transition ${
                  isInvalidGoal
                    ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                    : "bg-violet-500 hover:bg-violet-400 text-white"
                }`}
              >
                Create Goal
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {goals.length === 0 ? (
        <div className="mt-20 flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-bold">
            No goals yet
          </h2>

          <p className="text-muted-foreground mt-3">
            Start by creating your first
            goal.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-10">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              title={goal.title}
              progress={goal.progress}
              category={goal.category}
              onDelete={() =>
                handleDeleteGoal(goal.id)
              }
              onProgressChange={(value) =>
                handleProgressChange(
                  goal.id,
                  value
                )
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}