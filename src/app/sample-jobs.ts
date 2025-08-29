import { Job } from "@/types/jobType";


const fetchJob = async () => {
  const response = await fetch("http://127.0.0.1:8000/api/")

  try {
    const data = response.json()
    return data
  } catch (error) {
    console.log(error)
  }
  
}
export const sampleJobs: Job[] = [
  {
    id: '1',
    companyName: 'Google',
    role: 'Senior Frontend Developer',
    jobType: 'Full-time',
    location: 'Mountain View, CA',
    created_at: 'Jan 15, 2025',
    status: 'Interview',
    priority: 5,
    reminderDate: 'Jan 20, 2025',
    notes: 'Great company culture, exciting project on Google Maps',
    jobPostingUrl: 'https://careers.google.com/',
    source: 'LinkedIn',
    followUps: [
      { type: 'Email', date: 'January 16, 2025', notes: 'Received confirmation email.' },
      { type: 'Phone Call', date: 'January 20, 2025', notes: 'Spoke with recruiter about next steps.' },
    ],
  },
  {
    id: '2',
    companyName: 'Microsoft',
    role: 'React Developer',
    jobType: 'Full-time',
    location: 'Seattle, WA',
    created_at: 'Jan 10, 2025',
    status: 'Applied',
    priority: 4,
    notes: 'Applied through their careers page',
    jobPostingUrl: 'https://careers.microsoft.com/',
    source: 'LinkedIn',
    followUps: [],
  },
  {
    id: '3',
    companyName: 'Apple',
    role: 'iOS Developer',
    jobType: 'Full-time',
    location: 'Cupertino, CA',
    created_at: 'Jan 8, 2025',
    status: 'Offer',
    priority: 3,
    reminderDate: 'Jan 25, 2025',
    notes: 'Exciting opportunity to work on iPhone apps',
    jobPostingUrl: 'https://www.apple.com/careers/',
    source: 'LinkedIn',
    followUps: [
      { type: 'Email', date: 'January 10, 2025', notes: 'Received an offer letter.' },
    ],
  },
  {
    id: '4',
    companyName: 'Netflix',
    role: 'Frontend Engineer',
    jobType: 'Full-time',
    location: 'Los Gatos, CA',
    created_at: 'Jan 5, 2025',
    status: 'Rejected',
    priority: 2,
    notes: 'They went with someone with more streaming experience',
    jobPostingUrl: 'https://jobs.netflix.com/',
    source: 'LinkedIn',
    followUps: [],
  },
  {
    id: '5',
    companyName: 'Spotify',
    role: 'UI Developer',
    jobType: 'Contract',
    location: 'New York, NY',
    created_at: 'Jan 12, 2025',
    status: 'Applied',
    priority: 4,
    notes: '6-month contract for music streaming features',
    jobPostingUrl: 'https://www.spotifyjobs.com/',
    source: 'LinkedIn',
    followUps: [],
  },
  {
    id: '6',
    companyName: 'Airbnb',
    role: 'Product Engineer',
    jobType: 'Full-time',
    location: 'San Francisco, CA',
    created_at: 'Jan 14, 2025',
    status: 'Interview',
    priority: 5,
    reminderDate: 'Jan 22, 2025',
    notes: 'Referred by Sarah from previous company',
    jobPostingUrl: 'https://careers.airbnb.com/',
    source: 'LinkedIn',
    followUps: [
      { type: 'Referral', date: 'January 14, 2025', notes: 'Received a referral from Sarah.' },
    ],
  },
];