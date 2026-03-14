package com.aravind.hiresmart.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.aravind.hiresmart.model.Job;

public interface JobRepository extends JpaRepository<Job, Long> {

}