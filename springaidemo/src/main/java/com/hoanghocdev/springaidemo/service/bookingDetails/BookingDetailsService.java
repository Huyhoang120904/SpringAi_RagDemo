package com.hoanghocdev.springaidemo.service.bookingDetails;

import com.hoanghocdev.springaidemo.model.BookingDetails;

import java.util.List;
import java.util.Optional;

public interface BookingDetailsService {
    
    // Create
    BookingDetails createBooking(BookingDetails bookingDetails);
    
    // Read
    List<BookingDetails> getAllBookings();
    
    Optional<BookingDetails> getBookingById(String id);
    
    List<BookingDetails> getBookingsByFirstName(String firstName);
    
    List<BookingDetails> getBookingsByLastName(String lastName);
    
    List<BookingDetails> getBookingsByDate(String date);
    
    List<BookingDetails> getBookingsByRoute(String from, String to);
    
    // Update
    BookingDetails updateBooking(String id, BookingDetails bookingDetails);
    
    // Delete
    void deleteBooking(String id);
    
    void deleteAllBookings();
    
    // Utility
    boolean existsById(String id);
    
    long count();
    
    // Business operations
    String changeBooking(String id, BookingDetails newBookingDetails);
    
    String cancelBooking(String id);
}

