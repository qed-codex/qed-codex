---
module: "src/Formalism/SharpRestriction/GrowthBounds/DefsInst.lean"
declarations: ["Formalism.MainNotions.G.GAtP.SandwichE", "Formalism.MainNotions.G.epSet", "Formalism.MainNotions.G.EpDef", "Formalism.MainNotions.G.EpDef.lt", "Formalism.MainNotions.G.EpLeast"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "493dc031caf72546d225fe944026b89c21759746490da2800c4781fa21749474", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 9, "verified": 5, "wrong": 0}
---

# Setting

The module is in a `noncomputable` section and inside the namespace `Formalism.MainNotions.G`. It opens the namespaces `NumberField`, `Formalism.FrobeniusOrbits`, and `Formalism.BasicNotions`. There are no file-level ambient variables: all variables and assumptions are bound separately in each declaration.

The declarations use the reference structures `Formalism.BasicNotions.D7`, `Formalism.BasicNotions.SizeData₂`, `Formalism.MainNotions.G.Inst`, `Formalism.MainNotions.G.Consts`, and `Formalism.MainNotions.G.GAtP`. In the reference material, `D7` and `GAtP p` live in `Type 1`; `SizeData₂ D`, `Inst D L`, and `Consts` live in `Type`. In D7 below, the quantified types $W,Q_q,O,K_f$ are explicitly in `Type` (universe $0$), not in an arbitrary universe.

Throughout, `sInf` means the relevant infimum: over $\mathbb N$ for `epSet`, and over $\mathbb R$ for `kapISet`. The notation $\lceil x\rceil_{\mathbb N}$ denotes the natural ceiling operation (`⌈x⌉₊`).

---

## D1. `Formalism.MainNotions.G.GAtP.SandwichE`

For an implicit natural number $p$ and explicit data $G:\text{GAtP}(p)$ and $e:\mathbb N$, this defines a proposition.

It says that the image of the submodule `G.Mna` under the linear endomorphism “multiplication by $(p:G.O)^e$” is contained in `G.M`, and also `G.M` is contained in `G.Mna`. Here both `G.M` and `G.Mna` are submodules over `G.O` of the function module `G.Fn`; the scalar $(p:G.O)^e$ is the $e$-th power of the natural number $p$ regarded in the commutative ring `G.O`.

---

## D2. `Formalism.MainNotions.G.epSet`

For explicit $D:\text{D7}$ and $p:\mathbb N$, this defines a set of natural numbers:

$$
\operatorname{epSet}(D,p)\subseteq \mathbb N.
$$

A natural number $e$ belongs to this set exactly when the following holds. For every word $u:D.\text{what}_2.\text{Word}$, every place $w:D.\text{what}_2.\text{places}.\text{Pl}$, and every proof

$$
hg:\operatorname{GIdx}(D.\text{host},(D.\text{mem }u).A.T,D.\text{what}_2.\text{places}.\text{resChar}(w)),
$$

if the residue characteristic $D.\text{what}_2.\text{places}.\text{resChar}(w)$ is equal to $p$, then

$$
(D.\text{gat }u\,w\,hg).\text{SandwichE}(e)
$$

holds. Equivalently, $e$ is tested against all `GAtP` objects arising from words and places whose residue characteristic is $p$.

---

## D3. `Formalism.MainNotions.G.EpDef`

For implicit $D:\text{D7}$, implicit size data $L:\text{SizeData}_2(D)$, explicit $X:\text{Inst}(D,L)$, and explicit $C_e:\mathbb R$, this defines a proposition.

It states that for every natural number $p$,

$$
X.\text{ep}(p)
=
\left\lceil
C_e \cdot (D.R.f:\mathbb R)\cdot (D.R.k:\mathbb R)^2
\cdot \operatorname{Real.logb}(p,L.sc.a)
\right\rceil_{\mathbb N}.
$$

Here $X.\text{ep}:\mathbb N\to\mathbb N$, and the right-hand side is the natural ceiling of the displayed real expression.

---

## D4. `Formalism.MainNotions.G.EpDef.lt`

Let $D:\text{D7}$, $L:\text{SizeData}_2(D)$, $X:\text{Inst}(D,L)$, and $C_e:\mathbb R$ be implicit. Let $h:\text{EpDef}(X,C_e)$, let $p:\mathbb N$, and assume

$$
0\le
C_e\cdot(D.R.f:\mathbb R)\cdot(D.R.k:\mathbb R)^2
\cdot\operatorname{Real.logb}(p,L.sc.a).
$$

Then

$$
(X.\text{ep}(p):\mathbb R)
<
C_e\cdot(D.R.f:\mathbb R)\cdot(D.R.k:\mathbb R)^2
\cdot\operatorname{Real.logb}(p,L.sc.a)+1.
$$

The proof rewrites $X.\text{ep}(p)$ using the defining equality of `EpDef`, then applies the standard estimate for the natural ceiling under the given nonnegativity hypothesis (`Nat.ceil_lt_add_one`).

---

## D5. `Formalism.MainNotions.G.EpDef.le`

With the same implicit $D,L,X,C_e$, let $h:\text{EpDef}(X,C_e)$, let $p:\mathbb N$, and assume

$$
0\le C_e
$$

and

$$
1\le
(D.R.f:\mathbb R)\cdot(D.R.k:\mathbb R)^2
\cdot\operatorname{Real.logb}(p,L.sc.a).
$$

Then

$$
(X.\text{ep}(p):\mathbb R)
\le
(C_e+1)\cdot(D.R.f:\mathbb R)\cdot(D.R.k:\mathbb R)^2
\cdot\operatorname{Real.logb}(p,L.sc.a).
$$

The proof first derives nonnegativity of

$$
C_e\cdot(D.R.f:\mathbb R)\cdot(D.R.k:\mathbb R)^2
\cdot\operatorname{Real.logb}(p,L.sc.a)
$$

from $0\le C_e$ and the second hypothesis. Then it applies D4 (`EpDef.lt`) and finishes by elementary real arithmetic using the inequality from the hypothesis.

---

## D6. `Formalism.MainNotions.G.EpLeast`

For implicit $D:\text{D7}$, implicit $L:\text{SizeData}_2(D)$, and explicit $X:\text{Inst}(D,L)$, this defines a proposition.

It states that for every natural number $p$,

$$
X.\text{ep}(p)=\operatorname{sInf}(\operatorname{epSet}(D,p)),
$$

where the equality is in $\mathbb N$ and the infimum is the natural infimum of the set `epSet D p`.

---

## D7. `Formalism.MainNotions.G.kapISet`

For implicit $D:\text{D7}$ and explicit parameters

$$
L:\text{SizeData}_2(D),\quad K:\text{Consts},\quad p,n':\mathbb N,\quad
TT:\text{Finset}(\text{Fin }n'),\quad a,b:\text{Fin }n'\to\mathbb Z,
$$

this defines a set of real numbers:

$$
\operatorname{kapISet}(L,K,p,n',TT,a,b)\subseteq \mathbb R.
$$

A real number $\kappa$ belongs to this set exactly when:

1. $0\le \kappa$;

2. for all types $W,Q_q,O,K_f$ in `Type`, with the assumptions
   

$$
[\text{CommRing }W],\ [\text{IsDomain }W],\ [\text{IsDiscreteValuationRing }W],
$$

   

$$
[\text{Field }Q_q],\ [\text{Algebra }W\,Q_q],
$$

   

$$
[\text{CommRing }O],\ [\text{IsDomain }O],\ [\text{IsDiscreteValuationRing }O],
$$

   

$$
[\text{Field }K_f],\ [\text{Algebra }O\,K_f],
$$

   and for all maps
   

$$
\iota:Q_q\to^+K_f,\qquad
   \sigma:Q_q\simeq^+Q_q,\qquad
   j:W\to^+O,\qquad
   w:O,
$$

   if
   

$$
\operatorname{UnramifiedQuadraticSetting}(p,n',W,Q_q,O,K_f,\iota,\sigma,j,w)
$$

   holds, then for every
   

$$
\lambda_0:\text{Fin }n'\to\text{Fin}(D.R.k-1+1)\to\mathbb Z,
$$

   if
   

$$
\operatorname{IsBaseWeight}(TT,a,b,\lfloor cG(L)\rfloor_{\mathbb N},\lambda_0)
$$

   and
   

$$
\operatorname{IsDominant}(\lambda_0)
$$

   both hold, then
   

$$
\operatorname{LPprime}
   \bigl(W:=W;\ p,n',\iota,\sigma,w;\ r=1;\ \lambda_0;\ 
   t=\lceil \operatorname{tIf}(K,L,p,n',TT,a,b)\rceil_{\mathbb N};\ 
   D=DIf(K,L,p,n');\ \kappa;\ 
   cStar=8\cdot(DIf(K,L,p,n')+1)\bigr)
$$

   holds.

In the `IsBaseWeight` condition, the parameter $m$ is implicitly $D.R.k-1$, because $\lambda_0$ has target `Fin (D.R.k - 1 + 1)`. In `LPprime`, the parameters $p,n',\iota,\sigma,w$ are as above, the rank parameter is $r=1$, the height parameter is $m=D.R.k-1$, and the integer $t$ and dimension bound $D$ are respectively the natural ceiling of `tIf` and `DIf`.

---

## D8. `Formalism.MainNotions.G.one_mem_kapISet`

For implicit $D:\text{D7}$ and explicit

$$
L:\text{SizeData}_2(D),\quad K:\text{Consts},\quad p,n':\mathbb N,\quad
TT:\text{Finset}(\text{Fin }n'),\quad a,b:\text{Fin }n'\to\mathbb Z,
$$

the theorem states

$$
(1:\mathbb R)\in \operatorname{kapISet}(L,K,p,n',TT,a,b).
$$

The proof checks the two defining conditions. The first is $0\le 1$. For the second, one takes $\kappa=1$. The first inequality inside `LPprime` becomes

$$
4(DIf(K,L,p,n')+1)\le 8(DIf(K,L,p,n')+1),
$$

which is immediate arithmetic. For the `LPprimeAt` part, one chooses the empty edge family $M=0$, empty families of edges and vectors, and dimension parameter $n=0$. The dimension lower bound is $(1-1)\dim V=0\le 0$, and the `GoodRankK` condition is vacuous because its index set is `Fin 0`. Thus every required universal statement is satisfied.

---

## D9. `Formalism.MainNotions.G.KapIDef`

For implicit $D:\text{D7}$, implicit $L:\text{SizeData}_2(D)$, explicit $X:\text{Inst}(D,L)$, and explicit $K:\text{Consts}$, this defines a proposition.

It states that for every $p,n':\mathbb N$, every finite set $TT:\text{Finset}(\text{Fin }n')$, and every pair $a,b:\text{Fin }n'\to\mathbb Z$,

$$
X.\text{kapI}(p,n',TT,a,b)
=
\operatorname{sInf}(\operatorname{kapISet}(L,K,p,n',TT,a,b)).
$$

Here $X.\text{kapI}$ is the real-valued field of the instance `X`, and the infimum is taken in $\mathbb R$.

---

## D10. `Formalism.MainNotions.G.KapIDef.le`

Let $D,L,X,K$ be implicit, let $h:\text{KapIDef}(X,K)$, let $p,n':\mathbb N$, $TT:\text{Finset}(\text{Fin }n')$, $a,b:\text{Fin }n'\to\mathbb Z$, and $\kappa:\mathbb R$ be implicit, and assume

$$
\kappa\in \operatorname{kapISet}(L,K,p,n',TT,a,b).
$$

Then

$$
X.\text{kapI}(p,n',TT,a,b)\le \kappa.
$$

The proof rewrites $X.\text{kapI}(p,n',TT,a,b)$ as the infimum of the set using `KapIDef`. Since every member of `kapISet` is nonnegative by definition, $0$ is a lower bound for the set, and the standard infimum-lower-bound theorem (`csInf_le`) gives the stated inequality.

---

## D11. `Formalism.MainNotions.G.KapIDef.mem_Icc`

Let $D,L,X,K$ be implicit, let $h:\text{KapIDef}(X,K)$, and let $p,n':\mathbb N$, $TT:\text{Finset}(\text{Fin }n')$, $a,b:\text{Fin }n'\to\mathbb Z$ be explicit. Then

$$
0\le X.\text{kapI}(p,n',TT,a,b)
\quad\text{and}\quad
X.\text{kapI}(p,n',TT,a,b)\le 1.
$$

The proof rewrites the value as an infimum. For the lower bound, it uses that the set is nonempty because $1$ belongs to it by D8 (`one_mem_kapISet`), and that $0$ is a lower bound for every element by the definition of `kapISet`; this gives $0\le \operatorname{sInf}$ via the standard `le_csInf` principle. For the upper bound, it applies D10 (`KapIDef.le`) to the membership $1\in\text{kapISet}$ supplied by D8.

---

## D12. `Formalism.MainNotions.G.sInf_mem_kapISet`

For implicit $D:\text{D7}$ and explicit

$$
L:\text{SizeData}_2(D),\quad K:\text{Consts},\quad p,n':\mathbb N,\quad
TT:\text{Finset}(\text{Fin }n'),\quad a,b:\text{Fin }n'\to\mathbb Z,
$$

the theorem states

$$
\operatorname{sInf}(\operatorname{kapISet}(L,K,p,n',TT,a,b))
\in
\operatorname{kapISet}(L,K,p,n',TT,a,b).
$$

Thus the infimum of this set is actually attained as a member of the set.

The proof sets $S=\operatorname{kapISet}(L,K,p,n',TT,a,b)$. It notes that $S$ is nonempty because $1\in S$ by D8, and that $0$ is a lower bound for $S$ by the first defining condition of `kapISet`. Hence the first condition $0\le \operatorname{sInf} S$ follows.

For the universal second condition, one takes arbitrary $W,Q_q,O,K_f$, their ring/field/algebra structures, maps $\iota,\sigma,j,w$, a proof of `UnramifiedQuadraticSetting`, and arbitrary $\lambda_0$ satisfying `IsBaseWeight` and `IsDominant`. One must show `LPprime` at $\kappa=\operatorname{sInf} S$. The first inequality $4(DIf+1)\le 8(DIf+1)$ inside `LPprime` is again immediate arithmetic.

For the lattice condition, let $d=(\dim V_{K_f}(\lambda_0):\mathbb R)\ge 0$ and put

$$
c=(1-\operatorname{sInf} S)\,d.
$$

If $c\le 0$, one uses the already known member $1\in S$ and the defining `LPprime` property at $\kappa=1$ to obtain the required witnesses; then $(1-\operatorname{sInf} S)d=c\le 0$, so the required dimension inequality is immediate.

If $c>0$, then $d>0$. Using the defining property of the infimum, choose $\kappa\in S$ with

$$
\operatorname{sInf} S\le \kappa
<
\operatorname{sInf} S+
\frac{c-(\lceil c\rceil_{\mathbb N}-1)}{d}.
$$

Then

$$
\lceil c\rceil_{\mathbb N}-1 < (1-\kappa)d.
$$

The membership $\kappa\in S$ gives witnesses for `LPprimeAt` at $\kappa$, including some natural number $n$ with

$$
(1-\kappa)d\le n.
$$

Therefore $\lceil c\rceil_{\mathbb N}-1<n$, hence $\lceil c\rceil_{\mathbb N}\le n$. Since $c\le \lceil c\rceil_{\mathbb N}$, it follows that

$$
(1-\operatorname{sInf} S)d=c\le n.
$$

The same witnesses satisfy `GoodRankK`, because that condition does not depend on the parameter $\kappa$. Thus `LPprimeAt` holds at $\kappa=\operatorname{sInf} S$, completing the proof that the infimum belongs to `S`.

---

## D13. `Formalism.MainNotions.G.KapIDef.mem`

Let $D,L,X,K$ be implicit, let $h:\text{KapIDef}(X,K)$, and let $p,n':\mathbb N$, $TT:\text{Finset}(\text{Fin }n')$, $a,b:\text{Fin }n'\to\mathbb Z$. Then

$$
X.\text{kapI}(p,n',TT,a,b)
\in
\operatorname{kapISet}(L,K,p,n',TT,a,b).
$$

The proof rewrites $X.\text{kapI}(p,n',TT,a,b)$ using `KapIDef` to the infimum of the set, and then applies D12 (`sInf_mem_kapISet`).

---

## D14. `Formalism.MainNotions.G.exists_inst_defs`

For implicit $D:\text{D7}$, implicit $L:\text{SizeData}_2(D)$, and explicit $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $C_e:\mathbb R$, the theorem states that there exists an instance

$$
X':\text{Inst}(D,L)
$$

such that

$$
X'.\text{bs}=X.\text{bs},\qquad
X'.\text{off}=X.\text{off},\qquad
\text{EpDef}(X',C_e),\qquad
\text{KapIDef}(X',K).
$$

The instance $X'$ is constructed by replacing only the fields `kapI` and `ep` of $X$. Its new `kapI` field is defined by

$$
X'.\text{kapI}(p,n',TT,a,b)
=
\operatorname{sInf}(\operatorname{kapISet}(L,K,p,n',TT,a,b)),
$$

and its new `ep` field is defined by

$$
X'.\text{ep}(p)
=
\left\lceil
C_e\cdot(D.R.f:\mathbb R)\cdot(D.R.k:\mathbb R)^2
\cdot\operatorname{Real.logb}(p,L.sc.a)
\right\rceil_{\mathbb N}.
$$

All other fields are unchanged. The equalities $X'.\text{bs}=X.\text{bs}$ and $X'.\text{off}=X.\text{off}$ hold by definition of the structure update. The proposition `EpDef(X',C_e)` holds by the defining equation of the new `ep` field, and `KapIDef(X',K)` holds by the defining equation of the new `kapI` field.
