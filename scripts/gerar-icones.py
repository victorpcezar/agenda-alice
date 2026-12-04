"""Gera os ícones do app (PWA e Android) com uma unha estilizada na paleta rosé.

Uso (requer Pillow):  python3 scripts/gerar-icones.py
Para usar um logo próprio, substitua assets/icon-only.png (1024x1024) e rode:
  pnpm dlx @capacitor/assets generate --android
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parent.parent
SAIDA_PWA = RAIZ / "public" / "icons"
SAIDA_ASSETS = RAIZ / "assets"

BLUSH = (232, 180, 184)  # destaque
ROSEWOOD = (184, 93, 111)  # primaria
BRANCO = (255, 255, 255)
PETALA = (255, 217, 222)  # primariaFundo
BASE = 1024
SUPER = 2  # supersampling para bordas suaves


def gradiente(tamanho: int) -> Image.Image:
    """Degradê diagonal blush -> rosewood."""
    img = Image.new("RGB", (tamanho, tamanho))
    px = img.load()
    for y in range(tamanho):
        for x in range(tamanho):
            t = (x + y) / (2 * (tamanho - 1))
            px[x, y] = tuple(round(BLUSH[i] + (ROSEWOOD[i] - BLUSH[i]) * t) for i in range(3))
    return img


def desenhar_unha(img: Image.Image, escala: float) -> None:
    """Desenha a unha centralizada; `escala` controla o tamanho (menor = mais margem de segurança)."""
    s = img.size[0]
    d = ImageDraw.Draw(img, "RGBA")
    largura = s * 0.30 * escala
    altura = s * 0.46 * escala
    cx, topo = s / 2, s / 2 - altura / 2
    x0, x1 = cx - largura / 2, cx + largura / 2
    raio = largura / 2
    base = topo + altura

    # Sombra suave sob a unha (desfocada, para não aparecer como borda).
    sombra = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ImageDraw.Draw(sombra).rounded_rectangle(
        (x0, topo + s * 0.018, x1, base + s * 0.018), radius=raio, fill=(92, 21, 40, 60)
    )
    img.alpha_composite(sombra.filter(ImageFilter.GaussianBlur(s * 0.014)))

    # Corpo da unha: topo semicircular, base levemente arredondada.
    d.rounded_rectangle((x0, topo, x1, base), radius=raio, fill=BRANCO)
    d.rectangle((x0, topo + raio, x1, base - raio * 0.35), fill=BRANCO)
    d.rounded_rectangle((x0, base - raio * 1.1, x1, base), radius=raio * 0.45, fill=BRANCO)

    # Meia-lua da cutícula na base.
    d.pieslice((x0 + largura * 0.12, base - raio * 1.25, x1 - largura * 0.12, base + raio * 0.35), 180, 360, fill=PETALA)
    # Brilho lateral.
    d.rounded_rectangle(
        (x0 + largura * 0.16, topo + raio * 0.7, x0 + largura * 0.30, topo + altura * 0.55),
        radius=largura * 0.07,
        fill=(250, 240, 237, 230),
    )


def icone(tamanho: int, escala: float, arredondado: bool) -> Image.Image:
    grande = tamanho * SUPER
    fundo = gradiente(grande).convert("RGBA")
    desenhar_unha(fundo, escala)
    if arredondado:  # ícone "any": cantos arredondados com transparência
        mascara = Image.new("L", (grande, grande), 0)
        ImageDraw.Draw(mascara).rounded_rectangle((0, 0, grande - 1, grande - 1), radius=int(grande * 0.22), fill=255)
        fundo.putalpha(mascara)
    return fundo.resize((tamanho, tamanho), Image.LANCZOS)


def salvar(img: Image.Image, caminho: Path, achatar: bool = False) -> None:
    caminho.parent.mkdir(parents=True, exist_ok=True)
    if achatar:  # sem transparência (apple-touch e fonte do Capacitor)
        fundo = Image.new("RGB", img.size, ROSEWOOD)
        fundo.paste(img, mask=img.split()[3])
        img = fundo
    img.save(caminho, optimize=True)
    print("ok:", caminho.relative_to(RAIZ))


if __name__ == "__main__":
    salvar(icone(192, 1.0, True), SAIDA_PWA / "icon-192.png")
    salvar(icone(512, 1.0, True), SAIDA_PWA / "icon-512.png")
    # Maskable: sem cantos e com o desenho dentro da zona segura (~80% central).
    salvar(icone(512, 0.8, False), SAIDA_PWA / "icon-maskable-512.png")
    salvar(icone(180, 1.0, False), SAIDA_PWA / "apple-touch-icon.png", achatar=True)
    salvar(icone(BASE, 0.85, False), SAIDA_ASSETS / "icon-only.png", achatar=True)
