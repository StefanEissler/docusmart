package com.example.docusmart.repositories;

import org.springframework.data.repository.reactive.ReactiveCrudRepository;

import com.example.docusmart.entities.Document;

public interface DocumentRepository extends ReactiveCrudRepository<Document, Long> {
}