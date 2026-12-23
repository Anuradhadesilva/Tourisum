#!/usr/bin/env bash
set -euo pipefail

echo "==> [1/2] Running oxlint..."
npm run lint

echo "==> [2/2] Running Vite production build..."
npm run build

echo "==> All verification checks passed."
