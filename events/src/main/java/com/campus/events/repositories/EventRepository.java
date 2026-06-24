package com.campus.events.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.campus.events.models.Event;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    // Spring will automatically write the SQL query based on this method name!
    java.util.List<Event> findByLocation(String location);
}