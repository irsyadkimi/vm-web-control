import { type RouteConfig, index, prefix, route } from "@react-router/dev/routes";

const devRoutes = import.meta.env.DEV ? prefix("dev", [route("components", "dev/components.tsx")]) : [];

export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("dashboard", "routes/dashboard.tsx"),
  route("vm/:id", "routes/vm.$id.tsx"),
  route("vnc/:id", "routes/vnc.$id.tsx"),
  ...devRoutes,
] satisfies RouteConfig;
