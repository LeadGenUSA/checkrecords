const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting custom build process...');

// Ensure environment variables are set
process.env.SKIP_ENV_VALIDATION = 'true';
process.env.NODE_ENV = 'production';

try {
  // Run Next.js build
  console.log('📦 Building Next.js application...');
  execSync('next build', { stdio: 'inherit' });

  console.log('✅ Build completed successfully!');
} catch (error) {
  console.error('❌ Build failed:', error);
  process.exit(1);
}
