package com.matacheD.booking;




import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    // POST /api/bookings → envoyer une demande
    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }

    // PUT /api/bookings/1/accept → accepter
    @PutMapping("/{id}/accept")
    public Booking accept(@PathVariable Long id) {
        return bookingService.acceptBooking(id);
    }

    // PUT /api/bookings/1/refuse → refuser
    @PutMapping("/{id}/refuse")
    public Booking refuse(@PathVariable Long id) {
        return bookingService.refuseBooking(id);
    }

    // GET /api/bookings/my?userId=1 → mes demandes
    @GetMapping("/my")
    public List<Booking> myBookings(@RequestParam Long userId) {
        return bookingService.getMyBookings(userId);
    }

    // GET /api/bookings/room/1 → demandes d'une chambre
    @GetMapping("/room/{roomId}")
    public List<Booking> byRoom(@PathVariable Long roomId) {
        return bookingService.getBookingsByRoom(roomId);
    }
}