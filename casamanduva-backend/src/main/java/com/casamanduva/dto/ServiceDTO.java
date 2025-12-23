package com.casamanduva.dto;


import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ServiceDTO {

    private Long id;
    private String title;
    private String description;
    private String category;
    private String image;
    private Boolean active;
}
