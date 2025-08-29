import { Badge } from "@/components/ui/badge"
import { Briefcase } from "lucide-react"
import { Job } from "@/types/jobType"

// --- Status Badge ---
export function JobStatusBadge({ status }: { status: Job["status"] }) {
  let colorClasses = ""

  switch (status) {
    case "Interview":
      colorClasses = "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      break
    case "Applied":
      colorClasses = "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      break
    case "Offer":
      colorClasses = "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      break
    case "Rejected":
      colorClasses = "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      break
    default:
      colorClasses = "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
      break
  }

  return <Badge className={`${colorClasses} border-none`}>{status}</Badge>
}

// --- Type Badge ---
export function JobTypeBadge({ type }: { type: Job["jobType"] }) {
  let colorClasses = ""

  switch (type) {
    case "Full-time":
      colorClasses = "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
      break
    case "Part-time":
      colorClasses = "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      break
    case "Internship":
      colorClasses = "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200"
      break
    case "Freelance":
      colorClasses = "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200"
      break
    case "Contract":
      colorClasses = "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      break
    default:
      colorClasses = "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
      break
  }

  return (
    <Badge className={`${colorClasses} border-none flex items-center gap-1`}>
      <Briefcase className="h-3 w-3" /> {type}
    </Badge>
  )
}
