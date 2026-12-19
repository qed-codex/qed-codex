---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeVariationUnbounded.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module collects sixteen standalone declarations. It contains no proofs. Two declarations give concrete definitions: the logarithmic Vandermonde sum \(\operatorname{vandLog}\) and the well-separated word-pair predicate \(\operatorname{WordPair}\). The remaining fourteen declarations are named **propositions** stated without proof in this module. They record combinatorial block-dimension identities, finite-field matrix group and level-set cardinality formulas, an Euler-product lower and upper bound, degree bounds for prime-order matrices and finite \(p\)-subgroups over number fields, variation bounds and an unboundedness statement for \(\operatorname{vandLog}\) on well-separated word pairs, an algebraic Vandermonde concatenation identity over commutative rings, and a shifted product-of-factorials identity.

## Notation and Background

We write \(\mathbb{N} = \{0, 1, 2, \ldots\}\), \(\mathbb{Z}\), \(\mathbb{Q}\), and \(\mathbb{R}\) for the natural numbers, integers, rationals, and real numbers. On \(\mathbb{N}\), subtraction is truncated at \(0\) (so it agrees with ordinary subtraction whenever the subtrahend does not exceed the minuend) and division is floor division; we note explicitly where the hypotheses ensure exactness or allow truncation. Empty sums evaluate to \(0\), empty products evaluate to \(1\), and \(0! = 1\).

- For \(D \in \mathbb{N}\), \(\operatorname{Fin} D = \{0, 1, \ldots, D - 1\}\) denotes the canonical linearly ordered finite set of cardinality \(D\) (empty when \(D = 0\)). For \(D \ge 1\), its greatest element is \(D - 1\).
- For \(W_1, W_2 \in \mathbb{N}\), the half-open discrete interval is \(\operatorname{Ico}(W_1, W_2) = \{W_3 \in \mathbb{N} : W_1 \le W_3 < W_2\}\), which is empty when \(W_1 \ge W_2\). The initial segment of length \(W_1\) is \(\operatorname{range}(W_1) = \{0, 1, \ldots, W_1 - 1\}\) (empty when \(W_1 = 0\)).
- For a finite set \(X\), \(|X|\) denotes its cardinality.
- All commutative rings are assumed associative and unital. For a ring \(S\) and \(D \in \mathbb{N}\), \(M_D(S)\) denotes the ring of \(D \times D\) matrices over \(S\) indexed by \(\operatorname{Fin} D \times \operatorname{Fin} D\), with identity matrix \(I_D\). We denote by \(\mathrm{GL}_D(S)\) the group of invertible matrices (units of \(M_D(S)\)), with trivial subgroup \(\bot = \{I_D\}\). For a tuple \(\phi_1 \in S^D\) (viewed as a row vector) and a matrix \(\phi_2 \in M_D(S)\), the vector–matrix product \(\phi_1 \phi_2 \in S^D\) has coordinate \(\sum_{\psi \in \operatorname{Fin} D} \phi_1(\psi)\,\phi_2(\psi, \psi')\) at index \(\psi' \in \operatorname{Fin} D\).
- A *number field* is a field extension of \(\mathbb{Q}\) of finite degree (in particular of characteristic zero). For a number field \(S\), \([S : \mathbb{Q}] \in \mathbb{N}\) denotes its degree (vector-space dimension over \(\mathbb{Q}\)).
- For \(\omega \in \mathbb{R}\), \(\log \omega\) denotes the natural logarithm, extended as a total function on \(\mathbb{R}\) with \(\log 0 = 0\) and \(\log(-\omega) = \log \omega\); in the word-pair inequalities below, all arguments to \(\log\) are strictly positive.
- In several statements below, natural numbers are coerced into \(\mathbb{Z}\) or \(\mathbb{R}\) before performing signed subtraction, exponentiation, or division; we indicate the ambient ring or field in each statement.

## Declarations

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.BlockDimensionIdentities -->
**Proposition 1 (Block dimension identities).** Let \(k, m, r_S, r \in \mathbb{N}\) satisfy
\[
2 \le m, \qquad m \text{ is even}, \qquad r_S = \lfloor m / 2 \rfloor - 1, \qquad r = k + 1 + 2 r_S.
\]
(Since \(m \ge 2\) is even, \(m / 2 \ge 1\) is exact, so \(r_S = m/2 - 1\) has no truncation and \(2 r_S = m - 2\).) Define \(\operatorname{blockOf} : \mathbb{N} \to \mathbb{N}\) by
\[
\operatorname{blockOf}(c) =
\begin{cases}
c, & \text{if } c < r_S, \\
r_S, & \text{if } r_S \le c < r_S + k + 1, \\
c - k, & \text{if } c \ge r_S + k + 1.
\end{cases}
\]
(In the third branch, \(c - k \ge r_S + 1 \ge 1\), so subtraction on \(\mathbb{N}\) is exact.) Let \(d_N \in \mathbb{N}\) be the cardinality of the finite set
\[
\bigl\{(h_1, h_2) \in \operatorname{range}(r) \times \operatorname{range}(r) : h_1 < h_2 \text{ and } \operatorname{blockOf}(h_1) \neq \operatorname{blockOf}(h_2)\bigr\}.
\]
Then the following five equalities hold in \(\mathbb{Z}\) (with \(k, m, r_S, r, d_N\) coerced from \(\mathbb{N}\) to \(\mathbb{Z}\)):
1. \(r = k + m - 1\);
2. \(2 d_N = r^2 - (k + 1)^2 - 2 r_S\);
3. \(2(r^2 - d_N) - k(k - 1) = r^2 + 3k + 1 + 2 r_S\);
4. \(2k^2 - k(k - 1) = k(k + 1)\);
5. \((r^2 + 3k + 1 + 2 r_S) - k(k + 1) = m(2k + m - 1)\).

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.CardGeneralLinear -->
**Proposition 2 (Cardinality of the general linear group).** For every finite field \(F_1\) and every \(n_1 \in \mathbb{N}\), the following equality holds in \(\mathbb{R}\) (with all finite cardinalities coerced from \(\mathbb{N}\) to \(\mathbb{R}\)):
\[
|\mathrm{GL}_{n_1}(F_1)|
= |F_1|^{n_1(n_1 - 1)/2} \cdot |F_1|^{n_1(n_1 + 1)/2} \cdot
\prod_{j_1 \in \operatorname{range}(n_1)} \Bigl(1 - \bigl(|F_1|^{-1}\bigr)^{j_1 + 1}\Bigr).
\]
Here the integer divisions \(n_1(n_1 - 1)/2\) and \(n_1(n_1 + 1)/2\) are evaluated in \(\mathbb{N}\); both numerators are always even (and for \(n_1 = 0\), truncated subtraction yields \(0 - 1 = 0\), so both exponents are \(0\), giving \(1 = 1\)). Since \(F_1\) is a field, \(|F_1| \ge 2 > 0\), so \(|F_1|^{-1}\) is the genuine reciprocal in \(\mathbb{R}\).

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.CardUnitriangular -->
**Proposition 3 (Cardinality of upper unitriangular matrices).** For every finite field \(F_2\) and every \(n_2 \in \mathbb{N}\), the cardinality (in \(\mathbb{N}\)) of the set of upper unitriangular matrices over \(F_2\),
\[
\bigl\{U \in M_{n_2}(F_2) : (\forall\,\mu_1, \mu_2 \in \operatorname{Fin} n_2,\; \mu_2 < \mu_1 \implies U_{\mu_1, \mu_2} = 0) \;\wedge\; (\forall\,\mu_1 \in \operatorname{Fin} n_2,\; U_{\mu_1, \mu_1} = 1)\bigr\},
\]
equals \(|F_2|^{n_2(n_2 - 1)/2}\), where the exponent is computed in \(\mathbb{N}\) (for \(n_2 = 0\), both the subtype cardinality and \(|F_2|^0\) equal \(1\); for \(n_2 = 1\), both equal \(1\)).

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.EulerProductBounds -->
**Proposition 4 (Euler product bounds).** For every \(\rho \in \mathbb{R}\) with \(3 \le \rho\) and every \(n_3 \in \mathbb{N}\),
\[
\frac{1}{2}
\le \prod_{j_2 \in \operatorname{range}(n_3)} \Bigl(1 - \bigl(\rho^{-1}\bigr)^{j_2 + 1}\Bigr)
\le 1.
\]
(When \(n_3 = 0\), the empty product equals \(1\), which lies in \([1/2, 1]\).)

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.CardStabilizerVector -->
**Proposition 5 (Cardinality of a vector stabilizer in the general linear group).** For every finite field \(F_3\), every \(n_4 \in \mathbb{N}\), and every nonzero vector \(w_0 \in F_3^{n_4}\), the following equality holds in \(\mathbb{N}\):
\[
\bigl|\{G \in \mathrm{GL}_{n_4}(F_3) : w_0 G = w_0\}\bigr| \cdot \bigl(|F_3|^{n_4} - 1\bigr)
= |\mathrm{GL}_{n_4}(F_3)|,
\]
where \(w_0 G\) denotes the row-vector–matrix product of \(w_0\) with the underlying matrix of \(G\) in \(M_{n_4}(F_3)\). (When \(n_4 = 0\), the hypothesis \(w_0 \neq 0\) is unsatisfiable; when \(n_4 \ge 1\), \(|F_3|^{n_4} \ge 2\), so the subtraction \(|F_3|^{n_4} - 1\) in \(\mathbb{N}\) is exact and positive.)

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.PrimeOrderFinrank -->
**Proposition 6 (Dimension bound for a prime-order matrix over a number field).** For every number field \(K_1\), all \(n_5, p_1 \in \mathbb{N}\), and every matrix \(A_1 \in M_{n_5}(K_1)\), if \(p_1\) is prime, \(A_1^{p_1} = I_{n_5}\), and \(A_1 \neq I_{n_5}\), then the following inequality holds in \(\mathbb{N}\):
\[
p_1 - 1 \le [K_1 : \mathbb{Q}] \cdot n_5.
\]
(Since \(p_1\) is prime, \(p_1 \ge 2\), so \(p_1 - 1 \ge 1\) is exact in \(\mathbb{N}\). When \(n_5 = 0\), \(M_0(K_1)\) is a singleton, so \(A_1 \neq I_0\) is unsatisfiable.)

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.PrimePowerSubgroupTrivial -->
**Proposition 7 (Triviality of small-degree prime-power subgroups).** For every number field \(K_2\), all \(n_6, p_2 \in \mathbb{N}\), and every subgroup \(\Gamma \le \mathrm{GL}_{n_6}(K_2)\), if \(p_2\) is prime, \(\Gamma\) is finite, there exists \(e \in \mathbb{N}\) such that \(|\Gamma| = p_2^e\), and
\[
[K_2 : \mathbb{Q}] \cdot n_6 < p_2 - 1
\]
(in \(\mathbb{N}\)), then \(\Gamma = \bot\) (the trivial subgroup \(\{I_{n_6}\}\)). (Since \(p_2\) is prime, \(p_2 - 1 \ge 1\) is exact in \(\mathbb{N}\); the exponent \(e = 0\) is allowed.)

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.vandLog -->
**Definition 8 (Logarithmic Vandermonde sum).** For any \(N \in \mathbb{N}\) and any tuple \(u : \operatorname{Fin} N \to \mathbb{R}\), define the real number
\[
\operatorname{vandLog}(u)
= \sum_{\alpha_1 \in \operatorname{Fin} N}
  \sum_{\substack{\alpha_2 \in \operatorname{Fin} N \\ \alpha_1 < \alpha_2}}
  \log\bigl(u(\alpha_1) - u(\alpha_2)\bigr).
\]
For \(N = 0\) or \(N = 1\), there are no pairs \(\alpha_1 < \alpha_2\), so \(\operatorname{vandLog}(u) = 0\). For general \(u\) without monotonicity assumptions, \(\log\) denotes the total real logarithm specified above.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.WordPair -->
**Definition 9 (Well-separated word pair predicate).** For \(n_7 \in \mathbb{N}\), \(\Delta \in \mathbb{R}\), and tuples \(x, y : \operatorname{Fin}(n_7 + 2) \to \mathbb{R}\), the predicate \(\operatorname{WordPair}(n_7, \Delta, x, y)\) holds if and only if all of the following conditions are satisfied:
1. \(0 < \Delta\);
2. for all \(\iota_1, \iota_2 \in \operatorname{Fin}(n_7 + 2)\) with \(\iota_1 < \iota_2\), we have \(1 \le x(\iota_1) - x(\iota_2)\);
3. for all \(\iota_1, \iota_2 \in \operatorname{Fin}(n_7 + 2)\) with \(\iota_1 < \iota_2\), we have \(1 \le y(\iota_1) - y(\iota_2)\);
4. for all \(\iota_1 \in \operatorname{Fin}(n_7 + 2)\), we have \(|x(\iota_1) - y(\iota_1)| \le \Delta\);
5. \(x(0) = y(0)\);
6. \(x(n_7 + 1) = y(n_7 + 1)\), where \(n_7 + 1\) denotes the final element of \(\operatorname{Fin}(n_7 + 2)\);
7. for all \(\tau_1, \tau_2 \in \operatorname{Fin}(n_7 + 2)\) whose underlying natural-number values satisfy \(1 \le \tau_1\), \(\tau_2 = \tau_1 + 1\), and \(\tau_2 \le n_7\), both \(3\Delta \le x(\tau_1) - x(\tau_2)\) and \(3\Delta \le y(\tau_1) - y(\tau_2)\) hold.

When \(n_7 \le 1\), no pair \((\tau_1, \tau_2)\) satisfies \(1 \le \tau_1\) and \(\tau_1 + 1 \le n_7\), so condition 7 holds vacuously. For \(n_7 \ge 2\), condition 7 requires consecutive interior gaps (between indices \(1, 2, \ldots, n_7\)) to be at least \(3\Delta\) in both tuples, while the two boundary gaps \((0, 1)\) and \((n_7, n_7 + 1)\) are only constrained by conditions 2 and 3 to be at least \(1\). Conditions 2 and 3 ensure that every difference appearing inside \(\log\) in \(\operatorname{vandLog}(x)\) and \(\operatorname{vandLog}(y)\) is at least \(1 > 0\).

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.LogVandermondeVariation -->
**Proposition 10 (Variation bound for the logarithmic Vandermonde sum).** For all \(n_8 \in \mathbb{N}\), \(\Delta_1 \in \mathbb{R}\), and \(x_1, y_1 : \operatorname{Fin}(n_8 + 2) \to \mathbb{R}\), if \(\operatorname{WordPair}(n_8, \Delta_1, x_1, y_1)\) holds, then (coercing \(n_8\) to \(\mathbb{R}\))
\[
\bigl|\operatorname{vandLog}(x_1) - \operatorname{vandLog}(y_1)\bigr|
\le 6(n_8 + 2)\bigl(1 + \log(n_8 + 2)\bigr) + 2\log(1 + \Delta_1).
\]
(Note that \(n_8 + 2 \ge 2 > 0\) and, by condition 1 of \(\operatorname{WordPair}\), \(1 + \Delta_1 > 1 > 0\).)

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.LogVandermondeVariationOfLogLe -->
**Proposition 11 (Variation bound under a logarithmic growth assumption).** For all \(n_9 \in \mathbb{N}\), \(\Delta_2 \in \mathbb{R}\), and \(x_2, y_2 : \operatorname{Fin}(n_9 + 2) \to \mathbb{R}\), if \(\operatorname{WordPair}(n_9, \Delta_2, x_2, y_2)\) holds and \(\log(1 + \Delta_2) \le n_9 + 2\), then (coercing \(n_9\) to \(\mathbb{R}\))
\[
\bigl|\operatorname{vandLog}(x_2) - \operatorname{vandLog}(y_2)\bigr|
\le 8(n_9 + 2)\bigl(1 + \log(n_9 + 2)\bigr).
\]

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.LogVandermondeVariationUnbounded -->
**Proposition 12 (Unboundedness of logarithmic Vandermonde variation).** For every \(B \in \mathbb{R}\), there exist \(\Delta_3 \in \mathbb{R}\) and \(x_3, y_3 : \operatorname{Fin} 4 \to \mathbb{R}\) such that
\[
1 \le \Delta_3, \qquad \operatorname{WordPair}(2, \Delta_3, x_3, y_3), \qquad B \le \bigl|\operatorname{vandLog}(x_3) - \operatorname{vandLog}(y_3)\bigr|.
\]
Here the tuple length is fixed at \(4\) (corresponding to \(n_7 = 2\) in Definition 9), and the lower bound \(1 \le \Delta_3\) strengthens the positivity \(0 < \Delta_3\) built into \(\operatorname{WordPair}\).

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.CardBilinearLevel -->
**Proposition 13 (Cardinality of a nonzero bilinear level set).** For every finite field \(F_4\), every \(d_1 \in \mathbb{N}\) with \(1 \le d_1\), and every nonzero \(\beta_1 \in F_4\), the following equality holds in \(\mathbb{N}\):
\[
\left|\left\{(z_1, z_2) \in F_4^{d_1} \times F_4^{d_1} : \sum_{\ell_1 \in \operatorname{Fin} d_1} z_1(\ell_1)\, z_2(\ell_1) = \beta_1\right\}\right|
= |F_4|^{d_1 - 1}\bigl(|F_4|^{d_1} - 1\bigr).
\]
(Since \(d_1 \ge 1\) and \(|F_4| \ge 2\), both subtractions \(d_1 - 1\) and \(|F_4|^{d_1} - 1\) in \(\mathbb{N}\) are exact, with \(|F_4|^{d_1} - 1 \ge 1\).)

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.CardHermitianLevel -->
**Proposition 14 (Cardinality of a nonzero Hermitian level set).** For every finite field \(L\), all \(q, d_2 \in \mathbb{N}\), and every \(\beta_2 \in L\), if
\[
|L| = q^2, \qquad 1 \le d_2, \qquad \beta_2 \neq 0, \qquad \beta_2^q = \beta_2,
\]
then the following equality holds in \(\mathbb{Z}\) (with the cardinality on the left and \(q\) on the right coerced from \(\mathbb{N}\) to \(\mathbb{Z}\)):
\[
\left|\left\{z_3 \in L^{d_2} : \sum_{\ell_2 \in \operatorname{Fin} d_2} z_3(\ell_2)^{q + 1} = \beta_2\right\}\right|
= q^{d_2 - 1}\bigl(q^{d_2} - (-1)^{d_2}\bigr).
\]
(Since \(d_2 \ge 1\), the exponent \(d_2 - 1\) in \(\mathbb{N}\) is exact; since \(L\) is a finite field with \(|L| = q^2\), we necessarily have \(q \ge 2\), so the right-hand side is strictly positive.)

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.VandermondeAppendNeg -->
**Proposition 15 (Vandermonde product for an appended negated tuple).** For every commutative ring \(R\), all \(a, s \in \mathbb{N}\), and all tuples \(v : \operatorname{Fin} a \to R\) and \(b : \operatorname{Fin} s \to R\), let \(\widetilde{w} : \operatorname{Fin}(a + s) \to R\) be the concatenation of \(v\) with the entrywise negation of \(b\), given for \(\kappa \in \operatorname{Fin}(a + s)\) by
\[
\widetilde{w}(\kappa) =
\begin{cases}
v(\kappa), & \text{if } \kappa < a, \\
-b(\kappa - a), & \text{if } a \le \kappa < a + s.
\end{cases}
\]
Then the following equality holds in \(R\):
\[
\prod_{\xi_1 \in \operatorname{Fin}(a + s)}
\prod_{\substack{\xi_2 \in \operatorname{Fin}(a + s) \\ \xi_1 < \xi_2}}
\bigl(\widetilde{w}(\xi_1) - \widetilde{w}(\xi_2)\bigr)
=
\left(
  \prod_{\eta_1 \in \operatorname{Fin} a}
  \prod_{\substack{\eta_2 \in \operatorname{Fin} a \\ \eta_1 < \eta_2}}
  \bigl(v(\eta_1) - v(\eta_2)\bigr)
\right)
\left(
  \prod_{\zeta_1 \in \operatorname{Fin} s}
  \prod_{\substack{\zeta_2 \in \operatorname{Fin} s \\ \zeta_1 < \zeta_2}}
  \bigl(b(\zeta_2) - b(\zeta_1)\bigr)
\right)
\left(
  \prod_{\eta_1 \in \operatorname{Fin} a}
  \prod_{\zeta_1 \in \operatorname{Fin} s}
  \bigl(v(\eta_1) + b(\zeta_1)\bigr)
\right).
\]
(Note the reversed difference order \(b(\zeta_2) - b(\zeta_1)\) in the second factor, matching \((-b(\zeta_1)) - (-b(\zeta_2))\). When \(a = 0\) or \(s = 0\), the empty products equal \(1\).)

*Status:* Stated as an unproved proposition in this module; no proof is given here.

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.ProdFactorialShift -->
**Proposition 16 (Shifted product of factorials).** For all \(k_0, r_0 \in \mathbb{N}\) with \(k_0 \le r_0\), the following equality holds in \(\mathbb{N}\):
\[
\left(\prod_{t_1 \in \operatorname{Ico}(k_0 + 1,\, r_0 + 1)} (t_1 - 1)!\right)
\left(\prod_{t_2 \in \operatorname{range}(k_0)} t_2!\right)
= \prod_{t_3 \in \operatorname{range}(r_0)} t_3!.
\]
(For every \(t_1 \in \operatorname{Ico}(k_0 + 1, r_0 + 1)\), we have \(t_1 \ge k_0 + 1 \ge 1\), so the subtraction \(t_1 - 1\) in \(\mathbb{N}\) is exact. When \(k_0 = r_0\), the first product is empty and equals \(1\).)

*Status:* Stated as an unproved proposition in this module; no proof is given here.
