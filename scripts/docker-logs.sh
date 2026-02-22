#!/bin/bash
set -e

echo "📋 StudyHub Docker Logs"
echo ""
echo "Press Ctrl+C to stop viewing logs"
echo ""

docker-compose logs -f app
