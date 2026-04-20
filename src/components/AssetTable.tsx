import React from 'react';
import { Search, Filter, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import { Asset } from '../types';
import { StatusBadge } from './StatusBadge';
import { SortField, SortOrder } from '../App';

interface AssetTableProps {
  assets: Asset[];
  onSelectAsset: (asset: Asset) => void;
  selectedAssetId?: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
}

export const AssetTable: React.FC<AssetTableProps> = ({
  assets,
  onSelectAsset,
  selectedAssetId,
  searchQuery,
  setSearchQuery,
  sortField,
  sortOrder,
  onSort,
}) => {
  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown size={14} className="opacity-30" />;
    return sortOrder === 'asc' ? <ArrowUp size={14} className="text-infra-primary" /> : <ArrowDown size={14} className="text-infra-primary" />;
  };

  return (
    <div className="flex flex-col h-full p-8">
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-[600px] flex items-center bg-white border border-infra-border rounded-xl shadow-sm overflow-hidden p-1">
          <div className="pl-4 pr-2 text-infra-muted">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Sök på IP-adress (t.ex. 192.168.1.1), enhetsnamn eller serienummer..."
            className="flex-1 py-3 px-2 bg-transparent focus:outline-none text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-infra-primary text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
            Sök i databas
          </button>
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-infra-border rounded-lg text-xs font-bold uppercase tracking-wider text-infra-muted hover:bg-slate-50 transition-colors">
            <Filter size={14} />
            Filter
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden card flex flex-col">
        <div className="overflow-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white z-10">
              <tr>
                <th className="col-header cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => onSort('name')}>
                  <div className="flex items-center gap-2">
                    NAMN <SortIcon field="name" />
                  </div>
                </th>
                <th className="col-header cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => onSort('ip')}>
                  <div className="flex items-center gap-2">
                    IP-ADRESS <SortIcon field="ip" />
                  </div>
                </th>
                <th className="col-header cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => onSort('status')}>
                  <div className="flex items-center gap-2">
                    STATUS <SortIcon field="status" />
                  </div>
                </th>
                <th className="col-header cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => onSort('ports')}>
                  <div className="flex items-center gap-2">
                    LEDIGA PORTAR <SortIcon field="ports" />
                  </div>
                </th>
                <th className="col-header cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => onSort('location')}>
                  <div className="flex items-center gap-2">
                    PLACERING <SortIcon field="location" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {assets.length > 0 ? (
                assets.map((asset) => (
                  <tr
                    key={asset.id}
                    onClick={() => onSelectAsset(asset)}
                    className={`data-row ${selectedAssetId === asset.id ? 'bg-blue-50/50' : ''}`}
                  >
                    <td className="py-4 px-5 font-bold text-sm">
                      {asset.name}
                    </td>
                    <td className="py-4 px-5 text-sm font-mono text-infra-muted">
                      {asset.ip}
                    </td>
                    <td className="py-4 px-5">
                      <StatusBadge status={asset.status} />
                    </td>
                    <td className="py-4 px-5">
                      <span className="font-mono font-bold text-infra-primary text-sm">
                        {asset.ports.filter(p => p.status === 'available').length.toString().padStart(2, '0')} / {asset.ports.length.toString().padStart(2, '0')}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-sm text-infra-muted">
                      {asset.location}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-infra-muted italic">
                    Inga enheter hittades som matchar din sökning.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
