#!/usr/bin/env bash
set -euo pipefail
cd -P "$(dirname "$0")"
mkdir -p run logs
if [[ -s run/app.pid ]] && kill -0 "$(cat run/app.pid)" 2>/dev/null; then
  echo "Already running or stale PID" >&2
  exit 1
fi
export HOSTNAME=127.0.0.1 PORT=${PORT:-3000} NODE_ENV=production
args=()
if [[ -f ../../shared/.env.production && $(basename "$(dirname "$PWD")") == releases ]]; then
  args+=(--env-file=../../shared/.env.production)
fi
node -e 'const s=require("node:net").createServer(); s.listen(Number(process.env.PORT),process.env.HOSTNAME,()=>s.close())'
nohup node "${args[@]}" "$PWD/server.js" </dev/null >>logs/website.log 2>&1 &
pid=$!
echo "$pid" >run/app.pid
sed 's/^.*) //' "/proc/$pid/stat" | cut -d ' ' -f20 >run/app.started
for ((i=0;i<30;i++)); do
  kill -0 "$pid" || exit 1
  if ./check.sh; then echo "Ready PID $pid"; exit 0; fi
  sleep 1
done
./stop.sh
exit 1
