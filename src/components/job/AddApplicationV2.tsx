"use client";

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, Save } from "lucide-react";
import { Job } from "@/types/jobType";
import { Calendar28 } from "@/components/DatePicker";
import { toast } from "sonner";
import { addJob } from "@/services/JobService";

interface ApplicationProps {
  onSave: (data: Job) => void;
}

const AddApplicationV2 = ({ onSave }: ApplicationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form states
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [jobType, setJobType] = useState("Full-Time");
  const [location, setLocation] = useState("");
  const [source, setSource] = useState("");
  const [jobPostingUrl, setJobPostingUrl] = useState("");
  const [reminderDate, setReminderDate] = useState<string | null>(null);
  const [priority, setPriority] = useState(3);
  const [status, setStatus] = useState("Applied");
  const [notes, setNotes] = useState("");

  // Validation states
  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});
  const [canSave, setCanSave] = useState(false);

// Check required fields in real-time
useEffect(() => {
  const allFilled =
    companyName.trim() !== "" &&
    role.trim() !== "" &&
    jobType.trim() !== "" &&
    location.trim() !== "" &&
    source.trim() !== "" &&
    jobPostingUrl.trim() !== "";

  setCanSave(allFilled);
}, [companyName, role, jobType, location, source, jobPostingUrl]);
  const handleSave = async () => {
    // Real-time validation
    const newErrors: { [key: string]: boolean } = {};
    if (!companyName.trim()) newErrors.companyName = true;
    if (!role.trim()) newErrors.role = true;
    if (!jobType.trim()) newErrors.job_type = true;
    if (!location.trim()) newErrors.location = true;
    if (!source.trim()) newErrors.source = true;
    if (!jobPostingUrl.trim()) newErrors.jobPostingUrl = true;
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const data: Job = {
      id: "",
      company_name: companyName as Job["company_name"],
      role,
      job_type: jobType as Job["job_type"],
      location,
      source,
      priority,
      status: status as Job["status"],
      reminder_date: reminderDate as Job["reminder_date"],
      notes,
      jobPostingUrl,
    };

    setIsLoading(true);

    try {
    // 🔥 Call Django API
      const savedJob = await addJob(data);

      onSave(savedJob);

      toast.success(
        <div className="flex flex-col gap-1">
          <span className="font-semibold">{role}</span>
          <span className="text-sm text-gray-500">at {companyName} saved successfully!</span>
        </div>,
        { duration: 4000 }
      );

      // Clear form
      setCompanyName("");
      setRole("");
      setJobType("Full-Time");
      setLocation("");
      setSource("");
      setJobPostingUrl("");
      setReminderDate(null);
      setPriority(3);
      setStatus("Applied");
      setNotes("");
      setErrors({});
      setIsOpen(false);
    } catch (err) {
      toast.error("Failed to save application. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Add Application</Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Add New Application</DialogTitle>
            <DialogDescription>
              Add a new job application to your list.
            </DialogDescription>
    
          </DialogHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
            {/* Company Name */}
            <div className="flex flex-col gap-2">
              <Label>
                Company Name *
              </Label>
              <Input
                placeholder="e.g., Google"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>

            {/* Role */}
            <div className="flex flex-col gap-2">
              <Label>
                Role *
              </Label>
              <Input
                placeholder="e.g., Senior Frontend Developer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>

            {/* Job Type */}
            <div className="flex flex-col gap-2">
              <Label>Job Type</Label>
              <Select onValueChange={setJobType} defaultValue={jobType}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Job Type"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full-Time">Full-Time</SelectItem>
                  <SelectItem value="Part-Time">Part-Time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                  <SelectItem value="Internship">Internship</SelectItem>
                  <SelectItem value="Freelance">Freelance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-2">
              <Label>Location *</Label>
              <Input
                placeholder="e.g., San Francisco, CA"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            {/* Source */}
            <div className="flex flex-col gap-2">
              <Label>Source *</Label>
              <Input
                placeholder="e.g., LinkedIn, Indeed"
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>

            {/* Job Link */}
            <div className="flex flex-col gap-2">
              <Label>Job Posting Link</Label>
              <Input
                placeholder="https://..."
                value={jobPostingUrl}
                onChange={(e) => setJobPostingUrl(e.target.value)}
              />
            </div>

            {/* Priority */}
            <div className="flex flex-col gap-2">
              <Label>Priority</Label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 cursor-pointer transition-colors ${
                      i <= priority ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    } hover:stroke-yellow-500 hover:text-yellow-500`}
                    strokeWidth={1.5}
                    onClick={() => setPriority(i)}
                  />
                ))}
                <span className="text-sm text-muted-foreground">{priority}/5</span>
              </div>
            </div>


            <Calendar28
              onChange={(selectedDate) =>
                setReminderDate(selectedDate ? selectedDate.toISOString() : null)
              }
            />
            {/* Notes */}
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Add any notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isLoading}>
              Cancel
            </Button>


            <Button onClick={handleSave} disabled={isLoading || !canSave} className='cursor-pointer'>
            {isLoading ? (
                <span className="animate-spin mr-2 h-4 w-4 border-2 border-current border-t-transparent rounded-full"></span>
            ) : (
                <Save className="mr-2 h-4 w-4" />
            )}
            Save Application
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AddApplicationV2;
