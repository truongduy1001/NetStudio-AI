import React, { useCallback, useRef, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  ReactFlowProvider,
  BackgroundVariant,
  Panel
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useAppStore } from '@/store';
import { CustomDeviceNode } from '../editor/CustomDeviceNode';
import { CustomEdge } from '../editor/CustomEdge';
import { DeviceLibrary } from '../editor/DeviceLibrary';
import { InspectorPanel } from '../editor/InspectorPanel';
import { CopilotPanel } from '../editor/CopilotPanel';
import { Save, ArrowLeft, Bot, MousePointer2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useTranslation } from '../hooks/useTranslation';
import { toast } from 'sonner';

const nodeTypes = {
  customDevice: CustomDeviceNode,
};

const edgeTypes = {
  customEdge: CustomEdge,
};

let id = 0;
const getId = () => `dndnode_${id++}`;

const EditorContent = () => {
  const { 
    nodes, edges, onNodesChange, onEdgesChange, onConnect, 
    setCurrentProject, currentProject, addNode,
    setSelectedNodeId, setSelectedEdgeId, language, setLanguage
  } = useAppStore();
  const { t } = useTranslation();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  const [rightPanel, setRightPanel] = useState<'inspector' | 'copilot'>('inspector');

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowInstance) return;

      const type = event.dataTransfer.getData('application/reactflow/type');
      const deviceType = event.dataTransfer.getData('application/reactflow/deviceType');
      const label = event.dataTransfer.getData('application/reactflow/label');

      if (typeof type === 'undefined' || !type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type,
        position,
        data: { name: `${label} ${id}`, type: deviceType },
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode],
  );

  const onSelectionChange = useCallback(({ nodes, edges }: { nodes: any[], edges: any[] }) => {
    if (nodes.length > 0) {
      setSelectedNodeId(nodes[0].id);
    } else if (edges.length > 0) {
      setSelectedEdgeId(edges[0].id);
    } else {
      setSelectedNodeId(null);
      setSelectedEdgeId(null);
    }
  }, [setSelectedNodeId, setSelectedEdgeId]);

  const handleDeploy = () => {
    toast.loading(t.editor.deploy ? 'Deploying...' : 'Đang triển khai...', { duration: 1500 });
    setTimeout(() => {
      toast.success(t.editor.deploy ? 'Successfully deployed configuration to devices!' : 'Đã triển khai cấu hình xuống thiết bị thành công!');
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Top Bar */}
      <header className="h-[56px] bg-white border-b border-gray-200 flex items-center justify-between px-5 z-50">
        <div className="flex items-center gap-2 font-bold text-[18px] text-gray-900">
          <Link to="/dashboard" className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md transition-colors mr-2">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h20M5 20v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M3 7l9-4 9 4v10l-9 4-9-4V7z"/></svg>
          <span>NetStudio</span> <span className="text-blue-600">AI</span>
          
          <div className="ml-4 flex bg-gray-100 rounded-md p-0.5">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 text-xs font-medium rounded-sm ${language === 'en' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >EN</button>
            <button 
              onClick={() => setLanguage('vi')}
              className={`px-2 py-1 text-xs font-medium rounded-sm ${language === 'vi' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >VN</button>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-gray-500 text-[13px]">Workspace: <b className="text-gray-900">Global Systems Inc.</b></span>
          <div className="w-px h-5 bg-gray-200 mx-2" />
          <span className="font-semibold text-gray-900 text-sm">{currentProject?.name}</span>
          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
          <span className="text-[12px] text-emerald-500">{t.editor.save}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-50 p-0.5 rounded-lg border border-gray-200 mr-2">
            <button 
              onClick={() => setRightPanel('inspector')}
              className={cn("px-3 py-1.5 rounded-md flex items-center space-x-1.5 text-[13px] font-semibold transition-all", rightPanel === 'inspector' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900")}
            >
              <MousePointer2 className="w-3.5 h-3.5" />
              <span>{t.editor.properties}</span>
            </button>
            <button 
              onClick={() => setRightPanel('copilot')}
              className={cn("px-3 py-1.5 rounded-md flex items-center space-x-1.5 text-[13px] font-semibold transition-all", rightPanel === 'copilot' ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-900")}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>{t.editor.copilot}</span>
            </button>
          </div>
          <button onClick={handleDeploy} className="flex items-center space-x-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-[13px] font-semibold transition-colors">
            <Save className="w-4 h-4" />
            <span>{t.editor.deploy}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        <DeviceLibrary />
        
        <div className="flex-1 relative" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onSelectionChange={onSelectionChange}
            fitView
            className="bg-[#fafafa]"
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#e5e7eb" />
            <Controls className="!bg-white !border-gray-200 !shadow-sm" />
            <MiniMap nodeStrokeWidth={3} className="!bg-white !border-gray-200 !rounded-lg !shadow-sm" />
            <Panel position="top-right" className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-500 shadow-sm">
              Simulation: Offline
            </Panel>
          </ReactFlow>
        </div>

        {rightPanel === 'inspector' ? <InspectorPanel /> : <CopilotPanel />}
      </div>
    </div>
  );
};

export const EditorPage = () => (
  <ReactFlowProvider>
    <EditorContent />
  </ReactFlowProvider>
);
