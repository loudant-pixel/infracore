import React, { useState } from 'react';
import { X, Power, Activity, MapPin, Tag, Clock, Hash, ChevronRight, Info } from 'lucide-react';
import { Asset, Port } from '../types';
import { StatusBadge } from './StatusBadge';
import { motion, AnimatePresence } from 'motion/react';

interface AssetDetailsProps {
  asset: Asset | null;
  onClose: () => void;
  onDecommission: (id: string) => void;
  onReactivate: (id: string) => void;
  onMaintenance: (id: string, status: 'maintenance' | 'active', comment?: string) => void;
}

export const AssetDetails: React.FC<AssetDetailsProps> = ({ 
  asset, 
  onClose, 
  onDecommission, 
  onReactivate,
  onMaintenance 
}) => {
  const [hoveredPort, setHoveredPort] = useState<Port | null>(null);
  const [maintenanceComment, setMaintenanceComment] = useState('');
  const [isEnteringMaintenance, setIsEnteringMaintenance] = useState(false);

  if (!asset) return null;

  const occupiedPorts = asset.ports.filter(p => p.status === 'occupied').length;
  const availablePorts = asset.ports.filter(p => p.status === 'available').length;
  const isHighDensity = asset.ports.length > 24;

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed right-0 top-0 h-screen w-full md:w-[450px] bg-white border-l border-infra-border shadow-xl z-30 flex flex-col"
    >
      <div className="p-8 border-b border-infra-border flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-infra-ink uppercase">Vald enhet: {asset.name}</h2>
          <p className="text-sm font-mono text-infra-muted">{asset.ip}</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-100 transition-colors rounded-full text-infra-muted"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-8 space-y-8">
        {/* Details List */}
        <div className="space-y-4">
          <DetailItem label="Placering" value={asset.location} />
          <DetailItem label="Senast sedd" value={new Date(asset.lastSeen).toLocaleString()} />
          <DetailItem label="Enhets-ID" value={asset.id.padStart(8, '0')} />
          <DetailItem label="Typ" value={asset.type.toUpperCase()} />
        </div>

        {/* Status Section */}
        <div className="p-4 bg-slate-50 rounded-lg border border-infra-border">
          <p className="text-[11px] uppercase font-bold text-infra-muted mb-2">Nuvarande Status</p>
          <StatusBadge status={asset.status} />
        </div>

        {/* Ports Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[11px] uppercase font-bold tracking-widest text-infra-muted flex items-center gap-2">
              <Activity size={12} /> Portkonfiguration
            </h3>
            <div className="flex gap-3 text-[10px] font-mono">
              <span className="text-green-600 font-bold">{occupiedPorts} Aktiva</span>
              <span className="text-infra-muted font-bold">{availablePorts} Lediga</span>
            </div>
          </div>
          
          <div className={`grid gap-1.5 mb-4 ${isHighDensity ? 'grid-cols-8' : 'grid-cols-6'}`}>
            {asset.ports.map(port => (
              <div
                key={port.id}
                onMouseEnter={() => setHoveredPort(port)}
                onMouseLeave={() => setHoveredPort(null)}
                className={`aspect-square rounded-sm border flex items-center justify-center transition-all cursor-pointer ${
                  port.status === 'occupied' 
                    ? 'bg-slate-100 border-infra-border' 
                    : 'bg-white border-infra-border/50'
                } ${hoveredPort?.id === port.id ? 'ring-2 ring-infra-primary ring-offset-1' : ''}`}
              >
                <div className={`${isHighDensity ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full ${port.status === 'occupied' ? 'bg-infra-primary' : 'bg-slate-200'}`} />
              </div>
            ))}
          </div>

          {/* Port Info Display */}
          <div className="min-h-[80px] p-4 bg-slate-50 rounded-lg border border-infra-border border-dashed flex items-center justify-center">
            {hoveredPort ? (
              <div className="w-full space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-infra-ink">Port {hoveredPort.number}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold ${
                    hoveredPort.status === 'occupied' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {hoveredPort.status === 'occupied' ? 'Används' : 'Ledig'}
                  </span>
                </div>
                <p className="text-xs text-infra-muted">
                  Tjänst: <span className="text-infra-ink font-medium">{hoveredPort.service || 'Ingen'}</span>
                </p>
                {hoveredPort.ip && (
                  <p className="text-xs text-infra-muted">
                    IP-adress: <span className="text-infra-ink font-mono font-medium">{hoveredPort.ip}</span>
                  </p>
                )}
                {hoveredPort.lastUsed && (
                  <p className="text-[10px] text-infra-muted flex items-center gap-1">
                    <Clock size={10} /> Senast använd: {new Date(hoveredPort.lastUsed).toLocaleString()}
                  </p>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center text-infra-muted gap-1">
                <Info size={16} className="opacity-50" />
                <p className="text-[10px] uppercase font-bold tracking-wider">Hovra över en port för detaljer</p>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-8 border-t border-infra-border space-y-3">
          {asset.status !== 'decommissioned' ? (
            <>
              {isEnteringMaintenance ? (
                <div className="space-y-3 p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="text-[10px] uppercase font-bold text-orange-700">Beskriv underhållsåtgärd</p>
                  <textarea
                    value={maintenanceComment}
                    onChange={(e) => setMaintenanceComment(e.target.value)}
                    placeholder="T.ex. Byte av fläkt, Firmware-uppdatering..."
                    className="w-full p-3 text-sm border border-orange-200 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none min-h-[80px]"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        onMaintenance(asset.id, 'maintenance', maintenanceComment);
                        setIsEnteringMaintenance(false);
                        setMaintenanceComment('');
                      }}
                      className="flex-1 py-2 bg-orange-600 text-white font-bold uppercase text-[10px] tracking-widest rounded hover:bg-orange-700 transition-colors"
                    >
                      Bekräfta Underhåll
                    </button>
                    <button
                      onClick={() => setIsEnteringMaintenance(false)}
                      className="px-4 py-2 border border-orange-200 text-orange-700 font-bold uppercase text-[10px] tracking-widest rounded hover:bg-orange-100 transition-colors"
                    >
                      Avbryt
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    if (asset.status === 'maintenance') {
                      onMaintenance(asset.id, 'active');
                    } else {
                      setIsEnteringMaintenance(true);
                    }
                  }}
                  className={`w-full py-3 border font-bold uppercase text-xs tracking-widest rounded-lg transition-colors ${
                    asset.status === 'maintenance'
                      ? 'border-infra-primary text-infra-primary hover:bg-blue-50'
                      : 'border-orange-500 text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {asset.status === 'maintenance' ? 'Återgå till Drift' : 'Sätt i Underhåll'}
                </button>
              )}
              
              {!isEnteringMaintenance && (
                <button
                  onClick={() => onDecommission(asset.id)}
                  className="w-full py-3 border border-infra-danger text-infra-danger font-bold uppercase text-xs tracking-widest rounded-lg hover:bg-red-50 transition-colors"
                >
                  Initiera Avveckling
                </button>
              )}
            </>
          ) : (
            <button
              onClick={() => onReactivate(asset.id)}
              className="w-full py-3 border border-infra-success text-infra-success font-bold uppercase text-xs tracking-widest rounded-lg hover:bg-green-50 transition-colors"
            >
              Återaktivera Enhet
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const DetailItem = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-center py-1 border-b border-slate-50">
    <span className="text-sm text-infra-muted">{label}</span>
    <span className="text-sm font-semibold">{value}</span>
  </div>
);
