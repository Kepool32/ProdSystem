#!/bin/bash

echo "🚀 Setting up Product Management System..."
echo ""

cd "$(dirname "$0")/.."

echo "📦 Setting up server..."
cd server
if [ ! -f .env ]; then
  if [ -f .env.example ]; then
    cp .env.example .env
    echo "✅ Created server/.env from .env.example"
  else
    echo "⚠️  server/.env.example not found"
  fi
else
  echo "ℹ️  server/.env already exists"
fi

echo ""
echo "📦 Setting up client..."
cd ../client
if [ ! -f .env ]; then
  if [ -f .env.example ]; then
    cp .env.example .env
    echo "✅ Created client/.env from .env.example"
  else
    echo "⚠️  client/.env.example not found"
  fi
else
  echo "ℹ️  client/.env already exists"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Install dependencies:"
echo "     cd server && npm install"
echo "     cd ../client && npm install"
echo "  2. Start the application:"
echo "     Server: cd server && npm run start:dev"
echo "     Client: cd client && npm run dev"
