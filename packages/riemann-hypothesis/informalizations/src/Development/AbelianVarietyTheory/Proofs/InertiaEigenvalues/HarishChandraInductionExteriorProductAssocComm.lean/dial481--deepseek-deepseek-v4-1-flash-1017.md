---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionExteriorProductAssocComm.lean"
declarations: ["GlobalTheory.GLq.HcRing.toG_val", "GlobalTheory.GLq.HcRing.br_zero", "GlobalTheory.GLq.HcRing.tl_self", "GlobalTheory.GLq.HcRing.inPar_zero", "GlobalTheory.GLq.HcRing.inPar_self", "GlobalTheory.GLq.HcRing.class_conj", "GlobalTheory.GLq.HcRing.mean_class", "GlobalTheory.GLq.HcRing.hc_one_left", "GlobalTheory.GLq.HcRing.hc_one_right", "GlobalTheory.GLq.HcRing.main"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d575ab0607963f3399142397788027dc5101f61033e870bf36b4cd3d35098163", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 0, "verified": 10, "wrong": 0}
---

# Setting

This module is a noncomputable section using classical logic. It is contained in the namespace `GlobalTheory.GLq.HcRing`, and it opens `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, with classical scoped notation.

The ambient variable in most declarations is an implicit natural number `g` together with an implicit instance of `Fact g.Prime`; thus D1–D5 and D8–D9 are stated for a prime `g`. D10 has its own explicit universal quantification over `g` and a prime assumption on that `g`.

I use `Gn(g,n)` for the reference abbreviation `GlobalTheory.GLq.Gn g n`, the general linear group of `n × n` matrices over `ZMod g`, and `Mt(g,n)` for `GlobalTheory.GLq.Mt g n`, the type of `n × n` matrices over `ZMod g`. These types lie in `Type`, not an arbitrary universe. In D6 and D7 the group `G` is explicitly required to lie in `Type`. The complex numbers are `ℂ`. All listed declarations are theorems; the module introduces no new definitions, structures, or classes.

## D1. `GlobalTheory.GLq.HcRing.toG_val`

For a prime natural number `g`, a natural number `n`, and an element `x` of `Gn(g,n)`, regard `x` as an `n × n` matrix over `ZMod g`. Then

$$
\operatorname{toG}(x)=x.
$$

Here `toG` is the reference function `GlobalTheory.GLq.toG`, which sends a matrix to its unit if it is a unit, and to `1` otherwise.

Proof: unfold `toG`. Since `x` is an invertible matrix, the positive branch of the conditional is taken. The resulting unit is the original element `x`, proved by unit extensionality.

## D2. `GlobalTheory.GLq.HcRing.br_zero`

For a prime natural number `g`, a natural number `a`, and a matrix `M` of type `Mt(g,a)`,

$$
\operatorname{br}(0,a,M)=M.
$$

Here `br` is the reference bottom-right block function `GlobalTheory.GLq.br`: the `(i,j)` entry of `br(0,a,M)` is the entry of `M` at row `0+i` and column `0+j`.

Proof: prove equality of matrices by entrywise extensionality. The definition of `br` reduces the entry to `entN M i j`; since `i,j : Fin a` satisfy their bounds, this is exactly the `(i,j)` entry of `M`.

## D3. `GlobalTheory.GLq.HcRing.tl_self`

For a prime natural number `g`, a natural number `a`, and a matrix `M` of type `Mt(g,a)`,

$$
\operatorname{tl}(a,M)=M.
$$

Here `tl` is the reference top-left block function `GlobalTheory.GLq.tl`: the `(i,j)` entry of `tl(a,M)` is the entry of `M` at the same row and column, provided the indices are in bounds.

Proof: prove equality of matrices by entrywise extensionality. The definition of `tl` gives `entN M i j`; since `i,j : Fin a`, the bounds hold, so this equals the corresponding entry of `M`.

## D4. `GlobalTheory.GLq.HcRing.inPar_zero`

For a prime natural number `g`, a natural number `n`, and a matrix `M` of type `Mt(g,n)`,

$$
\operatorname{InPar}(0,M)
$$

holds. Here `InPar` is the reference predicate `GlobalTheory.GLq.InPar`.

Proof: the condition defining `InPar(0,M)` requires that for every column index `j`, if `j < 0`, then the corresponding entries vanish. There is no natural number `j` with `j < 0`, so the condition is vacuous.

## D5. `GlobalTheory.GLq.HcRing.inPar_self`

For a prime natural number `g`, a natural number `a`, and a matrix `M` of type `Mt(g,a)`,

$$
\operatorname{InPar}(a,M)
$$

holds.

Proof: the condition defining `InPar(a,M)` requires that if `a ≤ i` for a row index `i : Fin a`, then certain entries vanish. But any such `i` satisfies `i < a`, contradicting `a ≤ i`. Hence the condition is vacuous.

## D6. `GlobalTheory.GLq.HcRing.class_conj`

Let `G` be a group whose type lies in `Type`. Let `χ : G → ℂ` be a class function, meaning `GlobalTheory.GLq.IsClass χ`, i.e.

$$
\chi(y x y^{-1})=\chi(x)
$$

for all `x,y : G`. Then for all `x,y : G`,

$$
\chi(y^{-1} x y)=\chi(x).
$$

Proof: apply the defining property of `IsClass` to `x` and `y^{-1}`. This gives

$$
\chi(y^{-1} x (y^{-1})^{-1})=\chi(x).
$$

Since `(y^{-1})^{-1}=y`, this is exactly the desired equality.

## D7. `GlobalTheory.GLq.HcRing.mean_class`

Let `G` be a finite group whose type lies in `Type`. Let `χ : G → ℂ` be a class function. Then for every `x : G`,

$$
(\operatorname{card} G)^{-1}\sum_{y\in G}\chi(y^{-1} x y)=\chi(x),
$$

where the inverse and sum are taken in `ℂ` and the cardinality of `G` is viewed as a complex number.

Proof: by D6, each summand `χ(y^{-1} x y)` equals `χ(x)`. Thus the sum is the constant `χ(x)` added `card G` times, i.e. `(card G) * χ(x)` in `ℂ`. Multiplying by `(card G)^{-1}` cancels because the cardinality of a finite group is nonzero.

## D8. `GlobalTheory.GLq.HcRing.hc_one_left`

For a prime natural number `g`, a natural number `a`, and a complex-valued function

$$
\alpha : Gn(g,a)\to\mathbb{C}
$$

which is a class function (`IsClass α`), let `1` denote the constant function with value `1` on `Gn(g,0)`. Then

$$
\operatorname{hc}(0,a,1,\alpha,a)=\alpha.
$$

Here `hc` is the reference binary convolution operation `GlobalTheory.GLq.hc`.

Proof: prove equality of functions on `Gn(g,a)` pointwise at an arbitrary `x`. Unfold `hc` to the formula `hcT`. Since `InPar(0,M)` holds for every matrix `M` by D4, the filter selecting parabolic elements is the whole finite group, and the conditional in the sum is always true. The bottom-right block after starting at `0` is the whole conjugate matrix by D2, and `toG` of that matrix is the corresponding group element by D1. The first argument of the product is the constant function `1` on `Gn(g,0)`, so it contributes `1`. The expression therefore becomes

$$
(\operatorname{card} Gn(g,a))^{-1}
\sum_{y\in Gn(g,a)} \alpha(y^{-1} x y),
$$

which equals `α(x)` by D7, `mean_class`.

## D9. `GlobalTheory.GLq.HcRing.hc_one_right`

For a prime natural number `g`, a natural number `a`, and a class function

$$
\alpha : Gn(g,a)\to\mathbb{C},
$$

let `1` denote the constant function with value `1` on `Gn(g,0)`. Then

$$
\operatorname{hc}(a,0,\alpha,1,a)=\alpha.
$$

Proof: prove equality of functions on `Gn(g,a)` pointwise at an arbitrary `x`. Unfold `hc` to `hcT`. Since `InPar(a,M)` holds for every matrix `M` of size `a` by D5, the filter is the whole finite group and the conditional is always true. The top-left block of size `a` is the whole conjugate matrix by D3, and `toG` of that matrix is the corresponding group element by D1. The second argument of the product is the constant function `1` on `Gn(g,0)`, so it contributes `1`. The expression becomes

$$
(\operatorname{card} Gn(g,a))^{-1}
\sum_{y\in Gn(g,a)} \alpha(y^{-1} x y),
$$

which equals `α(x)` by D7, `mean_class`.

## D10. `GlobalTheory.GLq.HcRing.main`

For every natural number `g` with the assumption that `g` is prime, for all natural numbers `a,b,c,n`, and for all complex-valued functions

$$
\alpha : Gn(g,a)\to\mathbb{C},\qquad
\beta : Gn(g,b)\to\mathbb{C},\qquad
\gamma : Gn(g,c)\to\mathbb{C},
$$

if `α`, `β`, and `γ` are class functions, then the following three assertions hold.

1. If `n = a + b + c`, then

$$
\operatorname{hc}(a+b,c,\operatorname{hc}(a,b,\alpha,\beta,a+b),\gamma,n)
=
\operatorname{hc}(a,b+c,\alpha,\operatorname{hc}(b,c,\beta,\gamma,b+c),n).
$$

2. If `n = a + b`, then

$$
\operatorname{hc}(a,b,\alpha,\beta,n)
=
\operatorname{hc}(b,a,\beta,\alpha,n).
$$

3. With `1` denoting the constant function with value `1` on `Gn(g,0)`, both

$$
\operatorname{hc}(0,a,1,\alpha,a)=\alpha
\quad\text{and}\quad
\operatorname{hc}(a,0,\alpha,1,a)=\alpha
$$

hold.

The conclusion is a right-associated conjunction: the first implication, then the second implication, then the pair of the two identity equalities.

Proof: introduce `g`, its primality assumption, `a,b,c,n,α,β,γ`, and the three class-function hypotheses. The first conjunct is exactly the reference result `GlobalTheory.GLm.HcAssoc.hc_assoc`, applied to `g,a,b,c,n,α,β,γ` and the class hypotheses; it yields the stated associativity implication. The second conjunct is exactly the reference result `GlobalTheory.HCComm.main`, applied to `g,a,b,n,α,β` and the class hypotheses; it yields the stated commutativity implication. The final pair consists of D8, `hc_one_left`, and D9, `hc_one_right`, applied to `a,α` and the class hypothesis on `α`.
