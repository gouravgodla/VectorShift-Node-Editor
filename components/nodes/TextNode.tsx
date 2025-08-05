
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { NodeProps, useUpdateNodeInternals } from 'reactflow';
import { NodeData, HandleSpec } from '../../types';
import BaseNode from './BaseNode';

const VARIABLE_REGEX = /{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g;

const TextNode: React.FC<NodeProps<NodeData>> = ({ id, data }) => {
  const [text, setText] = useState(data.text || '');
  const [dynamicInputs, setDynamicInputs] = useState<HandleSpec[]>([]);
  const updateNodeInternals = useUpdateNodeInternals();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'; // Reset height to shrink if needed
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${scrollHeight}px`;
    }
  }, [text]);

  // Parse variables from text to create dynamic input handles
  useEffect(() => {
    const variables = new Set<string>();
    let match;
    VARIABLE_REGEX.lastIndex = 0; // Reset regex state before execution
    while ((match = VARIABLE_REGEX.exec(text)) !== null) {
      variables.add(match[1]);
    }
    
    const newInputs: HandleSpec[] = Array.from(variables).map(v => ({ id: v, label: v }));
    
    // Only update if the handles have actually changed to prevent unnecessary re-renders
    if (JSON.stringify(newInputs) !== JSON.stringify(dynamicInputs)) {
        setDynamicInputs(newInputs);
        updateNodeInternals(id); // Inform React Flow about the new handles
    }
  }, [text, id, updateNodeInternals, dynamicInputs]); // Fixed: Added dynamicInputs to dependency array

  const onTextChange = useCallback((evt: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(evt.target.value);
  }, []);

  // Prepare the data for the BaseNode, combining static data with dynamic inputs
  const nodeDataForBase: NodeData = {
      ...data,
      inputs: dynamicInputs,
      outputs: [{ id: 'text', label: 'Text' }], // Text node has one static output
  };

  return (
    <BaseNode data={nodeDataForBase}>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={onTextChange}
          className="nodrag w-full p-2 bg-gray-900/50 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none overflow-hidden text-sm"
          rows={1}
          placeholder="Type text and {{variables}}..."
        />
    </BaseNode>
  );
};

export default React.memo(TextNode);
