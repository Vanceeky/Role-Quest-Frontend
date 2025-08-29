import { Job } from "@/types/jobType";

export async function fetchJobs(): Promise<Job[]> {
  const res = await fetch(`http://127.0.0.1:8000/api/`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch jobs");
  
  const data = await res.json();

  // Transform snake_case (Django) → camelCase (TypeScript)
  return data.map((job: Job) => ({
    id: String(job.id),
    company_name: job.company_name,
    role: job.role,
    job_type: job.job_type, // you might want to normalize "Full Time" → "Full-time"
    status: job.status,
    location: job.location,
    source: job.source,
    jobPostingUrl: job.jobPostingUrl,
    priority: job.priority,
    reminder_date: job.reminder_date,
    created_at: job.created_at,
    notes: job.notes,
  }));
}


export async function addJob(job: Job) {
  // Map camelCase → snake_case for Django
  const payload = {
    company_name: job.company_name,
    role: job.role,
    job_type: job.job_type,
    location: job.location,
    source: job.source,
    job_post: job.jobPostingUrl,
    priority: job.priority,
    status: job.status,
    reminder_date: job.reminder_date,
    notes: job.notes,
  };

    // Only include reminder_date if not null
  if (job.reminder_date) {
    payload.reminder_date = job.reminder_date;
  }

  const res = await fetch("http://127.0.0.1:8000/api/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errMsg = await res.text();
    throw new Error(`Failed to add job: ${errMsg}`);
  }

  return res.json(); // return the created Job from Django
}