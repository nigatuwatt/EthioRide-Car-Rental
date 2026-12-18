# Installation Guide

## Prerequisites

- **Node.js** 18+ (verified on Node 26)
- **npm** 9+

## Setup Steps

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` (optional for mock mode):
   ```bash
   cp .env.example .env
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Run ESLint checks:
   ```bash
   npm run lint
   ```
