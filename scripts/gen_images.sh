#!/bin/bash
# Generate all Ayurveda-themed images for the redesigned website
set -e
OUT=/home/z/my-project/public/images
mkdir -p "$OUT"

gen() {
  local name="$1"; local prompt="$2"; local size="$3"
  if [ -f "$OUT/$name.png" ]; then
    echo "SKIP $name (already exists)"
    return 0
  fi
  echo "GEN $name ($size)..."
  z-ai image -p "$prompt" -o "$OUT/$name.png" -s "$size" || echo "FAILED $name"
}

# Hero - serene Kerala Ayurveda treatment space
gen hero "Serene traditional Kerala Ayurveda treatment room with wooden massage table, brass oil pots, fresh tulsi herbs, marigold flowers, soft natural light through window, warm earthy tones, cinematic photography, ultra detailed, peaceful healing atmosphere" 1440x720 &

# About - Ayurvedic herbs and oils flat lay
gen about "Top-down flat lay of Ayurvedic ingredients on dark wood: brass bowls with herbal pastes, ashwagandha root, turmeric, neem leaves, tulsi, dried herbs, glass bottles of sesame oil, brass mortar and pestle, warm natural lighting, professional editorial photography" 1344x768 &

# Panchakarma - oil treatment
gen panchakarma "Traditional Ayurvedic panchakarma abhyanga oil massage treatment, warm herbal oil being poured, wooden treatment table, brass vessels, skilled therapist hands, serene spa atmosphere, soft warm lighting, professional photography, detailed" 1344x768 &

# Shirodhara - warm oil on forehead
gen shirodhara "Traditional Ayurvedic shirodhara treatment, thin stream of warm golden oil flowing onto forehead of person lying down, brass oil pot, candlelight, peaceful spa setting, hands of practitioner, warm earthy tones, professional wellness photography" 1344x768 &

wait
echo "Batch 1 done"

# Yoga & meditation
gen yoga "Person meditating in lotus position at sunrise on wooden deck overlooking Kerala backwaters, mist, traditional Indian architecture in background, warm golden light, serene spiritual atmosphere, professional photography" 1344x768 &

# Varicose veins treatment - herbal compress
gen varicose "Ayurvedic herbal leg massage treatment for varicose veins, therapist applying herbal paste and oil to legs, warm lighting, traditional treatment room, professional wellness photography, hands-on healing, detailed" 1344x768 &

# Herbs and medicines
gen herbs "Traditional Ayurvedic herbal medicines and classical formulations, arishtam bottles, churnam powders in brass bowls, lehyam in clay pots, dried medicinal herbs, Vaidyaratnam style packaging, warm natural light, professional product photography" 1344x768 &

# Garbhini - prenatal care
gen garbhini "Pregnant woman receiving gentle Ayurvedic prenatal massage with warm herbal oil, peaceful treatment room, soft natural lighting, traditional Kerala setting, caring therapist, warm earthy tones, professional wellness photography" 1344x768 &

wait
echo "Batch 2 done"

# Doctor portrait
gen doctor1 "Portrait of distinguished senior Indian Ayurvedic doctor with grey beard, white kurta, warm smile, in traditional Ayurvedic clinic with herbs in background, professional headshot, soft natural lighting, dignified" 864x1152 &

gen doctor2 "Portrait of middle aged Indian female Ayurvedic doctor in white coat over saree, warm confident smile, clinic background with brass vessels and herbs, professional headshot, soft natural lighting" 864x1152 &

gen doctor3 "Portrait of young Indian male Ayurvedic doctor in white kurta, kind expression, modern Ayurvedic clinic background, professional headshot, warm natural lighting" 864x1152 &

gen doctor4 "Portrait of mature Indian female Ayurvedic doctor in traditional saree, warm professional smile, herbal medicine shelves in background, professional headshot, soft lighting" 864x1152 &

wait
echo "Batch 3 (doctors) done"

# Gallery images
gen gallery1 "Traditional Kerala Ayurvedic pharmacy interior with rows of brass containers, herbal medicines, wooden shelves, warm lighting, authentic atmosphere, professional photography" 1024x1024 &

gen gallery2 "Ayurvedic herbal steam bath chamber, wooden steam box, towels, brass bowls with herbs, serene treatment room, warm ambient lighting, professional wellness photography" 1024x1024 &

gen gallery3 "Close up of brass shirodhara vessel pouring thin stream of warm oil, dark background with candlelight, golden oil glistening, professional macro photography, peaceful mood" 1024x1024 &

gen gallery4 "Beautiful arrangement of fresh Ayurvedic herbs and flowers - tulsi, neem, hibiscus, marigold, lotus, on copper plate, soft natural light, traditional Indian setting, professional photography" 1024x1024 &

wait
echo "Batch 4 (gallery) done"

# Texture / accent
gen pattern "Seamless intricate Indian mandala pattern in sage green and warm gold on cream background, subtle elegant Ayurvedic motifs, decorative texture, vector style" 1440x720 &

# News thumbnails
gen news1 "Free Ayurvedic medical camp in rural Kerala community hall, doctors consulting villagers, traditional setting, warm documentary photography, candid" 1344x768 &

gen news2 "Ayurvedic doctor examining patient with diabetes consultation, modern clinic with traditional elements, blood glucose monitoring, herbal medicines on desk, professional healthcare photography" 1344x768 &

wait
echo "All images done"
ls -la "$OUT"
