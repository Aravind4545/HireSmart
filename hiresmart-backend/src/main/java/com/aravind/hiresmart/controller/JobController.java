package com.aravind.hiresmart.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.aravind.hiresmart.model.Job;
import com.aravind.hiresmart.model.Application;
import com.aravind.hiresmart.service.JobService;
import com.aravind.hiresmart.service.ApplicationService;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;
    private final ApplicationService applicationService;

    public JobController(JobService jobService, ApplicationService applicationService) {
        this.jobService = jobService;
        this.applicationService = applicationService;
    }

    // Create Job
    @PostMapping
    public Job createJob(
            @RequestBody Job job,
            @RequestParam Long userId) {
        return jobService.createJob(job, userId);
    }

    // Get All Jobs
    @GetMapping
    public List<Job> getAllJobs() {
        return jobService.getAllJobs();
    }

    // Recruiter view applications for a job
    @GetMapping("/{jobId}/applications")
    public List<Application> getApplications(@PathVariable Long jobId) {
        return applicationService.getApplicationsByJobId(jobId);
    }
}