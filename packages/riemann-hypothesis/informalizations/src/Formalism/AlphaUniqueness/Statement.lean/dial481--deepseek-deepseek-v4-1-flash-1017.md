---
module: "src/Formalism/AlphaUniqueness/Statement.lean"
declarations: ["Formalism.K.polar", "Formalism.K.IsUQuad", "Formalism.K.Nondeg", "Formalism.K.prim", "Formalism.K.DetSign"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "334ab897b8c487cdb1ebb2d6472aed2b1826adc2087fabfc280d7886ae520662", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 2, "verified": 5, "wrong": 6}
---

# Setting

The module is in the namespace `Formalism.K` and in a `noncomputable section`. It opens `Finset`, so the finite ranges used below are `Finset.range` and `Finset.Ico`. The scalar fields are the complex numbers `ℂ` and the reals `ℝ`; the modular target in the last declarations is `ZMod 2`.

All declarations are definitions or a structure; the module contains no theorems or instances. In particular, D6–D9 and D11–D13 define propositions rather than prove them. A type binder written `Type*` below is universe-polymorphic; a binder written `Type` means `Type 0`, i.e. it is restricted to the lowest universe.

## D1. `Formalism.K.polar`

Let `M` be a universe-polymorphic type with an additive commutative group structure. This declaration defines, for an explicit function `Q : M → ℂ` and explicit elements `x y : M`, the complex number

$$
\operatorname{polar}(Q,x,y)=Q(x+y)\,\overline{Q(x)}\,\overline{Q(y)},
$$

where the bar denotes complex conjugation. The parameters `Q`, `x`, `y` are explicit; `M` and its additive commutative group structure are implicit.

## D2. `Formalism.K.IsUQuad`

Let `M` be a universe-polymorphic type with an additive commutative group structure. For an explicit function `Q : M → ℂ`, `IsUQuad Q` is a structure in `Prop` with the following fields, in order:

1. `norm_eq`: for every `x : M`, the complex norm of `Q x` equals `1` as a real number.
2. `neg`: for every `x : M`, `Q(-x) = Q(x)`.
3. `polar_add`: for all `x x' y : M`,

$$
\operatorname{polar}(Q,x+x',y)=\operatorname{polar}(Q,x,y)\operatorname{polar}(Q,x',y).
$$

The parameter `Q` is explicit; `M` and its additive commutative group structure are implicit. A term of this structure is a proof that all three fields hold.

## D3. `Formalism.K.Nondeg`

Let `M` be a universe-polymorphic type with an additive commutative group structure. For an explicit function `Q : M → ℂ`, the proposition `Nondeg Q` is defined by

$$
\forall y:M,\quad \bigl(\forall x:M,\ \operatorname{polar}(Q,x,y)=1\bigr)\longrightarrow y=0.
$$

Thus `Nondeg Q` says that the only element `y` for which every `polar(Q,x,y)` equals `1` is `y=0`. The parameter `Q` is explicit; `M` and its additive commutative group structure are implicit.

## D4. `Formalism.K.gsum`

Let `M` be a universe-polymorphic type with an additive commutative group structure and a finite-type instance. For an explicit function `Q : M → ℂ`, the definition is

$$
\operatorname{gsum}(Q)=\sum_{x:M} Q(x),
$$

the finite sum of all values of `Q`, as a complex number. The parameter `Q` is explicit; `M`, its additive commutative group structure, and the finite-type instance are implicit.

## D5. `Formalism.K.prim`

Let `M` be a universe-polymorphic type with an additive commutative group structure. For an explicit natural number `p`, `prim p` is the additive subgroup of `M` whose underlying set is

$$
\{\,x:M \mid \exists k:\mathbb N,\ p^k\cdot x=0\,\}.
$$

Here `p^k · x` is the natural scalar multiplication in the additive group `M`.

The additive-subgroup structure is given as follows. Zero belongs because one may take `k=0`. If `x` and `y` belong with witnesses `a` and `b`, then `x+y` belongs with witness `a+b`, using `p^{a+b}·x=0` and `p^{a+b}·y=0`. If `x` belongs with witness `k`, then `-x` belongs with the same witness `k`, since `p^k·(-x)=-(p^k·x)=0`. The parameter `p` is explicit; `M` and its additive commutative group structure are implicit.

## D6. `Formalism.K.GaussAbs`

`GaussAbs` is the proposition asserting the following. For every type `M` in `Type` (so `M : Type 0`) with an additive commutative group structure and a finite-type instance, and for every `Q : M → ℂ`, if `IsUQuad Q` holds, then

$$
\operatorname{Nondeg}(Q)
\iff
\|\operatorname{gsum} Q\|^2 = (\#M:\mathbb R),
$$

where `#M` is `Fintype.card M`, the norm is the complex norm, and the square is taken in `ℝ`. The quantified variables `M` and `Q` are explicit in the proposition; the additive commutative group and finite-type instances are implicit. This declaration only defines the proposition; it does not prove it.

## D7. `Formalism.K.QuadraticGaussSumSign`

`QuadraticGaussSumSign` is the proposition asserting the following. For every type `M` in `Type` (so `M : Type 0`) with an additive commutative group structure and a finite-type instance, every `Q : M → ℂ`, every `l : ℕ`, and every additive endomorphism `σ : AddMonoid.End M`, suppose:

1. `l` is prime;
2. `l % 4 = 1`;
3. `IsUQuad Q`;
4. `Nondeg Q`;
5. for every `x : M`, `Q(σ x)=Q x`;
6. for every `x : M`,

$$
\sum_{i=0}^{l-1} σ^i(x)=0;
$$

7. for every prime `p : ℕ` with `p ≠ l`, the natural cardinality of the subgroup `prim p` of `M`, considered as a type, is a square.

Then

$$
(\operatorname{gsum} Q)^2=(\#M:\mathbb C).
$$

Here `σ^i` denotes the `i`-fold iterate of the additive endomorphism `σ`, and `#M` is `Fintype.card M` cast to `ℂ`. The quantifiers over `M`, `Q`, `l`, and `σ` are explicit; the additive commutative group and finite-type instances are implicit. This declaration only defines the proposition.

## D8. `Formalism.K.DetSign`

`DetSign` is the proposition asserting the following. For every type `S` in `Type` (so `S : Type 0`) with a finite-type instance, every `n : ℕ`, and every function

$$
\gamma : S \to \operatorname{Matrix}(\operatorname{Fin} n,\operatorname{Fin} n,\mathbb C),
$$

suppose:

1. for every `k : S`, `γ(k)` belongs to the unitary group `Matrix.unitaryGroup (Fin n) ℂ`;
2. for every `k : S`, the determinant of `1 - γ(k)^{-1}` is nonzero.

Then

$$
\left(
\frac{
\left(\left\|\prod_{k\in S}\det(1-\gamma(k)^{-1})\right\|:\mathbb R\right):\mathbb C
}{
\prod_{k\in S}\det(1-\gamma(k)^{-1})
}
\right)^2
=
(-1)^{n\cdot \#S}\prod_{k\in S}\det(\gamma(k)),
$$

where `1` denotes the identity matrix, `det` is the determinant, the norm is the complex norm of the complex product, and `#S` is `Fintype.card S`. The quantifiers over `S`, `n`, and `γ` are explicit; the finite-type instance is implicit. This declaration only defines the proposition.

## D9. `Formalism.K.SquareClassUnitaryProduct`

`SquareClassUnitaryProduct` is the proposition asserting the following. For every type `S` in `Type` (so `S : Type 0`) with a finite-type instance, every `n : ℕ`, and every function

$$
\gamma : S \to \operatorname{Matrix}(\operatorname{Fin} n,\operatorname{Fin} n,\mathbb C),
$$

suppose:

1. for every `k : S`, `γ(k)` belongs to the unitary group `Matrix.unitaryGroup (Fin n) ℂ`;
2. for every `k : S`, the determinant of `1 - γ(k)^{-1}` is nonzero;
3. `Fintype.card S` is even.

Then for every type `M` in `Type` (so `M : Type 0`) with an additive commutative group structure and a finite-type instance, every `Q : M → ℂ`, every `l : ℕ`, and every additive endomorphism `σ : AddMonoid.End M`, suppose:

4. `l` is prime;
5. `l % 4 = 1`;
6. `IsUQuad Q`;
7. `Nondeg Q`;
8. for every `x : M`, `Q(σ x)=Q x`;
9. for every `x : M`,

$$
\sum_{i=0}^{l-1} σ^i(x)=0;
$$

10. for every prime `p : ℕ` with `p ≠ l`, the natural cardinality of the subgroup `prim p` of `M` is a square.

Then

$$
\left(
\frac{
\left(\left\|\prod_{k\in S}\det(1-\gamma(k)^{-1})\right\|:\mathbb R\right):\mathbb C
}{
\prod_{k\in S}\det(1-\gamma(k)^{-1})
}
\cdot
\frac{\operatorname{gsum} Q}{\left(\sqrt{\#M}:\mathbb R\right):\mathbb C}
\right)^2
=
\prod_{k\in S}\det(\gamma(k)),
$$

where `#M` is `Fintype.card M`, the square root is the real square root, and the whole left side is squared in `ℂ`. The quantifiers over `S`, `n`, `γ`, `M`, `Q`, `l`, and `σ` are explicit; the finite-type and additive commutative group instances are implicit. This declaration only defines the proposition.

## D10. `Formalism.K.qRef`

Let `L` be a universe-polymorphic type with an additive commutative group structure. Let

$$
\psi : L \to L \to \operatorname{ZMod} 2
$$

be an additive map in each variable, let `σ : AddMonoid.End L` be an additive endomorphism, let `l : ℕ`, and let `x : L`. The definition is

$$
\operatorname{qRef}(\psi,\sigma,l,x)
=
\sum_{i=0}^{l-1}\ \sum_{j=i+1}^{l-1}
\psi\bigl(σ^i(x),\,σ^j(x)\bigr)
\quad\in\quad \operatorname{ZMod} 2.
$$

Equivalently, it is the sum over all pairs of natural numbers `i < j` with `j < l`. The parameters `ψ`, `σ`, `l`, and `x` are explicit; `L` and its additive commutative group structure are implicit.

## D11. `Formalism.K.AlphaRefine`

`AlphaRefine` is the proposition asserting the following. For every type `L` in `Type` (so `L : Type 0`) with an additive commutative group structure, every additive-in-each-variable map

$$
\psi : L \to L \to \operatorname{ZMod} 2,
$$

every additive endomorphism `σ : AddMonoid.End L`, and every `l : ℕ`, suppose:

1. `l` is odd;
2. for every `x : L`, `ψ(x,x)=0`;
3. for all `x y : L`, `ψ(σ x, σ y)=ψ(x,y)`;
4. for every `x : L`,

$$
\sum_{i=0}^{l-1} σ^i(x)=0.
$$

Then both of the following hold:

1. for all `x y : L`,

$$
\operatorname{qRef}(\psi,\sigma,l,x+y)
=
\operatorname{qRef}(\psi,\sigma,l,x)
+
\operatorname{qRef}(\psi,\sigma,l,y)
+
\psi(x,y);
$$

2. for every `x : L`,

$$
\operatorname{qRef}(\psi,\sigma,l,\sigma x)
=
\operatorname{qRef}(\psi,\sigma,l,x).
$$

All additions are in `ZMod 2`. The quantifiers over `L`, `ψ`, `σ`, and `l` are explicit; the additive commutative group instance is implicit. This declaration only defines the proposition.

## D12. `Formalism.K.AlphaUnique`

`AlphaUnique` is the proposition asserting the following. For every type `L` in `Type` (so `L : Type 0`) with an additive commutative group structure, every additive-in-each-variable map

$$
\psi : L \to L \to \operatorname{ZMod} 2,
$$

every additive endomorphism `σ : AddMonoid.End L`, and every `l : ℕ`, suppose:

1. `l` is odd;
2. for every `x : L`, `ψ(x,x)=0`;
3. for all `x y : L`, `ψ(σ x, σ y)=ψ(x,y)`;
4. for every `x : L`,

$$
\sum_{i=0}^{l-1} σ^i(x)=0.
$$

Then for every function `q' : L → ZMod 2`, if

5. for all `x y : L`,

$$
q'(x+y)=q'(x)+q'(y)+\psi(x,y),
$$

and
6. for every `x : L`, `q'(σ x)=q'(x)`,

then

$$
q'=\operatorname{qRef}(\psi,\sigma,l)
$$

as functions `L → ZMod 2`. The quantifiers over `L`, `ψ`, `σ`, and `l` are explicit; the additive commutative group instance is implicit. This declaration only defines the proposition.

## D13. `Formalism.K.AlphaInv`

`AlphaInv` is the proposition asserting the following. For every type `L` in `Type` (so `L : Type 0`) with an additive commutative group structure, every additive-in-each-variable map

$$
\psi : L \to L \to \operatorname{ZMod} 2,
$$

every additive endomorphism `σ : AddMonoid.End L`, and every `l : ℕ`, suppose:

1. `l` is odd;
2. for every `x : L`, `ψ(x,x)=0`;
3. for all `x y : L`, `ψ(σ x, σ y)=ψ(x,y)`;
4. for every `x : L`,

$$
\sum_{i=0}^{l-1} σ^i(x)=0.
$$

Then for every additive endomorphism `γ : AddMonoid.End L`, if

5. for every `x : L`, `γ(σ x)=σ(γ x)`,
and
6. for all `x y : L`, `ψ(γ x, γ y)=ψ(x,y)`,

then for every `x : L`,

$$
\operatorname{qRef}(\psi,\sigma,l,\gamma x)
=
\operatorname{qRef}(\psi,\sigma,l,x).
$$

The quantifiers over `L`, `ψ`, `σ`, and `l` are explicit; the additive commutative group instance is implicit. This declaration only defines the proposition.
