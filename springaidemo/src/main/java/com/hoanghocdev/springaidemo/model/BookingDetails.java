package com.hoanghocdev.springaidemo.model;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;


@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
@Table(name = "booking_details")
public class BookingDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    String id;

    String number;
    String firstName;
    String lastName;

    @Column(name = "from_location")
    String from;

    @Column(name = "to_location")
    String to;

    String date;
}
