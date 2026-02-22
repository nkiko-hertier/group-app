#!/bin/bash

# Initialize Prisma and create database
npx prisma migrate dev --name init
npx prisma db seed
