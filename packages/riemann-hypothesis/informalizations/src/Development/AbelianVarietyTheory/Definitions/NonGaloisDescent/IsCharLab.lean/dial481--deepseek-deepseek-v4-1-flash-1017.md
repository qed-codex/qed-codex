---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/IsCharLab.lean"
declarations: ["GlobalTheory.GLp.inc", "GlobalTheory.GLp.IsIrrRep", "GlobalTheory.GLp.blk"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "272d0ce6ba3ec756fdf3edec0b625292312ce0bee2082d5c70b523335a4a4725", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 9, "verified": 3, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `GlobalTheory.GLp`. It opens `Polynomial` and `GlobalTheory.GLq`, and uses classical choice. All twelve declarations below are definitions, and all are noncomputable. There are no theorems or instances.

Throughout, $g:\mathbb N$ is a natural number with the typeclass assumption `Fact (Nat.Prime g)`, i.e. $g$ is prime. For D1–D3, $g$ is an explicit parameter. From D4 onward, $g$ is implicit whenever it appears. Also from D4 onward, $n:\mathbb N$ is implicit when it appears, and $V$ is an implicit type with `AddCommGroup V` and `Module ℂ V`, i.e. a complex vector space. The types $V$, $W$, and $G$ that occur in the declarations are declared in `Type` (universe 0), not in an arbitrary universe.

Write $GL_m(R)$ for the group of invertible $m\times m$ matrices over $R$, and $Mat_m(R)$ for all $m\times m$ matrices over $R$. We use the abbreviations

$$
Gn(g,m)=GL_m(\mathbb Z/g\mathbb Z),\qquad
Mt(g,m)=Mat_m(\mathbb Z/g\mathbb Z).
$$

Also $\mathbb Z_{[g]}$ and $\mathbb Q_{[g]}$ denote the $g$-adic integers and $g$-adic rationals. A `Representation ℂ G V` means a complex representation of $G$ on $V$, i.e. a group homomorphism $G\to GL_{\mathbb C}(V)$. The notation `MonoidAlgebra ℂ G` denotes the complex monoid algebra of finite formal complex linear combinations of elements of $G$. The reference declarations `entN`, `tl`, `br`, `InPar`, `toG`, `LabelDatum`, `eSerC`, and `Fbar` are used with their reference meanings.

---

### D1. `GlobalTheory.GLp.inc`

Parameters, in order:
- explicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- explicit $n:\mathbb N$.

It defines the monoid homomorphism

$$
\operatorname{inc}_{g,n}\colon GL_n(\mathbb Z_{[g]})\longrightarrow GL_n(\mathbb Q_{[g]})
$$

induced by the algebra map $\mathbb Z_{[g]}\to\mathbb Q_{[g]}$. Concretely, an invertible matrix over the $g$-adic integers is regarded as an invertible matrix over the $g$-adic rationals by applying the coefficient inclusion to every entry.

---

### D2. `GlobalTheory.GLp.red`

Parameters, in order:
- explicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- explicit $n:\mathbb N$.

It defines the monoid homomorphism

$$
\operatorname{red}_{g,n}\colon GL_n(\mathbb Z_{[g]})\longrightarrow Gn(g,n)=GL_n(\mathbb Z/g\mathbb Z)
$$

induced by reduction modulo $g$, i.e. by the map $\mathbb Z_{[g]}\to\mathbb Z/g\mathbb Z$. It sends an invertible matrix over the $g$-adic integers to the matrix of its entries modulo $g$.

---

### D3. `GlobalTheory.GLp.lift`

Parameters, in order:
- explicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- explicit $n:\mathbb N$;
- explicit $x:Gn(g,n)$.

It defines a function

$$
\operatorname{lift}_{g,n}\colon Gn(g,n)\longrightarrow GL_n(\mathbb Q_{[g]})
$$

by

$$
\operatorname{lift}_{g,n}(x)
=
\operatorname{inc}_{g,n}\bigl(\operatorname{invFun}(\operatorname{red}_{g,n})(x)\bigr),
$$

where `Function.invFun (red g n)` is the chosen inverse function to reduction modulo $g$. Thus one chooses a preimage of $x$ in $GL_n(\mathbb Z_{[g]})$ when one exists and then includes it into $GL_n(\mathbb Q_{[g]})$. This definition uses classical choice and is not asserted to be a homomorphism.

---

### D4. `GlobalTheory.GLp.fixK1`

Parameters, in order:
- implicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- implicit $n:\mathbb N$;
- implicit $V:\operatorname{Type}$ with instance assumptions `AddCommGroup V` and `Module ℂ V`;
- explicit $\pi:\operatorname{Representation}\,\mathbb C\,(GL_n(\mathbb Q_{[g]}))\,V$.

It defines a complex submodule

$$
\operatorname{fixK1}(\pi)\subseteq V
$$

by

$$
\operatorname{fixK1}(\pi)
=
\bigcap_{k\in \ker(\operatorname{red}_{g,n})}
\ker\bigl(\pi(\operatorname{inc}_{g,n}(k))-\operatorname{id}_V\bigr).
$$

Equivalently, it is the subspace of vectors fixed by every $\pi(\operatorname{inc}_{g,n}(k))$ for $k\in GL_n(\mathbb Z_{[g]})$ reducing to the identity modulo $g$. The intersection is taken over all elements of the kernel of reduction.

---

### D5. `GlobalTheory.GLp.actK`

Parameters, in order:
- implicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- implicit $n:\mathbb N$;
- implicit $V:\operatorname{Type}$ with `AddCommGroup V` and `Module ℂ V`;
- explicit $\pi:\operatorname{Representation}\,\mathbb C\,(GL_n(\mathbb Q_{[g]}))\,V$;
- explicit $a:\operatorname{MonoidAlgebra}\,\mathbb C\,(Gn(g,n))$.

It defines the complex-linear endomorphism

$$
\operatorname{actK}(\pi,a)\colon V\to V
$$

by

$$
\operatorname{actK}(\pi,a)
=
\sum_{x\in Gn(g,n)} a_x\,\pi(\operatorname{lift}_{g,n}(x)),
$$

where $a_x\in\mathbb C$ is the coefficient of $x$ in the monoid algebra element $a$. This is a finite sum over the finite group $Gn(g,n)$. The result depends on the chosen function `lift`.

---

### D6. `GlobalTheory.GLp.IsIrrRep`

Parameters, in order:
- implicit $V:\operatorname{Type}$ with `AddCommGroup V` and `Module ℂ V`;
- implicit $G:\operatorname{Type}$ with instance assumption `Group G`;
- explicit $\pi:\operatorname{Representation}\,\mathbb C\,G\,V$.

It defines the proposition $\operatorname{IsIrrRep}(\pi)$ saying:

$$
\operatorname{Nontrivial} V
\quad\text{and}\quad
\forall W\subseteq V \text{ a complex submodule},
$$

if $W$ is invariant under $\pi$, meaning

$$
\forall x\in G,\ \forall v\in W,\ \pi(x)v\in W,
$$

then $W=0$ or $W=V$. Thus $V$ is nontrivial and has no invariant complex submodules other than the zero submodule and the whole space.

---

### D7. `GlobalTheory.GLp.HasLab`

Parameters, in order:
- implicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- implicit $n:\mathbb N$;
- implicit $V:\operatorname{Type}$ with `AddCommGroup V` and `Module ℂ V`;
- explicit $L:\operatorname{LabelDatum} g$;
- explicit $\pi:\operatorname{Representation}\,\mathbb C\,(GL_n(\mathbb Q_{[g]}))\,V$;
- explicit $f:(\mathbb Z/g\mathbb Z)[X]$.

It defines the proposition $\operatorname{HasLab}(L,\pi,f)$ saying that there exists a vector $v\in V$ such that

$$
v\in \operatorname{fixK1}(\pi)
\quad\text{and}\quad
\operatorname{actK}\bigl(\pi,\operatorname{eSerC}(L,n,f)\bigr)(v)\neq 0.
$$

Here $\operatorname{eSerC}(L,n,f)$ is the reference element of the monoid algebra $\operatorname{MonoidAlgebra}\,\mathbb C\,(Gn(g,n))$.

---

### D8. `GlobalTheory.GLp.blk`

Parameters, in order:
- implicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- explicit $a:\mathbb N$;
- explicit $b:\mathbb N$;
- explicit $n:\mathbb N$;
- explicit $x:Gn(g,a)$;
- explicit $y:Gn(g,b)$.

It defines an element

$$
\operatorname{blk}(a,b,n,x,y)\in Gn(g,n).
$$

First form the $n\times n$ matrix $M$ over $\mathbb Z/g\mathbb Z$ whose entries are

$$
M_{ij}=
\begin{cases}
x_{ij}, & i<a,\ j<a,\\
y_{i-a,j-a}, & a\le i,\ a\le j,\ i-a<b,\ j-a<b,\\
0, & \text{otherwise}.
\end{cases}
$$

Equivalently, it is the block matrix with $x$ in the upper-left $a\times a$ block, $y$ in the lower-right $b\times b$ block starting at row and column $a$, and zeros elsewhere, with out-of-range entries interpreted as zero via `entN`. Then

$$
\operatorname{blk}(a,b,n,x,y)=\operatorname{toG}(M),
$$

where `toG` sends a matrix to its underlying unit if it is invertible and to the identity otherwise. The definition permits arbitrary $n$; if the displayed block matrix is not invertible, the `toG` fallback returns the identity of $Gn(g,n)$.

---

### D9. `GlobalTheory.GLp.IsParVec`

Parameters, in order:
- implicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- implicit $n:\mathbb N$;
- implicit $V:\operatorname{Type}$ with `AddCommGroup V` and `Module ℂ V`;
- explicit $\pi:\operatorname{Representation}\,\mathbb C\,(GL_n(\mathbb Q_{[g]}))\,V$;
- explicit $a:\mathbb N$;
- explicit $b:\mathbb N$;
- explicit $\chi:(\mathbb Z/g\mathbb Z)^\times\to \mathbb C^\times$, a multiplicative character;
- explicit $v:V$.

It defines the proposition $\operatorname{IsParVec}(\pi,a,b,\chi,v)$ consisting of three conditions:

1. $v\in\operatorname{fixK1}(\pi)$.

2. For every $u\in Gn(g,n)$, if the matrix $U=(u:Mt(g,n))$ satisfies
   

$$
\operatorname{InPar}(a,U),
   \qquad
   \operatorname{tl}(a,U)=I_a,
   \qquad
   \operatorname{br}(a,b,U)=I_b,
$$

   then
   

$$
\pi(\operatorname{lift}_{g,n}(u))v=v.
$$

   Here `InPar a U` means $U_{ij}=0$ whenever $j<a\le i$; `tl a U` is the upper-left $a\times a$ block, and `br a b U` is the lower-right $b\times b$ block starting at row and column $a$. The symbols $I_a$ and $I_b$ denote identity matrices.

3. For every $y\in Gn(g,b)$,
   

$$
\pi\bigl(\operatorname{lift}_{g,n}(\operatorname{blk}(a,b,n,I_a,y))\bigr)v
   =
   \bigl(\chi(\det y)\bigr)\,v,
$$

   where $I_a$ is the identity element of $Gn(g,a)$, $\det y\in(\mathbb Z/g\mathbb Z)^\times$, and $\chi(\det y)\in\mathbb C^\times$ is regarded as a complex scalar.

---

### D10. `GlobalTheory.GLp.actTop`

Parameters, in order:
- implicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- implicit $n:\mathbb N$;
- implicit $V:\operatorname{Type}$ with `AddCommGroup V` and `Module ℂ V`;
- explicit $\pi:\operatorname{Representation}\,\mathbb C\,(GL_n(\mathbb Q_{[g]}))\,V$;
- explicit $a:\mathbb N$;
- explicit $b:\mathbb N$;
- explicit $e:\operatorname{MonoidAlgebra}\,\mathbb C\,(Gn(g,a))$.

It defines the complex-linear endomorphism

$$
\operatorname{actTop}(\pi,a,b,e)\colon V\to V
$$

by

$$
\operatorname{actTop}(\pi,a,b,e)
=
\sum_{x\in Gn(g,a)} e_x\,
\pi\bigl(\operatorname{lift}_{g,n}(\operatorname{blk}(a,b,n,x,I_b))\bigr),
$$

where $e_x\in\mathbb C$ is the coefficient of $x$ in $e$, and $I_b$ is the identity element of $Gn(g,b)$. This is the analogue of `actK` using only the upper-left $a\times a$ block and the identity in the lower-right $b\times b$ block.

---

### D11. `GlobalTheory.GLp.IsCharLab`

Parameters, in order:
- implicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- explicit $L:\operatorname{LabelDatum} g$;
- explicit $\chi:(\mathbb Z/g\mathbb Z)^\times\to \mathbb C^\times$;
- explicit $c:\mathbb Z/g\mathbb Z$.

It defines the proposition $\operatorname{IsCharLab}(L,\chi,c)$ saying:

$$
c\neq 0
$$

and for every unit $u\in(\mathbb Z/g\mathbb Z)^\times$, if

$$
\iota(u)=L.\mathrm{gen}(1),
$$

where $\iota:\mathbb Z/g\mathbb Z\to \overline{\mathbb F}_g$ is the algebra map into the algebraic closure `Fbar g`, then

$$
\chi(u)=L.\mathrm{teich}\bigl(\iota(c)\bigr)
$$

as complex numbers. Here $L.\mathrm{gen}$ and $L.\mathrm{teich}$ are the fields of the label datum $L$, and $\chi(u)\in\mathbb C^\times$ is coerced to $\mathbb C$.

---

### D12. `GlobalTheory.GLp.MapsToInd`

Parameters, in order:
- implicit $g:\mathbb N$;
- instance-implicit assumption `Fact (Nat.Prime g)`;
- implicit $n:\mathbb N$;
- implicit $V:\operatorname{Type}$ with `AddCommGroup V` and `Module ℂ V`;
- implicit $W:\operatorname{Type}$ with `AddCommGroup W` and `Module ℂ W`;
- explicit $\pi:\operatorname{Representation}\,\mathbb C\,(GL_n(\mathbb Q_{[g]}))\,V$;
- explicit $a:\mathbb N$;
- explicit $b:\mathbb N$;
- explicit $\sigma:\operatorname{Representation}\,\mathbb C\,(GL_a(\mathbb Q_{[g]}))\,W$;
- explicit $\nu_1,\nu_2:(\mathbb Q_{[g]})^\times\to \mathbb C^\times$.

It defines the proposition $\operatorname{MapsToInd}(\pi,a,b,\sigma,\nu_1,\nu_2)$ saying that there exists a nonzero complex-linear map

$$
\Lambda:V\longrightarrow W
$$

such that for all

$$
p\in GL_n(\mathbb Q_{[g]}),\qquad
x\in GL_a(\mathbb Q_{[g]}),\qquad
y\in GL_b(\mathbb Q_{[g]})
$$

satisfying the three block conditions

$$
p_{ij}=0\quad\text{whenever }j<a\le i,
$$

$$
x_{ij}=\operatorname{entN}(p,i,j)\quad\text{for all }i,j\in\{0,\dots,a-1\},
$$

$$
y_{ij}=\operatorname{entN}(p,a+i,a+j)\quad\text{for all }i,j\in\{0,\dots,b-1\},
$$

one has, for every $v\in V$,

$$
\Lambda(\pi(p)v)
=
\bigl(\nu_1(\det x)\nu_2(\det y)\bigr)\cdot
\sigma(x)\bigl(\Lambda(v)\bigr),
$$

where the product $\nu_1(\det x)\nu_2(\det y)\in\mathbb C^\times$ is regarded as a complex scalar. The first condition says that $p$ has zero lower-left block; the next two say that $x$ and $y$ are the upper-left and lower-right diagonal blocks of $p$. No condition is imposed on the upper-right block of $p$ other than that the displayed identity must hold for all such $p$.
