# Raport z audytu bezpieczeństwa (Typst) → public/audyt-bezpieczenstwa-{pl,en}.pdf
OUT = ../../public
all: $(OUT)/audyt-bezpieczenstwa-pl.pdf $(OUT)/audyt-bezpieczenstwa-en.pdf
$(OUT)/audyt-bezpieczenstwa-%.pdf: %.typ szablon.typ logo.png
	typst compile $< $@
.PHONY: all
