"""Approved 2026-10-25 branding contract. Requires Pillow; does not modify files."""
from pathlib import Path
from hashlib import sha256
import json
import unittest
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
APP = 'PhotoStrike'
APPROVED = '0d0e586477e768b8461ba6e4544cd08e727f089c748c5244004a06ab79810992'
class ApprovedBranding(unittest.TestCase):
    def test_exact_approved_source_and_readme(self):
        p = ROOT / 'assets/branding' / (APP + '.png')
        self.assertEqual(sha256(p.read_bytes()).hexdigest(), APPROVED)
        with Image.open(p) as image:
            self.assertEqual(image.size, (512,512))
        docs_icon = ROOT/'docs/branding'/(APP+'.webp')
        self.assertEqual(sha256(docs_icon.read_bytes()).hexdigest(), '566df3111e8bede3eda95413e0bc6b39742fcfb3633fce6aa7bc5f0a941096ea')
        with Image.open(docs_icon) as image:
            self.assertEqual(image.format, 'WEBP')
            self.assertEqual(image.size, (512,512))
            image.load()
        self.assertIn('src="docs/branding/' + APP + '.webp"', (ROOT/'README.md').read_text(encoding="utf-8"))
        self.assertEqual(json.loads((p.parent/'provenance.json').read_text(encoding="utf-8"))['sha256'], APPROVED)

if __name__ == "__main__":
    unittest.main()
