#!/bin/bash
# Download all original images from the archived Thulasi Theertham website
set +e
DEST=/home/z/my-project/public/images/original
mkdir -p "$DEST"/{gallery,blog,service,testimonial,about,logo}

UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
BASE="https://web.archive.org/web/20250714151007im_/http://thulasitheerthamayurveda.com"

dl() {
  local url="$1"; local out="$2"
  if [ -f "$out" ] && [ -s "$out" ]; then echo "SKIP $out"; return 0; fi
  echo "DL $out ..."
  curl -sSL -A "$UA" -o "$out" "$url" 2>&1 | tail -2
  if [ -s "$out" ]; then
    sz=$(stat -c%s "$out")
    if [ "$sz" -gt 1000 ]; then echo "  OK $sz bytes"; else echo "  TOO SMALL - FAIL"; rm -f "$out"; fi
  else
    echo "  FAIL"
  fi
}

# Logo
dl "$BASE/img/ttlogo.png" "$DEST/logo/ttlogo.png"

# About
dl "$BASE/uploads/about/abtimg.png" "$DEST/about/abtimg.png"

# Gallery (inauguration + g1-g8)
dl "$BASE/uploads/gallery/Medical%20Camp%20Inauguration.png" "$DEST/gallery/medical_camp_inauguration.png"
for n in 2 3 4 5 6; do
  dl "$BASE/uploads/gallery/Inauguration%20$n.png" "$DEST/gallery/inauguration_$n.png"
done
for n in 1 2 3 4 5 6 7 8; do
  dl "$BASE/uploads/gallery/g$n.jpg" "$DEST/gallery/g$n.jpg"
done

# Blog / News
dl "$BASE/uploads/blog/Basel%20flowers%20for%20blog%20post%202.jpg" "$DEST/blog/basel_flowers.jpg"
dl "$BASE/uploads/blog/Inauguration%20of%20Medical%20Camp%2028%20Jan.jpg" "$DEST/blog/inauguration_medical_camp_28_jan.jpg"
dl "$BASE/uploads/blog/Thulasitheertham%20Relevance%20of%20Ayurveda.jpg" "$DEST/blog/relevance_of_ayurveda.jpg"
dl "$BASE/uploads/blog/Vypin%20Nagar%20Medical%20Camp.png" "$DEST/blog/vypin_nagar_medical_camp.png"
dl "$BASE/uploads/blog/blog12.png" "$DEST/blog/blog12.png"
dl "$BASE/uploads/blog/heartburn-vs-acid-reflux.jpg" "$DEST/blog/heartburn_acid_reflux.jpg"

# Service images
dl "$BASE/uploads/service/diabetes%202.jpg" "$DEST/service/diabetes.jpg"
dl "$BASE/uploads/service/ss1.jpg" "$DEST/service/ss1.jpg"
dl "$BASE/uploads/service/ss100.jpg" "$DEST/service/ss100.jpg"
dl "$BASE/uploads/service/ss2.jpg" "$DEST/service/ss2.jpg"
dl "$BASE/uploads/service/ss6.jpg" "$DEST/service/ss6.jpg"
dl "$BASE/uploads/service/ss7.jpg" "$DEST/service/ss7.jpg"
dl "$BASE/uploads/service/ss9.jpg" "$DEST/service/ss9.jpg"
dl "$BASE/uploads/service/sss6.jpg" "$DEST/service/sss6.jpg"
dl "$BASE/uploads/service/varicose-veins.webp" "$DEST/service/varicose_veins.webp"

# Testimonials
dl "$BASE/uploads/testimonial/test2.jpg" "$DEST/testimonial/test2.jpg"
dl "$BASE/uploads/testimonial/testimonial%20image.jpg" "$DEST/testimonial/testimonial.jpg"

# Also try the banner image used as CSS background
dl "$BASE/uploads/banner/b3.jpg" "$DEST/about/banner_b3.jpg"

echo ""
echo "=== Downloaded files ==="
find "$DEST" -type f | sort | while read f; do
  sz=$(stat -c%s "$f")
  echo "$sz  $f"
done
