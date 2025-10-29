package com.hoanghocdev.springaidemo.service.bookingDetails;

import com.hoanghocdev.springaidemo.model.BookingDetails;
import com.hoanghocdev.springaidemo.repo.BookingDetailsRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class BookingDetailsServiceImpl implements BookingDetailsService {
    
    private final BookingDetailsRepository bookingDetailsRepository;
    
    @Override
    public BookingDetails createBooking(BookingDetails bookingDetails) {
        log.info("Creating new booking for {} {}", bookingDetails.getFirstName(), bookingDetails.getLastName());
        return bookingDetailsRepository.save(bookingDetails);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<BookingDetails> getAllBookings() {
        log.info("Fetching all bookings");
        return bookingDetailsRepository.findAll();
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<BookingDetails> getBookingById(String id) {
        log.info("Fetching booking with id: {}", id);
        return bookingDetailsRepository.findById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<BookingDetails> getBookingsByFirstName(String firstName) {
        log.info("Fetching bookings by first name: {}", firstName);
        return bookingDetailsRepository.findByFirstName(firstName);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<BookingDetails> getBookingsByLastName(String lastName) {
        log.info("Fetching bookings by last name: {}", lastName);
        return bookingDetailsRepository.findByLastName(lastName);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<BookingDetails> getBookingsByDate(String date) {
        log.info("Fetching bookings by date: {}", date);
        return bookingDetailsRepository.findByDate(date);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<BookingDetails> getBookingsByRoute(String from, String to) {
        log.info("Fetching bookings from {} to {}", from, to);
        return bookingDetailsRepository.findByFromAndTo(from, to);
    }
    
    @Override
    public BookingDetails updateBooking(String id, BookingDetails bookingDetails) {
        log.info("Updating booking with id: {}", id);
        return bookingDetailsRepository.findById(id)
                .map(existingBooking -> {
                    existingBooking.setNumber(bookingDetails.getNumber());
                    existingBooking.setFirstName(bookingDetails.getFirstName());
                    existingBooking.setLastName(bookingDetails.getLastName());
                    existingBooking.setFrom(bookingDetails.getFrom());
                    existingBooking.setTo(bookingDetails.getTo());
                    existingBooking.setDate(bookingDetails.getDate());
                    return bookingDetailsRepository.save(existingBooking);
                })
                .orElseThrow(() -> {
                    log.error("Booking not found with id: {}", id);
                    return new RuntimeException("Booking not found with id: " + id);
                });
    }
    
    @Override
    public void deleteBooking(String id) {
        log.info("Deleting booking with id: {}", id);
        if (!bookingDetailsRepository.existsById(id)) {
            log.error("Booking not found with id: {}", id);
            throw new RuntimeException("Booking not found with id: " + id);
        }
        bookingDetailsRepository.deleteById(id);
    }
    
    @Override
    public void deleteAllBookings() {
        log.info("Deleting all bookings");
        bookingDetailsRepository.deleteAll();
    }
    
    @Override
    @Transactional(readOnly = true)
    public boolean existsById(String id) {
        return bookingDetailsRepository.existsById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public long count() {
        return bookingDetailsRepository.count();
    }
    
    @Override
    public String changeBooking(String id, BookingDetails newBookingDetails) {
        log.info("Changing booking with id: {}", id);
        return bookingDetailsRepository.findById(id)
                .map(existingBooking -> {
                    existingBooking.setNumber(newBookingDetails.getNumber());
                    existingBooking.setFirstName(newBookingDetails.getFirstName());
                    existingBooking.setLastName(newBookingDetails.getLastName());
                    existingBooking.setFrom(newBookingDetails.getFrom());
                    existingBooking.setTo(newBookingDetails.getTo());
                    existingBooking.setDate(newBookingDetails.getDate());
                    bookingDetailsRepository.save(existingBooking);
                    return "Booking changed successfully for " + existingBooking.getFirstName() + " " + existingBooking.getLastName();
                })
                .orElseThrow(() -> {
                    log.error("Booking not found with id: {}", id);
                    return new RuntimeException("Booking not found with id: " + id);
                });
    }
    
    @Override
    public String cancelBooking(String id) {
        log.info("Cancelling booking with id: {}", id);
        return bookingDetailsRepository.findById(id)
                .map(booking -> {
                    String customerName = booking.getFirstName() + " " + booking.getLastName();
                    String bookingNumber = booking.getNumber();
                    bookingDetailsRepository.delete(booking);
                    return "Booking " + bookingNumber + " for " + customerName + " has been cancelled successfully";
                })
                .orElseThrow(() -> {
                    log.error("Booking not found with id: {}", id);
                    return new RuntimeException("Booking not found with id: " + id);
                });
    }
}

