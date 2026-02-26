# DocuSmart AI – Intelligent Process Automation

Dieses Projekt demonstriert die automatisierte Verarbeitung und Analyse von unstrukturierten Dokumenten (PDF, Rechnungen) unter Verwendung moderner KI-Schnittstellen und einer reaktiven Softwarearchitektur.

## Tech Stack

- **Backend:** Java 21, Spring Boot 3.4, Spring AI (Vertex AI Gemini), Spring Data R2DBC
- **Frontend:** React (TypeScript), Vite, Tailwind CSS, Biome (Linting & Formatting)
- **Database:** PostgreSQL mit PGvector (für semantische Suche)
- **Infrastructure:** Docker & Docker Compose

## Features

- **KI-Extraktion:** Automatisches Auslesen von Metadaten (IBAN, Beträge, Daten) aus PDFs via Gemini.
- **Semantische Suche:** Dokumentensuche basierend auf Inhalten mittels Vector Embeddings.
- **Reactive Stream:** Echtzeit-Statusupdates während der Dokumentenverarbeitung.
- **Clean UI:** Modernes Dashboard zur Validierung extrahierter Daten.

## Setup & Start

1. **Infrastruktur starten:**
```bash
   docker-compose up -d
```


2. Backend Starten
```bash
cd backend && ./mvnw spring-boot:run
```

3. Frontend Starten
```bash
cd frontend && pnpm install && pnpm run dev
```