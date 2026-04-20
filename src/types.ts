export type AssetStatus = 'active' | 'decommissioned' | 'maintenance' | 'pending';

export interface LogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  assetName: string;
  details?: string;
}

export interface Port {
  id: string;
  number: number;
  status: 'available' | 'occupied' | 'reserved';
  service?: string;
  ip?: string;
  connectedTo?: string;
  lastUsed?: string;
}

export interface Asset {
  id: string;
  name: string;
  ip: string;
  type: 'server' | 'switch' | 'router' | 'storage';
  status: AssetStatus;
  location: string;
  lastSeen: string;
  ports: Port[];
  tags: string[];
  description?: string;
}
