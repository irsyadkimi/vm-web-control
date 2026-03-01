import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Monitor, Wifi } from "lucide-react";
import type { Route } from "./+types/vnc.$id";
import { VMStatusBadge } from "~/components/vm-status-badge";
import { mockVMs } from "~/data/vms";
import styles from "./vnc.$id.module.css";

export function meta({ params }: Route.MetaArgs) {
  const vm = mockVMs.find((v) => v.id === params.id);
  return [
    { title: vm ? `VNC - ${vm.name}` : "VNC Access" },
    {
      name: "description",
      content: "Remote desktop access via VNC",
    },
  ];
}

export default function VNCAccess() {
  const { id } = useParams();
  const navigate = useNavigate();
  const vm = mockVMs.find((v) => v.id === id);

  if (!vm) {
    return (
      <div className={styles.page}>
        <div className={styles.toolbar}>
          <button onClick={() => navigate("/dashboard")} className={styles.backButton}>
            <ArrowLeft />
            Back to Dashboard
          </button>
        </div>
        <div className={styles.viewerContainer}>
          <p>VM not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <button onClick={() => navigate(`/vm/${vm.id}`)} className={styles.backButton}>
            <ArrowLeft />
            Back to VM Details
          </button>

          <div className={styles.vmInfo}>
            <h2 className={styles.vmName}>{vm.name}</h2>
            <VMStatusBadge status={vm.status} />
          </div>
        </div>

        <div className={styles.connectionStatus}>
          <Wifi />
          Connected
        </div>
      </div>

      <div className={styles.viewerContainer}>
        <div className={styles.viewer}>
          <div className={styles.placeholder}>
            <Monitor />
            <h3 className={styles.placeholderTitle}>VNC Viewer</h3>
            <p className={styles.placeholderText}>
              In a production environment, this area would display the live VNC/NoVNC client connected to {vm.name} on
              port {vm.vncPort || "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
