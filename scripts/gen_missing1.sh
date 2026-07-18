#!/bin/bash
# Generate missing Ayurveda-themed images (valid sizes: 1024x1024, 768x1344, 864x1152, 1344x768, 1152x864)
set +e
OUT=/home/z/my-project/public/images

gen() {
  local name="$1"; local prompt="$2"; local size="$3"
  if [ -f "$OUT/$name.png" ] && [ -s "$OUT/$name.png" ]; then
    echo "SKIP $name (already exists)"
    return 0
  fi
  echo "GEN $name ($size)..."
  timeout 120 z-ai image -p "$prompt" -o "$OUT/$name.png" -s "$size" 2>&1 | tail -5
  if [ -f "$OUT/$name.png" ] && [ -s "$OUT/$name.png" ]; then
    echo "OK $name ($(stat -c%s $OUT/$name.png) bytes)"
  else
    echo "FAIL $name"
  fi
}

# Hero - 1344x768 landscape
gen hero "Serene traditional Kerala Ayurveda treatment room with wooden massage table, brass oil pots, fresh tulsi herbs, marigold flowers, soft natural light through window, warm earthy tones, cinematic photography, ultra detailed, peaceful healing atmosphere" 1344x768

# About - 1344x768
gen about "Top-down flat lay of Ayurvedic ingredients on dark wood: brass bowls with herbal pastes, ashwagandha root, turmeric, neem leaves, tulsi, dried herbs, glass bottles of sesame oil, brass mortar and pestle, warm natural lighting, professional editorial photography" 1344x768
