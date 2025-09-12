import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/landing.tsx"),
  route("display", "routes/display/display.tsx"),
] satisfies RouteConfig;
