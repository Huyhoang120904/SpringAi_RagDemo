package com.hoanghocdev.springaidemo.service.ingestionService;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.document.Document;
import org.springframework.ai.reader.ExtractedTextFormatter;
import org.springframework.ai.reader.pdf.PagePdfDocumentReader;
import org.springframework.ai.reader.pdf.config.PdfDocumentReaderConfig;
import org.springframework.ai.reader.tika.TikaDocumentReader;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.print.Doc;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@Slf4j
public class IngestionServiceImpl {

    VectorStore vectorStore;
    ObjectMapper objectMapper;

    public int ingest(MultipartFile file, String metadataJson) throws IOException {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }

        Map<String, Object> metadata = parseMetadata(metadataJson);
        metadata.put("fileName", file.getOriginalFilename());
        metadata.put("fileSize", file.getSize());
        metadata.put("contentType", file.getContentType());
        metadata.put("uploadTimestamp", System.currentTimeMillis());

        List<Document> documents;

        String contentType = file.getContentType();
        String fileName = file.getOriginalFilename();

        if (contentType != null && contentType.equals("application/pdf")) {
            documents = processPdfDocument(file, metadata);
        } else if (fileName != null && (fileName.endsWith(".txt") || fileName.endsWith(".md"))) {
            documents = processTextDocument(file, metadata);
        } else if (fileName != null && (fileName.endsWith(".doc") || fileName.endsWith(".docx"))) {
            documents = processWordDocument(file, metadata);
        } else if (contentType != null && contentType.startsWith("text/")) {
            documents = processTextDocument(file, metadata);
        } else {
            throw new IllegalArgumentException("Unsupported file type: " + contentType);
        }

        if (documents.isEmpty()) {
            throw new IllegalArgumentException("No content could be extracted from the file");
        }

        TokenTextSplitter splitter = new TokenTextSplitter(
                200,
                200,
                5,
                10,
                false
        );

        List<Document> splitDocs = splitter.apply(documents);

        log.info("Split {} documents into {} chunks", documents.size(), splitDocs.size());

        vectorStore.add(splitDocs);

        log.info("Successfully ingested {} document chunks to vector store", splitDocs.size());
        return splitDocs.size();
    }

    private int ingestPlainText(String content, String metadataJson) {
        if (content == null || content.trim().isEmpty()) {
            throw new IllegalArgumentException("Content is empty");
        }

        Map<String, Object> metadata = parseMetadata(metadataJson);
        metadata.put("contentType", "text/plain");
        metadata.put("uploadTimestamp", System.currentTimeMillis());

        Document document = new Document(content, metadata);

        TokenTextSplitter splitter = new TokenTextSplitter(
                200,
                200,
                5,
                10,
                false
        );

        List<Document> splitDocs = splitter.apply(List.of(document));

        vectorStore.add(splitDocs);

        log.info("Successfully ingested {} document chunks to vector store", splitDocs.size());
        return splitDocs.size();
    }

    private List<Document> processWordDocument(MultipartFile file, Map<String, Object> metadata) throws IOException {
        ByteArrayResource resource = new ByteArrayResource(file.getBytes()) {
            @Override
            public String getFilename() {
                return file.getOriginalFilename();
            }
        };


        TikaDocumentReader tikaDocumentReader = new TikaDocumentReader(resource);

        List<Document> documents = tikaDocumentReader.get();
        documents.forEach(doc -> doc.getMetadata().putAll(metadata));

        return documents;
    }

    private List<Document> processTextDocument(MultipartFile file, Map<String, Object> metadata) throws IOException {
        log.info("Processing text document: {}", file.getOriginalFilename());

        String content = new String(file.getBytes());

        if (content.trim().isEmpty()) {
            throw new IllegalArgumentException("Text file is empty");
        }

        Document document = new Document(content, metadata);
        log.info("Extracted {} characters from text file", content.length());

        return List.of(document);
    }

    private List<Document> processPdfDocument(MultipartFile file, Map<String, Object> metadata) {
        PdfDocumentReaderConfig config = PdfDocumentReaderConfig.builder()
                .withPageExtractedTextFormatter(
                        new ExtractedTextFormatter.Builder()
                                .withNumberOfBottomTextLinesToDelete(3)
                                .withNumberOfTopPagesToSkipBeforeDelete(1)
                                .build()
                )
                .withPagesPerDocument(1)
                .build();

        PagePdfDocumentReader pdfDocumentReader = new PagePdfDocumentReader(file.getResource(), config);

        List<Document> documents = pdfDocumentReader.get();

        documents.forEach(doc -> {
            doc.getMetadata().putAll(metadata);
            doc.getMetadata().put("pageNumber", doc.getMetadata().get("page_number"));
        });

        return documents;
    }


    private Map<String, Object> parseMetadata(String metadataJson) {
        if (metadataJson == null || metadataJson.trim().isEmpty()) {
            return new HashMap<>();
        }

        try {
            Map<String, Object> parsed = objectMapper.readValue(
                    metadataJson,
                    new TypeReference<Map<String, Object>>() {
                    }
            );
            log.debug("Parsed metadata: {}", parsed);
            return parsed;
        } catch (Exception e) {
            log.warn("Failed to parse metadata JSON: {}, using empty metadata", e.getMessage());
            return new HashMap<>();
        }
    }


}
