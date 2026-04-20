/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { AssetTable } from './components/AssetTable';
import { AssetDetails } from './components/AssetDetails';
import { ActivityLog } from './components/ActivityLog';
import { ConfirmationModal } from './components/ConfirmationModal';
import { mockAssets } from './lib/mockData';
import { Asset, LogEntry } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export type SortField = 'name' | 'ip' | 'status' | 'ports' | 'location';
export type SortOrder = 'asc' | 'desc';

export default function App() {
  const [activeTab, setActiveTab] = useState('assets');
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [confirmDecommission, setConfirmDecommission] = useState<Asset | null>(null);
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // Mock current user
  const currentUser = "loudant@anthillstudio.se";

  const addLog = (assetName: string, action: string, details?: string) => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      user: currentUser,
      action,
      assetName,
      details
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const filteredAssets = useMemo(() => {
    let result = assets.filter((asset) => {
      // Filter by tab
      if (activeTab === 'decommissioned' && asset.status !== 'decommissioned') return false;
      if (activeTab === 'assets' && asset.status === 'decommissioned') return false;
      
      // Filter by search query
      const query = searchQuery.toLowerCase();
      return (
        asset.name.toLowerCase().includes(query) ||
        asset.ip.toLowerCase().includes(query) ||
        asset.type.toLowerCase().includes(query) ||
        asset.tags.some(tag => tag.toLowerCase().includes(query))
      );
    });

    // Sort
    result.sort((a, b) => {
      let valA: any = a[sortField as keyof Asset];
      let valB: any = b[sortField as keyof Asset];

      if (sortField === 'ports') {
        valA = a.ports.filter(p => p.status === 'available').length;
        valB = b.ports.filter(p => p.status === 'available').length;
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [assets, activeTab, searchQuery, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleDecommission = (id: string) => {
    const asset = assets.find(a => a.id === id);
    if (!asset) return;

    setAssets(prev => prev.map(asset => 
      asset.id === id ? { ...asset, status: 'decommissioned' as const } : asset
    ));
    
    addLog(asset.name, 'Avvecklad', `Enheten avvecklades från ${asset.location}`);
    showNotification(`Enhet ${asset.name} har avvecklats framgångsrikt.`, 'success');
    
    // Update selected asset if it's the one being decommissioned
    if (selectedAsset?.id === id) {
      setSelectedAsset(prev => prev ? { ...prev, status: 'decommissioned' } : null);
    }
  };

  const handleReactivate = (id: string) => {
    const asset = assets.find(a => a.id === id);
    if (!asset) return;

    setAssets(prev => prev.map(asset => 
      asset.id === id ? { ...asset, status: 'active' as const } : asset
    ));
    
    addLog(asset.name, 'Återaktiverad', `Enheten återaktiverades i ${asset.location}`);
    showNotification(`Enhet ${asset.name} har återaktiverats.`, 'success');
    
    // Update selected asset if it's the one being reactivated
    if (selectedAsset?.id === id) {
      setSelectedAsset(prev => prev ? { ...prev, status: 'active' } : null);
    }
  };

  const handleMaintenance = (id: string, newStatus: 'maintenance' | 'active', comment?: string) => {
    const asset = assets.find(a => a.id === id);
    if (!asset) return;

    setAssets(prev => prev.map(asset => 
      asset.id === id ? { ...asset, status: newStatus } : asset
    ));
    
    const actionLabel = newStatus === 'maintenance' ? 'Underhållsläge' : 'Åter i drift';
    addLog(asset.name, actionLabel, comment || `Status ändrad till ${newStatus}`);
    
    const message = newStatus === 'maintenance' 
      ? `Enhet ${asset.name} är nu i underhållsläge.` 
      : `Enhet ${asset.name} är nu åter i drift.`;
    
    showNotification(message, 'success');
    
    if (selectedAsset?.id === id) {
      setSelectedAsset(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const stats = useMemo(() => {
    return {
      total: assets.length,
      active: assets.filter(a => a.status === 'active').length,
      decommissioned: assets.filter(a => a.status === 'decommissioned').length,
      maintenance: assets.filter(a => a.status === 'maintenance').length,
    };
  }, [assets]);

  return (
    <div className="flex h-screen bg-infra-bg overflow-hidden selection:bg-infra-primary selection:text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header with Stats */}
        <header className="px-10 py-6 bg-white border-b border-infra-border flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-infra-muted">System Online</span>
          </div>
          
          <div className="flex items-center gap-10">
            <HeaderStat label="Totala Enheter" value={stats.total} />
            <HeaderStat label="Lediga Portar" value={assets.reduce((acc, a) => acc + a.ports.filter(p => p.status === 'available').length, 0)} />
            <HeaderStat label="Avvecklade (30d)" value={stats.decommissioned} />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 relative overflow-hidden">
          {activeTab === 'logs' ? (
            <ActivityLog logs={logs} />
          ) : activeTab === 'dashboard' ? (
            <div className="p-10 space-y-8 overflow-auto h-full">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard label="Totala Enheter" value={stats.total} />
                <StatCard label="Aktiva Enheter" value={stats.active} color="text-infra-success" />
                <StatCard label="Under Underhåll" value={stats.maintenance} color="text-orange-600" />
                <StatCard label="Avvecklade" value={stats.decommissioned} color="text-infra-danger" />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-8 card">
                  <h3 className="text-sm font-bold text-infra-muted uppercase tracking-wider mb-6">Senaste Aktivitet</h3>
                  <div className="space-y-6">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex gap-4 items-start pb-4 border-b border-slate-50 last:border-0">
                        <div className="w-2 h-2 mt-1.5 rounded-full bg-infra-primary" />
                        <div>
                          <p className="text-sm font-semibold">Systemskanning slutförd</p>
                          <p className="text-[10px] text-infra-muted uppercase font-bold">2 timmar sedan • Nod-0{i}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-8 card bg-slate-900 text-white border-none shadow-lg">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Systemhälsa</h3>
                  <div className="space-y-8">
                    <HealthBar label="Databasanslutning" percentage={98} />
                    <HealthBar label="Nätverkslatens" percentage={94} />
                    <HealthBar label="Lagringskapacitet" percentage={62} />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <AssetTable 
              assets={filteredAssets} 
              onSelectAsset={setSelectedAsset}
              selectedAssetId={selectedAsset?.id}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              sortField={sortField}
              sortOrder={sortOrder}
              onSort={handleSort}
            />
          )}
        </div>

        {/* Notifications */}
        <AnimatePresence>
          {notification && (
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
              <div className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl bg-white border border-infra-border min-w-[320px]`}>
                {notification.type === 'success' ? (
                  <CheckCircle2 size={20} className="text-infra-success" />
                ) : (
                  <AlertCircle size={20} className="text-infra-danger" />
                )}
                <p className="text-sm font-semibold text-infra-ink">{notification.message}</p>
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* Details Panel Overlay */}
        <AnimatePresence>
          {selectedAsset && (
            <AssetDetails 
              asset={selectedAsset} 
              onClose={() => setSelectedAsset(null)}
              onDecommission={(id) => {
                const asset = assets.find(a => a.id === id);
                if (asset) setConfirmDecommission(asset);
              }}
              onReactivate={handleReactivate}
              onMaintenance={handleMaintenance}
            />
          )}
        </AnimatePresence>

        {/* Confirmation Modal */}
        <ConfirmationModal
          isOpen={!!confirmDecommission}
          onClose={() => setConfirmDecommission(null)}
          onConfirm={() => confirmDecommission && handleDecommission(confirmDecommission.id)}
          title="Bekräfta avveckling"
          message={
            <p>
              Är du säker på att du vill avveckla enheten <span className="font-bold text-slate-900">{confirmDecommission?.name}</span>? 
              Denna åtgärd kommer att markera enheten som inaktiv i systemet.
            </p>
          }
          confirmText="Ja, avveckla enhet"
          cancelText="Avbryt"
        />
      </main>
    </div>
  );
}

const HeaderStat = ({ label, value }: { label: string, value: number }) => (
  <div className="text-right">
    <p className="text-[10px] uppercase font-bold text-infra-muted tracking-widest">{label}</p>
    <p className="text-base font-bold text-infra-ink">{value.toLocaleString()}</p>
  </div>
);

const StatCard = ({ label, value, color = 'text-infra-ink' }: { label: string, value: number, color?: string }) => (
  <div className="p-8 card">
    <p className="text-[10px] uppercase font-bold text-infra-muted tracking-widest mb-2">{label}</p>
    <p className={`text-3xl font-bold ${color}`}>{value.toString().padStart(2, '0')}</p>
  </div>
);

const HealthBar = ({ label, percentage }: { label: string, percentage: number }) => (
  <div className="space-y-3">
    <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-slate-400">
      <span>{label}</span>
      <span className="font-mono">{percentage}%</span>
    </div>
    <div className="h-1.5 bg-white/10 w-full rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-infra-primary" 
      />
    </div>
  </div>
);
