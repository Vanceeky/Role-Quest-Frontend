"use client";

import React, {useState} from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

import { Button} from "@/components/ui/button"
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Star, Save } from 'lucide-react'
import { Job } from '@/types/jobType'
import { Calendar28 } from "@/components/DatePicker"

import { toast } from "sonner";

interface ApplicationProps {
    onSave: (data: Job ) => void;
}


const AddApplication = ({onSave}: ApplicationProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    const [companyName, setCompanyName] = useState("");
    const [role, setRole] = useState("");
    const [jobType, setJobType] = useState("Full-time");
    const [location, setLocation] = useState("");
    const [source, setSource] = useState("");
    const [jobPostingUrl, setjobPostingUrl] = useState("");

    const [reminderDate, setReminderDate] = useState("");
    const [priority, setPriority] = useState(3);

    const [notes, setNotes] = useState("");

    const [errors, setErrors] = useState<{ [key: string]: boolean }>({});

    const handleSave = async () => {
        const newErrors: { [key: string]: boolean } = {};

        if (!companyName.trim()) newErrors.companyName = true;
        if (!role.trim()) newErrors.role = true;
        if (!jobType) newErrors.jobType = true;
        if (!location.trim()) newErrors.location = true;
        if (!source.trim()) newErrors.source = true;
        if (!jobPostingUrl.trim()) newErrors.jobPostingUrl = true;

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

         setIsLoading(true);

    try {
      // Dummy fetch for testing
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const data: Job = {
        id: "", // API will assign default id
        companyName,
        role,
        jobType: jobType as Job["jobType"],
        location,
        source,
        priority,
        reminderDate,
        notes,
        jobPostingUrl,

      };

      onSave(data);

      // Reset form
      setCompanyName("");
      setRole("");
      setJobType("Full-time");
      setLocation("");
      setSource("");
      setjobPostingUrl("");
      setPriority(3);
      setReminderDate("");
      setNotes("");
      setErrors({});
      setIsOpen(false);

      toast.success("Job application saved successfully!");
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }

  };

  return (
    <>
      {/* Trigger Button */}
      <Button onClick={() => setIsOpen(true)}>Add Application</Button>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                <DialogTitle>Add New Application</DialogTitle>
                </DialogHeader>

                {/* Form Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
                {/* Company Name */}
                <div className="flex flex-col gap-2">
                <Label className={errors.companyName ? "text-red-500" : ""}>
                    Company Name *
                </Label>
                <Input
                    placeholder="e.g., Google"
                    value={companyName}
                    onChange={(e) => {
                    setCompanyName(e.target.value);
                    if (errors.companyName) {
                        setErrors((prev) => ({ ...prev, companyName: false }));
                    }
                    }}
                    className={errors.companyName ? "border-red-500" : ""}
                />
                </div>

                {/* Role */}
                <div className="flex flex-col gap-2">
                <Label className={errors.role ? "text-red-500" : ""}>
                    Role *
                </Label>
                <Input
                    placeholder="e.g., Senior Frontend Developer"
                    value={role}
                    onChange={(e) => {
                    setRole(e.target.value);
                    if (errors.role) {
                        setErrors((prev) => ({ ...prev, role: false }));
                    }
                    }}
                    className={errors.role ? "border-red-500" : ""}
                />
                </div>


                {/* Job Type */}
                <div className="flex flex-col gap-2">
                    <Label>Job Type</Label>
                    <Select onValueChange={setJobType} defaultValue={jobType}>
                    <SelectTrigger className='w-full'>
                        <SelectValue placeholder="Job Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                        <SelectItem value="Freelance">Freelance</SelectItem>
                    </SelectContent>
                    </Select>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-2">
                <Label className={errors.location ? "text-red-500" : ""}>
                    Location *
                </Label>
                <Input
                    placeholder="e.g., San Francisco, CA"
                    value={location}
                    onChange={(e) => {
                    setLocation(e.target.value);
                    if (errors.location) {
                        setErrors((prev) => ({ ...prev, location: false }));
                    }
                    }}
                    className={errors.location ? "border-red-500" : ""}
                />
                </div>

                {/* Source */}
                <div className="flex flex-col gap-2">
                <Label className={errors.source ? "text-red-500" : ""}>
                    Source *
                </Label>
                <Input
                    placeholder="e.g., LinkedIn, Indeed"
                    value={source}
                    onChange={(e) => {
                    setSource(e.target.value);
                    if (errors.source) {
                        setErrors((prev) => ({ ...prev, source: false }));
                    }
                    }}
                    className={errors.source ? "border-red-500" : ""}
                />
                </div>

                {/* Job Link */}
                <div className="flex flex-col gap-2">
                <Label className={errors.jobPostingUrl ? "text-red-500" : ""}>
                    Job Posting Link *
                </Label>
                <Input
                    placeholder="https://..."
                    value={jobPostingUrl}
                    onChange={(e) => {
                    setjobPostingUrl(e.target.value);
                    if (errors.jobPostingUrl) {
                        setErrors((prev) => ({ ...prev, jobPostingUrl: false }));
                    }
                    }}
                    className={errors.jobPostingUrl ? "border-red-500" : ""}
                />
                </div>


                {/* Priority */}
                <div className="flex flex-col gap-2">
                    <Label>Priority</Label>
                    <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                            key={i}
                            className={`h-5 w-5 cursor-pointer transition-colors
                            ${i <= priority
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"}
                            hover:stroke-yellow-500 hover:text-yellow-500
                            `}
                            strokeWidth={1.5}  // 👈 ensures the border looks nice
                            onClick={() => setPriority(i)}
                        />
                        ))}
                        <span className="text-sm text-muted-foreground">{priority}/5</span>
                    </div>
                </div>

                {/* Reminder Date */}
                <Calendar28 
                onChange={(selectedDate) => setReminderDate(selectedDate?.toISOString() || "")} 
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

                {/* Footer */}
                <DialogFooter className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Cancel
                </Button>
                <Button onClick={handleSave} disabled={isLoading} className='cursor-pointer'>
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
}

export default AddApplication
