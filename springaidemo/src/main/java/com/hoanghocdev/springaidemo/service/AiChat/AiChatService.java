package com.hoanghocdev.springaidemo.service.AiChat;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.ai.rag.Query;
import org.springframework.ai.rag.retrieval.search.DocumentRetriever;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class AiChatService {
    ChatClient chatClient;
    DocumentRetriever retriever;




    public String processUserInput(String input) {

        List<Document> contextDocs = retriever.retrieve(Query.builder().text(input).build());
        String context = contextDocs.stream()
                .map(Document::getText)
                .collect(Collectors.joining("\n"));

//        return chatClient.call(prompt).getResult().getOutput().getContent();

        String userMessage = """
                You are a flight assistant.
                Context: %s
                User question: %s
                """.formatted(context, input);

        return chatClient.prompt()
                .user(userMessage)
                .call().content();
    }


}
