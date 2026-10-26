#!/bin/bash
# Generate one image with a hard timeout so a hang can't block the rest
PROMPT="$1"; OUT="$2"; SIZE="$3"
timeout 240 z-ai image -p "$PROMPT" -o "$OUT" -s "$SIZE"
rc=$?
echo "EXIT:$rc $OUT"
