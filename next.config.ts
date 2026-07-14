import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transformers.js (Whisper) runs client-side; keep it out of the server bundle.
  serverExternalPackages: ["@huggingface/transformers"],
};

export default nextConfig;
