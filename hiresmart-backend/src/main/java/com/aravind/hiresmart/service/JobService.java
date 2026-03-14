package com.aravind.hiresmart.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.aravind.hiresmart.model.Job;
import com.aravind.hiresmart.model.Role;
import com.aravind.hiresmart.model.User;
import com.aravind.hiresmart.repository.JobRepository;
import com.aravind.hiresmart.repository.UserRepository;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public JobService(JobRepository jobRepository, UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    // Create Job
    public Job createJob(Job job, Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        System.out.println("User ID: " + userId);
        System.out.println("User Role: " + user.getRole());

        if(user.getRole() != Role.RECRUITER){
            throw new RuntimeException("Only recruiters can create jobs");
        }

        return jobRepository.save(job);
    }
    // Get All Jobs
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }


}