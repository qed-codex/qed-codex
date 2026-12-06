import unittest

from prose_density import (
    LOW_PROSE_DENSITY_THRESHOLD,
    compute_prose_density,
    excluded_target_names,
    prose_density_counts,
)


class ProseDensityTests(unittest.TestCase):
    def test_pure_prose_and_latex_math_are_not_penalized(self):
        body = (
            "# Analytic continuation\n\n"
            "For every complex number $s \\in \\mathbb{C}$ with $\\operatorname{Re}(s) > 1$, "
            "the Riemann zeta function is given by the convergent Dirichlet series\n\n"
            "$$\n\\zeta(s) = \\sum_{n=1}^{\\infty} n^{-s}.\n$$\n\n"
            "We apply the functional equation to obtain an exact identity on a commutative ring.\n"
        )
        prose, lean = prose_density_counts(body)
        self.assertGreater(prose, 25)
        self.assertEqual(lean, 0)
        self.assertEqual(compute_prose_density(body), 100)

    def test_required_target_declarations_are_excluded(self):
        decls = ["GlobalTheory.QNorm.sqSub", "GlobalTheory.QNorm.mem_sqSub"]
        excluded = excluded_target_names(decls)
        self.assertIn("GlobalTheory.QNorm.sqSub", excluded)
        self.assertIn("QNorm.sqSub", excluded)
        self.assertIn("sqSub", excluded)
        self.assertIn("mem_sqSub", excluded)

        body = (
            "## `GlobalTheory.QNorm.sqSub`\n\n"
            "The theorem `sqSub` and `GlobalTheory.QNorm.mem_sqSub` describe square subgroups.\n"
        )
        prose, lean = prose_density_counts(body, decls)
        self.assertEqual(lean, 0)
        self.assertEqual(compute_prose_density(body, decls), 100)

    def test_lean_identifiers_and_tactics_lower_prose_density(self):
        body = (
            "Proof uses `simp`, `rw`, `exact`, `apply`, `intro`, `rcases`, `obtain`, "
            "`ext`, `refine`, `aesop`, `omega`, `linarith`, `norm_num`, `ring`, "
            "`field_simp`, `funext`, `congr` and bare Foo.bar_baz, "
            "galoisLocalGlobalStrong_recParameter, and linarith.\n"
            "```lean\n"
            "by simp [Foo.bar_baz]; ring\n"
            "```\n"
        )
        prose, lean = prose_density_counts(body)
        self.assertGreater(lean, 20)
        self.assertLess(compute_prose_density(body), LOW_PROSE_DENSITY_THRESHOLD)

    def test_frontmatter_and_markdown_link_urls_are_stripped(self):
        raw = (
            "---\n"
            "module: \"src/Foo/Bar_Baz.lean\"\n"
            "declarations: [\"Foo.bar_baz\"]\n"
            "---\n\n"
            "# Main theorem\n\n"
            "See [the pinned source](https://github.com/example/repo/blob/deadbeef/src/Foo/Bar_Baz.lean#L1-L10) "
            "for the full proof, e.g. the main bound.\n"
        )
        prose, lean = prose_density_counts(raw, ["Foo.bar_baz"])
        self.assertEqual(lean, 0)
        self.assertEqual(compute_prose_density(raw, ["Foo.bar_baz"]), 100)

    def test_empty_body_returns_100(self):
        self.assertEqual(compute_prose_density(""), 100)
        self.assertEqual(compute_prose_density("   \n  "), 100)


if __name__ == "__main__":
    unittest.main()
