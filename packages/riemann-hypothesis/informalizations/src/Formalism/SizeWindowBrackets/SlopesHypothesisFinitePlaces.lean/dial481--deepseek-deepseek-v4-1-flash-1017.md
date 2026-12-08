---
module: "src/Formalism/SizeWindowBrackets/SlopesHypothesisFinitePlaces.lean"
declarations: ["Formalism.LFunctionChainParameters.slopeLatticeData.FinPl", "Formalism.LFunctionChainParameters.slopeLatticeData.ell", "Formalism.LFunctionChainParameters.slopeLatticeData.Rloc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "09be0a93fd49d97e58ece7330e1c2d13f1d52fbe88e99a1a4b309a99d7bed4a9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 11, "verified": 3, "wrong": 2}
---

# Setting

This module lies in the namespace `Formalism.LFunctionChainParameters.slopeLatticeData`. It opens `Module`, `NumberField`, and `Formalism.HN`, and it is a noncomputable section, so every declaration below is noncomputable. There are no ambient variables or global assumptions: each declaration introduces its own parameters. All type parameters written as “a type” below lie in the default universe, not an arbitrary universe. The notation $\mathcal O_K$ denotes the ring of integers of a number field $K$, and $\operatorname{FinPl}(K)$ denotes the type of maximal ideals of $\mathcal O_K$, introduced in D1. A “finitely supported integer-valued function on maximal ideals” means a function $\operatorname{FinPl}(K)\to \mathbb Z$ with finite support.

## D1. `Formalism.LFunctionChainParameters.slopeLatticeData.FinPl`

This is an abbreviation. It has one explicit parameter: a type $K$. It has two implicit typeclass assumptions, in order: $K$ is a field, and $K$ is a number field. The result is a type: $\operatorname{FinPl}(K)$ is the subtype of $\operatorname{Ideal}(\mathcal O_K)$ consisting of ideals $p$ together with a proof that $p$ is maximal. Thus its elements are maximal ideals of $\mathcal O_K$.

## D2. `Formalism.LFunctionChainParameters.slopeLatticeData.idealPow`

This is a definition. The type parameter $K$ is implicit, with implicit assumptions that $K$ is a field and a number field. The explicit parameter is a finitely supported integer-valued function

$$
n:\operatorname{FinPl}(K)\to_{\mathrm{fin}}\mathbb Z.
$$

The result is a fractional ideal of $K$ with denominator set the nonzero divisors of $\mathcal O_K$. It is the finite product

$$
\prod_{w} w^{\,n(w)}
$$

over the finitely many $w$ in the support of $n$, where $w$ is regarded as a fractional ideal of $K$. Negative exponents are allowed.

## D3. `Formalism.LFunctionChainParameters.slopeLatticeData.ell`

This is a definition. The type parameter $K$ is implicit, with implicit assumptions that $K$ is a field and a number field. The explicit parameter is $w:\operatorname{FinPl}(K)$. The result is the real number

$$
\ell(w)=\frac{\log\bigl(\operatorname{absNorm}(w)\bigr)}{[K:\mathbb Q]},
$$

where $\operatorname{absNorm}(w)$ is the absolute norm of the ideal $w$, the logarithm is the real logarithm, and $[K:\mathbb Q]=\operatorname{finrank}_{\mathbb Q}K$ is cast to a real number.

## D4. `Formalism.LFunctionChainParameters.slopeLatticeData.sgSum`

This is a definition. The type parameter $K$ is implicit, with implicit assumptions that $K$ is a field and a number field. The explicit parameters are two finitely supported integer-valued functions

$$
\sigma,\tau:\operatorname{FinPl}(K)\to_{\mathrm{fin}}\mathbb Z.
$$

The result is the real number

$$
\operatorname{sgSum}(\sigma,\tau)
=
\sum_{w\in \operatorname{supp}\sigma\cup \operatorname{supp}\tau}
2\,\ell(w)\,\bigl(\sigma(w)-\tau(w)\bigr).
$$

The definition uses classical logic to form the finite sum.

## D5. `Formalism.LFunctionChainParameters.slopeLatticeData.modLat`

This is a definition. The type parameters $K,V$ are implicit. The implicit assumptions are, in order: $K$ is a field; $K$ is a number field; $V$ is an additive commutative group; $V$ is a $K$-module; and $V$ is an $\mathcal O_K$-module. The explicit parameters are $\sigma:\operatorname{FinPl}(K)\to_{\mathrm{fin}}\mathbb Z$ and an $\mathcal O_K$-submodule $N$ of $V$. The result is the $\mathcal O_K$-submodule

$$
\operatorname{modLat}(\sigma,N)
=
\operatorname{idealSmul}\bigl(\operatorname{idealPow}(-\sigma),N\bigr),
$$

where $\operatorname{idealPow}(-\sigma)$ is regarded as an $\mathcal O_K$-submodule of $K$, and $\operatorname{idealSmul}$ is the module operation from `Formalism.HermitianLatticesTheory.idealSmul`.

## D6. `Formalism.LFunctionChainParameters.slopeLatticeData.SlopeRelationsIndex`

This is a proposition, with no parameters. It asserts the following.

For all types $K,V,\iota$, with assumptions in order: $K$ is a field; $K$ is a number field; $K$ has a star-ring structure; $K$ is totally complex; $V$ is an additive commutative group; $V$ is a $K$-module; $V$ is an $\mathcal O_K$-module; $\mathcal O_K$-scalars and $K$-scalars on $V$ satisfy the scalar-tower condition; $\iota$ is finite; and $\iota$ has decidable equality, the following holds.

For every basis $b$ of $V$ over $K$ indexed by $\iota$, and every family

$$
X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}_{\iota\times\iota}(\mathbb C),
$$

if for every infinite place $v$, the determinant of $X(v)$ is a unit, then for all finitely supported integer-valued functions $\sigma,\tau$ on $\operatorname{FinPl}(K)$, and all $\mathcal O_K$-submodules $M,N$ of $V$, if

- $M$ is finitely generated,
- $M\neq 0$,
- $N\le S$, where
  

$$
S=\operatorname{idealSmul}\bigl(\operatorname{idealPow}(\tau),M\bigr),
$$

- $\operatorname{rkK}(N)=\operatorname{rkK}(M)$,

then both of the following hold:

1. 

$$
\operatorname{muMaxDef}(b,X,\operatorname{modLat}(\sigma,N))
   \le
   \operatorname{muMaxDef}(b,X,M)+\operatorname{sgSum}(\sigma,\tau).
$$

2. 

$$
\operatorname{muDef}(b,X,\operatorname{modLat}(\sigma,N))
   =
   \operatorname{muDef}(b,X,M)+\operatorname{sgSum}(\sigma,\tau)
   -
   \frac{2\log\bigl(\operatorname{relIndex}(N,S)\bigr)}
        {[K:\mathbb Q]\cdot \operatorname{rkK}(M)},
$$

   where $\operatorname{relIndex}(N,S)$ is the relative index of the additive subgroup underlying $N$ with respect to the additive subgroup underlying $S$, in that order, cast to a real number.

## D7. `Formalism.LFunctionChainParameters.slopeLatticeData.lenAt`

This is a definition. The type parameters $K,V$ are implicit. The implicit assumptions are, in order: $K$ is a field; $K$ is a number field; $V$ is an additive commutative group; and $V$ is an $\mathcal O_K$-module. The explicit parameters are $w:\operatorname{FinPl}(K)$ and two $\mathcal O_K$-submodules $A,B$ of $V$. The result is an extended natural number in $\mathbb N\cup\{\infty\}$.

Using the prime-ideal structure induced by the maximality of $w$, let $R_w$ be the localization of $\mathcal O_K$ at the prime ideal $w$. Then

$$
\operatorname{lenAt}(w,A,B)
$$

is the length over $R_w$ of the localization at the complement of $w$ of the quotient

$$
A/(A\cap B),
$$

equivalently the localization of the quotient of $A$ by the preimage of $B$ under the inclusion $A\hookrightarrow V$. The length is taken in the module sense and may be infinite.

## D8. `Formalism.LFunctionChainParameters.slopeLatticeData.IndexLen`

This is a proposition, with no parameters. It asserts: for all types $K,V$, with assumptions in order: $K$ is a field; $K$ is a number field; $V$ is an additive commutative group; and $V$ is an $\mathcal O_K$-module, for all $\mathcal O_K$-submodules $A,B$ of $V$, if

$$
\operatorname{relIndex}(B,A)\neq 0,
$$

where the relative index is taken between the additive subgroups underlying $B$ and $A$ in that order, then all three of the following hold:

1. For every $w:\operatorname{FinPl}(K)$,
   

$$
\operatorname{lenAt}(w,A,B)\neq \infty.
$$

2. The set of $w$ for which $\operatorname{lenAt}(w,A,B)\neq 0$ is finite.
3. 

$$
\operatorname{relIndex}(B,A)
   =
   \prod^{f}_{w:\operatorname{FinPl}(K)}
   \operatorname{absNorm}(w)^{\,\operatorname{natPart}(\operatorname{lenAt}(w,A,B))},
$$

   where the product is the finitary product over all maximal ideals, and $\operatorname{natPart}$ takes the natural-number part of the finite extended natural number.

## D9. `Formalism.LFunctionChainParameters.slopeLatticeData.LenAtSpan`

This is a proposition, with no parameters. It asserts: for all types $K,V$, with assumptions in order: $K$ is a field; $K$ is a number field; $V$ is an additive commutative group; and $V$ is an $\mathcal O_K$-module, and for every $w:\operatorname{FinPl}(K)$, using the prime-ideal structure induced by maximality of $w$, if $V$ is a module over $R_w=\operatorname{Localization.AtPrime}(w)$ and satisfies the scalar-tower condition from $\mathcal O_K$ to $R_w$, then for all $\mathcal O_K$-submodules $A,B$ of $V$ with $B\le A$, one has

$$
\operatorname{lenAt}(w,A,B)
=
\operatorname{length}_{R_w}
\left(
\frac{\operatorname{span}_{R_w}(A)}
{\operatorname{preimage\ under\ inclusion\ of}\ \operatorname{span}_{R_w}(B)}
\right).
$$

Here $\operatorname{span}_{R_w}(A)$ and $\operatorname{span}_{R_w}(B)$ are the $R_w$-submodules of $V$ generated by the underlying sets of $A$ and $B$, and the denominator is the preimage of $\operatorname{span}_{R_w}(B)$ under the inclusion $\operatorname{span}_{R_w}(A)\hookrightarrow V$.

## D10. `Formalism.LFunctionChainParameters.slopeLatticeData.LocIdealPow`

This is a proposition, with no parameters. It asserts: for all types $K,V$, with assumptions in order: $K$ is a field; $K$ is a number field; $V$ is an additive commutative group; $V$ is a $K$-module; $V$ is an $\mathcal O_K$-module; and the $\mathcal O_K$- and $K$-scalars on $V$ satisfy the scalar-tower condition, and for every $w:\operatorname{FinPl}(K)$, using the prime-ideal structure induced by maximality of $w$, if $V$ is a module over $R_w=\operatorname{Localization.AtPrime}(w)$ and satisfies the scalar-tower condition from $\mathcal O_K$ to $R_w$, then for every element $\varpi\in \mathcal O_K$ satisfying

$$
\varpi\in w,\qquad \varpi\notin w^2,
$$

for every finitely supported integer-valued function $n$ on $\operatorname{FinPl}(K)$, and every $\mathcal O_K$-submodule $M$ of $V$, the following equality of $R_w$-submodules of $V$ holds:

$$
\operatorname{span}_{R_w}
\left(
\operatorname{idealSmul}\bigl(\operatorname{idealPow}(n),M\bigr)
\right)
=
\operatorname{span}_{R_w}
\left(
\left\{
\iota(\varpi)^{\,n(w)}\cdot x
\;\middle|\;
x\in M
\right\}
\right),
$$

where $\iota:\mathcal O_K\to K$ is the algebra map and the integer exponent $n(w)$ is allowed to be negative.

## D11. `Formalism.LFunctionChainParameters.slopeLatticeData.SlopeRelationsLength`

This is a proposition, with no parameters. It asserts the following.

For all types $K,V,\iota$, with assumptions in order: $K$ is a field; $K$ is a number field; $K$ has a star-ring structure; $K$ is totally complex; $V$ is an additive commutative group; $V$ is a $K$-module; $V$ is an $\mathcal O_K$-module; the scalar tower from $\mathcal O_K$ to $K$ on $V$ holds; $\iota$ is finite; and $\iota$ has decidable equality, for every basis $b$ of $V$ over $K$ indexed by $\iota$, and every family

$$
X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}_{\iota\times\iota}(\mathbb C),
$$

if for every infinite place $v$ the determinant of $X(v)$ is a unit, then for all finitely supported integer-valued functions $\sigma,\tau$ on $\operatorname{FinPl}(K)$, all $\mathcal O_K$-submodules $M,N$ of $V$, and every $\beta:\operatorname{FinPl}(K)\to\mathbb R$, if

- $M$ is finitely generated,
- $M\neq 0$,
- $N\le S$, where
  

$$
S=\operatorname{idealSmul}\bigl(\operatorname{idealPow}(\tau),M\bigr),
$$

- $\operatorname{rkK}(N)=\operatorname{rkK}(M)$,
- for every $w:\operatorname{FinPl}(K)$,
  

$$
\operatorname{natPart}\bigl(\operatorname{lenAt}(w,S,N)\bigr)
  =
  \operatorname{rkK}(M)\cdot \beta(w),
$$

then all of the following hold:

1. For every $w:\operatorname{FinPl}(K)$,
   

$$
\operatorname{lenAt}(w,S,N)\neq \infty.
$$

2. The support of $\beta$ is finite.
3. 

$$
\operatorname{muMaxDef}(b,X,\operatorname{modLat}(\sigma,N))
   \le
   \operatorname{muMaxDef}(b,X,M)+\operatorname{sgSum}(\sigma,\tau).
$$

4. 

$$
\operatorname{muDef}(b,X,\operatorname{modLat}(\sigma,N))
   =
   \operatorname{muDef}(b,X,M)+\operatorname{sgSum}(\sigma,\tau)
   -
   \sum^{f}_{w:\operatorname{FinPl}(K)}
   2\,\ell(w)\,\beta(w).
$$

## D12. `Formalism.LFunctionChainParameters.slopeLatticeData.Rloc`

This is an abbreviation. The type parameter $K$ is implicit, with implicit assumptions that $K$ is a field and a number field. The explicit parameter is $w:\operatorname{FinPl}(K)$. The result is a type: the localization of $\mathcal O_K$ at the prime ideal $w$, using the prime-ideal structure induced by maximality of $w$. Thus $Rloc(w)$ is definitionally the localization $\operatorname{Localization.AtPrime}(w)$.

## D13. `Formalism.LFunctionChainParameters.slopeLatticeData.locScal`

This is a definition. The type parameters $K,V$ are implicit. The implicit assumptions are, in order: $K$ is a field; $K$ is a number field; $V$ is an additive commutative group; $V$ is a $K$-module; and $V$ is an $\mathcal O_K$-module. The explicit parameters are $w:\operatorname{FinPl}(K)$, a scalar $c:K$, and an $\mathcal O_K$-submodule $L$ of $V$. There is also an implicit instance assumption that $V$ is a module over $Rloc(w)$. The result is the $Rloc(w)$-submodule of $V$

$$
\operatorname{locScal}(w,c,L)
=
\operatorname{span}_{Rloc(w)}\{c\cdot x\mid x\in L\}.
$$

## D14. `Formalism.LFunctionChainParameters.slopeLatticeData.SlopeRelationsLocal`

This is a proposition, with no parameters. It asserts the following.

For all types $K,V,\iota$, with assumptions in order: $K$ is a field; $K$ is a number field; $K$ has a star-ring structure; $K$ is totally complex; $V$ is an additive commutative group; $V$ is a $K$-module; $V$ is an $\mathcal O_K$-module; the scalar tower from $\mathcal O_K$ to $K$ on $V$ holds; $\iota$ is finite; $\iota$ has decidable equality; for every $w:\operatorname{FinPl}(K)$, $V$ is a module over $Rloc(w)$; and for every $w$, the scalar tower from $\mathcal O_K$ to $Rloc(w)$ on $V$ holds, for every basis $b$ of $V$ over $K$ indexed by $\iota$, and every family

$$
X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}_{\iota\times\iota}(\mathbb C),
$$

if for every infinite place $v$ the determinant of $X(v)$ is a unit, then for every family $\varpi:\operatorname{FinPl}(K)\to\mathcal O_K$ satisfying, for all $w$,

$$
\varpi(w)\in w,\qquad \varpi(w)\notin w^2,
$$

and for all finitely supported integer-valued functions $\sigma,\tau$ on $\operatorname{FinPl}(K)$, all $\mathcal O_K$-submodules $M,N,N'$ of $V$, and every $\beta:\operatorname{FinPl}(K)\to\mathbb R$, if

- $M$ is finitely generated,
- $M\neq 0$,
- $\operatorname{rkK}(N)=\operatorname{rkK}(M)$,
- for every $w$, writing $\bar\varpi_w=\iota(\varpi(w))\in K$,
  

$$
\operatorname{locScal}(w,1,N)
  \le
  \operatorname{locScal}\bigl(w,\bar\varpi_w^{\,\tau(w)},M\bigr),
$$

- for every $w$,
  

$$
\operatorname{locScal}(w,1,N')
  =
  \operatorname{locScal}\bigl(w,\bar\varpi_w^{\,-\sigma(w)},N\bigr),
$$

- for every $w$, writing
  

$$
A_w=\operatorname{locScal}\bigl(w,\bar\varpi_w^{\,\tau(w)},M\bigr),
  \qquad
  B_w=\operatorname{locScal}(w,1,N),
$$

  one has
  

$$
\operatorname{natPart}
  \left(
  \operatorname{length}_{Rloc(w)}
  \left(
  \frac{A_w}{\operatorname{preimage\ of}\ B_w\ \operatorname{under}\ A_w\hookrightarrow V}
  \right)
  \right)
  =
  \operatorname{rkK}(M)\cdot \beta(w),
$$

then all of the following hold:

1. For every $w$,
   

$$
\operatorname{length}_{Rloc(w)}
   \left(
   \frac{A_w}{\operatorname{preimage\ of}\ B_w\ \operatorname{under}\ A_w\hookrightarrow V}
   \right)
   \neq \infty.
$$

2. The support of $\beta$ is finite.
3. 

$$
\operatorname{muMaxDef}(b,X,N')
   \le
   \operatorname{muMaxDef}(b,X,M)+\operatorname{sgSum}(\sigma,\tau).
$$

4. 

$$
\operatorname{muDef}(b,X,N')
   =
   \operatorname{muDef}(b,X,M)+\operatorname{sgSum}(\sigma,\tau)
   -
   \sum^{f}_{w:\operatorname{FinPl}(K)}
   2\,\ell(w)\,\beta(w).
$$

## D15. `Formalism.LFunctionChainParameters.slopeLatticeData.SlopesHypothesisFinitePlaces`

This is a proposition, with no parameters. It asserts the following.

For every type $K$, with assumptions in order: $K$ is a field; $K$ is a number field; $K$ has a star-ring structure; and $K$ is totally complex, and for every type $J$, and every two families of types $V,\iota$ indexed by $J$, such that for every $u:J$ one has, in order, that $V(u)$ is an additive commutative group, $V(u)$ is a $K$-module, $V(u)$ is an $\mathcal O_K$-module, the scalar tower from $\mathcal O_K$ to $K$ on $V(u)$ holds, $\iota(u)$ is finite, and $\iota(u)$ has decidable equality, for every family of bases

$$
b(u)\ \text{of}\ V(u)\ \text{over}\ K\ \text{indexed by}\ \iota(u),
$$

and every family

$$
X(u):\operatorname{InfinitePlace}(K)\to
\operatorname{Matrix}_{\iota(u)\times\iota(u)}(\mathbb C),
$$

if for all $u$ and all infinite places $v$, the determinant of $X(u)(v)$ is a unit, then for all

- $\sigma,\tau:J\to \operatorname{FinPl}(K)\to_{\mathrm{fin}}\mathbb Z$,
- $M,N:\forall u,\ \mathcal O_K\text{-submodules of }V(u)$,
- $\beta:J\to \operatorname{FinPl}(K)\to\mathbb R$,
- $Sg0:\mathbb R$,
- $dr:J\to\mathbb R$,

if the following assumptions hold:

- for every $u$, $M(u)$ is finitely generated;
- for every $u$, $M(u)\neq 0$;
- for every $u$,
  

$$
N(u)\le \operatorname{idealSmul}\bigl(\operatorname{idealPow}(\tau(u)),M(u)\bigr);
$$

- for every $u$,
  

$$
\operatorname{rkK}(N(u))=\operatorname{rkK}(M(u));
$$

- for every $u$ and every $w:\operatorname{FinPl}(K)$, writing
  

$$
S(u)=\operatorname{idealSmul}\bigl(\operatorname{idealPow}(\tau(u)),M(u)\bigr),
$$

  one has
  

$$
\operatorname{natPart}\bigl(\operatorname{lenAt}(w,S(u),N(u))\bigr)
  =
  \operatorname{rkK}(M(u))\cdot \beta(u,w);
$$

- for every $u$,
  

$$
\operatorname{sgSum}(\sigma(u),\tau(u))=Sg0-dr(u),
$$

then the predicate `Formalism.LFunctionChainParameters.WeightedMeanLemmas.Slopes2` holds with the following arguments:

$$
\begin{aligned}
\operatorname{muMaxN}(u)&=
\operatorname{muMaxDef}\bigl(b(u),X(u),\operatorname{modLat}(\sigma(u),N(u))\bigr),\\
\operatorname{muN}(u)&=
\operatorname{muDef}\bigl(b(u),X(u),\operatorname{modLat}(\sigma(u),N(u))\bigr),\\
\operatorname{muMaxM}(u)&=
\operatorname{muMaxDef}\bigl(b(u),X(u),M(u)\bigr),\\
\operatorname{muM}(u)&=
\operatorname{muDef}\bigl(b(u),X(u),M(u)\bigr),\\
BE(u)&=
\sum^{f}_{w:\operatorname{FinPl}(K)}
2\,\ell(w)\,\beta(u,w),
\end{aligned}
$$

with the same $dr$ and the same $Sg0$.

## D16. `Formalism.LFunctionChainParameters.slopeLatticeData.LemmaUFinitePlaceFamily`

This is a proposition, with no parameters. It asserts the following.

For every type $K$, with assumptions in order: $K$ is a field; $K$ is a number field; $K$ has a star-ring structure; and $K$ is totally complex, and for every type $J$, with assumptions that $J$ is finite and nonempty, and every two families of types $V,\iota$ indexed by $J$, such that for every $u:J$ one has, in order, that $V(u)$ is an additive commutative group, $V(u)$ is a $K$-module, $V(u)$ is an $\mathcal O_K$-module, the scalar tower from $\mathcal O_K$ to $K$ on $V(u)$ holds, $\iota(u)$ is finite, and $\iota(u)$ has decidable equality, for every family of bases

$$
b(u)\ \text{of}\ V(u)\ \text{over}\ K\ \text{indexed by}\ \iota(u),
$$

and every family

$$
X(u):\operatorname{InfinitePlace}(K)\to
\operatorname{Matrix}_{\iota(u)\times\iota(u)}(\mathbb C),
$$

if for all $u$ and all infinite places $v$, the determinant of $X(u)(v)$ is a unit, then for all

- $\sigma,\tau:J\to \operatorname{FinPl}(K)\to_{\mathrm{fin}}\mathbb Z$,
- $M,N:\forall u,\ \mathcal O_K\text{-submodules of }V(u)$,
- $\beta:J\to \operatorname{FinPl}(K)\to\mathbb R$,
- $Sg0:\mathbb R$,
- $dr,h:J\to\mathbb R$,

if the following assumptions hold:

- for every $u$, $M(u)$ is finitely generated;
- for every $u$, $M(u)\neq 0$;
- for every $u$,
  

$$
N(u)\le \operatorname{idealSmul}\bigl(\operatorname{idealPow}(\tau(u)),M(u)\bigr);
$$

- for every $u$,
  

$$
\operatorname{rkK}(N(u))=\operatorname{rkK}(M(u));
$$

- for every $u$ and every $w:\operatorname{FinPl}(K)$, writing
  

$$
S(u)=\operatorname{idealSmul}\bigl(\operatorname{idealPow}(\tau(u)),M(u)\bigr),
$$

  one has
  

$$
\operatorname{natPart}\bigl(\operatorname{lenAt}(w,S(u),N(u))\bigr)
  =
  \operatorname{rkK}(M(u))\cdot \beta(u,w);
$$

- for every $u$,
  

$$
\operatorname{sgSum}(\sigma(u),\tau(u))=Sg0-dr(u);
$$

- for every $u$,
  

$$
0\le dr(u),
$$

then, defining

$$
\begin{aligned}
d(u)&=\operatorname{rkK}(M(u)),\\
\operatorname{muMaxN}(u)&=
\operatorname{muMaxDef}\bigl(b(u),X(u),\operatorname{modLat}(\sigma(u),N(u))\bigr),\\
\operatorname{muN}(u)&=
\operatorname{muDef}\bigl(b(u),X(u),\operatorname{modLat}(\sigma(u),N(u))\bigr),\\
\operatorname{muMaxM}(u)&=
\operatorname{muMaxDef}\bigl(b(u),X(u),M(u)\bigr),\\
\operatorname{muM}(u)&=
\operatorname{muDef}\bigl(b(u),X(u),M(u)\bigr),\\
BE(u)&=
\sum^{f}_{w:\operatorname{FinPl}(K)}
2\,\ell(w)\,\beta(u,w),
\end{aligned}
$$

one has the inequality

$$
\operatorname{uF}(d,\operatorname{muMaxN},\operatorname{muN},h)
\le
\operatorname{rhsU}(d,\operatorname{muMaxM},\operatorname{muM},h,dr,BE),
$$

where $\operatorname{uF}$ and $\operatorname{rhsU}$ are the declarations from `Formalism.LFunctionChainParameters.WeightedMeanLemmas` cited in the reference material.
