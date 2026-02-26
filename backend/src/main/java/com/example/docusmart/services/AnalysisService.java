package com.example.docusmart.services;
import java.time.LocalDateTime;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import com.example.docusmart.dto.DocumentResponseDTO;
import com.example.docusmart.entities.Document;
import com.example.docusmart.repositories.DocumentRepository;

import reactor.core.publisher.Mono;

@Service
public class AnalysisService {
    private final DocumentRepository documentRepository;
    private final ChatClient chatClient;

    public AnalysisService(ChatClient.Builder builder, DocumentRepository documentRepository) {
        this.chatClient = builder.build();
        this.documentRepository = documentRepository;
    }

    public Mono<DocumentResponseDTO> extractAndSave(String text, String fileName) {
        String prompt = """
            Analysiere den folgenden Text einer Rechnung und extrahiere die Daten im JSON-Format.
            Verwende exakt diese Schlüssel: "vendor", "amount", "date", "iban".
            Wenn ein Wert nicht gefunden wird, schreibe null.
            Gib NUR das reine JSON zurück, keine Markdown-Formatierung.
            
            Text: %s
        """.formatted(text);
        
        return Mono.fromCallable(() -> chatClient.prompt()
            .user(prompt)
            .call()
            .content())
            .flatMap(json -> {
                Document doc = Document.builder()
                    .fileName(fileName)
                    .extractedData(json)
                    .processedAt(LocalDateTime.now())
                    .build();

                return documentRepository.save(doc)
                    .map(savedDoc -> {
                        return DocumentResponseDTO.builder()
                            .fileName(fileName)
                            .vendor("Extrahiert aus KI...")
                            .build();
                    });
            });
    }
}