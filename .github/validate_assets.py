from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class AssetChecker(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name not in ("src", "href") or not value:
                continue
            url = urlsplit(value)
            if url.scheme or url.netloc or not url.path:
                continue
            path = Path(unquote(url.path).lstrip("/"))
            if not path.is_file():
                raise ValueError(f"Missing local resource in {tag}: {value}")


checker = AssetChecker()
checker.feed(Path("index.html").read_text(encoding="utf-8"))
checker.close()
