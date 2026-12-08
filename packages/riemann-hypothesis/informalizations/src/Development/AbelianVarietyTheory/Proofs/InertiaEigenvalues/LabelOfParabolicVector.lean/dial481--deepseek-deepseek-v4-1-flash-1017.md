---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/LabelOfParabolicVector.lean"
declarations: ["GlobalTheory.GLp.ParLabel.eq_sum_single", "GlobalTheory.GLp.ParLabel.idem_eq_zero", "GlobalTheory.GLp.ParLabel.mean", "GlobalTheory.GLp.ParLabel.mean_idem", "GlobalTheory.GLp.ParLabel.tr_single", "GlobalTheory.GLp.ParLabel.coeff_zOf", "GlobalTheory.GLp.ParLabel.blk_mul", "GlobalTheory.GLp.ParLabel.blk_one", "GlobalTheory.GLp.ParLabel.Over", "GlobalTheory.GLp.ParLabel.Over.mul", "GlobalTheory.GLp.ParLabel.over_blk", "GlobalTheory.GLp.ParLabel.rad", "GlobalTheory.GLp.ParLabel.levi", "GlobalTheory.GLp.ParLabel.res_eq", "GlobalTheory.GLp.ParLabel.actK_single"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3bc5bbf693c121eba8b31ddf75c5ddc1aa2f96fb1e373a7453232283c13d1598", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 13, "verified": 15, "wrong": 1}
---

# Setting

The module is noncomputable and uses classical choice. Its namespace is `GlobalTheory.GLp.ParLabel`. The declarations use the complex group algebra of a finite group; write it $\mathbb C[G]$. For $x\in G$ and $c\in\mathbb C$, let $[x;c]$ denote the basis element supported at $x$ with coefficient $c$. For $a\in\mathbb C[G]$, let $a_x$ denote the coefficient of $x$. Cardinalities of finite groups and subgroups are cast to complex numbers when they occur as scalars.

There are three ambient contexts.

1. An implicit finite group $G$, with $[\mathrm{Group}\,G] [\mathrm{Fintype}\,G]$. Later an implicit finite group $A$ and an implicit finite group $B$ also occur. All these types lie in `Type`.

2. A prime natural number $g$, implicit with an instance assumption $[\mathrm{Fact}\,g.\mathrm{Prime}]$, and implicit natural numbers $a,b$. Write $M_n = \mathrm{Matrix}(\mathrm{Fin}\,n)(\mathrm{Fin}\,n)(\mathbb Z/g\mathbb Z)$ and $G_n = GL_n(\mathbb Z/g\mathbb Z)$. A unit of $G_n$ is coerced to its underlying matrix when needed. The equivalence $\mathrm{finSumFinEquiv}$ identifies $\mathrm{Fin}\,a\oplus \mathrm{Fin}\,b$ with $\mathrm{Fin}(a+b)$, first the $a$-coordinates and then the $b$-coordinates.

3. A prime natural number $g$, a natural number $n$, a complex vector space $V$ in `Type` with additive commutative group and complex module structures, and an explicit representation $\pi$ of $GL_n(\mathbb Q_g)$ on $V$.

The reference definitions `GlobalTheory.GLq.tr`, `GlobalTheory.GLq.zOf`, `GlobalTheory.GLq.tl`, `GlobalTheory.GLq.br`, `GlobalTheory.GLq.InPar`, `GlobalTheory.GLq.blk`, `GlobalTheory.GLq.toG`, `GlobalTheory.GLq.res`, `GlobalTheory.GLp.actK`, and `GlobalTheory.GLp.lift` are used as in the reference material.

## D1. `GlobalTheory.GLp.ParLabel.eq_sum_single`

For an implicit finite group $G$ and an explicit element $e\in \mathbb C[G]$, one has

$$
e=\sum_{x\in G} [x;e_x].
$$

The proof compares coefficients at an arbitrary element $y$, expands the coefficient of the finite sum, and uses the standard coefficient formula for a single basis element.

## D2. `GlobalTheory.GLp.ParLabel.idem_eq_zero`

For an implicit finite group $G$, let $D\in \mathbb C[G]$ be explicit. Assume explicitly that $D\cdot D=D$ and that $D_1=0$, where $1$ is the identity of $G$. Then $D=0$.

The proof considers left multiplication by $D$ as a complex-linear endomorphism of $\mathbb C[G]$. The first hypothesis makes it idempotent. Its trace with respect to the basis of group elements is computed; all diagonal entries are coefficients of $D$, and the second hypothesis makes the trace zero. By the criterion that an idempotent linear map has trace zero exactly when it is zero, the endomorphism is zero. Evaluating at $1$ gives $D=0$.

## D3. `GlobalTheory.GLp.ParLabel.mean`

For an implicit finite group $G$ and an explicit subgroup $U\le G$, define

$$
\operatorname{mean}(U)=\sum_{u\in U} [u;|U|^{-1}]
$$

in $\mathbb C[G]$. Here $u\in U$ is coerced to $G$, and $|U|$ is the cardinality of $U$.

## D4. `GlobalTheory.GLp.ParLabel.mean_idem`

For an implicit finite group $G$ and an explicit subgroup $U\le G$,

$$
\operatorname{mean}(U)\operatorname{mean}(U)=\operatorname{mean}(U).
$$

The proof first shows for each $u\in U$ and $c\in\mathbb C$ that $[u;c]\operatorname{mean}(U)=c\,\operatorname{mean}(U)$, by expanding and reindexing the sum over $U$ along left multiplication by $u$. Summing this identity over $U$ and using $|U|\cdot |U|^{-1}=1$ gives the result.

## D5. `GlobalTheory.GLp.ParLabel.mean_comm`

For an implicit finite group $G$, an explicit subgroup $U\le G$, an explicit element $x\in G$, an explicit scalar $c\in\mathbb C$, and an explicit hypothesis

$$
\forall u\in U,\qquad xux^{-1}\in U,
$$

the two elements $[x;c]$ and $\operatorname{mean}(U)$ commute.

The proof defines conjugation by $x$ as a self-map of $U$. The hypothesis makes it well-defined; finiteness and injectivity imply bijectivity. Expanding both products and reindexing the sum over $U$ along this bijection gives equality.

## D6. `GlobalTheory.GLp.ParLabel.push`

For implicit finite groups $A$ and $G$, an explicit monoid homomorphism $i:A\to G$, and an explicit element $e\in\mathbb C[A]$, define

$$
\operatorname{push}(i,e)=\sum_{x\in A}[i(x);e_x]
$$

in $\mathbb C[G]$. Thus the basis element $x$ is pushed forward along $i$, keeping the coefficient $e_x$.

## D7. `GlobalTheory.GLp.ParLabel.push_mul`

For implicit finite groups $A$ and $G$, an explicit monoid homomorphism $i:A\to G$, and explicit elements $e,e'\in\mathbb C[A]$,

$$
\operatorname{push}(i,ee')=\operatorname{push}(i,e)\operatorname{push}(i,e').
$$

The proof uses D1 to write an arbitrary group-algebra element as a sum of single basis elements, identifies $\operatorname{push}(i,\cdot)$ with the algebra homomorphism induced by $i$, and applies multiplicativity of that homomorphism.

## D8. `GlobalTheory.GLp.ParLabel.tr_sum`

Let $G$ be an implicit finite group. For an arbitrary type $\iota$ in `Type`, an explicit finite set $s:\mathrm{Finset}\,\iota$, an explicit family $e:\iota\to\mathbb C[G]$, and an explicit function $\chi:G\to\mathbb C$,

$$
\operatorname{tr}\!\left(\sum_{i\in s} e(i)\right)(\chi)
=
\sum_{i\in s}\operatorname{tr}(e(i))(\chi),
$$

where $\operatorname{tr}$ is `GlobalTheory.GLq.tr`. The proof expands the definition of trace, uses the coefficient formula for finite sums, and interchanges the two finite sums.

## D9. `GlobalTheory.GLp.ParLabel.tr_single`

Let $G$ be an implicit finite group. For explicit $x\in G$, $c\in\mathbb C$, and $\chi:G\to\mathbb C$,

$$
\operatorname{tr}([x;c])(\chi)=c\,\chi(x).
$$

The proof expands the definition of trace and evaluates the coefficient of the single basis element.

## D10. `GlobalTheory.GLp.ParLabel.coeff_zOf`

Let $G$ be an implicit finite group. For explicit $\chi:G\to\mathbb C$ and $x\in G$,

$$
\bigl(\operatorname{zOf}\chi\bigr)_x
=
\frac{\chi(1)}{|G|}\,\chi(x^{-1}),
$$

where $\operatorname{zOf}$ is `GlobalTheory.GLq.zOf`. The proof expands `zOf` as its defining sum of single basis elements and evaluates the coefficient at $x$.

## D11. `GlobalTheory.GLp.ParLabel.key`

Let $A,B,G$ be implicit finite groups. The explicit parameters and hypotheses, in order, are:
- a monoid homomorphism $i:A\to G$;
- a monoid homomorphism $j:B\to G$;
- a hypothesis $hc$ that $i(x)$ and $j(y)$ commute for all $x\in A$, $y\in B$;
- a subgroup $U\le G$;
- a hypothesis $hi$ that $i(x)u i(x)^{-1}\in U$ for all $x\in A$, $u\in U$;
- a hypothesis $hj$ that $j(x)u j(x)^{-1}\in U$ for all $x\in B$, $u\in U$;
- functions $\alpha:A\to\mathbb C$, $\beta:B\to\mathbb C$, and $\psi:G\to\mathbb C$;
- hypotheses $h\alpha:\operatorname{IsIrr}(\alpha)$, $h\beta:\operatorname{IsIrr}(\beta)$, and $h\psi:\operatorname{IsIrr}(\psi)$, using `GlobalTheory.GLq.IsIrr`;
- a hypothesis

$$
\operatorname{zOf}(\psi)\cdot
\left(\operatorname{push}(i,\operatorname{zOf}\alpha)\cdot
\left(\operatorname{push}(j,\operatorname{zOf}\beta)\cdot \operatorname{mean}(U)\right)\right)\ne 0.
$$

The conclusion is

$$
\sum_{(p_1,p_2)\in A\times B}
\left(\sum_{u\in U}\psi\bigl(i(p_1)j(p_2)u\bigr)\right)
\bigl(\alpha(p_1^{-1})\beta(p_2^{-1})\bigr)
\ne 0.
$$

The proof assumes this sum is zero. Put

$$
P=\operatorname{push}(i,\operatorname{zOf}\alpha),\quad
Q=\operatorname{push}(j,\operatorname{zOf}\beta),\quad
M=\operatorname{mean}(U),\quad
E=\operatorname{zOf}(\psi)(P(QM)).
$$

It first shows that $P$ commutes with $M$ and $Q$ commutes with $M$, using D5 and the conjugation-stability hypotheses $hi,hj$; it shows $P$ commutes with $Q$ using $hc$ termwise. It then uses D7 and the reference theorem `GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central` to see that $P,Q$ are idempotent and that $\operatorname{zOf}\psi$ is idempotent and central. D4 gives idempotence of $M$. Hence $E$ is idempotent. The coefficient of $E$ at $1$ is rewritten using centrality of $\operatorname{zOf}\psi$ and the trace formula from `GlobalTheory.T.groupAlgebraTrace_idempotent_and_irreducible_degree`. Expanding $P,Q,M$ using D8 and D9, and using D10 for coefficients of the relevant `zOf` elements, shows this coefficient is a scalar multiple of the displayed sum. Since that sum was assumed zero, the coefficient at $1$ of $E$ is zero. Applying D2 to the idempotent $E$ gives $E=0$, contradicting the nonzero hypothesis.

## D12. `GlobalTheory.GLp.ParLabel.sp`

In the Blocks context, for an explicit matrix $M\in M_{a+b}$, define $\operatorname{sp}(M)$ to be the matrix indexed by $\mathrm{Fin}\,a\oplus\mathrm{Fin}\,b$ on rows and columns whose $(r,s)$-entry is $M_{\varepsilon(r),\varepsilon(s)}$, where $\varepsilon$ is the canonical equivalence from $\mathrm{Fin}\,a\oplus\mathrm{Fin}\,b$ to $\mathrm{Fin}(a+b)$.

## D13. `GlobalTheory.GLp.ParLabel.sp_mul`

For explicit matrices $M,N\in M_{a+b}$,

$$
\operatorname{sp}(MN)=\operatorname{sp}(M)\operatorname{sp}(N).
$$

The proof uses the general identity for multiplication after reindexing a matrix by an equivalence.

## D14. `GlobalTheory.GLp.ParLabel.sp_one`

One has

$$
\operatorname{sp}(1)=1
$$

for the identity matrix in $M_{a+b}$. The proof is a direct simplification of the reindexed identity matrix.

## D15. `GlobalTheory.GLp.ParLabel.sp_inj`

For implicit $M,N\in M_{a+b}$, if $\operatorname{sp}(M)=\operatorname{sp}(N)$, then $M=N$. The proof extends the equality of reindexed matrices entrywise. Given indices $i,j\in\mathrm{Fin}(a+b)$, it evaluates the equality at the corresponding sum indices and simplifies the reindexing definition.

## D16. `GlobalTheory.GLp.ParLabel.tl_eq`

For an explicit matrix $M\in M_{a+b}$,

$$
\operatorname{tl}(a,M)=(\operatorname{sp}M)_{11},
$$

where $\operatorname{tl}$ is `GlobalTheory.GLq.tl` and $(\operatorname{sp}M)_{11}$ denotes the top-left block. The proof checks entries using the bounds $i<a$, $j<a$, unfolds the relevant definitions, and verifies the positive branch of the defining conditional.

## D17. `GlobalTheory.GLp.ParLabel.br_eq`

For an explicit matrix $M\in M_{a+b}$,

$$
\operatorname{br}(a,b,M)=(\operatorname{sp}M)_{22},
$$

where $\operatorname{br}$ is `GlobalTheory.GLq.br` and $(\operatorname{sp}M)_{22}$ denotes the bottom-right block. The proof is the same entrywise argument as D16, using shifted indices and the bounds for the bottom-right block.

## D18. `GlobalTheory.GLp.ParLabel.inPar_iff`

For an explicit matrix $M\in M_{a+b}$,

$$
\operatorname{InPar}(a,M)
\iff
(\operatorname{sp}M)_{21}=0.
$$

Recall that $\operatorname{InPar}(a,M)$ says $M_{i,j}=0$ whenever $j<a\le i$. The bottom-left block $(\operatorname{sp}M)_{21}$ is exactly that part of the matrix. The forward direction applies the vanishing condition to entries of the bottom-left block. The reverse direction unfolds the zero block equality and converts arbitrary indices with $j<a\le i$ into shifted indices in the bottom-left block.

## D19. `GlobalTheory.GLp.ParLabel.sp_blk`

For explicit units $x\in G_a$ and $y\in G_b$,

$$
\operatorname{sp}\bigl(\operatorname{blk}(a,b,a+b,x,y)\bigr)
=
\operatorname{fromBlocks}(x,0,0,y),
$$

where the right-hand side is the block matrix with top-left block the underlying $a\times a$ matrix of $x$, bottom-right block the underlying $b\times b$ matrix of $y$, and zero off-diagonal blocks. The proof defines the same piecewise matrix as `blk`, computes its reindexing entrywise as the displayed block matrix, proves this matrix is a unit by taking determinants and using the block determinant identity, and then identifies the underlying matrix of the resulting unit with this matrix using the definition of `toG`.

## D20. `GlobalTheory.GLp.ParLabel.blk_mul`

For explicit $x,x'\in G_a$ and $y,y'\in G_b$,

$$
\operatorname{blk}(a,b,a+b,xx',yy')
=
\operatorname{blk}(a,b,a+b,x,y)\operatorname{blk}(a,b,a+b,x',y').
$$

The proof compares units by extensionality and uses D15 to reduce to equality of reindexed matrices. By D13, D19, and the multiplication formula for block matrices, both sides have the same block-diagonal matrix.

## D21. `GlobalTheory.GLp.ParLabel.blk_one`

One has

$$
\operatorname{blk}(a,b,a+b,1,1)=1
$$

in $G_{a+b}$. The proof uses unit extensionality and D15, reducing to the equality obtained from D19, D14, and the block identity matrix.

## D22. `GlobalTheory.GLp.ParLabel.Over`

In the Blocks context, for explicit $p\in G_{a+b}$, $x\in G_a$, and $y\in G_b$, the proposition $\operatorname{Over}(p,x,y)$ is defined as the conjunction

$$
\operatorname{InPar}(a,p)
\;\wedge\;
\operatorname{tl}(a,p)=x
\;\wedge\;
\operatorname{br}(a,b,p)=y,
$$

where the units are coerced to their underlying matrices in the relevant places. Thus $p$ has zero bottom-left block, top-left block $x$, and bottom-right block $y$; its top-right block is unconstrained.

## D23. `GlobalTheory.GLp.ParLabel.over_iff`

For explicit $p\in G_{a+b}$, $x\in G_a$, and $y\in G_b$,

$$
\operatorname{Over}(p,x,y)
\iff
\exists Z\in \mathrm{Matrix}(\mathrm{Fin}\,a)(\mathrm{Fin}\,b)(\mathbb Z/g\mathbb Z),
\quad
\operatorname{sp}(p)=\operatorname{fromBlocks}(x,Z,0,y).
$$

The proof unfolds `Over`, uses D18 to replace the `InPar` condition by vanishing of the bottom-left block, uses D16 and D17 to identify the top-left and bottom-right blocks, and uses the block decomposition of a matrix into its four blocks. Conversely, a displayed block form immediately gives the required bottom-left vanishing and the required diagonal blocks.

## D24. `GlobalTheory.GLp.ParLabel.Over.mul`

For implicit $p,q\in G_{a+b}$, $x,x'\in G_a$, and $y,y'\in G_b$, if

$$
\operatorname{Over}(p,x,y)
\quad\text{and}\quad
\operatorname{Over}(q,x',y'),
$$

then

$$
\operatorname{Over}(pq,xx',yy').
$$

The proof rewrites both hypotheses using D23, obtaining top-right blocks $Z,Z'$. It applies D13 to compute $\operatorname{sp}(pq)$ as the product of the corresponding block matrices. The new top-right block is $xZ'+Zy'$, while the diagonal blocks multiply to $xx'$ and $yy'$. D23 then gives the conclusion.

## D25. `GlobalTheory.GLp.ParLabel.over_blk`

For explicit $x\in G_a$ and $y\in G_b$,

$$
\operatorname{Over}\bigl(\operatorname{blk}(a,b,a+b,x,y),x,y\bigr).
$$

The proof applies D23 with the zero top-right block and uses D19.

## D26. `GlobalTheory.GLp.ParLabel.rad`

For explicit natural numbers $g,a,b$ and the implicit prime assumption on $g$, $\operatorname{rad}(g,a,b)$ is the subgroup of $G_{a+b}$ whose carrier is

$$
\{u\in G_{a+b}\mid \operatorname{Over}(u,1,1)\}.
$$

Thus it consists of units whose underlying matrix has zero bottom-left block and whose top-left and bottom-right blocks are both the identity. The subgroup axioms are proved as follows: the identity lies in the carrier by D25 with $x=1$, $y=1$; the carrier is closed under multiplication by D24; for inverses, one proves by induction that every nonnegative power of a carrier element remains in the carrier. Since the group is finite, every element has finite order, so $u^{-1}=u^{\operatorname{orderOf}(u)-1}$, and hence the inverse also lies in the carrier.

## D27. `GlobalTheory.GLp.ParLabel.levi`

For explicit natural numbers $g,a,b$ and the implicit prime assumption on $g$, $\operatorname{levi}(g,a,b)$ is the monoid homomorphism

$$
G_a\times G_b\longrightarrow G_{a+b}
$$

defined on a pair $(x,y)$ by

$$
(x,y)\longmapsto \operatorname{blk}(a,b,a+b,x,y).
$$

Its identity axiom is D21, and its multiplication axiom is D20.

## D28. `GlobalTheory.GLp.ParLabel.res_eq`

In the Blocks context, for explicit $\psi:G_{a+b}\to\mathbb C$, $x\in G_a$, and $y\in G_b$,

$$
\operatorname{res}(a,b,\psi)(x,y)
=
(g^{ab})^{-1}
\sum_{u\in \operatorname{rad}(g,a,b)}
\psi\bigl(\operatorname{levi}(g,a,b)(x,y)\,u\bigr),
$$

where $g^{ab}$ is viewed as a complex scalar and the sum is over the finite subgroup $\operatorname{rad}(g,a,b)$. The proof unfolds `GlobalTheory.GLq.res` and replaces its defining sum of conditionally supported terms by the sum over all $p\in G_{a+b}$ satisfying $\operatorname{Over}(p,x,y)$. It then uses the bijection

$$
\operatorname{rad}(g,a,b)\longrightarrow
\{p\in G_{a+b}\mid \operatorname{Over}(p,x,y)\},
\qquad
u\longmapsto \operatorname{levi}(g,a,b)(x,y)\,u.
$$

The forward map lands in the required set by D25 and D24. The inverse sends $p$ to $\operatorname{levi}(g,a,b)(x,y)^{-1}p$, again using D24 and D25. Reindexing the sum along this bijection gives the stated equality.

## D29. `GlobalTheory.GLp.ParLabel.actK_single`

In the Main context, let $\pi$ be an explicit representation of $GL_n(\mathbb Q_g)$ on $V$. For explicit $x\in G_n$ and $c\in\mathbb C$,

$$
\operatorname{actK}(\pi,[x;c])
=
c\cdot \pi\bigl(\operatorname{lift}(g,n,x)\bigr),
$$

as complex-linear endomorphisms of $V$. The proof expands the definition of `GlobalTheory.GLp.actK` as the sum over all $y\in G_n$ of the coefficient of the group-algebra element at $y$ times $\pi(\operatorname{lift}(g,n,y))$. For the single element supported at $x$, all coefficients vanish except at $y=x$, where the coefficient is $c$, so the sum reduces to the displayed scalar multiple.
