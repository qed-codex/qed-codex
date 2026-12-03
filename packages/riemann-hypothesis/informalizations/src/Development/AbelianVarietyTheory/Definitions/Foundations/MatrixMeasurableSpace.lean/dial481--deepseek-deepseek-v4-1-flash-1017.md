---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/MatrixMeasurableSpace.lean"
declarations: ["GlobalTheory.SplitWeil.IsSmoothRep", "GlobalTheory.SplitWeil.matrixMeasurableSpace"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "71d70c06f222009481d8bccf55983e8ac8f909547b420e0468576580e560c27f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 1, "verified": 2, "wrong": 13}
---

# Setting

The module is in the namespace `GlobalTheory.SplitWeil` and in a `noncomputable` section, so all definitions below are noncomputable. It opens the namespaces `MeasureTheory`, `ValuativeRel`, and `Matrix`, and opens the scoped notations `NNReal` and `ENNReal`.

All type parameters written as `Type*` are universe-polymorphic; none is forced to lie in `Type` rather than an arbitrary universe. The notation $k^\times$ denotes the units of $k$, $\mathbb C^\times$ the units of $\mathbb C$, and `Circle` the circle group. The notation $\mathcal O[k]$ denotes the ring of integers of $k$, $\mathfrak k[k]$ the residue field of $k$, and `valuation k` the valuation on $k$.

For declarations D3–D10, $k$ is an ambient type with the assumptions that it is a field, has a `ValuativeRel`, has a topological space structure, and is a nonarchimedean local field. For D3–D6 this $k$ is an explicit parameter; from D7 onward it is implicit. For D12–D16, $k$ is implicit and additionally carries a measurable space structure and a Borel space structure. D1, D2, and D11 do not depend on $k$.

## D1. `GlobalTheory.SplitWeil.SB`

For an explicit type $X$ with an implicit topological-space structure, `SB X` is the complex submodule of the function space $X\to\mathbb C$ whose carrier is the set of all functions $f:X\to\mathbb C$ such that $f$ is locally constant and has compact support, i.e. the closure of its support $\{x\mid f(x)\ne 0\}$ is compact.

The submodule structure is inherited from pointwise addition and pointwise complex scalar multiplication on $X\to\mathbb C$. The closure conditions are: the sum of two locally constant compactly supported functions is locally constant and compactly supported; the zero function is locally constant and compactly supported; and for $c\in\mathbb C$, the pointwise scalar multiple $c f$ is locally constant and has compact support, since its support is contained in that of $f$ (or is empty when $c=0$).

## D2. `GlobalTheory.SplitWeil.IsSmoothRep`

For implicit types $G$ and $V$, with assumptions that $G$ is a group with a topology, $V$ is an additive commutative group, and $V$ is a complex module, and for an explicit complex representation $\rho:\operatorname{Representation}_{\mathbb C}(G,V)$, the proposition `IsSmoothRep ρ` is defined by

$$
\forall v\in V,\quad \{g\in G\mid \rho(g)v=v\}\text{ is open in }G.
$$

Thus the property is exactly that every fixed-point stabilizer set is open. No continuity or further smoothness condition is included in the definition.

## D3. `GlobalTheory.SplitWeil.nabs`

For the ambient explicit field $k$ and an element $x\in k^\times$, `nabs k x` is the real number obtained by coercing the nonnegative real number `distribHaarChar k x` from $\mathbb R_{\ge 0}$ to $\mathbb R$:

$$
\operatorname{nabs}_k(x)=\bigl(\operatorname{distribHaarChar}_k(x):\mathbb R_{\ge0}\bigr)\in\mathbb R.
$$

## D4. `GlobalTheory.SplitWeil.resCard`

For the ambient field $k$, `resCard k` is the natural number

$$
\operatorname{Nat.card}(\mathfrak k[k]),
$$

i.e. the natural-number cardinality of the residue field $\mathfrak k[k]$ of $k$.

## D5. `GlobalTheory.SplitWeil.KO`

For an explicit finite type $n$ with decidable equality, `KO n` is the subgroup of $\operatorname{GL}_n(k)$ defined as the range of the map

$$
\operatorname{GL}_n(\mathcal O[k])\longrightarrow \operatorname{GL}_n(k)
$$

induced by the algebra map $\mathcal O[k]\to k$. Thus it is the subgroup of general linear matrices over $k$ that are images of invertible matrices over the ring of integers $\mathcal O[k]$.

## D6. `GlobalTheory.SplitWeil.KOne`

For an explicit finite type $n$ with decidable equality, `KOne n` is the subgroup of $\operatorname{GL}_n(k)$ obtained as follows. First take the kernel of the reduction map

$$
\operatorname{GL}_n(\mathcal O[k])\longrightarrow \operatorname{GL}_n(\mathfrak k[k])
$$

induced by the residue map $\mathcal O[k]\to \mathfrak k[k]$. Then map this kernel into $\operatorname{GL}_n(k)$ via the map induced by $\mathcal O[k]\to k$. Equivalently, it is the image in $\operatorname{GL}_n(k)$ of those invertible matrices over $\mathcal O[k]$ whose reduction modulo the maximal ideal is the identity matrix.

## D7. `GlobalTheory.SplitWeil.HasConductor`

For the implicit field $k$, an explicit additive character $\psi:k\to \mathrm{Circle}$, and an explicit unit $c\in k^\times$, the proposition `HasConductor ψ c` is

$$
\forall x\in k,\quad
\left(\forall y\in k,\ \operatorname{val}_k(y)\le \operatorname{val}_k(x)\Rightarrow \psi(y)=1\right)
\Longleftrightarrow
\operatorname{val}_k(x)\le \operatorname{val}_k(c),
$$

where $c$ is regarded as an element of $k$. Here $1$ is the identity of the circle group.

## D8. `GlobalTheory.SplitWeil.IsTame`

For the implicit field $k$ and an explicit multiplicative character $\mu:k^\times\to\mathbb C^\times$, the proposition `IsTame μ` is

$$
\forall x\in k^\times,\quad
\operatorname{val}_k((x:k)-1)<1\Rightarrow \mu(x)=1.
$$

Thus $\mu$ is trivial on every unit $x$ for which $x-1$ has valuation strictly less than $1$.

## D9. `GlobalTheory.SplitWeil.IsUnram`

For the implicit field $k$ and an explicit multiplicative character $\mu:k^\times\to\mathbb C^\times$, the proposition `IsUnram μ` is

$$
\forall x\in k^\times,\quad
\operatorname{val}_k(x:k)=1\Rightarrow \mu(x)=1.
$$

Thus $\mu$ is trivial on every unit whose underlying element of $k$ has valuation exactly $1$.

## D10. `GlobalTheory.SplitWeil.om`

Let $a,b$ be implicit finite types with decidable equality. Let $\mu:k^\times\to\mathbb C^\times$ be an explicit multiplicative character, let $g\in\operatorname{GL}_a(k)$, let $h\in\operatorname{GL}_b(k)$, and let $\Phi:M_{b\times a}(k)\to\mathbb C$ be an explicit complex-valued function on $b\times a$ matrices over $k$. Then `om μ g h Φ` is the function $M_{b\times a}(k)\to\mathbb C$ defined, for $x\in M_{b\times a}(k)$, by

$$
(\mu(\det g))\,
(\mu(\det h))^{-1}\,
\bigl(\operatorname{nabs}_k(\det g)^{|b|/2}\bigr)\,
\bigl(\operatorname{nabs}_k(\det h)^{-|a|/2}\bigr)\,
\Phi(h^{-1}xg).
$$

Here $|a|$ and $|b|$ are the cardinalities of $a$ and $b$, regarded as real numbers; the first two factors are complex numbers, and the two power factors are real numbers coerced to complex numbers. The matrix product uses the underlying matrices of $h^{-1}$ and $g$, so $h^{-1}xg$ is again a $b\times a$ matrix over $k$.

## D11. `GlobalTheory.SplitWeil.matrixMeasurableSpace`

For implicit types $m,n,\alpha$, with an implicit measurable space structure on $\alpha$, this instance gives a measurable space structure on the matrix type $M_{m\times n}(\alpha)$. It is defined by identifying matrices with functions $m\to n\to\alpha$ and taking the product measurable space `MeasurableSpace.pi` on that function type. No finiteness or decidable-equality assumptions are required.

## D12. `GlobalTheory.SplitWeil.IsUnitVol`

For the implicit field $k$ with its measurable and Borel structures, and for an explicit measure $\nu$ on $k$, the proposition `IsUnitVol ν` is

$$
\nu\text{ is an additive Haar measure}
\quad\wedge\quad
\nu(\mathcal O[k]:\operatorname{Set} k)=1.
$$

Here $\mathcal O[k]$ is regarded as a subset of $k$, and the measure value is in $\mathbb R_{\ge0}^\infty$.

## D13. `GlobalTheory.SplitWeil.IsSelfDual`

For the implicit field $k$ with its measurable and Borel structures, an explicit additive character $\psi:k\to\mathrm{Circle}$, and an explicit measure $\nu$ on $k$, the proposition `IsSelfDual ψ ν` is

$$
\nu\text{ is an additive Haar measure}
$$

and, for every $f\in \operatorname{SB}(k)$,

$$
\int_y \left(\int_x f(x)\,\psi(xy)\,d\nu(x)\right)d\nu(y)=f(0).
$$

In the inner integrand, $\psi(xy)\in\mathrm{Circle}$ is regarded as a complex number. Both integrals are over $k$ with respect to $\nu$, and the equality is in $\mathbb C$.

## D14. `GlobalTheory.SplitWeil.volM`

For the implicit field $k$ with measurable and Borel structures, an explicit measure $\nu$ on $k$, and explicit finite types $m,n$, `volM ν m n` is the product measure on $M_{m\times n}(k)$, identified with $m\to n\to k$, given by taking the product over $m$ of the product over $n$ of the measure $\nu$. Thus it is the measure

$$
\prod_{i:m}\prod_{j:n}\nu
$$

on matrices. Only finiteness of $m$ and $n$ is required.

## D15. `GlobalTheory.SplitWeil.volGL`

For the implicit field $k$ with measurable and Borel structures, an explicit measure $\nu$ on $k$, and an explicit finite type $n$ with decidable equality, `volGL ν n` is the measure on $\operatorname{GL}_n(k)$ obtained by first pulling back the product measure `volM ν n n` on $M_{n\times n}(k)$ along the inclusion

$$
\operatorname{GL}_n(k)\to M_{n\times n}(k),\qquad g\mapsto g_{\mathrm{val}},
$$

and then multiplying by the density

$$
g\longmapsto
\operatorname{ENNReal.ofReal}\!\left(
\operatorname{nabs}_k(\det g)^{-\# n}
\right).
$$

The exponent is the negative of the cardinality of $n$, regarded as a real number, and the density is an extended nonnegative real.

## D16. `GlobalTheory.SplitWeil.ip`

For the implicit field $k$ with measurable and Borel structures, an explicit measure $\nu$ on $k$, implicit finite types $m,n$, and explicit complex-valued functions $\Phi_1,\Phi_2:M_{m\times n}(k)\to\mathbb C$, the value `ip ν Φ₁ Φ₂` is the complex number

$$
\int_{M_{m\times n}(k)}
\Phi_1(x)\,\overline{\Phi_2(x)}
\,d(\operatorname{volM}\nu\,m\,n)(x),
$$

where $\overline{\,\cdot\,}$ is complex conjugation, represented by `starRingEnd ℂ`, and the integral is with respect to the product measure `volM ν m n`.
