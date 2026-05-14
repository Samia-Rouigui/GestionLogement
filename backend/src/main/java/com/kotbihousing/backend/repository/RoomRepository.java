package com.kotbihousing.backend.repository;

import java.util.List;
import com.kotbihousing.backend.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
<<<<<<< Updated upstream

    @Query("SELECT r FROM Room r WHERE r.ownerId = :ownerId")
    List<Room> findByOwnerId(@Param("ownerId") Long ownerId);

=======
    List<Room> findByOwnerId(Long ownerId);
>>>>>>> Stashed changes
}