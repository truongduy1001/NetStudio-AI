import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { TopologyNode } from '@/types';
import { DeviceIcon } from '@/components/DeviceIcon';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store';

export const CustomDeviceNode = ({ id, data, selected }: NodeProps<TopologyNode>) => {
  const isSelected = selected;
  return (
    <div className={cn(
      "bg-white border-2 rounded-[12px] p-3 flex flex-col items-center gap-2 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] w-[100px] transition-all",
      isSelected ? "border-blue-600 outline outline-2 outline-blue-600/20" : "border-gray-200"
    )}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-gray-400" />
      <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-blue-600">
        <DeviceIcon type={data.type as any} className="w-5 h-5" />
      </div>
      <div className="text-[11px] font-semibold text-center overflow-hidden text-ellipsis whitespace-nowrap w-full text-gray-900">{data.name}</div>
      {data.ipAddress && <div className="text-[9px] text-gray-500 font-mono">{data.ipAddress}</div>}
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-gray-400" />
    </div>
  );
};
