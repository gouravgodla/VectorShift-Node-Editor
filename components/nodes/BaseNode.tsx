import React from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeData } from '../../types';

const HandleWithLabel: React.FC<{
  spec: { id: string, label: string },
  type: 'source' | 'target',
  position: Position
}> = ({ spec, type, position }) => {
  const isLeft = position === Position.Left;
  return (
    <div className="relative flex items-center h-8">
      <Handle
        type={type}
        position={position}
        id={spec.id}
        className="!bg-teal-500 !w-3 !h-3"
      />
      <label className={`text-xs text-gray-400 ${isLeft ? 'pl-5' : 'pr-5'}`}>
        {spec.label}
      </label>
    </div>
  );
};

interface BaseNodeProps {
  data: NodeData;
  children?: React.ReactNode;
}

const BaseNode: React.FC<BaseNodeProps> = ({ data, children }) => {
  return (
    <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg shadow-xl w-64">
      <div className="flex items-center p-2 border-b border-gray-600/50 bg-gray-900/30 rounded-t-lg">
        <div className="w-8 h-8 flex items-center justify-center mr-2">{data.icon}</div>
        <h3 className="text-md font-bold text-gray-200">{data.label}</h3>
      </div>

      <div className="flex justify-between">
        <div className="flex flex-col space-y-1 p-2">
          {data.inputs?.map(input => (
            <HandleWithLabel key={input.id} spec={input} type="target" position={Position.Left} />
          ))}
        </div>
        <div className="flex flex-col space-y-1 p-2 items-end">
          {data.outputs?.map(output => (
            <HandleWithLabel key={output.id} spec={output} type="source" position={Position.Right} />
          ))}
        </div>
      </div>
      
      {children && <div className="p-3 pt-0 text-sm text-gray-300">{children}</div>}
    </div>
  );
};

export default React.memo(BaseNode);