package com.aravind.hiresmart.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.aravind.hiresmart.model.Application;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByJobId(Long jobId);

}