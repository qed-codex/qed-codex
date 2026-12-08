---
module: "src/Formalism/LocalToGlobal/Divisibility/DefGroup.lean"
declarations: ["Formalism.L2.DIV.blk2", "Formalism.L2.DIV.blkOf", "Formalism.L2.DIV.edgeSum", "Formalism.L2.DIV.supEdge", "Formalism.L2.DIV.instDecidableRelFinSupEdge", "Formalism.L2.DIV.symEdge", "Formalism.L2.DIV.instDecidableRelFinSymEdge", "Formalism.L2.DIV.Pl", "Formalism.L2.DIV.kP", "Formalism.L2.DIV.intGL", "Formalism.L2.DIV.intGL_injective", "Formalism.L2.DIV.stdSpace", "Formalism.L2.DIV.stdSpace_gram", "Formalism.L2.DIV.IsTypeDatum", "Formalism.L2.DIV.G0", "Formalism.L2.DIV.LevelP", "Formalism.L2.DIV.LevelP.triv", "Formalism.L2.DIV.LevelP.full", "Formalism.L2.DIV.IsGenericPsi", "Formalism.L2.DIV.mul3"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4ba05188dd52fd503b92954e5948db629794d4f482b3d7dcf45008f416cca908", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 127, "undecided": 100, "verified": 20, "wrong": 7}
---

# Setting

The whole module is a noncomputable section in the namespace `Formalism.L2.DIV`. It opens `NumberField`, `IsDedekindDomain`, `Matrix`, `Formalism.UG`, `Formalism.BasicNotions`, `Formalism.L2.Herm`, and the scoped notation for tensor products. All type variables occurring in this module are Lean types in `Type` (the first universe), not arbitrary universe variables.

Throughout, $\mathrm{GL}(\mathrm{Fin}\,n,R)$ means the group of units of the matrix monoid of $\mathrm{Fin}\,n$-by-$\mathrm{Fin}\,n$ matrices over $R$. For a number field $E$, $\mathfrak o_E$ denotes its ring of integers, and $\mathrm{Pl}(E)$ denotes the type of height-one spectra of $\mathfrak o_E$. For $\mathrm{PP}\in \mathrm{Pl}(E)$, $k_{\mathrm{PP}}$ denotes the residue field $\mathfrak o_E/\mathrm{PP}.\mathrm{asIdeal}$. Also $\mathrm{Af}(F)$ is the finite adele ring of $F$, and $\mathrm{intAf}(F,E)$ is the subring of $E\otimes_F \mathrm{Af}(F)$ from the reference material. The symbols `UJ`, `UPts`, `ratPts`, `UAf`, `UFin`, `UF`, `HSpace`, `CMData`, `IsTotDef`, `IsTotPosDef`, `dualSet`, `globLat`, `hatL`, `latS`, `levelVL`, etc. have the meanings from the reference material.

The module has several variable contexts:

- **Fin context** (D1–D19): a commutative ring $\kappa$ and a natural number $n$.
- **Unipotent context** (D20–D35): a commutative ring $\kappa$, a natural number $r$, and for D35 also a commutative ring $LL$, a group $G$, and an additive character.
- **Residue context** (D36–D58): fields $F,E$ with number-field structures and an $F$-algebra structure on $E$.
- **Spaces context** (D64–D73): fields $F,E$, number-field structures, a star ring structure on $E$, and an $F$-algebra structure on $E$, with $n:\mathbb N$.
- **G0 context** (D74–D87): a number field $E$, sometimes with star ring structure for D76.
- **Level context** (D88–D116): fields $F,E$, number-field structures, star ring structure on $E$, an $F$-algebra structure, $n:\mathbb N$, a commutative ring $LL$.
- **Class context** (D117–D127): the same as the Level context.

I write “implicit” for parameters supplied by section variables rather than as explicit value arguments.

---

D1. `Formalism.L2.DIV.blk2`

In the Fin context, with $r:\mathbb N$ and $a:\mathrm{Fin}\,n$ explicit, define

$$
\mathrm{blk2}(r,a)=0\quad\text{if }a.\mathrm{val}<r,\qquad
\mathrm{blk2}(r,a)=1\quad\text{otherwise}.
$$

Thus it is a two-block labelling of $\mathrm{Fin}\,n$ with first block size $r$.

---

D2. `Formalism.L2.DIV.blkOf`

In the Fin context, with $r,t:\mathbb N$ and $a:\mathrm{Fin}\,n$ explicit, define

$$
\mathrm{blkOf}(r,t,a)=
\begin{cases}
0,& a.\mathrm{val}<r,\\
\dfrac{a.\mathrm{val}-r}{t}+1,& a.\mathrm{val}\ge r,
\end{cases}
$$

where the division is natural-number division. This gives blocks of size $t$ after the initial block of size $r$.

---

D3. `Formalism.L2.DIV.blockTri`

In the Fin context, for an explicit $b:\mathrm{Fin}\,n\to\mathbb N$, define a subgroup

$$
\mathrm{blockTri}(b)\le \mathrm{GL}(\mathrm{Fin}\,n,\kappa)
$$

whose carrier consists of all units $g$ whose underlying matrix satisfies

$$
b(j)<b(i)\implies g_{ij}=0.
$$

This is the subgroup of block-upper-triangular matrices with block labels $b$. Its subgroup proof uses the standard facts that the identity matrix is block triangular, the product of block-triangular matrices is block triangular, and the inverse of a block-triangular unit matrix is block triangular.

---

D4. `Formalism.L2.DIV.mem_blockTri`

For $b:\mathrm{Fin}\,n\to\mathbb N$ and $g\in\mathrm{GL}(\mathrm{Fin}\,n,\kappa)$,

$$
g\in \mathrm{blockTri}(b)
\iff
\forall i\,j:\mathrm{Fin}\,n,\quad b(j)<b(i)\implies g_{ij}=0.
$$

The proof is exactly the defining equivalence for the carrier of `blockTri`.

---

D5. `Formalism.L2.DIV.blockTri_blkOf_le`

For explicit $r,t:\mathbb N$,

$$
\mathrm{blockTri}(\mathrm{blkOf}(r,t))\le \mathrm{blockTri}(\mathrm{blk2}(r)).
$$

Thus matrices block triangular for the finer $t$-block labelling are also block triangular for the two-block labelling. The proof takes $g$ in the finer subgroup and shows that $\mathrm{blk2}(r)(j)<\mathrm{blk2}(r)(i)$ implies $\mathrm{blkOf}(r,t)(j)<\mathrm{blkOf}(r,t)(i)$, then applies the membership criterion D4.

---

D6. `Formalism.L2.DIV.submatrix_mul_of_zero`

In the Fin context, let $\iota$ be a type with a finite type structure, let $e:\iota\to\mathrm{Fin}\,n$ be injective, and let $M,N$ be $\mathrm{Fin}\,n\times\mathrm{Fin}\,n$ matrices over $\kappa$. Suppose

$$
\forall i,j:\iota,\ \forall l:\mathrm{Fin}\,n,\quad
l\notin \mathrm{range}(e)\implies M_{e(i),l}N_{l,e(j)}=0.
$$

Then

$$
(MN).\mathrm{submatrix}(e,e)
=
M.\mathrm{submatrix}(e,e)\,N.\mathrm{submatrix}(e,e).
$$

The proof compares matrix entries and uses the finite sum over $l$. Terms with $l\notin\mathrm{range}(e)$ vanish by hypothesis; terms with $l=e(k)$ are reindexed using injectivity of $e$.

---

D7. `Formalism.L2.DIV.blkMat`

In the Fin context, for explicit $b:\mathrm{Fin}\,n\to\mathbb N$ and $c:\mathbb N$, there is a monoid homomorphism

$$
\mathrm{blkMat}(b,c):
\mathrm{blockTri}(b)\longrightarrow
\mathrm{Matrix}\bigl(\{a:\mathrm{Fin}\,n\mid b(a)=c\},
\{a:\mathrm{Fin}\,n\mid b(a)=c\},\kappa\bigr).
$$

It sends $g$ to the submatrix of its underlying matrix restricted to the indices whose block label is $c$. The identity and multiplication laws are proved using D6 and the block-triangular zero conditions.

---

D8. `Formalism.L2.DIV.blkDet`

For explicit $b:\mathrm{Fin}\,n\to\mathbb N$ and $c:\mathbb N$, define

$$
\mathrm{blkDet}(b,c):\mathrm{blockTri}(b)\to \kappa^\times
$$

as the determinant of the $c$-block submatrix `blkMat(b,c)`, regarded as a unit of $\kappa$. Thus its underlying scalar is

$$
g\mapsto \det\bigl((g_{ij})_{b(i)=c,\ b(j)=c}\bigr).
$$

---

D9. `Formalism.L2.DIV.blkR`

For explicit $r:\mathbb N$ and $hr:r\le n$, there is a monoid homomorphism

$$
\mathrm{blkR}(hr):\mathrm{blockTri}(\mathrm{blk2}(r))
\longrightarrow \mathrm{GL}(\mathrm{Fin}\,r,\kappa).
$$

It sends $g$ to the top-left $r\times r$ submatrix, using the embedding $\mathrm{Fin}\,r\hookrightarrow\mathrm{Fin}\,n$ supplied by $hr$. The proof that this submatrix is invertible and multiplicative uses D6.

---

D10. `Formalism.L2.DIV.ext1`

For a group $G$, a type $N$ with one and multiplication, an explicit subgroup $P\le G$, an explicit function $f:P\to N$, and $x:G$, define

$$
\mathrm{ext1}(P,f,x)=
\begin{cases}
f(\langle x,h\rangle),& h:x\in P,\\
1,& x\notin P.
\end{cases}
$$

This is defined using classical choice. It extends $f$ by the identity outside $P$.

---

D11. `Formalism.L2.DIV.extendOne_of_mem`

For $f:P\to N$ and $x:G$ with explicit hypothesis $h:x\in P$,

$$
\mathrm{ext1}(P,f,x)=f(\langle x,h\rangle).
$$

The proof uses the defining `dif_pos` branch of D10.

---

D12. `Formalism.L2.DIV.blockDiagonalExtendByOnePrimeField_one`

For a group $G$, a type $N$ with `MulOneClass`, a subgroup $P\le G$, and a monoid homomorphism $f:P\to N$,

$$
\mathrm{ext1}(P,f,1)=1.
$$

The proof applies D11 to $1\in P$ and then uses $f(1)=1$.

---

D13. `Formalism.L2.DIV.extendMatrixByIdentityAlongIndices_mul`

For a group $G$, a type $N$ with `MulOneClass`, a subgroup $P\le G$, a monoid homomorphism $f:P\to N$, and $x,y:G$ with $x,y\in P$,

$$
\mathrm{ext1}(P,f,xy)
=
\mathrm{ext1}(P,f,x)\,\mathrm{ext1}(P,f,y).
$$

The proof rewrites the three relevant values by D11, uses that $P$ is closed under multiplication, and then uses multiplicativity of $f$.

---

D14. `Formalism.L2.DIV.extendOne_inv`

For groups $G,N$, a subgroup $P\le G$, a monoid homomorphism $f:P\to N$, and $x:G$ with $x\in P$,

$$
\mathrm{ext1}(P,f,x^{-1})=(\mathrm{ext1}(P,f,x))^{-1}.
$$

The proof rewrites by D11 for $x$ and $x^{-1}$, uses $P$ closed under inverse, and uses $f(x^{-1})=f(x)^{-1}$.

---

D15. `Formalism.L2.DIV.upperLeftBlock`

For explicit $r:\mathbb N$ and $hr:r\le n$, define

$$
\mathrm{upperLeftBlock}(hr):\mathrm{GL}(\mathrm{Fin}\,n,\kappa)
\to \mathrm{GL}(\mathrm{Fin}\,r,\kappa)
$$

by

$$
\mathrm{upperLeftBlock}(hr)
=
\mathrm{ext1}\bigl(\mathrm{blockTri}(\mathrm{blk2}(r)),\mathrm{blkR}(hr)\bigr).
$$

Thus it returns the top-left block for matrices in $\mathrm{blockTri}(\mathrm{blk2}(r))$, and the identity matrix outside that subgroup.

---

D16. `Formalism.L2.DIV.dBlk`

For explicit $b:\mathrm{Fin}\,n\to\mathbb N$ and $c:\mathbb N$, define

$$
\mathrm{dBlk}(b,c):\mathrm{GL}(\mathrm{Fin}\,n,\kappa)\to\kappa^\times
$$

by

$$
\mathrm{dBlk}(b,c)
=
\mathrm{ext1}\bigl(\mathrm{blockTri}(b),\mathrm{blkDet}(b,c)\bigr).
$$

It is the determinant of the $c$-block for matrices in the block-triangular subgroup, and $1$ outside it.

---

D17. `Formalism.L2.DIV.upper_block_val_submatrix`

For $hr:r\le n$, $g:\mathrm{GL}(\mathrm{Fin}\,n,\kappa)$, and $h:g\in\mathrm{blockTri}(\mathrm{blk2}(r))$,

$$
\bigl(\mathrm{upperLeftBlock}(hr,g)\bigr)_{ij}
=
g_{\mathrm{castLE}(hr,i),\mathrm{castLE}(hr,j)}
$$

for $i,j:\mathrm{Fin}\,r$. Equivalently, the underlying matrix of the upper-left block is exactly the corresponding submatrix of $g$. The proof unfolds D15 and applies D11 at the membership $h$.

---

D18. `Formalism.L2.DIV.diag_block_det_val`

For $b:\mathrm{Fin}\,n\to\mathbb N$, $c:\mathbb N$, $g:\mathrm{GL}(\mathrm{Fin}\,n,\kappa)$, and $h:g\in\mathrm{blockTri}(b)$,

$$
\bigl(\mathrm{dBlk}(b,c,g):\kappa\bigr)
=
\det\left(g_{ij}\right)_{i,j:\{a:\mathrm{Fin}\,n\mid b(a)=c\}}.
$$

The proof unfolds D16 and applies D11 at $h$.

---

D19. `Formalism.L2.DIV.diag_block_det_mul`

For $b:\mathrm{Fin}\,n\to\mathbb N$, $c:\mathbb N$, and $x,y:\mathrm{GL}(\mathrm{Fin}\,n,\kappa)$ with $x,y\in\mathrm{blockTri}(b)$,

$$
\mathrm{dBlk}(b,c,xy)
=
\mathrm{dBlk}(b,c,x)\,\mathrm{dBlk}(b,c,y).
$$

The proof is D13 applied to the monoid homomorphism `blkDet`.

---

D20. `Formalism.L2.DIV.unip`

For explicit $\kappa:\mathrm{Type}$ with commutative ring structure and explicit $r:\mathbb N$, define

$$
\mathrm{unip}(\kappa,r)\le \mathrm{GL}(\mathrm{Fin}\,r,\kappa)
$$

with carrier

$$
\left\{g\ \middle|\ 
g\in\mathrm{blockTri}(a\mapsto a.\mathrm{val})
\quad\text{and}\quad
\forall i,\ g_{ii}=1
\right\}.
$$

Thus it is the subgroup of upper-unitriangular matrices: all entries below the diagonal vanish and all diagonal entries are $1$.

---

D21. `Formalism.L2.DIV.unip_lower`

For $g\in\mathrm{unip}(\kappa,r)$ and $i,j:\mathrm{Fin}\,r$ with $j<i$,

$$
g_{ij}=0.
$$

The proof applies the block-triangular part of membership in D20 to the inequality $j.\mathrm{val}<i.\mathrm{val}$.

---

D22. `Formalism.L2.DIV.unip_diag`

For $g\in\mathrm{unip}(\kappa,r)$ and $i:\mathrm{Fin}\,r$,

$$
g_{ii}=1.
$$

The proof is the second component of membership in D20.

---

D23. `Formalism.L2.DIV.unip_mul_entry`

Let $x,y\in\mathrm{unip}(\kappa,r)$, $i,j:\mathrm{Fin}\,r$, and suppose $i<j$ and

$$
\forall l,\quad i<l<j\implies x_{il}y_{lj}=0.
$$

Then

$$
(xy)_{ij}=x_{ij}+y_{ij}.
$$

The proof expands $(xy)_{ij}=\sum_l x_{il}y_{lj}$. The only nonzero contributions are the diagonal terms $l=i$ and $l=j$, using D22 and D21. The middle terms vanish by the hypothesis, the terms below $i$ vanish because $x$ is upper triangular, and the terms above $j$ vanish because $y$ is upper triangular.

---

D24. `Formalism.L2.DIV.unipCol`

For explicit $\kappa:\mathrm{Type}$ with commutative ring structure and explicit $r,a,c:\mathbb N$, define

$$
\mathrm{unipCol}(\kappa,r,a,c)\le \mathrm{GL}(\mathrm{Fin}\,r,\kappa)
$$

with carrier consisting of all $g\in\mathrm{unip}(\kappa,r)$ such that

$$
a\le i.\mathrm{val}<c,\quad j.\mathrm{val}=c
\implies g_{ij}=0.
$$

Thus it imposes extra zeroes in column $c$ for rows $i$ with $a\le i<c$.

---

D25. `Formalism.L2.DIV.unipCol_le`

For $r,a,c:\mathbb N$,

$$
\mathrm{unipCol}(\kappa,r,a,c)\le \mathrm{unip}(\kappa,r).
$$

The proof projects the first component of the defining carrier condition.

---

D26. `Formalism.L2.DIV.edgeSum`

In the Unipotent context, for an explicit decidable relation $Ed:\mathrm{Fin}\,r\to\mathrm{Fin}\,r\to\mathrm{Prop}$ and $g\in\mathrm{GL}(\mathrm{Fin}\,r,\kappa)$, define

$$
\mathrm{edgeSum}(Ed,g)
=
\sum_{i:\mathrm{Fin}\,r}\sum_{j:\mathrm{Fin}\,r}
\begin{cases}
g_{ij},& Ed(i,j),\\
0,& \neg Ed(i,j).
\end{cases}
$$

---

D27. `Formalism.L2.DIV.supEdge`

For $i,j:\mathrm{Fin}\,r$, define

$$
\mathrm{supEdge}(i,j)\iff j.\mathrm{val}=i.\mathrm{val}+1.
$$

This is the superdiagonal relation.

---

D28. `Formalism.L2.DIV.instDecidableRelFinSupEdge`

There is an instance making `supEdge` decidable: for each $i,j:\mathrm{Fin}\,r$, decidability of $j.\mathrm{val}=i.\mathrm{val}+1$ is used. The instance is constructed by reducing to the standard decidable equality on natural numbers.

---

D29. `Formalism.L2.DIV.symEdge`

For $\rho,k:\mathbb N$ and $i,j:\mathrm{Fin}\,r$, define

$$
\mathrm{symEdge}(\rho,k,i,j)
\iff
\bigl(j.\mathrm{val}=i.\mathrm{val}+1
\land i.\mathrm{val}+1\ne\rho
\land i.\mathrm{val}+1\ne\rho+k\bigr)
$$

or

$$
\bigl(i.\mathrm{val}+1=\rho
\land j.\mathrm{val}=\rho+k\bigr).
$$

This is a modified edge relation with one long edge from $\rho-1$ to $\rho+k$.

---

D30. `Formalism.L2.DIV.instDecidableRelFinSymEdge`

For each $\rho,k:\mathbb N$, there is an instance making `symEdge(ρ,k)` decidable, constructed from decidable equalities and inequalities on natural numbers.

---

D31. `Formalism.L2.DIV.edgeHom`

In the Unipotent context, let $Ed$ be a decidable relation on $\mathrm{Fin}\,r$, let $H\le\mathrm{GL}(\mathrm{Fin}\,r,\kappa)$, and assume:
1. $Ed(i,j)\implies i\ne j$ for all $i,j$;
2. for all $x,y\in H$, all $i,j$, if $Ed(i,j)$, then

$$
(xy)_{ij}=x_{ij}+y_{ij}.
$$

Then there is a monoid homomorphism

$$
\mathrm{edgeHom}(Ed,H):H\to \mathrm{Multiplicative}(\kappa),
$$

sending $g$ to the multiplicative wrapper of the additive sum $\mathrm{edgeSum}(Ed,g)$. The identity law follows because the relevant entries of the identity matrix are zero by the $i\ne j$ condition; the multiplication law follows from the additive-entry hypothesis.

---

D32. `Formalism.L2.DIV.supHom`

For explicit $\kappa:\mathrm{Type}$ with commutative ring structure and explicit $r:\mathbb N$, define

$$
\mathrm{supHom}(\kappa,r):\mathrm{unip}(\kappa,r)\to \mathrm{Multiplicative}(\kappa)
$$

as $\mathrm{edgeHom}$ for the superdiagonal relation `supEdge`. The required hypotheses are supplied by D21–D23: superdiagonal indices are distinct, and D23 gives additivity of superdiagonal entries.

---

D33. `Formalism.L2.DIV.unipSym`

For explicit $\kappa:\mathrm{Type}$ with commutative ring structure and explicit $r,\rho,k:\mathbb N$, define

$$
\mathrm{unipSym}(\kappa,r,\rho,k)
=
\mathrm{unipCol}(\kappa,r,\rho,\rho+k).
$$

---

D34. `Formalism.L2.DIV.symHom`

For explicit $\kappa:\mathrm{Type}$ with commutative ring structure and explicit $r,\rho,k:\mathbb N$, define

$$
\mathrm{symHom}(\kappa,r,\rho,k):
\mathrm{unipSym}(\kappa,r,\rho,k)\to \mathrm{Multiplicative}(\kappa)
$$

as $\mathrm{edgeHom}$ for the relation `symEdge(ρ,k)`. The hypotheses again come from D21–D23 and the extra column-zero condition in D24.

---

D35. `Formalism.L2.DIV.addCharHom`

In the Unipotent context, let $LL$ be a commutative ring, let $G$ be a group, let $\psi$ be an additive character of $\kappa$ into $LL$, and let $f:G\to \mathrm{Multiplicative}(\kappa)$ be a monoid homomorphism. Then

$$
\mathrm{addCharHom}(\psi,f):G\to LL^\times
$$

is the composition of $\psi$, regarded as a monoid homomorphism from $\mathrm{Multiplicative}(\kappa)$ to $LL$, with $f$, followed by the inclusion into units $LL^\times$.

---

D36. `Formalism.L2.DIV.oToS`

In the Residue context, for explicit $F,E$, define a ring homomorphism

$$
\mathrm{oToS}:\mathfrak o_E\to \mathrm{intAf}(F,E)
$$

by sending $b\in\mathfrak o_E$ to the element of $\mathrm{intAf}(F,E)$ whose underlying tensor is

$$
(\mathrm{algebraMap}\ \mathfrak o_E\ E\, b)\otimes_F 1_{\mathrm{Af}(F)}.
$$

The proof that this lies in $\mathrm{intAf}(F,E)$ uses the reference theorem `Formalism.UG.CS.incl_int`.

---

D37. `Formalism.L2.DIV.idS`

For an explicit ideal $I\trianglelefteq \mathfrak o_E$, define

$$
\mathrm{idS}(I)=I\cdot \mathrm{intAf}(F,E)
$$

as the ideal of $\mathrm{intAf}(F,E)$ obtained by mapping $I$ along `oToS`.

---

D38. `Formalism.L2.DIV.cmpS`

For an explicit ideal $I\trianglelefteq\mathfrak o_E$, define the ring homomorphism

$$
\mathrm{cmpS}(I):
\mathfrak o_E/I\longrightarrow \mathrm{intAf}(F,E)/\mathrm{idS}(I)
$$

induced by `oToS`, using the universal property of quotient rings. It is the quotient map associated to the inclusion $I\le \mathrm{comap}(\mathrm{idS}(I))$.

---

D39. `Formalism.L2.DIV.oToS_coe`

For $b\in\mathfrak o_E$,

$$
\bigl(\mathrm{oToS}(b):E\otimes_F \mathrm{Af}(F)\bigr)
=
(\mathrm{algebraMap}\ \mathfrak o_E\ E\, b)\otimes_F 1.
$$

The proof is immediate from the definition.

---

D40. `Formalism.L2.DIV.cmpS_surj`

For an ideal $I\trianglelefteq \mathfrak o_E$ with $I\ne 0$, the map

$$
\mathrm{cmpS}(I):\mathfrak o_E/I\to \mathrm{intAf}(F,E)/\mathrm{idS}(I)
$$

is surjective. The proof is classical. Let $\pi$ be the quotient map from $\mathrm{intAf}(F,E)$ to its quotient by $\mathrm{idS}(I)$, and let $T$ be the subring of $\mathrm{intAf}(F,E)$ obtained by pulling back the range of $\pi\circ\mathrm{oToS}$. Every element of the image of `oToS` lies in $T$. The absolute norm $D=\mathrm{absNorm}(I)$ is nonzero and lies in `idS(I)`. Using the integral adele approximation theorem `Formalism.UG.P.integral_adele_approximation_holds`, every generator coming from the integral adeles can be approximated modulo $D$ by a rational integer; the error term is a multiple of $D$, hence dies in the quotient. Therefore every element of $\mathrm{intAf}(F,E)$ is congruent modulo $\mathrm{idS}(I)$ to an element in the range of `oToS`. Hence every quotient class is hit by `cmpS`.

---

D41. `Formalism.L2.DIV.cmpS_inj`

For an ideal $I\trianglelefteq \mathfrak o_E$ with $I\ne 0$, the map

$$
\mathrm{cmpS}(I):\mathfrak o_E/I\to \mathrm{intAf}(F,E)/\mathrm{idS}(I)
$$

is injective. The proof uses the quotient-map injectivity criterion. Given $b\in\mathfrak o_E$ whose image in the quotient is zero, one has $\mathrm{oToS}(b)\in\mathrm{idS}(I)$. One forms the one-dimensional lattice $\Lambda$ as the image of $I$ under the constant linear map $\mathfrak o_E\to \mathrm{Fin}\,1\to E$. This lattice is finite over $\mathfrak o_E$, spans $E$, and one applies the reference theorem `Formalism.UG.P.global_lattice_one_holds` to identify the global lattice with $\Lambda$. The membership of the constant vector $b$ in the global lattice gives an element $a\in I$ with the same image as $b$ in $E$; injectivity of $\mathfrak o_E\to E$ gives $a=b$. Thus $b\in I$.

---

D42. `Formalism.L2.DIV.cmpS_bij`

For $I\trianglelefteq\mathfrak o_E$ with $I\ne 0$,

$$
\mathrm{cmpS}(I)
$$

is bijective. The proof combines D41 for injectivity and D40 for surjectivity.

---

D43. `Formalism.L2.DIV.Pl`

The type abbreviation

$$
\mathrm{Pl}(E)=\mathrm{HeightOneSpectrum}(\mathfrak o_E).
$$

It is a type in `Type`.

---

D44. `Formalism.L2.DIV.kP`

For $\mathrm{PP}:\mathrm{Pl}(E)$, the type abbreviation

$$
kP(\mathrm{PP})=\mathfrak o_E/\mathrm{PP}.\mathrm{asIdeal}.
$$

This is the residue field at $\mathrm{PP}$.

---

D45. `Formalism.L2.DIV.resS`

In the Residue context, for explicit $F$ and $\mathrm{PP}:\mathrm{Pl}(E)$, define the ring homomorphism

$$
\mathrm{resS}(F,\mathrm{PP}):\mathrm{intAf}(F,E)\to kP(\mathrm{PP})
$$

as the composite of the quotient map

$$
\mathrm{intAf}(F,E)\to \mathrm{intAf}(F,E)/\mathrm{idS}(\mathrm{PP}.\mathrm{asIdeal})
$$

with the inverse of the bijection `cmpS` from D42. Since $\mathrm{PP}$ is a height-one prime, its ideal is nonzero, so D42 applies.

---

D46. `Formalism.L2.DIV.resS_oToS`

For $\mathrm{PP}:\mathrm{Pl}(E)$ and $a\in\mathfrak o_E$,

$$
\mathrm{resS}(F,\mathrm{PP})(\mathrm{oToS}(a))
=
\mathrm{Ideal.Quotient.mk}(\mathrm{PP}.\mathrm{asIdeal},a).
$$

The proof unfolds D45 and uses the defining property of the inverse equivalence: after applying `cmpS`, both sides are the quotient class of $a$.

---

D47. `Formalism.L2.DIV.intGL`

For explicit $F,E$ and explicit $n:\mathbb N$, define

$$
\mathrm{intGL}(F,E,n):
\mathrm{GL}(\mathrm{Fin}\,n,\mathrm{intAf}(F,E))
\to
\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F \mathrm{Af}(F))
$$

by applying the ring homomorphism given by the inclusion $\mathrm{intAf}(F,E)\hookrightarrow E\otimes_F\mathrm{Af}(F)$ to matrix entries.

---

D48. `Formalism.L2.DIV.frGL`

For $\beta\in\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))$, define

$$
\mathrm{frGL}(\beta):
\mathrm{GL}(\mathrm{Fin}\,n,\mathrm{intAf}(F,E))
\to
\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))
$$

as the composition of `intGL(F,E,n)` with conjugation by $\beta$. Thus $y\mapsto \beta\, \mathrm{intGL}(y)\,\beta^{-1}$.

---

D49. `Formalism.L2.DIV.intGL_injective`

For all $F,E,n$, the map

$$
\mathrm{intGL}(F,E,n)
$$

is injective. The proof uses extensionality of units and of matrices: equality of images in the larger matrix group implies equality of every matrix entry after applying the inclusion, and the inclusion of $\mathrm{intAf}(F,E)$ into the tensor product is injective.

---

D50. `Formalism.L2.DIV.frGL_injective`

For every $\beta$,

$$
\mathrm{frGL}(\beta)
$$

is injective. The proof composes injectivity of conjugation by $\beta$ with D49.

---

D51. `Formalism.L2.DIV.St`

For $\beta\in\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))$, define

$$
\mathrm{St}(\beta)=\mathrm{range}(\mathrm{frGL}(\beta))
\le
\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F)).
$$

So it is the conjugate of the integral matrix group by $\beta$.

---

D52. `Formalism.L2.DIV.pullFr`

For $\beta$, define a monoid isomorphism

$$
\mathrm{pullFr}(\beta):\mathrm{St}(\beta)\simeq
\mathrm{GL}(\mathrm{Fin}\,n,\mathrm{intAf}(F,E))
$$

as the inverse of the injective monoid homomorphism `frGL(β)` onto its range, using D50.

---

D53. `Formalism.L2.DIV.frGL_pullFr`

For $\beta$ and $x\in\mathrm{St}(\beta)$,

$$
\mathrm{frGL}(\beta)(\mathrm{pullFr}(\beta)(x))=x.
$$

The proof uses the range-equivalence property of the inverse of an injective homomorphism.

---

D54. `Formalism.L2.DIV.pullFr_frGL`

For $\beta$ and $y\in\mathrm{GL}(\mathrm{Fin}\,n,\mathrm{intAf}(F,E))$,

$$
\mathrm{pullFr}(\beta)(\langle \mathrm{frGL}(\beta)(y),\langle y,rfl\rangle\rangle)=y.
$$

The proof uses the inverse property on the domain side.

---

D55. `Formalism.L2.DIV.redAt`

For $\beta$ and $\mathrm{PP}:\mathrm{Pl}(E)$, define

$$
\mathrm{redAt}(\beta,\mathrm{PP}):\mathrm{St}(\beta)\to
\mathrm{GL}(\mathrm{Fin}\,n,kP(\mathrm{PP}))
$$

as the composition of `pullFr(β)` with entrywise reduction by `resS(F,PP)`.

---

D56. `Formalism.L2.DIV.redFn`

For $\beta$ and $\mathrm{PP}$, define

$$
\mathrm{redFn}(\beta,\mathrm{PP}):
\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))
\to
\mathrm{GL}(\mathrm{Fin}\,n,kP(\mathrm{PP}))
$$

by extending `redAt(β,PP)` by the identity outside $\mathrm{St}(\beta)$, using D10.

---

D57. `Formalism.L2.DIV.redFn_frGL`

For $\beta$, $\mathrm{PP}$, and $y\in\mathrm{GL}(\mathrm{Fin}\,n,\mathrm{intAf}(F,E))$,

$$
\mathrm{redFn}(\beta,\mathrm{PP})(\mathrm{frGL}(\beta)(y))
=
\mathrm{bc}(\mathrm{resS}(F,\mathrm{PP}))(y).
$$

The proof uses D11 at the membership $\mathrm{frGL}(\beta)(y)\in\mathrm{St}(\beta)$, then D54 to identify the pulled-back element with $y$.

---

D58. `Formalism.L2.DIV.redFn_int`

For $\mathrm{PP}:\mathrm{Pl}(E)$ and $g\in\mathrm{GL}(\mathrm{Fin}\,n,\mathfrak o_E)$,

$$
\mathrm{redFn}(1,\mathrm{PP})
\bigl(\mathrm{intGL}(F,E,n)(\mathrm{bc}(\mathrm{oToS})(g))\bigr)
=
\mathrm{bc}(\mathrm{Ideal.Quotient.mk}(\mathrm{PP}.\mathrm{asIdeal}))(g).
$$

The proof observes that the left input equals $\mathrm{frGL}(1)(\mathrm{bc}(\mathrm{oToS})(g))$, applies D57, and then compares entries using D46.

---

D59. `Formalism.L2.DIV.IsFrame`

For $\beta\in\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))$ and a lattice

$$
\Lambda\le \mathfrak o_E^{\,n},
$$

define $\mathrm{IsFrame}(\beta,\Lambda)$ to mean:

$$
\forall x:\mathrm{Fin}\,n\to E\otimes_F\mathrm{Af}(F),\quad
x\in \mathrm{hatL}(\Lambda)
\iff
\forall i:\mathrm{Fin}\,n,\quad
\bigl((\beta^{-1})x\bigr)_i\in \mathrm{intAf}(F,E).
$$

Thus $\beta$ identifies the integral lattice generated by $\Lambda$ with the standard integral adelic lattice.

---

D60. `Formalism.L2.DIV.parah`

For $\beta$, $\mathrm{PP}:\mathrm{Pl}(E)$, and $b:\mathrm{Fin}\,n\to\mathbb N$, define

$$
\mathrm{parah}(\beta,\mathrm{PP},b)\le
\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))
$$

as the image in the ambient group of the preimage under

$$
\mathrm{redAt}(\beta,\mathrm{PP}):\mathrm{St}(\beta)\to
\mathrm{GL}(\mathrm{Fin}\,n,kP(\mathrm{PP}))
$$

of the block-triangular subgroup `blockTri(b)`.

---

D61. `Formalism.L2.DIV.mem_parah`

For $\beta,\mathrm{PP},b$ and $x$ in the ambient matrix group,

$$
x\in\mathrm{parah}(\beta,\mathrm{PP},b)
\iff
x\in\mathrm{St}(\beta)
\ \text{and}\
\mathrm{redFn}(\beta,\mathrm{PP})(x)\in\mathrm{blockTri}(b).
$$

The proof unfolds D60. One direction takes an element of $\mathrm{St}(\beta)$ whose reduction lies in the block-triangular subgroup; the other uses the same membership and D11 to identify the extension value.

---

D62. `Formalism.L2.DIV.princAt`

For $\beta$ and $\mathrm{PP}$, define

$$
\mathrm{princAt}(\beta,\mathrm{PP})\le
\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))
$$

as the image in the ambient group of the kernel of

$$
\mathrm{redAt}(\beta,\mathrm{PP}):\mathrm{St}(\beta)\to
\mathrm{GL}(\mathrm{Fin}\,n,kP(\mathrm{PP})).
$$

---

D63. `Formalism.L2.DIV.mem_princAt`

For $x$ in the ambient matrix group,

$$
x\in\mathrm{princAt}(\beta,\mathrm{PP})
\iff
x\in\mathrm{St}(\beta)
\ \text{and}\
\mathrm{redFn}(\beta,\mathrm{PP})(x)=1.
$$

The proof is analogous to D61, using the kernel condition instead of block triangularity.

---

D64. `Formalism.L2.DIV.stdSpace`

In the Spaces context, for explicit $n:\mathbb N$ and $\mathrm{neg}:\mathrm{Bool}$, define

$$
\mathrm{stdSpace}(n,\mathrm{neg}):\mathrm{HSpace}(E)
$$

as the standard example from the reference material
`Formalism.BasicNotions.Examples₂.stdSpace`, with $hstar=\mathrm{star\_isIntegral}$, $N=n$, constant sign vector $i\mapsto\mathrm{neg}$, and signature

$$
p=\begin{cases}0,& \mathrm{neg}=\mathrm{true},\\ n,& \mathrm{neg}=\mathrm{false},\end{cases}
\qquad
q=\begin{cases}n,& \mathrm{neg}=\mathrm{true},\\0,& \mathrm{neg}=\mathrm{false}.\end{cases}
$$

Its underlying space is $\mathrm{Fin}\,n\to E$, its lattice is the standard lattice, and its form is diagonal with sign `sgn(neg)`.

---

D65. `Formalism.L2.DIV.stdSpace_gram`

For all $n$ and `neg`,

$$
(\mathrm{stdSpace}(n,\mathrm{neg})).\mathrm{gram}
=
\mathrm{diagonal}\bigl(i\mapsto (\mathrm{sgn}(\mathrm{neg}):E)\bigr).
$$

The proof compares entries using the reference theorem
`Formalism.BasicNotions.Examples₂.stdSpace_gram_apply` and the formula for the diagonal matrix.

---

D66. `Formalism.L2.DIV.IsDefUnimod`

For $\mathrm{hc}:\mathrm{CMData}(F,E)$, a matrix

$$
J:\mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,E),
$$

and a lattice

$$
L\le \mathfrak o_E^{\,n},
$$

`IsDefUnimod(hc,J,L)` is a proposition with the following fields, in order:
1. `herm`: $J$ is Hermitian for the involution `hc.sig`, i.e. $\mathrm{IsHerm}(\mathrm{hc.sig},J)$.
2. `unit`: the determinant of $J$ is a unit in $E$.
3. `tdef`: $\mathrm{IsTotDef}(\mathrm{hc.sig},J)$.
4. `lat`: $L$ is an $E$-lattice in $E^n$.
5. `selfdual`: the dual set of $L$ with respect to $J$ and `hc.sig` is exactly $L$ as a set:

$$
\mathrm{dualSet}(\mathrm{hc.sig},J,L)=L.
$$

---

D67. `Formalism.L2.DIV.IsPosUnimod`

For `hc`, $J$, and $L$, define

$$
\mathrm{IsPosUnimod}(\mathrm{hc},J,L)
=
\mathrm{IsDefUnimod}(\mathrm{hc},J,L)
\land
\mathrm{IsTotPosDef}(\mathrm{hc.sig},J).
$$

---

D68. `Formalism.L2.DIV.UR`

For `hc` and $J$, define the subgroup abbreviation

$$
\mathrm{UR}(\mathrm{hc},J)=\mathrm{UJ}(\mathrm{hc.sig},J)
\le \mathrm{GL}(\mathrm{Fin}\,n,E).
$$

---

D69. `Formalism.L2.DIV.UA`

For `hc` and $J$, define

$$
\mathrm{UA}(\mathrm{hc},J)=\mathrm{UPts}(\mathrm{hc.sig},J,\mathrm{Af}(F))
\le \mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F)).
$$

---

D70. `Formalism.L2.DIV.UQ`

For `hc` and $J$, define

$$
\mathrm{UQ}(\mathrm{hc},J)
=
(\mathrm{ratPts}(\mathrm{hc.sig},J,\mathrm{Af}(F))).\mathrm{subgroupOf}
(\mathrm{UA}(\mathrm{hc},J)),
$$

a subgroup of `UA(hc,J)`.

---

D71. `Formalism.L2.DIV.UA_gram`

For an $\mathrm{HSpace}(E)$ object $S$,

$$
\mathrm{UA}(\mathrm{hc},S.\mathrm{gram})=\mathrm{UAf}(\mathrm{hc},S).
$$

The proof is by reflexivity of the definitions.

---

D72. `Formalism.L2.DIV.UQ_gram`

For $S$,

$$
\mathrm{UQ}(\mathrm{hc},S.\mathrm{gram})=\mathrm{UFin}(\mathrm{hc},S).
$$

The proof is by reflexivity.

---

D73. `Formalism.L2.DIV.UR_gram`

For $S$,

$$
\mathrm{UR}(\mathrm{hc},S.\mathrm{gram})=\mathrm{UF}(\mathrm{hc},S).
$$

The proof is by reflexivity.

---

D74. `Formalism.L2.DIV.primesOf`

In the G0 context, for $a\in\mathfrak o_E$, define a finite set

$$
\mathrm{primesOf}(a)\subseteq \mathrm{Pl}(E)
$$

by $\varnothing$ if $a=0$, and otherwise the finite set of height-one primes dividing the principal ideal $(a)$. The construction is classical, using the finite set of factors of the ideal $\mathrm{span}\{a\}$.

---

D75. `Formalism.L2.DIV.mem_primesOf`

For $a\in\mathfrak o_E$ and $\mathrm{PP}:\mathrm{Pl}(E)$,

$$
\mathrm{PP}\in\mathrm{primesOf}(a)
\iff
a\ne0\ \text{and}\ a\in \mathrm{PP}.\mathrm{asIdeal}.
$$

The proof splits on $a=0$. In the nonzero case it uses that membership in the finite set of prime factors of $(a)$ is equivalent to the divisibility $(a)\subseteq \mathrm{PP}.\mathrm{asIdeal}$, i.e. $a\in\mathrm{PP}.\mathrm{asIdeal}$.

---

D76. `Formalism.L2.DIV.IsTypeDatum`

For a star ring structure on $E$, explicit $gp:\mathrm{Fin}\,2\to\mathbb N$, and explicit $pb:\mathrm{Fin}\,2\to\mathfrak o_E$, `IsTypeDatum(gp,pb)` is a proposition with fields in order:
1. `prime`: for each $i:\mathrm{Fin}\,2$, $gp(i)$ is prime.
2. `ne`: $gp(0)\ne gp(1)$.
3. `norm`: for each $i$,

$$
(pb(i):E)\,\mathrm{star}(pb(i):E)=(gp(i):E).
$$

4. `deg1`: for each $i$ and $\mathrm{PP}:\mathrm{Pl}(E)$, if $pb(i)\in\mathrm{PP}.\mathrm{asIdeal}$, then the cardinality of the residue field $kP(\mathrm{PP})$ is $gp(i)$.
5. `unram`: for each $i$ and $\mathrm{PP}$, if $pb(i)\in\mathrm{PP}.\mathrm{asIdeal}$, then $pb(i)\notin(\mathrm{PP}.\mathrm{asIdeal})^2$.
6. `split`: for each $i$, $\mathrm{PP}$, if $pb(i)\in\mathrm{PP}.\mathrm{asIdeal}$, then every $c\in\mathfrak o_E$ with $c:E=\mathrm{star}(pb(i):E)$ satisfies $c\notin\mathrm{PP}.\mathrm{asIdeal}$.

---

D77. `Formalism.L2.DIV.G0`

For $Pg:\mathrm{Finset}(\mathrm{Pl}(E))$ and $r:\mathbb N$, define the type abbreviation

$$
G0(Pg,r)=\prod_{\mathrm{PP}\in Pg}\mathrm{GL}(\mathrm{Fin}\,r,kP(\mathrm{PP})).
$$

Equivalently, it is the type of functions assigning to each $\mathrm{PP}\in Pg$ a matrix in the corresponding residue-field general linear group.

---

D78. `Formalism.L2.DIV.LevelP`

For $Pg:\mathrm{Finset}(\mathrm{Pl}(E))$, $r:\mathbb N$, and a commutative ring $LL$, `LevelP(Pg,r,LL)` is a structure with fields in order:
1. `H`: a subgroup of $G0(Pg,r)$.
2. `chi`: a monoid homomorphism $H\to LL^\times$.

---

D79. `Formalism.L2.DIV.LevelP.triv`

For $Pg,r,LL$, define the trivial level:

$$
\mathrm{LevelP.triv}(Pg,r,LL)=\langle \bot,1\rangle,
$$

with bottom subgroup and trivial character.

---

D80. `Formalism.L2.DIV.LevelP.full`

For $Pg,r,LL$, define the full level:

$$
\mathrm{LevelP.full}(Pg,r,LL)=\langle \top,1\rangle,
$$

with top subgroup and trivial character.

---

D81. `Formalism.L2.DIV.LevelP.conj`

For $P:\mathrm{LevelP}(Pg,r,LL)$, define

$$
\mathrm{LevelP.conj}(P)=\langle P.H,P.chi^{-1}\rangle,
$$

with the same subgroup and inverse character (pointwise inverse in $LL^\times$).

---

D82. `Formalism.L2.DIV.LevelP.prj`

For a family of subgroups

$$
Hl:\forall \mathrm{PP}\in Pg,\ \mathrm{Subgroup}(\mathrm{GL}(\mathrm{Fin}\,r,kP(\mathrm{PP}))),
$$

and a prime $\mathrm{PP}\in Pg$, define

$$
\mathrm{LevelP.prj}(Hl,\mathrm{PP}):
\left(\prod_{\mathrm{PP}\in Pg} Hl(\mathrm{PP})\right)
\to Hl(\mathrm{PP})
$$

as the projection onto the $\mathrm{PP}$-component, with codomain restricted to the chosen local subgroup.

---

D83. `Formalism.L2.DIV.LevelP.ofLocal`

Given local subgroups $Hl$ as in D82 and local characters

$$
cl:\forall \mathrm{PP}\in Pg,\ Hl(\mathrm{PP})\to LL^\times,
$$

define the level

$$
\mathrm{LevelP.ofLocal}(Hl,cl)
$$

with subgroup

$$
H=\prod_{\mathrm{PP}\in Pg} Hl(\mathrm{PP})
$$

and character

$$
chi=\prod_{\mathrm{PP}\in Pg} (cl(\mathrm{PP})\circ \mathrm{LevelP.prj}(Hl,\mathrm{PP})).
$$

The product is the pointwise product of monoid homomorphisms into $LL^\times$.

---

D84. `Formalism.L2.DIV.P0`

For $Pg:\mathrm{Finset}(\mathrm{Pl}(E))$, $r:\mathbb N$, and a family of additive characters

$$
\psi:\forall \mathrm{PP}:\mathrm{Pl}(E),\ \mathrm{AddChar}(kP(\mathrm{PP}),LL),
$$

define

$$
P0(Pg,r,\psi)=\mathrm{LevelP.ofLocal}
\bigl(\mathrm{PP}\mapsto \mathrm{unip}(kP(\mathrm{PP}),r)\bigr)
\bigl(\mathrm{PP}\mapsto
\mathrm{addCharHom}(\psi(\mathrm{PP}),\mathrm{supHom}(kP(\mathrm{PP}),r))\bigr).
$$

Thus at every prime in $Pg$ the local subgroup is the unipotent group, and the local character is the additive character composed with the superdiagonal sum.

---

D85. `Formalism.L2.DIV.Psharp`

For $Pg$, $r,k:\mathbb N$, and $\psi$ as in D84, define

$$
Psharp(Pg,r,k,\psi)=\mathrm{LevelP.ofLocal}
\bigl(\mathrm{PP}\mapsto \mathrm{unipCol}(kP(\mathrm{PP}),r,0,k)\bigr)
$$

with local character

$$
\mathrm{PP}\mapsto
\bigl(\mathrm{addCharHom}(\psi(\mathrm{PP}),\mathrm{supHom}(kP(\mathrm{PP}),r))\bigr)
\circ \mathrm{inclusion}(\mathrm{unipCol\_le}(r,0,k)).
$$

So the character is restricted from the unipotent group to the smaller column-zero subgroup.

---

D86. `Formalism.L2.DIV.PsharpSym`

For $Pg$, $r,\rho,k:\mathbb N$, and $\psi$, define

$$
PsharpSym(Pg,r,\rho,k,\psi)=\mathrm{LevelP.ofLocal}
\bigl(\mathrm{PP}\mapsto \mathrm{unipSym}(kP(\mathrm{PP}),r,\rho,k)\bigr)
$$

with local character

$$
\mathrm{PP}\mapsto
\mathrm{addCharHom}(\psi(\mathrm{PP}),\mathrm{symHom}(kP(\mathrm{PP}),r,\rho,k)).
$$

---

D87. `Formalism.L2.DIV.IsGenericPsi`

For $Pg$ and $\psi$,

$$
\mathrm{IsGenericPsi}(Pg,\psi)
\iff
\forall \mathrm{PP}\in Pg,\ \psi(\mathrm{PP})\ne 1,
$$

i.e. every local additive character at a prime in $Pg$ is nontrivial.

---

D88. `Formalism.L2.DIV.LevDat`

For a number field $E$, a commutative ring $LL$, and $n:\mathbb N$, `LevDat(E,LL,n)` is a structure with fields in order:
1. `r`: a natural number.
2. `hr`: a proof $r\le n$.
3. `t`: a natural number.
4. `s`: a natural number.
5. `Pg`: a finite set of height-one primes of $E$.
6. `Q`: a finite set of height-one primes of $E$.
7. `P`: a level `LevelP(Pg,r,LL)`.
8. `cg`: a function

$$
\mathbb N\to \forall \mathrm{PP}:\mathrm{Pl}(E),\ (kP(\mathrm{PP}))^\times\to LL^\times.
$$

9. `xq`: a function

$$
\forall \mathrm{PP}:\mathrm{Pl}(E),\ (kP(\mathrm{PP}))^\times\to LL^\times.
$$

---

D89. `Formalism.L2.DIV.Kg`

For `hc`, $J$, $\beta$, and a finite set $T\subseteq\mathrm{Pl}(E)$, define

$$
\mathrm{Kg}(\mathrm{hc},J,\beta,T)
=
\mathrm{UA}(\mathrm{hc},J)\cap \mathrm{St}(\beta)
\cap
\bigcap_{\mathrm{PP}\in T}\mathrm{princAt}(\beta,\mathrm{PP}).
$$

Equivalently, it consists of elements lying in `UA`, in `St(β)`, and reducing to the identity at every prime in $T$.

---

D90. `Formalism.L2.DIV.parLev`

For `hc`, $J$, $\beta$, and $D:\mathrm{LevDat}(E,LL,n)$, define

$$
\mathrm{parLev}(\mathrm{hc},J,\beta,D)
=
\mathrm{UA}(\mathrm{hc},J)\cap \mathrm{St}(\beta)
\cap
\bigcap_{\mathrm{PP}\in D.Pg}
\mathrm{parah}(\beta,\mathrm{PP},\mathrm{blkOf}(D.r,D.t))
\cap
\bigcap_{\mathrm{PP}\in D.Q}
\mathrm{parah}(\beta,\mathrm{PP},\mathrm{blk2}(D.r)).
$$

---

D91. `Formalism.L2.DIV.rTup`

For $\beta$, $D$, and $x$ in the ambient matrix group, define

$$
\mathrm{rTup}(\beta,D,x):G0(D.Pg,D.r)
$$

by

$$
\mathrm{rTup}(\beta,D,x)(\mathrm{PP})
=
\mathrm{upperLeftBlock}(D.hr,\mathrm{redFn}(\beta,\mathrm{PP},x)).
$$

Thus it is the tuple of the upper-left $D.r$-blocks of the reductions at all primes in $D.Pg$.

---

D92. `Formalism.L2.DIV.parLev_UA`

For $x$, if $x\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)$, then

$$
x\in\mathrm{UA}(\mathrm{hc},J).
$$

The proof extracts the first component of the intersection defining `parLev`.

---

D93. `Formalism.L2.DIV.parLev_St`

For $x$, if $x\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)$, then

$$
x\in\mathrm{St}(\beta).
$$

The proof extracts the second component of the intersection.

---

D94. `Formalism.L2.DIV.parLev_g`

For $x\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)$ and $\mathrm{PP}\in D.Pg$,

$$
\mathrm{redFn}(\beta,\mathrm{PP},x)\in
\mathrm{blockTri}(\mathrm{blkOf}(D.r,D.t)).
$$

The proof uses the intersection over $D.Pg$ and D61.

---

D95. `Formalism.L2.DIV.parLev_q`

For $x\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)$ and $\mathrm{PP}\in D.Q$,

$$
\mathrm{redFn}(\beta,\mathrm{PP},x)\in
\mathrm{blockTri}(\mathrm{blk2}(D.r)).
$$

The proof uses the intersection over $D.Q$ and D61.

---

D96. `Formalism.L2.DIV.redFn_mul`

For $x,y$ in the ambient matrix group, if $x,y\in\mathrm{St}(\beta)$, then for every $\mathrm{PP}$,

$$
\mathrm{redFn}(\beta,\mathrm{PP},xy)
=
\mathrm{redFn}(\beta,\mathrm{PP},x)\,
\mathrm{redFn}(\beta,\mathrm{PP},y).
$$

The proof applies D13 to the subgroup $\mathrm{St}(\beta)$ and the monoid homomorphism `redAt(β,PP)`.

---

D97. `Formalism.L2.DIV.redFn_one`

For every $\mathrm{PP}$,

$$
\mathrm{redFn}(\beta,\mathrm{PP},1)=1.
$$

The proof applies D12 to the subgroup $\mathrm{St}(\beta)$.

---

D98. `Formalism.L2.DIV.redFn_inv`

For $x$ with $x\in\mathrm{St}(\beta)$ and every $\mathrm{PP}$,

$$
\mathrm{redFn}(\beta,\mathrm{PP},x^{-1})
=
(\mathrm{redFn}(\beta,\mathrm{PP},x))^{-1}.
$$

The proof applies D14 to the subgroup $\mathrm{St}(\beta)$.

---

D99. `Formalism.L2.DIV.rTup_one`

For $\beta,D$,

$$
\mathrm{rTup}(\beta,D,1)=1.
$$

The proof uses function extensionality over primes, D97, and D12 to show that the upper-left block of the identity reduction is the identity.

---

D100. `Formalism.L2.DIV.rTup_mul`

If $x,y\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)$, then

$$
\mathrm{rTup}(\beta,D,xy)
=
\mathrm{rTup}(\beta,D,x)\,\mathrm{rTup}(\beta,D,y).
$$

The proof uses function extensionality. At each prime it applies D96 with the `St(β)` membership from D93, then D13 to the block-triangular subgroups, using D94 and D5 to know that the reductions lie in the appropriate block-triangular groups.

---

D101. `Formalism.L2.DIV.rTup_inv`

If $x\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)$, then

$$
\mathrm{rTup}(\beta,D,x^{-1})
=
(\mathrm{rTup}(\beta,D,x))^{-1}.
$$

The proof uses function extensionality, D98, and D14 on the relevant block-triangular subgroup, with D94 and D5 to verify membership.

---

D102. `Formalism.L2.DIV.rHom`

For `hc`, $J$, $\beta$, and $D$, define the monoid homomorphism

$$
\mathrm{rHom}(\mathrm{hc},J,\beta,D):
\mathrm{parLev}(\mathrm{hc},J,\beta,D)\to G0(D.Pg,D.r)
$$

by sending $x$ to $\mathrm{rTup}(\beta,D,x)$. The identity and multiplication laws are D99 and D100.

---

D103. `Formalism.L2.DIV.lev`

For `hc`, $J$, $\beta$, and $D$, define a subgroup

$$
\mathrm{lev}(\mathrm{hc},J,\beta,D)
\le
\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))
$$

with carrier

$$
\left\{x\ \middle|\ 
x\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)
\quad\text{and}\quad
\mathrm{rTup}(\beta,D,x)\in D.P.H
\right\}.
$$

The subgroup laws use D99–D101 and the fact that $D.P.H$ is a subgroup.

---

D104. `Formalism.L2.DIV.levFn`

For $\beta,D$ and any ambient $x$, define an element of $LL^\times$ by

$$
\mathrm{levFn}(\beta,D,x)
=
\mathrm{ext1}(D.P.H,D.P.chi,\mathrm{rTup}(\beta,D,x))
\cdot
\prod_{\mathrm{PP}\in D.Pg}\prod_{c\in\{0,\dots,D.s-1\}}
D.cg(c+1,\mathrm{PP})
\bigl(
\mathrm{dBlk}(\mathrm{blkOf}(D.r,D.t),c+1,
\mathrm{redFn}(\beta,\mathrm{PP},x))
\bigr)
\cdot
\prod_{\mathrm{PP}\in D.Q}
D.xq(\mathrm{PP})
\bigl(
\mathrm{dBlk}(\mathrm{blk2}(D.r),1,
\mathrm{redFn}(\beta,\mathrm{PP},x))
\bigr).
$$

Here the products are taken in the commutative monoid $LL^\times$. The first factor extends the character on $D.P.H$ by $1$ outside the subgroup.

---

D105. `Formalism.L2.DIV.mul3`

For any commutative monoid $M$ and $a,a',b,b',c,c'\in M$,

$$
a a' (b b') (c c')
=
a b c (a' b' c').
$$

The proof rearranges products using commutativity and associativity.

---

D106. `Formalism.L2.DIV.levChar`

For `hc`, $J$, $\beta$, and $D$, define a monoid homomorphism

$$
\mathrm{levChar}(\mathrm{hc},J,\beta,D):
\mathrm{lev}(\mathrm{hc},J,\beta,D)\to LL^\times
$$

by sending $x$ to $\mathrm{levFn}(\beta,D,x)$. The identity law uses D99, D97, D12, and the fact that `dBlk` sends the identity to $1$. The multiplication law uses D100, D13, D96, D19, multiplicativity of the local characters, and D105 to rearrange the three product factors.

---

D107. `Formalism.L2.DIV.levChar_apply`

For $x\in\mathrm{lev}(\mathrm{hc},J,\beta,D)$,

$$
\mathrm{levChar}(\mathrm{hc},J,\beta,D)(x)
=
\mathrm{levFn}(\beta,D,x).
$$

The proof is by reflexivity of the definition.

---

D108. `Formalism.L2.DIV.mem_lev`

For any ambient $x$,

$$
x\in\mathrm{lev}(\mathrm{hc},J,\beta,D)
\iff
x\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)
\ \text{and}\
\mathrm{rTup}(\beta,D,x)\in D.P.H.
$$

The proof is the defining equivalence for the carrier.

---

D109. `Formalism.L2.DIV.mem_parLev`

For any ambient $x$,

$$
x\in\mathrm{parLev}(\mathrm{hc},J,\beta,D)
\iff
x\in\mathrm{UA}(\mathrm{hc},J)
\land x\in\mathrm{St}(\beta)
\land
(\forall \mathrm{PP}\in D.Pg,\ 
\mathrm{redFn}(\beta,\mathrm{PP},x)\in
\mathrm{blockTri}(\mathrm{blkOf}(D.r,D.t)))
\land
(\forall \mathrm{PP}\in D.Q,\ 
\mathrm{redFn}(\beta,\mathrm{PP},x)\in
\mathrm{blockTri}(\mathrm{blk2}(D.r))).
$$

The forward direction uses D92–D95. The reverse direction uses D61 and the definition of `parLev` as an intersection of `iInf`-indexed subgroups.

---

D110. `Formalism.L2.DIV.lev_le_parLev`

$$
\mathrm{lev}(\mathrm{hc},J,\beta,D)\le
\mathrm{parLev}(\mathrm{hc},J,\beta,D).
$$

The proof takes the first component of D108.

---

D111. `Formalism.L2.DIV.lev_le_UA`

$$
\mathrm{lev}(\mathrm{hc},J,\beta,D)\le
\mathrm{UA}(\mathrm{hc},J).
$$

The proof applies D110 and D92.

---

D112. `Formalism.L2.DIV.Kg_le_lev`

Let $T\subseteq\mathrm{Pl}(E)$, and suppose $D.Pg\subseteq T$ and $D.Q\subseteq T$. Then

$$
\mathrm{Kg}(\mathrm{hc},J,\beta,T)
\le
\mathrm{lev}(\mathrm{hc},J,\beta,D).
$$

The proof takes $x\in\mathrm{Kg}$. From the principal-at-$T$ intersection, it obtains

$$
\mathrm{redFn}(\beta,\mathrm{PP},x)=1
$$

for every $\mathrm{PP}\in T$. In particular this holds on $D.Pg$ and $D.Q$, so the `parah` conditions for `parLev` are satisfied because $1$ lies in every block-triangular subgroup. It also shows that $\mathrm{rTup}(\beta,D,x)=1$, hence lies in $D.P.H$. Thus $x\in\mathrm{lev}$.

---

D113. `Formalism.L2.DIV.datX`

For $r,t,m:\mathbb N$, $Pg,Q:\mathrm{Finset}(\mathrm{Pl}(E))$, a level $P:\mathrm{LevelP}(Pg,r,LL)$, a family

$$
\chi:\mathbb N\to\forall \mathrm{PP}:\mathrm{Pl}(E),\ (kP(\mathrm{PP}))^\times\to LL^\times,
$$

and a family

$$
\xi:\forall \mathrm{PP}:\mathrm{Pl}(E),\ (kP(\mathrm{PP}))^\times\to LL^\times,
$$

define a datum $D:\mathrm{LevDat}(E,LL,r+m t)$ with:
- $D.r=r$,
- $D.hr$ the proof $r\le r+m t$,
- $D.t=t$,
- $D.s=m$,
- $D.Pg=Pg$,
- $D.Q=Q$,
- $D.P=P$,
- $D.cg=\chi$,
- $D.xq(\mathrm{PP})=(\xi(\mathrm{PP}))^{-1}$.

---

D114. `Formalism.L2.DIV.datV`

For $r,t,j:\mathbb N$, $Pg,Q$, $P$, $\chi$, and $\xi$ as above, define a datum

$$
D:\mathrm{LevDat}(E,LL,r+t)
$$

with:
- $D.r=r$,
- $D.hr$ the proof $r\le r+t$,
- $D.t=t$,
- $D.s=1$,
- $D.Pg=Pg$,
- $D.Q=Q$,
- $D.P=P.\mathrm{conj}$ (same subgroup, inverse character),
- $D.cg(c,\mathrm{PP})=(\chi(j,\mathrm{PP}))^{-1}$ for all $c$,
- $D.xq=\xi$.

---

D115. `Formalism.L2.DIV.levX`

For `hc`, $r,t,m:\mathbb N$, a matrix

$$
J:\mathrm{Matrix}(\mathrm{Fin}(r+m t),\mathrm{Fin}(r+m t),E),
$$

a frame

$$
\beta:\mathrm{GL}(\mathrm{Fin}(r+m t),E\otimes_F\mathrm{Af}(F)),
$$

finite sets $Pg,Q$, a level $P:\mathrm{LevelP}(Pg,r,LL)$, and families $\chi,\xi$, define

$$
\mathrm{levX}(\mathrm{hc},r,t,m,J,\beta,Pg,Q,P,\chi,\xi)
=
\mathrm{lev}(\mathrm{hc},J,\beta,\mathrm{datX}(r,t,m,Pg,Q,P,\chi,\xi)).
$$

It is a subgroup of $\mathrm{GL}(\mathrm{Fin}(r+m t),E\otimes_F\mathrm{Af}(F))$.

---

D116. `Formalism.L2.DIV.levV`

For `hc`, $r,t,j:\mathbb N$, a matrix

$$
J:\mathrm{Matrix}(\mathrm{Fin}(r+t),\mathrm{Fin}(r+t),E),
$$

a frame

$$
\beta:\mathrm{GL}(\mathrm{Fin}(r+t),E\otimes_F\mathrm{Af}(F)),
$$

finite sets $Pg,Q$, a level $P:\mathrm{LevelP}(Pg,r,LL)$, and families $\chi,\xi$, define

$$
\mathrm{levV}(\mathrm{hc},r,t,j,J,\beta,Pg,Q,P,\chi,\xi)
=
\mathrm{lev}(\mathrm{hc},J,\beta,\mathrm{datV}(r,t,j,Pg,Q,P,\chi,\xi)).
$$

It is a subgroup of $\mathrm{GL}(\mathrm{Fin}(r+t),E\otimes_F\mathrm{Af}(F))$.

---

D117. `Formalism.L2.DIV.Cl`

For `hc`, $J$, and a subgroup

$$
K\le \mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F)),
$$

define the type abbreviation

$$
\mathrm{Cl}(\mathrm{hc},J,K)
=
\mathrm{ClassSet}\bigl(\mathrm{UQ}(\mathrm{hc},J),\ 
K.\mathrm{subgroupOf}(\mathrm{UA}(\mathrm{hc},J))\bigr).
$$

This is the double-coset quotient of $\mathrm{UA}(\mathrm{hc},J)$ by the subgroup $\mathrm{UQ}(\mathrm{hc},J)$ and the subgroup $K\cap \mathrm{UA}(\mathrm{hc},J)$.

---

D118. `Formalism.L2.DIV.rep`

For a class $c:\mathrm{Cl}(\mathrm{hc},J,K)$, define

$$
\mathrm{rep}(c):\mathrm{UA}(\mathrm{hc},J)
$$

as `Quotient.out c`, a chosen representative of the double coset.

---

D119. `Formalism.L2.DIV.mk_rep`

For $c:\mathrm{Cl}(\mathrm{hc},J,K)$,

$$
\mathrm{Quotient.mk}''(\mathrm{rep}(c))=c.
$$

The proof is `Quotient.out_eq`.

---

D120. `Formalism.L2.DIV.latAt`

For a lattice $L\le \mathfrak o_E^{\,n}$ and a class $c:\mathrm{Cl}(\mathrm{hc},J,K)$, define

$$
\mathrm{latAt}(L,c)
=
\mathrm{globLat}\bigl((\mathrm{rep}(c):\mathrm{UA}(\mathrm{hc},J)),L\bigr),
$$

the lattice obtained by acting on $L$ by the representative of $c$.

---

D121. `Formalism.L2.DIV.conjIn`

For $y\in\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))$, define a monoid homomorphism

$$
\mathrm{conjIn}(\mathrm{hc},J,y):
\mathrm{UR}(\mathrm{hc},J)\to
\mathrm{GL}(\mathrm{Fin}\,n,E\otimes_F\mathrm{Af}(F))
$$

by first including $\mathrm{UR}(\mathrm{hc},J)\le\mathrm{GL}(\mathrm{Fin}\,n,E)$ into the finite adelic matrix group via `inclE`, and then conjugating by $y^{-1}$:

$$
\gamma\mapsto y^{-1}\,\mathrm{bc}(\mathrm{inclE})(\gamma)\,y.
$$

---

D122. `Formalism.L2.DIV.conjIn_apply`

For $y$ and $\gamma\in\mathrm{UR}(\mathrm{hc},J)$,

$$
\mathrm{conjIn}(\mathrm{hc},J,y,\gamma)
=
y^{-1}\,\mathrm{bc}(\mathrm{inclE})(\gamma)\,y.
$$

The proof is immediate from D121.

---

D123. `Formalism.L2.DIV.Gam`

For a class $c:\mathrm{Cl}(\mathrm{hc},J,K)$, define

$$
\mathrm{Gam}(c)
=
K.\mathrm{comap}\bigl(\mathrm{conjIn}(\mathrm{hc},J,\mathrm{rep}(c))\bigr)
\le \mathrm{UR}(\mathrm{hc},J).
$$

Thus $\gamma\in\mathrm{UR}$ lies in `Gam(c)` iff the conjugate of $\gamma$ by the representative of $c$ lies in $K$.

---

D124. `Formalism.L2.DIV.gamTo`

For $c$, define a monoid homomorphism

$$
\mathrm{gamTo}(c):\mathrm{Gam}(c)\to K
$$

by sending $\gamma$ to the element of $K$ obtained from the defining membership of `Gam(c)`, i.e.

$$
\gamma\mapsto \mathrm{conjIn}(\mathrm{hc},J,\mathrm{rep}(c),\gamma).
$$

---

D125. `Formalism.L2.DIV.gamChar`

For a commutative ring $LL$, a character

$$
\lambda:K\to LL^\times,
$$

and $c:\mathrm{Cl}(\mathrm{hc},J,K)$, define

$$
\mathrm{gamChar}(\lambda,c):\mathrm{Gam}(c)\to LL^\times
$$

as the composition $\lambda\circ\mathrm{gamTo}(c)$.

---

D126. `Formalism.L2.DIV.minkExp`

For natural numbers $N,p$, define

$$
\mathrm{minkExp}(N,p)
=
\sum_{i=0}^{N}
\left\lfloor \frac{N}{p^i(p-1)}\right\rfloor,
$$

with natural-number division. The sum is over $i\in\{0,\dots,N\}$.

---

D127. `Formalism.L2.DIV.minkNum`

For $N:\mathbb N$, define

$$
\mathrm{minkNum}(N)
=
\prod_{\substack{p<N+2\\ p\ \mathrm{prime}}}
p^{\mathrm{minkExp}(N,p)}.
$$

The product is over the primes in the finite set of natural numbers less than $N+2$.
