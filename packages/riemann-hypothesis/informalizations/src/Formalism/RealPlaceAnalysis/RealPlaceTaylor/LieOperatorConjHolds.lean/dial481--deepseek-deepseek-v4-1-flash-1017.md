---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/LieOperatorConjHolds.lean"
declarations: ["Formalism.REAL.p0auxiliary_rdV_neg", "Formalism.REAL.p0auxiliary_theta_single", "Formalism.REAL.p0auxiliary_cpart1_add", "Formalism.REAL.p0auxiliary_cpart2_add", "Formalism.REAL.p0auxiliary_cpart1_real", "Formalism.REAL.p0auxiliary_cpart2_real", "Formalism.REAL.p0auxiliary_half_I", "Formalism.REAL.p0auxiliary_cpart1_I", "Formalism.REAL.p0auxiliary_cpart2_I", "Formalism.REAL.ecSumV_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8f6e49186a8c93605ef0b1db377445a4f0cfc4bc9c14deff709dc23c2f9598cc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 4, "verified": 10, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.REAL`. It is a noncomputable section. It opens `Matrix` and `Finset`, and uses the scoped `ContDiff` notation. It locally installs the normed additive commutative group and normed complex vector space structures on square complex matrix spaces. All matrices below are square matrices over $\mathbb C$, indexed by $\mathrm{Fin}\,n$. When a codomain type $E$ appears, it is a type in an arbitrary universe, equipped with a normed additive commutative group structure and a normed complex vector space structure.

The declarations D10–D13 lie in a section with an explicit hypothesis `hl : RdLinV`, and implicit parameters $n$, $\varepsilon$, $E$, the typeclass assumptions on $E$, an $E$-valued function $f$ on matrices, and a matrix $g$. Because of `include hl`, the parameter `hl` is present in all four declarations D10–D13, including D12 where the proof does not use it.

All listed declarations are theorems or lemmas. No new definitions are introduced in this module.

## D1. `Formalism.REAL.p0auxiliary_rdV_neg`

This is a theorem. For every natural number $n$, every type $E$ in an arbitrary universe with a normed additive commutative group structure and a normed complex vector space structure, every $X : M_n(\mathbb C)$, every $f : M_n(\mathbb C)\to E$, and every $g : M_n(\mathbb C)$,

$$
\operatorname{RdV}(-X,f,g) = -\,\operatorname{RdV}(X,f,g).
$$

Here $\operatorname{RdV}$ is the reference definition `Formalism.REAL.RdV`. In the Lean signature, $n$ and $E$ are implicit; $X$, $f$, and $g$ are explicit.

Proof: apply the real derivative chain rule for the map $s\mapsto -s$ at $0$, to the function

$$
s \mapsto f\bigl(g \exp((s:\mathbb C)\cdot X)\bigr).
$$

Since $(s:\mathbb C)\cdot(-X)=(-s:\mathbb C)\cdot X$, the defining real function for $\operatorname{RdV}(-X,f,g)$ is the negative-parameter version of that for $\operatorname{RdV}(X,f,g)$. The proof uses `deriv_comp_neg`, simplifies $0$ and the real negative scalar, unfolds `RdV`, and finishes by the corresponding scalar negation rule.

## D2. `Formalism.REAL.p0auxiliary_theta_single`

This is a theorem. For every natural number $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, and every $a,b:\mathrm{Fin}\,n$,

$$
J_m(\varepsilon)\, E_{a b}^{\mathsf H}\, J_m(\varepsilon)
=
(\operatorname{sgn}\varepsilon(a,b):\mathbb C)\cdot E_{b a},
$$

where $E_{a b}$ is the elementary matrix with entry $1$ in row $a$ and column $b$ and all other entries $0$, $J_m(\varepsilon)$ and $\operatorname{sgn}$ are the reference definitions `Formalism.REAL.Jm` and `Formalism.REAL.sgn`, and $E_{a b}^{\mathsf H}$ is the conjugate transpose. In Lean, $n$ is implicit; $\varepsilon$, $a$, and $b$ are explicit.

Proof: prove the equality entrywise. Expand $J_m(\varepsilon)$ as a diagonal matrix with diagonal entries $1$ or $-1$ according to $\varepsilon$. The conjugate transpose of $E_{a b}$ is $E_{b a}$. Multiplying by the two diagonal matrices only contributes when the row is $b$ and the column is $a$, and the product of the two relevant diagonal signs equals $\operatorname{sgn}\varepsilon(a,b)$. The proof uses diagonal multiplication, conjugate-transpose entries, the definition of `Matrix.single`, the definition of `sgn`, and case splits on the Boolean values.

## D3. `Formalism.REAL.p0auxiliary_cpart1_add`

This is a theorem. For every natural number $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, and every $Z,W:M_n(\mathbb C)$,

$$
\operatorname{cpart1}_\varepsilon(Z+W)
=
\operatorname{cpart1}_\varepsilon(Z)+\operatorname{cpart1}_\varepsilon(W).
$$

Here `cpart1` is the reference definition `Formalism.REAL.cpart1`. In Lean, $n$ is implicit; $\varepsilon$, $Z$, and $W$ are explicit.

Proof: unfold `cpart1`, distribute conjugate transpose over addition, distribute matrix multiplication over addition, and combine the two scalar multiples. The remaining matrix identity is an additive abelian-group normalization. The proof uses `Matrix.conjTranspose_add`, `Matrix.mul_add`, `Matrix.add_mul`, `← smul_add`, and `abel`.

## D4. `Formalism.REAL.p0auxiliary_cpart2_add`

This is a theorem. For every natural number $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, and every $Z,W:M_n(\mathbb C)$,

$$
\operatorname{cpart2}_\varepsilon(Z+W)
=
\operatorname{cpart2}_\varepsilon(Z)+\operatorname{cpart2}_\varepsilon(W).
$$

Here `cpart2` is the reference definition `Formalism.REAL.cpart2`. In Lean, $n$ is implicit; $\varepsilon$, $Z$, and $W$ are explicit.

Proof: identical in structure to D3: unfold `cpart2`, distribute conjugate transpose and matrix multiplication over addition, combine the scalar multiples, and finish with abelian-group normalization. The proof uses the same matrix distributivity lemmas and `abel`.

## D5. `Formalism.REAL.p0auxiliary_cpart1_real`

This is a theorem. For every natural number $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, every real number $x$, and every $Z:M_n(\mathbb C)$,

$$
\operatorname{cpart1}_\varepsilon((x:\mathbb C)\cdot Z)
=
(x:\mathbb C)\cdot \operatorname{cpart1}_\varepsilon(Z).
$$

In Lean, $n$ is implicit; $\varepsilon$, $x$, and $Z$ are explicit.

Proof: use that the complex conjugate of the real scalar $x$ is $x$, and the earlier private scalar-conjugation identity

$$
J_m(\varepsilon)(cZ)^{\mathsf H}J_m(\varepsilon)
=
\overline c\, J_m(\varepsilon)Z^{\mathsf H}J_m(\varepsilon).
$$

Then unfold `cpart1`, replace $\overline{x}$ by $x$, factor the real scalar out of the subtraction, and commute the scalar. The proof uses the private lemma for scalar conjugation and `Complex.conj_ofReal`.

## D6. `Formalism.REAL.p0auxiliary_cpart2_real`

This is a theorem. For every natural number $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, every real number $x$, and every $Z:M_n(\mathbb C)$,

$$
\operatorname{cpart2}_\varepsilon((x:\mathbb C)\cdot Z)
=
(x:\mathbb C)\cdot \operatorname{cpart2}_\varepsilon(Z).
$$

In Lean, $n$ is implicit; $\varepsilon$, $x$, and $Z$ are explicit.

Proof: same method as D5, using the same private scalar-conjugation identity and $\overline{x}=x$. This time one factors the real scalar out of the sum defining `cpart2` and commutes it with the scalar.

## D7. `Formalism.REAL.p0auxiliary_half_I`

This is a theorem with no parameters:

$$
\left(\frac{1}{2i}:\mathbb C\right)
=
-\frac12\, i,
$$

where $i=\texttt{Complex.I}$ is the imaginary unit. Equivalently,

$$
\frac{1}{2i} = -\frac12 i.
$$

Proof: rewrite $1/(2i)$ using inversion identities, use $1/i=-i$, and normalize the complex number by ring operations.

## D8. `Formalism.REAL.p0auxiliary_cpart1_I`

This is a theorem. For every natural number $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, and every $Z:M_n(\mathbb C)$,

$$
\operatorname{cpart1}_\varepsilon(iZ)
=
-\operatorname{cpart2}_\varepsilon(Z),
$$

where $i=\texttt{Complex.I}$. In Lean, $n$ is implicit; $\varepsilon$ and $Z$ are explicit.

Proof: use $\overline{i}=-i$ and the private scalar-conjugation identity for $J_m(\varepsilon)$. Apply D7 to rewrite $1/(2i)$ as $-\frac12 i$. After unfolding `cpart1` and `cpart2`, the two sides agree by matrix scalar algebra. The proof uses D7, `Complex.conj_I`, and the private scalar-conjugation lemma.

## D9. `Formalism.REAL.p0auxiliary_cpart2_I`

This is a theorem. For every natural number $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, and every $Z:M_n(\mathbb C)$,

$$
\operatorname{cpart2}_\varepsilon(iZ)
=
\operatorname{cpart1}_\varepsilon(Z),
$$

where $i=\texttt{Complex.I}$. In Lean, $n$ is implicit; $\varepsilon$ and $Z$ are explicit.

Proof: again use $\overline{i}=-i$, the private scalar-conjugation identity, and D7. The proof also uses the two identities

$$
\left(-\frac12 i\right)i=\frac12,
\qquad
\left(-\frac12 i\right)(-i)=-\frac12,
$$

which follow from $i^2=-1$. After substituting these into the unfolded definitions of `cpart1` and `cpart2`, the equality follows by matrix scalar algebra.

## D10. `Formalism.REAL.p0auxiliary_ecV_add`

This is a theorem in the `EcV` section. Let `hl : RdLinV` be explicit. Let $n$, $\varepsilon$, $E$, the normed complex vector space structure on $E$, $f:M_n(\mathbb C)\to E$, and $g:M_n(\mathbb C)$ be implicit. Let

$$
h_f : \operatorname{SmoothOnGV}_\varepsilon(f),
\qquad
h_g : \operatorname{inUJ}_\varepsilon(g)
$$

be explicit, and let $Z,W:M_n(\mathbb C)$ be explicit. Then

$$
\operatorname{EcV}_\varepsilon(Z+W,f,g)
=
\operatorname{EcV}_\varepsilon(Z,f,g)
+
\operatorname{EcV}_\varepsilon(W,f,g).
$$

Here `EcV` is the reference definition `Formalism.REAL.EcV`.

Proof: unfold `EcV` and rewrite the first arguments using D3 and D4:

$$
\operatorname{cpart1}_\varepsilon(Z+W)
=
\operatorname{cpart1}_\varepsilon Z+\operatorname{cpart1}_\varepsilon W,
$$

and similarly for `cpart2`. Apply the additivity part of `RdLinV` separately to the `cpart1` pieces and to the `cpart2` pieces. This requires the auxiliary facts, proved earlier in the module, that

$$
\operatorname{inG}_\varepsilon(\operatorname{cpart1}_\varepsilon Z)
\quad\text{and}\quad
\operatorname{inG}_\varepsilon(\operatorname{cpart2}_\varepsilon Z)
$$

for every $Z$. Then distribute scalar multiplication over addition and finish by abelian-group normalization.

## D11. `Formalism.REAL.p0auxiliary_ecV_real`

This is a theorem in the same `EcV` section. With the same explicit `hl : RdLinV`, the same implicit $n,\varepsilon,E,f,g$ and typeclass assumptions, the same explicit $h_f:\operatorname{SmoothOnGV}_\varepsilon(f)$ and $h_g:\operatorname{inUJ}_\varepsilon(g)$, an explicit real number $x$, and an explicit $Z:M_n(\mathbb C)$,

$$
\operatorname{EcV}_\varepsilon((x:\mathbb C)\cdot Z,f,g)
=
(x:\mathbb C)\cdot \operatorname{EcV}_\varepsilon(Z,f,g).
$$

In Lean, $hl$ is explicit; $n,\varepsilon,E$, the typeclass assumptions, $f$, and $g$ are implicit; $h_f,h_g,x,Z$ are explicit.

Proof: unfold `EcV`, rewrite using D5 and D6:

$$
\operatorname{cpart1}_\varepsilon((x:\mathbb C)Z)
=
(x:\mathbb C)\operatorname{cpart1}_\varepsilon Z,
\qquad
\operatorname{cpart2}_\varepsilon((x:\mathbb C)Z)
=
(x:\mathbb C)\operatorname{cpart2}_\varepsilon Z.
$$

Apply the real-scalar part of `RdLinV` to the `cpart1` and `cpart2` terms, using the earlier auxiliary `inG` facts for `cpart1` and `cpart2`. Then distribute the scalar over the sum and commute the imaginary scalar with the real scalar.

## D12. `Formalism.REAL.p0auxiliary_ecV_I`

This is a theorem in the same `EcV` section. It has the explicit parameter `hl : RdLinV`, implicit parameters $n,\varepsilon,E,f,g$ and typeclass assumptions, and an explicit $Z:M_n(\mathbb C)$. Its conclusion is

$$
\operatorname{EcV}_\varepsilon(iZ,f,g)
=
i\cdot \operatorname{EcV}_\varepsilon(Z,f,g),
$$

where $i=\texttt{Complex.I}$. The parameter `hl` is present because of `include hl`, although the proof does not use it.

Proof: unfold `EcV`. Rewrite

$$
\operatorname{cpart1}_\varepsilon(iZ)
$$

by D8 and

$$
\operatorname{cpart2}_\varepsilon(iZ)
$$

by D9. Use D1 to replace the derivative in the negative direction by the negative derivative. Then use $i^2=-1$, combine the two terms, and finish by abelian-group normalization. The proof uses D1, D8, D9, and scalar simplification.

## D13. `Formalism.REAL.p0auxiliary_ecV_smul`

This is a theorem in the same `EcV` section. It has explicit `hl : RdLinV`, implicit $n,\varepsilon,E,f,g$ and typeclass assumptions, explicit $h_f:\operatorname{SmoothOnGV}_\varepsilon(f)$, explicit $h_g:\operatorname{inUJ}_\varepsilon(g)$, an explicit complex number $c$, and an explicit $Z:M_n(\mathbb C)$. Its conclusion is

$$
\operatorname{EcV}_\varepsilon(c\cdot Z,f,g)
=
c\cdot \operatorname{EcV}_\varepsilon(Z,f,g).
$$

Proof: decompose the complex scalar as

$$
c = \Re(c) + \Im(c)\,i,
$$

so that

$$
c\cdot Z
=
(\Re c:\mathbb C)\cdot Z
+
(\Im c:\mathbb C)\cdot (i\cdot Z).
$$

Apply D10 to split the `EcV` over the sum, apply D11 to both real scalar multiples, and apply D12 to the term $i\cdot Z$. Then reassemble the complex scalar using

$$
\Re(c)+\Im(c)i=c.
$$

The proof uses D10, D11, D12, `Complex.re_add_im`, scalar associativity, and scalar distributivity.

## D14. `Formalism.REAL.ecSumV_of`

This is a theorem. It takes an explicit hypothesis

$$
h:\operatorname{RdLinV}
$$

and concludes the proposition `Formalism.REAL.EcSumV`. Expanded, this says: for every natural number $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, every type $E$ in an arbitrary universe with a normed additive commutative group structure and a normed complex vector space structure, every $f:M_n(\mathbb C)\to E$, every $Z:M_n(\mathbb C)$, and every $g:M_n(\mathbb C)$, if

$$
\operatorname{SmoothOnGV}_\varepsilon(f)
\quad\text{and}\quad
\operatorname{inUJ}_\varepsilon(g),
$$

then

$$
\operatorname{EcV}_\varepsilon(Z,f,g)
=
\sum_{a:\mathrm{Fin}\,n}
\sum_{b:\mathrm{Fin}\,n}
Z_{a b}\cdot
\operatorname{EabV}_\varepsilon(a,b,f,g).
$$

Here `EabV` is the reference definition `Formalism.REAL.EabV`.

Proof: fix $n,\varepsilon,E,f,Z,g,h_f,h_g$. Define an additive monoid homomorphism

$$
L(Y)=\operatorname{EcV}_\varepsilon(Y,f,g)
$$

on square complex matrices, with additivity supplied by D10 using the given $h$. Decompose $Z$ as the finite sum of elementary matrices:

$$
Z = \sum_{a}\sum_{b} E_{a b}Z_{a b}.
$$

Apply $L$ to this decomposition and use that $L$ preserves finite sums. For each elementary summand,

$$
E_{a b}Z_{a b}
=
Z_{a b}\cdot E_{a b}1,
$$

so D13 gives

$$
L(E_{a b}Z_{a b})
=
Z_{a b}\cdot L(E_{a b}1).
$$

By the definition of `EabV`,

$$
L(E_{a b}1)=\operatorname{EabV}_\varepsilon(a,b,f,g).
$$

Thus the displayed sum formula follows. The proof uses `Matrix.matrix_eq_sum_single`, preservation of finite sums, D10 for additivity, D13 for complex scalar homogeneity, and the definition of `EabV`.
