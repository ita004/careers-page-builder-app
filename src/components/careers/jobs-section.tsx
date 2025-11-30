// ============================================
// JOBS SECTION (Client Component)
// ============================================
// Displays job listings with filters and search.

'use client';

import { useState, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Company, Job, JobFilters } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  Building2,
  ChevronRight,
  Filter,
  X,
} from 'lucide-react';

interface JobsSectionProps {
  jobs: Job[];
  company: Company;
  filterOptions: {
    locations: string[];
    departments: string[];
  };
  currentFilters: {
    search?: string;
    location?: string;
    department?: string;
    workPolicy?: string;
    employmentType?: string;
    experienceLevel?: string;
    jobType?: string;
  };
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

export function JobsSection({
  jobs,
  company,
  filterOptions,
  currentFilters,
}: JobsSectionProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState(currentFilters.search || '');

  // Apply filters by updating URL
  const applyFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/${company.slug}/careers?${params.toString()}`, { scroll: false });
  };

  // Handle search
  const handleSearch = () => {
    applyFilter('search', searchQuery || null);
  };

  // Clear all filters
  const clearFilters = () => {
    router.push(`/${company.slug}/careers`, { scroll: false });
    setSearchQuery('');
  };

  // Check if any filters are active
  const hasActiveFilters = Object.values(currentFilters).some((v) => v);

  // Format relative time
  const formatRelativeTime = (date: string) => {
    const now = new Date();
    const posted = new Date(date);
    const diffDays = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Posted today';
    if (diffDays === 1) return 'Posted yesterday';
    if (diffDays < 7) return `Posted ${diffDays} days ago`;
    if (diffDays < 30) return `Posted ${Math.floor(diffDays / 7)} weeks ago`;
    return `Posted ${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <section id="jobs" className="py-16 px-4 sm:px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: company.primary_color }}
          >
            Open Positions
          </h2>
          <p className="text-lg text-gray-600">
            {jobs.length} {jobs.length === 1 ? 'position' : 'positions'} available
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search jobs by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch}>Search</Button>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2 md:hidden"
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Filter bar - Desktop */}
          <div className="hidden md:flex flex-wrap gap-3">
            {/* Location */}
            <Select
              value={currentFilters.location || 'all'}
              onValueChange={(v) => applyFilter('location', v === 'all' ? null : v)}
            >
              <SelectTrigger className="w-[180px]">
                <MapPin className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {filterOptions.locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Department */}
            <Select
              value={currentFilters.department || 'all'}
              onValueChange={(v) => applyFilter('department', v === 'all' ? null : v)}
            >
              <SelectTrigger className="w-[180px]">
                <Building2 className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {filterOptions.departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Work Policy */}
            <Select
              value={currentFilters.workPolicy || 'all'}
              onValueChange={(v) => applyFilter('workPolicy', v === 'all' ? null : v)}
            >
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Work Policy" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {workPolicies.map((wp) => (
                  <SelectItem key={wp.value} value={wp.value}>
                    {wp.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Employment Type */}
            <Select
              value={currentFilters.employmentType || 'all'}
              onValueChange={(v) => applyFilter('employmentType', v === 'all' ? null : v)}
            >
              <SelectTrigger className="w-[150px]">
                <Clock className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Employment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Employment</SelectItem>
                {employmentTypes.map((et) => (
                  <SelectItem key={et.value} value={et.value}>
                    {et.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Experience Level */}
            <Select
              value={currentFilters.experienceLevel || 'all'}
              onValueChange={(v) => applyFilter('experienceLevel', v === 'all' ? null : v)}
            >
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Experience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                {experienceLevels.map((el) => (
                  <SelectItem key={el.value} value={el.value}>
                    {el.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Clear filters */}
            {hasActiveFilters && (
              <Button variant="ghost" onClick={clearFilters} className="gap-2">
                <X className="h-4 w-4" />
                Clear filters
              </Button>
            )}
          </div>

          {/* Filter bar - Mobile */}
          {showFilters && (
            <div className="md:hidden space-y-3 p-4 bg-white rounded-lg border">
              <Select
                value={currentFilters.location || 'all'}
                onValueChange={(v) => applyFilter('location', v === 'all' ? null : v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {filterOptions.locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={currentFilters.department || 'all'}
                onValueChange={(v) => applyFilter('department', v === 'all' ? null : v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {filterOptions.departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={currentFilters.workPolicy || 'all'}
                onValueChange={(v) => applyFilter('workPolicy', v === 'all' ? null : v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Work Policy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {workPolicies.map((wp) => (
                    <SelectItem key={wp.value} value={wp.value}>
                      {wp.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters} className="w-full gap-2">
                  <X className="h-4 w-4" />
                  Clear all filters
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Job listings */}
        <div className="space-y-4">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <Card
                key={job.id}
                className="p-6 hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {employmentTypes.find((e) => e.value === job.employment_type)?.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <Badge variant="secondary" className="capitalize">
                        {job.work_policy}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {job.experience_level}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {job.job_type}
                      </Badge>
                      {job.salary_range && (
                        <Badge
                          variant="outline"
                          className="bg-green-50 text-green-700 border-green-200"
                        >
                          {job.salary_range}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500 whitespace-nowrap">
                      {formatRelativeTime(job.created_at)}
                    </span>
                    <ChevronRight
                      className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors"
                    />
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-16">
              <Briefcase className="h-12 w-12 mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                No positions found
              </h3>
              <p className="text-gray-500 mb-4">
                {hasActiveFilters
                  ? 'Try adjusting your filters to see more results'
                  : 'Check back later for new opportunities'}
              </p>
              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
