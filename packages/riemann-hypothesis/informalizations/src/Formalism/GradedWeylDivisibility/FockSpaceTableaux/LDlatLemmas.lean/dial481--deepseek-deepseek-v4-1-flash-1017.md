---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LDlatLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.ldlat_rowAct_one", "Formalism.GradedWeylDivisibility.ldlat_rowAct_inv_left", "Formalism.GradedWeylDivisibility.ldlat_rowAct_inv_right", "Formalism.GradedWeylDivisibility.ldlat_map_bidet", "Formalism.GradedWeylDivisibility.ldlat_isWH_map", "Formalism.GradedWeylDivisibility.ldlat_linInd_field", "Formalism.GradedWeylDivisibility.ldlat_linInd_base"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "459ab9bfc90e9f9c0d1bb6b66f0aaab55a828fd2f17bde51c23789029f8d573b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`, opens `MvPolynomial`, and lies in a `noncomputable` section. It introduces no new definitions, structures, or classes; it contains only the seven lemmas/theorems listed below. There are no module-wide mathematical variables: each declaration introduces its own parameters, which are recorded in its section.

Throughout, $R[X_{a,s}:a\in\mathrm{Fin}\,k,\ s\in\mathrm{Fin}\,n]$ denotes the polynomial ring
$\mathrm{MvPolynomial}(\mathrm{Fin}\,k\times \mathrm{Fin}\,n,R)$. The notation $\operatorname{map}(\varphi)$ denotes the coefficient-change map on multivariate polynomials induced by a ring homomorphism $\varphi$. The names `rowAct`, `RowActMul`, `bideterminant`, `initMinor`, and `IsWeightedHomogeneous` have the meanings given in the reference material.

Universe information: in D1, $R$ is universe-polymorphic (`Type*`). In D2 and D3, the field $K$ lies in `Type`, i.e. universe $0$, rather than in an arbitrary universe. In D4–D7 the type variables $R,S,F,K,\sigma,\iota,M$ are universe-polymorphic (`Type*`), except where otherwise stated.

## D1. `Formalism.GradedWeylDivisibility.ldlat_rowAct_one`

Let $R$ be a commutative ring, and let $k,n\in\mathbb N$. Let $1$ be the identity $k\times k$ matrix over $R$. Then

$$
\operatorname{rowAct}_R^{(k,n)}(1)
=
\operatorname{id}_{R[X_{a,s}:a\in\mathrm{Fin}\,k,\ s\in\mathrm{Fin}\,n]}
$$

as $R$-algebra endomorphisms of the polynomial ring.

Proof: Extensionality for algebra homomorphisms from a multivariate polynomial ring reduces the claim to checking it on each variable $X_v$, where $v=(a,s)\in \mathrm{Fin}\,k\times\mathrm{Fin}\,n$. By the defining formula for `rowAct`, the image of $X_{a,s}$ under the identity matrix is the sum over $b\in\mathrm{Fin}\,k$ of the coefficient $1_{a,b}$ times $X_{b,s}$. Since $1_{a,b}=0$ for $b\ne a$, the sum reduces to the single term $X_{a,s}$. The identity algebra homomorphism also fixes $X_{a,s}$. Thus the two algebra homomorphisms agree on all variables. The proof uses `MvPolynomial.algHom_ext`, the defining action of `rowAct`, `Finset.sum_eq_single`, and `Matrix.one_apply_ne`.

## D2. `Formalism.GradedWeylDivisibility.ldlat_rowAct_inv_left`

Assume `RowActMul`. Let $K$ be a field in `Type` (universe $0$), let $k,n\in\mathbb N$, let $g$ be a $k\times k$ matrix over $K$, and assume that $\det g$ is a unit. For every polynomial

$$
x\in K[X_{a,s}:a\in\mathrm{Fin}\,k,\ s\in\mathrm{Fin}\,n],
$$

one has

$$
\operatorname{rowAct}_K^{(k,n)}(g)\bigl(\operatorname{rowAct}_K^{(k,n)}(g^{-1})(x)\bigr)=x.
$$

Proof: View the left-hand side as the value at $x$ of the composite algebra homomorphism
$\operatorname{rowAct}_K(g)\circ \operatorname{rowAct}_K(g^{-1})$. The assumption `RowActMul`, applied to the matrices $g$ and $g^{-1}$, identifies this composite with
$\operatorname{rowAct}_K(g^{-1}g)$. Since $\det g$ is a unit, `Matrix.nonsing_inv_mul` gives $g^{-1}g=1$. Then D1 identifies $\operatorname{rowAct}_K(1)$ with the identity algebra homomorphism, so the value at $x$ is $x$.

## D3. `Formalism.GradedWeylDivisibility.ldlat_rowAct_inv_right`

Assume `RowActMul`. Let $K$ be a field in `Type` (universe $0$), let $k,n\in\mathbb N$, let $g$ be a $k\times k$ matrix over $K$, and assume that $\det g$ is a unit. For every polynomial

$$
x\in K[X_{a,s}:a\in\mathrm{Fin}\,k,\ s\in\mathrm{Fin}\,n],
$$

one has

$$
\operatorname{rowAct}_K^{(k,n)}(g^{-1})\bigl(\operatorname{rowAct}_K^{(k,n)}(g)(x)\bigr)=x.
$$

Proof: This is the same argument as D2 with the roles of $g$ and $g^{-1}$ reversed. The composite
$\operatorname{rowAct}_K(g^{-1})\circ \operatorname{rowAct}_K(g)$ is identified by `RowActMul` with
$\operatorname{rowAct}_K(g g^{-1})$. Since $\det g$ is a unit, `Matrix.mul_nonsing_inv` gives $g g^{-1}=1$. D1 then identifies the resulting map with the identity, proving the claim.

## D4. `Formalism.GradedWeylDivisibility.ldlat_map_bidet`

Let $R$ and $S$ be commutative rings, and let $\varphi:R\to S$ be a unital ring homomorphism. Let $r,n,K\in\mathbb N$, let $sz:\mathrm{Fin}\,K\to\mathbb N$, let $hsz$ be a proof that $sz(k)\le n$ for every $k\in\mathrm{Fin}\,K$, and let

$$
I:\prod_{k\in\mathrm{Fin}\,K}\mathrm{Fin}(sz(k))\to \mathrm{Fin}\,r.
$$

Then

$$
\operatorname{map}(\varphi)\bigl(\operatorname{bideterminant}_R(sz,hsz,I)\bigr)
=
\operatorname{bideterminant}_S(sz,hsz,I).
$$

Proof: The definition of `bideterminant` expresses it as a finite product over $k\in\mathrm{Fin}\,K$ of the minors `initMinor`. The coefficient-change map commutes with finite products, so it suffices to compare each factor. Each `initMinor` is a determinant of a matrix whose entries are variables $X_{(I(k,p),q)}$. The coefficient-change map commutes with determinants by `RingHom.map_det`; on each variable entry it fixes the variable and sends the coefficient $1\in R$ to $1\in S$. Hence the image of each minor over $R$ is the corresponding minor over $S$. Multiplying these equalities over all $k$ gives the claimed equality.

## D5. `Formalism.GradedWeylDivisibility.ldlat_isWH_map`

Let $R$ and $S$ be commutative rings, and let $\varphi:R\to S$ be a unital ring homomorphism. Let $\sigma$ and $M$ be types, with $M$ an additive commutative monoid. Let $w:\sigma\to M$, let $f\in R[X_\sigma]$, and let $\mu\in M$. If $f$ is weighted homogeneous with weight $\mu$ for the weight function $w$, then the coefficient-extension $\operatorname{map}(\varphi)(f)\in S[X_\sigma]$ is also weighted homogeneous with the same weight function $w$ and the same weight $\mu$:

$$
\operatorname{IsWeightedHomogeneous}(w,f,\mu)
\implies
\operatorname{IsWeightedHomogeneous}(w,\operatorname{map}(\varphi)(f),\mu).
$$

Proof: Take a monomial $m$ whose coefficient in $\operatorname{map}(\varphi)(f)$ is nonzero. The coefficient of $\operatorname{map}(\varphi)(f)$ at $m$ is $\varphi$ applied to the coefficient of $f$ at $m$, by `coeff_map`. If the coefficient of $f$ at $m$ were zero, then its image under $\varphi$ would also be zero, contradicting the choice of $m$. Hence the coefficient of $f$ at $m$ is nonzero. The weighted homogeneity of $f$ now gives that the weighted degree of $m$ is $\mu$. Thus every monomial appearing in $\operatorname{map}(\varphi)(f)$ has weighted degree $\mu$, as required.

## D6. `Formalism.GradedWeylDivisibility.ldlat_linInd_field`

Let $F$ and $K$ be fields with an algebra structure $F\to K$. Let $\sigma$ and $\iota$ be types, and let $v:\iota\to F[X_\sigma]$ be a family of multivariate polynomials over $F$. If $v$ is linearly independent over $F$, then the coefficient-extended family

$$
i\mapsto \operatorname{map}(\operatorname{algebraMap}_{F\to K})(v_i)
$$

is linearly independent over $K$.

Proof: Use the characterization `linearIndependent_iff'`: suppose a finite subset $s$ of $\iota$ and coefficients $c_i\in K$ satisfy

$$
\sum_{i\in s} c_i\cdot \operatorname{map}(\operatorname{algebraMap}_{F\to K})(v_i)=0
$$

in $K[X_\sigma]$. We must show every $c_i=0$. Choose an $F$-basis $B$ of $K$. It is enough to show that every coordinate $B.\mathrm{repr}(c_i)(j)$ is zero.

Fix a basis coordinate $j$. Taking the coefficient of an arbitrary monomial $m$ in the displayed relation and then applying the $F$-linear coordinate functional $B.\mathrm{repr}(-)(j)$ gives

$$
\sum_{i\in s} B.\mathrm{repr}(c_i)(j)\cdot \operatorname{coeff}(v_i,m)=0
$$

for every monomial $m$. Therefore

$$
\sum_{i\in s} B.\mathrm{repr}(c_i)(j)\cdot v_i=0
$$

in $F[X_\sigma]$. Since $v$ is linearly independent over $F$, all scalars $B.\mathrm{repr}(c_i)(j)$ vanish for $i\in s$. As this holds for every basis coordinate $j$, every $c_i$ is zero. This proves $K$-linear independence.

## D7. `Formalism.GradedWeylDivisibility.ldlat_linInd_base`

Let $R$ be a commutative domain, let $K$ be a field, and let $K$ be an $R$-algebra such that the structure map $\operatorname{algebraMap}_{R\to K}$ is injective. Let $\sigma$ and $\iota$ be types, and let $b:\iota\to R[X_\sigma]$ be a family of multivariate polynomials over $R$. If $b$ is linearly independent over $R$, then the coefficient-extended family

$$
i\mapsto \operatorname{map}(\operatorname{algebraMap}_{R\to K})(b_i)
$$

is linearly independent over $K$.

Proof: Let $F=\operatorname{FractionRing}(R)$. Since $\operatorname{algebraMap}_{R\to K}$ is injective, the fraction-field universal property, via `IsFractionRing.lift`, gives an algebra structure $F\to K$ compatible with the maps from $R$.

First, map $b$ along $R\to F$. Because $R\to F$ is injective, the induced map on polynomial rings has trivial kernel. Hence linear independence of $b$ over $R$ is preserved under this coefficient extension, giving that the family $\operatorname{map}(R\to F)(b_i)$ is $R$-linearly independent. By `LinearIndependent.iff_fractionRing`, this family is linearly independent over the fraction field $F$.

Next apply D6 to the field extension $F\to K$. This gives that the double coefficient extension

$$
\operatorname{map}(F\to K)\bigl(\operatorname{map}(R\to F)(b_i)\bigr)
$$

is linearly independent over $K$. Finally, the composite of the algebra maps $R\to F\to K$ is the original map $R\to K$: this is the compatibility of the fraction-field lift, expressed by `IsFractionRing.lift_algebraMap`. Using functoriality of polynomial coefficient extension, the double extension is exactly

$$
\operatorname{map}(\operatorname{algebraMap}_{R\to K})(b_i).
$$

Therefore the desired family is linearly independent over $K$.
