package com.casamanduva.dto;


import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ResponseDTO {

    private Boolean success;
    private String message;
    private Object data;
    private LocalDateTime timestamp;

    public static ResponseDTO success(String message, Object data) {
        return ResponseDTO.builder()
                .success(true)
                .message(message)
                .data(data)
                .timestamp(LocalDateTime.now())
                .build();
    }

    public static ResponseDTO error(String message) {
        return ResponseDTO.builder()
                .success(false)
                .message(message)
                .timestamp(LocalDateTime.now())
                .build();
    }
}
