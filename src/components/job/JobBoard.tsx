"use client";

import { useState, useEffect } from "react";

import { LayoutGrid, Kanban, Calendar as CalendarIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { sampleJobs } from "@/app/sample-jobs";
import { Job } from "@/types/jobType";
import JobCard from "@/components/job/JobCard";
import WeeklyGoalCard from "./WeeklyGoalCard";

type ViewType = "cards" | "kanban" | "calendar";

import { fetchJobs } from "@/services/JobService";


interface JobBoardProps {
  jobs: Job[];
}

export default function JobBoard({ jobs }: JobBoardProps) {
    const [currentView, setCurrentView] = useState<ViewType>("cards");
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);




    const renderCurrentView = () => {
        switch (currentView) {
        case "cards":
            return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map((job) => (
                <JobCard
                    key={job.id}
                    job={job}
                    onJobClick={() => setSelectedJob(job)}
                />
                ))}
            </div>
            );
        case "kanban":
            return <div>Kanban view coming soon</div>;
        case "calendar":
            return <div>Calendar view coming soon</div>;
        default:
            return null;
        }
    };

    return (
    <div className="container mx-auto px-4 py-6 font-sans">
        {/* Header with Tabs */}
        <div className="flex items-center justify-between mb-6">
        <Tabs value={currentView} onValueChange={(value) => setCurrentView(value as ViewType)}>
            <TabsList className="grid w-full grid-cols-3 lg:w-fit">
            <TabsTrigger value="cards" className="flex items-center gap-2 cursor-pointer">
                <LayoutGrid className="h-4 w-4" />
                <span className="hidden sm:inline">Cards</span>
            </TabsTrigger>
            <TabsTrigger value="kanban" className="flex items-center gap-2 cursor-pointer">
                <Kanban className="h-4 w-4" />
                <span className="hidden sm:inline">Kanban</span>
            </TabsTrigger>
            <TabsTrigger value="calendar" className="flex items-center gap-2 cursor-pointer">
                <CalendarIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Calendar</span>
            </TabsTrigger>
            </TabsList>
        </Tabs>

        <div className="text-sm text-muted-foreground">
            {jobs.length} jobs of {jobs.length} applications
        </div>
        </div>

        {/* Main 8/4 Grid */}
        <div className="grid grid-cols-12 gap-6">
        {/* Left content (8 cols) */}
        <main className="col-span-12 md:col-span-8">
            {renderCurrentView()}
        </main>

        {/* Right content (4 cols) */}
        <aside className="col-span-12 md:col-span-4">
            <WeeklyGoalCard/>
        </aside>

        </div>
    </div>
    )

}

