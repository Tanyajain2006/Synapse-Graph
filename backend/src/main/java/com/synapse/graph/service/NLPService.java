package com.synapse.graph.service;

import com.synapse.graph.model.GraphEdge;
import com.synapse.graph.model.GraphNode;
import com.synapse.graph.model.GraphResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class NLPService {

    public GraphResponse extractGraph(String syllabusText) {

        List<GraphNode> nodes = new ArrayList<>();
        List<GraphEdge> edges = new ArrayList<>();

        if (syllabusText.toLowerCase().contains("computer science") ||
            syllabusText.toLowerCase().contains("theory")) {

            nodes.add(new GraphNode("n1", "Set Theory"));
            nodes.add(new GraphNode("n2", "Regular Languages"));
            nodes.add(new GraphNode("n3", "Context-Free Grammars"));
            nodes.add(new GraphNode("n4", "Turing Machines"));
            nodes.add(new GraphNode("n5", "Complexity Theory"));

            edges.add(new GraphEdge("e1", "n1", "n2"));
            edges.add(new GraphEdge("e2", "n2", "n3"));
            edges.add(new GraphEdge("e3", "n3", "n4"));
            edges.add(new GraphEdge("e4", "n4", "n5"));

        } else {

            nodes.add(new GraphNode("n1", "Introduction"));
            nodes.add(new GraphNode("n2", "Basics"));
            nodes.add(new GraphNode("n3", "Advanced Topics"));

            edges.add(new GraphEdge("e1", "n1", "n2"));
            edges.add(new GraphEdge("e2", "n2", "n3"));
        }

        return new GraphResponse(nodes, edges);
    }
}