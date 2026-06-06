#!/bin/bash

cd /sessions/compassionate-charming-ptolemy/mnt/Psicologia\ Dinamica/PsicologiaDinamica_Interactive/images/autori

echo "Downloading author photos from Wikimedia Commons..."
echo ""

# Array di download
declare -A photos=(
    ["freud"]="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Sigmund_Freud_1926.jpg/440px-Sigmund_Freud_1926.jpg"
    ["jung"]="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Carl_Jung%2C_1957.jpg/440px-Carl_Jung%2C_1957.jpg"
    ["klein"]="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Melanie_Klein_%281882%E2%80%931960%29.jpg/440px-Melanie_Klein_%281882%E2%80%931960%29.jpg"
    ["anna_freud"]="https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Anna_Freud_1920s.jpg/440px-Anna_Freud_1920s.jpg"
    ["winnicott"]="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Donald_Winnicott.jpg/440px-Donald_Winnicott.jpg"
    ["kohut"]="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Heinz_Kohut_1981.jpg/440px-Heinz_Kohut_1981.jpg"
    ["bion"]="https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Wilfred_Bion.jpg/440px-Wilfred_Bion.jpg"
    ["erikson"]="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Erik_Erikson_1975.jpg/440px-Erik_Erikson_1975.jpg"
    ["adler"]="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Alfred_Adler.jpg/440px-Alfred_Adler.jpg"
    ["spitz"]="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Rene_A._Spitz_1960.jpg/440px-Rene_A._Spitz_1960.jpg"
)

# Download photos
for name in "${!photos[@]}"; do
    url="${photos[$name]}"
    echo -n "⏳ Downloading $name... "
    
    if curl -s -L -o "${name}.jpg" "$url"; then
        echo "✅ Done"
    else
        echo "❌ Failed"
    fi
done

echo ""
echo "Download completed!"
ls -lh *.jpg 2>/dev/null | wc -l
echo "photos downloaded"
