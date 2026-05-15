package com.kotbihousing.backend.repository;

import com.kotbihousing.backend.model.RentalRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RentalRequestRepository extends JpaRepository<RentalRequest, Long> {
    List<RentalRequest> findByRoom_OwnerId(Long ownerId);
    List<RentalRequest> findByStudent_Id(Long studentId);
}