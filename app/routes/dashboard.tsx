import React from "react";
import { useNavigate } from "react-router";
import { Monitor, Cpu, HardDrive, Network, Server } from "lucide-react";
import type { Route } from "./+types/dashboard";
import { Header } from "~/components/header";
import { VMStatusBadge } from "~/components/vm-status-badge";
import { mockVMs } from "~/data/vms";
import { useToast } from "~/hooks/use-toast";
import styles from "./dashboard.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard - VM Control Web" },
    {
      name: "description",
      content: "Manage your Windows virtual machines",
    },
  ];
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [vms, setVms] = React.useState(mockVMs);

  const handleViewDetails = (vmId: string) => {
    navigate(`/vm/${vmId}`);
  };

  const handleStartVM = (vmId: string, vmName: string) => {
    setVms((prev) => prev.map((vm) => (vm.id === vmId ? { ...vm, status: "running" as const } : vm)));
    toast({
      title: "VM Started",
      description: `${vmName} is now running`,
      variant: "default",
    });
  };

  const handleStopVM = (vmId: string, vmName: string) => {
    setVms((prev) => prev.map((vm) => (vm.id === vmId ? { ...vm, status: "stopped" as const } : vm)));
    toast({
      title: "VM Stopped",
      description: `${vmName} has been stopped`,
      variant: "default",
    });
  };

  return (
    <div className={styles.page}>
      <Header />
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <h2 className={styles.pageTitle}>Virtual Machines</h2>
          <p className={styles.pageDescription}>Manage and monitor your Windows VMs running on Ubuntu server</p>
        </div>

        {vms.length === 0 ? (
          <div className={styles.emptyState}>
            <Server />
            <p>No virtual machines found</p>
          </div>
        ) : (
          <div className={styles.vmGrid}>
            {vms.map((vm) => (
              <div key={vm.id} className={styles.vmCard}>
                <div className={styles.vmHeader}>
                  <div className={styles.vmInfo}>
                    <h3 className={styles.vmName}>{vm.name}</h3>
                    <p className={styles.vmId}>{vm.id}</p>
                  </div>
                  <VMStatusBadge status={vm.status} />
                </div>

                <div className={styles.vmDetails}>
                  <div className={styles.detailRow}>
                    <Monitor />
                    <span className={styles.detailLabel}>OS:</span>
                    <span className={styles.detailValue}>{vm.os}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <Cpu />
                    <span className={styles.detailLabel}>CPU:</span>
                    <span className={styles.detailValue}>{vm.cpu}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <HardDrive />
                    <span className={styles.detailLabel}>Memory:</span>
                    <span className={styles.detailValue}>{vm.memory}</span>
                  </div>
                  {vm.ipAddress && (
                    <div className={styles.detailRow}>
                      <Network />
                      <span className={styles.detailLabel}>IP:</span>
                      <span className={styles.detailValue}>{vm.ipAddress}</span>
                    </div>
                  )}
                </div>

                <div className={styles.vmActions}>
                  {vm.status === "running" ? (
                    <button onClick={() => handleStopVM(vm.id, vm.name)} className={styles.actionButton}>
                      Stop
                    </button>
                  ) : (
                    <button onClick={() => handleStartVM(vm.id, vm.name)} className={styles.actionButton}>
                      Start
                    </button>
                  )}
                  <button
                    onClick={() => handleViewDetails(vm.id)}
                    className={`${styles.actionButton} ${styles.primaryButton}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
