---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/DetCharacterMemPrincipalCongruenceFixedVectors.lean"
declarations: ["GlobalTheory.SerSys.factTypePrime", "GlobalTheory.SerSys.Loc.det_blocks", "GlobalTheory.SerSys.Loc.det_rad"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1e272193188804844238f1108243160f04e6e88575af9b1db25887bb8d09b8db", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 51, "undecided": 41, "verified": 3, "wrong": 7}
---

# Setting

All declarations in the module are noncomputable and live in the namespace `GlobalTheory.SerSys`; the declarations D22–D44 are in the nested namespace `GlobalTheory.SerSys.Loc`. Unless otherwise stated, fix a natural number $g$ together with the assumption that $g$ is prime. Write

$$
G_n=\mathrm{GL}_n(\mathbb Z/g\mathbb Z),\qquad
M_n=M_n(\mathbb Z/g\mathbb Z),\qquad
Q_n=\mathrm{GL}_n(\mathbb Q_g).
$$

Also write $H\mapsto \det H$ for the determinant, and for a representation $\rho$ write $\operatorname{fixK1}(\rho)$ for the principal-congruence fixed subspace and $\operatorname{actK}(\rho,a)$ for the action of a group-algebra element $a$ as in the reference material.

The following quantified types are required to lie in `Type`: the representation space $V$ in D2, the space $M$ and the auxiliary type $J$ in D12, the group $G$ and module $U$ in D22, and the space $M$ in D45. In D13 the type $LP$ is universe-polymorphic. The structure `Sys` lies in `Type`; the abbreviations `QRep` and `Corr` lie in `Type 1`.

# D1. `GlobalTheory.SerSys.Sys`

For a prime $g$, `Sys g` is a structure with the following fields.

- `e`: for every $n:\mathbb N$, a function from polynomials over $\mathbb Z/g\mathbb Z$ to the complex group algebra of $G_n$.
- `idem`: for every $n$ and polynomial $f$, the element $e(n,f)$ is idempotent.
- `central`: for every $n$, $f$, and $a$ in the same group algebra, $e(n,f)$ commutes with $a$.
- `orth`: for every $n$ and distinct polynomials $f,f'$, the product $e(n,f)e(n,f')$ is zero.
- `label`: for every $n,f$, if $e(n,f)\ne0$, then $f$ is monic, has degree $n$, and has nonzero constant coefficient.
- `sum`: for every $n$, there is a finite set $T$ of polynomials over $\mathbb Z/g\mathbb Z$ such that the sum of $e(n,f)$ over $f\in T$ is $1$.
- `mul`: for all natural numbers $a,b,n$ with $n=a+b$, all polynomials $f,f'$, all complex vector spaces $V$, all representations $\rho$ of $G_n$ on $V$, and all $v\in V$: suppose $v$ is fixed by every element $u\in G_n$ which is in the parabolic subgroup $\operatorname{InPar}_a$, has top-left block $1$, and has bottom-right block $1$; suppose also that
  

$$
\sum_{x\in G_a} (e(a,f))_x\,\rho(\operatorname{blk}_{a,b,n}(x,1))\,v=v
$$

  and
  

$$
\sum_{y\in G_b} (e(b,f'))_y\,\rho(\operatorname{blk}_{a,b,n}(1,y))\,v=v.
$$

  Then the algebra element $e(n,ff')$ fixes $v$.

Here $\operatorname{InPar}_a$, the top-left block $\operatorname{tl}_a$, the bottom-right block $\operatorname{br}_{a,b}$, and the block matrix $\operatorname{blk}_{a,b,n}$ are the usual parabolic, block-projection, and block-diagonal constructions.

# D2. `GlobalTheory.SerSys.Has`

For $S:\mathrm{Sys}\,g$, $n:\mathbb N$, a complex representation $\pi$ of $G_n$ (more precisely of $\mathrm{GL}_n(\mathbb Q_g)$) on a space $V$, and a polynomial $f$ over $\mathbb Z/g\mathbb Z$, the proposition `Has S π f` means that there exists $v\in\operatorname{fixK1}(\pi)$ such that

$$
\operatorname{actK}(\pi,S.e(n,f))\,v\ne0.
$$

# D3. `GlobalTheory.SerSys.CharIn`

For $S:\mathrm{Sys}\,g$, a character $\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times$, a natural number $b$, and a polynomial $h$, the proposition `CharIn S χ b h` means

$$
\sum_{y\in G_b} (S.e(b,h))_y\,
\bigl((\chi(\det y):\mathbb C^\times):\mathbb C\bigr)\ne0.
$$

# D4. `GlobalTheory.SerSys.factTypePrime`

This is a local instance. Given $D$ of type `Formalism.BasicNotions.D7` and $k:\mathrm{Fin}\,2$, it supplies the instance that $D.host.g(k)$ is prime, using the field `D.host.g_prime`.

# D5. `GlobalTheory.SerSys.IneUnr`

For $D$ of type `D7`, `IneUnr D` is the following proposition. For every place $w$ of the relevant number field, every $a$ and every $\chi$ in the local packet type at $w$, if $\chi$ has dimension $1$ and is unramified, then for every element $s$ of the inertia subgroup

$$
\operatorname{Ine}(D.nd.plOm.1(w)),
$$

the polynomial $\operatorname{inePol}(\operatorname{lpChar}(a,\chi),s)$ equals $\operatorname{inePol}(a,s)$.

# D6. `GlobalTheory.SerSys.LocType`

For $D$ of type `D7` and a family $S$ assigning to each $k:\mathrm{Fin}\,2$ a system $S_k:\mathrm{Sys}(D.host.g(k))$, the proposition `LocType D S` says the following. For every $i:D.nd.Loc$, every $P:D.naut.AV(i)$, every $k:\mathrm{Fin}\,2$, and every $v:D.nd.PlG(k)$, there exist a representation $\pi:QRep(D.host.g(k),D.R.nV)$, a character

$$
\chi:(\mathbb Z/D.host.g(k)\mathbb Z)^\times\to\mathbb C^\times,
$$

and an element $c\in\mathbb Z/D.host.g(k)\mathbb Z$ such that:

1. For every $F\in D.naut.typeV(i,P)$ and every central element $a$ of the group algebra of $G_{D.R.r}$, if
   

$$
D.ntypes.onMt(D.nd.mu(i),D.nd.j(i))(\operatorname{atPlace}(D,k,v,a))F\ne0,
$$

   then there exists $u$ with $\operatorname{IsParVec}(\pi.\rho,D.R.r,D.R.t,\chi,u)$ and $\operatorname{actTop}(\pi.\rho,D.R.r,D.R.t,a,u)\ne0$.
2. $\operatorname{CharIn}(S_k,\chi,D.R.t,(X-c)^{D.R.t})$.
3. The polynomial
   

$$
\operatorname{inePol}\bigl(D.naut.locG(D.naut.muC(i),D.naut.plGw(k,v)),D.ntypes.tg(k,v)\bigr)
$$

   equals
   

$$
X-\operatorname{teichC}\bigl(D.ntypes.teichC_k,
     \operatorname{algebraMap}(c)\bigr).
$$

4. For every polynomial $f$, if $\operatorname{Has}(S_k,\pi.\rho,f)$, then
   

$$
\operatorname{inePol}\bigl(D.naut.locV(i,P,D.naut.plGw(k,v)),D.ntypes.tg(k,v)\bigr)
$$

   equals the product over the roots of $f$ in the algebraic closure of $\mathbb Z/D.host.g(k)\mathbb Z$ of the linear factors $X-\operatorname{teichC}_k(x)$.

# D7. `GlobalTheory.SerSys.Sys.IsOf`

For $S:\mathrm{Sys}\,g$ and a label datum $L$ at $g$, the proposition `S.IsOf L` means that for all $n$ and $f$,

$$
S.e(n,f)=eSerC(L,n,f).
$$

# D8. `GlobalTheory.SerSys.Sys.IsOf.has_iff`

Let $S:\mathrm{Sys}\,g$, $L$ a label datum at $g$, and assume $S.IsOf L$. Let $\pi$ be a representation of $G_n$ on a complex vector space $V$, and let $f$ be a polynomial. Then

$$
\operatorname{Has}(S,\pi,f)\iff \operatorname{HasLab}(L,\pi,f).
$$

The proof unfolds both sides and replaces $S.e(n,f)$ by $eSerC(L,n,f)$ using the hypothesis $S.IsOf L$; the two definitions then coincide.

# D9. `GlobalTheory.SerSys.QRep`

For prime $g$ and $n:\mathbb N$, `QRep g n` is the abbreviation for the bundled complex representation type of $\mathrm{GL}_n(\mathbb Q_g)$. It lies in `Type 1`.

# D10. `GlobalTheory.SerSys.IrrSm`

For $n:\mathbb N$ and $\pi:QRep(g,n)$, the proposition `IrrSm π` is the conjunction:

$$
\operatorname{IsIrrRep}(\pi.\rho)\land \operatorname{IsSmooth}(\pi.\rho).
$$

Thus the underlying representation is irreducible and smooth.

# D11. `GlobalTheory.SerSys.TamePart`

For characters $\mu:\mathbb Q_g^\times\to\mathbb C^\times$ and $\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times$, the proposition `TamePart μ χ` means that for every unit $u$ of $\mathbb Z_g$,

$$
\mu(\operatorname{incl}(u))=\chi(\operatorname{red}(u)),
$$

where $\operatorname{incl}$ is the inclusion of the $g$-adic units into the $g$-adic units of $\mathbb Q_g$, and $\operatorname{red}$ is reduction modulo $g$.

# D12. `GlobalTheory.SerSys.ActsThrough`

Let $n,r,t:\mathbb N$, $\pi:QRep(g,n)$, $\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times$, let $M$ be a complex vector space, let $W\subseteq M$ be a complex subspace, and let

$$
\operatorname{act}:\mathbb C[G_r]\to\operatorname{End}_{\mathbb C}(M)
$$

be an algebra action. Then `ActsThrough π r t χ W act` means that there exist a type $J$ (in `Type`) and a complex-linear injection

$$
\iota:W\to\prod_{j\in J}\pi
$$

such that:

- $\iota$ is injective;
- for every $F\in W$ and every $j\in J$, the vector $\iota(F)(j)$ is a parvector: $\operatorname{IsParVec}(\pi.\rho,r,t,\chi,\iota(F)(j))$;
- for every central element $a\in\mathbb C[G_r]$ and every $F\in W$, the vector $\operatorname{act}(a)F$ lies in $W$, and for every $j\in J$,
  

$$
\iota(\operatorname{act}(a)F)(j)=\operatorname{actTop}(\pi.\rho,r,t,a,\iota(F)(j)).
$$

# D13. `GlobalTheory.SerSys.IsClassMap`

Let $LP$ be a universe-polymorphic type, let $\dim:LP\to\mathbb N$, and let $rc$ assign to every $n$ a map from $QRep(g,n)$ to $LP$. The proposition `IsClassMap dim rc` says: for every $n$ and every irreducible smooth $\pi:QRep(g,n)$,

$$
\dim(rc(n,\pi))=n,
$$

and for every irreducible smooth $\pi':QRep(g,n)$,

$$
rc(n,\pi)=rc(n,\pi')\iff \pi\cong\pi'.
$$

# D14. `GlobalTheory.SerSys.SerParam`

Let $e$ be a family assigning to each $n$ a map from polynomials over $\mathbb Z/g\mathbb Z$ to $\mathbb C[G_n]$, let $\tau$ be a ring homomorphism from the algebraic closure of $\mathbb Z/g\mathbb Z$ to $\mathbb C$, and let $\operatorname{ine}$ assign to each $n$ and $\pi:QRep(g,n)$ a complex polynomial. Then `SerParam e τ ine` means: for every irreducible smooth $\pi$, and every polynomial $f$, if there exists $v\in\operatorname{fixK1}(\pi.\rho)$ with

$$
\operatorname{actK}(\pi.\rho,e(n,f))v\ne0,
$$

then

$$
\operatorname{ine}(n,\pi)=
\prod_{x\in\operatorname{rootsBar}(f)}(X-\tau(x)).
$$

# D15. `GlobalTheory.SerSys.Corr`

For $D:D7$, `Corr D` is the abbreviation for the type

$$
\prod_{k:\mathrm{Fin}\,2}\ \prod_{v:D.nd.PlG(k)}\ \prod_{n:\mathbb N}
\bigl(QRep(D.host.g(k),n)\to D.naut.LP(D.naut.plGw(k,v))\bigr).
$$

It lies in `Type 1`.

# D16. `GlobalTheory.SerSys.SysTie`

For $D:D7$ and a family $S$ with $S_k:\mathrm{Sys}(D.host.g(k))$, the proposition `SysTie D S` means that for every $k$ and every polynomial $f$,

$$
D.ntypes.eSer(k,f)=(S_k).e(D.R.r,f).
$$

# D17. `GlobalTheory.SerSys.LabTie`

For $D:D7$ and a family $L$ with $L_k$ a label datum at $D.host.g(k)$, the proposition `LabTie D L` means that for every $k$,

$$
(L_k).teich=D.ntypes.teichC_k
$$

and for every polynomial $f$,

$$
D.ntypes.eSer(k,f)=eSerC(L_k,D.R.r,f).
$$

# D18. `GlobalTheory.SerSys.LocComp`

For $D:D7$ and $rc:Corr D$, the proposition `LocComp D rc` is the conjunction of the following two statements.

1. For every $k:\mathrm{Fin}\,2$ and $v:D.nd.PlG(k)$, the map $rc(k,v)$ is an `IsClassMap` with dimension function $D.naut.lpDim$.
2. For every $i:D.nd.Loc$, $k:\mathrm{Fin}\,2$, and $v:D.nd.PlG(k)$, there exist characters
   

$$
\mu:\mathbb Q_{D.host.g(k)}^\times\to\mathbb C^\times,\qquad
   \chi:(\mathbb Z/D.host.g(k)\mathbb Z)^\times\to\mathbb C^\times
$$

   such that:
   - `TamePart μ χ`;
   - the local packet $D.naut.locG(D.naut.muC(i),D.naut.plGw(k,v))$ equals
     

$$
rc(k,v,1,\operatorname{Rep.of}(\operatorname{detRep}(1,\mu)));
$$

   - for every $P:D.naut.AV(i)$, there exists an irreducible smooth representation
     $\pi:QRep(D.host.g(k),D.R.nV)$ such that
     

$$
D.naut.locV(i,P,D.naut.plGw(k,v))=rc(k,v,D.R.nV,\pi),
$$

     and the action of the center of $\mathbb C[G_{D.R.r}]$ on $D.naut.typeV(i,P)$ acts through
     

$$
a\mapsto D.ntypes.onMt(D.nd.mu(i),D.nd.j(i))(\operatorname{atPlace}(D,k,v,a)).
$$

# D19. `GlobalTheory.SerSys.LabParam`

For $D:D7$, a family $L$ of label data, and $rc:Corr D$, the proposition `LabParam D L rc` means that for every $k:\mathrm{Fin}\,2$ and $v:D.nd.PlG(k)$,

$$
\operatorname{SerParam}\bigl(eSerC(L_k),(L_k).teich,
\ \operatorname{ine}(n,\pi):=\operatorname{inePol}(rc(k,v,n,\pi),D.ntypes.tg(k,v))\bigr).
$$

# D20. `GlobalTheory.SerSys.eSerTie_iff`

For every $D:D7$,

$$
\operatorname{ESerTie}(D)\iff \exists L,\ \operatorname{LabTie}(D,L).
$$

The proof is by choosing, for each $k$, the label datum supplied by `ESerTie`, and conversely by using the components of a family $L$ satisfying `LabTie`.

# D21. `GlobalTheory.SerSys.LabTie.sysTie`

Let $D:D7$, $L$ a family of label data, and $S$ a family of systems. Assume `LabTie D L` and that for every $k$, $(S_k).IsOf(L_k)$. Then `SysTie D S`. Indeed, `LabTie` identifies $D.ntypes.eSer(k,f)$ with $eSerC(L_k,D.R.r,f)$, while `IsOf` identifies $(S_k).e(D.R.r,f)$ with the same value; transposing one equality gives the required equality.

# D22. `GlobalTheory.SerSys.Loc.alg_sum`

Let $G$ be a finite group, $U$ a complex vector space, $\rho$ a complex representation of $G$ on $U$, $a\in\mathbb C[G]$, and $w\in U$. Then

$$
\rho.asAlgebraHom(a)(w)=\sum_{x\in G}a_x\,\rho(x)(w).
$$

The proof is by linearity in $a$: zero and addition are immediate, and for a single group element $x$ with coefficient $c$, the sum over $G$ selects the term at $x$, giving $c\rho(x)(w)$.

# D23. `GlobalTheory.SerSys.Loc.det_blocks`

For natural numbers $a,b$, $x\in G_a$, and $y\in G_b$,

$$
\det(\operatorname{blk}_{a,b,a+b}(x,y))=\det(x)\det(y).
$$

The proof forms the block matrix $M$ with top-left block $x$ and bottom-right block $y$, observes that $M$ lies in the parabolic and has top-left block $x$ and bottom-right block $y$, then applies the parabolic determinant splitting formula `LabelDet.det_inPar`.

# D24. `GlobalTheory.SerSys.Loc.det_rad`

Let $a,b:\mathbb N$ and $u\in G_{a+b}$. If $u$ lies in the parabolic $\operatorname{InPar}_a$, its top-left block is $1$, and its bottom-right block is $1$, then

$$
\det(u)=1.
$$

The proof applies the parabolic determinant splitting formula, rewrites both blocks as $1$, and uses `LabelDet.toG_one`.

# D25. `GlobalTheory.SerSys.Loc.ev`

For a character $\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times$, a natural number $n$, and $a\in\mathbb C[G_n]$, define

$$
\operatorname{ev}_\chi(a)=\sum_{y\in G_n}a_y\,
\bigl((\chi(\det y):\mathbb C^\times):\mathbb C\bigr).
$$

# D26. `GlobalTheory.SerSys.Loc.alg_ev`

For every character $\chi$, every $a\in\mathbb C[G_n]$, and every $v\in\mathbb C$,

$$
(\operatorname{chRep}(\chi\circ\det)).asAlgebraHom(a)(v)
=\operatorname{ev}_\chi(a)\,v.
$$

The proof uses `alg_sum` to expand the algebra action as a sum of scalar actions. Since each group element acts through the one-dimensional determinant character, the sum becomes the defining sum for $\operatorname{ev}_\chi$.

# D27. `GlobalTheory.SerSys.Loc.charIn_iff`

For $S:\mathrm{Sys}\,g$, character $\chi$, natural number $b$, and polynomial $h$,

$$
\operatorname{CharIn}(S,\chi,b,h)\iff \operatorname{ev}_\chi(S.e(b,h))=1.
$$

The proof applies `alg_ev` to the idempotent $S.e(b,h)$. The idempotence forces $\operatorname{ev}_\chi(S.e(b,h))$ to be an idempotent complex number. The definition of `CharIn` says this number is nonzero; a nonzero complex idempotent is $1$.

# D28. `GlobalTheory.SerSys.Loc.exists_charIn`

For every $S:\mathrm{Sys}\,g$, character $\chi$, and natural number $b$, there exists a polynomial $h$ such that

$$
\operatorname{CharIn}(S,\chi,b,h),
$$

$h$ is monic, $h$ has degree $b$, and $h$ has nonzero constant coefficient. The proof uses the partition-of-unity field `sum` to write a sum of $e(b,f)$ equal to $1$. Evaluating with the determinant representation gives a nonzero term, hence some $h$ has nonzero character value. The `label` field of the system then supplies monicity, degree, and nonzero constant coefficient.

# D29. `GlobalTheory.SerSys.Loc.charIn_mul`

For $S:\mathrm{Sys}\,g$, character $\chi$, natural numbers $a,b$, and polynomials $f,f'$, if

$$
\operatorname{CharIn}(S,\chi,a,f)
\quad\text{and}\quad
\operatorname{CharIn}(S,\chi,b,f'),
$$

then

$$
\operatorname{CharIn}(S,\chi,a+b,ff').
$$

The proof rewrites the hypotheses using `charIn_iff` as equalities of the form $\operatorname{ev}_\chi(e(\cdot,\cdot))=1$. It applies the `mul` compatibility field of `S` to the determinant representation, using `det_rad` to verify the fixed-vector hypothesis and `det_blocks` to compute the two summation hypotheses. The conclusion gives $\operatorname{ev}_\chi(e(a+b,ff'))=1$, which is exactly the desired `CharIn`.

# D30. `GlobalTheory.SerSys.Loc.charIn_pow`

For $S:\mathrm{Sys}\,g$, character $\chi$, and polynomial $h$, if $\operatorname{CharIn}(S,\chi,1,h)$, then for every natural number $b$,

$$
\operatorname{CharIn}(S,\chi,b,h^b).
$$

The proof is by induction on $b$. The base case $b=0$ uses `exists_charIn` at degree $0$ to identify a monic degree-zero polynomial with $1$. The successor step combines the induction hypothesis with the degree-one case using `charIn_mul`.

# D31. `GlobalTheory.SerSys.Loc.tamePart_tame`

For every character $\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times$,

$$
\operatorname{TamePart}(\operatorname{tame}(\chi),\chi).
$$

The proof unfolds the definition of `tame` and uses `unitPart_unit`, which says that on an embedded $g$-adic unit, the unit part is the original unit.

# D32. `GlobalTheory.SerSys.Loc.det_inc`

Assume `TamePart μ χ`. For every $n$ and every $k\in\mathrm{GL}_n(\mathbb Z_g)$,

$$
\mu(\det(\operatorname{inc}(k)))=\chi(\det(\operatorname{red}(k))).
$$

The proof uses that determinant commutes with the ring homomorphisms defining `inc` and `red`, then applies the defining equality of `TamePart`.

# D33. `GlobalTheory.SerSys.Loc.detCharacter_mem_principalCongruenceFixedVectors`

Assume `TamePart μ χ`. For every $n$ and every $v\in\mathbb C$,

$$
v\in\operatorname{fixK1}(\operatorname{detRep}(n,\mu)).
$$

The proof uses the characterization of the fixed subspace: for every $k\in\mathrm{GL}_n(\mathbb Z_g)$ with $\operatorname{red}(k)=1$, the action of $\operatorname{inc}(k)$ is scalar multiplication by $\mu(\det(\operatorname{inc}(k)))$. By `det_inc` this scalar is $\chi(\det(1))=1$.

# D34. `GlobalTheory.SerSys.Loc.det_lift`

Assume `TamePart μ χ`. For every $n$, every $x\in G_n$, and every $v\in\mathbb C$,

$$
\operatorname{detRep}(n,\mu)(\operatorname{lift}(x))(v)
=\chi(\det x)\,v.
$$

The proof chooses a lift $k\in\mathrm{GL}_n(\mathbb Z_g)$ of $x$ using surjectivity of reduction. The lift is compatible on the principal-congruence fixed vectors by D33, so the action of `lift(x)` equals the action of `inc(k)`. The determinant representation then acts by $\mu(\det(\operatorname{inc}(k)))$, which equals $\chi(\det(\operatorname{red}(k)))=\chi(\det x)$ by D32.

# D35. `GlobalTheory.SerSys.Loc.actK_det`

Assume `TamePart μ χ`. For every $n$, every $a\in\mathbb C[G_n]$, and every $v\in\mathbb C$,

$$
\operatorname{actK}(\operatorname{detRep}(n,\mu),a)(v)
=\operatorname{ev}_\chi(a)\,v.
$$

The proof expands `actK` as a finite sum over $G_n$ and replaces each action of `lift(x)` by the scalar $\chi(\det x)$ using D34. The resulting sum is the defining sum for $\operatorname{ev}_\chi$.

# D36. `GlobalTheory.SerSys.Loc.has_det`

Assume `TamePart μ χ`. For every system $S:\mathrm{Sys}\,g$ and polynomial $f$,

$$
\operatorname{Has}(S,\operatorname{detRep}(n,\mu),f)
\iff
\operatorname{CharIn}(S,\chi,n,f).
$$

For the forward direction, choose a fixed vector on which $e(n,f)$ acts nontrivially; by D35 this value is $\operatorname{ev}_\chi(e(n,f))$ times the vector, so the character value is nonzero. For the reverse direction, take the fixed vector $1$ (which is fixed by D33); D35 then gives the required nonzero action.

# D37. `GlobalTheory.SerSys.Loc.irrSm_det`

Assume `TamePart μ χ`. Then

$$
\operatorname{IrrSm}(\operatorname{Rep.of}(\operatorname{detRep}(n,\mu))).
$$

Irreducibility follows from the irreducibility of the determinant character representation. Smoothness is proved by checking the stabilizer of an arbitrary vector. The determinant map is continuous, and the set of elements whose determinant is congruent to $1$ modulo $g$ is open. On that open subgroup the representation acts trivially by `TamePart`, so the stabilizer is open.

# D38. `GlobalTheory.SerSys.Loc.isParVec_det`

Assume `TamePart μ χ`. For every $r,t:\mathbb N$ and $v\in\mathbb C$,

$$
\operatorname{IsParVec}(\operatorname{detRep}(r+t,\mu),r,t,\chi,v).
$$

The fixed-vector condition is D33. If $u$ lies in the parabolic and has top-left and bottom-right blocks $1$, then D24 gives $\det u=1$, so D34 makes the action trivial. If $u$ is a block matrix with bottom-right block $y$, D34 and D23 give scalar multiplication by $\chi(\det y)$. These are the two parvector conditions.

# D39. `GlobalTheory.SerSys.Loc.actsThrough_det`

Assume `TamePart μ χ`. For every $r,t:\mathbb N$,

$$
\operatorname{ActsThrough}\bigl(
\operatorname{Rep.of}(\operatorname{detRep}(r+t,\mu)),r,t,\chi,
\mathbb C,
\operatorname{ev}_\chi(\cdot)\cdot\operatorname{id}\bigr).
$$

The proof takes the auxiliary type $J$ to be the one-point type and uses the identity injection from $\mathbb C$ to the product over one point. The parvector condition is D38. For a central element $a$, the intertwining identity reduces to the computation of `actTop` on the determinant representation using D34 and D23, which gives multiplication by $\operatorname{ev}_\chi(a)$.

# D40. `GlobalTheory.SerSys.Loc.act_eq_of_actsThrough_det`

Assume `TamePart μ χ`. Let $r,t:\mathbb N$, let $\chi'$ be a character, let $M$ be a complex vector space, let $W\subseteq M$, and let $\operatorname{act}$ be an algebra action. Suppose

$$
\operatorname{ActsThrough}
(\operatorname{Rep.of}(\operatorname{detRep}(r+t,\mu)),r,t,\chi',W,\operatorname{act}).
$$

Then for every central $a\in\mathbb C[G_r]$ and every $F\in W$,

$$
\operatorname{act}(a)F=\operatorname{ev}_\chi(a)F.
$$

The proof unwraps the `ActsThrough` data and uses the injection to reduce the equality to its coordinates. On each coordinate, the intertwining property identifies the action with `actTop` for the determinant representation; D34 and D23 compute this action as multiplication by $\operatorname{ev}_\chi(a)$.

# D41. `GlobalTheory.SerSys.Loc.prod_linear`

For every ring homomorphism $\tau$ from the algebraic closure of $\mathbb Z/g\mathbb Z$ to $\mathbb C$, and every $c\in\mathbb Z/g\mathbb Z$,

$$
\prod_{x\in\operatorname{rootsBar}(X-c)}(X-\tau(x))
=X-\tau(c).
$$

The proof uses that `rootsBar` of the linear polynomial $X-c$ is the singleton multiset containing the image of $c$ in the algebraic closure.

# D42. `GlobalTheory.SerSys.Loc.exists_serParam`

Let $e$ be a family assigning to each $n$ a map from polynomials to $\mathbb C[G_n]$, and let $\tau$ be a ring homomorphism from the algebraic closure to $\mathbb C$. Suppose that for every $n$, every irreducible smooth $\pi:QRep(g,n)$, and all polynomials $f,f'$, if each of $e(n,f)$ and $e(n,f')$ acts nontrivially on some principal-congruence fixed vector of $\pi$, then $f=f'$. Then there exists $\operatorname{ine}$ such that `SerParam e τ ine`. The proof chooses, for each $\pi$, a polynomial satisfying the nontrivial-action condition using classical choice, and defines $\operatorname{ine}$ as the product over its roots. The uniqueness hypothesis shows that the definition is independent of the chosen polynomial.

# D43. `GlobalTheory.SerSys.Loc.isClassMap_mk`

Let $LP$ be the sigma type of natural numbers $n$ together with isomorphism classes of $QRep(g,n)$. Let $\dim$ be the first projection. Let

$$
rc(n,\pi)=(n,[\pi])
$$

where $[\pi]$ is the isomorphism class of $\pi$. Then `IsClassMap dim rc`. The proof checks that the dimension of the class is $n$, and that equality of these sigma terms is equivalent to equality of the first components and of the quotient classes; the latter is equivalent to nonempty isomorphism between the representations.

# D44. `GlobalTheory.SerSys.Loc.coarse`

For prime $g$, `coarse g` is the system `Sys g` defined by

$$
e(n,f)=
\begin{cases}
1,& f=(X-1)^n,\\
0,& \text{otherwise}.
\end{cases}
$$

The fields of `Sys` are verified as follows. Idempotence, centrality, and orthogonality reduce to the fact that each $e(n,f)$ is either $0$ or $1$. The label condition holds because the only nonzero polynomial is $(X-1)^n$, which is monic, has degree $n$, and has constant coefficient $1$. The partition of unity is the singleton set containing $(X-1)^n$. The multiplication compatibility field is checked by splitting on whether $f=(X-1)^a$ and $f'=(X-1)^b$; if both hold, the product is $(X-1)^{a+b}$ and the conclusion is trivial, while if one fails, the corresponding summation hypothesis forces the vector to be zero.

# D45. `GlobalTheory.SerSys.ActsThrough.exists_parVec`

Let $n,r,t:\mathbb N$, $\pi:QRep(g,n)$, $\chi$ a character, $M$ a complex vector space, $W\subseteq M$, and $\operatorname{act}$ an algebra action. Assume

$$
\operatorname{ActsThrough}(\pi,r,t,\chi,W,\operatorname{act}).
$$

Let $F\in W$, let $a$ be central in $\mathbb C[G_r]$, and assume $\operatorname{act}(a)F\ne0$. Then there exists $u$ such that

$$
\operatorname{IsParVec}(\pi.\rho,r,t,\chi,u)
\quad\text{and}\quad
\operatorname{actTop}(\pi.\rho,r,t,a,u)\ne0.
$$

The proof uses the injective map from the `ActsThrough` data. Since the image of the nonzero vector $\operatorname{act}(a)F$ is nonzero, some coordinate is nonzero. Taking that coordinate of $F$ gives the desired parvector $u$, and the intertwining identity identifies $\operatorname{actTop}(a,u)$ with that nonzero coordinate.

# D46. `GlobalTheory.SerSys.Sys.IsOf.charIn_one`

Let $S:\mathrm{Sys}\,g$, let $L$ be a label datum, and assume $S.IsOf L$. Let $\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times$, $c\in\mathbb Z/g\mathbb Z$, and assume

$$
\operatorname{IsCharLab}(L,\chi,c).
$$

Then for every character $\chi'$,

$$
\operatorname{CharIn}(S,\chi',1,X-c)
\iff
\chi'=\chi.
$$

The proof uses D31 to get `TamePart (tame χ') χ'`, and D36 to rewrite `CharIn` as a `Has` statement for the determinant representation. Since $S.IsOf L$, D8 rewrites this as a `HasLab` statement. The theorem `Model.hasLab_tame` then identifies it with $\chi'=\chi$.

# D47. `GlobalTheory.SerSys.Sys.IsOf.charIn`

Let $S:\mathrm{Sys}\,g$, $L$ a label datum, and assume $S.IsOf L$. Let $\chi$, $c$, and assume `IsCharLab(L,χ,c)`. Then for every natural number $b$,

$$
\operatorname{CharIn}(S,\chi,b,(X-c)^b).
$$

The proof takes the degree-one case from D46 and applies the power preservation theorem D30.

# D48. `GlobalTheory.SerSys.Loc.not_isOf_coarse`

Assume $g\ne2$, and let $L$ be any label datum at $g$. Then the coarse system `coarse g` does not satisfy `IsOf L`. The proof assumes the contrary. It chooses a unit $u$ mapping to the generator of $L$ at level $1$, with order $g-1$, using `Model.exists_gen`. It defines a character from $L.teich$ and applies D46 to obtain a `CharIn` statement for the coarse system at $X-u$. But in the coarse system the only polynomial at degree $1$ with nonzero algebra element is $X-1$, so $X-u=X-1$, hence $u=1$. This contradicts that $u$ has order $g-1$ and $g\ne2$.

# D49. `GlobalTheory.SerSys.LabParam.char`

Let $D:D7$, $L$ a family of label data, $rc:Corr D$, and assume `LabParam D L rc`. Let $k:\mathrm{Fin}\,2$, $v:D.nd.PlG(k)$, $\chi:(\mathbb Z/D.host.g(k)\mathbb Z)^\times\to\mathbb C^\times$, and $u$ a unit. Assume

$$
\operatorname{algebraMap}(u)=(L_k).gen(1).
$$

Then

$$
\operatorname{inePol}\bigl(
rc(k,v,1,\operatorname{Rep.of}(\operatorname{detRep}(1,\operatorname{tame}\chi))),
D.ntypes.tg(k,v)\bigr)
=
X-\chi(u).
$$

The proof chooses $c$ with `IsCharLab(L_k,χ,c)`. The hypothesis on $u$ identifies $\chi(u)$ with $(L_k).teich(c)$. D41 identifies the product over the roots of $X-c$ with $X-\chi(u)$. The `SerParam` part of `LabParam` applies to the determinant representation with tame character $\chi$, which is irreducible smooth by D37 and D31 and has the required label by `hasLab_tame`.

# D50. `GlobalTheory.SerSys.locType_of_serParam`

Let $D:D7$, $S$ a family of systems, $rc:Corr D$. Assume `LocComp D rc`, and assume that for every $k,v$,

$$
\operatorname{SerParam}\bigl((S_k).e,D.ntypes.teichC_k,
\operatorname{ine}(n,\pi):=\operatorname{inePol}(rc(k,v,n,\pi),D.ntypes.tg(k,v))\bigr).
$$

Then `LocType D S`.

The proof fixes $i,P,k,v$. From `LocComp` it obtains $\mu,\chi$, the equality of the local packet at $n=1$ with the determinant representation, and for the given $P$ a representation $\pi:QRep(D.host.g(k),D.R.nV)$ satisfying the required equalities and `ActsThrough`. It uses `exists_charIn` to find a monic degree-one polynomial $f$ with `CharIn` for $\chi$, so $f=X-c$ for some $c$. The four conditions in `LocType` are then checked: the parvector condition follows from D45; the `CharIn` condition for $(X-c)^{D.R.t}$ follows from D30; the local packet at `locG(muC(i))` is computed using the `SerParam` hypothesis and D41; and the `inePol` statement for arbitrary `f'` with `Has` is exactly the `SerParam` hypothesis at $n=D.R.nV$.

# D51. `GlobalTheory.SerSys.locType_of_ties`

Let $D:D7$, $L$ a family of label data, $S$ a family of systems, and $rc:Corr D$. Assume `LabTie D L`, that for every $k$, $(S_k).IsOf(L_k)$, that `LocComp D rc`, and that `LabParam D L rc`. Then `LocType D S`.

The proof applies D50 with the same $rc$. The required `SerParam` hypothesis for $(S_k).e$ is obtained by rewriting $(S_k).e$ as $eSerC(L_k,D.R.r,\cdot)$ using the `IsOf` hypotheses, and by identifying $D.ntypes.teichC_k$ with $(L_k).teich$ using `LabTie`; the resulting statement is exactly the `SerParam` statement supplied by `LabParam`.
