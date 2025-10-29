package com.hoanghocdev.springaidemo.config;


import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.ai.openai.OpenAiChatOptions;
import org.springframework.ai.openai.api.OpenAiApi;
import org.springframework.ai.rag.retrieval.search.DocumentRetriever;
import org.springframework.ai.rag.retrieval.search.VectorStoreDocumentRetriever;
import org.springframework.ai.vectorstore.qdrant.QdrantVectorStore;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.Resource;

@Configuration
public class RagConfig {

    @Value("${spring.ai.openai.api-key}")
    private String apiKey;

    @Value("classpath:templates/DefaultSystemPrompt.st")
    private Resource defaultSystemPromptResource;

    @Bean
    public OpenAiApi openAiApi() {
        return OpenAiApi.builder().apiKey(apiKey).build();
    }


    @Bean
    public OpenAiChatModel openAiChatModel(OpenAiApi openAiApi) {
        OpenAiChatOptions options = OpenAiChatOptions.builder()
                .temperature(0.7)
                .maxTokens(150)
                .model("gpt-3.5-turbo")
                .build();

        return OpenAiChatModel.builder().openAiApi(openAiApi).defaultOptions(options).build();
    }

    @Bean
    public ChatClient chatClient(ChatClient.Builder builder) {
        return builder
                .defaultSystem(promptSystemSpec -> promptSystemSpec.text(defaultSystemPromptResource))
                .build();
    }

    @Bean
    public DocumentRetriever documentRetriever(QdrantVectorStore vectorStore){
        return VectorStoreDocumentRetriever.builder()
                .vectorStore(vectorStore)
                .topK(5)
                .similarityThreshold(0.75)
                .build();
    }



}
