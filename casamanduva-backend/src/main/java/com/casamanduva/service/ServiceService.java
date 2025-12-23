package com.casamanduva.service;


import com.luxury.interiors.dto.ServiceDTO;
import com.luxury.interiors.entity.InteriorService;
import com.luxury.interiors.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ServiceService {

    private final ServiceRepository serviceRepository;

    public InteriorService createService(ServiceDTO serviceDTO) {
        InteriorService service = InteriorService.builder()
                .title(serviceDTO.getTitle())
                .description(serviceDTO.getDescription())
                .category(serviceDTO.getCategory())
                .image(serviceDTO.getImage())
                .active(serviceDTO.getActive() != null ? serviceDTO.getActive() : true)
                .build();
        return serviceRepository.save(service);
    }

    public List<ServiceDTO> getAllServices() {
        return serviceRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List
