import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"

export default function WeeklyGoalCard() {
  const [savedGoal, setSavedGoal] = useState<null | {
    type: string
    min: number
    max: number
  }>(null)

  const [progress, setProgress] = useState(0)

  const goalOptions = [
    {
      type: "Casual",
      min: 1,
      max: 3,
      description: "Perfect for a relaxed pace while exploring opportunities",
      icon: "🌱",
    },
    {
      type: "Regular",
      min: 4,
      max: 7,
      description: "Balanced approach for steady progress",
      icon: "⚡",
    },
    {
      type: "Intense",
      min: 8,
      max: 10,
      description: "For those ready to accelerate their job search",
      icon: "🔥",
    },
  ]

  const [selected, setSelected] = useState(goalOptions[1]) // default Regular

  // Fake daily breakdown data (could come from DB/API later)
  const dailyBreakdown = [
    { day: "Mon", count: 9 },
    { day: "Tue", count: 0 },
    { day: "Wed", count: 0 },
    { day: "Thu", count: 0 },
    { day: "Fri", count: 0 },
    { day: "Sat", count: 0 },
    { day: "Sun", count: 0 },
  ]

  const totalThisWeek = dailyBreakdown.reduce((acc, d) => acc + d.count, 0)

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow border border-gray-200 dark:border-gray-700">
    {!savedGoal ? (
        <>
        <h2 className="text-lg font-semibold mb-2 flex items-center gap-2 text-gray-900 dark:text-gray-100">
            <Zap className="w-5 h-5 text-yellow-500" /> Set Your Weekly Goal
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
            Set a goal to stay motivated. Choose a pace that matches your energy —
            casual, regular, or intense. Don’t worry, you can adjust anytime!
        </p>

        <div className="space-y-3">
            {goalOptions.map((goal) => (
            <div
                key={goal.type}
                onClick={() => setSelected(goal)}
                className={`p-3 rounded-lg border cursor-pointer ${
                selected.type === goal.type
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
            >
                <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-medium text-gray-900 dark:text-gray-100">
                    {goal.icon} {goal.type}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                    {goal.min}-{goal.max} applications per week
                    </p>
                </div>
                <span className="text-xs text-muted-foreground">
                    {goal.max} max
                </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {goal.description}
                </p>
            </div>
            ))}
        </div>

        <Button variant="outline"
            className="w-full mt-4"
            onClick={() => setSavedGoal(selected)}
        >
            Save My Goal
        </Button>
        </>
    ) : (
        <>
        <h2 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
            🎯 Weekly Goal
        </h2>
        <p className="text-sm mb-2 text-muted-foreground">
            {savedGoal.type} — {savedGoal.min}-{savedGoal.max} applications per week
        </p>

        {/* Weekly Progress */}
        <div className="mb-4">
            <Progress
            value={(totalThisWeek / savedGoal.max) * 100}
            className="h-3"
            />
            <p className="text-sm mt-1">
            Progress this week: {totalThisWeek} / {savedGoal.max}
            </p>

            {/* Simple notification */}
            <div className="mt-2 p-3 rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/30">
            {totalThisWeek < savedGoal.max ? (
                <div className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 mt-0.5">🚀</span>
                <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                    Keep it up!
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">
                    {savedGoal.max - totalThisWeek} more applications to reach your goal
                    </p>
                </div>
                </div>
            ) : (
                <div className="flex items-start gap-2">
                <span className="text-green-600 dark:text-green-400 mt-0.5">🎉</span>
                <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-300">
                    Great job!
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-400">
                    You’ve reached your weekly goal!
                    </p>
                </div>
                </div>
            )}
            </div>

        </div>

        {/* Daily Breakdown */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs mb-4">
            {dailyBreakdown.map((day) => (
            <div
                key={day.day}
                className="flex flex-col items-center bg-gray-50 dark:bg-gray-800 p-2 rounded"
            >
                <span className="font-medium text-gray-900 dark:text-gray-100">{day.day}</span>
                <span>{day.count}</span>
            </div>
            ))}
        </div>

        <Button
            variant="outline"
            className="w-full"
            onClick={() => setSavedGoal(null)}
        >
            Change Goal
        </Button>
        </>
    )}
    </div>

  )
}
