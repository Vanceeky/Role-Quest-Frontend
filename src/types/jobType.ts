export interface FollowUp {
  type: 'Phone Call' | 'Email' | 'Interview' | 'Follow-up' | 'Referral';
  date: string;
  notes: string;
}

export interface Job {
  id: string;
  company_name: string;
  role: string;
  job_type: "Full-Time" | "Part-Time" | "Internship" | "Freelance" | "Contract";
  location: string;
  created_at?: string;
  status?: "Interview" | "Applied" | "Offer" | "Rejected";
  priority: number;
  reminder_date?: string | null;   // ✅ allow null
  notes: string;
  jobPostingUrl: string;
  source: string;
  followUps?: FollowUp[];
}
