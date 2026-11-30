#!/usr/bin/env bash
# Builds Lumen's F-Droid repo and copies its signed index, without the APKs, to public/fdroid/repo.
# The worker (src/server.ts) redirects /fdroid/repo/*.apk to the GitHub release files.
#
#   ./publish.sh            the newest $KEEP releases (betas too), downloading what's missing
#   ./publish.sh v0.6.0 …   exactly these releases
#
# On the Mac the key is ~/.lumen-signing/lumen-fdroid-repo.p12 and its password comes from the
# Keychain; in GitHub Actions both come from secrets (.github/workflows/fdroid.yml).
# LUMEN_DIR is a checkout of the app, for its fastlane store listing (default ../../lumen).
set -euo pipefail
cd "$(dirname "$0")"
KEEP=${KEEP:-3}
LUMEN_DIR=${LUMEN_DIR:-../../lumen}
export ANDROID_HOME=${ANDROID_HOME:-$HOME/Library/Android/sdk}
export FDROID_KEYSTORE=${FDROID_KEYSTORE:-$HOME/.lumen-signing/lumen-fdroid-repo.p12}
export FDROID_KEY_PASS=${FDROID_KEY_PASS:-$(security find-generic-password -a lumen -s 'Lumen F-Droid repo keystore' -w)}

if [ $# -gt 0 ]; then tags=("$@"); else
  mapfile -t tags < <(gh api 'repos/subhashhhhhh/Lumen/releases?per_page=20' \
    -q "[.[] | select(.draft | not)] | .[:$KEEP] | .[].tag_name")
fi
echo "Releases: ${tags[*]}"
mkdir -p repo
wanted=()
for tag in "${tags[@]}"; do
  gh release download "$tag" -R subhashhhhhh/Lumen -p '*.apk' -D repo --skip-existing
  while read -r name; do wanted+=("$name"); done < <(gh release view "$tag" -R subhashhhhhh/Lumen --json assets -q '.assets[].name | select(endswith(".apk"))')
done
for apk in repo/*.apk; do
  [[ " ${wanted[*]} " == *" $(basename "$apk") "* ]] || { echo "Dropping $apk"; rm "$apk"; }
done

rm -rf metadata/com.subhashh.lumen && mkdir -p metadata/com.subhashh.lumen
cp -R "$LUMEN_DIR/fastlane/metadata/android/en-US" metadata/com.subhashh.lumen/
fdroid update
python3 channels.py repo
fdroid signindex

site=../public/fdroid/repo
rm -rf "$site" && mkdir -p "$site"
rsync -a --exclude '*.apk' --exclude status --exclude diff --exclude diffs repo/ "$site/"
echo "Copied to $site ($(du -sh "$site" | cut -f1))"
