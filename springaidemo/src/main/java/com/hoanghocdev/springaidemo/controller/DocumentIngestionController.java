package com.hoanghocdev.springaidemo.controller;

import com.hoanghocdev.springaidemo.service.ingestionService.IngestionServiceImpl;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class DocumentIngestionController {

    private final IngestionServiceImpl ingestionService;

    @PostMapping("/ingest")
    public ResponseEntity<Map<String, Object>> ingestDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "metadata", required = false, defaultValue = "{}") String metadata) {

        if (file.isEmpty()) {
            log.warn("Received empty file");
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "File cannot be empty"));
        }

        log.info("Received file for ingestion: {}, size: {} bytes, type: {}",
                file.getOriginalFilename(),
                file.getSize(),
                file.getContentType());

        try {
            int chunksCreated = ingestionService.ingest(file, metadata);
            
            log.info("Successfully ingested document: {} ({} chunks created)",
                    file.getOriginalFilename(),
                    chunksCreated);

            return ResponseEntity.ok(Map.of(
                    "message", "Document ingested successfully",
                    "filename", file.getOriginalFilename(),
                    "chunksCreated", chunksCreated,
                    "fileSize", file.getSize(),
                    "contentType", file.getContentType() != null ? file.getContentType() : "unknown"
            ));

        } catch (IllegalArgumentException e) {
            log.error("Invalid file or metadata: {}", e.getMessage());
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));

        } catch (Exception e) {
            log.error("Error ingesting document: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to ingest document: " + e.getMessage()));
        }
    }

    @PostMapping("/ingest/batch")
    public ResponseEntity<Map<String, Object>> ingestMultipleDocuments(
            @RequestParam("files") MultipartFile[] files,
            @RequestParam(value = "metadata", required = false, defaultValue = "{}") String metadata) {

        if (files == null || files.length == 0) {
            log.warn("Received empty files array");
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "No files provided"));
        }

        log.info("Received {} files for batch ingestion", files.length);

        int totalChunks = 0;
        int successCount = 0;
        int failureCount = 0;

        for (MultipartFile file : files) {
            if (!file.isEmpty()) {
                try {
                    int chunks = ingestionService.ingest(file, metadata);
                    totalChunks += chunks;
                    successCount++;
                    log.info("Successfully ingested: {} ({} chunks)", file.getOriginalFilename(), chunks);
                } catch (Exception e) {
                    failureCount++;
                    log.error("Failed to ingest {}: {}", file.getOriginalFilename(), e.getMessage());
                }
            }
        }

        return ResponseEntity.ok(Map.of(
                "message", "Batch ingestion completed",
                "totalFiles", files.length,
                "successCount", successCount,
                "failureCount", failureCount,
                "totalChunksCreated", totalChunks
        ));
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "service", "Document Ingestion Service"
        ));
    }

    @GetMapping("/supported-formats")
    public ResponseEntity<Map<String, Object>> getSupportedFormats() {
        return ResponseEntity.ok(Map.of(
                "supportedFormats", new String[]{
                        "PDF (.pdf)",
                        "Text files (.txt, .md)",
                        "Word documents (.doc, .docx)",
                        "Plain text (text/*)"
                },
                "maxFileSize", "Not specified - check server configuration",
                "notes", "Files are processed and split into chunks for vector storage"
        ));
    }
}

