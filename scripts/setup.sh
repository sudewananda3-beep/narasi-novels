#!/bin/bash

# Narasi Novels - Setup Script
# This script helps you set up the development environment

echo "🚀 Setting up Narasi Novels..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18.17 or higher."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2)
REQUIRED_VERSION="18.17.0"

if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
    echo "❌ Node.js version $NODE_VERSION is too old. Please upgrade to 18.17 or higher."
    exit 1
fi

echo "✅ Node.js version: $NODE_VERSION"

# Install dependencies
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Copy environment file
if [ ! -f ".env.local" ]; then
    echo "📋 Creating .env.local from template..."
    cp .env.example .env.local
    echo "⚠️  Please edit .env.local with your actual credentials:"
    echo "   - Clerk API keys"
    echo "   - Supabase URL and keys"
    echo "   - VAPID keys for push notifications"
else
    echo "✅ .env.local already exists"
fi

# Create public directories if they don't exist
mkdir -p public/icons
mkdir -p public/screenshots

echo ""
echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. Edit .env.local with your credentials"
echo "2. Set up your Supabase database using supabase/schema.sql"
echo "3. Configure your Clerk authentication"
echo "4. Run 'npm run dev' to start development server"
echo ""
echo "📚 Read the README.md for detailed setup instructions"
echo ""