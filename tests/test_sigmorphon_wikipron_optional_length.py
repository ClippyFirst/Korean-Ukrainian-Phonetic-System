import tempfile
import unittest
from pathlib import Path

from scripts.audit_sigmorphon_wikipron_optional_length import (
    EXPECTED_WORDS,
    WIKIPRON_COMMIT,
    audit,
)


class WikiPronOptionalLengthAuditTests(unittest.TestCase):
    def _files(self, sig_text: str, wiki_text: str):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        root = Path(temp.name)
        sig = root / "sigmorphon.tsv"
        wiki = root / "wikipron.tsv"
        sig.write_text(sig_text, encoding="utf-8")
        wiki.write_text(wiki_text, encoding="utf-8")
        return sig, wiki

    def test_expected_inventory_is_39_unique_words(self):
        self.assertEqual(len(EXPECTED_WORDS), 39)
        self.assertEqual(len(set(EXPECTED_WORDS)), 39)
        self.assertEqual(len(WIKIPRON_COMMIT), 40)

    def test_audit_requires_exact_wordset_and_source_phone_match(self):
        sig, wiki = self._files(
            "건물\tk ɘː n m u ɭ\n경마\tk ɘː ŋ m a\n고양이\tk o j a ŋ i\n",
            "건물\tk ɘː n m u ɭ\n경마\tk ɘː ŋ m a\n",
        )
        report = audit(sig, wiki, expected_words={"건물", "경마"}, expected_sig_rows=None, expected_length_rows=None)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["matched_wikipron_rows"], 2)
        self.assertEqual(report["words"], ["건물", "경마"])

    def test_audit_rejects_a_phone_mismatch(self):
        sig, wiki = self._files("건물\tk ɘː n m u ɭ\n", "건물\tk ɘ n m u ɭ\n")
        with self.assertRaisesRegex(ValueError, "phone mismatch"):
            audit(sig, wiki, expected_words={"건물"}, expected_sig_rows=None, expected_length_rows=None)

    def test_audit_rejects_missing_wikipron_word(self):
        sig, wiki = self._files("건물\tk ɘː n m u ɭ\n", "경마\tk ɘː ŋ m a\n")
        with self.assertRaisesRegex(ValueError, "missing from pinned WikiPron"):
            audit(sig, wiki, expected_words={"건물"}, expected_sig_rows=None, expected_length_rows=None)

    def test_audit_rejects_unexpected_optional_length_word(self):
        sig, wiki = self._files(
            "건물\tk ɘː n m u ɭ\n경마\tk ɘː ŋ m a\n",
            "건물\tk ɘː n m u ɭ\n",
        )
        with self.assertRaisesRegex(ValueError, "word-set drift"):
            audit(sig, wiki, expected_words={"건물"}, expected_sig_rows=None, expected_length_rows=None)


if __name__ == "__main__":
    unittest.main()
