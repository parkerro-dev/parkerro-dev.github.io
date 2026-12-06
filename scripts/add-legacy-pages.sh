#!/usr/bin/env bash
set -euo pipefail

output=${1:-rebuild/dist}
legacy_commit=38a001504c3512ab048f2fd4b2210c258c64d749

test -f "$output/index.html"
mkdir -p "$output/legacy"

# The old bundle requests these public assets at root-relative URLs.
git archive "$legacy_commit" Markdown static asset-manifest.json favicon.ico \
  logo192.png logo512.png manifest.json website_image.jpg website_image.png \
  | tar -xf - -C "$output"
git show "$legacy_commit:index.html" > "$output/legacy/index.html"

# Relative image URLs inside old pages resolve under the archive path.
cp -R "$output/Markdown" "$output/legacy/"
cp "$output"/website_image.{jpg,png} "$output/legacy/"
