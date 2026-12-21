# Deploying Judge0 CE for Launchpad (Dedicated Linux VM)

**Important:** Do **not** deploy Judge0 alongside your Express backend or production Supabase database. Provision a dedicated Ubuntu 22.04/24.04 Linux VM (e.g., 2+ vCPU, 4+ GB RAM).

## 1. Install Docker & Firewall
```bash
sudo apt-get update && sudo apt-get install -y docker.io docker-compose-plugin ufw
sudo ufw default deny incoming
sudo ufw allow OpenSSH
sudo ufw allow 443/tcp
sudo ufw enable
```

## 2. Configure & Start Judge0
```bash
cd infra/judge0
cp judge0.conf.example judge0.conf
# Edit judge0.conf and set strong random passwords & AUTHN_TOKEN
docker compose up -d
```

## 3. Verify Health (locally on the VM)
```bash
curl -sS -H "X-Auth-Token: <YOUR_AUTHN_TOKEN>" http://127.0.0.1:2358/about
```

## 4. Expose Over HTTPS Only
Place Caddy or Nginx in front of `127.0.0.1:2358` with TLS and restrict access to your Launchpad backend egress IP.

## 5. Wire Into Launchpad `.env`
```env
JUDGE0_API_URL=https://judge.yourdomain.edu
JUDGE0_API_KEY=<SAME_VALUE_AS_AUTHN_TOKEN>
```
Restart the Launchpad backend. `GET /api/execution/languages` will report `"sandboxConfigured": true`.
