#!/usr/bin/env bash
# Dedicated Ubuntu 22.04/24.04 Linux VM bootstrap script for Judge0 CE 1.13.1
# Run ON the isolated VM (NOT on your Launchpad app server or Supabase host).
set -euo pipefail

echo "[1/5] Installing Docker & Compose plugin..."
sudo apt-get update -y
sudo apt-get install -y docker.io docker-compose-plugin ufw openssl curl

echo "[2/5] Configuring restrictive UFW firewall (OpenSSH + HTTPS only)..."
sudo ufw default deny incoming
sudo ufw allow OpenSSH
sudo ufw allow 443/tcp
sudo ufw --force enable

echo "[3/5] Generating isolated judge0.conf secrets (if missing)..."
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"
if [ ! -f judge0.conf ]; then
  PG_PW="$(openssl rand -hex 24)"
  RD_PW="$(openssl rand -hex 24)"
  AUTH_TOK="$(openssl rand -hex 32)"
  cp judge0.conf.example judge0.conf
  sed -i "s/CHANGE_ME_STRONG_POSTGRES_PASSWORD/${PG_PW}/g" judge0.conf
  sed -i "s/CHANGE_ME_STRONG_REDIS_PASSWORD/${RD_PW}/g" judge0.conf
  sed -i "s/CHANGE_ME_RANDOM_32_BYTE_HEX_TOKEN/${AUTH_TOK}/g" judge0.conf
  chmod 600 judge0.conf
  echo "Created judge0.conf with random secrets (keep this file private)."
fi

echo "[4/5] Starting isolated Judge0 CE stack..."
sudo docker compose up -d

echo "[5/5] Waiting for Judge0 API health..."
sleep 10
AUTH_TOKEN="$(grep '^AUTHN_TOKEN=' judge0.conf | cut -d= -f2-)"
curl -fsS -H "X-Auth-Token: ${AUTH_TOKEN}" http://127.0.0.1:2358/about && echo ""
echo "Judge0 CE is running locally on 127.0.0.1:2358."
echo "Next: put Caddy/Nginx TLS in front on :443, then set JUDGE0_API_URL and JUDGE0_API_KEY in Launchpad .env."
