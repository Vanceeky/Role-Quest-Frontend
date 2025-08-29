import React from 'react'

import { Card, CardTitle, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

import { ExternalLink, MapPin, CalendarDays, Star} from "lucide-react";

import { Job } from '@/types/jobType';
import { JobStatusBadge, JobTypeBadge } from '@/components/job/JobBadge';   

interface JobCardProps {
    job: Job;
    onJobClick: (job: Job) => void;
}

const JobCard = ({job, onJobClick}: JobCardProps) => {
  return (
    <Card className='hover:shadow-lg transition-shadow duration-300 cursor-pointer p-0 ' onClick={() => {console.log("🖱️ Card clicked:", job), onJobClick(job)}}>
        <CardHeader className='flex flex-row items-start justify-between p-4 pb-0'>
            <div className="flex items-center gap-4">
                <Avatar className='h-10 w-10 capitalize'>
                    <AvatarFallback>
                    {job.company_name ? job.company_name.charAt(0) : '?'}
                    </AvatarFallback>
                </Avatar>

                <div className="flex flex-col">
                    <CardTitle className='text-base font-semibold capitalize '>{job.company_name}</CardTitle>
                    <p className="text-sm text-muted-foreground capitalize">{job.role}</p>
                </div>

            </div>

            <div className="flex items-center pb-0">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                        variant="ghost"
                        size="sm"
                        className="p-1 opacity-60 hover:opacity-100 cursor-pointer"
                        asChild
                        >
                        <a href={job.jobPostingUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                        </a>
                        </Button>

                    </TooltipTrigger>
                    <TooltipContent>
                        <p>View job post</p>
                    </TooltipContent>
                </Tooltip>

            </div>

        </CardHeader>

        <CardContent className='p-4 pt-0'>
            <div className="flex flex-wrap items-center gap-2 mb-2">
                <JobTypeBadge type={job.job_type} />

                <Badge variant="outline" className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {job.location}
                </Badge>

            </div>


            <div className="flex items-center justify-between mb-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />{" "}
                {job.created_at ? new Date(job.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                }) : ""}
                </div>

                
                <div className="flex items-center mt-3">
                    {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < job.priority ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                    ))}
                </div>

            </div>

            <div className="flex flex-wrap justify-between items-center gap-2 mb-2 mt-3">
            <JobStatusBadge status={job.status} />
            {job.reminder_date && (
                <Badge className="bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300 border-none">
                Reminder: {" "}
                {job.reminder_date ? new Date(job.reminder_date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                }) : ""}
                </Badge>
            )}
            </div>

            <p className="text-sm text-muted-foreground mt-3 overflow-hidden text-ellipsis whitespace-nowrap">{job.notes || "No notes added"}</p>

        </CardContent>

    </Card>
  )
}

export default JobCard