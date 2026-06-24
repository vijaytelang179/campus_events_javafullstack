package com.campus.events.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.campus.events.models.Waitlist;

@Repository
public interface WaitlistRepository extends JpaRepository<Waitlist, Long> {
    
    // Finds the waitlist queue for an event sorted by oldest timestamp first (FIFO)
    List<Waitlist> findByEventIdOrderByJoinedAtAsc(Long eventId);
    
    // Checks if a student is already on the waitlist for this event
    boolean existsByEventIdAndStudentId(Long eventId, Long studentId);
}