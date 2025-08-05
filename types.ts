
import type React from 'react';
import type { Node, Edge } from 'reactflow';

export interface HandleSpec {
  id: string;
  label: string;
}

export interface NodeData {
  icon: React.ReactNode;
  label: string;
  type: string;
  description?: string;
  inputs?: HandleSpec[];
  outputs?: HandleSpec[];
  // For TextNode
  text?: string;
}

export type CustomNode = Node<NodeData>;
export type CustomEdge = Edge;

export interface PipelineResponse {
  num_nodes: number;
  num_edges: number;
  is_dag: boolean;
}