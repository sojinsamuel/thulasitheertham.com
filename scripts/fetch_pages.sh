#!/bin/bash
# Sequentially fetch all subpages with delays to avoid rate limiting
set +e
DEST=/home/z/my-project/scripts/pages
mkdir -p "$DEST"
UA="Mozilla/5.0"

fetch() {
  local url="$1"; local out="$2"
  if [ -f "$out" ] && [ -s "$out" ] && [ "$(stat -c%s "$out")" -gt 5000 ]; then
    echo "SKIP $out"
    return 0
  fi
  echo "FETCH $out ..."
  z-ai function -n page_reader -a "{\"url\": \"$url\"}" -o "$out" 2>&1 | tail -2
  sz=$(stat -c%s "$out" 2>/dev/null || echo 0)
  if [ "$sz" -gt 5000 ]; then echo "  OK $sz bytes"; else echo "  FAIL"; rm -f "$out"; fi
  sleep 3
}

# Treatments 2-8 (we have 1, 9)
for id in 2 3 4 5 6 7 8; do
  fetch "https://web.archive.org/web/2025/http://thulasitheerthamayurveda.com/treatment_details.php?id=$id" "$DEST/treatment_$id.json"
done

# Blogs
for id in 1 2 8 9 11 12; do
  fetch "https://web.archive.org/web/2025/http://thulasitheerthamayurveda.com/blog_details.php?id=$id" "$DEST/blog_$id.json"
done

# Other pages
fetch "https://web.archive.org/web/2025/http://thulasitheerthamayurveda.com/doctors.php" "$DEST/doctors.json"
fetch "https://web.archive.org/web/2025/http://thulasitheerthamayurveda.com/aboutus.php" "$DEST/aboutus.json"
fetch "https://web.archive.org/web/2025/http://thulasitheerthamayurveda.com/gallery.php" "$DEST/gallery.json"
fetch "https://web.archive.org/web/2025/http://thulasitheerthamayurveda.com/news.php" "$DEST/news.json"
fetch "https://web.archive.org/web/2025/http://thulasitheerthamayurveda.com/service.php" "$DEST/service.json"
fetch "https://web.archive.org/web/2025/http://thulasitheerthamayurveda.com/contact.php" "$DEST/contact.json"

echo ""
echo "=== Final files ==="
ls -la "$DEST/"
