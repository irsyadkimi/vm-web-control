import classNames from "classnames";
import type { VMStatus } from "~/data/vms";
import styles from "./vm-status-badge.module.css";

interface VMStatusBadgeProps {
  /**
   * The current status of the VM
   * @important
   * @enum running, stopped, paused, hibernated
   */
  status: VMStatus;
  className?: string;
}

const statusLabels: Record<VMStatus, string> = {
  running: "Running",
  stopped: "Stopped",
  paused: "Paused",
  hibernated: "Hibernated",
};

export function VMStatusBadge({ status, className }: VMStatusBadgeProps) {
  return (
    <span className={classNames(styles.badge, styles[status], className)}>
      <span className={styles.indicator} />
      {statusLabels[status]}
    </span>
  );
}
