#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if ! command -v node >/dev/null; then echo "Install Node.js 24 LTS first."; exit 1; fi
if [ ! -d node_modules ]; then npm ci; fi
npm run dev
