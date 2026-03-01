import { useNavigate } from "react-router";
import { Server, User, LogOut } from "lucide-react";
import styles from "./header.module.css";

export function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Server />
          </div>
          <h1 className={styles.title}>VM Control Web</h1>
        </div>

        <div className={styles.actions}>
          <div className={styles.user}>
            <User />
            <span>Administrator</span>
          </div>
          <button onClick={handleLogout} className={styles.logoutButton}>
            <LogOut style={{ width: 16, height: 16, verticalAlign: "middle", marginRight: 6 }} />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
