#!/bin/sh
set -e
# Write runtime config for the SPA — values come from container env vars.
# Falls back to sensible defaults so the app works without explicit configuration.
cat > /usr/share/nginx/html/config.js <<EOF
window.__APP_CONFIG__ = {
  SPOOLMAN_URL: "${SPOOLMAN_PUBLIC_URL:-http://spoolman.local}"
};
EOF
# Substitute ${SPOOLMAN_URL} and ${SPOOLMANSYNC_URL} — leaves nginx \$variables untouched.
envsubst '${SPOOLMAN_URL} ${SPOOLMANSYNC_URL}' < /etc/nginx/nginx.conf.template > /etc/nginx/conf.d/default.conf
exec nginx -g 'daemon off;'
