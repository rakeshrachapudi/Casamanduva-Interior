package com.casamanduva.entity;


import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "projects")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(min = 3, max = 150)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String location;

    private String category;

    private String image;

    private LocalDate completionDate;

    @Builder.Default
    private Boolean featured = false;
}
