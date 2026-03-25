package com.synapse.graph.controller;

import com.synapse.graph.model.GraphResponse;
import com.synapse.graph.service.GraphService;
import com.synapse.graph.service.UploadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.io.IOException;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class UploadController {

    private final UploadService uploadService;
    private final GraphService graphService;

    @PostMapping("/upload")
    public ResponseEntity<GraphResponse> uploadSyllabus(@RequestParam("file") MultipartFile file) {
        try {
            GraphResponse graph = uploadService.processUpload(file);
            return ResponseEntity.ok(graph);
        } catch (IOException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/prerequisites/{nodeId}")
    public ResponseEntity<List<String>> getPrerequisites(@PathVariable String nodeId) {
        return ResponseEntity.ok(graphService.getPrerequisites(nodeId));
    }
}