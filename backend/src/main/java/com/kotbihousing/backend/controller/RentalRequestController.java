package com.kotbihousing.backend.controller;

import com.kotbihousing.backend.dto.RentalRequestDTO;
import com.kotbihousing.backend.dto.RentalRequestResponse;
import com.kotbihousing.backend.model.RentalRequest.RequestStatus;
import com.kotbihousing.backend.model.User;
import com.kotbihousing.backend.repository.UserRepository;
import com.kotbihousing.backend.service.RentalRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class RentalRequestController {

    private final RentalRequestService requestService;
    private final UserRepository userRepository;

    // ✅ String email au lieu de UserDetails
    private User getCurrentUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    }

    @PostMapping
    public ResponseEntity<RentalRequestResponse> createRequest(
            @RequestBody RentalRequestDTO dto,
            @AuthenticationPrincipal String email) {  // ✅ String
        User currentUser = getCurrentUser(email);
        return ResponseEntity.ok(requestService.createRequest(dto, currentUser.getId()));
    }

    @GetMapping("/owner")
    public ResponseEntity<List<RentalRequestResponse>> getOwnerRequests(
            @AuthenticationPrincipal String email) {  // ✅ String
        User currentUser = getCurrentUser(email);
        return ResponseEntity.ok(requestService.getRequestsForOwner(currentUser.getId()));
    }

    @GetMapping("/student")
    public ResponseEntity<List<RentalRequestResponse>> getStudentRequests(
            @AuthenticationPrincipal String email) {  // ✅ String
        User currentUser = getCurrentUser(email);
        return ResponseEntity.ok(requestService.getRequestsByStudent(currentUser.getId()));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<RentalRequestResponse> updateStatus(
            @PathVariable Long id,
            @RequestParam RequestStatus status) {
        return ResponseEntity.ok(requestService.updateStatus(id, status));
    }
}