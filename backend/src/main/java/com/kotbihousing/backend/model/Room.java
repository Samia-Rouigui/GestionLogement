package com.kotbihousing.backend.model;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "rooms")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Double price;

    private String location;

    @Column(columnDefinition = "TEXT")   // ← était sans annotation (VARCHAR 255 par défaut)
    private String imageUrl;

    private Boolean available = true;

    private String type;

    private Integer capacity;

    private Double surface;

    @Column(columnDefinition = "TEXT")
    private String amenities;
    
    // ← NOUVEAU : ID du propriétaire qui a créé la chambre
    @Column(nullable = false)
    private Long ownerId;

    // ← NOUVEAU : Nom du propriétaire (pour affichage frontend)
    private String ownerName;
}



