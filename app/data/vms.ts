export type VMStatus = "running" | "stopped" | "paused" | "hibernated";

export interface VM {
  id: string;
  name: string;
  status: VMStatus;
  ipAddress?: string;
  memory: string;
  cpu: string;
  os: string;
  vncPort?: number;
}

export const mockVMs: VM[] = [
  {
    id: "vm-001",
    name: "Windows Server 2022",
    status: "running",
    ipAddress: "192.168.1.101",
    memory: "8 GB",
    cpu: "4 Cores",
    os: "Windows Server 2022",
    vncPort: 5901,
  },
  {
    id: "vm-002",
    name: "Windows 11 Pro",
    status: "running",
    ipAddress: "192.168.1.102",
    memory: "16 GB",
    cpu: "8 Cores",
    os: "Windows 11 Pro",
    vncPort: 5902,
  },
  {
    id: "vm-003",
    name: "Windows 10 Development",
    status: "stopped",
    ipAddress: "192.168.1.103",
    memory: "12 GB",
    cpu: "6 Cores",
    os: "Windows 10 Pro",
  },
  {
    id: "vm-004",
    name: "Windows Server 2019",
    status: "paused",
    ipAddress: "192.168.1.104",
    memory: "8 GB",
    cpu: "4 Cores",
    os: "Windows Server 2019",
    vncPort: 5904,
  },
  {
    id: "vm-005",
    name: "Windows Testing Environment",
    status: "hibernated",
    memory: "4 GB",
    cpu: "2 Cores",
    os: "Windows 10 Enterprise",
  },
];
