package com.campus.events.controllers;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.campus.events.models.Event;
import com.campus.events.models.Registration;
import com.campus.events.models.User;
import com.campus.events.models.Waitlist;
import com.campus.events.repositories.EventRepository;
import com.campus.events.repositories.RegistrationRepository;
import com.campus.events.repositories.UserRepository;
import com.campus.events.repositories.WaitlistRepository;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class RegistrationController {

    @Autowired
    private WaitlistRepository waitlistRepository;

    @Autowired
    private RegistrationRepository registrationRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;

    // 1. BOOK A TICKET / JOIN WAITLIST (Returns an Object instance)
    @PostMapping
    public Object registerForEvent(@RequestParam Long eventId, @RequestParam Long studentId) {
        
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
                
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // 🔥 NEW RULE TRIGGER: Enforce maximum 1 ticket per student
        boolean alreadyRegistered = registrationRepository.existsByEventIdAndStudentId(eventId, studentId);
        if (alreadyRegistered) {
            return java.util.Map.of(
                "status", "ERROR",
                "message", "You have already secured a ticket for this event! Limit: 1 ticket per student."
            );
        }

        // 🔥 WAITLIST LOGIC TRIGGER
        if (event.getAvailableTickets() <= 0) {
            // Check if the student is already waiting
            if (waitlistRepository.existsByEventIdAndStudentId(eventId, studentId)) {
                return java.util.Map.of(
                    "status", "ERROR",
                    "message", "You are already on the waitlist for this event."
                );
            }

            Waitlist waitlistEntry = new Waitlist();
            waitlistEntry.setEvent(event);
            waitlistEntry.setStudent(student);
            waitlistEntry.setJoinedAt(LocalDateTime.now());
            waitlistRepository.save(waitlistEntry);

            return java.util.Map.of(
                "status", "WAITLISTED", 
                "message", "This event is sold out! You have been added to the waitlist."
            );
        }

        // Standard booking process continues if tickets exist...
        event.setAvailableTickets(event.getAvailableTickets() - 1);
        eventRepository.save(event);

        Registration registration = new Registration();
        registration.setEvent(event);
        registration.setStudent(student);
        registration.setRegistrationDate(LocalDateTime.now());
        registration.setTicketCode("TICKET-" + java.util.UUID.randomUUID().toString().substring(0, 8).toUpperCase());

        return registrationRepository.save(registration);
    }

    // 2. LEAVE WAITLIST (Returns an Object instance)
    @DeleteMapping("/waitlist")
    public Object leaveWaitlist(@RequestParam Long eventId, @RequestParam Long studentId) {
        List<Waitlist> queue = waitlistRepository.findByEventIdOrderByJoinedAtAsc(eventId);
        
        Waitlist userEntry = queue.stream()
                .filter(w -> w.getStudent().getId().equals(studentId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("You are not on the waitlist for this event."));
    
        waitlistRepository.delete(userEntry);
        
        return java.util.Map.of("message", "Successfully left the waitlist.");
    }
        
    // 3. GET ALL REGISTRATIONS
    @GetMapping
    public List<Registration> getAllRegistrations() {
        return registrationRepository.findAll();
    }

    // 4. GET TICKETS BY STUDENT
    @GetMapping("/student/{studentId}")
    public List<Registration> getStudentTickets(@PathVariable Long studentId) {
        return registrationRepository.findByStudentId(studentId);
    }

    // 5. CANCEL REGISTRATION & AUTO-PROMOTE NEXT STUDENT FROM WAITLIST
    @DeleteMapping("/{registrationId}")
    public Object cancelRegistration(@PathVariable Long registrationId) {
        // 1. Find the registration
        Registration reg = registrationRepository.findById(registrationId)
                .orElseThrow(() -> new RuntimeException("Registration record not found"));

        Event event = reg.getEvent();

        // 2. Delete the active student's ticket registration
        registrationRepository.delete(reg);

        // 3. Check if anyone is waiting in line for this event
        List<Waitlist> queue = waitlistRepository.findByEventIdOrderByJoinedAtAsc(event.getId());

        if (!queue.isEmpty()) {
            // Waitlist is NOT empty! Promote the first student (FIFO)
            Waitlist topWaitingEntry = queue.get(0);
            User luckyStudent = topWaitingEntry.getStudent();

            // Create their new active booking registration automatically
            Registration autoRegistration = new Registration();
            autoRegistration.setEvent(event);
            autoRegistration.setStudent(luckyStudent);
            autoRegistration.setRegistrationDate(LocalDateTime.now());
            autoRegistration.setTicketCode("TICKET-" + java.util.UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            registrationRepository.save(autoRegistration);

            // Remove them from the waitlist table since they have a real ticket now
            waitlistRepository.delete(topWaitingEntry);

            return java.util.Map.of(
                "message", "Ticket cancelled successfully. The first person on the waitlist has been automatically promoted!"
            );
        } else {
            // Waitlist IS empty, so just restore the ticket inventory slot
            event.setAvailableTickets(event.getAvailableTickets() + 1);
            eventRepository.save(event);

            return java.util.Map.of("message", "Ticket cancelled successfully. Ticket slot returned to public pool.");
        }
    }
    
}