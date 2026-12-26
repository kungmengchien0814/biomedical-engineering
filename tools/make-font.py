"""重做 css/font.css：把標題用到的字從原字型挑出來，包成 woff2 放進 CSS。

用法（在 repo 的資料夾裡）：
    pip install fonttools brotli
    python tools/make-font.py

原字型會從 Google Fonts 的 GitHub 下載，只在這次執行時使用，不會留在 repo 裡。
"""
import base64
import re
import tempfile
import urllib.request
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SOURCE = "https://raw.githubusercontent.com/google/fonts/main/ofl/"
CHINESE = SOURCE + "wdxllubrifonttc/WDXLLubrifontTC-Regular.ttf"
LATIN = SOURCE + "barlowcondensed/BarlowCondensed-Medium.ttf"
LATIN_CODES = [*range(0x20, 0x7F), 0xB0, 0xB1, 0xB2, 0xB5, 0xD7, 0xF7, 0x2013, 0x2212, 0x2248]


def title_characters():
    """標題、目錄、流程、分級、數值單位，還有 js 寫進標題的字。"""
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    data = (ROOT / "js/data.js").read_text(encoding="utf-8")
    text = "".join(
        m for tag in ("h1", "h2", "h3") for m in re.findall(rf"<{tag}[^>]*>(.*?)</{tag}>", page, re.S)
    )
    for box in (r'<nav class="toc".*?</nav>', r'<ol class="steps">.*?</ol>', r'<div class="cls">.*?</details>'):
        for part in re.findall(box, page, re.S):
            text += "".join(re.findall(r"<b>(.*?)</b>", part, re.S))
    text += "".join(re.findall(r"<dd>(.*?)<", page))
    text += "".join(re.findall(r"const CH=.*", data))
    text += "滑有觸發沒觸發充填期等容收縮期射血期等容舒張期模型進度今天的做完了轉軸這是哪裡？"  # js/app.js 寫進畫面的字
    text = re.sub(r"<[^>]+>", "", text)
    return {ord(c) for c in text if ord(c) > 0x2E00} | {ord(c) for c in "，。、；：「」（）！？—"}


def pick(url, codes, folder, features):
    source = folder / url.rsplit("/", 1)[1]
    urllib.request.urlretrieve(url, source)
    options = subset.Options(flavor="woff2", hinting=False, desubroutinize=True)
    if features:
        options.layout_features = features
    font = subset.load_font(str(source), options)
    missing = "".join(chr(c) for c in sorted(codes) if c not in TTFont(source).getBestCmap())
    if missing:
        print("這些字原字型沒有，會用一般黑體顯示：", missing)
    maker = subset.Subsetter(options)
    maker.populate(unicodes=codes)
    maker.subset(font)
    target = source.with_suffix(".woff2")
    subset.save_font(font, str(target), options)
    return base64.b64encode(target.read_bytes()).decode()


def face(data, codes):
    return (
        '@font-face{font-family:"Lubri";font-display:swap;'
        f'src:url(data:font/woff2;base64,{data}) format("woff2");unicode-range:{codes}}}\n'
    )


def main():
    codes = title_characters()
    with tempfile.TemporaryDirectory() as tmp:
        chinese = pick(CHINESE, codes, Path(tmp), None)
        latin = pick(LATIN, set(LATIN_CODES), Path(tmp), ["kern", "lnum", "tnum"])
    css = (
        "/* 標題字型，由 tools/make-font.py 產生。中文用 WDXL Lubrifont TC，只收標題用到的字；"
        "英數用 Barlow Condensed Medium，因為它的 1、4、7 比較好認。兩套都是 SIL OFL 1.1，全文在 licenses/。 */\n"
        + face(chinese, "U+2E00-FFFF")
        + face(latin, "U+0020-2BFF")
    )
    (ROOT / "css/font.css").write_text(css, encoding="utf-8", newline="\n")
    print(f"css/font.css：{len(codes)} 個中文字和標點，{len(css) // 1024} KB")


if __name__ == "__main__":
    main()
