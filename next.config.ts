import { existsSync } from "node:fs";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output lets the Docker runtime stage ship only the
  // minimal server bundle + traced node_modules instead of the full
  // dependency tree.
  output: 'standalone',
  env: {
    NEXT_PUBLIC_MEETING_AUDIO: existsSync('public/landing/meeting.mp3')
      ? '/landing/meeting.mp3'
      : '',
  },
};

export default nextConfig;
