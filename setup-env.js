// Quick setup script to create .env.local if it doesn't exist
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env.local');
const envContent = `# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=sahil-birthday-secret-key-2024-samriddhi-love

# Database
DATABASE_URL="file:./dev.db"
`;

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local file with default configuration');
} else {
  console.log('ℹ️  .env.local already exists');
}

