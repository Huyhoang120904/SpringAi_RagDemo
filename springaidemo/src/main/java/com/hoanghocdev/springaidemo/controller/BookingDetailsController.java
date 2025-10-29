package com.hoanghocdev.springaidemo.controller;

import com.hoanghocdev.springaidemo.model.BookingDetails;
import com.hoanghocdev.springaidemo.service.bookingDetails.BookingDetailsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class BookingDetailsController {
    
    private final BookingDetailsService bookingDetailsService;
    
    // Create a new booking
    @PostMapping
    public ResponseEntity<BookingDetails> createBooking(@RequestBody BookingDetails bookingDetails) {
        log.info("REST request to create booking: {}", bookingDetails);
        BookingDetails createdBooking = bookingDetailsService.createBooking(bookingDetails);
        return new ResponseEntity<>(createdBooking, HttpStatus.CREATED);
    }
    
    // Get all bookings
    @GetMapping
    public ResponseEntity<List<BookingDetails>> getAllBookings() {
        log.info("REST request to get all bookings");
        List<BookingDetails> bookings = bookingDetailsService.getAllBookings();
        return ResponseEntity.ok(bookings);
    }
    
    // Get booking by ID
    @GetMapping("/{id}")
    public ResponseEntity<BookingDetails> getBookingById(@PathVariable String id) {
        log.info("REST request to get booking by id: {}", id);
        return bookingDetailsService.getBookingById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    // Get bookings by first name
    @GetMapping("/search/firstname/{firstName}")
    public ResponseEntity<List<BookingDetails>> getBookingsByFirstName(@PathVariable String firstName) {
        log.info("REST request to get bookings by first name: {}", firstName);
        List<BookingDetails> bookings = bookingDetailsService.getBookingsByFirstName(firstName);
        return ResponseEntity.ok(bookings);
    }
    
    // Get bookings by last name
    @GetMapping("/search/lastname/{lastName}")
    public ResponseEntity<List<BookingDetails>> getBookingsByLastName(@PathVariable String lastName) {
        log.info("REST request to get bookings by last name: {}", lastName);
        List<BookingDetails> bookings = bookingDetailsService.getBookingsByLastName(lastName);
        return ResponseEntity.ok(bookings);
    }
    
    // Get bookings by date
    @GetMapping("/search/date/{date}")
    public ResponseEntity<List<BookingDetails>> getBookingsByDate(@PathVariable String date) {
        log.info("REST request to get bookings by date: {}", date);
        List<BookingDetails> bookings = bookingDetailsService.getBookingsByDate(date);
        return ResponseEntity.ok(bookings);
    }
    
    // Get bookings by route (from and to)
    @GetMapping("/search/route")
    public ResponseEntity<List<BookingDetails>> getBookingsByRoute(
            @RequestParam String from,
            @RequestParam String to) {
        log.info("REST request to get bookings from {} to {}", from, to);
        List<BookingDetails> bookings = bookingDetailsService.getBookingsByRoute(from, to);
        return ResponseEntity.ok(bookings);
    }
    
    // Update an existing booking
    @PutMapping("/{id}")
    public ResponseEntity<BookingDetails> updateBooking(
            @PathVariable String id,
            @RequestBody BookingDetails bookingDetails) {
        log.info("REST request to update booking with id: {}", id);
        try {
            BookingDetails updatedBooking = bookingDetailsService.updateBooking(id, bookingDetails);
            return ResponseEntity.ok(updatedBooking);
        } catch (RuntimeException e) {
            log.error("Error updating booking: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    // Delete a booking by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable String id) {
        log.info("REST request to delete booking with id: {}", id);
        try {
            bookingDetailsService.deleteBooking(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            log.error("Error deleting booking: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    // Delete all bookings
    @DeleteMapping
    public ResponseEntity<Void> deleteAllBookings() {
        log.info("REST request to delete all bookings");
        bookingDetailsService.deleteAllBookings();
        return ResponseEntity.noContent().build();
    }
    
    // Check if booking exists
    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(@PathVariable String id) {
        log.info("REST request to check if booking exists with id: {}", id);
        boolean exists = bookingDetailsService.existsById(id);
        return ResponseEntity.ok(exists);
    }
    
    // Get count of all bookings
    @GetMapping("/count")
    public ResponseEntity<Long> count() {
        log.info("REST request to get count of all bookings");
        long count = bookingDetailsService.count();
        return ResponseEntity.ok(count);
    }
    
    // Change/modify an existing booking
    @PostMapping("/{id}/change")
    public ResponseEntity<String> changeBooking(
            @PathVariable String id,
            @RequestBody BookingDetails newBookingDetails) {
        log.info("REST request to change booking with id: {}", id);
        try {
            String result = bookingDetailsService.changeBooking(id, newBookingDetails);
            return ResponseEntity.ok(result);
        } catch (RuntimeException e) {
            log.error("Error changing booking: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
    
    // Cancel a booking
    @PostMapping("/{id}/cancel")
    public ResponseEntity<String> cancelBooking(@PathVariable String id) {
        log.info("REST request to cancel booking with id: {}", id);
        try {
            String result = bookingDetailsService.cancelBooking(id);
            return ResponseEntity.ok(result);
        } catch (RuntimeException e) {
            log.error("Error cancelling booking: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
}

