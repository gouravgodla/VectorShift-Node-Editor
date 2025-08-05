// import React from 'react';
// import ReactFlow, {
//   Controls,
//   Background,
//   MiniMap,
//   BackgroundVariant,
//   OnNodesChange,
//   OnEdgesChange,
//   OnConnect,
// } from 'reactflow';
// import type { CustomNode, CustomEdge } from '../types';
// import type { NodeTypes } from 'reactflow';

// interface NodeEditorProps {
//   nodes: CustomNode[];
//   edges: CustomEdge[];
//   onNodesChange: OnNodesChange;
//   onEdgesChange: OnEdgesChange;
//   onConnect: OnConnect;
//   nodeTypes: NodeTypes;
// }

// const NodeEditor: React.FC<NodeEditorProps> = ({
//   nodes,
//   edges,
//   onNodesChange,
//   onEdgesChange,
//   onConnect,
//   nodeTypes
// }) => {
//   return (
//     <div className="w-full h-full">
//       <ReactFlow
//         nodes={nodes}
//         edges={edges}
//         onNodesChange={onNodesChange}
//         onEdgesChange={onEdgesChange}
//         onConnect={onConnect}
//         nodeTypes={nodeTypes}
//         fitView
//         className="bg-gray-900"
//         proOptions={{ hideAttribution: true }}
//       >
//         <Controls />
//         <MiniMap nodeStrokeWidth={3} zoomable pannable />
//         <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#4b5563" />
//       </ReactFlow>
//     </div>
//   );
// };

// export default NodeEditor;

import React from "react";
import ReactFlow, {
  Controls,
  Background,
  MiniMap,
  BackgroundVariant,
  OnNodesChange,
  OnEdgesChange,
  Connection,
  Edge,
  addEdge,
} from "reactflow";
import type { CustomNode, CustomEdge } from "../types";
import type { NodeTypes } from "reactflow";
import { toast } from "sonner"; // or use any alert/toast method

interface NodeEditorProps {
  nodes: CustomNode[];
  edges: CustomEdge[];
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onUpdateEdges: (edges: CustomEdge[]) => void;
  nodeTypes: NodeTypes;
}

const NodeEditor: React.FC<NodeEditorProps> = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onUpdateEdges,
  nodeTypes,
}) => {
  const onConnect = (connection: Connection) => {
    const sourceNode = nodes.find((n) => n.id === connection.source);
    const targetNode = nodes.find((n) => n.id === connection.target);

    const sourceValid = sourceNode?.data?.outputs?.some(
      (o) => o.id === connection.sourceHandle
    );
    const targetValid = targetNode?.data?.inputs?.some(
      (i) => i.id === connection.targetHandle
    );

    if (!sourceValid || !targetValid) {
      toast.error(`❌ Invalid connection: source or target handle not found.`);
      console.warn("Invalid connection:", connection);
      return;
    }

    // ✅ Valid connection, add it
    onUpdateEdges(addEdge(connection, edges));
  };

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect} // ✅ Use safe validator
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-900"
        proOptions={{ hideAttribution: true }}
      >
        <Controls />
        <MiniMap nodeStrokeWidth={3} zoomable pannable />
        <Background
          variant={BackgroundVariant.Dots}
          gap={16}
          size={1}
          color="#4b5563"
        />
      </ReactFlow>
    </div>
  );
};

export default NodeEditor;
