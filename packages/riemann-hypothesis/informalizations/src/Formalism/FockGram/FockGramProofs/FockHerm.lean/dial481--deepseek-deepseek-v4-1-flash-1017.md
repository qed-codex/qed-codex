---
module: "src/Formalism/FockGram/FockGramProofs/FockHerm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the conjugate-symmetry, or Hermitian symmetry, of the Fock pairing on multivariate polynomials: for every commutative ring with a `StarRing` structure and every pair of polynomials over it, the star of the Fock pairing of $f$ and $g$ equals the Fock pairing of $g$ and $f$. The proof is a finite-support coefficient comparison: both sides are sums over monomials, and after extending each sum to the union of the two supports, the identity reduces to the star-ring laws together with commutativity of the coefficient ring.

Let $R$ be a commutative ring with a `StarRing` structure; write the star operation as $a\mapsto \overline a$. Let $T$ be any set of variables, and let $f,g$ be multivariate polynomials over $R$ in the variables $T$. A monomial is a finitely supported function $m:T\to\mathbb N$. Write $f_m$ for the coefficient of $m$ in $f$, and let

$$
S_f=\{m:f_m\neq 0\}
$$

be the finite support of $f$. Define the factorial weight $w(m)=\prod_{t: m(t)\neq 0} m(t)!\in\mathbb N$ (with the empty product equal to $1$), regarded as an element of $R$ via the canonical map $\mathbb N\to R$. The Fock pairing is

$$
\Phi(f,g)=\sum_{m\in S_f} f_m\,\overline{g_m}\,w(m).
$$

Equivalently, one may sum over all monomials and regard coefficients outside the support as zero.

The Lean proposition `Formalism.E.FockHerm` is the assertion that for every such $R,T,f,g$,

$$
\overline{\Phi(f,g)}=\Phi(g,f).
$$

<!-- lean: Formalism.E.fischerInnerConjSymm_holds -->
**Theorem 1 (Conjugate symmetry of the Fock pairing).** The proposition `Formalism.E.FockHerm` holds.

*Proof.* Let $S_f$ and $S_g$ be the supports of $f$ and $g$, and set $U=S_f\cup S_g$. Using that the star operation is additive, we move it inside the sum over $S_f$:

$$
\overline{\Phi(f,g)}
=\sum_{m\in S_f}\overline{f_m\,\overline{g_m}\,w(m)}.
$$

Because $f_m=0$ for $m\notin S_f$, this sum may be extended from $S_f$ to $U$. Similarly, because $g_m=0$ for $m\notin S_g$, the sum defining $\Phi(g,f)$ may be extended from $S_g$ to $U$.

Using that the star operation is multiplicative with reversed order, involutive, and fixes the natural-number weight $w(m)$, we compute

$$
\overline{\Phi(f,g)}
=\sum_{m\in U}\overline{f_m\,\overline{g_m}\,w(m)}
=\sum_{m\in U}\overline{f_m}\,g_m\,w(m).
$$

On the other hand,

$$
\Phi(g,f)
=\sum_{m\in S_g}g_m\,\overline{f_m}\,w(m)
=\sum_{m\in U}g_m\,\overline{f_m}\,w(m).
$$

For each $m\in U$, the two summands are equal:

$$
\overline{f_m}\,g_m\,w(m)=g_m\,\overline{f_m}\,w(m),
$$

by commutativity of $R$. Hence the two finite sums are equal, so $\overline{\Phi(f,g)}=\Phi(g,f)$. This proves `Formalism.E.FockHerm`. $\square$
