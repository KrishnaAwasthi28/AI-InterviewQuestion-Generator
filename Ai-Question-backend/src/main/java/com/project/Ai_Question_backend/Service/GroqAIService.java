package com.project.Ai_Question_backend.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Service
public class GroqAIService {

    @Value("${groq.api.key}")
    private String GROQ_API_KEY;

    private final WebClient webClient = WebClient.builder()
            .baseUrl("https://api.groq.com/openai/v1/chat/completions")
            .defaultHeader("Content-Type", "application/json")
            .build();

    public List<Map<String, String>> getGroqResponse(String prompt) {
        try {
            Map<String, Object> requestBody = Map.of(
                    "model", "llama-3.3-70b-versatile",
                    "messages", List.of(
                            Map.of("role", "system", "content", "You are an AI interview question generator."),
                            Map.of("role", "user", "content", prompt)
                    ),
                    "temperature", 0.7
            );

            String responseJson = webClient.post()
                    .contentType(MediaType.APPLICATION_JSON)
                    .header("Authorization", "Bearer " + GROQ_API_KEY)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(responseJson);
            String aiText = root.path("choices").get(0).path("message").path("content").asText();

            return mapper.readValue(aiText, List.class);

        } catch (Exception e) {
            throw new RuntimeException("Error fetching response from Groq: " + e.getMessage());
        }
    }
}
