package com.synapse.graph.service;

import org.springframework.stereotype.Service;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TextProcessingService {

    public String cleanText(String text) {
        if (text == null) return "";
        return text.replaceAll("\\s+", " ").trim();
    }

    public List<String> extractTopics(String text) {
        // Simple heuristic: split by sentences or bullet points for now.
        // In a real app, this would be more sophisticated or handled by NLP service.
        return Arrays.stream(text.split("[.!?\n]"))
                .map(String::trim)
                .filter(s -> s.length() > 5 && s.length() < 100)
                .distinct()
                .collect(Collectors.toList());
    }
}
