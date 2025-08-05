
import React, { useState } from 'react';
import { NODE_DEFINITIONS, TrashIcon } from '../constants';
import type { CustomNode, CustomEdge } from '../types';
import { submitPipeline } from '../services/pipelineService';

interface ToolbarProps {
  addNode: (nodeType: string) => void;
  nodes: CustomNode[];
  edges: CustomEdge[];
  onDelete: () => void;
  hasSelection: boolean;
}

const NodeButton: React.FC<{ nodeKey: string; onClick: () => void }> = ({ nodeKey, onClick }) => {
  const nodeDef = NODE_DEFINITIONS[nodeKey];
  return (
    <button
      onClick={onClick}
      className="flex items-center w-full p-2 text-left bg-gray-800 hover:bg-gray-700 rounded-md transition-colors duration-150"
    >
      {nodeDef.icon}
      <span className="ml-3 text-sm font-medium">{nodeDef.label}</span>
    </button>
  );
};

const Toolbar: React.FC<ToolbarProps> = ({ addNode, nodes, edges, onDelete, hasSelection }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await submitPipeline(nodes, edges);
      const dagMessage = result.is_dag
        ? "The pipeline is a valid Directed Acyclic Graph (DAG)."
        : "Warning: The pipeline contains a cycle and is not a valid DAG.";
      alert(
        `Pipeline Submission Analysis:\n\n- Nodes: ${result.num_nodes}\n- Edges: ${result.num_edges}\n\n${dagMessage}`
      );
    } catch (error) {
      alert("An error occurred while submitting the pipeline. Please check the console for details.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-shrink-0 h-full w-72 bg-gray-900/80 backdrop-blur-md p-4 border-r border-gray-700/50 shadow-2xl flex flex-col">
      <div className="flex-shrink-0 mb-6">
        <h1 className="text-2xl font-bold text-white">VectorShift</h1>
        <p className="text-sm text-gray-400">Node Editor</p>
      </div>

      <div className="flex-grow overflow-y-auto pr-2 space-y-4">
        <div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Core Nodes</h2>
          <div className="space-y-2">
            {['INPUT', 'OUTPUT', 'LLM', 'TEXT'].map(key => (
              <NodeButton key={key} nodeKey={key} onClick={() => addNode(key)} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-4">New Nodes</h2>
          <div className="space-y-2">
            {['PROMPT', 'CODE_EXECUTOR', 'CSV_LOADER', 'JSON_PARSER', 'FILTER'].map(key => (
              <NodeButton key={key} nodeKey={key} onClick={() => addNode(key)} />
            ))}
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 pt-4 border-t border-gray-700/50">
        <div className="space-y-2">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-teal-600 hover:bg-teal-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-colors duration-150 flex items-center justify-center"
          >
            {isSubmitting ? (
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : 'Submit Pipeline'}
          </button>
          <button
            onClick={onDelete}
            disabled={!hasSelection || isSubmitting}
            className="w-full bg-red-700 hover:bg-red-600 disabled:bg-gray-600/70 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-colors duration-150 flex items-center justify-center"
            aria-label="Delete selected nodes and edges"
          >
            <div className="w-5 h-5 mr-2"><TrashIcon /></div>
            <span>Delete Selected</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;