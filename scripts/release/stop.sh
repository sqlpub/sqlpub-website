#!/usr/bin/env bash
set -euo pipefail
cd -P "$(dirname "$0")"
[[ -s run/app.pid ]] || exit 0
pid=$(cat run/app.pid)
[[ $pid =~ ^[1-9][0-9]*$ ]]
if kill -0 "$pid" 2>/dev/null; then
  [[ $(readlink "/proc/$pid/cwd") == "$PWD" && $(sed 's/^.*) //' "/proc/$pid/stat" | cut -d ' ' -f20) == "$(cat run/app.started)" ]]
  kill -TERM "$pid"
  for ((i=0;i<30;i++)); do
    kill -0 "$pid" 2>/dev/null || break
    sleep 1
  done
  if kill -0 "$pid" 2>/dev/null; then exit 1; fi
fi
rm -f run/app.pid run/app.started
