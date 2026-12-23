#!/usr/bin/env bash
set -euo pipefail

echo "==> [1/3] Running oxlint..."
npm run lint

echo "==> [2/3] Running Vitest suite..."
npm test

echo "==> [3/3] Running Vite production build..."
npm run build

echo "==> All verification checks passed."
