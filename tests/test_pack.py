import csv
import json
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "skills/unit-economics/scripts"))
from install import install
from score import read, score

CSV = ROOT / "examples/cohorts.csv"


class Pack(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.project = Path(tmp.name)

    def test_entries(self):
        files = list((ROOT / "skills").glob("*/SKILL.md"))
        self.assertEqual(len(files), 20)
        descriptions = set()
        for file in files:
            text = file.read_text(encoding="utf8")
            self.assertTrue(text.startswith(f"---\nname: {file.parent.name}\ndescription: "))
            descriptions.add(text.splitlines()[2])
            self.assertIn("## Deliverable", text)
        self.assertEqual(len(descriptions), len(files))

    def test_links(self):
        for file in ROOT.rglob("*.md"):
            if any(part.startswith(".") for part in file.relative_to(ROOT).parts):
                continue
            for link in re.findall(r"\]\(([^)]+)\)", file.read_text(encoding="utf8")):
                if not link.startswith(("https:", "#")):
                    self.assertTrue((file.parent / link.split("#")[0]).exists(), link)

    def test_install_both_and_repeat(self):
        self.assertGreater(install(self.project, dry_run=True), 0)
        self.assertFalse(list(self.project.iterdir()))
        install(self.project)
        self.assertEqual(install(self.project), 0)
        for host in [".agents", ".claude"]:
            folder = self.project / host / "skills"
            self.assertEqual(len(list(folder.glob("*/SKILL.md"))), 20)
            data = subprocess.check_output([sys.executable, str(folder / "unit-economics/scripts/score.py"),
                                            str(CSV), "--json"], cwd=self.project)
            self.assertEqual(json.loads(data), read(CSV))

    def test_conflict_preflight(self):
        install(self.project, "codex", ["unit-economics"])
        path = self.project / ".agents/skills/unit-economics/SKILL.md"
        path.write_text("edited", encoding="utf8")
        with self.assertRaises(ValueError):
            install(self.project)
        self.assertEqual(path.read_text(), "edited")
        self.assertFalse((self.project / ".claude").exists())

    def test_unknown(self):
        with self.assertRaises(ValueError):
            install(self.project, names=["../other"])


class Economics(unittest.TestCase):
    def setUp(self):
        with CSV.open() as file:
            self.row = next(csv.DictReader(file))

    def test_examples(self):
        rows = read(CSV)
        self.assertEqual([r["contribution"] for r in rows], ["-2900.00", "1625.00", "-4830.00"])
        self.assertEqual([r["break_even_cpa"] for r in rows], ["21.00", "78.75", "6.70"])

    def test_invalid(self):
        for field, value in [("ads", "NaN"), ("ads", "-1"), ("price", "inf"),
                             ("returned", "56"), ("recovered", "41"), ("placed", "0"),
                             ("shipped", "90.2"), ("currency", "EU"), ("fees", "")]:
            with self.subTest(field=field), self.assertRaises(ValueError):
                score({**self.row, field:value})

    def test_zero_spend(self):
        r = score(dict(self.row, ads="0"))
        self.assertIsNone(r["placed_roas"])
        self.assertEqual(r["contribution"], "2100.00")

    def test_recovery(self):
        lost = score(dict(self.row, recovered="0"))
        self.assertEqual(lost["contribution"], "-5700.00")
        self.assertEqual(lost["break_even_cpa"], "-7.00")

    def test_all_cancelled(self):
        r = score(dict(self.row, shipped="0", delivered="0", returned="0", recovered="0"))
        self.assertEqual(r["contribution"], "-5200.00")
