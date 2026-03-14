package com.aravind.hiresmart.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.aravind.hiresmart.model.Application;
import com.aravind.hiresmart.model.Job;
import com.aravind.hiresmart.model.User;
import com.aravind.hiresmart.repository.ApplicationRepository;
import com.aravind.hiresmart.repository.JobRepository;
import com.aravind.hiresmart.repository.UserRepository;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public ApplicationService(
            ApplicationRepository applicationRepository,
            JobRepository jobRepository,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    // Job seeker applies for job
    public Application applyForJob(Long jobId, Long userId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Application application = new Application();
        application.setJob(job);
        application.setCandidate(user);
        application.setAppliedAt(LocalDateTime.now());

        return applicationRepository.save(application);
    }

    // Recruiter view applicants for a job
    public List<Application> getApplicationsByJobId(Long jobId) {

        return applicationRepository.findByJobId(jobId);
    }
}