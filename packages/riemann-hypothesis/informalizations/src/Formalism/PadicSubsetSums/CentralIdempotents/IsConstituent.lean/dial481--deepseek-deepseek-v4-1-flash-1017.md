---
module: "src/Formalism/PadicSubsetSums/CentralIdempotents/IsConstituent.lean"
declarations: ["Formalism.IrreducibleCountingLemmas.TYPES.IsBlockUT", "Formalism.IrreducibleCountingLemmas.TYPES.zIdem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2ac4b7629c51d95d9ea5473a99ccc929ccba8c2971583f0c44e839a960721e56", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 39, "undecided": 36, "verified": 2, "wrong": 1}
---

# Setting

This module lies in the namespace `Formalism.IrreducibleCountingLemmas.TYPES`. The whole module is a noncomputable section. It uses polynomial and category-theoretic notation from the ambient library. All declarations are noncomputable.

There is an ambient field type $K$, in Lean’s `Type`, with the assumptions that $K$ is a field, finite, and has decidable equality. These assumptions are implicit typeclass arguments. Unless a declaration explicitly says that $K$ is implicit, $K$ is an explicit parameter. Several declarations in the middle of the module use $K$ implicitly; this is noted in each such section.

All types explicitly written as types in the source are in Lean’s `Type`, not in an arbitrary universe. In particular this applies to the index type $\iota$, representation spaces $V,V'$, the group $\Gamma$, and the field $L$ appearing in D23.

Notation used in the account: $\operatorname{GL}(\iota,K)$ denotes the general linear group on the index type $\iota$ over $K$; a matrix indexed by $\iota$ has entries $M_{ij}$ for $i,j\in\iota$. $\operatorname{Fin}s$ denotes the finite type of natural numbers less than $s$. A finite-dimensional complex representation is denoted by $\tau$, with underlying representation $\tau.\rho$. For a finite group $\Gamma$, $\mathbb C[\Gamma]$ denotes the complex monoid algebra of $\Gamma$. The symbol $q(K)$ denotes the cardinality of $K$.

## D1. `Formalism.IrreducibleCountingLemmas.TYPES.IsBlockUT`

Let $K$ be the explicit ambient field, let $\iota$ be an implicit type, let $s$ be an implicit natural number, let $b:\iota\to\operatorname{Fin}s$ be explicit, and let $M$ be an explicit matrix indexed by $\iota$ over $K$. The predicate $\operatorname{IsBlockUT}_K(b,M)$ means

$$
\forall i,j\in\iota,\qquad b(j)<b(i)\implies M_{ij}=0.
$$

So entries strictly below the block diagonal determined by $b$ vanish.

## D2. `Formalism.IrreducibleCountingLemmas.TYPES.isBlockUT_mul`

Here $K$ is implicit. Let $\iota$ be an implicit finite type with decidable equality, let $s$ be implicit, let $b:\iota\to\operatorname{Fin}s$ be explicit, let $A,B$ be implicit matrices indexed by $\iota$ over $K$, and suppose

$$
h_A:\operatorname{IsBlockUT}_K(b,A),\qquad
h_B:\operatorname{IsBlockUT}_K(b,B).
$$

Then

$$
\operatorname{IsBlockUT}_K(b,AB).
$$

The proof fixes $i,j$ with $b(j)<b(i)$ and expands the $(i,j)$-entry of $AB$ as the sum over $k$ of $A_{ik}B_{kj}$. It splits on whether $b(k)<b(i)$. If so, $A_{ik}=0$ by $h_A$; otherwise $b(i)\le b(k)$, hence $b(j)<b(k)$, and $B_{kj}=0$ by $h_B$. Therefore every summand vanishes.

## D3. `Formalism.IrreducibleCountingLemmas.TYPES.parab`

Let $K$ be explicit, let $\iota$ be an implicit finite type with decidable equality, let $s$ be implicit, and let $b:\iota\to\operatorname{Fin}s$ be explicit. The parabolic subgroup $\operatorname{parab}_K(b)$ is the subgroup of $\operatorname{GL}(\iota,K)$ whose elements $g$ satisfy both

$$
\operatorname{IsBlockUT}_K(b,g)
\quad\text{and}\quad
\operatorname{IsBlockUT}_K(b,g^{-1}),
$$

where $g$ and $g^{-1}$ are viewed as matrices.

The subgroup structure is as follows. The identity matrix satisfies both conditions because its off-diagonal entries are zero. If $g,h$ satisfy both conditions, then $gh$ satisfies the first condition by D2 applied to the matrices of $g,h$, and $(gh)^{-1}=h^{-1}g^{-1}$ satisfies the second condition by D2 applied to $h^{-1},g^{-1}$. Finally, inversion swaps the two defining conditions.

## D4. `Formalism.IrreducibleCountingLemmas.TYPES.unip`

Let $K$ be explicit, let $\iota$ be an implicit finite type with decidable equality, let $s$ be implicit, and let $b:\iota\to\operatorname{Fin}s$ be explicit. The set $\operatorname{unip}_K(b)$ consists of all $g\in\operatorname{GL}(\iota,K)$ such that $g\in\operatorname{parab}_K(b)$ and, for all $i,j\in\iota$,

$$
b(i)=b(j)\implies
g_{ij}=
\begin{cases}
1,& i=j,\\
0,& i\ne j.
\end{cases}
$$

Thus $g$ lies in the parabolic subgroup and acts as the identity matrix inside each block of $b$.

## D5. `Formalism.IrreducibleCountingLemmas.TYPES.IsCuspidal`

Let $K$ be explicit, let $\iota$ be an implicit finite type with decidable equality, and let $\tau$ be an explicit finite-dimensional complex representation of $\operatorname{GL}(\iota,K)$. The predicate $\operatorname{IsCuspidal}_K(\tau)$ means:

for every natural number $s$ and every surjective $b:\iota\to\operatorname{Fin}s$ with $2\le s$, every vector $v$ in the underlying space of $\tau$ which satisfies

$$
\tau.\rho(u)(v)=v
\quad\text{for all }u\in\operatorname{unip}_K(b)
$$

must be zero.

## D6. `Formalism.IrreducibleCountingLemmas.TYPES.Nd`

Let $K$ be explicit and let $d$ be an explicit natural number. Then $\operatorname{Nd}_K(d)$ is the natural number equal to the cardinality of the set of polynomials $P\in K[X]$ such that

$$
P\text{ is monic},\qquad
P\text{ is irreducible},\qquad
P\ne X,\qquad
\deg P=d.
$$

The degree used is the natural degree of the polynomial.

## D7. `Formalism.IrreducibleCountingLemmas.TYPES.blk`

Let $K$ be explicit, let $\iota$ be implicit, let $s$ be implicit, let $b:\iota\to\operatorname{Fin}s$ be explicit, let $c:\operatorname{Fin}s$ be explicit, and let $M$ be an explicit matrix indexed by $\iota$ over $K$. Then $\operatorname{blk}_K(b,c,M)$ is the submatrix of $M$ indexed by the subtype

$$
\{i\in\iota\mid b(i)=c\},
$$

with entries inherited from $M$.

## D8. `Formalism.IrreducibleCountingLemmas.TYPES.blk_mul`

Here $K$ is implicit. Let $\iota$ be an implicit finite type with decidable equality, let $s$ be implicit, let $b:\iota\to\operatorname{Fin}s$ and $c:\operatorname{Fin}s$ be explicit, let $A,B$ be implicit matrices indexed by $\iota$ over $K$, and suppose

$$
h_A:\operatorname{IsBlockUT}_K(b,A),\qquad
h_B:\operatorname{IsBlockUT}_K(b,B).
$$

Then

$$
\operatorname{blk}_K(b,c,AB)
=
\operatorname{blk}_K(b,c,A)\,
\operatorname{blk}_K(b,c,B).
$$

The proof is entrywise on the subtype $\{i\mid b(i)=c\}$. Expanding the product entry gives a sum over all $k\in\iota$. One separates the sum into those $k$ with $b(k)=c$ and those with $b(k)\ne c$. On the complement, either $b(k)<c$, in which case the $A$-factor vanishes by $h_A$, or $c<b(k)$, in which case the $B$-factor vanishes by $h_B$. Hence the complement sum is zero, and the remaining sum is the corresponding entry of the product of the two block submatrices.

## D9. `Formalism.IrreducibleCountingLemmas.TYPES.levi`

Let $K$ be explicit, let $\iota$ be an implicit finite type with decidable equality, let $s$ be implicit, let $b:\iota\to\operatorname{Fin}s$ and $c:\operatorname{Fin}s$ be explicit, and let $p\in\operatorname{parab}_K(b)$ be explicit. The Levi component

$$
\operatorname{levi}_K(b,c,p)
$$

is an element of $\operatorname{GL}(\{i\mid b(i)=c\},K)$. Its underlying matrix is the $c$-block of the matrix of $p$, namely $\operatorname{blk}_K(b,c,p)$. Its inverse matrix is the $c$-block of the matrix of $p^{-1}$, namely $\operatorname{blk}_K(b,c,p^{-1})$.

The proof that these matrices are mutually inverse uses D8: the product of the two blocks is the block of the product, and the product of $p$ with $p^{-1}$ is the identity; the corresponding block is the identity matrix on the subtype.

## D10. `Formalism.IrreducibleCountingLemmas.TYPES.infl`

Let $K$ be explicit, let $\iota$ be an implicit finite type with decidable equality, let $s$ be implicit, let $b:\iota\to\operatorname{Fin}s$ be explicit, let

$$
\lambda:\forall c:\operatorname{Fin}s,\ \operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\{i\mid b(i)=c\},K)\bigr)
$$

be explicit, and let $p\in\operatorname{parab}_K(b)$ be explicit. Then $\operatorname{infl}_K(b,\lambda,p)$ is a complex-linear endomorphism of the finite tensor product

$$
\bigotimes_{c:\operatorname{Fin}s}\lambda(c),
$$

where $\lambda(c)$ denotes the underlying complex vector space of the representation. It is the tensor product, over the blocks $c$, of the linear maps

$$
\lambda(c).\rho\bigl(\operatorname{levi}_K(b,c,p)\bigr).
$$

## D11. `Formalism.IrreducibleCountingLemmas.TYPES.hcSpace`

Let $K$ be explicit, let $\iota$ be an implicit finite type with decidable equality, let $s$ be implicit, let $b:\iota\to\operatorname{Fin}s$ and $\lambda$ be as in D10. The object $\operatorname{hcSpace}_K(b,\lambda)$ is a complex submodule of the space of functions

$$
\operatorname{GL}(\iota,K)\longrightarrow \bigotimes_{c:\operatorname{Fin}s}\lambda(c).
$$

Its carrier consists of all functions $f$ such that, for every $p\in\operatorname{parab}_K(b)$ and every $x\in\operatorname{GL}(\iota,K)$,

$$
f(px)=\operatorname{infl}_K(b,\lambda,p)(f(x)).
$$

The submodule structure uses pointwise addition and scalar multiplication; the zero function satisfies the condition, and sums and scalar multiples of functions satisfying the condition again satisfy it.

## D12. `Formalism.IrreducibleCountingLemmas.TYPES.hcRep`

Let $K$ be explicit, let $\iota$ be an implicit finite type with decidable equality, let $s$ be implicit, let $b:\iota\to\operatorname{Fin}s$ and $\lambda$ be as in D10. The object $\operatorname{hcRep}_K(b,\lambda)$ is a complex representation of $\operatorname{GL}(\iota,K)$ on $\operatorname{hcSpace}_K(b,\lambda)$.

For $g\in\operatorname{GL}(\iota,K)$, an element $f$ of the submodule is sent to the function

$$
x\mapsto f(xg).
$$

The linear-map structure is inherited pointwise from the target space. The identity law is immediate, and the multiplication law follows from associativity of multiplication in $\operatorname{GL}(\iota,K)$.

## D13. `Formalism.IrreducibleCountingLemmas.TYPES.Intw`

This declaration is generic in an implicit group $\Gamma$. Let $V$ and $V'$ be implicit complex vector spaces. Let $\rho$ be an explicit complex representation of $\Gamma$ on $V$, and let $\rho'$ be an explicit complex representation of $\Gamma$ on $V'$. Then $\operatorname{Intw}(\rho,\rho')$ is the complex submodule of the space of complex-linear maps $V\to V'$ consisting of those $\varphi$ such that

$$
\varphi\circ \rho(g)=\rho'(g)\circ \varphi
\quad\text{for all }g\in\Gamma.
$$

It is closed under addition, contains the zero map, and is closed under scalar multiplication.

## D14. `Formalism.IrreducibleCountingLemmas.TYPES.IsConstituent`

This declaration is generic in an implicit group $\Gamma$. Let $V$ be an implicit complex vector space, let $\tau$ be an explicit finite-dimensional complex representation of $\Gamma$, and let $\rho$ be an explicit complex representation of $\Gamma$ on $V$. The predicate $\operatorname{IsConstituent}(\tau,\rho)$ means that there exists a nonzero intertwining operator

$$
\varphi\in\operatorname{Intw}(\tau.\rho,\rho).
$$

Equivalently, there is a nonzero complex-linear map from the underlying space of $\tau$ to $V$ commuting with the two $\Gamma$-actions.

## D15. `Formalism.IrreducibleCountingLemmas.TYPES.IsIrrRep`

This declaration is generic in an implicit group $\Gamma$. Let $V$ be an implicit complex vector space and let $\rho$ be an explicit complex representation of $\Gamma$ on $V$. The predicate $\operatorname{IsIrrRep}(\rho)$ means that $V$ is nontrivial and every complex submodule $W\le V$ which is invariant under all operators $\rho(g)$ satisfies

$$
W=\bot \quad\text{or}\quad W=\top.
$$

## D16. `Formalism.IrreducibleCountingLemmas.TYPES.zIdem`

This declaration is generic in an implicit finite group $\Gamma$. Let $\tau$ be an explicit finite-dimensional complex representation of $\Gamma$. Then $\operatorname{zIdem}(\tau)$ is the element of the complex monoid algebra $\mathbb C[\Gamma]$ given by

$$
\operatorname{zIdem}(\tau)
=
\sum_{\gamma\in\Gamma}
\operatorname{single}(\gamma)
\left(
\frac{\dim_{\mathbb C}\tau}{|\Gamma|}
\cdot
\operatorname{tr}_{\tau}\bigl(\tau.\rho(\gamma^{-1})\bigr)
\right),
$$

where the coefficient is interpreted as a complex number.

## D17. `Formalism.IrreducibleCountingLemmas.TYPES.LabelConv`

Let $K$ be explicit. A structure $\operatorname{LabelConv}_K$ has the following fields, in order.

1. A multiplicative monoid homomorphism $\iota:\operatorname{AlgebraicClosure}(K)\to\mathbb C$.
2. An injectivity condition on nonzero elements: for all $x,y\in\operatorname{AlgebraicClosure}(K)$, if $x\ne0$, $y\ne0$, and $\iota(x)=\iota(y)$, then $x=y$.
3. A sequence $\operatorname{gen}:\mathbb N\to\operatorname{AlgebraicClosure}(K)$.
4. A condition on the orders of the generators: for every $d\ge1$,
   

$$
\operatorname{orderOf}(\operatorname{gen}(d))=|K|^d-1.
$$

5. A norm-compatibility condition: for all $d,e\ge1$,
   

$$
\operatorname{gen}(de)^{\frac{|K|^{de}-1}{|K|^d-1}}
   =
   \operatorname{gen}(d),
$$

   where the exponent is the natural-number quotient.

## D18. `Formalism.IrreducibleCountingLemmas.TYPES.rootsBar`

Let $K$ be explicit and let $f\in K[X]$ be explicit. Then $\operatorname{rootsBar}_K(f)$ is the multiset of roots in $\operatorname{AlgebraicClosure}(K)$ of the polynomial obtained from $f$ by extending coefficients along the natural map $K\to\operatorname{AlgebraicClosure}(K)$.

## D19. `Formalism.IrreducibleCountingLemmas.TYPES.HasCuspLabel`

Here $K$ is implicit. Let $C$ be an explicit $\operatorname{LabelConv}_K$, let $\iota$ be an implicit finite type with decidable equality, let $\tau$ be an explicit finite-dimensional complex representation of $\operatorname{GL}(\iota,K)$, and let $P\in K[X]$ be explicit. The predicate $\operatorname{HasCuspLabel}_C(\tau,P)$ means:

$$
P\text{ is monic},\qquad
P\text{ is irreducible},\qquad
P\ne X,\qquad
\deg P=|\iota|,
$$

and for every $x\in\operatorname{AlgebraicClosure}(K)$ with $P(x)=0$, for every $\gamma\in\operatorname{GL}(\iota,K)$ whose characteristic polynomial is irreducible, for every $z\in\operatorname{AlgebraicClosure}(K)$ with $\operatorname{charpoly}(\gamma)(z)=0$, and for every natural number $m$ such that

$$
C.\operatorname{gen}(|\iota|)^m=z,
$$

one has

$$
\operatorname{tr}_{\tau}(\gamma)
=
(-1)^{|\iota|-1}
\sum_{a=0}^{|\iota|-1}
C.\iota(x)^{\,m\,|K|^a}.
$$

## D20. `Formalism.IrreducibleCountingLemmas.TYPES.HasLabel`

Here $K$ is implicit. Let $C$ be an explicit $\operatorname{LabelConv}_K$, let $\iota$ be an implicit finite type with decidable equality, let $\tau$ be an explicit finite-dimensional complex representation of $\operatorname{GL}(\iota,K)$, and let $f\in K[X]$ be explicit. The predicate $\operatorname{HasLabel}_C(\tau,f)$ means that there exist

$$
s:\mathbb N,\qquad
b:\iota\to\operatorname{Fin}s,\qquad
\lambda:\forall c:\operatorname{Fin}s,\ 
\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\{i\mid b(i)=c\},K)\bigr),
\qquad
P:\operatorname{Fin}s\to K[X]
$$

such that:

1. $b$ is surjective.
2. For every $c:\operatorname{Fin}s$, the representation $\lambda(c)$ is simple, is cuspidal, and satisfies $\operatorname{HasCuspLabel}_C(\lambda(c),P(c))$.
3. $\tau$ is a constituent of $\operatorname{hcRep}_K(b,\lambda)$.
4. $f=\prod_{c:\operatorname{Fin}s}P(c)$.

## D21. `Formalism.IrreducibleCountingLemmas.TYPES.q`

For the explicit field $K$, the abbreviation $q(K)$ is the natural number $|K|$, the cardinality of $K$.

## D22. `Formalism.IrreducibleCountingLemmas.TYPES.CuspCountDim`

For the explicit field $K$, the proposition $\operatorname{CuspCountDim}_K$ states that for every $d\ge1$, the following two assertions hold.

First, there exists a family

$$
\tau:\operatorname{Fin}(\operatorname{Nd}_K(d))\to
\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\operatorname{Fin}d,K)\bigr)
$$

such that:

- every $\tau(i)$ is simple and cuspidal;
- if $\tau(i)$ is isomorphic to $\tau(j)$, then $i=j$;
- every simple cuspidal representation $\sigma$ of $\operatorname{GL}(\operatorname{Fin}d,K)$ is isomorphic to some $\tau(i)$.

Second, for every simple cuspidal representation $\sigma$ of $\operatorname{GL}(\operatorname{Fin}d,K)$,

$$
\dim_{\mathbb C}(\sigma)
=
\prod_{i\in\operatorname{Ico}(1,d)}
\bigl(q(K)^i-1\bigr),
$$

where the product is interpreted in the integers.

## D23. `Formalism.IrreducibleCountingLemmas.TYPES.RegOrbitCount`

For the explicit field $K$, the proposition $\operatorname{RegOrbitCount}_K$ states that for every type $L$ in Lean’s `Type` equipped with a field structure, a finite type structure, and a $K$-algebra structure, and for every natural number $d$ such that

$$
\dim_K L=d,\qquad 1\le d,
$$

the cardinality of the set of multiplicative characters

$$
\theta:L^\times\to\mathbb C^\times
$$

satisfying

$$
\theta^{q(K)^a}\ne\theta
\quad\text{whenever }0<a<d
$$

is equal to

$$
d\cdot \operatorname{Nd}_K(d).
$$

The power $\theta^{q(K)^a}$ is taken pointwise.

## D24. `Formalism.IrreducibleCountingLemmas.TYPES.CuspParam`

For the explicit field $K$ and explicit $C:\operatorname{LabelConv}_K$, the proposition $\operatorname{CuspParam}_C$ states that for every $d\ge1$, the following three statements hold.

1. For every simple cuspidal representation $\tau$ of $\operatorname{GL}(\operatorname{Fin}d,K)$, there exists a unique $P\in K[X]$ such that $\operatorname{HasCuspLabel}_C(\tau,P)$, and moreover
   

$$
\dim_{\mathbb C}(\tau)
   =
   \prod_{i\in\operatorname{Ico}(1,d)}
   \bigl(q(K)^i-1\bigr),
$$

   with the product interpreted in the integers.

2. For every monic irreducible $P\in K[X]$ with $P\ne X$ and $\deg P=d$, there exists a simple cuspidal representation $\tau$ of $\operatorname{GL}(\operatorname{Fin}d,K)$ such that $\operatorname{HasCuspLabel}_C(\tau,P)$.

3. For every two simple cuspidal representations $\tau,\tau'$ of $\operatorname{GL}(\operatorname{Fin}d,K)$ and every $P\in K[X]$, if both $\operatorname{HasCuspLabel}_C(\tau,P)$ and $\operatorname{HasCuspLabel}_C(\tau',P)$ hold, then $\tau$ and $\tau'$ are isomorphic.

## D25. `Formalism.IrreducibleCountingLemmas.TYPES.ConvExists`

For the explicit field $K$, the proposition $\operatorname{ConvExists}_K$ states that there exists at least one structure $\operatorname{LabelConv}_K$.

## D26. `Formalism.IrreducibleCountingLemmas.TYPES.HCLabel`

For the explicit field $K$ and explicit $C:\operatorname{LabelConv}_K$, the proposition $\operatorname{HCLabel}_C$ states that for every $n\ge1$ and every simple representation

$$
\tau:\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\operatorname{Fin}n,K)\bigr),
$$

there exists $f\in K[X]$ such that $\operatorname{HasLabel}_C(\tau,f)$, and any two such polynomials are equal. That is, for all $f,f'\in K[X]$, if both $\operatorname{HasLabel}_C(\tau,f)$ and $\operatorname{HasLabel}_C(\tau,f')$ hold, then $f=f'$.

## D27. `Formalism.IrreducibleCountingLemmas.TYPES.LabelSurj`

For the explicit field $K$ and explicit $C:\operatorname{LabelConv}_K$, the proposition $\operatorname{LabelSurj}_C$ states that for every $n\ge1$ and every $f\in K[X]$ such that

$$
f\text{ is monic},\qquad \deg f=n,\qquad f(0)\ne0,
$$

there exists a simple representation

$$
\tau:\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\operatorname{Fin}n,K)\bigr)
$$

such that $\operatorname{HasLabel}_C(\tau,f)$.

## D28. `Formalism.IrreducibleCountingLemmas.TYPES.Sqfree`

For the explicit field $K$ and explicit $C:\operatorname{LabelConv}_K$, the proposition $\operatorname{Sqfree}_C$ is the conjunction of two statements.

First, for every $n,s:\mathbb N$, every $b:\operatorname{Fin}n\to\operatorname{Fin}s$, every family

$$
\lambda:\forall c:\operatorname{Fin}s,\ 
\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\{i\mid b(i)=c\},K)\bigr),
$$

and every $P:\operatorname{Fin}s\to K[X]$, if

- $b$ is surjective;
- for every $c$, $\lambda(c)$ is simple, cuspidal, and $\operatorname{HasCuspLabel}_C(\lambda(c),P(c))$;
- $P$ is injective as a function $\operatorname{Fin}s\to K[X]$,

then:

1. $\operatorname{hcRep}_K(b,\lambda)$ is irreducible in the sense of D15;
2. the dimension identity
   

$$
\dim_{\mathbb C}\bigl(\operatorname{hcSpace}_K(b,\lambda)\bigr)
   \cdot
   \prod_{c:\operatorname{Fin}s}
   \bigl(q(K)^{|\{i\mid b(i)=c\}|}-1\bigr)
   =
   \prod_{i\in\operatorname{Icc}(1,n)}
   \bigl(q(K)^i-1\bigr)
$$

   holds, with dimensions and powers interpreted in the integers.

Second, for every $n:\mathbb N$, every $f\in K[X]$, and every two simple representations

$$
\tau,\tau':\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\operatorname{Fin}n,K)\bigr),
$$

if $f$ is squarefree, $\operatorname{HasLabel}_C(\tau,f)$, and $\operatorname{HasLabel}_C(\tau',f)$, then $\tau$ and $\tau'$ are isomorphic.

## D29. `Formalism.IrreducibleCountingLemmas.TYPES.MackeyPerm`

For the explicit field $K$ and explicit $C:\operatorname{LabelConv}_K$, the proposition $\operatorname{MackeyPerm}_C$ states that for every $n,s:\mathbb N$, every $b:\operatorname{Fin}n\to\operatorname{Fin}s$, every family

$$
\lambda:\forall c:\operatorname{Fin}s,\ 
\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\{i\mid b(i)=c\},K)\bigr),
$$

and every $P:\operatorname{Fin}s\to K[X]$, if $b$ is surjective and, for every $c$, the representation $\lambda(c)$ is simple, cuspidal, and $\operatorname{HasCuspLabel}_C(\lambda(c),P(c))$, then

$$
\dim_{\mathbb C}
\operatorname{Intw}\bigl(\operatorname{hcRep}_K(b,\lambda),
\operatorname{hcRep}_K(b,\lambda)\bigr)
=
\#\left\{
\pi:\operatorname{Equiv.Perm}(\operatorname{Fin}s)
\ \middle|\
\forall c:\operatorname{Fin}s,\ P(\pi(c))=P(c)
\right\}.
$$

Thus the intertwining dimension equals the number of permutations of the block index set preserving the label family $P$.

## D30. `Formalism.IrreducibleCountingLemmas.TYPES.DisjointMult`

For the explicit field $K$ and explicit $C:\operatorname{LabelConv}_K$, the proposition $\operatorname{DisjointMult}_C$ states that for every $n:\mathbb N$, every $b:\operatorname{Fin}n\to\operatorname{Fin}2$, every two families

$$
\tau,\sigma:\forall c:\operatorname{Fin}2,\ 
\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\{i\mid b(i)=c\},K)\bigr),
$$

and every two families $f,f':\operatorname{Fin}2\to K[X]$, if

- $b$ is surjective;
- for each $c:\operatorname{Fin}2$, the representations $\tau(c)$ and $\sigma(c)$ are simple, $\operatorname{HasLabel}_C(\tau(c),f(c))$, and $\operatorname{HasLabel}_C(\sigma(c),f'(c))$;
- $f(0)$ is coprime to $f'(1)$;
- $f(1)$ is coprime to $f'(0)$;

then

$$
\dim_{\mathbb C}
\operatorname{Intw}\bigl(\operatorname{hcRep}_K(b,\tau),
\operatorname{hcRep}_K(b,\sigma)\bigr)
=
\dim_{\mathbb C}
\operatorname{Intw}\bigl(\tau(0).\rho,\sigma(0).\rho\bigr)
\cdot
\dim_{\mathbb C}
\operatorname{Intw}\bigl(\tau(1).\rho,\sigma(1).\rho\bigr).
$$

## D31. `Formalism.IrreducibleCountingLemmas.TYPES.unitri`

For the explicit field $K$ and explicit natural number $n$, the set $\operatorname{unitri}_K(n)$ consists of all $g\in\operatorname{GL}(\operatorname{Fin}n,K)$ such that for all $i,j\in\operatorname{Fin}n$,

$$
j\le i\implies
g_{ij}=
\begin{cases}
1,& i=j,\\
0,& i\ne j.
\end{cases}
$$

Thus the lower-triangular part, including the diagonal, is exactly the identity matrix.

## D32. `Formalism.IrreducibleCountingLemmas.TYPES.psiU`

Here $K$ is implicit. Let $n$ be implicit, let $\psi_0$ be an explicit additive character from $K$ to $\mathbb C$, and let $u\in\operatorname{GL}(\operatorname{Fin}n,K)$ be explicit. Then $\operatorname{psiU}(\psi_0,u)$ is

$$
\psi_0\left(
\sum_{i,j\in\operatorname{Fin}n}
\begin{cases}
u_{ij},& j=i+1\text{ in }\mathbb N,\\
0,& \text{otherwise},
\end{cases}
\right).
$$

So one sums the entries on the superdiagonal $j=i+1$ and then applies the additive character $\psi_0$.

## D33. `Formalism.IrreducibleCountingLemmas.TYPES.ggSub`

Here $K$ is implicit. Let $n$ be implicit, let $V$ be an implicit complex vector space in Lean’s `Type`, let $\psi_0$ be an explicit additive character from $K$ to $\mathbb C$, and let $\rho$ be an explicit complex representation of $\operatorname{GL}(\operatorname{Fin}n,K)$ on $V$. Then $\operatorname{ggSub}(\psi_0,\rho)$ is the complex submodule of $V$ consisting of those $v$ such that, for every $u\in\operatorname{unitri}_K(n)$,

$$
\rho(u)(v)=\operatorname{psiU}(\psi_0,u)\cdot v.
$$

It is closed under addition, contains zero, and is closed under scalar multiplication.

## D34. `Formalism.IrreducibleCountingLemmas.TYPES.GelfandGraev`

For the explicit field $K$, the proposition $\operatorname{GelfandGraev}_K$ states that for every $n:\mathbb N$ and every additive character $\psi_0:K\to\mathbb C$ with $\psi_0\ne1$, the following two assertions hold.

1. For every simple representation $\tau$ of $\operatorname{GL}(\operatorname{Fin}n,K)$,
   

$$
\dim_{\mathbb C}\operatorname{ggSub}(\psi_0,\tau.\rho)\le1.
$$

2. For every $s:\mathbb N$, every surjective $b:\operatorname{Fin}n\to\operatorname{Fin}s$, and every family
   

$$
\lambda:\forall c:\operatorname{Fin}s,\ 
   \operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\{i\mid b(i)=c\},K)\bigr),
$$

   if every $\lambda(c)$ is simple and cuspidal, then
   

$$
\dim_{\mathbb C}\operatorname{ggSub}(\psi_0,\operatorname{hcRep}_K(b,\lambda))=1.
$$

## D35. `Formalism.IrreducibleCountingLemmas.TYPES.GaloisLabel`

For the explicit field $K$ and explicit $C:\operatorname{LabelConv}_K$, the proposition $\operatorname{GaloisLabel}_C$ states that for every $n:\mathbb N$, every ring automorphism $\alpha$ of $\mathbb C$, and every natural number $a$, if

$$
\forall \zeta\in\mathbb C,\quad
\zeta^{\prod_{d\in\operatorname{Icc}(1,n)}(q(K)^d-1)}=1
\implies
\alpha(\zeta)=\zeta^a,
$$

then for every $\tau:\operatorname{FDRep}_{\mathbb C}(\operatorname{GL}(\operatorname{Fin}n,K))$ and every $f,f'\in K[X]$, if

- $\tau$ is simple;
- $\operatorname{HasLabel}_C(\tau,f)$;
- $f'$ is monic;
- $\operatorname{rootsBar}_K(f')$ is the image of $\operatorname{rootsBar}_K(f)$ under the map $\zeta\mapsto\zeta^a$,

then there exists a representation $\tau'$ of $\operatorname{GL}(\operatorname{Fin}n,K)$ such that:

1. $\tau'$ is simple;
2. $\operatorname{HasLabel}_C(\tau',f')$;
3. for every $\gamma\in\operatorname{GL}(\operatorname{Fin}n,K)$,
   

$$
\operatorname{tr}_{\tau'}(\gamma)
   =
   \alpha\bigl(\operatorname{tr}_{\tau}(\gamma)\bigr);
$$

4. for every $\gamma\in\operatorname{GL}(\operatorname{Fin}n,K)$,
   

$$
\alpha\bigl((\operatorname{zIdem}(\tau)).\operatorname{coeff}(\gamma)\bigr)
   =
   (\operatorname{zIdem}(\tau')).\operatorname{coeff}(\gamma).
$$

## D36. `Formalism.IrreducibleCountingLemmas.TYPES.DualLabel`

For the explicit field $K$ and explicit $C:\operatorname{LabelConv}_K$, the proposition $\operatorname{DualLabel}_C$ states that for every $n:\mathbb N$, every representation

$$
\tau:\operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\operatorname{Fin}n,K)\bigr),
$$

and every $f,f'\in K[X]$, if

- $\tau$ is simple;
- $\operatorname{HasLabel}_C(\tau,f)$;
- $f'$ is monic;
- $\operatorname{rootsBar}_K(f')$ is the image of $\operatorname{rootsBar}_K(f)$ under the map $\zeta\mapsto\zeta^{-1}$,

then there exists a representation $\tau'$ of $\operatorname{GL}(\operatorname{Fin}n,K)$ such that:

1. $\tau'$ is simple;
2. $\operatorname{HasLabel}_C(\tau',f')$;
3. for every $\gamma\in\operatorname{GL}(\operatorname{Fin}n,K)$,
   

$$
\operatorname{tr}_{\tau'}(\gamma)
   =
   \operatorname{tr}_{\tau}(\gamma^{-1}).
$$

## D37. `Formalism.IrreducibleCountingLemmas.TYPES.HowlettLehrer`

This declaration is stated with classical logic available. For the explicit field $K$, the proposition $\operatorname{HowlettLehrer}_K$ states that for every $n,s:\mathbb N$, every $b:\operatorname{Fin}n\to\operatorname{Fin}s$, every finite-dimensional complex vector space $V$ in Lean’s `Type`, and every complex representation $\rho$ of $\operatorname{GL}(\operatorname{Fin}n,K)$ on $V$, the following holds.

Define

$$
U=\{g\in\operatorname{GL}(\operatorname{Fin}n,K)\mid g\in\operatorname{unip}_K(b)\},
$$

and define

$$
U^-=
\{g\in\operatorname{GL}(\operatorname{Fin}n,K)\mid
g\in\operatorname{unip}_K(i\mapsto \operatorname{rev}(b(i)))\},
$$

where $\operatorname{rev}$ is the reversal permutation of $\operatorname{Fin}s$. Define the averaging map $\operatorname{avg}:V\to V$ by

$$
\operatorname{avg}(v)=\sum_{u\in U}\rho(u)(v).
$$

Then $\operatorname{avg}$ gives a bijection from the subspace of vectors fixed by $U^-$ onto the subspace of vectors fixed by $U$:

$$
\operatorname{BijOn}\bigl(
\operatorname{avg},
\{v\mid \forall u\in U^-,\ \rho(u)(v)=v\},
\{v\mid \forall u\in U,\ \rho(u)(v)=v\}
\bigr).
$$

## D38. `Formalism.IrreducibleCountingLemmas.TYPES.GGIdem`

This declaration is stated with classical logic available. For the explicit field $K$, the proposition $\operatorname{GGIdem}_K$ states that for every $n:\mathbb N$ and every additive character $\psi_0:K\to\mathbb C$, the element $e$ of the complex monoid algebra of $\operatorname{GL}(\operatorname{Fin}n,K)$ defined by

$$
e=
\sum_{u\in\operatorname{unitri}_K(n)}
\operatorname{single}(u)
\left(
|\operatorname{unitri}_K(n)|^{-1}
\cdot
\operatorname{psiU}(\psi_0,u)^{-1}
\right)
$$

satisfies

$$
e\cdot e=e.
$$

The inverse of the cardinality and the inverse of $\operatorname{psiU}(\psi_0,u)$ are taken in $\mathbb C$.

## D39. `Formalism.IrreducibleCountingLemmas.TYPES.CentralIdem`

For the explicit field $K$, the proposition $\operatorname{CentralIdem}_K$ states that for every $n:\mathbb N$, the following three assertions hold.

1. For every simple representation $\tau$ of $\operatorname{GL}(\operatorname{Fin}n,K)$,
   

$$
\operatorname{zIdem}(\tau)\cdot\operatorname{zIdem}(\tau)
   =
   \operatorname{zIdem}(\tau),
$$

   and for every element $a$ of the complex monoid algebra of $\operatorname{GL}(\operatorname{Fin}n,K)$,
   

$$
\operatorname{zIdem}(\tau)\cdot a
   =
   a\cdot\operatorname{zIdem}(\tau).
$$

2. For every two simple representations $\tau,\tau'$ of $\operatorname{GL}(\operatorname{Fin}n,K)$, if there is no isomorphism between $\tau$ and $\tau'$, then
   

$$
\operatorname{zIdem}(\tau)\cdot\operatorname{zIdem}(\tau')=0.
$$

3. For every $m:\mathbb N$ and every family
   

$$
\tau:\operatorname{Fin}m\to
   \operatorname{FDRep}_{\mathbb C}\bigl(\operatorname{GL}(\operatorname{Fin}n,K)\bigr),
$$

   if every $\tau(i)$ is simple, the family is pairwise non-isomorphic in the sense that $\tau(i)\cong\tau(j)$ implies $i=j$, and every simple representation of $\operatorname{GL}(\operatorname{Fin}n,K)$ is isomorphic to some $\tau(i)$, then
   

$$
\sum_{i:\operatorname{Fin}m}\operatorname{zIdem}(\tau(i))=1
$$

   in the complex monoid algebra of $\operatorname{GL}(\operatorname{Fin}n,K)$.
