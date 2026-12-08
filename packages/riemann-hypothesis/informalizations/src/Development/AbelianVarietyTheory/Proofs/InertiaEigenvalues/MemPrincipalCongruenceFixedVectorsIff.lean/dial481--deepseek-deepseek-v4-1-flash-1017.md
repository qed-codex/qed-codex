---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/MemPrincipalCongruenceFixedVectorsIff.lean"
declarations: ["GlobalTheory.GLp.ParInd.inc_val", "GlobalTheory.GLp.ParInd.red_val", "GlobalTheory.GLp.ParInd.exists_par_lift", "GlobalTheory.GLp.ParInd.InQ", "GlobalTheory.GLp.ParInd.InQ.ent", "GlobalTheory.GLp.ParInd.InQ.mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "02782d1ebb36bdfd8a612eb613a98c928417087408df09bf2d272453c3ee0630", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 13, "verified": 6, "wrong": 14}
---

# Setting

All type variables mentioned below are terms of `Type` (not higher universes). The module is in the namespace `GlobalTheory.GLp.ParInd`; it opens `GlobalTheory.GLq`, `GlobalTheory.GLp`, `Formalism.MainNotions.ArithmeticCylinders`, `Polynomial`, and classical logic. No declaration in the module is marked noncomputable.

The first part of the module works with a commutative ring $R$ and natural numbers $a,b$. Matrices are written over $R$. For a matrix $M$ of size $N$, $\operatorname{entN}(M,i,j)$ means the $(i,j)$-entry if $i<N$ and $j<N$, and $0$ otherwise.

The later part fixes a natural number $g$ with `Fact g.Prime`, i.e. $g$ is prime. We write:
- $\mathbb Z_{[g]}$ for the $g$-adic integers, $\mathbb Q_{[g]}$ for the $g$-adic rationals, and $\mathbb Z/g\mathbb Z$ for `ZMod g`.
- $Gn_g(n)=GL_n(\mathbb Z/g\mathbb Z)$ and $Mt_g(n)=M_n(\mathbb Z/g\mathbb Z)$.
- $V,W$ are additive commutative groups and complex modules.
- $\pi$ is a complex representation of $GL_n(\mathbb Q_{[g]})$, and $\sigma$ is a complex representation of $GL_a(\mathbb Q_{[g]})$, on suitable spaces.
- $\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times$ is a multiplicative character.
- $\nu_1,\nu_2:(\mathbb Q_{[g]})^\times\to\mathbb C^\times$ are multiplicative characters.
- $fixK1$ is the fixed subspace attached to the principal congruence subgroup, as in `GlobalTheory.GLp.fixK1`.

The maps `inc`, `red`, `lift`, `blk`, `InPar`, `tl`, `br`, and `IsParVec` are those of the reference material.

## D1. `GlobalTheory.GLp.ParInd.entN_tl`

Let $R$ be a commutative ring, $a,b$ natural numbers, and $M$ a matrix of size $a+b$ over $R$. For $i,j\in\mathrm{Fin}(a)$, let $\iota(i),\iota(j)\in\mathrm{Fin}(a+b)$ be the same indices regarded in the initial block. Then

$$
\operatorname{entN}(M,i,j)=M_{\iota(i),\iota(j)}.
$$

The proof checks that $i,j<a+b$, applies the defining condition in `entN`, and then uses reflexivity.

## D2. `GlobalTheory.GLp.ParInd.entN_br`

With the same $R,a,b,M$, for $i,j\in\mathrm{Fin}(b)$,

$$
\operatorname{entN}(M,a+i,a+j)=M_{\iota_a(i),\iota_a(j)},
$$

where $\iota_a(i)\in\mathrm{Fin}(a+b)$ is the index with value $a+i$. The proof again checks $a+i<a+b$ and $a+j<a+b$, unfolds `entN`, and uses reflexivity.

## D3. `GlobalTheory.GLp.ParInd.entN_self`

Let $R$ be a commutative ring, $m$ a natural number, $M$ a matrix of size $m$ over $R$, and $i,j\in\mathrm{Fin}(m)$. Then

$$
\operatorname{entN}(M,i,j)=M_{i,j}.
$$

The proof is immediate from the definition of `entN`.

## D4. `GlobalTheory.GLp.ParInd.det_par`

Let $M$ be a matrix of size $a+b$ over $R$. Assume the lower-left block is zero:

$$
\forall i,j\in\mathrm{Fin}(a+b),\quad j<a\ \text{and}\ a\le i\implies M_{i,j}=0.
$$

Let

$$
A=(\operatorname{entN}(M,i,j))_{i,j\in\mathrm{Fin}(a)},\qquad
B=(\operatorname{entN}(M,a+i,a+j))_{i,j\in\mathrm{Fin}(b)}.
$$

Then

$$
\det(M)=\det(A)\det(B).
$$

The proof rewrites $M$ up to a simultaneous permutation of rows and columns as a block matrix, shows the lower-left block is zero, applies the determinant formula for a block matrix with zero lower-left block, and identifies the two diagonal blocks using D1 and D2.

## D5. `GlobalTheory.GLp.ParInd.exists_blocks`

Let $p\in GL_{a+b}(R)$. Assume its underlying matrix has zero lower-left block:

$$
\forall i,j\in\mathrm{Fin}(a+b),\quad j<a\ \text{and}\ a\le i\implies p_{i,j}=0.
$$

Then there exist $x\in GL_a(R)$ and $y\in GL_b(R)$ such that

$$
x_{i,j}=\operatorname{entN}(p,i,j)\quad(i,j\in\mathrm{Fin}(a)),
$$

$$
y_{i,j}=\operatorname{entN}(p,a+i,a+j)\quad(i,j\in\mathrm{Fin}(b)).
$$

The proof uses that $\det(p)$ is a unit, applies D4 to express this unit as a product, uses that the two factors of a unit product are units, and takes $x,y$ to be the corresponding unit matrices.

## D6. `GlobalTheory.GLp.ParInd.dg`

For $x\in M_a(R)$ and $y\in M_b(R)$, define the matrix

$$
dg(x,y)\in M_{a+b}(R)
$$

by

$$
dg(x,y)_{i,j}=
\begin{cases}
x_{i,j}, & i<a\text{ and }j<a,\\
y_{i-a,j-a}, & a\le i\text{ and }a\le j,\\
0, & \text{otherwise}.
\end{cases}
$$

Here $R,a,b$ are implicit parameters; $x$ and $y$ are explicit. This is the block-diagonal matrix with blocks $x$ and $y$.

## D7. `GlobalTheory.GLp.ParInd.dg_par`

For $x\in M_a(R)$, $y\in M_b(R)$, and $i,j\in\mathrm{Fin}(a+b)$, if $j<a$ and $a\le i$, then

$$
dg(x,y)_{i,j}=0.
$$

The proof unfolds `dg` and evaluates the two conditional tests to false using the inequalities.

## D8. `GlobalTheory.GLp.ParInd.dg_tl`

For $x\in M_a(R)$, $y\in M_b(R)$, and $i,j\in\mathrm{Fin}(a)$,

$$
\operatorname{entN}(dg(x,y),i,j)=x_{i,j}.
$$

The proof rewrites the left side using D1 and then evaluates the block-diagonal definition.

## D9. `GlobalTheory.GLp.ParInd.dg_br`

For $x\in M_a(R)$, $y\in M_b(R)$, and $i,j\in\mathrm{Fin}(b)$,

$$
\operatorname{entN}(dg(x,y),a+i,a+j)=y_{i,j}.
$$

The proof rewrites the left side using D2 and then evaluates the block-diagonal definition.

## D10. `GlobalTheory.GLp.ParInd.dg_det`

For $x\in M_a(R)$ and $y\in M_b(R)$,

$$
\det(dg(x,y))=\det(x)\det(y).
$$

The proof applies D4 to the matrix $dg(x,y)$, using D7 to verify the lower-left zero condition, and then identifies the two diagonal blocks using D8 and D9.

## D11. `GlobalTheory.GLp.ParInd.dg_unit`

For $x\in GL_a(R)$ and $y\in GL_b(R)$, the matrix $dg(x.val,y.val)$ is a unit in $M_{a+b}(R)$. Here $x.val$ and $y.val$ are the underlying matrices. The proof uses the criterion that a matrix is a unit iff its determinant is a unit, then applies D10 and the fact that the determinants of $x$ and $y$ are units.

## D12. `GlobalTheory.GLp.ParInd.dg_one`

For the identity matrices $1_a\in M_a(R)$ and $1_b\in M_b(R)$,

$$
dg(1_a,1_b)=1_{a+b}.
$$

The proof compares entries, splits the row and column indices into the first $a$ and last $b$ cases, and uses D8 and D9 together with the usual formula for entries of identity matrices.

## D13. `GlobalTheory.GLp.ParInd.entN_map`

Let $S$ be a commutative ring, $f:R\to S$ a ring homomorphism, $M\in M_m(R)$, and $i,j$ natural numbers. Then

$$
\operatorname{entN}(M.map f,i,j)=f(\operatorname{entN}(M,i,j)),
$$

where $M.map f$ is the entrywise image of $M$. The proof unfolds `entN`, splits on the inequalities $i<m$, $j<m$, and simplifies in each case.

## D14. `GlobalTheory.GLp.ParInd.dg_map`

For a ring homomorphism $f:R\to S$, $x\in M_a(R)$, and $y\in M_b(R)$,

$$
(dg(x,y)).map f=dg(x.map f,y.map f).
$$

The proof compares entries, uses the definition of `dg` and D13, and splits on the block conditions.

## D15. `GlobalTheory.GLp.ParInd.mul_par`

Let $M,N\in M_{a+b}(R)$. Assume both have zero lower-left block:

$$
\forall i,j,\quad j<a\ \text{and}\ a\le i\implies M_{i,j}=0,
$$

and similarly for $N$. If $j<a$ and $a\le i$, then

$$
(MN)_{i,j}=0.
$$

The proof expands the matrix product as a sum over $k$, splits on whether $k<a$, and uses the zero lower-left condition on $M$ or on $N$ to make every summand zero.

## D16. `GlobalTheory.GLp.ParInd.mul_tl`

Let $M,N\in M_{a+b}(R)$, and assume $N$ has zero lower-left block. For $i,j\in\mathrm{Fin}(a)$,

$$
\operatorname{entN}(MN,i,j)
=
\sum_{k\in\mathrm{Fin}(a)}
\operatorname{entN}(M,i,k)\operatorname{entN}(N,k,j).
$$

The proof expands $(MN)_{i,j}$, restricts the sum to the first $a$ indices by showing all terms with $k\ge a$ vanish using the lower-left zero condition on $N$, and then rewrites the remaining entries using D1.

## D17. `GlobalTheory.GLp.ParInd.inc_val`

Let $g$ be prime, $n$ a natural number, and $k\in GL_n(\mathbb Z_{[g]})$. The underlying matrix of $inc_{g,n}(k)$ is the entrywise image of the underlying matrix of $k$ under the coefficient map $\mathbb Z_{[g]}\to\mathbb Q_{[g]}$. The proof is by reflexivity.

## D18. `GlobalTheory.GLp.ParInd.red_val`

Let $g$ be prime, $n$ a natural number, and $k\in GL_n(\mathbb Z_{[g]})$. The underlying matrix of $red_{g,n}(k)$ is the entrywise reduction modulo $g$ of the underlying matrix of $k$. The proof is by reflexivity.

## D19. `GlobalTheory.GLp.ParInd.det_inc`

Let $g$ be prime, $n$ a natural number, and $k\in GL_n(\mathbb Z_{[g]})$. Then

$$
\det(inc_{g,n}(k))
=
\operatorname{Units.map}(\mathbb Z_{[g]}\to\mathbb Q_{[g]})(\det(k)),
$$

where the determinant is the determinant unit of the general linear group. The proof compares the two unit values after coercion to $\mathbb Q_{[g]}$, uses D17, and applies the ring homomorphism's compatibility with determinants.

## D20. `GlobalTheory.GLp.ParInd.det_red`

Let $g$ be prime, $n$ a natural number, and $k\in GL_n(\mathbb Z_{[g]})$. Then

$$
\det(red_{g,n}(k))
=
\operatorname{Units.map}(\mathbb Z_{[g]}\to\mathbb Z/g\mathbb Z)(\det(k)).
$$

The proof compares unit values after coercion, uses D18, and applies compatibility of determinants with the reduction homomorphism.

## D21. `GlobalTheory.GLp.ParInd.mem_principalCongruenceFixedVectors_iff`

Let $g$ be prime, $V$ a complex module, $n$ a natural number, $\pi$ a complex representation of $GL_n(\mathbb Q_{[g]})$ on $V$, and $v\in V$. Then

$$
v\in fixK1(\pi)
\iff
\forall k\in GL_n(\mathbb Z_{[g]}),\quad red_{g,n}(k)=1\implies \pi(inc_{g,n}(k))v=v.
$$

The proof unfolds $fixK1$ as the intersection of the kernels of the maps $\pi(inc(k))-\mathrm{id}$, uses membership in an infimum, and rewrites equality of vectors as vanishing of the difference.

## D22. `GlobalTheory.GLp.ParInd.exists_par_lift`

Let $g$ be prime, $n,a$ natural numbers, $p\in Gn_g(n)$, and assume

$$
InPar(a,p)
$$

i.e. the lower-left block of $p$ is zero modulo $g$. Then there exists

$$
k\in GL_n(\mathbb Z_{[g]})
$$

such that

$$
red_{g,n}(k)=p
$$

and, for all $i,j\in\mathrm{Fin}(n)$,

$$
j<a\ \text{and}\ a\le i\implies k_{i,j}=0.
$$

The proof lifts the entries of $p$ to $\mathbb Z_{[g]}$, shows that the resulting matrix reduces to $p$, proves its determinant is a unit because the reduction of its determinant is the unit determinant of $p$, takes the corresponding unit matrix, and verifies the zero lower-left entries using the assumption on $p$.

## D23. `GlobalTheory.GLp.ParInd.Eqv`

Let $\pi$ be a complex representation of $GL_{a+b}(\mathbb Q_{[g]})$ on $V$, $\sigma$ a complex representation of $GL_a(\mathbb Q_{[g]})$ on $W$, $\nu_1,\nu_2:(\mathbb Q_{[g]})^\times\to\mathbb C^\times$, and $\Lambda:V\to W$ a complex-linear map. The proposition $Eqv(\pi,\sigma,\nu_1,\nu_2,\Lambda)$ says: for every $p\in GL_{a+b}(\mathbb Q_{[g]})$, $x\in GL_a(\mathbb Q_{[g]})$, and $y\in GL_b(\mathbb Q_{[g]})$, if

$$
p_{i,j}=0\quad\text{whenever }j<a\text{ and }a\le i,
$$

$$
x_{i,j}=\operatorname{entN}(p,i,j)\quad(i,j\in\mathrm{Fin}(a)),
$$

$$
y_{i,j}=\operatorname{entN}(p,a+i,a+j)\quad(i,j\in\mathrm{Fin}(b)),
$$

then for all $v\in V$,

$$
\Lambda(\pi(p)v)
=
\bigl(\nu_1(\det x)\nu_2(\det y)\bigr)_{\mathbb C}\cdot
\sigma(x)(\Lambda v),
$$

where the product is taken in $\mathbb C^\times$ and then coerced to $\mathbb C$.

## D24. `GlobalTheory.GLp.ParInd.eqv_int`

Let $g$ be prime, and let $h_\Lambda:Eqv(\pi,\sigma,\nu_1,\nu_2,\Lambda)$. Let $\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times$. Assume

$$
\forall u\in(\mathbb Z_{[g]})^\times,\quad
\nu_1(\operatorname{algebraMap}(u))=1,
$$

and

$$
\forall u\in(\mathbb Z_{[g]})^\times,\quad
\nu_2(\operatorname{algebraMap}(u))
=
\chi(\operatorname{toZMod}(u)).
$$

Let $k\in GL_{a+b}(\mathbb Z_{[g]})$, $x\in GL_a(\mathbb Z_{[g]})$, $y\in GL_b(\mathbb Z_{[g]})$, and assume

$$
k_{i,j}=0\quad\text{whenever }j<a\text{ and }a\le i,
$$

$$
x_{i,j}=\operatorname{entN}(k,i,j)\quad(i,j\in\mathrm{Fin}(a)),
$$

$$
y_{i,j}=\operatorname{entN}(k,a+i,a+j)\quad(i,j\in\mathrm{Fin}(b)).
$$

Then for all $v\in V$,

$$
\Lambda(\pi(inc_{g,a+b}(k))v)
=
\bigl(\chi(\det(red_{g,b}(y)))\bigr)_{\mathbb C}\cdot
\sigma(inc_{g,a}(x))(\Lambda v).
$$

The proof applies the defining property of $Eqv$ to the matrices $inc(k),inc(x),inc(y)$, verifies the three block conditions using D17 and D13, then uses D19 for both determinants and D20 for $y$. The two assumptions on $\nu_1,\nu_2$ eliminate the first factor and rewrite the second factor as the stated $\chi$-factor.

## D25. `GlobalTheory.GLp.ParInd.map_fix`

Assume $h_\Lambda:Eqv(\pi,\sigma,\nu_1,\nu_2,\Lambda)$, and assume the two unit conditions from D24:

$$
\nu_1(\operatorname{algebraMap}(u))=1,\qquad
\nu_2(\operatorname{algebraMap}(u))=\chi(\operatorname{toZMod}(u))
$$

for all $u\in(\mathbb Z_{[g]})^\times$. If $v\in V$ and $v\in fixK1(\pi)$, then

$$
\Lambda v\in fixK1(\sigma).
$$

The proof uses D21 on both sides. Given $x\in GL_a(\mathbb Z_{[g]})$ with $red(x)=1$, one forms the unit matrix $dg(x,1)$ in $GL_{a+b}(\mathbb Z_{[g]})$. Applying D24 to this matrix, with top-left block $x$ and bottom-right block $1$, gives

$$
\Lambda(\pi(inc(dg(x,1)))v)
=
\chi(\det(red(1)))\cdot \sigma(inc(x))(\Lambda v).
$$

Since $red(dg(x,1))=dg(red(x),red(1))=1$, the left side is $\Lambda v$. The scalar is $1$, so $\sigma(inc(x))(\Lambda v)=\Lambda v$, proving the fixed-vector condition.

## D26. `GlobalTheory.GLp.ParInd.eqv_fin`

Assume $h_\Lambda:Eqv(\pi,\sigma,\nu_1,\nu_2,\Lambda)$ and the two unit conditions from D24. Let

$$
p\in Gn_g(a+b),\quad x\in Gn_g(a),\quad y\in Gn_g(b).
$$

Assume

$$
InPar(a,p),
$$

$$
x_{i,j}=\operatorname{entN}(p,i,j)\quad(i,j\in\mathrm{Fin}(a)),
$$

$$
y_{i,j}=\operatorname{entN}(p,a+i,a+j)\quad(i,j\in\mathrm{Fin}(b)).
$$

Let $v\in V$ with $v\in fixK1(\pi)$. Then

$$
\Lambda(\pi(lift_{g,a+b}(p))v)
=
\bigl(\chi(\det y)\bigr)_{\mathbb C}\cdot
\sigma(lift_{g,a}(x))(\Lambda v).
$$

The proof first uses D22 to lift $p$ to an integral matrix $k$ with $red(k)=p$ and the same lower-left zero condition. It then uses D5 to split $k$ into integral top-left and bottom-right blocks $x',y'$. One checks $red(x')=x$ and $red(y')=y$ using the entry formulas and D18. Since $v\in fixK1(\pi)$, the fixed-vector property from `finite_group_acts_on_fixK1` replaces $\pi(lift(p))v$ by $\pi(inc(k))v$. By D25, $\Lambda v\in fixK1(\sigma)$, so the analogous replacement is valid for $\sigma(lift(x))(\Lambda v)$. Applying D24 to $k,x',y'$ and rewriting $red(x')=x$, $red(y')=y$ gives the result.

## D27. `GlobalTheory.GLp.ParInd.blk_val`

Let $x\in Gn_g(a)$ and $y\in Gn_g(b)$. Then

$$
(blk(a,b,a+b,x,y)).val=dg(x.val,y.val).
$$

The proof uses D11 to know that $dg(x.val,y.val)$ is a unit, unfolds `blk` via `toG`, and uses the unit specification to identify the underlying matrix.

## D28. `GlobalTheory.GLp.ParInd.InQ`

For a natural number $a$, a natural number $n$, and $p\in Gn_g(n)$, define

$$
InQ(a,p)
\iff
InPar(a,p.val)\ \text{and}\ tl(a,p.val)=1.
$$

Here $1$ is the identity matrix of size $a$. Thus $InQ(a,p)$ means that the lower-left block of $p$ is zero and its top-left $a\times a$ block is the identity.

## D29. `GlobalTheory.GLp.ParInd.InQ.ent`

Let $p\in Gn_g(a+b)$ and assume $InQ(a,p)$. For all $i,j\in\mathrm{Fin}(a)$,

$$
\operatorname{entN}(p.val,i,j)
=
(1_{a})_{i,j}.
$$

In other words, the top-left $a\times a$ block of $p$ is the identity matrix. The proof rewrites the left side using the equality $tl(a,p.val)=1$ from the definition of $InQ$.

## D30. `GlobalTheory.GLp.ParInd.InQ.mul`

Let $p,q\in Gn_g(a+b)$. If $InQ(a,p)$ and $InQ(a,q)$, then

$$
InQ(a,pq).
$$

The proof has two parts. The lower-left zero condition for $pq$ follows from D15 applied to $p$ and $q$. For the top-left identity, D16 expresses the top-left block of $pq$ as the sum over $k<a$ of $p_{i,k}q_{k,j}$; D29 identifies both top-left blocks with identity matrices, so the resulting matrix product is the identity.

## D31. `GlobalTheory.GLp.ParInd.InQ.det`

Let $p\in Gn_g(a+b)$ with $InQ(a,p)$, and let $y\in Gn_g(b)$. Assume

$$
y_{i,j}=\operatorname{entN}(p,a+i,a+j)
\quad(i,j\in\mathrm{Fin}(b)).
$$

Then

$$
\det(p)=\det(y)
$$

as units of $\mathbb Z/g\mathbb Z$. The proof applies D4 to $p$, using the lower-left zero condition from $InQ(a,p)$. D29 shows the top-left block is the identity, so its determinant is $1$. The assumed formula shows the bottom-right block is the underlying matrix of $y$. Hence the determinant of $p$ equals $1\cdot \det(y)=\det(y)$.

## D32. `GlobalTheory.GLp.ParInd.lift_one`

Let $g$ be prime, $n$ a natural number, $\pi$ a complex representation of $GL_n(\mathbb Q_{[g]})$ on $V$, $v\in V$, and assume $v\in fixK1(\pi)$. Then

$$
\pi(lift_{g,n}(1))v=v,
$$

where $1$ is the identity element of $Gn_g(n)$. The proof uses the fixed-vector statement from `finite_group_acts_on_fixK1`, taking $k=1$ in the integral congruence subgroup. Since $inc(1)=1$ and $red(1)=1$, that statement gives $v=\pi(lift(1))v$, and symmetry gives the desired equality.

## D33. `GlobalTheory.GLp.ParInd.exists_parVec`

Assume $h_\Lambda:Eqv(\pi,\sigma,\nu_1,\nu_2,\Lambda)$, where $\pi$ is a representation of $GL_{a+b}(\mathbb Q_{[g]})$ on $V$ and $\sigma$ is a representation of $GL_a(\mathbb Q_{[g]})$ on $W$. Assume the two unit conditions from D24:

$$
\nu_1(\operatorname{algebraMap}(u))=1,\qquad
\nu_2(\operatorname{algebraMap}(u))=\chi(\operatorname{toZMod}(u))
$$

for all $u\in(\mathbb Z_{[g]})^\times$. Let $w\in V$ with $w\in fixK1(\pi)$ and $\Lambda w\ne 0$. Then there exists $v\in V$ such that

$$
IsParVec(\pi,a,b,\chi,v)
$$

and

$$
\Lambda v\ne 0.
$$

Unpacking $IsParVec$ with ambient dimension $a+b$, this means:
1. $v\in fixK1(\pi)$;
2. for every $u\in Gn_g(a+b)$ with $InPar(a,u)$, $tl(a,u)=1$, and $br(a,b,u)=1$, one has

$$
\pi(lift_{g,a+b}(u))v=v;
$$

3. for every $y\in Gn_g(b)$,

$$
\pi(lift_{g,a+b}(blk(a,b,a+b,1,y)))v
=
\bigl(\chi(\det y)\bigr)_{\mathbb C}\cdot v.
$$

The proof averages over the finite subgroup $Q=\{p\in Gn_g(a+b):InQ(a,p)\}$. Define

$$
v=\sum_{p\in Q}\phi(p)^{-1}\pi(lift(p))w,
$$

where $\phi(p)=\chi(\det p)$ as a complex-valued multiplicative character. Reindexing the sum by $p\mapsto qp$ shows that for every $q\in Q$,

$$
\pi(lift(q))v=\phi(q)v.
$$

The fixedness under $fixK1$ follows from the corresponding fixedness of each summand. For a matrix $u$ with $InPar(a,u)$, $tl(a,u)=1$, and $br(a,b,u)=1$, one has $u\in Q$, so $\pi(lift(u))v=\phi(u)v$; D31 applied with $y=1$ gives $\det u=1$, hence $\phi(u)=1$. For $q=blk(a,b,a+b,1,y)$, D27, D7, and D8 show $q\in Q$, and D31 applied with $y$ gives $\det q=\det y$, yielding the required $\chi(\det y)$-scalar. Finally, for each $p\in Q$, D5 splits $p$ into blocks, and D26 together with D32 shows that $\Lambda$ sends $\phi(p)^{-1}\pi(lift(p))w$ to $\Lambda w$. Therefore $\Lambda v=|Q|\,\Lambda w$. Since $Q$ is nonempty and $|Q|\ne 0$ in $\mathbb C$, and $\Lambda w\ne0$, it follows that $\Lambda v\ne0$.
