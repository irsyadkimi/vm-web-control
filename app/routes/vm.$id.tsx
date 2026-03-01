import React from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Play, Square, RotateCw, Moon, Monitor, Cpu, HardDrive, Network, MonitorPlay } from "lucide-react";
import type { Route } from "./+types/vm.$id";
import { Header } from "~/components/header";
import { VMStatusBadge } from "~/components/vm-status-badge";
import { mockVMs } from "~/data/vms";
import type { VMStatus } from "~/data/vms";
import { useToast } from "~/hooks/use-toast";
import styles from "./vm.$id.module.css";

export function meta({ params }: Route.MetaArgs) {
  const vm = mockVMs.find((v) => v.id === params.id);
  return [
    { title: vm ? `${vm.name} - VM Control Web` : "VM Details" },
    {
      name: "description",
      content: "Virtual machine details and controls",
    },
  ];
}

export default function VMDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [vm, setVm] = React.useState(() => mockVMs.find((v) => v.id === id));

  if (!vm) {
    return (
      <div className={styles.page}>
        <Header />
        <div className={styles.container}>
          <button onClick={() => navigate("/dashboard")} className={styles.backButton}>
            <ArrowLeft />
            Back to Dashboard
          </button>
          <p>VM not found</p>
        </div>
      </div>
    );
  }

  const handleStatusChange = (newStatus: VMStatus, action: string) => {
    setVm((prev) => (prev ? { ...prev, status: newStatus } : prev));
    toast({
      title: `VM ${action}`,
      description: `${vm.name} has been ${action.toLowerCase()}`,
      variant: "default",
    });
  };

  const handleAccessVNC = () => {
    if (vm.vncPort) {
      navigate(`/vnc/${vm.id}`);
    }
  };

  return (
    <div className={styles.page}>
      <Header />
      <div className={styles.container}>
        <button onClick={() => navigate("/dashboard")} className={styles.backButton}>
          <ArrowLeft />
          Back to Dashboard
        </button>

        <div className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.titleSection}>
              <h2 className={styles.vmName}>{vm.name}</h2>
              <p className={styles.vmId}>{vm.id}</p>
            </div>
            <VMStatusBadge status={vm.status} />
          </div>

          <div className={styles.specs}>
            <div className={styles.specItem}>
              <div className={styles.specIcon}>
                <Monitor />
              </div>
              <div className={styles.specInfo}>
                <div className={styles.specLabel}>Operating System</div>
                <div className={styles.specValue}>{vm.os}</div>
              </div>
            </div>

            <div className={styles.specItem}>
              <div className={styles.specIcon}>
                <Cpu />
              </div>
              <div className={styles.specInfo}>
                <div className={styles.specLabel}>CPU</div>
                <div className={styles.specValue}>{vm.cpu}</div>
              </div>
            </div>

            <div className={styles.specItem}>
              <div className={styles.specIcon}>
                <HardDrive />
              </div>
              <div className={styles.specInfo}>
                <div className={styles.specLabel}>Memory</div>
                <div className={styles.specValue}>{vm.memory}</div>
              </div>
            </div>

            {vm.ipAddress && (
              <div className={styles.specItem}>
                <div className={styles.specIcon}>
                  <Network />
                </div>
                <div className={styles.specInfo}>
                  <div className={styles.specLabel}>IP Address</div>
                  <div className={styles.specValue}>{vm.ipAddress}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={styles.controlPanel}>
          <h3 className={styles.controlTitle}>VM Controls</h3>
          <div className={styles.controlActions}>
            <button
              onClick={() => handleStatusChange("running", "Started")}
              disabled={vm.status === "running"}
              className={`${styles.controlButton} ${styles.startButton}`}
            >
              <Play />
              Start
            </button>

            <button
              onClick={() => handleStatusChange("stopped", "Stopped")}
              disabled={vm.status === "stopped"}
              className={`${styles.controlButton} ${styles.stopButton}`}
            >
              <Square />
              Stop
            </button>

            <button
              onClick={() => handleStatusChange("running", "Restarted")}
              disabled={vm.status !== "running"}
              className={styles.controlButton}
            >
              <RotateCw />
              Restart
            </button>

            <button
              onClick={() => handleStatusChange("hibernated", "Hibernated")}
              disabled={vm.status !== "running"}
              className={styles.controlButton}
            >
              <Moon />
              Hibernate
            </button>
          </div>
        </div>

        <div className={styles.vncSection}>
          <h3 className={styles.vncTitle}>Remote Desktop Access</h3>
          <p className={styles.vncDescription}>Access the VM desktop directly through your browser using VNC</p>
          {vm.status === "running" && vm.vncPort ? (
            <button onClick={handleAccessVNC} className={styles.vncButton}>
              <MonitorPlay />
              Access Desktop
            </button>
          ) : (
            <div className={styles.unavailable}>
              {vm.status !== "running"
                ? "VM must be running to access desktop"
                : "VNC access not configured for this VM"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
