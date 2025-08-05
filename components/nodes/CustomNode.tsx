
import React from 'react';
import type { NodeProps } from 'reactflow';
import BaseNode from './BaseNode';
import type { NodeData } from '../../types';

const CustomNode: React.FC<NodeProps<NodeData>> = ({ data }) => {
  return (
    <BaseNode data={data}>
      {data.description && (
        <p className="text-gray-400">{data.description}</p>
      )}
    </BaseNode>
  );
};

export default React.memo(CustomNode);
