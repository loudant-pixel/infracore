import { Asset } from '../types';

export const mockAssets: Asset[] = [
  {
    id: '1',
    name: 'PROD-DB-01',
    ip: '10.0.1.15',
    type: 'server',
    status: 'active',
    location: 'Data Center A - Rack 04',
    lastSeen: '2024-05-20T10:30:00Z',
    tags: ['production', 'database', 'critical'],
    ports: [
      { id: 'p1', number: 80, status: 'occupied', service: 'HTTP', ip: '10.0.1.101', lastUsed: '2024-05-20T10:25:00Z' },
      { id: 'p2', number: 443, status: 'occupied', service: 'HTTPS', ip: '10.0.1.101', lastUsed: '2024-05-20T10:28:00Z' },
      { id: 'p3', number: 5432, status: 'occupied', service: 'PostgreSQL', ip: '10.0.1.102', lastUsed: '2024-05-20T10:30:00Z' },
      { id: 'p4', number: 22, status: 'occupied', service: 'SSH', ip: '10.0.1.105', lastUsed: '2024-05-20T09:15:00Z' },
      { id: 'p5', number: 8080, status: 'available', lastUsed: '2024-05-15T14:00:00Z' },
    ],
  },
  {
    id: '2',
    name: 'CORE-SW-02',
    ip: '10.0.1.1',
    type: 'switch',
    status: 'active',
    location: 'Data Center A - Rack 01',
    lastSeen: '2024-05-20T11:45:00Z',
    tags: ['network', 'core'],
    ports: Array.from({ length: 24 }, (_, i) => {
      const isOccupied = Math.random() > 0.3;
      return {
        id: `sw2-p${i + 1}`,
        number: i + 1,
        status: isOccupied ? 'occupied' : 'available',
        service: isOccupied ? `VLAN ${Math.floor(Math.random() * 50) + 10}` : undefined,
        ip: isOccupied ? `10.0.10.${Math.floor(Math.random() * 254) + 1}` : undefined,
        lastUsed: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
      };
    }),
  },
  {
    id: '3',
    name: 'LEGACY-APP-09',
    ip: '192.168.50.112',
    type: 'server',
    status: 'decommissioned',
    location: 'Storage Room B',
    lastSeen: '2023-12-15T09:00:00Z',
    tags: ['legacy', 'decommissioned'],
    ports: [
      { id: 'p1', number: 80, status: 'available', lastUsed: '2023-12-10T14:30:00Z' },
      { id: 'p2', number: 22, status: 'available', lastUsed: '2023-11-05T09:00:00Z' },
    ],
  },
  {
    id: '4',
    name: 'EDGE-RT-01',
    ip: '172.16.0.5',
    type: 'router',
    status: 'maintenance',
    location: 'Branch Office - Stockholm',
    lastSeen: '2024-05-19T22:10:00Z',
    tags: ['edge', 'router'],
    ports: [
      { id: 'p1', number: 1, status: 'occupied', service: 'WAN', lastUsed: '2024-05-19T22:00:00Z' },
      { id: 'p2', number: 2, status: 'occupied', service: 'LAN', lastUsed: '2024-05-19T22:05:00Z' },
      { id: 'p3', number: 3, status: 'available', lastUsed: '2024-04-30T10:00:00Z' },
    ],
  },
  {
    id: '5',
    name: 'BACKUP-NAS-01',
    ip: '10.0.5.50',
    type: 'storage',
    status: 'active',
    location: 'Data Center B - Rack 12',
    lastSeen: '2024-05-20T12:00:00Z',
    tags: ['backup', 'storage'],
    ports: [
      { id: 'p1', number: 445, status: 'occupied', service: 'SMB', lastUsed: '2024-05-20T11:50:00Z' },
      { id: 'p2', number: 2049, status: 'occupied', service: 'NFS', lastUsed: '2024-05-20T11:55:00Z' },
    ],
  },
  {
    id: '6',
    name: 'OLD-WEB-04',
    ip: '192.168.10.44',
    type: 'server',
    status: 'decommissioned',
    location: 'Disposal Queue',
    lastSeen: '2024-01-10T14:20:00Z',
    tags: ['web', 'decommissioned'],
    ports: [],
  },
  {
    id: '7',
    name: 'CORE-SW-96-01',
    ip: '10.0.1.2',
    type: 'switch',
    status: 'active',
    location: 'Data Center A - Rack 02',
    lastSeen: '2024-05-20T13:00:00Z',
    tags: ['network', 'core', 'high-density'],
    ports: Array.from({ length: 96 }, (_, i) => {
      const isOccupied = Math.random() > 0.4;
      return {
        id: `sw96-p${i + 1}`,
        number: i + 1,
        status: isOccupied ? 'occupied' : 'available',
        service: isOccupied ? 'Trunk' : undefined,
        ip: isOccupied ? `10.0.20.${Math.floor(Math.random() * 254) + 1}` : undefined,
        lastUsed: new Date(Date.now() - Math.random() * 500000000).toISOString(),
      };
    }),
  }
];
