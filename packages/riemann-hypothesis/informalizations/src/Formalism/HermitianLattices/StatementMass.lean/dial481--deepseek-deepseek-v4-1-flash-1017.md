---
module: "src/Formalism/HermitianLattices/StatementMass.lean"
declarations: ["Formalism.HermitianLatticesTheory.fDeg", "Formalism.HermitianLatticesTheory.vInv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cbe6374e7bfd3dd6c2d74b9f01274f46bfb1b78d3dec337cfaf46fc054fb78d7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 9, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HermitianLatticesTheory` and opens the `NumberField` namespace. It is placed in a noncomputable section. All listed declarations are definitions; none is a theorem or an instance. The numerical definitions are noncomputable, and the remaining declarations define propositions.

Let $\mathcal O_K$ denote `RingOfIntegers K`, the ring of integers of a number field $K$. Let $\operatorname{InfinitePlace}(K)$ denote the type of infinite places of $K$. Write $\operatorname{SLin}_K(V,V_K^*)$ for the type of star-linear maps from $V$ to the $K$-linear dual $V_K^*$ of $V$; this is the type appearing as the parameter $h$ in several declarations. Write $\operatorname{Submodule}_{\mathcal O_K}(V)$ for the type of $\mathcal O_K$-submodules of $V$.

For D1–D8, the types $K,V$ are universe-polymorphic. For D9–D11, the quantified types $K,V,V'$ are explicitly required to lie in `Type`, i.e. in universe $0$, not in arbitrary universes. Typeclass assumptions are implicit unless otherwise stated; the explicitly named mathematical parameters are as indicated in each section.

## D1. `Formalism.HermitianLatticesTheory.mass`

The implicit type parameters are $K,V$. The implicit assumptions, in order, are: $K$ is a field, $K$ is a number field, $K$ is a star ring, $V$ is an additive commutative group, $V$ is a $K$-module, $V$ is a module over $\mathcal O_K$, and the scalar tower $\mathcal O_K \to K \to V$ holds. The explicit parameters are $h:\operatorname{SLin}_K(V,V_K^*)$ and $L:\operatorname{Submodule}_{\mathcal O_K}(V)$.

The definition returns a real number. Using classical choice, if there exists a finite set $s$ of $\mathcal O_K$-submodules of $V$ satisfying `Formalism.ThetaLiftIndependence.IsClassReps h L s`, choose such an $s$. Then

$$
\operatorname{mass}(h,L)
=
\sum_{M\in s}
\left|\operatorname{autL}(h,M)\right|^{-1},
$$

where $\left|\operatorname{autL}(h,M)\right|$ is the natural-number cardinality of the set `Formalism.ThetaLiftIndependence.autL h M`, cast to $\mathbb R$. If no such finite set $s$ exists, the value is $0$.

## D2. `Formalism.HermitianLatticesTheory.IsOrthoLattice`

The implicit type parameters are $K,V$. The implicit assumptions, in order, are: $K$ is a field, $K$ is a number field, $K$ is a star ring, $V$ is an additive commutative group, $V$ is a $K$-module, and $V$ is a module over $\mathcal O_K$. There is no scalar-tower assumption in this declaration. The explicit parameters are $h:\operatorname{SLin}_K(V,V_K^*)$, $L:\operatorname{Submodule}_{\mathcal O_K}(V)$, and $n:\mathbb N$.

The proposition $\operatorname{IsOrthoLattice}(h,L,n)$ states that there exists a function $e:\operatorname{Fin}(n)\to V$ such that:

1. $e$ is $K$-linearly independent;
2. the $K$-span of the range of $e$ is all of $V$;
3. $L$ is exactly the $\mathcal O_K$-span of the range of $e$;
4. for all $i,j:\operatorname{Fin}(n)$,
   

$$
h(e_i,e_j)=
   \begin{cases}
   1,& i=j,\\
   0,& i\ne j.
   \end{cases}
$$

## D3. `Formalism.HermitianLatticesTheory.fDeg`

The explicit parameter is $K$. The implicit assumptions are that $K$ is a field and a number field.

The definition is

$$
\operatorname{fDeg}(K)
=
\operatorname{Fintype.card}\bigl(\operatorname{InfinitePlace}(K)\bigr)\in\mathbb N.
$$

Thus it is the number of infinite places of $K$.

## D4. `Formalism.HermitianLatticesTheory.vInv`

The explicit parameter is $K$. The implicit assumptions are that $K$ is a field and a number field.

The definition is the real number

$$
\operatorname{vInv}(K)
=
\frac{
\left|\operatorname{discr}(K)\right|^{\,1/(2\operatorname{fDeg}(K))}
}{2},
$$

where the discriminant is cast to $\mathbb R$, and $\operatorname{fDeg}$ is the definition from D3.

## D5. `Formalism.HermitianLatticesTheory.eulerFac`

The explicit parameters are $K$, $M:\mathbb N$, and $P:\operatorname{Ideal}(\mathcal O_K)$. The implicit assumptions are that $K$ is a field, a number field, and a star ring.

Let $N(P)=\texttt{Ideal.absNorm }P$, cast to $\mathbb R$. The definition is piecewise. If

$$
\operatorname{conjIdeal}_K(P)=P,
$$

then

$$
\operatorname{eulerFac}(K,M,P)
=
\left(
1-(-1)^M\left(\sqrt{N(P)}\right)^{-M}
\right)^{-1}.
$$

If $\operatorname{conjIdeal}_K(P)\ne P$, then

$$
\operatorname{eulerFac}(K,M,P)
=
\left(
1-N(P)^{-M}
\right)^{-1/2}.
$$

The exponent $-M$ in the first branch is the integer $-M$; the final exponent $-1/2$ is a real power. The conjugate ideal is `Formalism.HermitianLatticesTheory.conjIdeal`.

## D6. `Formalism.HermitianLatticesTheory.lValEta`

The explicit parameters are $K$ and $M:\mathbb N$. The implicit assumptions are that $K$ is a field, a number field, and a star ring.

The definition is the infinite product

$$
\operatorname{lValEta}(K,M)
=
\prod_{P\ \text{maximal}}'\operatorname{eulerFac}(K,M,P),
$$

where the product is indexed by the subtype of maximal ideals $P$ of $\mathcal O_K$, and the underlying ideal of each index is used in $\operatorname{eulerFac}$. This is an infinite product in the real numbers.

## D7. `Formalism.HermitianLatticesTheory.massRatioRightSide`

The explicit parameters are $K$ and $M:\mathbb N$. The implicit assumptions are that $K$ is a field, a number field, and a star ring.

The definition is the real number

$$
\operatorname{massRatioRightSide}(K,M)
=
\frac{
\left(
(M-1)!\,\left(\frac{\operatorname{vInv}(K)}{\pi}\right)^M
\right)^{\operatorname{fDeg}(K)}
}{
\sqrt{\left(2\operatorname{vInv}(K)\right)^{\operatorname{fDeg}(K)}}
}
\cdot
\operatorname{lValEta}(K,M),
$$

where $(M-1)!$ uses natural-number subtraction $M-1$, and the powers $M$ and $\operatorname{fDeg}(K)$ are natural powers.

## D8. `Formalism.HermitianLatticesTheory.IsCMUnram`

The explicit parameter is $K$. The implicit assumptions are that $K$ is a field, a number field, and a star ring.

The proposition $\operatorname{IsCMUnram}(K)$ is the conjunction of three conditions:

1. $K$ is totally complex, `IsTotallyComplex K`;
2. for every ring homomorphism $\varphi:K\to\mathbb C$ and every $a:K$,
   

$$
\varphi(\operatorname{star} a)
   =
   \overline{\varphi(a)},
$$

   where the right-hand side is complex conjugation;
3. for every maximal ideal $P$ of $\mathcal O_K$, there exist $\theta,t:\mathcal O_K$ such that
   

$$
\operatorname{algebraMap}(t)
   =
   \operatorname{star}\bigl(\operatorname{algebraMap}(\theta)\bigr)
$$

   as elements of $K$, and
   

$$
\theta-t\notin P.
$$

## D9. `Formalism.HermitianLatticesTheory.MassBasic`

This declaration defines a proposition with no explicit parameters. Its quantifiers are as follows. The types $K,V$ lie in `Type`.

For all $K,V$ such that $K$ is a field, a number field, and a star ring, and $V$ is an additive commutative group, a $K$-module, finite-dimensional over $K$, a module over $\mathcal O_K$, and satisfies the scalar tower $\mathcal O_K \to K \to V$, for every explicit $h:\operatorname{SLin}_K(V,V_K^*)$, assume:

- $h$ is symmetric, `h.IsSymm`;
- for every nonzero $x:V$,
  

$$
0<\operatorname{Algebra.trace}_{\mathbb Q}^{K}\bigl(h(x,x)\bigr).
$$

Then for every explicit $L:\operatorname{Submodule}_{\mathcal O_K}(V)$, assuming `Submodule.IsLattice K L`, all three of the following hold:

1. there exists a finite set $s$ of $\mathcal O_K$-submodules of $V$ satisfying `Formalism.ThetaLiftIndependence.IsClassReps h L s`;
2. for every such finite set $s$, if `IsClassReps h L s` holds, then
   

$$
\operatorname{mass}(h,L)
   =
   \sum_{M\in s}
   \left|\operatorname{autL}(h,M)\right|^{-1},
$$

   with the cardinality cast to $\mathbb R$;
3. $0<\operatorname{mass}(h,L)$.

## D10. `Formalism.HermitianLatticesTheory.SiegelMassRatio`

This declaration defines a proposition with no explicit parameters. Its quantified types $K,V,V'$ lie in `Type`.

For all $K$ such that $K$ is a field, a number field, and a star ring, if $\operatorname{IsCMUnram}(K)$ holds, then for every $M:\mathbb N$ with $3\le M$, for all $V,V'$ satisfying:

- $V$ is an additive commutative group, a $K$-module, a module over $\mathcal O_K$, and the scalar tower $\mathcal O_K \to K \to V$ holds;
- $V'$ is an additive commutative group, a $K$-module, a module over $\mathcal O_K$, and the scalar tower $\mathcal O_K \to K \to V'$ holds;

and for every explicit $h:\operatorname{SLin}_K(V,V_K^*)$, $h':\operatorname{SLin}_K(V',V'^*_K)$, $L:\operatorname{Submodule}_{\mathcal O_K}(V)$, and $L':\operatorname{Submodule}_{\mathcal O_K}(V')$, if

- $h$ is symmetric, `h.IsSymm`;
- $h'$ is symmetric, `h'.IsSymm`;
- $\operatorname{IsOrthoLattice}(h,L,M)$ holds;
- $\operatorname{IsOrthoLattice}(h',L',M-1)$ holds, with natural-number subtraction $M-1$;

then

$$
\frac{\operatorname{mass}(h,L)}{\operatorname{mass}(h',L')}
=
\operatorname{massRatioRightSide}(K,M).
$$

## D11. `Formalism.HermitianLatticesTheory.MassTelescope`

This declaration defines a proposition with no explicit parameters. It is the implication whose premise is `Formalism.HermitianLatticesTheory.SiegelMassRatio`.

Assume `SiegelMassRatio`. Then for all $K$ in `Type` such that $K$ is a field, a number field, and a star ring, if $\operatorname{IsCMUnram}(K)$ holds, then for all natural numbers $k,r$ with

$$
2\le k,\qquad k\le r,
$$

for all $V,V'$ in `Type` satisfying the same additive commutative group, $K$-module, $\mathcal O_K$-module, and scalar-tower assumptions as in D10, and for every explicit

$$
h:\operatorname{SLin}_K(V,V_K^*),\quad
h':\operatorname{SLin}_K(V',V'^*_K),
$$

and every explicit

$$
L:\operatorname{Submodule}_{\mathcal O_K}(V),\quad
L':\operatorname{Submodule}_{\mathcal O_K}(V'),
$$

if

- $h$ is symmetric, `h.IsSymm`;
- $h'$ is symmetric, `h'.IsSymm`;
- $\operatorname{IsOrthoLattice}(h,L,k)$ holds;
- $\operatorname{IsOrthoLattice}(h',L',r)$ holds;

then

$$
\operatorname{mass}(h',L')
=
\operatorname{mass}(h,L)\,
\prod_{M\in \operatorname{Finset.Ico}(k+1,r+1)}
\operatorname{massRatioRightSide}(K,M).
$$

The product is the finite product over natural numbers $M$ with $k+1\le M<r+1$, equivalently $k+1\le M\le r$.
