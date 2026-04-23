import React from 'react';
import { BaseEdge, EdgeProps, getBezierPath, getSmoothStepPath } from '@xyflow/react';
import { LinkData } from '@/types';

export const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
}: EdgeProps<LinkData>) => {
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const isUp = (data as any)?.status !== 'down';
  const color = selected ? '#2563eb' : isUp ? '#9ca3af' : '#ef4444';
  const strokeWidth = selected ? 3 : 2;
  const strokeDasharray = (data as any)?.type === 'wireless' ? '5,5' : 'none';

  return (
    <>
      <BaseEdge 
        id={id} 
        path={edgePath} 
        style={{ stroke: color, strokeWidth, strokeDasharray }} 
      />
    </>
  );
};
