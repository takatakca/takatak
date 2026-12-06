/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    trailingSlash: true,
    // Next embeds the build ID in the exported HTML. Vercel provides the source SHA.
    generateBuildId: async () => process.env.VERCEL_GIT_COMMIT_SHA || null,
};

export default nextConfig;
