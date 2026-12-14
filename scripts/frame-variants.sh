#!/bin/sh
# Makes the 640 px copies of the atlas photos (public/frames/*.jpg → public/frames/640/*.jpg),
# served to small slots through srcset. The pixel-art PNGs are already 640 px and stay as they are.
# Uses sips (macOS). Run it again after adding or replacing a photo; existing copies are rebuilt.
set -eu

FRAMES="$(cd "$(dirname "$0")/../public/frames" && pwd)"
mkdir -p "$FRAMES/640"

for photo in "$FRAMES"/*.jpg; do
  sips --resampleWidth 640 -s formatOptions 78 "$photo" --out "$FRAMES/640/$(basename "$photo")" >/dev/null
done

echo "640 px copies: $(ls "$FRAMES/640" | wc -l | tr -d ' ') in $FRAMES/640"
