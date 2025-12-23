package  com.casamanduva.dto;

import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectDTO {

    private Long id;
    private String title;
    private String description;
    private String location;
    private String category;
    private String image;
    private LocalDate completionDate;
    private Boolean featured;
}
