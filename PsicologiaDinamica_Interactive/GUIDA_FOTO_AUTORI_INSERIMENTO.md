# 🖼️ GUIDA INSERIMENTO FOTO NELLE PAGINE AUTORI

## Template da Aggiungere

Ogni pagina autore dovrebbe iniziare con questa sezione foto:

```html
<div style="display: flex; gap: 20px; align-items: flex-start; margin-bottom: 30px; padding: 20px; background: linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%); border-radius: 8px;">
    <div style="flex-shrink: 0; text-align: center;">
        <img src="../images/autori/{slug}.jpg" alt="{autore}" 
             style="width: 200px; height: 260px; object-fit: cover; 
                    border-radius: 6px; border: 2px solid #1F4E78; 
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
        <p style="font-size: 12px; color: #666; margin-top: 10px; font-style: italic;">
            [Anni di vita, nazionalità]
        </p>
    </div>
    <div style="flex: 1;">
        <h2 style="font-size: 28px; color: #1F4E78; margin: 0 0 8px;">{autore}</h2>
        <p style="font-size: 13px; color: #D35400; font-weight: 500; margin: 0 0 15px;">
            [Qualifica, periodo principale]
        </p>
        <div style="color: #555; line-height: 1.7;">
            {biografia_testo}
        </div>
    </div>
</div>
```

## Standard Grafici

**Livello 2 (Aspetti Clinici):**
- Dimensione: 24x31px (in foto accanto ai nomi)
- Border: 1px solid #ddd
- Border-radius: 2px

**Livello 3 (Pagine Autori):**
- Dimensione: 200x260px
- Border: 2px solid #1F4E78
- Border-radius: 6px
- Box-shadow: 0 4px 12px rgba(0,0,0,0.15)

## Formato File

- **Percorso**: `images/autori/{slug}.jpg`
- **Formato**: JPG (qualità 85%)
- **Proporzioni**: 500x650px (viene ridimensionato automaticamente)
- **Stile**: Bianco e nero o tonalità vintage

## Autori da Aggiornare

Pagine autori che dovrebbero avere le foto:

1. ✅ sigmund_freud.html
2. ✅ josef_breuer.html
3. ✅ karl_abraham.html
4. ✅ sandor_ferenczi.html
5. ✅ anna_freud.html
6. ✅ heinz_hartmann.html
7. ✅ rene_spitz.html
8. ✅ margaret_mahler.html
9. ✅ melanie_klein.html
10. ✅ wilfred_bion.html
11. ✅ donald_winnicott.html
12. ✅ william_fairbairn.html
13. ✅ michael_balint.html
14. ✅ carl_gustav_jung.html
15. ✅ heinz_kohut.html
16. ✅ fritz_perls.html
17. ✅ paul_goodman.html
18. ✅ harry_stack_sullivan.html
19. ✅ stephen_mitchell.html
20. ✅ robert_stolorow.html
21. ✅ daniel_stern.html
22. ✅ joseph_ledoux.html
23. ✅ daniel_siegel.html
24. ✅ antonio_damasio.html
25. ✅ lester_luborsky.html
26. ✅ wilma_bucci.html
27. ✅ glen_gabbard.html
28. ✅ erik_erikson.html
29. ✅ otto_rank.html
30. ✅ wilhelm_reich.html
31. ✅ alfred_adler.html

---

Una volta scaricate le foto e salvate in `images/autori/`, le pagine 
si aggiorneranno automaticamente mostrando le immagini nei posti indicati.
