#!/usr/bin/env bash
set -euo pipefail

# Run this on your Contabo Ubuntu VPS (75.119.129.201) to host the VINIX API + Full App on port 4000
APP_DIR="/var/www/vinix-course"

sudo mkdir -p "$APP_DIR"
sudo chown -R "$USER:$USER" "$APP_DIR"

if [ ! -d "$APP_DIR/.git" ]; then
  git clone https://github.com/VISHAL-63449/vinix-course.git "$APP_DIR"
else
  cd "$APP_DIR" && git pull origin main
fi

cd "$APP_DIR"
npm ci
npx prisma generate
npm run build

# Ensure .env exists on VPS (replace placeholders with your real VPS DB password & secret)
if [ ! -f "$APP_DIR/.env" ]; then
  cat << 'EOF' > "$APP_DIR/.env"
DATABASE_URL="postgresql://vinix_user:CHANGE_THIS_DB_PASSWORD@127.0.0.1:5432/vinix_lms?schema=public&connect_timeout=30&pool_timeout=30&connection_limit=20"
JWT_SECRET="CHANGE_THIS_STRONG_JWT_SECRET"
API_PORT=4000
COOKIE_SECURE=true
EOF
  echo "Created starter .env at $APP_DIR/.env — edit DATABASE_URL and JWT_SECRET before starting if needed."
fi

if ! command -v pm2 >/dev/null 2>&1; then
  sudo npm install -g pm2
fi

pm2 delete vinix-api >/dev/null 2>&1 || true
API_PORT=4000 pm2 start npx --name vinix-api -- tsx server/index.ts
pm2 save

echo "VINIX API is running on 127.0.0.1:4000."
echo "Next: Configure SSL subdomain with deploy/nginx-vinix.conf + certbot --nginx, then set GitHub variable VITE_API_BASE=https://vinix-api.skyrovix.online"
