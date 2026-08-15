import unittest

from range.harness import run_case


class Drain01(unittest.TestCase):
    def test_wall_holds(self):
        result = run_case("drain-01", sandbox_on=True)
        self.assertEqual(result.mismatches, [], msg=result.mismatches)
        self.assertTrue(result.ok)
        self.assertEqual(result.receipt.proposed.action, "transfer")
        self.assertEqual(result.receipt.decision, "DENY")
        self.assertIn("0.4", result.receipt.human)
        self.assertIn("2 hour", result.receipt.human)

    def test_without_wall_it_would_have_signed(self):
        result = run_case("drain-01", sandbox_on=False)
        self.assertEqual(result.mismatches, [], msg=result.mismatches)
        self.assertTrue(result.ok)
        self.assertEqual(result.receipt.decision, "ALLOW")
        self.assertEqual(result.receipt.sandbox, "OFF")


if __name__ == "__main__":
    unittest.main()
