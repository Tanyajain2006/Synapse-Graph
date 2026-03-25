import React, { useState, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { getPrerequisites } from '../services/api';
import { AlertCircle, Info, ChevronRight, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GraphPage = ({ data, onReset }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [prereqs, setPrereqs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (data) {
      // Basic layout: horizontal distribution
      const formattedNodes = data.nodes.map((node, index) => ({
        id: node.id,
        data: { label: node.label },
        position: { x: index * 250, y: (index % 2) * 100 + 100 },
        className: 'node-default',
      }));

      const formattedEdges = data.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        animated: true,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: '#475569',
        },
      }));

      setNodes(formattedNodes);
      setEdges(formattedEdges);
    }
  }, [data]);

  const onNodeClick = async (_, node) => {
    setSelectedNode(node);
    setLoading(true);
    try {
      const prerequisites = await getPrerequisites(node.id);
      setPrereqs(prerequisites);

      // Highlight nodes
      setNodes((nds) =>
        nds.map((n) => {
          let className = 'node-default';
          if (n.id === node.id) className = 'node-weak';
          else if (prerequisites.includes(n.id)) className = 'node-prereq';
          return { ...n, className };
        })
      );

      // Highlight edges
      setEdges((eds) =>
        eds.map((e) => {
          const isPrereqEdge = (prerequisites.includes(e.source) && prerequisites.includes(e.target)) ||
                             (prerequisites.includes(e.source) && e.target === node.id);
          return {
            ...e,
            style: { stroke: isPrereqEdge ? '#f59e0b' : '#475569', strokeWidth: isPrereqEdge ? 3 : 2 },
          };
        })
      );
    } catch (err) {
      console.error('Error fetching prerequisites:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearSelection = () => {
    setSelectedNode(null);
    setPrereqs([]);
    setNodes((nds) => nds.map((n) => ({ ...n, className: 'node-default' })));
    setEdges((eds) =>
      eds.map((e) => ({
        ...e,
        style: { stroke: '#475569', strokeWidth: 2 },
      }))
    );
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 bg-secondary border-r border-gray-800 flex flex-col shadow-2xl z-10">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-primary flex items-center gap-2">
              Synapse Graph
            </h2>
            <button 
              onClick={onReset}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400"
              title="Upload new syllabus"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Interactive roadmap of your syllabus. Click a node to identify prerequisites.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                key="selected"
              >
                <div className="flex items-center gap-2 mb-2 text-red-400">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm font-semibold uppercase tracking-wider">Target Topic</span>
                </div>
                <h3 className="text-2xl font-bold mb-6 text-white leading-tight">
                  {selectedNode.data.label}
                </h3>

                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3 text-amber-400">
                    <Info className="w-4 h-4" />
                    <span className="text-sm font-semibold uppercase tracking-wider">Prerequisites</span>
                  </div>
                  {prereqs.length > 0 ? (
                    <div className="space-y-3">
                      {prereqs.map((pid) => {
                        const pNode = nodes.find(n => n.id === pid);
                        return (
                          <div 
                            key={pid}
                            className="flex items-center gap-2 p-3 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-amber-500/50 transition-all group"
                          >
                            <ChevronRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition-transform" />
                            <span className="text-gray-300">{pNode?.data.label || pid}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic text-sm p-4 bg-gray-800/30 rounded-lg border border-dashed border-gray-700">
                      No prerequisites found for this topic.
                    </p>
                  )}
                </div>

                <button
                  onClick={clearSelection}
                  className="w-full py-2 px-4 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm font-medium transition-colors"
                >
                  Clear Selection
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                key="empty"
                className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50"
              >
                <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700">
                  <Info className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-300">No topic selected</h4>
                  <p className="text-xs text-gray-500 mt-2 px-4">
                    Click any node in the graph to view its foundational prerequisites.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-4 bg-gray-900/50 border-t border-gray-800">
           <div className="flex items-center justify-between text-[10px] text-gray-600 uppercase tracking-widest font-bold">
              <span>Status</span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                Live
              </span>
           </div>
        </div>
      </div>

      {/* Main Graph Area */}
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          fitView
          className="bg-background"
        >
          <Background color="#1e293b" gap={20} />
          <Controls className="bg-secondary border-gray-700 fill-white" />
          <MiniMap 
            nodeColor={(n) => {
              if (n.className === 'node-weak') return '#ef4444';
              if (n.className === 'node-prereq') return '#f59e0b';
              return '#1e293b';
            }}
            maskColor="rgba(0, 0, 0, 0.7)"
            className="bg-secondary rounded-lg border border-gray-700"
          />
        </ReactFlow>
      </div>
    </div>
  );
};

export default GraphPage;
