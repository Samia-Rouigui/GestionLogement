package com.kotbihousing.backend.controller;

import com.kotbihousing.backend.model.Room;
import com.kotbihousing.backend.model.User;
import com.kotbihousing.backend.service.RoomService;
import com.kotbihousing.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin(origins = "http://localhost:5173")
public class RoomController {

    @Autowired
    private RoomService roomService;

    @Autowired
    private UserService userService;

    // GET toutes les chambres (pour étudiants) — PUBLIC
    @GetMapping
    public List<Room> getAllRooms() {
        return roomService.getAllRooms();
    }

    // ← NOUVEAU : GET chambres de l'owner connecté — BESOIN AUTH
    @GetMapping("/my-rooms")
    public ResponseEntity<?> getMyRooms(Authentication authentication) {
        if (authentication == null) {
            return ResponseEntity.status(401).body("Non authentifié");
        }
        
        String email = authentication.getName();
        User owner = userService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));
        
        return ResponseEntity.ok(roomService.getRoomsByOwnerId(owner.getId()));
    }

    // GET un room par ID — PUBLIC
    @GetMapping("/{id}")
    public ResponseEntity<Room> getRoomById(@PathVariable Long id) {
        return roomService.getRoomById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST créer un room — OWNER ONLY
    @PostMapping
    public ResponseEntity<?> createRoom(@RequestBody Room room, Authentication authentication) {
        if (authentication == null) {
            return ResponseEntity.status(401).body("Non authentifié");
        }
        
        String email = authentication.getName();
        User owner = userService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));
        
        room.setOwnerId(owner.getId());
        room.setOwnerName(owner.getFullName());
        
        Room created = roomService.createRoom(room);
        return ResponseEntity.ok(created);
    }
   @GetMapping("/my-rooms")
public ResponseEntity<List<Room>> getMyRooms(@AuthenticationPrincipal UserDetails userDetails) {
    // Récupérer l'email du user connecté
    String email = userDetails.getUsername();
    
    // Trouver le user dans la BDD
    User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new RuntimeException("User not found"));
    
    // Vérifier que c'est un OWNER
    if (user.getRole() != Role.OWNER) {
        return ResponseEntity.status(403).build();
    }
    
    // Récupérer seulement SES chambres
    List<Room> myRooms = roomRepository.findByOwnerId(user.getId());
    return ResponseEntity.ok(myRooms);
}

    // PUT modifier un room — OWNER ONLY (vérification propriétaire)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateRoom(@PathVariable Long id,
                                        @RequestBody Room room,
                                        Authentication authentication) {
        if (authentication == null) {
            return ResponseEntity.status(401).body("Non authentifié");
        }
        
        String email = authentication.getName();
        User currentUser = userService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));
        
        Room existing = roomService.getRoomById(id)
                .orElseThrow(() -> new RuntimeException("Room not found: " + id));
        
        // Vérifier que l'owner modifie SA chambre (ou admin)
        if (!existing.getOwnerId().equals(currentUser.getId()) && currentUser.getRole() != User.Role.ADMIN) {
            return ResponseEntity.status(403).body("Vous n'êtes pas le propriétaire de cette chambre");
        }
        
        return ResponseEntity.ok(roomService.updateRoom(id, room));
    }

    // DELETE supprimer un room — OWNER ONLY (vérification propriétaire)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRoom(@PathVariable Long id, Authentication authentication) {
        if (authentication == null) {
            return ResponseEntity.status(401).body("Non authentifié");
        }
        
        String email = authentication.getName();
        User currentUser = userService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));
        
        Room existing = roomService.getRoomById(id)
                .orElseThrow(() -> new RuntimeException("Room not found: " + id));
        
        // Vérifier que l'owner supprime SA chambre (ou admin)
        if (!existing.getOwnerId().equals(currentUser.getId()) && currentUser.getRole() != User.Role.ADMIN) {
            return ResponseEntity.status(403).body("Vous n'êtes pas le propriétaire de cette chambre");
        }
        
        roomService.deleteRoom(id);
        return ResponseEntity.noContent().build();
    }
}