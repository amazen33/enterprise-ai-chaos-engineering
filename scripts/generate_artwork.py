"""Draw the original ChaosAI cover. Run with Python and Pillow from the repository."""
from math import exp
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

SIZE = (1600, 900)
ROOT = Path(__file__).resolve().parents[1]
w, h = SIZE


def background():
    canvas = Image.new("RGB", SIZE)
    pixels = canvas.load()
    for y in range(h):
        for x in range(w):
            blue = exp(-(((x - 1070) / 560) ** 2 + ((y - 430) / 365) ** 2))
            warm = exp(-(((x - 340) / 420) ** 2 + ((y - 460) / 290) ** 2))
            pixels[x, y] = (9 + int(7 * blue + 25 * warm),
                            16 + int(24 * blue + 4 * warm),
                            30 + int(35 * blue + 12 * warm))
    return canvas.convert("RGBA")


def glow_layer(canvas, draw_shape, blur):
    layer = Image.new("RGBA", SIZE)
    draw_shape(ImageDraw.Draw(layer))
    canvas.alpha_composite(layer.filter(ImageFilter.GaussianBlur(blur)))


def module(draw, x, y, color):
    draw.rounded_rectangle((x, y, x + 222, y + 108), radius=17,
                           fill="#101e34", outline=color, width=3)
    for row in (31, 69):
        draw.ellipse((x + 24, y + row, x + 36, y + row + 12), fill=color)
        draw.rounded_rectangle((x + 55, y + row + 4, x + 174, y + row + 8),
                               radius=2, fill="#3d526d")
        draw.rectangle((x + 190, y + row + 3, x + 199, y + row + 9), fill=color)


def main():
    canvas = background()
    grid = ImageDraw.Draw(canvas)
    for x in range(40, w, 40):
        grid.line((x, 0, x, h), fill="#1c2b42", width=1)
    for y in range(10, h, 40):
        grid.line((0, y, w, y), fill="#1c2b42", width=1)

    warm = "#ec6d69"
    cool = "#69d4da"
    gold = "#f7bf65"
    pulse = [(163, 449), (276, 449), (312, 415), (358, 487), (397, 449), (637, 449)]
    flow = [(963, 449), (1112, 449), (1112, 258), (1228, 258)]
    lower = [(1112, 449), (1112, 640), (1228, 640)]
    shield = [(800, 230), (974, 304), (965, 478), (943, 545), (897, 600),
              (800, 663), (703, 600), (657, 545), (635, 478), (626, 304)]

    def bloom(draw):
        draw.line(pulse, fill=warm, width=22, joint="curve")
        draw.line(flow, fill=cool, width=20, joint="curve")
        draw.line(lower, fill=cool, width=20, joint="curve")
        draw.line(shield + [shield[0]], fill=gold, width=28, joint="curve")

    glow_layer(canvas, bloom, 24)
    draw = ImageDraw.Draw(canvas)
    draw.line(pulse, fill=warm, width=6, joint="curve")
    draw.line(flow, fill=cool, width=6, joint="curve")
    draw.line(lower, fill=cool, width=6, joint="curve")
    draw.ellipse((1098, 435, 1126, 463), fill="#132942", outline=cool, width=5)

    module(draw, 118, 395, warm)
    module(draw, 1228, 204, cool)
    module(draw, 1228, 586, cool)
    draw.polygon(shield, fill="#182438")
    draw.line(shield + [shield[0]], fill=gold, width=9, joint="curve")
    inset = [(round(800 + (x - 800) * 0.81), round(446 + (y - 446) * 0.81))
             for x, y in shield]
    draw.line(inset + [inset[0]], fill="#886a40", width=3, joint="curve")
    draw.line([(729, 455), (778, 504), (874, 399)], fill=gold, width=19, joint="curve")
    draw.arc((504, 152, 1096, 744), 210, 327, fill="#50657c", width=2)
    draw.arc((504, 152, 1096, 744), 32, 148, fill="#50657c", width=2)

    output = ROOT / "src/assets/images/chaos-ai-cover.jpg"
    canvas.convert("RGB").save(output, quality=93, optimize=True, progressive=True)


if __name__ == "__main__":
    main()
