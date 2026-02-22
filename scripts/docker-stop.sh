#!/bin/bash
set -e

echo "🛑 Stopping StudyHub..."
docker-compose down

echo "✅ StudyHub stopped"
echo ""
echo "Run 'bash scripts/docker-start.sh' to start again"
