package com.example.docusmart.controller;

import org.springframework.http.codec.multipart.FilePart;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;

import com.example.docusmart.dto.DocumentResponseDTO;
import com.example.docusmart.services.AnalysisService;
import reactor.core.publisher.Mono;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/documents")
public class DocumentController {
    
    private final AnalysisService analysisService;

    public DocumentController(AnalysisService analysisService) {
        this.analysisService = analysisService;
    }

    /**
     * @param filePart
     * @return
     */
    @PostMapping(value = "/upload", consumes = "text/*")
    public Mono<DocumentResponseDTO> uploadAndAnalyze(@RequestPart("file") FilePart filePart) {
        return filePart.content()
            .map(dataBuffer -> {
                byte[] bytes = new byte[dataBuffer.readableByteCount()];
                dataBuffer.read(bytes);
                return new String(bytes);
            })
            .collectList()
            .map(list -> String.join("", list))
            .flatMap(text -> analysisService.extractAndSave(text, filePart.filename()));
    }
}