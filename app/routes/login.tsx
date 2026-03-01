import { Form, redirect, useNavigate } from "react-router";
import { Server } from "lucide-react";
import type { Route } from "./+types/login";
import styles from "./login.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login - VM Control Web" },
    {
      name: "description",
      content: "Secure login to VM Control Web application",
    },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const username = formData.get("username");
  const password = formData.get("password");

  // Mock authentication - in production, this would validate against a real auth system
  if (username && password) {
    // Simulate successful login
    return redirect("/dashboard");
  }

  return { error: "Invalid credentials" };
}

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, this would be handled by the action
    navigate("/dashboard");
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginCard}>
        <div className={styles.logoSection}>
          <div className={styles.logo}>
            <Server />
          </div>
          <h1 className={styles.title}>VM Control Web</h1>
          <p className={styles.subtitle}>Manage your Windows VMs with ease</p>
        </div>

        <Form method="post" className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="username" className={styles.label}>
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className={styles.input}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className={styles.input}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Sign In
          </button>
        </Form>
      </div>
    </div>
  );
}
