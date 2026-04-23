import React from 'react';
import { cn } from '@/lib/utils';
import { 
  Router, 
  Server, 
  Monitor, 
  Cloud, 
  Wifi, 
  Printer, 
  HardDrive, 
  ShieldAlert, 
  Network
} from 'lucide-react';
import { DeviceData } from '@/types';

export const DeviceIcon = ({ type, className }: { type: DeviceData['type'], className?: string }) => {
  const props = { className: cn("w-5 h-5", className) };
  switch (type) {
    case 'router': return <Router {...props} />;
    case 'switch': return <Network {...props} />;
    case 'firewall': return <ShieldAlert {...props} />;
    case 'server': return <Server {...props} />;
    case 'pc': return <Monitor {...props} />;
    case 'ap': return <Wifi {...props} />;
    case 'cloud': return <Cloud {...props} />;
    case 'printer': return <Printer {...props} />;
    case 'nas': return <HardDrive {...props} />;
    default: return <Server {...props} />;
  }
};
