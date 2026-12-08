#!/bin/bash
# Uploads every image in scripts/illustrations/ to S3 and records its dimensions in
# content/illustrations/data.json (see set-illustration-size.ts). Can be run from any folder.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
BUCKET_NAME="cdn.bogdandraghia.com"
BUCKET_REGION="eu-central-1"
OBJECT_PREFIX="illustrations"

for image in "$SCRIPT_DIR"/illustrations/*; do
  [ -f "$image" ] || continue

  filename=$(basename "$image")
  name="${filename%.*}"
  ext="${filename##*.}"
  object_key="$OBJECT_PREFIX/$name/${name}_large.$ext"
  s3_uri="s3://$BUCKET_NAME/$object_key"
  public_url="https://s3.$BUCKET_REGION.amazonaws.com/$BUCKET_NAME/$object_key"
  echo "$s3_uri"
  aws s3 cp "$image" "$s3_uri"

  width=$(sips -g pixelWidth "$image" | awk '/pixelWidth/ {print $2}')
  height=$(sips -g pixelHeight "$image" | awk '/pixelHeight/ {print $2}')
  node "$SCRIPT_DIR/set-illustration-size.ts" "$width" "$height" "$public_url"
done

(cd "$ROOT_DIR" && npx prettier --write content/illustrations/data.json > /dev/null)

echo "script done"
