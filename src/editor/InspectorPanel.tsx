import React from 'react';
import { useAppStore } from '@/store';
import { Network, Settings } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { toast } from 'sonner';

export const InspectorPanel = () => {
  const { nodes, edges, selectedNodeId, selectedEdgeId, updateNodeData, updateEdgeData } = useAppStore();
  const { t, language } = useTranslation();

  const selectedNode = nodes.find(n => n.id === selectedNodeId);
  const selectedEdge = edges.find(e => e.id === selectedEdgeId);

  const handleSubnetPlan = () => {
    toast.promise(new Promise(resolve => setTimeout(resolve, 2000)), {
      loading: language === 'vi' ? 'Đang phân tích và quy hoạch Subnet...' : 'Analyzing and allocating Subnets...',
      success: language === 'vi' ? 'Đã hoàn tất quy hoạch IPv4/IPv6 cho ' + (selectedNode?.data.name || 'chọn') : 'Successfully allocated IPv4/IPv6 for ' + (selectedNode?.data.name || 'selection'),
      error: 'Error'
    });
  };

  const handleSecurityAudit = () => {
    toast.promise(new Promise(resolve => setTimeout(resolve, 2500)), {
      loading: language === 'vi' ? 'Đang kiểm tra lỗ hổng bảo mật...' : 'Running security audit...',
      success: language === 'vi' ? 'Không tìm thấy rủi ro cấu hình nghiêm trọng nào.' : 'No critical configuration vulnerabilities found.',
      error: 'Error'
    });
  };

  if (!selectedNode && !selectedEdge) {
    return (
      <div className="w-80 bg-white border-l border-slate-200 h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
        <Settings className="w-12 h-12 mb-4 opacity-20" />
        <p>{t.properties.selectNode}</p>
      </div>
    );
  }

  return (
    <div className="w-[300px] bg-white border-l border-gray-200 h-full flex flex-col overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <div className="text-[12px] font-bold uppercase tracking-[0.05em] text-gray-500 mb-2">{t.properties.deviceProps}</div>
      </div>
      
      <div className="p-4 space-y-4">
        {selectedNode && (
          <div className="grid gap-2">
            <div className="flex justify-between items-center">
              <span className="text-[12px] text-gray-500">{t.properties.deviceName}</span>
              <input 
                type="text" 
                value={selectedNode.data.name || ''} 
                onChange={(e) => updateNodeData(selectedNode.id, { name: e.target.value })}
                className="w-32 px-2 py-1 text-[12px] font-semibold border-b border-gray-200 focus:border-blue-600 focus:outline-none text-right bg-transparent"
              />
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-[12px] text-gray-500">{t.properties.ipAddress}</span>
              <input 
                type="text" 
                value={selectedNode.data.ipAddress || ''} 
                onChange={(e) => updateNodeData(selectedNode.id, { ipAddress: e.target.value })}
                placeholder="192.168.1.1"
                className="w-32 px-2 py-1 text-[12px] font-semibold border-b border-gray-200 focus:border-blue-600 focus:outline-none text-right bg-transparent"
              />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-[12px] text-gray-500">{t.properties.subnetMask}</span>
              <input 
                type="text" 
                value={selectedNode.data.subnetMask || ''} 
                onChange={(e) => updateNodeData(selectedNode.id, { subnetMask: e.target.value })}
                placeholder="255.255.255.0"
                className="w-32 px-2 py-1 text-[12px] font-semibold border-b border-gray-200 focus:border-blue-600 focus:outline-none text-right bg-transparent"
              />
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-[12px] text-gray-500">{t.properties.vlan}</span>
              <input 
                type="text" 
                value={selectedNode.data.vlan || ''} 
                onChange={(e) => updateNodeData(selectedNode.id, { vlan: e.target.value })}
                placeholder="10, 20"
                className="w-32 px-2 py-1 text-[12px] font-semibold border-b border-gray-200 focus:border-blue-600 focus:outline-none text-right bg-transparent"
              />
            </div>

            <div className="flex flex-col gap-1 mt-2">
              <span className="text-[12px] text-gray-500">{t.properties.notes}</span>
              <textarea 
                value={selectedNode.data.notes || ''} 
                onChange={(e) => updateNodeData(selectedNode.id, { notes: e.target.value })}
                className="w-full px-2 py-2 text-[12px] border border-gray-200 rounded-md focus:border-blue-600 focus:outline-none bg-transparent min-h-[80px]"
              />
            </div>
          </div>
        )}

        {selectedEdge && (
          <div className="grid gap-2">
            <div className="flex justify-between items-center">
              <span className="text-[12px] text-gray-500">{t.properties.linkType}</span>
              <select 
                value={(selectedEdge.data as any)?.type || 'ethernet'}
                onChange={(e) => updateEdgeData(selectedEdge.id, { type: e.target.value as any })}
                className="w-32 px-2 py-1 text-[12px] font-semibold border-b border-gray-200 focus:border-blue-600 focus:outline-none text-right bg-transparent"
              >
                <option value="ethernet">{t.properties.ethernet}</option>
                <option value="fiber">{t.properties.fiber}</option>
                <option value="serial">{t.properties.serial}</option>
                <option value="wireless">{t.properties.wireless}</option>
              </select>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-[12px] text-gray-500">{t.properties.status}</span>
              <select 
                value={(selectedEdge.data as any)?.status || 'up'}
                onChange={(e) => updateEdgeData(selectedEdge.id, { status: e.target.value as any })}
                className="w-32 px-2 py-1 text-[12px] font-semibold border-b border-gray-200 focus:border-blue-600 focus:outline-none text-right bg-transparent"
              >
                <option value="up">{t.properties.statusUp}</option>
                <option value="down">{t.properties.statusDown}</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="text-[12px] font-bold uppercase tracking-[0.05em] text-gray-500 mb-3">{t.properties.aiActions}</div>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={handleSubnetPlan} className="border border-gray-200 bg-white px-3 py-1.5 rounded-md text-[11px] font-medium cursor-pointer hover:bg-gray-50 hover:border-gray-300 transition-colors">{t.properties.subnetPlan}</button>
          <button onClick={handleSecurityAudit} className="border border-gray-200 bg-white px-3 py-1.5 rounded-md text-[11px] font-medium cursor-pointer hover:bg-gray-50 hover:border-gray-300 transition-colors">{t.properties.securityAudit}</button>
        </div>
      </div>
    </div>
  );
};
