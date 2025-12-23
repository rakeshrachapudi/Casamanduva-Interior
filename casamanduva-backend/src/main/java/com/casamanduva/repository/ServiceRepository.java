package com.casamanduva.repository;

import com.luxury.interiors.entity.InteriorService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServiceRepository extends JpaRepository<InteriorService, Long> {
    List<InteriorService> findByActiveTrue();
    List<InteriorService> findByCategory(String category);
}
