package com.aravind.hiresmart.controller;

import org.springframework.web.bind.annotation.*;

import com.aravind.hiresmart.model.Application;
import com.aravind.hiresmart.service.ApplicationService;

@RestController
@RequestMapping("/api/jobs")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/{jobId}/apply")
    public Application applyForJob(
            @PathVariable Long jobId,
            @RequestParam Long userId) {
        return applicationService.applyForJob(jobId, userId);
    }
}