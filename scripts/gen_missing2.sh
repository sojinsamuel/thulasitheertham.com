#!/bin/bash
# Generate remaining Ayurveda-themed images in parallel
set +e
OUT=/home/z/my-project/public/images

gen() {
  local name="$1"; local prompt="$2"; local size="$3"
  if [ -f "$OUT/$name.png" ] && [ -s "$OUT/$name.png" ]; then
    echo "SKIP $name"
    return 0
  fi
  echo "GEN $name ($size)..."
  timeout 120 z-ai image -p "$prompt" -o "$OUT/$name.png" -s "$size" 2>&1 | tail -2
}

# Batch A: shirodhara, yoga, garbhini, doctor3, doctor4
gen shirodhara "Traditional Ayurvedic shirodhara treatment, thin stream of warm golden oil flowing onto forehead of person lying down, brass oil pot, candlelight, peaceful spa setting, hands of practitioner, warm earthy tones, professional wellness photography" 1344x768 &
gen yoga "Person meditating in lotus position at sunrise on wooden deck overlooking Kerala backwaters, mist, traditional Indian architecture in background, warm golden light, serene spiritual atmosphere, professional photography" 1344x768 &
gen garbhini "Pregnant woman receiving gentle Ayurvedic prenatal massage with warm herbal oil, peaceful treatment room, soft natural lighting, traditional Kerala setting, caring therapist, warm earthy tones, professional wellness photography" 1344x768 &
gen doctor3 "Portrait of young Indian male Ayurvedic doctor in white kurta, kind expression, modern Ayurvedic clinic background, professional headshot, warm natural lighting" 864x1152 &
gen doctor4 "Portrait of mature Indian female Ayurvedic doctor in traditional saree, warm professional smile, herbal medicine shelves in background, professional headshot, soft lighting" 864x1152 &
wait
echo "Batch A done"

# Batch B: gallery1, pattern, news1
gen gallery1 "Traditional Kerala Ayurvedic pharmacy interior with rows of brass containers, herbal medicines, wooden shelves, warm lighting, authentic atmosphere, professional photography" 1024x1024 &
gen pattern "Seamless intricate Indian mandala pattern in sage green and warm gold on cream background, subtle elegant Ayurvedic motifs, decorative texture, vector style" 1344x768 &
gen news1 "Free Ayurvedic medical camp in rural Kerala community hall, doctors consulting villagers, traditional setting, warm documentary photography, candid" 1344x768 &
wait
echo "Batch B done"

echo ""
echo "=== All images ==="
ls -la "$OUT"
