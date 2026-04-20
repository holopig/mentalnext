import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: false,
  allowedDevOrigins: ['192.168.50.177'],
  serverExternalPackages: ['mongoose', '@payloadcms/richtext-lexical'],
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.fallback = {
        ...config.resolve?.fallback,
        canvas: false,
        encoding: false,
      }
    }
    return config
  },
}

export default withPayload(nextConfig)
