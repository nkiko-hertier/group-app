#!/bin/bash
set -e

echo "🚀 Starting StudyHub with Docker..."
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker Desktop from https://www.docker.com"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose is not installed."
    exit 1
fi

# Copy env file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local from .env.docker..."
    cp .env.docker .env.local
    echo "✅ Please edit .env.local and add your Pusher credentials"
    echo ""
    read -p "Press enter to continue..."
fi

# Build images
echo "🔨 Building Docker images..."
docker-compose build

# Start containers
echo ""
echo "▶️  Starting containers..."
docker-compose up

# Print next steps
echo ""
echo "✅ StudyHub is running!"
echo ""
echo "📱 Open in browser: http://localhost:3000"
echo "💾 Database: SQLite at ./prisma/dev.db"
echo ""
echo "🛑 To stop: Press Ctrl+C or run 'docker-compose down'"
echo ""
