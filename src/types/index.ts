import { Edge, Node } from '@xyflow/react';

export interface DeviceData extends Record<string, unknown> {
  name: string;
  type: 'router' | 'switch' | 'firewall' | 'server' | 'pc' | 'ap' | 'cloud' | 'printer' | 'nas';
  hostname?: string;
  ipAddress?: string;
  subnetMask?: string;
  gateway?: string;
  vlan?: string;
  notes?: string;
}

export interface LinkData extends Record<string, unknown> {
  type: 'ethernet' | 'fiber' | 'serial' | 'wireless';
  bandwidth?: string;
  status?: 'up' | 'down';
  notes?: string;
}

export type TopologyNode = Node<DeviceData>;
export type TopologyEdge = Edge<LinkData>;

export interface Project {
  id: string;
  name: string;
  description?: string;
  updatedAt: string;
}

export interface ValidationIssue {
  id: string;
  type: 'error' | 'warning' | 'info';
  message: string;
  nodeId?: string;
}

export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
