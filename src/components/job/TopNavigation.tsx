"use client";

import React from 'react'
import { Briefcase, Filter, Plus, Search } from 'lucide-react'

import { Button } from "@/components/ui/button"
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'

import { ModeToggle } from '@/components/ModeToggle'
import AddApplicationV2 from '@/components/job/AddApplicationV2'

import { useAuth } from '@/context/AuthContext';

import  supabase  from "@/services/supabase-client"
import { useRouter } from "next/navigation"
import { Job } from "@/types/jobType";
interface TopNavigationProps {
  onAddJob: (newJob: Job) => void;
}

function TopNavigation({ onAddJob }: TopNavigationProps) {

  return (
    <header className='bg-card border-b border-border sticky top-0 z-50'>
        <div className="container mx-auto p-4">
            <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center">
                    <Briefcase className="mr-2 h-6 w-6" />
                    <h1 className="text-xl text-primary">Role Quest</h1>
                    
                </div>

                <div className="flex items-center gap-4">
                    <AddApplicationV2 onSave={(onAddJob)}/>
                    <ModeToggle />
                </div>

                
            </div>

             <div className="flex flex-col sm:flex-row gap-3">
                {/* Search bar */}
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                    placeholder="Search by company, role, or location..."
                    className="bg-transparent pl-10 w-full"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-row sm:flex-row items-center gap-2 w-full sm:w-auto">
                    <Filter className="h-5 w-5 text-muted-foreground hidden sm:block" />

                    <Select>
                    <SelectTrigger className="w-full sm:w-[140px]">
                        <SelectValue placeholder="Filter by" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="Applied">Applied</SelectItem>
                        <SelectItem value="Interview">Interview</SelectItem>
                        <SelectItem value="Offer">Offer</SelectItem>
                        <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                    </Select>

                    <Select>
                    <SelectTrigger className="w-full sm:w-[140px]">
                        <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Priority</SelectItem>
                        <SelectItem value="5">⭐⭐⭐⭐⭐</SelectItem>
                        <SelectItem value="4">⭐⭐⭐⭐</SelectItem>
                        <SelectItem value="3">⭐⭐⭐</SelectItem>
                        <SelectItem value="2">⭐⭐</SelectItem>
                        <SelectItem value="1">⭐</SelectItem>
                    </SelectContent>
                    </Select>

                    <Select>
                    <SelectTrigger className="w-full sm:w-[140px]">
                        <SelectValue placeholder="Job Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                

                    <Button variant="outline">
                    Sign Out
                    </Button>

            </div>


        </div>





    </header>
  )
}

export default TopNavigation