---
module: "src/Development/AbelianVarietyTheory/Definitions/SemilocalFrames/IsMirClass.lean"
declarations: ["GlobalTheory.GLm.InMir", "GlobalTheory.GLm.IsMirClass", "GlobalTheory.GLm.InR", "GlobalTheory.GLm.supFrom", "GlobalTheory.GLm.diag1", "GlobalTheory.GLm.tail", "GlobalTheory.GLm.indR", "GlobalTheory.GLm.indV", "GlobalTheory.GLm.InPat", "GlobalTheory.GLm.sumAt", "GlobalTheory.GLm.ePat", "GlobalTheory.GLm.IsW", "GlobalTheory.GLm.phI", "GlobalTheory.GLm.eeI", "GlobalTheory.GLm.pm", "GlobalTheory.GLm.sigI", "GlobalTheory.GLm.wI", "GlobalTheory.GLm.mean", "GlobalTheory.GLm.inMir_one"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c6cab81dadcf2d27a92a6b0ed19f289407aa92966121107fa7884581397ce743", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 0, "verified": 19, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.GLm`. It opens `Formalism.MainNotions.ArithmeticCylinders` and `GlobalTheory.GLq`, and uses scoped `Classical`.

Throughout, unless a declaration binds its own copy, there is an implicit ambient variable $g:\mathbb N$ with an instance assumption `[Fact g.Prime]`, i.e. $g$ is prime. Declarations D11, D15, and D17 bind $g$ explicitly with the same prime assumption; D16 and D18 do not use $g$.

I write $G_{g,n}$ for `GlobalTheory.GLq.Gn g n` and $M_{g,n}$ for `GlobalTheory.GLq.Mt g n`. Thus $G_{g,n}$ is the group of invertible $n\times n$ matrices over $\mathbb Z/g\mathbb Z$, and $M_{g,n}$ is the type of all $n\times n$ matrices over $\mathbb Z/g\mathbb Z$. When a group element is passed to a matrix operation, its underlying matrix is used. The imported operations `toG`, `entN`, `tl`, `br`, `InPar`, `IsUniUp`, `eDat`, and the additive-character type `AddChar` are used with the meanings supplied in the reference material. The identity matrix in $M_{g,n}$ is denoted $1_{M_{g,n}}$, and the identity group element in $G_{g,n}$ is denoted $1_{G_{g,n}}$.

All types appearing as $G_{g,n}$, $M_{g,n}$, or `MonoidAlgebra ℂ (G_{g,n})` lie in Lean’s `Type` (universe $0$). In D18 the type $G$ is explicitly required to lie in `Type` with a `Fintype` instance.

## D1. `GlobalTheory.GLm.InMir`

This uses the ambient prime $g$. The parameter $n:\mathbb N$ is implicit, and the parameter $M:M_{g,n}$ is explicit. It defines a proposition `InMir M`: for every pair of indices $i,j:\operatorname{Fin} n$, if $(i:\mathbb N)+1=n$, then

$$
M_{ij}=(1_{M_{g,n}})_{ij}.
$$

Thus, when $n>0$, the row whose index is $n-1$ must agree with the corresponding row of the identity matrix; when $n=0$, the condition is vacuous.

## D2. `GlobalTheory.GLm.IsMirClass`

This uses the ambient prime $g$. The parameter $n:\mathbb N$ is implicit, and the parameter $F:G_{g,n}\to\mathbb C$ is explicit. It defines a proposition `IsMirClass F`: for all $p,x:G_{g,n}$, if both underlying matrices satisfy `InMir`, then

$$
F(p\,x\,p^{-1})=F(x).
$$

Here the product and inverse are the group operations in $G_{g,n}$.

## D3. `GlobalTheory.GLm.InR`

This uses the ambient prime $g$. The parameter $i:\mathbb N$ is explicit, $n:\mathbb N$ is implicit, and $M:M_{g,n}$ is explicit. It defines a proposition `InR i M` as the conjunction

$$
\mathrm{InPar}(i,M)\ \land\ \mathrm{IsUniUp}\bigl(\mathrm{br}(i,n-i,M)\bigr).
$$

Here $n-i$ is natural-number subtraction, and `br i (n-i) M` is the imported lower-right block of size $n-i$ beginning at index $i$. The imported predicates are used exactly as in the reference material.

## D4. `GlobalTheory.GLm.supFrom`

This uses the ambient prime $g$. The parameter $i:\mathbb N$ is explicit, $n:\mathbb N$ is implicit, and $M:M_{g,n}$ is explicit. It defines an element of $\mathbb Z/g\mathbb Z$ by

$$
\mathrm{supFrom}(i,M)
=
\sum_{j\in \mathrm{Ico}(i,n-1)} \mathrm{entN}(M,j,j+1).
$$

Thus it is the sum of the superdiagonal entries $M_{j,j+1}$ for natural $j$ with $i\le j<n-1$, with the natural-number predecessor $n-1$ and the convention that out-of-range entries from `entN` are zero.

## D5. `GlobalTheory.GLm.diag1`

This uses the ambient prime $g$. The parameter $k:\mathbb N$ is implicit, $h:G_{g,k}$ is explicit, and $n:\mathbb N$ is explicit. It defines an element

$$
\mathrm{diag1}(h,n):G_{g,n}.
$$

First form the matrix $A:M_{g,n}$ by

$$
A_{ij}=
\begin{cases}
\mathrm{entN}(h,i,j), & (i:\mathbb N)<k \text{ and } (j:\mathbb N)<k,\\
(1_{M_{g,n}})_{ij}, & \text{otherwise}.
\end{cases}
$$

Then `diag1 h n` is the imported operation `toG` applied to this matrix $A$. In other words, it inserts the $k\times k$ matrix $h$ into the upper-left block and fills the remaining entries with the identity matrix, then converts the resulting matrix to a group element by `toG`.

## D6. `GlobalTheory.GLm.tail`

This uses the ambient prime $g$. The parameters $\psi_0:\mathrm{AddChar}(\mathbb Z/g\mathbb Z,\mathbb C)$ and $m:\mathbb N$ are explicit, $n:\mathbb N$ is implicit, and $F:G_{g,n}\to\mathbb C$ is explicit. It defines a function

$$
\mathrm{tail}(\psi_0,m,F):G_{g,m}\to\mathbb C.
$$

For $p:G_{g,m}$,

$$
\mathrm{tail}(\psi_0,m,F)(p)
=
C^{-1}
\sum_{x:G_{g,n}}
\begin{cases}
F(x)\cdot \bigl(\psi_0(\mathrm{supFrom}(m-1,x))\bigr)^{-1},
& \text{if } \mathrm{InR}(m,x)\text{ and }\mathrm{tl}(m,x)=p,\\
0, & \text{otherwise},
\end{cases}
$$

where the equality $\mathrm{tl}(m,x)=p$ is an equality of matrices in $M_{g,m}$, and

$$
C
=
g^{\,m(n-m)+(n-m)(n-m-1)/2}.
$$

The arithmetic in the exponent uses natural-number subtraction and natural-number division by $2$; $m-1$ is the natural-number predecessor.

## D7. `GlobalTheory.GLm.indR`

This uses the ambient prime $g$. The parameters $\psi_0:\mathrm{AddChar}(\mathbb Z/g\mathbb Z,\mathbb C)$, $i:\mathbb N$, $n:\mathbb N$, and $\rho:G_{g,i}\to\mathbb C$ are explicit. It defines a function

$$
\mathrm{indR}(\psi_0,i,n,\rho):G_{g,n}\to\mathbb C.
$$

For $x:G_{g,n}$,

$$
\mathrm{indR}(\psi_0,i,n,\rho)(x)
=
D^{-1}
\sum_{y:G_{g,n}}
\begin{cases}
\rho\bigl(\mathrm{toG}(\mathrm{tl}(i,y^{-1}xy))\bigr)\,
\psi_0\bigl(\mathrm{supFrom}(i,y^{-1}xy)\bigr),
& \text{if }\mathrm{InMir}(y)\text{ and }\mathrm{InR}(i,y^{-1}xy),\\
0, & \text{otherwise},
\end{cases}
$$

where

$$
D=\#\{p:G_{g,n}\mid \mathrm{InR}(i,p)\}.
$$

All matrix predicates are applied to the underlying matrices of the group elements.

## D8. `GlobalTheory.GLm.indV`

This uses the ambient prime $g$. The parameters $\psi_0:\mathrm{AddChar}(\mathbb Z/g\mathbb Z,\mathbb C)$, $m:\mathbb N$, and $f:G_{g,m}\to\mathbb C$ are explicit. It defines a function

$$
\mathrm{indV}(\psi_0,m,f):G_{g,m+1}\to\mathbb C.
$$

For $x:G_{g,m+1}$,

$$
\mathrm{indV}(\psi_0,m,f)(x)
=
D^{-1}
\sum_{y:G_{g,m+1}}
\begin{cases}
f\bigl(\mathrm{toG}(\mathrm{tl}(m,y^{-1}xy))\bigr)\,
\psi_0\bigl(\mathrm{entN}(y^{-1}xy,m-1,m)\bigr),
& \text{if } C(y,x),\\
0, & \text{otherwise},
\end{cases}
$$

where the condition $C(y,x)$ is

$$
\mathrm{InMir}(y)\ \land\ \mathrm{InMir}(y^{-1}xy)\ \land\
\mathrm{InMir}(\mathrm{tl}(m,y^{-1}xy)),
$$

and

$$
D=\#\{p:G_{g,m+1}\mid \mathrm{InMir}(p)\ \land\ \mathrm{InMir}(\mathrm{tl}(m,p))\}.
$$

The index $m-1$ is natural-number predecessor.

## D9. `GlobalTheory.GLm.InPat`

This uses the ambient prime $g$. The parameter $N:\mathbb N$ is implicit, $\Phi:\operatorname{Fin}N\to\operatorname{Fin}N\to\mathrm{Prop}$ is explicit, and $M:M_{g,N}$ is explicit. It defines a proposition `InPat Φ M`: for all $a,b:\operatorname{Fin}N$, if $\neg \Phi(a,b)$, then

$$
M_{ab}=(1_{M_{g,N}})_{ab}.
$$

Thus $M$ must agree with the identity matrix at every position where $\Phi$ is false.

## D10. `GlobalTheory.GLm.sumAt`

This uses the ambient prime $g$. The parameter $N:\mathbb N$ is implicit, $E:\operatorname{Fin}N\to\operatorname{Fin}N\to\mathrm{Prop}$ is explicit, and $M:M_{g,N}$ is explicit. It defines an element of $\mathbb Z/g\mathbb Z$ by

$$
\mathrm{sumAt}(E,M)
=
\sum_{a:\operatorname{Fin}N}\sum_{b:\operatorname{Fin}N}
\begin{cases}
M_{ab}, & E(a,b),\\
0, & \neg E(a,b).
\end{cases}
$$

## D11. `GlobalTheory.GLm.ePat`

This declaration binds $g:\mathbb N$ and $N:\mathbb N$ explicitly, together with the instance assumption `[Fact g.Prime]`. The parameters $\Phi,E:\operatorname{Fin}N\to\operatorname{Fin}N\to\mathrm{Prop}$ and $\psi_0:\mathrm{AddChar}(\mathbb Z/g\mathbb Z,\mathbb C)$ are explicit. It defines

$$
\mathrm{ePat}(g,N,\Phi,E,\psi_0)
:
\mathrm{MonoidAlgebra}\,\mathbb C\,(G_{g,N})
$$

as the imported construction

$$
\mathrm{eDat}(g,N,\mathrm{InPat}(\Phi),\mathrm{sumAt}(E),\psi_0).
$$

Thus the predicate used by `eDat` is `InPat Φ`, and the phase function is `sumAt E`.

## D12. `GlobalTheory.GLm.IsW`

The parameters $k,s,a:\mathbb N$ are explicit. It defines a proposition `IsW k s a` by

$$
s\le a\ \land\ a<s+k.
$$

So $a$ lies in the half-open interval $[s,s+k)$.

## D13. `GlobalTheory.GLm.phI`

The parameters $k,s,i:\mathbb N$ are explicit, $N:\mathbb N$ is implicit, and $a,b:\operatorname{Fin}N$ are explicit. Let $W(x)$ abbreviate `IsW k s (x : ℕ)`. Then `phI k s i a b` is the disjunction

$$
\begin{aligned}
&(W(a)\land W(b)\land a<b)\\
&\lor\;(\neg W(a)\land \neg W(b)\land a<b)\\
&\lor\;((a:\mathbb N)<i\land W(b))\\
&\lor\;\Bigl(W(a)\land\Bigl(
(i<(b:\mathbb N)\land (b:\mathbb N)<s)
\lor((b:\mathbb N)=s+k\land i<s)
\lor(s+k<(b:\mathbb N))
\Bigr)\Bigr).
\end{aligned}
$$

Here $a<b$ in the first two clauses is the order on $\operatorname{Fin}N$, i.e. comparison of the underlying natural numbers.

## D14. `GlobalTheory.GLm.eeI`

The parameters $k,s:\mathbb N$ are explicit, $N:\mathbb N$ is implicit, and $a,b:\operatorname{Fin}N$ are explicit. Let $W(x)$ abbreviate `IsW k s (x : ℕ)`. Then `eeI k s a b` is the disjunction

$$
\begin{aligned}
&((b:\mathbb N)=(a:\mathbb N)+1\land (b:\mathbb N)<s)\\
&\lor\;((a:\mathbb N)+1=s\land (b:\mathbb N)=s+k)\\
&\lor\;((b:\mathbb N)=(a:\mathbb N)+1\land s+k\le (a:\mathbb N))\\
&\lor\;((b:\mathbb N)=(a:\mathbb N)+1\land W(a)\land W(b)).
\end{aligned}
$$

## D15. `GlobalTheory.GLm.pm`

This declaration binds $g:\mathbb N$ explicitly with `[Fact g.Prime]`. The parameter $n:\mathbb N$ is implicit, and $\sigma:\operatorname{Equiv.Perm}(\operatorname{Fin}n)$ is explicit. It defines

$$
\mathrm{pm}(g,\sigma):G_{g,n}
$$

as `toG` applied to the matrix $A:M_{g,n}$ given by

$$
A_{rj}=
\begin{cases}
1, & r=\sigma(j),\\
0, & r\ne \sigma(j).
\end{cases}
$$

Thus $A$ is the permutation matrix associated to $\sigma$, and `toG` converts it to a group element.

## D16. `GlobalTheory.GLm.sigI`

The parameters $a,c,i,j:\mathbb N$ are explicit. It defines a natural number

$$
\mathrm{sigI}(a,c,i,j)
$$

by the nested piecewise rule

$$
\mathrm{sigI}(a,c,i,j)=
\begin{cases}
j, & j<i,\\
c+(j-i), & j\ge i \text{ and } j<a,\\
i+(j-a), & j\ge a \text{ and } j<a+(c-i),\\
j, & \text{otherwise}.
\end{cases}
$$

All subtractions are natural-number subtractions.

## D17. `GlobalTheory.GLm.wI`

This declaration binds $g:\mathbb N$ explicitly with `[Fact g.Prime]`. The parameters $a,c,i,n:\mathbb N$ are explicit. It defines

$$
\mathrm{wI}(g,a,c,i,n):G_{g,n}
$$

as `toG` applied to the matrix $A:M_{g,n}$ given by

$$
A_{rj}=
\begin{cases}
1, & (r:\mathbb N)=\mathrm{sigI}(a,c,i,(j:\mathbb N)),\\
0, & \text{otherwise}.
\end{cases}
$$

Here $r,j:\operatorname{Fin}n$.

## D18. `GlobalTheory.GLm.mean`

The type $G$ is implicit and lies in `Type`, with an implicit `[Fintype G]` instance. The function $f:G\to\mathbb C$ is explicit. It defines

$$
\mathrm{mean}(f)
=
(|G|:\mathbb C)^{-1}\sum_{x:G} f(x),
$$

where $|G|$ is `Fintype.card G`. No group structure on $G$ is required.

## D19. `GlobalTheory.GLm.inMir_one`

This uses the ambient prime $g$. The parameter $n:\mathbb N$ is explicit. The theorem states

$$
\mathrm{InMir}(1_{M_{g,n}})
$$

for every $n:\mathbb N$. Its proof unfolds `InMir`: for arbitrary $i,j:\operatorname{Fin}n$ and the hypothesis $(i:\mathbb N)+1=n$, the required equality becomes

$$
(1_{M_{g,n}})_{ij}=(1_{M_{g,n}})_{ij},
$$

which holds by reflexivity. No earlier declaration from this module is used in the proof.
