---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/HeckeAssoc.lean"
declarations: ["Formalism.UG.P.out_smul_out", "Formalism.UG.P.conv_assoc", "Formalism.UG.P.hecke_assoc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "250cc55e0ae11bf6acfccac4820dd05aa5baadb6e7c1c1dfb218e22ff7c2d41e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.UG.P`, with `Formalism.UG` opened. Throughout, there is an ambient type `G` in `Type` with a group structure, and an explicit subgroup `K` of `G`. The quotient `G ⧸ K` is the quotient of `G` by the subgroup `K`, equipped with the left action of `G`; for a quotient element `z : G ⧸ K`, the notation `z.out` denotes the chosen representative in `G`, and `h • z` denotes the left action of `h : G` on `z`.

All types appearing in the signatures are Lean `Type` (i.e. `Type 0`), not universe-polymorphic. The module uses the reference declarations `Formalism.UG.conv`, `Formalism.UG.IsCommensurated`, `Formalism.UG.IsBiInv`, `Formalism.UG.FinDosetSupp`, `Formalism.UG.Hecke`, and `Formalism.UG.HeckeAssoc`, as well as `Formalism.UG.P.finite_supp_translate` and `Formalism.UG.P.finite_supp_inv`. The section is noncomputable, so the proofs may use classical choice.

## D1. `Formalism.UG.P.out_smul_out`

Let `G` be a group in `Type`, let `K` be a subgroup of `G`, let `h : G`, and let `z : G ⧸ K`. Then there exists an element `c : K` such that, after coercing `c` to `G`,

$$
(h \cdot z).\mathrm{out} = h \cdot z.\mathrm{out} \cdot c .
$$

Here `h · z` is the left action of `h` on the coset `z`, and `.out` is the chosen representative of a coset.

Proof: Apply `QuotientGroup.mk_out_eq_mul` to the element `h * z.out`. This gives an element `c : K` such that the chosen representative of the coset of `h * z.out` is `h * z.out * c`. Next, using `QuotientGroup.out_eq'` for `z`, the left action `h • z` is equal to the coset of `h * z.out`. Combining these two facts gives the required representative formula.

## D2. `Formalism.UG.P.conv_assoc`

Let `G` be a group in `Type`, let `K` be a subgroup of `G`, and assume that `K` is commensurated, i.e. assume `hK : Formalism.UG.IsCommensurated K`. Let `k` be a commutative ring in `Type`. Let

$$
f_1, f_2, f_3 : G \to k
$$

be functions. Assume, in order:

1. `h₁ : Formalism.UG.FinDosetSupp K f₁`;
2. `h₂ : Formalism.UG.IsBiInv K f₂`;
3. `h₃ : Formalism.UG.IsBiInv K f₃`;
4. `h₃' : Formalism.UG.FinDosetSupp K f₃`.

Then

$$
\operatorname{conv}_K(\operatorname{conv}_K(f_1,f_2), f_3)
=
\operatorname{conv}_K(f_1, \operatorname{conv}_K(f_2,f_3)),
$$

where `Formalism.UG.conv K` is the convolution operation. This is an equality of functions `G → k`; equivalently, it holds pointwise for every `g : G`.

The parameters are ordered as: the implicit group `G`, its group structure, the explicit subgroup `K`, the explicit commensuration assumption `hK`, the implicit commutative ring `k`, its commutative ring structure, the explicit functions `f₁,f₂,f₃`, and the explicit assumptions `h₁,h₂,h₃,h₃'`. No finite-support assumption is made for `f₂`, and no bi-invariance assumption is made for `f₁`.

Proof outline:

Fix an arbitrary element `g : G` and prove the two sides are equal at `g`.

First use `Formalism.UG.P.finite_supp_translate` for `f₁` and `h₁` with translation element `1`. This gives a finite set `A` of cosets in `G ⧸ K` such that every coset `x` outside `A` satisfies `f₁(x.out) = 0`. Next use `Formalism.UG.P.finite_supp_inv` for `f₃`, `h₃'`, and the fixed element `g`. This gives a finite set `B` of cosets in `G ⧸ K` such that every coset `y` outside `B` satisfies

$$
f_3(y.\mathrm{out}^{-1} \cdot g) = 0.
$$

The proof then establishes a representative-change identity. For any cosets `x,z : G ⧸ K`, applying D1 to `h = x.out` and `z` gives an element `c : K` with

$$
(x.\mathrm{out} \cdot z).\mathrm{out}
=
x.\mathrm{out} \cdot z.\mathrm{out} \cdot c.
$$

Using this equality and the bi-invariance hypotheses `h₂` for `f₂` and `h₃` for `f₃`, one obtains

$$
f_2(z.\mathrm{out})\, f_3(z.\mathrm{out}^{-1}(x.\mathrm{out}^{-1}g))
=
f_2(x.\mathrm{out}^{-1}(x.\mathrm{out}\cdot z).\mathrm{out})
\, f_3((x.\mathrm{out}\cdot z).\mathrm{out}^{-1}g).
$$

Next, for each fixed coset `x`, the value

$$
\operatorname{conv}_K(f_2,f_3)(x.\mathrm{out}^{-1}g)
$$

is rewritten using the preceding identity. Reindexing the finite sum along the permutation of `G ⧸ K` given by left multiplication by `x.out`, and then restricting to the finite set `B` using the vanishing property of `f₃`, gives

$$
\operatorname{conv}_K(f_2,f_3)(x.\mathrm{out}^{-1}g)
=
\sum_{y \in B}
f_2(x.\mathrm{out}^{-1}y.\mathrm{out})
\,
f_3(y.\mathrm{out}^{-1}g).
$$

Using this formula, the left-hand side at `g` is computed as

$$
\sum_{y \in B}
\left(
\sum_{x \in A}
f_1(x.\mathrm{out}) f_2(x.\mathrm{out}^{-1}y.\mathrm{out})
\right)
f_3(y.\mathrm{out}^{-1}g),
$$

which, after restricting the inner sum to `A` and distributing multiplication, becomes

$$
\sum_{y \in B}\sum_{x \in A}
f_1(x.\mathrm{out})\,
f_2(x.\mathrm{out}^{-1}y.\mathrm{out})\,
f_3(y.\mathrm{out}^{-1}g).
$$

Similarly, the right-hand side at `g` is computed as

$$
\sum_{x \in A}
f_1(x.\mathrm{out})
\,
\operatorname{conv}_K(f_2,f_3)(x.\mathrm{out}^{-1}g),
$$

and substituting the previously obtained formula for the inner convolution gives

$$
\sum_{x \in A}\sum_{y \in B}
f_1(x.\mathrm{out})\,
f_2(x.\mathrm{out}^{-1}y.\mathrm{out})\,
f_3(y.\mathrm{out}^{-1}g).
$$

Finally, the two finite double sums are equal by commutativity of finite summation, i.e. by interchanging the order of summation. Since `g` was arbitrary, the two functions are equal.

## D3. `Formalism.UG.P.hecke_assoc`

This declaration is a theorem whose statement is exactly the proposition `Formalism.UG.HeckeAssoc`. Expanded, it says:

For every type `G` in `Type` with a group structure, every subgroup `K` of `G`, every type `k` in `Type` with a commutative ring structure, if `K` is commensurated, then for every

$$
f_1, f_2, f_3 \in \operatorname{Hecke}_k(K),
$$

one has

$$
\operatorname{conv}_K(\operatorname{conv}_K(f_1,f_2), f_3)
=
\operatorname{conv}_K(f_1, \operatorname{conv}_K(f_2,f_3)).
$$

Equivalently, using the definition of `Formalism.UG.Hecke`, the assumptions are that each `f_i : G → k` is bi-invariant under `K` and has finite double-coset support, and the conclusion is associativity of the convolution `Formalism.UG.conv K` on these Hecke functions.

Proof: Introduce arbitrary `G`, `K`, `k`, the commensuration hypothesis `hK`, and functions `f₁,f₂,f₃` with membership proofs in `Hecke k K`. Membership in `Hecke` gives, for each `f_i`, both bi-invariance under `K` and finite double-coset support. The proof then applies D2, `Formalism.UG.P.conv_assoc`, using the commensuration hypothesis `hK`, the finite-support assumption for `f₁`, the bi-invariance assumption for `f₂`, the bi-invariance assumption for `f₃`, and the finite-support assumption for `f₃`. The bi-invariance of `f₁` and the finite-support assumption for `f₂` are not needed by `conv_assoc`. This proves the required associativity statement for `Formalism.UG.HeckeAssoc`.
