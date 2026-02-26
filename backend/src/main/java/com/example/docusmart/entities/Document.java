package com.example.docusmart.entities;

import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Table("documents") 
@Data
@Builder 
@AllArgsConstructor
@NoArgsConstructor
public class Document {
    @Id
    private Long id;
    private String fileName;
    private String rawText;
    private String extractedData; // Json from the LLM
    private Double amount;
    private LocalDateTime processedAt;
}