"use client";

import { useState, useEffect } from "react";

import TopNavigation from "@/components/job/TopNavigation";
import JobBoard from "@/components/job/JobBoard";

import { fetchJobs } from "@/services/JobService";
import { Job } from "@/types/jobType";

export default function Home() {

  const [jobs, setJobs] = useState<Job[]>([]);
  // Fetch initial jobs when the component mounts
  useEffect(() => {
    async function loadJobs() {
      try {
        const data = await fetchJobs();
        setJobs(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    }
    loadJobs();
  }, []);

  // This function will be passed down to AddApplicationV2
  const handleAddJob = (newJob: Job) => {
    // Add the new job to the top of the existing list
    setJobs(prevJobs => [newJob, ...prevJobs]);
  };

  return (
    <>
      {/* Pass the handler function to TopNavigation */}
      <TopNavigation onAddJob={handleAddJob} />

      {/* Pass the jobs data to JobBoard */}
      <JobBoard jobs={jobs} />

    </>
  );
}
