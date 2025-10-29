package com.hoanghocdev.springaidemo.repo;

import com.hoanghocdev.springaidemo.model.BookingDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingDetailsRepository extends JpaRepository<BookingDetails, String> {
    
    // Custom query methods (optional but useful)
    List<BookingDetails> findByFirstName(String firstName);
    
    List<BookingDetails> findByLastName(String lastName);
    
    List<BookingDetails> findByDate(String date);
    
    List<BookingDetails> findByFromAndTo(String from, String to);
}

