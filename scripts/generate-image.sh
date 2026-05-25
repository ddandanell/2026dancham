#!/bin/bash
# BFL Image Generation Script for DanCham Website
# Usage: ./generate-image.sh "prompt" "output-filename.jpg" [width] [height]

set -e

BFL_API_KEY="${BFL_API_KEY:-bfl_vybahUuAda3WNQiL6LWm0Ad2YVjJyXgh}"
PROMPT="$1"
OUTPUT="$2"
WIDTH="${3:-1024}"
HEIGHT="${4:-768}"

if [ -z "$PROMPT" ] || [ -z "$OUTPUT" ]; then
  echo "Usage: $0 \"prompt\" \"output-filename.jpg\" [width] [height]"
  exit 1
fi

echo "🎨 Generating image: $OUTPUT"
echo "   Prompt: $PROMPT"

# Submit request
RESPONSE=$(curl -s -X POST "https://api.bfl.ai/v1/flux-2-klein-9b" \
  -H "x-key: $BFL_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{\"prompt\": \"$PROMPT\", \"width\": $WIDTH, \"height\": $HEIGHT}")

POLLING_URL=$(echo "$RESPONSE" | grep -o '"polling_url":"[^"]*"' | cut -d'"' -f4)
ID=$(echo "$RESPONSE" | grep -o '"id":"[^"]*"' | cut -d'"' -f4)

echo "   Request ID: $ID"

# Poll for result
for i in $(seq 1 30); do
  RESULT=$(curl -s "$POLLING_URL" -H "x-key: $BFL_API_KEY")
  STATUS=$(echo "$RESULT" | grep -o '"status":"[^"]*"' | cut -d'"' -f4)
  
  if [ "$STATUS" = "Ready" ]; then
    IMAGE_URL=$(echo "$RESULT" | grep -o '"sample":"[^"]*"' | cut -d'"' -f4)
    echo "   ✅ Image ready! Downloading..."
    curl -s -o "$OUTPUT" "$IMAGE_URL"
    SIZE=$(ls -lh "$OUTPUT" | awk '{print $5}')
    echo "   ✅ Saved: $OUTPUT ($SIZE)"
    exit 0
  elif [ "$STATUS" = "Error" ]; then
    echo "   ❌ Error generating image"
    echo "$RESULT"
    exit 1
  fi
  
  echo "   ⏳ Waiting... ($i/30)"
  sleep 2
done

echo "   ❌ Timeout waiting for image"
exit 1
