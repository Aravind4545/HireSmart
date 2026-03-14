package com.aravind.hiresmart.model;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "candidate_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "password"})
    private User candidate;

    @ManyToOne
    @JoinColumn(name = "job_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Job job;

    private LocalDateTime appliedAt;

    public Application() {
    }

    public Application(Long id, User candidate, Job job, LocalDateTime appliedAt) {
        this.id = id;
        this.candidate = candidate;
        this.job = job;
        this.appliedAt = appliedAt;
    }

    @PrePersist
    protected void onApply() {
        this.appliedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public User getCandidate() {
        return candidate;
    }

    public Job getJob() {
        return job;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setCandidate(User candidate) {
        this.candidate = candidate;
    }

    public void setJob(Job job) {
        this.job = job;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
    }
}