---
module: "src/Formalism/LocalToGlobal/GlobalTheory/GL5/TheoremThreeAllUnitary.lean"
declarations: ["Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.ncPairs_card_le", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.lamAbs_ge_one", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.sub_le_lamAbs", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.facProd_mul_le", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.fdegHC_le_dTau", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.fdegHC_nonneg", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.theorem_three_all_unitary"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b9f8b0b1788b614a6174999675b6849eef7f27b938bf9e38adaf5bf6cefeafd9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace  
`Formalism.L2.GlobalTheoryTheory.GenusMassVolumes`.

It opens the namespaces `Formalism.BasicNotions`, `Formalism.MainNotions.StandardLattice`, and `Finset`. There are no ambient variables; every declaration below is stated inside that namespace. The proofs use classical logic where needed. The only parameter whose type is not a small arithmetic or real type is `D : D7`, where `D7` is the structure from `Formalism.BasicNotions` living in `Type 1`. All other parameters are naturals, reals, functions on finite types, or booleans.

We use the notation of the reference material, in particular `nPlus`, `nMinus`, `lamAbs`, `facProd`, `dTau`, `fdegHC`, `IsHCParam`, `RepresentationDimensionGeneral`, `cdScaleTie`, `HCFormalDegree`, and `FamilyMassLastLine`.

---

## D1. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.ncPairs_card_le`

**Statement.**  
For every natural number `N` and every function `s : Fin N → Bool`,

$$
\sum_{a:\mathrm{Fin}\,N}
\#\{b:\mathrm{Fin}\,N \mid a<b \text{ and } s(a)\ne s(b)\}
\le
\mathrm{nPlus}(s)\cdot \mathrm{nMinus}(s).
$$

The parameter `N` is implicit; `s` is explicit. Here `nPlus(s)` is the number of indices where `s` is true, and `nMinus(s)` is the number of indices where `s` is false.

**Proof.**  
The proof first rewrites the sum as the cardinality of the set of pairs

$$
(a,b)\in \mathrm{Fin}\,N\times \mathrm{Fin}\,N
$$

such that `a < b` and `s a ≠ s b`. It then injects this set into the product

$$
\{a\mid s(a)=\mathrm{true}\}\times\{b\mid s(b)=\mathrm{false}\}.
$$

The injection sends a pair `(a,b)` to `(a,b)` if `s(a)=true`, and to `(b,a)` if `s(a)=false`. The condition `s(a)≠s(b)` and the order condition `a<b` ensure that the image lies in the stated product. Injectivity is checked by case analysis on the truth values of `s(a)` and `s(b)`, using `a<b` to rule out the two swapped cases. Therefore the cardinality of the filtered product is at most the cardinality of the product of the true and false filters. The latter product has cardinality `nPlus(s) * nMinus(s)`.

---

## D2. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.lamAbs_ge_one`

**Statement.**  
For every natural number `N`, every function `lam : Fin N → ℝ`, and every hypothesis

$$
h : \texttt{Formalism.QuantumDeterminants.IsHCParam}(\mathrm{lam}),
$$

if `2 ≤ N`, then

$$
1 \le \mathrm{lamAbs}(\mathrm{lam}).
$$

The parameter `N` is implicit; `lam`, `h`, and `hN : 2 ≤ N` are explicit.

**Proof.**  
From `IsHCParam lam` one obtains that `lam` is strictly antitone and that each value differs from `((N:ℝ)-1)/2` by an integer. Since `2 ≤ N`, the indices `0` and `1` are elements of `Fin N`, with `0 < 1`. Strict antitonicity gives

$$
\mathrm{lam}(0)>\mathrm{lam}(1),
$$

so `lam 0 - lam 1 > 0`. Using the integrality condition at `0` and `1`, the difference `lam 0 - lam 1` is an integer. A positive integer is at least `1`, hence

$$
1 \le \mathrm{lam}(0)-\mathrm{lam}(1).
$$

The auxiliary inequality, later exposed as D3, says that for all indices `a,b`,

$$
\mathrm{lam}(a)-\mathrm{lam}(b)\le \mathrm{lamAbs}(\mathrm{lam}).
$$

Applying this to `0` and `1` gives `1 ≤ lamAbs lam`.

---

## D3. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.sub_le_lamAbs`

**Statement.**  
For every natural number `N`, every `lam : Fin N → ℝ`, and all `a b : Fin N`,

$$
\mathrm{lam}(a)-\mathrm{lam}(b)\le \mathrm{lamAbs}(\mathrm{lam}).
$$

The parameter `N` is implicit; `lam`, `a`, and `b` are explicit.

**Proof.**  
By definition,

$$
\mathrm{lamAbs}(\mathrm{lam})
=
\sup_{a'}\sup_{b'} |\mathrm{lam}(a')-\mathrm{lam}(b')|.
$$

For fixed `a,b`,

$$
\mathrm{lam}(a)-\mathrm{lam}(b)
\le |\mathrm{lam}(a)-\mathrm{lam}(b)|
\le \sup_{b'} |\mathrm{lam}(a)-\mathrm{lam}(b')|
\le \sup_{a'}\sup_{b'} |\mathrm{lam}(a')-\mathrm{lam}(b')|.
$$

The suprema are finite because the index types are finite. This gives the claimed inequality.

---

## D4. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.facProd_mul_le`

**Statement.**  
For all natural numbers `p` and `q`,

$$
\mathrm{facProd}(p)\cdot \mathrm{facProd}(q)
\le
\mathrm{facProd}(p+q).
$$

Both `p` and `q` are explicit.

**Proof.**  
Unfold `facProd`. The product over `range (p+q)` is rewritten using `Finset.prod_range_add` as

$$
\left(\prod_{i=0}^{p-1} i!\right)
\left(\prod_{j=0}^{q-1} (p+j)!\right).
$$

The first factor is exactly `facProd p`. For each `j`, `j! ≤ (p+j)!`, because `j ≤ p+j`. Therefore

$$
\prod_{j=0}^{q-1} j!
\le
\prod_{j=0}^{q-1} (p+j)!.
$$

Multiplying by the nonnegative factor `facProd p` gives the desired inequality.

---

## D5. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.fdegHC_le_dTau`

**Statement.**  
For every natural number `N`, every `s : Fin N → Bool`, every `lam : Fin N → ℝ`, and every hypothesis

$$
h_{\mathrm{lam}} : \texttt{Formalism.QuantumDeterminants.IsHCParam}(\mathrm{lam}),
$$

one has

$$
\mathrm{fdegHC}(\mathrm{lam})
\le
\mathrm{dTau}(s,\mathrm{lam})\,
\mathrm{lamAbs}(\mathrm{lam})^{\mathrm{nPlus}(s)\mathrm{nMinus}(s)}.
$$

The parameter `N` is implicit; `s`, `lam`, and `hlam` are explicit. The exponent is a natural number.

**Proof.**  
Let `hanti` and `hint` be the two components of `IsHCParam lam`. For `a<b`, strict antitonicity gives `lam a - lam b > 0`. The proof uses the reference result `rho_sub_eq_card_opposite`: for `a<b` with `s(a)=s(b)`,

$$
\rho_s(a)-\rho_s(b)
=
\#\{c\mid a<c<b,\ s(c)\ne s(a)\}\ge 0.
$$

Hence for same-sign pairs `a<b`,

$$
\mathrm{lam}(a)-\mathrm{lam}(b)
\le
(\mathrm{lam}(a)+\rho_s(a))-(\mathrm{lam}(b)+\rho_s(b)).
$$

For each fixed `a`, split the inner product over `b` with `a<b` into the same-sign part `s(a)=s(b)` and the opposite-sign part `s(a)≠s(b)`. On same-sign factors, use the previous inequality and positivity to remove the absolute value. On opposite-sign factors, use D3:

$$
0<\mathrm{lam}(a)-\mathrm{lam}(b)\le \mathrm{lamAbs}(\mathrm{lam}).
$$

This yields

$$
\prod_{a<b} |\mathrm{lam}(a)-\mathrm{lam}(b)|
\le
\left(
\prod_{\substack{a<b\\ s(a)=s(b)}}
((\mathrm{lam}(a)+\rho_s(a))-(\mathrm{lam}(b)+\rho_s(b)))
\right)
\cdot
\mathrm{lamAbs}(\mathrm{lam})^{\sum_a \#\{b\mid a<b,\ s(a)\ne s(b)\}}.
$$

D1 gives

$$
\sum_a \#\{b\mid a<b,\ s(a)\ne s(b)\}
\le
\mathrm{nPlus}(s)\mathrm{nMinus}(s).
$$

If `2 ≤ N`, D2 gives `1 ≤ lamAbs lam`, so the power is bounded by

$$
\mathrm{lamAbs}(\mathrm{lam})^{\mathrm{nPlus}(s)\mathrm{nMinus}(s)}.
$$

If `N < 2`, there cannot be both a true and a false index; both the sum and `nPlus(s)nMinus(s)` are zero, so the same power comparison holds trivially. The nonnegativity of `lamAbs` is supplied by the reference result `abs_param_sup_nonneg`.

Next, `nPlus(s)+nMinus(s)=N`, so D4 gives

$$
\mathrm{facProd}(\mathrm{nPlus}(s))\,
\mathrm{facProd}(\mathrm{nMinus}(s))
\le
\mathrm{facProd}(N).
$$

Both factorial products are positive by `factorial_product_pos`. The proof also uses the auxiliary private identity

$$
\prod_{a<b} ((b:\mathbb R)-(a:\mathbb R))=\mathrm{facProd}(N).
$$

Dividing the numerator bound by the positive `facProd N`, comparing the denominator with the smaller positive denominator

$$
\mathrm{facProd}(\mathrm{nPlus}(s))\mathrm{facProd}(\mathrm{nMinus}(s)),
$$

and using nonnegativity of the same-sign product and of the power, gives exactly

$$
\mathrm{fdegHC}(\mathrm{lam})
\le
\mathrm{dTau}(s,\mathrm{lam})\,
\mathrm{lamAbs}(\mathrm{lam})^{\mathrm{nPlus}(s)\mathrm{nMinus}(s)}.
$$

---

## D6. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.fdegHC_nonneg`

**Statement.**  
For every natural number `N`, every `lam : Fin N → ℝ`, and every hypothesis

$$
h_{\mathrm{lam}} : \texttt{Formalism.QuantumDeterminants.IsHCParam}(\mathrm{lam}),
$$

one has

$$
0 \le \mathrm{fdegHC}(\mathrm{lam}).
$$

The parameter `N` is implicit; `lam` and `hlam` are explicit.

**Proof.**  
Unfold `fdegHC`. The numerator is a product of absolute values, hence nonnegative. The denominator is a product over pairs `a<b` of

$$
(b:\mathbb R)-(a:\mathbb R).
$$

For each such pair, `a<b` gives `(a:\mathbb N)<(b:\mathbb N)`, hence `(a:\mathbb R)≤(b:\mathbb R)`, so each factor is nonnegative. A quotient of a nonnegative numerator by a nonnegative denominator is nonnegative. The hypothesis `hlam` is present in the statement but is not used in the proof.

---

## D7. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.theorem_three_all_unitary`

**Statement.**  
For every `D : D7`, every real number `C3`, and hypotheses

$$
h_{C3}:1\le C3,\qquad
h_c:\texttt{Formalism.BasicNotions.cdScaleTie}(D),
$$

$$
h_{HC}:\texttt{Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.HCFormalDegree}(D),
\qquad
h_T:\texttt{Formalism.MainNotions.StandardLattice.FamilyMassLastLine}(D),
$$

the conclusion is

$$
\texttt{Formalism.MainNotions.StandardLattice.RepresentationDimensionGeneral}(D,C3).
$$

All parameters `D`, `C3`, `hC3`, `hc`, `hHC`, and `hT` are explicit. Here `D7` is the structure from `Formalism.BasicNotions` living in `Type 1`.

**Proof.**  
The proof unfolds `RepresentationDimensionGeneral D C3`. Thus one takes arbitrary `N`, `ε`, `lam`, `ep0`, `h0`, a complex inner-product space `H`, a representation `σ`, and a vector `w`, together with the hypotheses `hlam`, `hgap`, `hexp`, `hep`, `hh`, `hDS`, and `hw` appearing in that definition. Here `p` and `q` are the real numbers defined inside `RepresentationDimensionGeneral` as the cardinalities of the true and false entries of `ε`.

From `hDS` one obtains `CompleteSpace H`. Using `hHC` together with `hc`, the proof obtains

$$
\mathrm{fdegOf}((D.s.\mathrm{cdScale}(N,\varepsilon))\cdot \mu_G(\varepsilon),\sigma,w)
=
\mathrm{fdegHC}(\mathrm{lam}).
$$

The target inequalities are rewritten using this equality. D6 gives `0 ≤ fdegHC lam`. From `hexp` and positivity of `Real.exp`, one gets `0 ≤ ep0`. The first required inequality

$$
(1-ep0)\mathrm{fdegHC}(\mathrm{lam})\le \mathrm{fdegHC}(\mathrm{lam})
$$

then follows by linear arithmetic.

For the second inequality, use `hT` to obtain that the natural dimension of `lowKSub ε lam σ`, regarded as a real number, equals `dTau ε lam`. Let

$$
k=\mathrm{nPlus}(\varepsilon)\mathrm{nMinus}(\varepsilon).
$$

The definitions of `p` and `q` give `p = nPlus(ε)` and `q = nMinus(ε)` as real numbers, hence

$$
p q = (k:\mathbb R).
$$

The real power with exponent `p q` is therefore converted to the natural power with exponent `k`.

D5 gives

$$
\mathrm{fdegHC}(\mathrm{lam})
\le
\mathrm{dTau}(\varepsilon,\mathrm{lam})\,
\mathrm{lamAbs}(\mathrm{lam})^k.
$$

Replacing `dTau` by the dimension of `lowKSub` via `hT`, it remains to show

$$
\mathrm{finrank}\cdot \mathrm{lamAbs}(\mathrm{lam})^k
\le
4\cdot \mathrm{finrank}\cdot
(C3\,p\,q\,N\,\mathrm{lamAbs}(\mathrm{lam}))^k.
$$

The proof splits on `k=0`.

If `k=0`, both powers are `1`, and the inequality reduces to

$$
\mathrm{finrank}\le 4\,\mathrm{finrank},
$$

which holds because `finrank ≥ 0`.

If `k>0`, then both `nPlus ε` and `nMinus ε` are positive, so `p≥1` and `q≥1`. Choosing one true index and one false index shows they are distinct, hence `N≥2`. D2 then gives `lamAbs(lam)≥1`. Since `C3≥1`, also `C3 p q N ≥ 1`, so

$$
\mathrm{lamAbs}(\mathrm{lam})
\le
C3\,p\,q\,N\,\mathrm{lamAbs}(\mathrm{lam}).
$$

Raising to the positive natural power `k` and multiplying by the nonnegative `finrank` gives the desired bound. The hypotheses `hgap`, `hep`, and `hh` are present in the unfolded statement but are not used in this proof.
