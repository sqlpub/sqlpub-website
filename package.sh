#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export COPYFILE_DISABLE=1
image=registry-1.docker.io/library/node:20.19.2-bullseye-slim
mkdir -p dist
stage=$(mktemp -d "$PWD/dist/.package.XXXXXXXX")
trap 'rm -rf "$stage"' EXIT
revision=$(git rev-parse --short HEAD)
if ! git diff --quiet HEAD || [[ -n $(git ls-files --others --exclude-standard) ]]; then
  revision="$revision-dirty"
fi
version=$(node -p 'require("./package.json").version')
archive="sqlpub-website-$version-$revision.tar.gz"
tar --format=ustar --exclude='.DS_Store' --exclude='._*' --exclude='*.bak' --exclude='.env*' -cf - \
  app components config content lib public styles types mdx-components.tsx \
  next.config.js package.json package-lock.json postcss.config.js tailwind.config.js tsconfig.json scripts/release |
docker run --rm -i --platform linux/amd64 -w /build \
  -e NEXT_TELEMETRY_DISABLED=1 -e REVISION="$revision" -e SQLPUB_API_BASE_URL \
  "$image" bash -ec '
  tar xf -
  npm ci --no-audit --no-fund --fetch-retries=2 >&2
  npm run build >&2
  mkdir /sqlpub-website
  cp -a .next/standalone/. /sqlpub-website/
  cp -a .next/static /sqlpub-website/.next/
  cp -a public /sqlpub-website/
  cp scripts/release/*.sh /sqlpub-website/
  cd /sqlpub-website
  chmod +x *.sh
  test -s server.js && test -s .next/BUILD_ID || exit 1
  echo "$REVISION" > VERSION
  tar -C / -czf - sqlpub-website
' > "$stage/$archive"
gzip -t "$stage/$archive"
mv "$stage/$archive" "dist/$archive"
ls -lh "dist/$archive"
