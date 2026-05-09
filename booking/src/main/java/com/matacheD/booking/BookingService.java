package com.matacheD.booking;



import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;

    // Client envoie une demande
    public Booking createBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    // Owner accepte
    public Booking acceptBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking non trouvé"));
        booking.setStatus(BookingStatus.ACCEPTED);
        return bookingRepository.save(booking);
    }

    // Owner refuse
    public Booking refuseBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking non trouvé"));
        booking.setStatus(BookingStatus.REFUSED);
        return bookingRepository.save(booking);
    }

    // Client voit ses demandes
    public List<Booking> getMyBookings(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    // Owner voit les demandes de sa chambre
    public List<Booking> getBookingsByRoom(Long roomId) {
        return bookingRepository.findByRoomId(roomId);
    }
}
