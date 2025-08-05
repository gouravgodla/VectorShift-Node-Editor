import React, { useState, useCallback, useMemo } from "react";
import {
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  useReactFlow,
} from "reactflow";
import type { NodeTypes } from "reactflow";

import NodeEditor from "./components/NodeEditor";
import Toolbar from "./components/Toolbar";
import CustomNode from "./components/nodes/CustomNode";
import TextNode from "./components/nodes/TextNode";
import { NODE_DEFINITIONS, INITIAL_NODES } from "./constants";
import type { CustomNode as CustomNodeType, CustomEdge } from "./types";

const App: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const { deleteElements } = useReactFlow();

  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNode = useCallback(
    (nodeTypeKey: string) => {
      const nodeDefinition = NODE_DEFINITIONS[nodeTypeKey];
      if (!nodeDefinition) return;

      const newNode: CustomNodeType = {
        id: `${nodeTypeKey}-${Date.now()}`,
        type: nodeDefinition.type,
        position: {
          x: Math.random() * 400 + 200,
          y: Math.random() * 200 + 100,
        },
        data: {
          ...nodeDefinition,
          description: `A new ${nodeDefinition.label}.`,
        },
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  const onDelete = useCallback(() => {
    const nodesToDelete = nodes.filter((n) => n.selected);
    const edgesToDelete = edges.filter((e) => e.selected);
    deleteElements({ nodes: nodesToDelete, edges: edgesToDelete });
  }, [nodes, edges, deleteElements]);

  const nodeTypes: NodeTypes = useMemo(
    () => ({
      custom: CustomNode,
      text: TextNode,
    }),
    []
  );

  const hasSelection = useMemo(
    () => nodes.some((n) => n.selected) || edges.some((e) => e.selected),
    [nodes, edges]
  );

  return (
    <div className="w-screen h-screen flex">
      <Toolbar
        addNode={addNode}
        nodes={nodes}
        edges={edges}
        onDelete={onDelete}
        hasSelection={hasSelection}
      />
      <main className="flex-grow h-full">
        <NodeEditor
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onUpdateEdges={setEdges}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
        />
      </main>
    </div>
  );
};

export default App;
