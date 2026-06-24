package com.campus.events.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.campus.events.models.Registration;

@Repository
public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    // To fetch all tickets booked by a specific student
    List<Registration> findByStudentId(Long studentId);

    boolean existsByEventIdAndStudentId(Long eventId, Long studentId);
}