package com.campus.events.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.campus.events.models.Event;
import com.campus.events.repositories.EventRepository;
import com.campus.events.repositories.UserRepository;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "*") // Allows your React app to talk to Spring Boot without CORS errors
public class EventController {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;

    // 1. GET ALL EVENTS: http://localhost:8080/api/events
    @GetMapping
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    // 2. CREATE A NEW EVENT: http://localhost:8080/api/events?organizerId=1
    @PostMapping
    public Event createEvent(@RequestBody Event event, @RequestParam Long organizerId) {
        // Find the user who is organizing this event and attach them
        return userRepository.findById(organizerId).map(user -> {
            event.setOrganizer(user);
            return eventRepository.save(event);
        }).orElseThrow(() -> new RuntimeException("Organizer (User) not found with ID: " + organizerId));
    }
    // 3. GET SINGLE EVENT BY ID: http://localhost:8080/api/events/1
        @GetMapping("/{id}")
        public Event getEventById(@PathVariable Long id) {
            return eventRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Event not found with ID: " + id));
        }
    
        // 4. DELETE AN EVENT: http://localhost:8080/api/events/1
        @DeleteMapping("/{id}")
        public String deleteEvent(@PathVariable Long id) {
            if (!eventRepository.existsById(id)) {
                throw new RuntimeException("Event not found with ID: " + id);
            }
            eventRepository.deleteById(id);
            return "Event with ID " + id + " deleted successfully.";
        }
        // 5. UPDATE AN EVENT: PUT http://localhost:8080/api/events/1
            @PutMapping("/{id}")
            public Event updateEvent(@PathVariable Long id, @RequestBody Event updatedEvent) {
                return eventRepository.findById(id).map(event -> {
                    event.setTitle(updatedEvent.getTitle());
                    event.setDescription(updatedEvent.getDescription());
                    event.setLocation(updatedEvent.getLocation());
                    event.setDateTime(updatedEvent.getDateTime());
                    event.setTotalTickets(updatedEvent.getTotalTickets());
                    // Maintain integrity of available tickets relative to the new total
                    event.setAvailableTickets(updatedEvent.getAvailableTickets());
                    return eventRepository.save(event);
                }).orElseThrow(() -> new RuntimeException("Event not found with ID: " + id));
            }
}
