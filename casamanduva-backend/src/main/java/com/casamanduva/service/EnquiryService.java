package com.casamanduva.service;


import com.casamanduva.dto.EnquiryDTO;
import com.casamanduva.entity.Enquiry;
import com.casamanduva.repository.EnquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;

    public Enquiry createEnquiry(EnquiryDTO enquiryDTO) {
        Enquiry enquiry = Enquiry.builder()
                .name(enquiryDTO.getName())
                .email(enquiryDTO.getEmail())
                .phone(enquiryDTO.getPhone())
                .service(enquiryDTO.getService())
                .message(enquiryDTO.getMessage())
                .status("NEW")
                .build();
        return enquiryRepository.save(enquiry);
    }

    public List<EnquiryDTO> getAllEnquiries() {
        return enquiryRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public EnquiryDTO getEnquiryById(Long id) {
        return enquiryRepository.findById(id)
                .map(this::convertToDTO)
                .orElse(null);
    }

    public List<EnquiryDTO> getEnquiriesByStatus(String status) {
        return enquiryRepository.findByStatus(status).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public void deleteEnquiry(Long id) {
        enquiryRepository.deleteById(id);
    }

    private EnquiryDTO convertToDTO(Enquiry enquiry) {
        return EnquiryDTO.builder()
                .name(enquiry.getName())
                .email(enquiry.getEmail())
                .phone(enquiry.getPhone())
                .service(enquiry.getService())
                .message(enquiry.getMessage())
                .build();
    }
}
