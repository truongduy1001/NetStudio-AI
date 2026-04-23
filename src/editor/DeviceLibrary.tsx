import React from 'react';
import { DeviceData } from '@/types';
import { DeviceIcon } from '@/components/DeviceIcon';
import { Network } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const DEVICES: { type: DeviceData['type']; label: string; description: string }[] = [
  { type: 'router', label: 'Router', description: 'Layer 3 routing device' },
  { type: 'switch', label: 'Switch', description: 'Layer 2/3 switching' },
  { type: 'firewall', label: 'Firewall', description: 'Security appliance' },
  { type: 'server', label: 'Server', description: 'Compute node' },
  { type: 'pc', label: 'PC', description: 'End-user client' },
  { type: 'ap', label: 'Access Point', description: 'Wireless access' },
  { type: 'cloud', label: 'Cloud', description: 'WAN / Internet link' },
  { type: 'printer', label: 'Printer', description: 'Network printer' },
  { type: 'nas', label: 'NAS', description: 'Network storage' },
];

export const DeviceLibrary = () => {
  const { t } = useTranslation();

  const onDragStart = (event: React.DragEvent, nodeType: string, label: string) => {
    event.dataTransfer.setData('application/reactflow/type', 'customDevice');
    event.dataTransfer.setData('application/reactflow/deviceType', nodeType);
    event.dataTransfer.setData('application/reactflow/label', label);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-[220px] bg-white border-r border-gray-200 h-full flex flex-col p-4">
      <div className="text-[12px] font-bold uppercase tracking-[0.05em] text-gray-500 mb-3">{t.editor.devices}</div>
      <div className="text-xs text-gray-500 mb-4">{t.devices.dragDrop}</div>
      <div className="flex-1 overflow-y-auto space-y-2">
        {DEVICES.map((dev) => (
          <div 
            key={dev.type}
            onDragStart={(event) => onDragStart(event, dev.type, dev.label)}
            draggable
            className="flex items-center gap-3 p-[10px] border border-gray-200 rounded-lg cursor-grab active:cursor-grabbing hover:border-blue-600 hover:shadow-[0_2px_4px_rgba(0,0,0,0.05)] bg-white transition-all"
          >
            <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
              <DeviceIcon type={dev.type} className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-gray-900 leading-tight">{dev.label}</div>
              <div className="text-[11px] text-gray-500 line-clamp-1">{dev.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
