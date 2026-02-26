package com.example.docusmart.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DocumentResponseDTO {
    private String fileName;
    private String vendor;
    private Double amount;
    private String date;
    private String iban;
}