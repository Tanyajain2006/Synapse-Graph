package com.synapse.graph.service;

import com.synapse.graph.model.GraphEdge;
import com.synapse.graph.model.GraphNode;
import com.synapse.graph.model.GraphResponse;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class GraphService {

    private GraphResponse currentGraph; // Store current graph state

    public void setCurrentGraph(GraphResponse graph) {
        this.currentGraph = graph;
    }

    public List<String> getPrerequisites(String targetNodeId) {
        if (currentGraph == null) return Collections.emptyList();

        Set<String> prerequisites = new HashSet<>();
        dfs(targetNodeId, prerequisites);
        prerequisites.remove(targetNodeId); // Exclude the target node itself
        return new ArrayList<>(prerequisites);
    }

    private void dfs(String nodeId, Set<String> visited) {
        if (visited.contains(nodeId)) return;
        visited.add(nodeId);

        // Find all incoming edges (prerequisites) for this node
        for (GraphEdge edge : currentGraph.getEdges()) {
            if (edge.getTarget().equals(nodeId)) {
                dfs(edge.getSource(), visited);
            }
        }
    }
}
