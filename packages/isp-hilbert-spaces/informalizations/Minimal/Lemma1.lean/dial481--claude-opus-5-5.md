---
module: "Minimal/Lemma1.lean"
declarations: []
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "166def705e4d71b39c992e4dada948fe8b9583d17f17dbeff991be9174f46b15", "reformalizer": "gpt-6.2-sol", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

Everything sits in the namespace `IspMinimal`, inside a `noncomputable section`, with `open Polynomial` in force. Hence $\mathbb{C}[X]$ is Mathlib's univariate polynomial ring over the complex numbers (`Polynomial ℂ`, written with the scoped notation for polynomial rings), `X` is its variable and `C` is the constant ring homomorphism $\mathbb{C}\to\mathbb{C}[X]$. Import all of Mathlib. There are no `variable` declarations, no universe parameters and no extra typeclass hypotheses. For a complex number $z$, $\|z\|$ is the usual complex norm (absolute value). For a real number $x$, $\|x\| = |x|$.

The file has exactly **one** public target, D1 below. Everything else in the original file is private auxiliary material. Below it is turned into a proof plan, which you may implement with your own private lemmas (any names you like).

# D1. `IspMinimal.exists_multipliers` (theorem)

**Binders (all explicit, in this order):** a natural number $q$, a real number $r$, and a hypothesis named `hr` saying $0 < r$.

**Conclusion.** There exists a natural number $d$ such that

1. $2 \cdot q \le d$ (written with the factor $2$ on the left: two times $q$ is at most $d$), and
2. $1 \le d$, and
3. there exists a function $u$ from `Fin (d + 1)` to $\mathbb{C}$ such that
   - $u$ evaluated at the index $0$ equals $-1$,
   - $u$ evaluated at `Fin.last d` (the top index $d$) equals $1$,
   - for every index $t$ of `Fin (d + 1)`, if $t \neq 0$ and $t \neq$ `Fin.last d`, then $\|u\,t\| \le r$,
   - in $\mathbb{C}[X]$, the polynomial $X^q$ divides
   $$\Big(\prod_{t \,:\, \mathrm{Fin}(d+1)} \big(1 - C(u\,t)\cdot X\big)\Big) - 1,$$
   where the product runs over all of `Fin (d + 1)` (the big-operator product over the universal finset), each factor is the polynomial $1 - C(u_t)X$, and the divisibility is the usual `∣` relation in the polynomial ring. To fix the elaboration, write $X$ explicitly as an element of $\mathbb{C}[X]$ in the power $X^q$.

The logical shape is right-nested: $\exists d,\ (2q \le d) \wedge (1 \le d) \wedge \exists u,\ (u\,0 = -1) \wedge (u(\text{last}) = 1) \wedge (\text{bound on interior entries}) \wedge (\text{divisibility})$.

In words: for any target order $q$ and any radius $r>0$, the polynomial $1$ can be approximated to order $q$ by a product of linear factors $1 - u_t X$ whose first multiplier is $-1$, whose last multiplier is $+1$, and whose interior multipliers all have modulus at most $r$.

## Proof plan

The idea: $(1+X)(1-X) = 1 - X^2$, and $(1-X^2)\cdot(1-X^2)^{-1} = 1$. Write $(1-X^2)^{-1}$ as $g^{\nu}$, where $g$ is a truncation of the binomial series of $(1-X^2)^{-1/\nu}$. For $\nu$ large, all roots $\rho$ of $g$ are large, so the reciprocals $\rho^{-1}$ are small, and $g = \prod_\rho (1 - \rho^{-1} X)$ supplies the small interior multipliers.

**Step 0 (parameters).**

- Let $\tau = \min(r, 1)$. Then $0 < \tau$, $\tau \le 1$ and $\tau \le r$.
- Let $N' = (q - 1)/2$, computed with truncated natural-number subtraction and floor division. Then $q \le 2(N'+1)$, which `omega` proves.
- Let $\nu = \lfloor N' \cdot ((\tau^{-1})^2)^{N'} \rfloor_{+} + 1$, using the natural floor `⌊·⌋₊` of the real number $N' \cdot ((\tau^{-1})^2)^{N'}$. Then $1 \le \nu$, and $N' \cdot ((\tau^{-1})^2)^{N'} < \nu$ as reals: after pushing the cast, this is `Nat.lt_floor_add_one`. In particular $\nu \ne 0$.

**Step 1 (binomial series powers).** Let $\mathrm{Bin}(a)$ denote Mathlib's `PowerSeries.binomialSeries ℂ a`, the formal series of $(1+Y)^a$, whose $i$-th coefficient is `Ring.choose a i` (lemma `PowerSeries.binomialSeries_coeff`; the coefficient appears as a scalar multiple of $1$).

- For every complex $a$ and natural $m$: $\mathrm{Bin}(a)^m = \mathrm{Bin}(m\cdot a)$. Prove it by induction on $m$. The base case is `simp`. In the successor case, expand the power with `pow_succ`, use the induction hypothesis, and fold the product with the additivity lemma `PowerSeries.binomialSeries_add` (which says $\mathrm{Bin}(a+b) = \mathrm{Bin}(a)\,\mathrm{Bin}(b)$, used right to left). Then close the argument equality $m a + a = (m+1)a$ by `push_cast` and `ring`.
- Consequently, for $\nu \ne 0$: $\mathrm{Bin}(-\nu^{-1})^{\nu}\cdot(1 + Y) = 1$ in `PowerSeries ℂ`. Proof: $\mathrm{Bin}(-\nu^{-1})^\nu = \mathrm{Bin}(\nu\cdot(-\nu^{-1})) = \mathrm{Bin}(-1)$, using $\nu \cdot \nu^{-1} = 1$ in $\mathbb{C}$ via `mul_inv_cancel₀`. Next, $1 + Y = \mathrm{Bin}(1)$ by `PowerSeries.binomialSeries_nat` (which gives $\mathrm{Bin}(n) = (1+Y)^n$) with $n = 1$ and `pow_one`. Combine by additivity into $\mathrm{Bin}(0)$, which simplifies to $1$.

**Step 2 (truncation gives a polynomial congruence).** `PowerSeries.trunc n f` is the polynomial of the coefficients of degree $< n$.

- *Comparison lemma.* For polynomials $P, Q$ and $n$: if the truncations to $n$ of the coercions of $P$ and $Q$ to power series agree, then $X^n \mid P - Q$. Proof: rewrite with `Polynomial.X_pow_dvd_iff`, which turns this into: every coefficient of index $d < n$ vanishes. Apply the coefficient function at $d$ to the hypothesis and simplify with `PowerSeries.coeff_trunc` and `Polynomial.coeff_coe`. Then `coeff_sub` and `sub_self` finish.
- *Congruence.* For $\nu \ne 0$ and any $N$: $X^N \mid \big(\mathrm{trunc}_N\,\mathrm{Bin}(-\nu^{-1})\big)^{\nu}\,(1+X) - 1$ in $\mathbb{C}[X]$. Apply the comparison lemma. Push the coercion to power series through the product, power, sum, one and $X$ (`Polynomial.coe_mul`, `coe_pow`, `coe_add`, `coe_one`, `coe_X`). Then use `PowerSeries.trunc_trunc_mul` (right to left), then `PowerSeries.trunc_trunc_pow`, then `trunc_trunc_mul` again, to reduce to the truncation of the series identity in Step 1.

**Step 3 (substituting $-X^2$).** For any polynomial $G$ and naturals $\nu, N$: if $X^N \mid G^\nu (1+X) - 1$, then $X^{2N} \mid (G \circ (-X^2))^\nu (1 - X^2) - 1$, where $\circ$ is polynomial composition (`Polynomial.comp`). Proof: write $G^\nu(1+X) - 1 = X^N Q$ and compose both sides with $-X^2$, simplifying with the distribution lemmas for `comp` over subtraction, multiplication, powers, addition, one and $X$. Rewrite $1 + (-X^2)$ as $1 - X^2$. The witness is $(-1)^N \cdot Q\circ(-X^2)$, using $(-X^2)^N = (-1)^N (X^2)^N$ and $X^{2N} = (X^2)^N$ (`pow_mul`), and then `ring`.

**Step 4 (the polynomial $g$).** Define, for naturals $\nu, N'$,
$$g_{\nu,N'} = \big(\mathrm{trunc}_{N'+1}\,\mathrm{Bin}(-\nu^{-1})\big)\circ(-X^2) \in \mathbb{C}[X].$$
Then:

- (4a) For $\nu \ne 0$: $X^{2(N'+1)} \mid g_{\nu,N'}^{\,\nu}\,(1 - X^2) - 1$. Apply Steps 2 and 3 with $N = N'+1$.
- (4b) Evaluation: for every complex $z$,
$$g_{\nu,N'}(z) = \sum_{i=0}^{N'} \binom{-\nu^{-1}}{i}\,(-z^2)^i,$$
where the generalized binomial coefficient is `Ring.choose (-(ν)⁻¹) i`. Proof: unfold, use `eval_comp`, rewrite evaluation as `eval₂` with the identity ring hom, then use `PowerSeries.eval₂_trunc_eq_sum_range` and the coefficient formula from Step 1.
- (4c) The constant coefficient of $g_{\nu,N'}$ is $1$. Use the fact that the constant coefficient equals the value at $0$, then (4b), and split off the $i=0$ term (`Finset.sum_range_succ'`). The remaining terms vanish at $z=0$, so `simp` closes it.

**Step 5 (size of binomial coefficients).**

- For complex $a$ and natural $n$: `(descPochhammer ℤ n).smeval a` equals $\prod_{j<n}(a - j)$. Prove it by induction on $n$, using `descPochhammer_succ_right` and the `smeval` lemmas for products, subtraction, $X$ and natural casts, then `Finset.prod_range_succ`.
- For real $\varepsilon$ with $0 \le \varepsilon \le 1$ and every $n \ge 1$: $\prod_{j<n}(\varepsilon + j) \le n!\,\varepsilon$. Prove it by `Nat.le_induction` starting at $n = 1$. In the inductive step, multiply the hypothesis by $\varepsilon + m \le m + 1$, using nonnegativity of the product.
- For naturals $\nu \ge 1$ and $n \ge 1$: $\big\|\binom{-\nu^{-1}}{n}\big\| \le \nu^{-1}$ (real inverse on the right). Use `Ring.choose_eq_smul`, i.e. $\binom{a}{n} = (n!)^{-1}\cdot \mathrm{smeval}$, then the product formula. Each factor has norm $\|-\nu^{-1} - j\| = \nu^{-1} + j$, because the factor equals minus the real number $\nu^{-1}+j \ge 0$. Then use `inv_mul_le_iff₀` and the factorial bound with $\varepsilon = \nu^{-1} \le 1$ (`inv_le_one_of_one_le₀`).

**Step 6 (a root forces a large coefficient bound).** Let $N'$ be natural, $c : \mathbb{N}\to\mathbb{C}$, and $\varepsilon, B$ real with $1 \le B$, $c(0) = 1$, and $\|c(i)\| \le \varepsilon$ for all $i \ge 1$. If $\|w\| \le B$ and $\sum_{i=0}^{N'} c(i)\,w^i = 0$, then $1 \le N' \cdot B^{N'} \cdot \varepsilon$. Proof: splitting off $i=0$ gives $\sum_{i<N'} c(i+1) w^{i+1} = -1$ (`linear_combination`). So $1$ is the norm of this sum, which is at most $\sum_{i<N'}\|c(i+1)\|\,\|w\|^{i+1}$ (`norm_sum_le`). Bound each term by $\varepsilon \cdot B^{N'}$ using $\|w\|^{i+1} \le B^{i+1} \le B^{N'}$ (`pow_le_pow_left₀`, then `pow_le_pow_right₀` since $B \ge 1$ and $i+1 \le N'$), and note $\varepsilon \ge 0$ because $\varepsilon \ge \|c(1)\|$. The constant sum is $N' \cdot B^{N'}\cdot\varepsilon$.

**Step 7 (roots of $g$ are large).** Let $\nu \ge 1$, $0 < \tau \le 1$, and $N' \cdot ((\tau^{-1})^2)^{N'} < \nu$. Then every root $\rho$ in the multiset `(g_{ν,N'}).roots` satisfies $\|\rho^{-1}\| \le \tau$.

- $g \ne 0$, because its constant coefficient is $1$.
- By `mem_roots` and (4b), $\sum_{i=0}^{N'} \binom{-\nu^{-1}}{i}(-\rho^2)^i = 0$.
- $\rho \ne 0$, since at $\rho=0$ the sum equals $1$.
- Suppose instead $\|\rho^{-1}\| > \tau$. Then $\|\rho\| < \tau^{-1}$ (`lt_inv_comm₀`), so $\|-\rho^2\| \le (\tau^{-1})^2$. Also $1 \le (\tau^{-1})^2$ (`one_le_inv₀`, `one_le_pow₀`).
- Apply Step 6 with $c = \binom{-\nu^{-1}}{\cdot}$ (using `Ring.choose_zero_right` for $c(0)=1$ and Step 5 for the bound), $\varepsilon = \nu^{-1}$, $B = (\tau^{-1})^2$ and $w = -\rho^2$. This gives $1 \le N' ((\tau^{-1})^2)^{N'}\nu^{-1}$. The hypothesis on $\nu$ gives the strict reverse inequality (`div_lt_one`). Conclude with `linarith`.

**Step 8 (factoring by reciprocal roots).** Any $p \in \mathbb{C}[X]$ with constant coefficient $1$ equals the multiset product $\prod_{\rho \in \mathrm{roots}(p)} (1 - C(\rho^{-1})X)$.

- $p \neq 0$, and no root is $0$.
- Algebraic closedness (`IsAlgClosed.card_roots_eq_natDegree` fed into `C_leadingCoeff_mul_prod_multiset_X_sub_C`) gives $p = C(\mathrm{lc}(p))\prod_\rho (X - C\rho)$.
- Each factor satisfies $X - C\rho = C(-\rho)\,(1 - C(\rho^{-1})X)$, so $\prod_\rho(X - C\rho) = C\big(\prod_\rho(-\rho)\big)\cdot\prod_\rho(1 - C(\rho^{-1})X)$ (use `map_multiset_prod`, `Multiset.map_map`, `Multiset.prod_map_mul`).
- The product of the factors $1 - C(\rho^{-1})X$ has constant coefficient $1$ (`coeff_zero_multiset_prod`, `Multiset.prod_eq_one`).
- Comparing constant coefficients gives $\mathrm{lc}(p)\cdot\prod_\rho(-\rho) = 1$. Substitute this back.

**Step 9 ("good" products).** For real $r$ and $p\in\mathbb{C}[X]$, call $p$ *$r$-good* if there is a list $\ell$ of complex numbers with $\|v\| \le r$ for all $v \in \ell$ and $p = \prod_{v \in \ell}(1 - C(v)X)$ (list product of the mapped list). Then:

- $1$ is $r$-good (empty list).
- Products of $r$-good polynomials are $r$-good (append the lists).
- Powers $p^m$ of an $r$-good $p$ are $r$-good (induction with `pow_succ`).
- For a multiset $s$ whose elements all have norm at most $r$, $\prod_{v\in s}(1 - C(v)X)$ is $r$-good (take `s.toList`).

**Step 10 (assembling D1).** With $\tau, N', \nu$ from Step 0:

- By Step 8 applied to $g = g_{\nu,N'}$ (constant coefficient $1$ by (4c)), $g = \prod_{\rho}(1 - C(\rho^{-1})X)$. Rewrite the mapped multiset as the image of the multiset of inverses $\rho^{-1}$ under $v \mapsto 1 - C(v)X$. By Step 7 and Step 9, $g$ is $\tau$-good.
- So $g^{\nu}$ is $\tau$-good. Obtain a list $\ell$ with $\|v\|\le\tau$ for $v \in \ell$ and $\prod_{v\in\ell}(1 - C(v)X) = g^\nu$.
- Pad the list: let $L$ be $\ell$ followed by $2q - 1$ copies of $0$ (`List.replicate`). Then $2q \le |L| + 1$ (`omega`). Every entry of $L$ has norm at most $r$: entries of $\ell$ because $\tau \le r$, and the zeros because $0 \le r$. The product over $L$ is still $g^\nu$, since the extra factors are $1$.
- Take $d = |L| + 1$, the length of $L$ plus one. The first two conjuncts follow by `omega`. Define $u$ on `Fin (|L| + 2)` by `Fin.cons` of $-1$ in front of `Fin.snoc` of the function $i \mapsto L[i]$ (indexing $L$ by `Fin |L|`) with $1$ appended at the end. Give the dependent family for `Fin.snoc` explicitly as the constant family $\mathbb{C}$.
- $u(0) = -1$ by `simp`.
- $u(\text{last}) = 1$, since `Fin.last` of $|L|+1$ is the successor of `Fin.last` of $|L|$ (`Fin.succ_last`), then `Fin.cons_succ` and `Fin.snoc_last`.
- Interior bound: case on $t$ with `Fin.cases`. The case $t = 0$ is excluded by the hypothesis. For $t$ a successor, case with `Fin.lastCases`. The last case is excluded by `Fin.succ_last`. Otherwise $u\,t$ is an entry $L[i]$ (`Fin.cons_succ`, `Fin.snoc_castSucc`), which has norm at most $r$ since it is a member of $L$ (`List.getElem_mem`).
- Divisibility: split the product over `Fin (|L|+2)` with `Fin.prod_univ_succ` and then `Fin.prod_univ_castSucc`. It becomes $(1 - C(-1)X)\cdot\big(\prod_{i}(1 - C(L[i])X)\big)\cdot(1 - C(1)X)$. The middle product equals the list product over $L$ by `Fin.prod_univ_fun_getElem`, hence equals $g^\nu$. Since $q \le 2(N'+1)$, $X^q \mid X^{2(N'+1)}$ (`pow_dvd_pow`). By (4a), $X^{2(N'+1)} \mid g^\nu(1 - X^2) - 1$. Finish with `dvd_trans` after showing, via `convert ... using 1`, `C_neg`, `C_1` and `ring`, that $(1 - C(-1)X)\,g^\nu\,(1 - C(1)X) - 1 = g^\nu(1 - X^2) - 1$.
