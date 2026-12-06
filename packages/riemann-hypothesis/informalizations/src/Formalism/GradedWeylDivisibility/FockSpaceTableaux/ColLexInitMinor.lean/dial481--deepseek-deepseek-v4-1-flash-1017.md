---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/ColLexInitMinor.lean"
declarations: ["Formalism.GradedWeylDivisibility.lcminor_initMinor_eq", "Formalism.GradedWeylDivisibility.colLexInitMinor_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1d68dbfc517a66ab8211c109cdbbdd2608019738528f7c321c0c07ead89a6a5b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`, inside a noncomputable section. It opens the polynomial environment and the scoped monomial-order notation. There are no additional ambient variables or global hypotheses.

The two declarations are theorems. In D1 the ring $R$ is explicitly required to be a type in `Type` (the lowest universe, Type 0), not an arbitrary universe. The proposition `Formalism.GradedWeylDivisibility.ColLexInitMinor`, which appears as the conclusion of D2, also quantifies over rings in `Type`.

All finite sums below are finite sums over finite types.

D1. `Formalism.GradedWeylDivisibility.lcminor_initMinor_eq`

Let $R$ be a commutative ring, with $R$ a type in Type 0. Let $r,n,s$ be natural numbers, let $I : \mathrm{Fin}(s) \to \mathrm{Fin}(r)$, and let $h_s$ be a proof that $s \le n$. For each $q \in \mathrm{Fin}(s)$, write $q^{\uparrow} \in \mathrm{Fin}(n)$ for the image of $q$ under the canonical embedding determined by $h_s$.

Let $\delta_{(a,b)}$ denote the finitely supported function on $\mathrm{Fin}(r) \times \mathrm{Fin}(n)$ that takes value $1$ at $(a,b)$ and $0$ elsewhere. For a permutation $\sigma$ of $\mathrm{Fin}(s)$, define

$$
e_\sigma
=
\sum_{q \in \mathrm{Fin}(s)}
\delta_{\bigl(I(\sigma(q)),\,q^{\uparrow}\bigr)}.
$$

Then the theorem states

$$
\operatorname{initMinor}(R,I,h_s)
=
\sum_{\sigma \in \mathrm{Perm}(\mathrm{Fin}(s))}
\operatorname{monomial}\left(e_\sigma,\; \operatorname{sign}(\sigma)\text{ regarded in }R\right),
$$

where $\operatorname{monomial}(e,c)$ denotes the polynomial consisting of the single monomial with exponent vector $e$ and coefficient $c$, and $\operatorname{sign}(\sigma)\in\{-1,1\}$ is cast from the integers into $R$.

Proof: the proof rewrites `initMinor` by the Leibniz determinant formula (`Matrix.det_apply`), expressing the determinant as a sum over permutations. It applies `Finset.sum_congr` to handle each permutation term separately. For a permutation $\sigma$, the determinant term is the product over columns of the variable with index $(I(\sigma(q)), q^{\uparrow})$, multiplied by the sign of $\sigma$. The proof simplifies the matrix entry, converts the sign times the product of variables into a monomial with coefficient equal to the sign cast into $R$, and uses that multiplying monomials adds their exponent vectors. The main algebraic steps are `C_mul_monomial`, `monomial_sum_one`, `Units.smul_def`, and `zsmul_eq_mul`; the final equality is obtained by congruence.

D2. `Formalism.GradedWeylDivisibility.colLexInitMinor_of`

The theorem takes one explicit hypothesis $h$, where

$$
h : \texttt{Formalism.GradedWeylDivisibility.MinorExpLt}.
$$

Its conclusion is

$$
\texttt{Formalism.GradedWeylDivisibility.ColLexInitMinor}.
$$

Thus, assuming the reference proposition `MinorExpLt`, the theorem proves the reference proposition `ColLexInitMinor`.

Unfolding the conclusion, this means: for every commutative ring $R$ with $R$ in Type 0 and with `Nontrivial R`, for all natural numbers $r,n,s$, every $I : \mathrm{Fin}(s)\to \mathrm{Fin}(r)$, every proof $h_s : s\le n$, and every strictly monotone $I$, the degree of $\operatorname{initMinor}(R,I,h_s)$ with respect to the column-lex monomial order `colLex r n` is

$$
e
=
\sum_{p \in \mathrm{Fin}(s)}
\delta_{\bigl(I(p),\,p^{\uparrow}\bigr)},
$$

and its leading coefficient is $1$.

Proof: the proof begins by introducing the arbitrary ring $R$, its commutative-ring and nontriviality assumptions, the natural numbers $r,n,s$, the map $I$, the inequality $h_s$, and the strict monotonicity of $I$. It then uses D1, `lcminor_initMinor_eq`, to rewrite `initMinor` as the sum over all permutations of $\mathrm{Fin}(s)$.

Next it separates the identity permutation term from the rest. The identity term is the monomial with exponent

$$
e=\sum_{q\in\mathrm{Fin}(s)}
\delta_{\bigl(I(q),\,q^{\uparrow}\bigr)}
$$

and coefficient $1$. The remaining terms are collected into a polynomial $g$, the sum over all nonidentity permutations. The proof shows that the degree of the monomial $e$ with coefficient $1$ is $e$, using `MonomialOrder.degree_monomial` and simplification.

It then splits into two cases.

If $g=0$, the whole sum is just the identity monomial. Then `MonomialOrder.degree_monomial` and `MonomialOrder.leadingCoeff_monomial` give degree $e$ and leading coefficient $1$.

If $g\neq 0$, the set of nonidentity permutations is nonempty. For every nonidentity permutation $\sigma$, the hypothesis `MinorExpLt` gives that the exponent vector corresponding to $\sigma$ is strictly smaller, in the column-lex order, than $e$. The proof uses `MonomialOrder.degree_monomial_le` to compare the degree of each monomial with its exponent, then `MonomialOrder.degree_sum_le` and `Finset.sup_lt_iff` to conclude that the degree of $g$ is strictly smaller than $e$. From this, `MonomialOrder.degree_add_of_lt` and `MonomialOrder.leadingCoeff_add_of_lt` show that adding $g$ to the identity monomial does not change the degree or the leading coefficient. Hence the degree remains $e$ and the leading coefficient remains $1$.
