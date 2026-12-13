import json
from html.parser import HTMLParser
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
DEMO = ROOT / "demo"


class Preview(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = {}

    def handle_starttag(self, tag, attrs):
        self.tags.setdefault(tag, []).append(dict(attrs))


class LandingTests(unittest.TestCase):
    def test_demo_matches_pack(self):
        data = (DEMO / "library.js").read_text(encoding="utf8")
        skills = json.loads(data.split(" = ", 1)[1])
        ids = [s["id"] for s in skills]
        self.assertCountEqual(ids, [p.parent.name for p in (ROOT / "skills").glob("*/SKILL.md")])
        self.assertIn("dropycash-landing-page", ids)

    def test_six_scenes_and_checkout(self):
        page = Preview()
        page.feed((DEMO / "landing.html").read_text(encoding="utf8"))
        tags = page.tags
        self.assertEqual(len(tags["section"]), 6)
        self.assertEqual(len(tags["img"]), 6)
        self.assertEqual(len({(DEMO / i["src"]).read_bytes() for i in tags["img"]}), 6)
        self.assertTrue(all(i.get("alt") for i in tags["img"]))
        self.assertEqual(sum(a["href"] == "#checkout" for a in tags["a"]), 2)
        self.assertEqual(len(tags["form"]), 1)
        self.assertNotIn("action", tags["form"][0])
        self.assertEqual(len(tags["input"]), 3)
        self.assertTrue(all("required" in i and "name" not in i for i in tags["input"]))
        self.assertTrue(all(b.get("type") == "button" for b in tags["button"]))
        self.assertTrue(any("form-action 'none'" in m.get("content", "") and
                            "connect-src 'none'" in m.get("content", "") for m in tags["meta"]))
