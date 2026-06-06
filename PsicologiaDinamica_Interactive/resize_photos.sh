#!/bin/bash
# Script per ridimensionare foto autori

# Per usare questo script:
# 1. Installa ImageMagick: brew install imagemagick (Mac) o apt install imagemagick (Linux)
# 2. Scarica foto in: images/autori/originals/
# 3. Esegui: bash resize_photos.sh

ORIGINALS_DIR="images/autori/originals"
OUTPUT_DIR="images/autori"

echo "Ridimensionamento foto autori..."

for file in $ORIGINALS_DIR/*; do
    if [ -f "$file" ]; then
        filename=$(basename "$file")
        
        # Converti a JPG e ridimensiona a 500x650px (per uso con 200x260px)
        echo "Elaborando: $filename"
        convert "$file" -resize 500x650 -quality 85 "$OUTPUT_DIR/$filename"
    fi
done

echo "✅ Ridimensionamento completato!"
echo "Le foto sono pronte in: $OUTPUT_DIR/"
