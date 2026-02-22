import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Явно вказуємо корінь проєкту (усуває 404 через кілька lockfile у батьківських теках)
  turbopack: {
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;
