---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/FlagBasis.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.ptOver", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsOver", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsMul", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Datum.mult", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.conjEmb", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Letter", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Letter.row", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.letter"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e389ce088e32629b2171df10325c7d28d31d0105c73da28c417c180982c63d21", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 6, "verified": 8, "wrong": 6}
---

# Setting

This module is a noncomputable section inside the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`.

Throughout, $E$ is a type in `Type` equipped with a field structure, a number-field structure, and an `IsCMField` structure. $H$ is a `Host E` as in the reference material. We write $\mathcal O_E$ for the ring of integers of $E$, and $\operatorname{Sp} R$ for the spectrum of a commutative ring $R$. For a ring homomorphism $f:R\to R'$, we write $f^*:\operatorname{Sp} R'\to \operatorname{Sp} R$ for the induced morphism. We write $\operatorname{Dual}(R)$ for the dual numbers over $R$.

In the tangent section, $V$ and $R$ are commutative rings in `Type`, $R$ is a $V$-algebra, and $G$ is an object of the slice category $\operatorname{Over}(\operatorname{Sp} V)$ carrying a group-object structure.

For the later declarations, the ambient data are a datum $D:\operatorname{Datum} H$, a level $l:\operatorname{Level} H$, a moduli object $Xo:\operatorname{Moduli} D\,l$, a coefficient field object $c:\operatorname{Coeff} l$, a commutative ring $O$ in `Type`, a ring homomorphism $\beta:O\to c.F$, and a model $Y:\operatorname{Model} Xo\,c\,\beta$. In the letter section one also fixes $D$ and a natural number $n$. The types $E,V,R,O,K'$ and the field $c.F$ are types in `Type` as specified in the source.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ptOver`

For commutative rings $V,R$ in `Type` with a $V$-algebra structure on $R$, the definition $\operatorname{ptOver}(V,R)$ is the object of $\operatorname{Over}(\operatorname{Sp} V)$ whose underlying scheme is $\operatorname{Sp} R$ and whose structure morphism to $\operatorname{Sp} V$ is the morphism induced by the algebra map $V\to R$. The parameters $V$ and $R$ are explicit; the commutative-ring and algebra structures are implicit typeclass parameters.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsOver`

For commutative rings $V,R$ in `Type` with a $V$-algebra structure on $R$, the definition $\operatorname{epsOver}(V,R)$ is the object of $\operatorname{Over}(\operatorname{Sp} V)$ whose underlying scheme is $\operatorname{Sp}(\operatorname{Dual}(R))$ and whose structure morphism to $\operatorname{Sp} V$ is induced by the composite ring homomorphism

$$
V\longrightarrow R\longrightarrow \operatorname{Dual}(R),
$$

where the second map is the canonical map into the dual numbers. The parameters $V$ and $R$ are explicit; the ring and algebra structures are implicit.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsMul`

For a commutative ring $R$ and an element $c:R$, the definition $\operatorname{epsMul}(c)$ is a ring endomorphism

$$
\operatorname{Dual}(R)\longrightarrow \operatorname{Dual}(R).
$$

It is induced by the $R$-linear endomorphism $x\mapsto c x$ on the infinitesimal component: if an element of the dual numbers is written as $a+\varepsilon b$, then

$$
\operatorname{epsMul}(c)(a+\varepsilon b)=a+\varepsilon(c b).
$$

The ring $R$ is implicit; the element $c$ is explicit.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTan`

Let $V,R$ be commutative rings with $R$ a $V$-algebra, let $G$ be a group object in $\operatorname{Over}(\operatorname{Sp} V)$, and let

$$
v:\operatorname{epsOver}(V,R)\longrightarrow G
$$

be a morphism in $\operatorname{Over}(\operatorname{Sp} V)$. The predicate $\operatorname{IsTan}(v)$ says that the composite of $v$ with the morphism induced by the projection $\operatorname{Dual}(R)\to R$ is the unit element

$$
1\in \operatorname{Hom}_{\operatorname{Over}(\operatorname{Sp} V)}
\bigl(\operatorname{ptOver}(V,R),G\bigr).
$$

Equivalently, after reducing modulo the square-zero ideal, $v$ becomes the identity/unit section from $\operatorname{ptOver}(V,R)$ to $G$. The parameters $V,R,G$ are implicit; the morphism $v$ is explicit.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsComb`

Let $m$ be a natural number, let

$$
v:\operatorname{Fin} m\to
\operatorname{Hom}_{\operatorname{Over}(\operatorname{Sp} V)}
\bigl(\operatorname{epsOver}(V,R),G\bigr),
$$

let $c:\operatorname{Fin} m\to R$, and let

$$
w:\operatorname{epsOver}(V,R)\longrightarrow G.
$$

The predicate $\operatorname{IsComb}(v,c,w)$ holds if there exists a family

$$
u:\operatorname{Fin} m\to
\operatorname{Hom}_{\operatorname{Over}(\operatorname{Sp} V)}
\bigl(\operatorname{epsOver}(V,R),G\bigr)
$$

such that for every $i:\operatorname{Fin} m$, the underlying morphism of $u_i$ is obtained from the underlying morphism of $v_i$ by precomposing with the dual-number scaling $\operatorname{epsMul}(c_i)$, and such that $w$ is the ordered product

$$
w=u_0 u_1\cdots u_{m-1}
$$

in the group of morphisms from $\operatorname{epsOver}(V,R)$ to $G$. The natural number $m$ is implicit; $v,c,w$ are explicit; $V,R,G$ are implicit.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt`

For fixed $D,l,Xo,c,O,\beta$ and an explicit model $Y:\operatorname{Model} Xo\,c\,\beta$, the structure $\operatorname{ValPt}(Y)$ has the following fields, in order.

1. $V$: a type in `Type`.
2. `ring`: a commutative-ring structure on $V$.
3. `dom`: an `IsDomain` structure on $V$.
4. `dvr`: an `IsDiscreteValuationRing` structure on $V$.
5. $K'$: a type in `Type`.
6. `fld`: a field structure on $K'$.
7. `alg`: an algebra structure of $V$ on $K'$.
8. `frac`: an `IsFractionRing V K'` structure.
9. `complete`: $V$ is complete with respect to the adic topology defined by its maximal ideal, i.e. $\operatorname{IsAdicComplete}(\mathfrak m_V,V)$.
10. `char0`: $K'$ has characteristic zero.
11. $oV$: a ring homomorphism $O\to V$.
12. $fK$: a ring homomorphism $c.F\to K'$.
13. `compat`: the equality of ring homomorphisms $O\to K'$
    

$$
(V\to K')\circ oV=fK\circ \beta.
$$

14. $y$: a morphism $\operatorname{Sp} K'\to Xo.XF(c)$.
15. `y_over`: the equality $\pi_2\circ y=fK^*$, where $\pi_2:Xo.XF(c)\to \operatorname{Sp}(c.F)$ is the second projection of the pullback defining $Xo.XF(c)$.
16. $yt$: a morphism $\operatorname{Sp} V\to Y.X$.
17. `yt_over`: the equality $Y.s\circ yt=oV^*$.
18. `ext`: the equality of morphisms $\operatorname{Sp} K'\to Y.X$
    

$$
yt\circ (V\to K')^* = Y.j\circ y.
$$

19. $G$: a `SAB H (Sp V)` object over $\operatorname{Sp} V$.
20. `pull`: a `SABMap G Y.t yt`, i.e. a SAB map from $G$ to $Y.t$ over the morphism $yt$.

The fields `ring`, `dom`, `dvr`, `fld`, `alg`, and `frac` are registered as typeclass instances. The ambient parameters $D,l,Xo,c,O,\beta$ are implicit; the model $Y$ is explicit.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.IsAlg`

For a point $P:\operatorname{ValPt}(Y)$, the predicate $P.\operatorname{IsAlg}$ is the conjunction of:

$$
\operatorname{Finite}(\operatorname{ResidueField}(P.V))
$$

and

$$
\operatorname{IsLocalHom}(P.oV).
$$

Thus the residue field of the discrete valuation ring $P.V$ is finite, and the ring homomorphism $P.oV:O\to P.V$ is local. The point $P$ is explicit.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.IsTrivOnF`

For $P:\operatorname{ValPt}(Y)$, the predicate $P.\operatorname{IsTrivOnF}$ says that there exists a ring homomorphism

$$
f:c.F\longrightarrow P.V
$$

such that

$$
f\circ \beta=P.oV
$$

and

$$
(P.V\to P.K')\circ f=P.fK.
$$

The point $P$ is explicit.

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.emb`

For $P:\operatorname{ValPt}(Y)$, an embedding $\tau:E\to\mathbb C$, and an element $a:\mathcal O_E$, the definition

$$
P.\operatorname{emb}(\tau,a)
$$

is the element of $P.K'$ obtained by applying $P.fK$ to the element of $c.F$ whose underlying complex number is $\tau(a)$. More precisely, $\tau(a)$ is viewed as an element of $c.F$ using the field $c.conj$, and then mapped by $P.fK$ into $P.K'$. The parameters $P,\tau,a$ are explicit.

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.IsEig`

Let $P:\operatorname{ValPt}(Y)$, let $R$ be a commutative ring with an algebra structure over $P.V$, let $\tau:E\to\mathbb C$, and let

$$
v:\operatorname{epsOver}(P.V,R)\longrightarrow P.G.G
$$

be a morphism in $\operatorname{Over}(\operatorname{Sp}(P.V))$, where $P.G.G$ denotes the underlying group scheme of the SAB object $P.G$. The predicate $P.\operatorname{IsEig}(\tau,v)$ holds if for every $a:\mathcal O_E$ and every $z:P.V$, the condition

$$
(P.V\to P.K')(z)=P.\operatorname{emb}(\tau,a)
$$

implies the equality of morphisms

$$
P.G.\operatorname{act}(a)\circ v
=
v\circ \bigl(\operatorname{epsMul}((P.V\to R)(z))\bigr)^*.
$$

In other words, the action of $a$ on $v$ agrees with precomposing $v$ by the dual-number scaling determined by $z$, whenever $z$ represents the eigenvalue $\tau(a)$. The parameters $P,\tau,v$ are explicit; the algebra $R$ and its structures are implicit.

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Datum.mult`

For a datum $D:\operatorname{Datum} H$ and an embedding $\tau:E\to\mathbb C$, the natural number $D.\operatorname{mult}(\tau)$ is defined by

$$
D.\operatorname{mult}(\tau)=
\begin{cases}
D.p, & \tau(H.rt)=H.rt0,\\
D.q, & \tau(H.rt)\ne H.rt0,
\end{cases}
$$

where $H.rt$ is viewed as an element of $E$. The parameters $D$ and $\tau$ are explicit.

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.conjEmb`

For an embedding $\tau:E\to\mathbb C$, the definition $\operatorname{conjEmb}(\tau)$ is the embedding

$$
E\longrightarrow\mathbb C,\qquad a\longmapsto \overline{\tau(a)},
$$

i.e. complex conjugation composed with $\tau$. The parameter $\tau$ is explicit.

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.FlagBasis`

For $P:\operatorname{ValPt}(Y)$, the structure $\operatorname{FlagBasis}(P)$ has the following fields, in order.

1. $u$: for each embedding $\tau:E\to\mathbb C$, a function
   

$$
\operatorname{Fin}(D.\operatorname{mult}(\tau))\longrightarrow
   \operatorname{Hom}_{\operatorname{Over}(\operatorname{Sp}(P.V))}
   \bigl(\operatorname{epsOver}(P.V,P.V),P.G.G\bigr).
$$

2. `tan`: for every $\tau$ and every $i:\operatorname{Fin}(D.\operatorname{mult}(\tau))$, the morphism $u(\tau,i)$ satisfies $\operatorname{IsTan}$.
3. `eig`: for every $\tau$ and every $i:\operatorname{Fin}(D.\operatorname{mult}(\tau))$, the morphism $u(\tau,i)$ satisfies $P.\operatorname{IsEig}(\tau,u(\tau,i))$.
4. `basis`: for every $\tau$ and every morphism
   

$$
w:\operatorname{epsOver}(P.V,P.V)\longrightarrow P.G.G,
$$

   if $w$ is tangent and is a $\tau$-eigenvector for $P$, then there exists a unique function
   

$$
a:\operatorname{Fin}(D.\operatorname{mult}(\tau))\to P.V
$$

   such that $\operatorname{IsComb}(u(\tau),a,w)$ holds. Equivalently, the family $u(\tau)$ is a basis over $P.V$ for the tangent $\tau$-eigenpart.

The parameter $P$ is explicit.

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Letter`

For a datum $D:\operatorname{Datum} H$ and a natural number $n$, the type $\operatorname{Letter}(D,n)$ is the subtype of triples

$$
(\tau,i,b),
$$

where $\tau:E\to\mathbb C$, $i:\mathbb N$, and $b:\operatorname{Fin} n$, satisfying

$$
i<D.\operatorname{mult}(\tau).
$$

It is declared as a type in `Type`. The parameters $D$ and $n$ are explicit.

## D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Letter.row`

For $x:\operatorname{Letter}(D,n)$, if $x=(\tau,i,b)$, then

$$
\operatorname{row}(x)=(\tau,i)\in (E\to\mathbb C)\times\mathbb N.
$$

Thus `row` forgets the $\operatorname{Fin} n$-coordinate. The parameters $D,n$ are implicit; $x$ is explicit.

## D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.letter`

Given $\tau:E\to\mathbb C$, $i:\mathbb N$, $b:\operatorname{Fin} n$, and a proof $h:i<D.\operatorname{mult}(\tau)$, the definition

$$
\operatorname{letter}(\tau,i,b,h)
$$

is the element of $\operatorname{Letter}(D,n)$ represented by the triple $(\tau,i,b)$ with proof $h$. The parameters $D,n$ are implicit; $\tau,i,b,h$ are explicit.

## D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.harmOp`

For fixed $D,n$, let $\tau:E\to\mathbb C$, let $i,i':\mathbb N$, let $h_i:i<D.\operatorname{mult}(\tau)$, and let $h_{i'}:i'<D.\operatorname{mult}(\operatorname{conjEmb}(\tau))$. The definition

$$
\operatorname{harmOp}(\tau,i,i',h_i,h_{i'})
$$

is the $\mathbb Z$-linear endomorphism of the polynomial ring

$$
\mathbb Z[X_x\mid x:\operatorname{Letter}(D,n)]
$$

given by

$$
\sum_{b:\operatorname{Fin} n}
\frac{\partial}{\partial X_{\tau,i,b}}
\circ
\frac{\partial}{\partial X_{\operatorname{conjEmb}(\tau),i',b}}.
$$

Thus it is the sum over $b$ of the mixed second partial derivative with respect to the two variables having the same $\operatorname{Fin} n$-coordinate $b$, one indexed by $(\tau,i)$ and the other by $(\operatorname{conjEmb}(\tau),i')$. The parameters $D,n$ are implicit; $\tau,i,i',h_i,h_{i'}$ are explicit.

## D18. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.rowWt`

For a row $r:(E\to\mathbb C)\times\mathbb N$ and a letter $x:\operatorname{Letter}(D,n)$, the natural number

$$
\operatorname{rowWt}(r,x)
$$

is defined by

$$
\operatorname{rowWt}(r,x)=
\begin{cases}
1, & \operatorname{row}(x)=r,\\
0, & \operatorname{row}(x)\ne r.
\end{cases}
$$

The parameters $D,n$ are implicit; $r$ and $x$ are explicit.

## D19. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.rowAdd`

For fixed $D,n$, let $\tau:E\to\mathbb C$, let $j,i:\mathbb N$ with $h_{ji}:j<i$, and let $t:\mathbb Z$. The definition

$$
\operatorname{rowAdd}(\tau,j,i,h_{ji},t)
$$

is the $\mathbb Z$-algebra endomorphism of

$$
\mathbb Z[X_x\mid x:\operatorname{Letter}(D,n)]
$$

determined by the following substitution on variables. If $x=(\tau,i,b)$ has row $(\tau,i)$, then

$$
X_x\longmapsto X_x+t\,X_{\operatorname{letter}(\tau,j,b,h)},
$$

where $h:j<D.\operatorname{mult}(\tau)$ is deduced from the proof $i<D.\operatorname{mult}(\tau)$ carried by $x$ and from $j<i$. If the row of $x$ is not $(\tau,i)$, then $X_x$ is fixed. Thus `rowAdd` adds $t$ times the row-$j$ variable (with the same $b$ and same $\tau$) to the row-$i$ variable. The parameters $D,n$ are implicit; $\tau,j,i,h_{ji},t$ are explicit.

## D20. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.FF`

For fixed $D,n,H$ and a function

$$
a:(E\to\mathbb C)\times\mathbb N\longrightarrow\mathbb N,
$$

the definition $\operatorname{FF}(a)$ is the $\mathbb Z$-submodule of

$$
\mathbb Z[X_x\mid x:\operatorname{Letter}(D,n)]
$$

consisting of polynomials satisfying the following three conditions simultaneously.

1. For every embedding $\tau:E\to\mathbb C$ with $\tau(H.rt)=H.rt0$, every $i,i':\mathbb N$ with
   

$$
i<D.\operatorname{mult}(\tau),\qquad
   i'<D.\operatorname{mult}(\operatorname{conjEmb}(\tau)),
$$

   the polynomial lies in the kernel of
   

$$
\operatorname{harmOp}(\tau,i,i',h_i,h_{i'}).
$$

   Thus it is annihilated by all these harmonic operators.

2. For every row $r:(E\to\mathbb C)\times\mathbb N$, the polynomial lies in the weighted homogeneous submodule for the weight function $\operatorname{rowWt}(r,\cdot)$ and degree $a(r)$. Equivalently, its total degree in the variables belonging to row $r$ is exactly $a(r)$, for every row $r$.

3. For every $\tau:E\to\mathbb C$, every $j,i:\mathbb N$ with $j<i$, and every $t:\mathbb Z$, the polynomial lies in the kernel of
   

$$
\operatorname{rowAdd}(\tau,j,i,h,t)-\operatorname{id}.
$$

   Equivalently, it is fixed by every such row-addition substitution.

The parameters $D,n$ are implicit; the weight function $a$ is explicit.
