import { create } from 'zustand';
import {
  Connection,
  EdgeChange,
  NodeChange,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react';
import { TopologyNode, TopologyEdge, Project, AIChatMessage } from '../types';
import { Language, translations } from '../locales';

interface AppState {
  // i18n
  language: Language;
  setLanguage: (lang: Language) => void;

  // Project
  currentProject: Project | null;
  setCurrentProject: (project: Project | null) => void;
  
  // Topology
  nodes: TopologyNode[];
  edges: TopologyEdge[];
  onNodesChange: (changes: NodeChange<TopologyNode>[]) => void;
  onEdgesChange: (changes: EdgeChange<TopologyEdge>[]) => void;
  onConnect: (connection: Connection) => void;
  setNodes: (nodes: TopologyNode[]) => void;
  setEdges: (edges: TopologyEdge[]) => void;
  addNode: (node: TopologyNode) => void;
  
  // Selection
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  setSelectedNodeId: (id: string | null) => void;
  setSelectedEdgeId: (id: string | null) => void;
  updateNodeData: (id: string, data: Partial<TopologyNode['data']>) => void;
  updateEdgeData: (id: string, data: Partial<TopologyEdge['data']>) => void;
  
  // AI Chat
  aiMessages: AIChatMessage[];
  addAiMessage: (msg: Omit<AIChatMessage, 'id' | 'timestamp'>) => void;
  aiLoading: boolean;
  setAiLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),

  currentProject: { id: '1', name: 'HQ Network Design', updatedAt: new Date().toISOString() },
  setCurrentProject: (project) => set({ currentProject: project }),

  nodes: [
    {
      id: 'cloud-1',
      type: 'customDevice',
      position: { x: 400, y: 100 },
      data: { name: 'Internet', type: 'cloud', ipAddress: '8.8.8.8' },
    },
    {
      id: 'router-1',
      type: 'customDevice',
      position: { x: 400, y: 250 },
      data: { name: 'Core Router', type: 'router', hostname: 'RTR-CORE-01', ipAddress: '10.0.0.1', subnetMask: '255.255.255.0' },
    },
    {
      id: 'switch-1',
      type: 'customDevice',
      position: { x: 400, y: 400 },
      data: { name: 'Main Switch', type: 'switch', hostname: 'SW-MAIN-01', vlan: '10,20,30' },
    }
  ],
  edges: [
    { id: 'e-cloud-router', source: 'cloud-1', target: 'router-1', type: 'customEdge', data: { type: 'fiber', status: 'up' } },
    { id: 'e-router-switch', source: 'router-1', target: 'switch-1', type: 'customEdge', data: { type: 'ethernet', status: 'up' } }
  ],
  
  onNodesChange: (changes) => set({
    nodes: applyNodeChanges(changes, get().nodes) as TopologyNode[],
  }),
  onEdgesChange: (changes) => set({
    edges: applyEdgeChanges(changes, get().edges) as TopologyEdge[],
  }),
  onConnect: (connection) => set({
    edges: addEdge({ ...connection, type: 'customEdge', data: { type: 'ethernet', status: 'up' } }, get().edges) as TopologyEdge[],
  }),
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  addNode: (node) => set({ nodes: [...get().nodes, node] }),

  selectedNodeId: null,
  selectedEdgeId: null,
  setSelectedNodeId: (id) => set({ selectedNodeId: id, selectedEdgeId: null }),
  setSelectedEdgeId: (id) => set({ selectedEdgeId: id, selectedNodeId: null }),
  
  updateNodeData: (id, data) => set({
    nodes: get().nodes.map((n) => n.id === id ? { ...n, data: { ...n.data, ...data } } : n)
  }),
  updateEdgeData: (id, data) => set({
    edges: get().edges.map((e) => e.id === id ? { ...e, data: { ...e.data, ...data } } : e)
  }),

  aiMessages: [
    { id: '1', role: 'assistant', content: 'Hello! I am your NetStudio AI Copilot. I can help you design networks, allocate IP addresses, or explain topologies. What would you like to do?', timestamp: new Date().toISOString() }
  ],
  addAiMessage: (msg) => set({
    aiMessages: [...get().aiMessages, { ...msg, id: Date.now().toString(), timestamp: new Date().toISOString() }]
  }),
  aiLoading: false,
  setAiLoading: (loading) => set({ aiLoading: loading })
}));
