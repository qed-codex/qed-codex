---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/DualPl.lean"
declarations: ["Formalism.HN.DualPolygon.ident_inner_span_eq_zero", "Formalism.HN.DualPolygon.ident_inner_spanZ_eq_zero", "Formalism.HN.DualPolygon.dualZ_inf_orth", "Formalism.HN.DualPolygon.covol_map_scaled", "Formalism.HN.DualPolygon.eq_mul_of_log_eq_add", "Formalism.HN.DualPolygon.rpow_neg_half_nat_pow", "Formalism.HN.DualPolygon.rpow_neg_half_sq_mul", "Formalism.HN.DualPolygon.ht_alg", "Formalism.HN.dual_polygon_identity"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7bb598dd7761153c25174e6e3de99b0a459921e793b92a627b9ba67ba586a08f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 57, "undecided": 35, "verified": 9, "wrong": 13}
---

# Setting

The module is a `noncomputable` section. It opens `Module` and `NumberField`; later it also opens `Formalism.HN` and, in one section, `nonZeroDivisors` and `open scoped Pointwise`. All declarations below live in the namespace `Formalism.HN.DualPolygon`, except D57, which lives in `Formalism.HN`.

Throughout, $K$ is a number field and $\mathcal O_K$ denotes its ring of integers; $\operatorname{InfinitePlace} K$ is the type of infinite places. We write

$$
E_{K,\iota}:=\operatorname{EuclideanSpace}_{\mathbb R}\bigl(\operatorname{InfinitePlace}K\times \iota\times \operatorname{Fin}2\bigr).
$$

For $p=(v,i,j)\in \operatorname{InfinitePlace}K\times \iota\times \operatorname{Fin}2$, the third coordinate is $j=p.2.2$.

The ambient contexts used below are:

- **Defs context:** $K,V,\iota$ are types in `Type`; assumptions
  

$$
[\operatorname{Field}K],\ [\operatorname{NumberField}K],\
  [\operatorname{AddCommGroup}V],\ [\operatorname{Module}K V],\
  [\operatorname{Module}(\mathcal O_K)V],\ [\operatorname{IsScalarTower}(\mathcal O_K)K V],\
  [\operatorname{Fintype}\iota],\ [\operatorname{DecidableEq}\iota].
$$

- **Assumptions context:** the Defs context plus $[\operatorname{StarRing}K]$. D10 additionally assumes $[\operatorname{IsTotallyComplex}K]$.
- **Zlat context:** a type $E$ in an arbitrary universe, with
  

$$
[\operatorname{NormedAddCommGroup}E],\ [\operatorname{InnerProductSpace}\mathbb R E],\
  [\operatorname{FiniteDimensional}\mathbb R E].
$$

- **Diff context:** $K,V$ in `Type`, with
  

$$
[\operatorname{Field}K],[\operatorname{NumberField}K],[\operatorname{AddCommGroup}V],
  [\operatorname{Module}K V],[\operatorname{Module}(\mathcal O_K)V],
  [\operatorname{IsScalarTower}(\mathcal O_K)K V].
$$

- **Twist context:** $K,W$ in `Type`, with
  

$$
[\operatorname{Field}K],[\operatorname{NumberField}K],[\operatorname{AddCommGroup}W],
  [\operatorname{Module}K W],[\operatorname{Module}(\mathcal O_K)W],
  [\operatorname{IsScalarTower}(\mathcal O_K)K W],[\operatorname{FiniteDimensional}K W].
$$

  A local instance `Ideal.Quotient.field` is enabled. D24 omits the finite-dimensional assumption.
- **TwistInt context:** as Twist context, with `open scoped Pointwise`; individual theorems add $[\operatorname{StarRing}K]$ or $[\operatorname{IsTotallyComplex}K]$ as stated.
- **Main context:** $K,V,\iota$ in `Type`, with
  

$$
[\operatorname{Field}K],[\operatorname{NumberField}K],[\operatorname{StarRing}K],
  [\operatorname{AddCommGroup}V],[\operatorname{Module}K V],
  [\operatorname{Module}(\mathcal O_K)V],[\operatorname{IsScalarTower}(\mathcal O_K)K V],
  [\operatorname{Fintype}\iota],[\operatorname{DecidableEq}\iota].
$$

  D31–D35 omit the `Fintype` and `DecidableEq` assumptions.
- **Key/HtDual/DD/HNDual context:** $K,V,\iota$ in `Type`, with
  

$$
[\operatorname{Field}K],[\operatorname{NumberField}K],[\operatorname{StarRing}K],
  [\operatorname{IsTotallyComplex}K],
  [\operatorname{AddCommGroup}V],[\operatorname{Module}K V],
  [\operatorname{Module}(\mathcal O_K)V],[\operatorname{IsScalarTower}(\mathcal O_K)K V],
  [\operatorname{Fintype}\iota],[\operatorname{DecidableEq}\iota].
$$

D1. `Formalism.HN.DualPolygon.cE`

Under the Defs context, with no explicit arguments, this defines a real-linear endomorphism

$$
\operatorname{cE}:E_{K,\iota}\to E_{K,\iota}.
$$

In coordinates, for $w\in E_{K,\iota}$ and $p=(v,i,j)$,

$$
(\operatorname{cE}w)(p)=\begin{cases} w(p),&j=0,\\ -w(p),&j=1.\end{cases}
$$

Equivalently, it is the coordinatewise sign change on the second factor $\operatorname{Fin}2$. It is defined as the composite of the standard $L^2$-linear equivalence, a coordinatewise projection multiplied by the sign $1$ or $-1$, and the inverse $L^2$-linear equivalence. The definition is noncomputable.

D2. `Formalism.HN.DualPolygon.cE_apply`

Under the Defs context, for $w\in E_{K,\iota}$ and $p=(v,i,j)\in \operatorname{InfinitePlace}K\times\iota\times\operatorname{Fin}2$,

$$
(\operatorname{cE}w)(p)=
\begin{cases}
1\cdot w(p),&j=0,\\
-1\cdot w(p),&j=1.
\end{cases}
$$

The proof unfolds the definition of `cE` and simplifies the two cases $j=0$ and $j=1$.

D3. `Formalism.HN.DualPolygon.tdualLat`

Under the Defs context, the explicit parameter is $A:\operatorname{Submodule}(\mathcal O_K)V$. It defines an $\mathcal O_K$-submodule

$$
\operatorname{tdualLat}A\le \operatorname{Module.Dual}K V
$$

by

$$
\operatorname{tdualLat}A
=
\left\{f:\operatorname{Module.Dual}K V\ \middle|\ 
\forall x\in A,\ \exists z\in\mathbb Z,\ 
\operatorname{Trace}_{\mathbb Q}^K(f(x))=z
\right\}.
$$

Here $f(x)\in K$. The zero, addition and scalar multiplication clauses are proved by the evident integer-valued trace conditions.

D4. `Formalism.HN.DualPolygon.annO`

Under the Defs context, the explicit parameter is $N:\operatorname{Submodule}(\mathcal O_K)V$. It defines the $\mathcal O_K$-submodule

$$
\operatorname{annO}N\le \operatorname{Module.Dual}K V
$$

by

$$
\operatorname{annO}N
=
\{f:\operatorname{Module.Dual}K V\mid \forall x\in N,\ f(x)=0\}.
$$

The submodule structure is the usual annihilator structure.

D5. `Formalism.HN.DualPolygon.ident_trace_eq`

Let $K$ be a number field with $[\operatorname{IsTotallyComplex}K]$. For $a:K$,

$$
\left(\operatorname{Trace}_{\mathbb Q}^K(a):\mathbb Q\right)_{\mathbb R}
=
\sum_{v:\operatorname{InfinitePlace}K}2\operatorname{Re}(v(a)).
$$

The proof uses `trace_eq_sum_embeddings` to write the trace as a sum over complex embeddings, groups the embeddings by infinite place, takes real parts, and uses that a totally complex place has exactly two conjugate embeddings.

D6. `Formalism.HN.DualPolygon.cE_cE`

Under the Assumptions context, for $w\in E_{K,\iota}$,

$$
\operatorname{cE}(\operatorname{cE}w)=w.
$$

The proof compares coordinates and uses D2; the sign squared is $1$.

D7. `Formalism.HN.DualPolygon.inner_cE`

Under the Assumptions context, for $w,w'\in E_{K,\iota}$,

$$
\langle \operatorname{cE}w,\operatorname{cE}w'\rangle_{\mathbb R}
=
\langle w,w'\rangle_{\mathbb R}.
$$

The proof uses the coordinate formula for the inner product on $L^2$-Euclidean space and D2; each coordinate contributes with sign squared $1$.

D8. `Formalism.HN.DualPolygon.ident_fcoord_dual`

Under the Assumptions context, let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to M_\iota(\mathbb C)$, and assume $hX:\forall v,\ \det X(v)$ is a unit. For $v:\operatorname{InfinitePlace}K$ and $f:\operatorname{Module.Dual}K V$,

$$
\operatorname{fcoord}(b^{\mathrm{dual}})(\operatorname{dualFrame}X)(v)(f)
=
(X(v))^{T}\cdot
\bigl(v(f(b_i))\bigr)_i.
$$

Here the right side is matrix-vector multiplication by the transpose matrix. The proof uses that the transpose of a unit matrix has unit determinant, identifies the coordinates of $f$ in the dual basis, unfolds `fcoord` and `dualFrame`, and cancels the inverse matrix using nonsingularity.

D9. `Formalism.HN.DualPolygon.ident_sum_fcoord`

Under the Assumptions context, with $b,X,hX,v,f,x$ as in D8, one has

$$
\sum_i
\operatorname{fcoord}(b^{\mathrm{dual}})(\operatorname{dualFrame}X)(v)(f)_i
\,
\operatorname{fcoord}(b)(X)(v)(x)_i
=
v(f(x)).
$$

The proof rewrites the first factor by D8, interprets the sum as a dot product, uses matrix identities for $X^{T}$, $X^{-1}$, expands $x$ in the basis $b$, and simplifies.

D10. `Formalism.HN.DualPolygon.inner_realize_alt`

Assume additionally $[\operatorname{IsTotallyComplex}K]$. Let $b,X,hX$ be as above, $x:V$, and $f:\operatorname{Module.Dual}K V$. Then

$$
\left\langle
\operatorname{realize}(b,X)(x),
\,
2\,\operatorname{cE}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X)(f)\bigr)
\right\rangle_{\mathbb R}
=
\left(\operatorname{Trace}_{\mathbb Q}^K(f(x)):\mathbb Q\right)_{\mathbb R}.
$$

The proof combines D5, the coordinate formula for the inner product, the coordinate formulas for `realize`, D9, and comparison of real and imaginary parts.

D11. `Formalism.HN.DualPolygon.ident_mem_zl`

In the Assumptions context, let $E$ be a type in an arbitrary universe with $[\operatorname{NormedAddCommGroup}E]$ and $[\operatorname{InnerProductSpace}\mathbb R E]$. For an additive homomorphism $\rho:V\to E$, a submodule $N:\operatorname{Submodule}(\mathcal O_K)V$, and $w:E$,

$$
w\in \operatorname{zl}(\rho,N)
\iff
\exists x\in N,\ \rho(x)=w.
$$

This is true by definition of `zl`.

D12. `Formalism.HN.DualPolygon.span_zl_top`

Assume $[\operatorname{IsTotallyComplex}K]$. Let $b,X,hX$ be as above, let $N:\operatorname{Submodule}(\mathcal O_K)V$, assume $N$ is finitely generated and $\operatorname{span}_K(N)=V$. Then

$$
\operatorname{span}_{\mathbb R}\bigl(\operatorname{zl}(\operatorname{realize}(b,X),N)\bigr)
=
\top
\quad\text{in }E_{K,\iota}.
$$

The proof uses `place_lattice_structure` to get discreteness and rank, takes a $\mathbb Z$-basis of the lattice, uses linear independence over $\mathbb R$, compares dimensions, and uses $\operatorname{finrank}_{\mathbb Q}K=2\operatorname{nPl}K$ from `sizeMu_finrank_eq`.

D13. `Formalism.HN.DualPolygon.ident_inner_span_eq_zero`

Let $E$ be a real inner product space, $S\subseteq E$, $z\in E$, and assume

$$
\forall u\in S,\quad \langle u,z\rangle_{\mathbb R}=0.
$$

Then for every $u\in \operatorname{span}_{\mathbb R}S$,

$$
\langle u,z\rangle_{\mathbb R}=0.
$$

The proof is induction on the real span.

D14. `Formalism.HN.DualPolygon.ident_inner_spanZ_eq_zero`

With the same assumptions as D13, for every $u\in \operatorname{span}_{\mathbb Z}S$,

$$
\langle u,z\rangle_{\mathbb R}=0.
$$

The proof is induction on the integer span, reducing integer scalar multiplication to real scalar multiplication.

D15. `Formalism.HN.DualPolygon.dualZ_zl_eq`

Assume $[\operatorname{IsTotallyComplex}K]$. Let $b,X,hX$ be as above, $A:\operatorname{Submodule}(\mathcal O_K)V$ finitely generated with $\operatorname{span}_K A=V$, and $N:\operatorname{Submodule}(\mathcal O_K)V$. Put

$$
\rho=\operatorname{realize}(b,X),\qquad
\rho'=\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X).
$$

Then

$$
\begin{aligned}
&\operatorname{dualZ}(\operatorname{zl}(\rho,A))
\cap
\left(\operatorname{span}_{\mathbb R}(\operatorname{zl}(\rho,N))^\perp\right)_{\mathbb Z}\\
&=
\operatorname{zl}\!\left(\rho',
\operatorname{tdualLat}A\cap \operatorname{annO}N
\right)
\ \text{under the map }(2\operatorname{cE})|_{\mathbb Z}.
\end{aligned}
$$

Here the orthogonal complement is taken in $E_{K,\iota}$ and then restricted to $\mathbb Z$. The proof shows first that inner products of $\rho(x)$ with $2\operatorname{cE}(\rho'(f))$ compute the trace of $f(x)$, then proves the two inclusions. For the forward inclusion it chooses a $K$-basis of $A$, uses integer-valuedness of the dual lattice to construct a dual element $f$, and identifies its image with the given point using D12 and D14. The reverse inclusion checks the defining integrality and annihilation conditions using the same trace formula.

D16. `Formalism.HN.DualPolygon.dualZ_inf_orth`

In the Zlat context, let $L,S\le E$ be $\mathbb Z$-submodules with $S\le L$. Then

$$
\operatorname{dualZ}L
\cap
\left(\operatorname{span}_{\mathbb R}S\right)^\perp
=
\operatorname{dualZ}\bigl(\operatorname{quot}L S\bigr).
$$

The proof compares both sides using `duality_mem_dualZ`. It shows that the real span of the quotient embeds into the orthogonal complement of $\operatorname{span}_{\mathbb R}S$, and that pairing with the orthogonal projection kills the orthogonal component.

D17. `Formalism.HN.DualPolygon.covol_map_scaled`

In the Zlat context, let $\varphi:E\to E$ be real-linear, $c>0$, and assume

$$
\forall x,y,\quad
\langle \varphi x,\varphi y\rangle_{\mathbb R}
=
c^2\langle x,y\rangle_{\mathbb R}.
$$

For a $\mathbb Z$-submodule $M\le E$ with discrete topology, one has

$$
\operatorname{DiscreteTopology}\bigl(M.\mathrm{map}(\varphi|_{\mathbb Z})\bigr)
\land
\operatorname{rk}\bigl(M.\mathrm{map}(\varphi|_{\mathbb Z})\bigr)=\operatorname{rk}M
\land
\operatorname{covol}\bigl(M.\mathrm{map}(\varphi|_{\mathbb Z})\bigr)
=
c^{\operatorname{rk}M}\operatorname{covol}M.
$$

The proof first shows $\varphi$ is injective from $c>0$. It transports discreteness through the inverse linear equivalence, obtains the rank via the induced $\mathbb Z$-linear equivalence, and computes covolume by Gram determinants: the Gram matrix scales by $c^2$, so its determinant scales by $(c^2)^{\operatorname{rk}M}$.

D18. `Formalism.HN.DualPolygon.misc_mem_dual_one`

In the Diff context, for $t:K$,

$$
t\in \operatorname{dual}_{\mathbb Z,\mathbb Q}\bigl(1\bigr)
\iff
\forall s:\mathcal O_K,\ \exists z\in\mathbb Z,\ 
\operatorname{Trace}_{\mathbb Q}^K(t\cdot s)=z,
$$

where $1$ is the unit fractional ideal of $K$. The proof uses `FractionalIdeal.mem_dual` and rewrites the trace pairing.

D19. `Formalism.HN.DualPolygon.misc_diff_mul`

In the Diff context,

$$
\left(\operatorname{differentIdeal}_{\mathbb Z}(\mathcal O_K)\right)
\cdot
\operatorname{dual}_{\mathbb Z,\mathbb Q}(1)
=
1
$$

as fractional ideals of $\mathcal O_K$. The proof rewrites the different ideal using `coeIdeal_differentIdeal` and uses that the dual of the unit ideal is nonzero, so it is inverse to the different ideal.

D20. `Formalism.HN.DualPolygon.dual_inf_ann_eq`

In the Diff context, for $A,N:\operatorname{Submodule}(\mathcal O_K)V$,

$$
\operatorname{dualLat}A\cap\operatorname{annO}N
=
\mathfrak d\cdot
\bigl(\operatorname{tdualLat}A\cap\operatorname{annO}N\bigr),
$$

where $\mathfrak d=\operatorname{differentIdeal}_{\mathbb Z}(\mathcal O_K)$. The proof proves the two inclusions. The forward inclusion uses D18 and D19 to show that multiplying by an element of $\mathfrak d$ lands in the trace-integral dual. The reverse inclusion uses the same product identity to show that elements of $\mathfrak d$ times trace-integral dual elements satisfy the integral trace condition defining `dualLat`.

D21. `Formalism.HN.DualPolygon.twist_span_smul`

In the Twist context, let $X\le W$ be an $\mathcal O_K$-submodule, $\mathfrak a\trianglelefteq\mathcal O_K$, and assume $\mathfrak a\ne 0$. Then

$$
\operatorname{span}_K(\mathfrak a\cdot X)
=
\operatorname{span}_K X
$$

inside $W$. The proof uses $\mathfrak a X\le X$ for one inclusion and, for the other, chooses a nonzero $\alpha\in\mathfrak a$ and writes each $x\in X$ as $(\alpha)^{-1}\cdot(\alpha x)$ in the $K$-span.

D22. `Formalism.HN.DualPolygon.twist_prime_le`

In the Twist context, let $X\le W$ be finitely generated, let $\mathfrak p\trianglelefteq\mathcal O_K$ be a nonzero maximal ideal. Then

$$
\bigl(\mathfrak p X:X\bigr)
\le
\operatorname{absNorm}(\mathfrak p)^{\operatorname{finrank}_K\operatorname{span}_K X},
$$

where the left side is the additive relative index of $\mathfrak p X$ in $X$. The proof rewrites the index as the cardinality of the quotient, identifies the quotient with a vector space over $\mathcal O_K/\mathfrak p$, uses the cardinality formula for finite modules over the residue field, and bounds the residue-field dimension by the $K$-dimension of $\operatorname{span}_K X$ via a linear independence argument.

D23. `Formalism.HN.DualPolygon.twist_le`

In the Twist context, let $\mathfrak b\trianglelefteq\mathcal O_K$ be nonzero. For every finitely generated $X\le W$,

$$
\bigl(\mathfrak b X:X\bigr)
\le
\operatorname{absNorm}(\mathfrak b)^{\operatorname{finrank}_K\operatorname{span}_K X}.
$$

The proof is by prime factorization of $\mathfrak b$. The unit case is trivial, and the prime case uses D22, the induction hypothesis, multiplicativity of the relative index, D21 to keep the $K$-span unchanged, and multiplicativity of the absolute norm.

D24. `Formalism.HN.DualPolygon.twist_torsionFree`

In the Twist context, but without the finite-dimensional assumption, $W$ is additively torsion-free:

$$
\operatorname{IsAddTorsionFree}W.
$$

That is, for every nonzero natural $n$, multiplication by $n$ on $W$ is injective. The proof converts $n\cdot a=n\cdot c$ to $(n:K)a=(n:K)c$ and uses injectivity of scalar multiplication by the nonzero field element $n$.

D25. `Formalism.HN.DualPolygon.twist_finrank_int`

Assume $[\operatorname{StarRing}K]$. In the TwistInt context, for a finitely generated $\mathcal O_K$-submodule $X\le W$,

$$
\operatorname{finrank}_{\mathbb Z}X
=
\operatorname{finrank}_{\mathbb Q}K\cdot
\operatorname{finrank}_K\operatorname{span}_K X.
$$

The proof uses `place_lattice_structure` with a chosen $K$-basis of $W$ and the identity matrix $X$. The realization map is injective, giving a $\mathbb Z$-linear equivalence between $X$ and its image lattice; then the rank formula follows.

D26. `Formalism.HN.DualPolygon.twist_int`

In the TwistInt context, let $X\le W$ be finitely generated, $m\in\mathbb N$, $m\ne0$. Then

$$
\bigl((m)X:X\bigr)=m^{\operatorname{finrank}_{\mathbb Z}X}.
$$

The proof uses torsion-freeness and finite generation over $\mathbb Z$. Multiplication by $m$ gives a bijection $X\to mX$, and the absolute determinant of this map is $m^{\operatorname{finrank}_{\mathbb Z}X}$, which equals the relative index.

D27. `Formalism.HN.DualPolygon.twist_absNorm_nat`

In the TwistInt context, for $m\in\mathbb N$,

$$
\operatorname{absNorm}\bigl((m)\bigr)
=
m^{\operatorname{finrank}_{\mathbb Q}K},
$$

where $(m)$ is the principal ideal generated by $m$ in $\mathcal O_K$. The proof rewrites $m$ as the image of an integer, applies the norm formula for algebra maps, and uses $\operatorname{rank}_{\mathbb Z}\mathcal O_K=\operatorname{finrank}_{\mathbb Q}K$.

D28. `Formalism.HN.DualPolygon.twist_index`

Assume $[\operatorname{StarRing}K]$ and $[\operatorname{IsTotallyComplex}K]$. In the TwistInt context, let $X\le W$ be finitely generated, $\mathfrak b\trianglelefteq\mathcal O_K$, $\mathfrak b\ne0$. Then

$$
\bigl(\mathfrak b X:X\bigr)
=
\operatorname{absNorm}(\mathfrak b)^{\operatorname{finrank}_K\operatorname{span}_K X}.
$$

The proof lets $m=\operatorname{absNorm}\mathfrak b$. Since $m\in\mathfrak b$, write $(m)=\mathfrak c\mathfrak b$. It compares D26 for $m$ with the product of the relative indices for $\mathfrak b$ and $\mathfrak c$, uses D23 as an upper bound, and uses D27 together with the formula for $\operatorname{finrank}_{\mathbb Z}X$ from D25 to force equality.

D29. `Formalism.HN.DualPolygon.dualFrame_unit`

In the Main context, let $X:\operatorname{InfinitePlace}K\to M_\iota(\mathbb C)$ and assume $hX:\forall v,\det X(v)$ is a unit. Then

$$
\forall v,\quad \det(\operatorname{dualFrame}X(v))\text{ is a unit}.
$$

The proof unfolds $\operatorname{dualFrame}$ as the inverse transpose and uses that the determinant of the inverse transpose is the inverse of the determinant of the transpose.

D30. `Formalism.HN.DualPolygon.dualFrame_dualFrame`

In the Main context, with $X,hX$ as above,

$$
\operatorname{dualFrame}(\operatorname{dualFrame}X)=X.
$$

The proof is pointwise in $v$ and uses that the inverse of the inverse transpose is the original matrix.

D31. `Formalism.HN.DualPolygon.exists_basis_in`

In the Main context with the `Fintype` and `DecidableEq` assumptions omitted, let $A\le V$ be an $\mathcal O_K$-submodule, assume $[\operatorname{FiniteDimensional}K V]$ and $\operatorname{span}_K A=V$. Then there exist $n\in\mathbb N$ and a $K$-basis $e_0,\dots,e_{n-1}$ of $V$ such that every $e_i$ lies in $A$. The proof chooses a $K$-linearly independent subset of $A$ spanning $V$, converts it to a basis, and reindexes it by $\operatorname{Fin}n$.

D32. `Formalism.HN.DualPolygon.exists_int_smul_mem`

In the Main context with the `Fintype` and `DecidableEq` assumptions omitted, let $A\le V$ be an $\mathcal O_K$-submodule, let $e_0,\dots,e_{n-1}$ be a $K$-basis of $V$ with all $e_i\in A$, and let $w\in V$. Then there exists a nonzero integer $c$ such that

$$
(c:K)\cdot w\in A.
$$

The proof applies `exists_integral_multiples` to the finitely many coordinates of $w$ in the basis $e$, expands $w$ in that basis, and uses that integral multiples of the coordinates give elements of $\mathcal O_K$, so their products with the $e_i$ remain in $A$.

D33. `Formalism.HN.DualPolygon.dualLat_le_span`

In the Main context with the `Fintype` and `DecidableEq` assumptions omitted, let $A\le V$, let $e$ be a $K$-basis of $V$, and assume every basis vector lies in $A$. Then

$$
\operatorname{dualLat}A
\le
\operatorname{span}_{\mathcal O_K}\bigl(e^{\mathrm{dual}}\bigr).
$$

The proof writes any $f\in\operatorname{dualLat}A$ in the dual basis $e^{\mathrm{dual}}$, observes that each coefficient is the value $f(e_i)$, which lies in the image of $\mathcal O_K$ in $K$ because $e_i\in A$, and concludes that $f$ is an $\mathcal O_K$-linear combination of the dual basis.

D34. `Formalism.HN.DualPolygon.dualLat_fg`

In the Main context with the `Fintype` and `DecidableEq` assumptions omitted, assume $[\operatorname{FiniteDimensional}K V]$. Let $A\le V$ be an $\mathcal O_K$-submodule with $\operatorname{span}_K A=V$. Then $\operatorname{dualLat}A$ is finitely generated. The proof uses D31 to choose a $K$-basis contained in $A$, D33 to bound $\operatorname{dualLat}A$ by the finite $\mathcal O_K$-span of the dual basis, and the fact that submodules of finitely generated modules over a Noetherian ring are finitely generated.

D35. `Formalism.HN.DualPolygon.dualLat_span`

In the Main context with the `Fintype` and `DecidableEq` assumptions omitted, assume $[\operatorname{FiniteDimensional}K V]$. Let $A\le V$ be finitely generated and assume $\operatorname{span}_K A=V$. Then

$$
\operatorname{span}_K(\operatorname{dualLat}A)
=
\operatorname{Module.Dual}K V.
$$

The proof chooses a basis $e$ of $V$ contained in $A$, applies `PlaceLattice.exists_denom` to get a nonzero integer $y$ such that $A\le\operatorname{span}_{\mathcal O_K}(y^{-1}e)$, shows that $y\,e^{\mathrm{dual}}_i\in\operatorname{dualLat}A$ for every $i$, and therefore that the dual basis is in the $K$-span of $\operatorname{dualLat}A$.

D36. `Formalism.HN.DualPolygon.eq_mul_of_log_eq_add`

For real $a,b,c$ with $a>0,b>0,c>0$, if

$$
\log a=\log b+\log c,
$$

then

$$
a=bc.
$$

The proof rewrites the right side as $\log(bc)$ and uses injectivity of $\log$ on positive reals.

D37. `Formalism.HN.DualPolygon.key_lemma`

In the Key context, let $b$ be a $K$-basis of $V$, $X:\operatorname{InfinitePlace}K\to M_\iota(\mathbb C)$, $hX:\forall v,\det X(v)$ is a unit, $A\le V$ finitely generated with $\operatorname{span}_K A=V$, $N\le V$, and assume

$$
\operatorname{IsSat}\bigl(\operatorname{realize}(b,X),A,N\bigr).
$$

Then

$$
\operatorname{rk}_K(\operatorname{dualLat}A\cap\operatorname{annO}N)
+\operatorname{rk}_K N
=
\operatorname{finrank}_K V,
$$

and

$$
\begin{aligned}
&\operatorname{covol}\!\left(\operatorname{zl}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\cap\operatorname{annO}N\bigr)\right)\\
&\quad\cdot
\operatorname{covol}\!\left(\operatorname{zl}(\operatorname{realize}(b,X),A)\right)
\cdot
2^{\operatorname{finrank}_{\mathbb Q}K\cdot
\operatorname{rk}_K(\operatorname{dualLat}A\cap\operatorname{annO}N)}\\
&=
|\Delta_K|^{\operatorname{rk}_K(\operatorname{dualLat}A\cap\operatorname{annO}N)}
\cdot
\operatorname{covol}\!\left(\operatorname{zl}(\operatorname{realize}(b,X),N)\right),
\end{aligned}
$$

where $\Delta_K=\operatorname{discr}K$. The proof uses D20 to replace $\operatorname{dualLat}A\cap\operatorname{annO}N$ by the different-ideal twist of the trace-dual annihilator, D21 to compare $K$-spans, D22–D28 to compute the relative index as $|\Delta_K|^r$, D15 and D16 to identify the dual lattice of the quotient, D17 to control the scaling by $\frac12\operatorname{cE}$, and `degQuot`/`duality_basic` to compare covolumes and degrees. The rank identity is extracted from the additive degree/rank formula for the quotient.

D38. `Formalism.HN.DualPolygon.rpow_neg_half_nat_pow`

For real $D>0$ and $k\in\mathbb N$,

$$
D^{-k/2}=\bigl(D^{-1/2}\bigr)^k.
$$

The proof rewrites natural powers as real powers, combines exponents using `Real.rpow_mul`, and simplifies.

D39. `Formalism.HN.DualPolygon.rpow_neg_half_sq_mul`

For real $D>0$,

$$
\bigl(D^{-1/2}\bigr)^2 D=1.
$$

The proof rewrites the square as a real power, combines exponents, and uses $D^{-1}D=1$.

D40. `Formalism.HN.DualPolygon.ht_alg`

Let $f,r,j\in\mathbb N$ and $D,u,c_R,c_L,c_S\in\mathbb R$. Assume

$$
u^2D=1,\qquad
c_Rc_L2^{2fr}=D^r c_S.
$$

Then

$$
2^{fr}u^r c_R\cdot
2^{f(r+j)}u^{r+j}c_L
=
2^{fj}u^j c_S.
$$

The proof is a direct algebraic rearrangement, using $(u^2)^r$ and the two assumed identities.

D41. `Formalism.HN.DualPolygon.ht_dual_ann`

In the HtDual context, let $b,X,hX,A,hA,hsp,N,hN$ be as in D37, with $hN:\operatorname{IsSat}(\operatorname{realize}(b,X),A,N)$. Then

$$
\operatorname{ht}(b^{\mathrm{dual}},\operatorname{dualFrame}X,
\operatorname{dualLat}A\cap\operatorname{annO}N)
\cdot
\operatorname{ht}(b,X,A)
=
\operatorname{ht}(b,X,N).
$$

The proof starts from D37, sets $D=|\Delta_K|$ and $u=D^{-1/2}$, uses D38 and D39 to rewrite the discriminant powers, uses $\operatorname{finrank}_{\mathbb Q}K=2\operatorname{nPl}K$, and applies D40 with the rank and covolume data from D37.

D42. `Formalism.HN.DualPolygon.ht_bot`

In the HtDual context, for any $b,X$,

$$
\operatorname{ht}(b,X,\bot)=1.
$$

The proof uses that $\operatorname{rk}_K\bot=0$, that $\operatorname{zl}(\rho,\bot)=\bot$, and the basic covolume value $\operatorname{covol}(\bot)=1$.

D43. `Formalism.HN.DualPolygon.annO_bot`

In the HtDual context with $[\operatorname{StarRing}K]$, $[\operatorname{IsTotallyComplex}K]$, $[\operatorname{Fintype}\iota]$, and $[\operatorname{DecidableEq}\iota]$ omitted,

$$
\operatorname{annO}(\bot)=\top
$$

as submodules of $\operatorname{Module.Dual}K V$. The proof checks that every dual element annihilates the zero submodule.

D44. `Formalism.HN.DualPolygon.ht_dual`

In the HtDual context, with $b,X,hX,A,hA,hsp$ as above,

$$
\operatorname{ht}(b^{\mathrm{dual}},\operatorname{dualFrame}X,\operatorname{dualLat}A)
\cdot
\operatorname{ht}(b,X,A)
=
1.
$$

The proof applies D41 with $N=\bot$. By D43, $\operatorname{annO}\bot=\top$, so the intersection with $\operatorname{annO}\bot$ is just $\operatorname{dualLat}A$; by D42, the right side is $1$.

D45. `Formalism.HN.DualPolygon.rkK_dualLat`

In the HtDual context, with $b,A,hA,hsp$ as above,

$$
\operatorname{rk}_K(\operatorname{dualLat}A)=\operatorname{finrank}_K V.
$$

The proof uses D35 to see that the $K$-span of $\operatorname{dualLat}A$ is the whole dual space, and then uses equality of the dimensions of a space and its dual.

D46. `Formalism.HN.DualPolygon.realize_eval`

In the DD context, for $b,X,hX,x$,

$$
\operatorname{realize}\bigl(
b^{\mathrm{dual}\,\mathrm{dual}},
\operatorname{dualFrame}(\operatorname{dualFrame}X)
\bigr)
\bigl(\operatorname{Module.Dual.eval}K V(x)\bigr)
=
\operatorname{realize}(b,X)(x).
$$

The proof uses D30 to remove the double dual frame, identifies the coordinates in the double dual basis with the original coordinates, and then compares the coordinate formulas for `realize`.

D47. `Formalism.HN.DualPolygon.dual_dual`

In the DD context, let $b,X,hX,A,hA,hsp$ be as above. Then

$$
\bigl(\operatorname{dualLat}(\operatorname{dualLat}A)\bigr)
\ \text{pulled back along the evaluation map}\ \operatorname{Module.Dual.eval}K V
=
A.
$$

More precisely,

$$
(\operatorname{dualLat}(\operatorname{dualLat}A))
\operatorname{comap}
\bigl((\operatorname{Module.Dual.eval}K V)|_{\mathcal O_K}\bigr)
=
A.
$$

The proof lets $A_2$ be the left side. It first shows $A\le A_2$. It proves that $A_2$ is finitely generated and spans $V$, then uses D44 twice and D46 to show $\operatorname{ht}(b,X,A_2)=\operatorname{ht}(b,X,A)$. Since the ranks agree, the covolumes agree. The relative index of $A$ in $A_2$ is therefore $1$, which forces $A_2\le A$, hence equality.

D48. `Formalism.HN.DualPolygon.sat_exists`

In the HNDual context, let $b,X,hX,A,hA,N$ with $N\le A$. Then there exists $N'$ such that

$$
N\le N',\qquad
\operatorname{IsSat}(\operatorname{realize}(b,X),A,N'),
$$

$$
\operatorname{rk}(\operatorname{realize}(b,X),N')
=
\operatorname{rk}(\operatorname{realize}(b,X),N),
$$

and

$$
\deg(\operatorname{realize}(b,X),N)
\le
\deg(\operatorname{realize}(b,X),N').
$$

The proof uses `place_lattice_structure` for $A$, `real_saturation_property`, `Formalism.F.saturProps`, and the basic saturation properties to obtain a saturation with the same rank and no smaller degree.

D49. `Formalism.HN.DualPolygon.sat_of_ann`

In the HNDual context, let $b,X,hX,A,hA,hsp$, and let $R\le\operatorname{dualLat}A$. Then there exists $N\le A$ such that

$$
\operatorname{IsSat}(\operatorname{realize}(b,X),A,N),
$$

$$
R\le \operatorname{dualLat}A\cap\operatorname{annO}N,
$$

and

$$
\operatorname{rk}_K R+\operatorname{rk}_K N=\operatorname{finrank}_K V.
$$

The proof chooses a basis of $A$ spanning $V$, defines $W$ as the dual coannihilator of the $K$-span of $R$, and sets $N=A\cap W$. It shows $\operatorname{span}_K N=W$ using D32, obtains the rank identity from duality of $W$ and its coannihilator, and proves saturation via the rank characterization of saturation. The annihilation condition is immediate from $N\le W$.

D50. `Formalism.HN.DualPolygon.deg_R`

In the HNDual context, let $b,X,hX,A,hA,hsp,N,hN$ with $hN:\operatorname{IsSat}(\operatorname{realize}(b,X),A,N)$. Then

$$
\begin{aligned}
&\deg\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\cap\operatorname{annO}N\bigr)\\
&=
\deg(\operatorname{realize}(b,X),N)
-\deg(\operatorname{realize}(b,X),A)
+\left(\log2-\frac{\log|\Delta_K|}{\operatorname{finrank}_{\mathbb Q}K}\right)
\cdot
\operatorname{rk}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\cap\operatorname{annO}N\bigr),
\end{aligned}
$$

and

$$
\operatorname{rk}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\cap\operatorname{annO}N\bigr)
=
\operatorname{rk}(\operatorname{realize}(b,X),A)
-\operatorname{rk}(\operatorname{realize}(b,X),N).
$$

The proof takes logarithms of the covolume identity in D37, expands using positivity of covolumes, substitutes the rank identities from `place_lattice_structure`, and solves for the degree.

D51. `Formalism.HN.DualPolygon.corr_R`

In the HNDual context, let $b,X,hX,A,hA,hsp$, and $R\le\operatorname{dualLat}A$. Then there exists $N\le A$ such that

$$
\operatorname{IsSat}(\operatorname{realize}(b,X),A,N),
$$

$$
\operatorname{rk}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),R\bigr)
=
\operatorname{rk}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\cap\operatorname{annO}N\bigr),
$$

and

$$
\deg\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),R\bigr)
\le
\deg\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\cap\operatorname{annO}N\bigr).
$$

The proof uses D49 to choose a saturated $N$ with $R\le\operatorname{dualLat}A\cap\operatorname{annO}N$ and the complementary rank identity. It then compares ranks using D37 and obtains the degree inequality from monotonicity of degree under inclusion for equal-rank submodules.

D52. `Formalism.HN.DualPolygon.dual_ne_bot`

In the HNDual context, let $b,A,hA,hsp$, and assume $A\ne\bot$. Then

$$
\operatorname{dualLat}A\ne\bot.
$$

The proof supposes $\operatorname{dualLat}A=\bot$. By D45 the left side has $\operatorname{rk}_K$ equal to $\operatorname{finrank}_K V$, while $\operatorname{rk}_K\bot=0$. Since $A\ne\bot$ implies $V$ is nontrivial, $\operatorname{finrank}_K V>0$, a contradiction.

D53. `Formalism.HN.DualPolygon.deg_dual`

In the HNDual context, let $b,X,hX,A,hA,hsp$. Then

$$
\begin{aligned}
&\deg\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\bigr)\\
&=
-\deg(\operatorname{realize}(b,X),A)
+\left(\log2-\frac{\log|\Delta_K|}{\operatorname{finrank}_{\mathbb Q}K}\right)
\cdot
\operatorname{rk}(\operatorname{realize}(b,X),A),
\end{aligned}
$$

and

$$
\operatorname{rk}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\bigr)
=
\operatorname{rk}(\operatorname{realize}(b,X),A).
$$

The proof applies D50 with $N=\bot$. It uses that the bottom submodule is saturated, D43, D42, and the fact that $\deg(\bot)=0$ and $\operatorname{rk}(\bot)=0$.

D54. `Formalism.HN.DualPolygon.key_one`

In the HNDual context, let $b,X,hX,A,hA,hsp$ and $\theta\in\mathbb R$. Then the following are equivalent:

$$
\forall R\le\operatorname{dualLat}A,\quad
\deg\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),R\bigr)
\le
\theta\,
\operatorname{rk}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),R\bigr),
$$

and

$$
\forall N\le A,\quad
\left(
\frac{\log|\Delta_K|}{\operatorname{finrank}_{\mathbb Q}K}-\theta
\right)
\left(
\operatorname{rk}(\operatorname{realize}(b,X),A)
-\operatorname{rk}(\operatorname{realize}(b,X),N)
\right)
\le
\deg(\operatorname{realize}(b,X),A)
-\deg(\operatorname{realize}(b,X),N),
$$

with the sign written as $\log2-\log|\Delta_K|/\operatorname{finrank}_{\mathbb Q}K-\theta$ in the source formulation after absorbing $\log2$. More exactly, the coefficient is

$$
\left(\log2-\frac{\log|\Delta_K|}{\operatorname{finrank}_{\mathbb Q}K}\right)-\theta.
$$

The proof uses D48 to replace an arbitrary $N\le A$ by a saturated $N'$ with the same rank and no smaller degree, then D50 to translate between the dual degree/rank and the original degree/rank. Conversely, it uses D51 to replace an arbitrary $R\le\operatorname{dualLat}A$ by a dual annihilator of a saturated $N$, then D50 again.

D55. `Formalism.HN.DualPolygon.key_two`

In the HNDual context, let $b,X,hX,A,hA,hsp$ and $\theta\in\mathbb R$. Then the following are equivalent:

$$
\forall R\le\operatorname{dualLat}A,\quad
\left(
\log2-\frac{\log|\Delta_K|}{\operatorname{finrank}_{\mathbb Q}K}
-\theta
\right)
\left(
\operatorname{rk}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\bigr)
-\operatorname{rk}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),R\bigr)
\right)
\le
\deg\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\bigr)
-\deg\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),R\bigr),
$$

and

$$
\forall N\le A,\quad
\deg(\operatorname{realize}(b,X),N)
\le
\theta\,
\operatorname{rk}(\operatorname{realize}(b,X),N).
$$

The proof is analogous to D54: it uses D48, D50, D51 and D53 to translate inequalities between the dual lattice and the original lattice.

D56. `Formalism.HN.DualPolygon.mu_dual`

In the HNDual context, let $b,X,hX,A,hA,hsp$, and assume $A\ne\bot$. Then

$$
\operatorname{muMax}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\bigr)
=
\left(\log2-\frac{\log|\Delta_K|}{\operatorname{finrank}_{\mathbb Q}K}\right)
-\operatorname{muMin}(\operatorname{realize}(b,X),A),
$$

and

$$
\operatorname{muMin}\bigl(\operatorname{realize}(b^{\mathrm{dual}},\operatorname{dualFrame}X),
\operatorname{dualLat}A\bigr)
=
\left(\log2-\frac{\log|\Delta_K|}{\operatorname{finrank}_{\mathbb Q}K}\right)
-\operatorname{muMax}(\operatorname{realize}(b,X),A).
$$

The proof uses `place_lattice_structure` and D52 to know that both $A$ and $\operatorname{dualLat}A$ are nonzero lattices. It applies the slope characterization `slope_characterization` to both sides. D54 gives an equivalence characterizing $\operatorname{muMax}$ of the dual in terms of $\operatorname{muMin}$ of the original lattice, and D55 gives an equivalence characterizing $\operatorname{muMin}$ of the dual in terms of $\operatorname{muMax}$ of the original lattice. Antisymmetry of real inequalities then yields the two equalities.

D57. `Formalism.HN.dual_polygon_identity`

This theorem, in namespace `Formalism.HN`, proves the proposition

$$
\texttt{Formalism.HN.DualPl}.
$$

The proof introduces the data of `DualPl` and sets $hX'$ to be the unit-determinant assertion for the dual frame (D29). It uses D44 to get

$$
\operatorname{ht}(b^{\mathrm{dual}},\operatorname{dualFrame}X,\operatorname{dualLat}A)
\cdot
\operatorname{ht}(b,X,A)=1,
$$

hence the inverse-height conjunct. It uses D34 and D35 for finite generation and full $K$-span of $\operatorname{dualLat}A$, D45 for the rank formula, and D47 for the double-dual identity. The size conjunct is obtained by unfolding `size`, using the inverse-height formula, the rank identity, and the identity $(u^r)^{-1}=(u^{-1})^r$ for positive $u$. The two extremal-size conjuncts are proved by cases on whether $A=\bot$. In the zero case the relevant least/largest size sets are empty and both sides are $0$. In the nonzero case, the proof invokes `size_maximal_slope` for both $A$ and $\operatorname{dualLat}A$, rewrites the least and largest sizes in terms of `muMax` and `muMin`, and uses D56 to interchange maximum and minimum under the dual transformation.
