package com.project.Ai_Question_backend.Controller;

import com.project.Ai_Question_backend.Service.GroqAIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AiController {

    @Autowired
    private GroqAIService groqAIService;

    @PostMapping("/generate")
    public List<Map<String, String>> generateQuestions(@RequestBody Map<String, Object> request) {
        String topic = (String) request.get("topic");
        String jobRole = (String) request.get("jobRole");
        boolean includeAnswers = (Boolean) request.get("includeAnswers");
        String difficulty = (String) request.get("difficulty");
        String countStr = request.get("count").toString();
        int count = Integer.parseInt(countStr);

        String prompt = String.format("""
                Generate %d %s-level interview questions for the role of %s
                based on the topic %s.
                %s
                Return the output as a JSON array of objects like:
                [{"q": "...", "a": "..."}, ...]
                If answers are not included, set "a" to an empty string.
                Only return valid JSON. No extra text, no markdown, no explanation.
                """,
                count,
                difficulty,
                jobRole,
                topic,
                includeAnswers
                        ? "Include short, clear answers for each question."
                        : "Do not include answers."
        );

        return groqAIService.getGroqResponse(prompt);
    }
}
