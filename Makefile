.PHONY: help build up down logs shell test clean reset migrate seed

help:
	@echo "StudyHub Docker Commands"
	@echo "========================"
	@echo ""
	@echo "Development:"
	@echo "  make up              Start development containers"
	@echo "  make down            Stop all containers"
	@echo "  make logs            View logs"
	@echo "  make logs-follow     Follow logs in real-time"
	@echo "  make shell           SSH into app container"
	@echo ""
	@echo "Production:"
	@echo "  make up-prod         Start with PostgreSQL (production)"
	@echo "  make down-prod       Stop production containers"
	@echo ""
	@echo "Database:"
	@echo "  make migrate         Run Prisma migrations"
	@echo "  make seed            Seed database with sample data"
	@echo "  make reset           Reset database completely"
	@echo ""
	@echo "Build & Maintenance:"
	@echo "  make build           Build Docker images"
	@echo "  make rebuild         Rebuild from scratch"
	@echo "  make clean           Remove all containers and volumes"
	@echo "  make test            Run tests in container"
	@echo ""

# Development commands
build:
	docker-compose build

up:
	docker-compose up

down:
	docker-compose down

logs:
	docker-compose logs

logs-follow:
	docker-compose logs -f app

shell:
	docker-compose exec app sh

# Production commands
up-prod:
	docker-compose --profile prod up

down-prod:
	docker-compose --profile prod down

# Database commands
migrate:
	docker-compose exec app npx prisma migrate deploy

seed:
	docker-compose exec app node scripts/seed.js

reset:
	docker-compose down -v
	docker-compose build
	docker-compose up

# Build commands
rebuild:
	docker-compose down
	docker system prune -af
	docker-compose build --no-cache

clean:
	docker-compose down -v
	docker system prune -af
	rm -rf ./prisma/dev.db

# Testing
test:
	docker-compose exec app npm run test

# Quick start
quick-start:
	@echo "Setting up StudyHub with Docker..."
	cp .env.docker .env.local
	docker-compose build
	docker-compose up

# View container status
status:
	docker-compose ps

# Stop and remove everything
destroy:
	docker-compose down -v
	docker volume prune -f
	docker network prune -f
