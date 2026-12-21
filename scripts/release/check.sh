#!/usr/bin/env bash
set -euo pipefail
cd -P "$(dirname "$0")"
pid=$(cat run/app.pid)
[[ $pid =~ ^[1-9][0-9]*$ && $(readlink "/proc/$pid/cwd") == "$PWD" ]]
[[ $(sed 's/^.*) //' "/proc/$pid/stat" | cut -d ' ' -f20) == "$(cat run/app.started)" ]]
node -e 'fetch("http://127.0.0.1:"+(process.env.PORT||3000)+"/",{signal:AbortSignal.timeout(3000),redirect:"manual"}).then(r=>process.exit(r.status===200?0:1)).catch(()=>process.exit(1))'
