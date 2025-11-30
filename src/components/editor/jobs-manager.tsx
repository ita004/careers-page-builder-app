// ============================================
// JOBS MANAGER
// ============================================
// Interface for managing job listings.

'use client';

import { useState, useEffect } from 'react';
import { Company, Job } from '@/types';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Edit, Trash2, MapPin, Briefcase, Clock, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface JobsManagerProps {
  company: Company;
}

const workPolicies = [
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'on-site', label: 'On-site' },
];

const employmentTypes = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
];

const experienceLevels = [
  { value: 'junior', label: 'Junior' },
  { value: 'mid-level', label: 'Mid-level' },
  { value: 'senior', label: 'Senior' },
];

const jobTypes = [
  { value: 'permanent', label: 'Permanent' },
  { value: 'temporary', label: 'Temporary' },
  { value: 'internship', label: 'Internship' },
];

const departments = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Operations',
  'Customer Success',
  'Analytics',
  'R&D',
  'IT Support',
  'Other',
];

export function JobsManager({ company }: JobsManagerProps) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingJob, setEditingJob] = useState<Partial<Job> | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Fetch jobs
  useEffect(() => {
    async function fetchJobs() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('company_id', company.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching jobs:', error);
        toast.error('Failed to load jobs');
      } else {
        setJobs(data as Job[]);
      }
      setIsLoading(false);
    }

    fetchJobs();
  }, [company.id]);

  // Generate slug from title and location
  const generateSlug = (title: string, location: string) => {
    const city = location.split(',')[0].trim();
    return `${title}-${city}`
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  };

  // Open dialog for new job
  const handleAddJob = () => {
    setEditingJob({
      title: '',
      description: '',
      location: '',
      department: 'Engineering',
      work_policy: 'remote',
      employment_type: 'full-time',
      experience_level: 'mid-level',
      job_type: 'permanent',
      salary_range: '',
      requirements: '',
      benefits: '',
      is_active: true,
    });
    setIsDialogOpen(true);
  };

  // Open dialog to edit job
  const handleEditJob = (job: Job) => {
    setEditingJob(job);
    setIsDialogOpen(true);
  };

  // Save job (create or update)
  const handleSaveJob = async () => {
    if (!editingJob?.title || !editingJob?.description || !editingJob?.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSaving(true);
    const supabase = createClient();

    try {
      const slug = generateSlug(editingJob.title!, editingJob.location!);

      if ('id' in editingJob && editingJob.id) {
        // Update existing job
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('jobs')
          .update({
            title: editingJob.title,
            slug,
            description: editingJob.description,
            location: editingJob.location,
            department: editingJob.department,
            work_policy: editingJob.work_policy,
            employment_type: editingJob.employment_type,
            experience_level: editingJob.experience_level,
            job_type: editingJob.job_type,
            salary_range: editingJob.salary_range,
            requirements: editingJob.requirements,
            benefits: editingJob.benefits,
            is_active: editingJob.is_active,
          })
          .eq('id', editingJob.id);

        if (error) throw error;

        setJobs(jobs.map((j) => (j.id === editingJob.id ? { ...j, ...editingJob, slug } as Job : j)));
        toast.success('Job updated successfully');
      } else {
        // Create new job
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { data, error } = await (supabase as any)
          .from('jobs')
          .insert({
            company_id: company.id,
            title: editingJob.title,
            slug,
            description: editingJob.description,
            location: editingJob.location,
            department: editingJob.department,
            work_policy: editingJob.work_policy,
            employment_type: editingJob.employment_type,
            experience_level: editingJob.experience_level,
            job_type: editingJob.job_type,
            salary_range: editingJob.salary_range || null,
            requirements: editingJob.requirements || null,
            benefits: editingJob.benefits || null,
            is_active: editingJob.is_active ?? true,
          })
          .select()
          .single();

        if (error) throw error;

        setJobs([data as Job, ...jobs]);
        toast.success('Job created successfully');
      }

      setIsDialogOpen(false);
      setEditingJob(null);
    } catch (error) {
      console.error('Error saving job:', error);
      toast.error('Failed to save job');
    } finally {
      setIsSaving(false);
    }
  };

  // Delete job
  const handleDeleteJob = async (jobId: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;

    const supabase = createClient();
    const { error } = await supabase.from('jobs').delete().eq('id', jobId);

    if (error) {
      toast.error('Failed to delete job');
    } else {
      setJobs(jobs.filter((j) => j.id !== jobId));
      toast.success('Job deleted');
    }
  };

  // Toggle job active status
  const handleToggleActive = async (job: Job) => {
    const supabase = createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from('jobs')
      .update({ is_active: !job.is_active })
      .eq('id', job.id);

    if (error) {
      toast.error('Failed to update job status');
    } else {
      setJobs(jobs.map((j) => (j.id === job.id ? { ...j, is_active: !j.is_active } : j)));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Job Listings</h3>
          <p className="text-sm text-gray-500">{jobs.length} jobs</p>
        </div>
        <Button size="sm" onClick={handleAddJob} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Job
        </Button>
      </div>

      {/* Jobs list */}
      <div className="space-y-2">
        {jobs.map((job) => (
          <Card key={job.id} className={`p-3 ${!job.is_active ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-medium text-sm truncate">{job.title}</h4>
                  <Badge variant={job.is_active ? 'default' : 'secondary'} className="text-xs">
                    {job.is_active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-3 w-3" />
                    {job.department}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Switch
                  checked={job.is_active}
                  onCheckedChange={() => handleToggleActive(job)}
                  className="scale-75"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleEditJob(job)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-red-600"
                  onClick={() => handleDeleteJob(job.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty state */}
      {jobs.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Briefcase className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p>No jobs yet</p>
          <p className="text-sm">Click "Add Job" to create your first listing</p>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>
              {editingJob && 'id' in editingJob ? 'Edit Job' : 'Add New Job'}
            </DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[60vh] pr-4">
            {editingJob && (
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="title">Job Title *</Label>
                  <Input
                    id="title"
                    value={editingJob.title || ''}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, title: e.target.value })
                    }
                    placeholder="Full Stack Engineer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={editingJob.location || ''}
                      onChange={(e) =>
                        setEditingJob({ ...editingJob, location: e.target.value })
                      }
                      placeholder="Berlin, Germany"
                    />
                  </div>
                  <div>
                    <Label htmlFor="department">Department *</Label>
                    <Select
                      value={editingJob.department || 'Engineering'}
                      onValueChange={(value) =>
                        setEditingJob({ ...editingJob, department: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept} value={dept}>
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Work Policy</Label>
                    <Select
                      value={editingJob.work_policy || 'remote'}
                      onValueChange={(value) =>
                        setEditingJob({ ...editingJob, work_policy: value as Job['work_policy'] })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {workPolicies.map((wp) => (
                          <SelectItem key={wp.value} value={wp.value}>
                            {wp.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Employment Type</Label>
                    <Select
                      value={editingJob.employment_type || 'full-time'}
                      onValueChange={(value) =>
                        setEditingJob({ ...editingJob, employment_type: value as Job['employment_type'] })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {employmentTypes.map((et) => (
                          <SelectItem key={et.value} value={et.value}>
                            {et.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Experience Level</Label>
                    <Select
                      value={editingJob.experience_level || 'mid-level'}
                      onValueChange={(value) =>
                        setEditingJob({ ...editingJob, experience_level: value as Job['experience_level'] })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {experienceLevels.map((el) => (
                          <SelectItem key={el.value} value={el.value}>
                            {el.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Job Type</Label>
                    <Select
                      value={editingJob.job_type || 'permanent'}
                      onValueChange={(value) =>
                        setEditingJob({ ...editingJob, job_type: value as Job['job_type'] })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {jobTypes.map((jt) => (
                          <SelectItem key={jt.value} value={jt.value}>
                            {jt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="salary_range">Salary Range</Label>
                  <Input
                    id="salary_range"
                    value={editingJob.salary_range || ''}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, salary_range: e.target.value })
                    }
                    placeholder="USD 80K–120K / year"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Job Description *</Label>
                  <Textarea
                    id="description"
                    value={editingJob.description || ''}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, description: e.target.value })
                    }
                    placeholder="Describe the role, responsibilities, and what makes it exciting..."
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="requirements">Requirements</Label>
                  <Textarea
                    id="requirements"
                    value={editingJob.requirements || ''}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, requirements: e.target.value })
                    }
                    placeholder="List the required skills and qualifications..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="benefits">Benefits</Label>
                  <Textarea
                    id="benefits"
                    value={editingJob.benefits || ''}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, benefits: e.target.value })
                    }
                    placeholder="What perks come with this role..."
                    rows={3}
                  />
                </div>
              </div>
            )}
          </ScrollArea>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveJob} disabled={isSaving}>
              {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {editingJob && 'id' in editingJob ? 'Update Job' : 'Create Job'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
