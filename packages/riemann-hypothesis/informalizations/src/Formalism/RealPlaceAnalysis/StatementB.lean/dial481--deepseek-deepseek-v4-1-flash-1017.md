---
module: "src/Formalism/RealPlaceAnalysis/StatementB.lean"
declarations: ["Formalism.REAL.epow", "Formalism.REAL.etr", "Formalism.REAL.IsHW", "Formalism.REAL.lsh", "Formalism.REAL.EpowCov", "Formalism.REAL.EtrCentral", "Formalism.REAL.UpperKill"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "35967e711b98005fd464e7a6e67783e7abc38ad0f298df6552436a0a69a93a9d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 5, "verified": 7, "wrong": 4}
---

# Setting

The module is in the namespace `Formalism.REAL`, opens `Finset`, and lies inside a noncomputable section. There are no ambient variables declared once for all; each declaration introduces its own parameters. Finite sums and products use the universal finite set of the indicated finite type unless another finite set is specified. When a type parameter is written `Type*`, it is universe-polymorphic. When a type parameter is written `Type` inside a proposition below, it is a type in `Type` (that is, Type 0), not an arbitrary universe. Typeclass assumptions such as ring structure, additive commutative group structure, and complex module structure are implicit instance arguments. There are no theorem or instance declarations in this module; D8–D16 are nullary definitions whose values are propositions.

## D1. `Formalism.REAL.epow`

The definition has implicit parameters $A$ (a universe-polymorphic type), a ring structure on $A$, and $n:\mathbb N$. Its explicit parameter is

$$
E:\mathrm{Fin}(n)\to \mathrm{Fin}(n)\to A.
$$

It defines a recursively specified function from $\mathbb N$ to $n\times n$ matrices over $A$. For $k=0$, the $(a,b)$-entry is $1$ if $a=b$ and $0$ otherwise. For $k+1$, the $(a,b)$-entry is

$$
\sum_{c\in \mathrm{Fin}(n)} \operatorname{epow}(E,k,a,c)\cdot E_{c b},
$$

with multiplication in the ring $A$. Thus the recursion multiplies on the right by $E$. The natural number and the two indices are explicit arguments of the resulting function.

## D2. `Formalism.REAL.etr`

The definition has implicit parameters $A$ (universe-polymorphic), a ring structure on $A$, and $n:\mathbb N$. Its explicit parameters are $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$ and $k:\mathbb N$. It defines

$$
\operatorname{etr}(E,k)=\sum_{a\in \mathrm{Fin}(n)} \operatorname{epow}(E,k,a,a),
$$

the sum of the diagonal entries of the $k$-th power of $E$, as an element of $A$.

## D3. `Formalism.REAL.IsHW`

The definition has implicit parameters $V$ (universe-polymorphic), an additive commutative group structure on $V$, a complex module structure on $V$, and $n:\mathbb N$. Its explicit parameters are

$$
E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to \operatorname{End}_{\mathbb C}(V),
\quad
\nu:\mathrm{Fin}(n)\to\mathbb C,
\quad
v:V.
$$

It defines the proposition $\operatorname{IsHW}(E,\nu,v)$ to mean the conjunction of:
1. for every $a\in\mathrm{Fin}(n)$,
   

$$
E_{a a} v = \nu(a)\bullet v;
$$

2. for every $a,b\in\mathrm{Fin}(n)$, if $a<b$, then
   

$$
E_{a b} v = 0.
$$

Here $\bullet$ is the complex scalar action on $V$, and $a<b$ is the order on $\mathrm{Fin}(n)$.

## D4. `Formalism.REAL.lsh`

The definition has implicit parameter $n:\mathbb N$ and explicit parameter $\nu:\mathrm{Fin}(n)\to\mathbb C$. It defines the function

$$
\operatorname{lsh}(\nu):\mathrm{Fin}(n)\to\mathbb C
$$

by

$$
\operatorname{lsh}(\nu)(a)
=
\nu(a)+\bigl((n:\mathbb C)-1-(a:\mathbb C)\bigr).
$$

The natural numbers $n$ and $a$ are coerced to complex numbers in the displayed expression.

## D5. `Formalism.REAL.Amat`

The definition has implicit parameter $n:\mathbb N$ and explicit parameter $l:\mathrm{Fin}(n)\to\mathbb C$. It defines the complex $n\times n$ matrix $\operatorname{Amat}(l)$ whose $(a,b)$-entry is

$$
\begin{cases}
l(a), & a=b,\\
-1, & a\ne b \text{ and } a<b,\\
0, & \text{otherwise}.
\end{cases}
$$

Equivalently, the diagonal entries are $l(a)$, every entry strictly above the diagonal is $-1$, and every entry strictly below the diagonal is $0$.

## D6. `Formalism.REAL.Dfac`

The definition has implicit parameter $n:\mathbb N$ and explicit parameters $l:\mathrm{Fin}(n)\to\mathbb C$ and $s:\mathrm{Fin}(n)$. It defines

$$
\operatorname{Dfac}(l,s)
=
\prod_{a\in \mathrm{Fin}(n)\setminus\{s\}}
\frac{l(s)-l(a)-1}{l(s)-l(a)}.
$$

The product is over all indices except $s$, and division is in $\mathbb C$. No injectivity or nonzero-denominator hypothesis is part of the definition.

## D7. `Formalism.REAL.vand`

The definition has implicit parameter $n:\mathbb N$ and explicit parameter $l:\mathrm{Fin}(n)\to\mathbb C$. It defines

$$
\operatorname{vand}(l)
=
\prod_{a\in\mathrm{Fin}(n)}
\prod_{\substack{b\in\mathrm{Fin}(n)\\ a<b}}
\bigl(l(a)-l(b)\bigr).
$$

This is the product over all ordered pairs $a<b$ of the differences $l(a)-l(b)$, as a complex number.

## D8. `Formalism.REAL.EpowCov`

This is a nullary definition whose value is the following proposition. For every type $A$ in `Type`, every ring structure on $A$, every $n:\mathbb N$, and every

$$
E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A,
$$

if $\operatorname{GlRel}(E)$ holds, then for every $k:\mathbb N$ and every $a,b,c,d\in\mathrm{Fin}(n)$,

$$
E_{c d}\operatorname{epow}(E,k,a,b)
-
\operatorname{epow}(E,k,a,b)E_{c d}
=
\begin{cases}
\operatorname{epow}(E,k,c,b), & d=a,\\
0, & d\ne a,
\end{cases}
-
\begin{cases}
\operatorname{epow}(E,k,a,d), & b=c,\\
0, & b\ne c.
\end{cases}
$$

All operations are in the ring $A$. In the quantified proposition, $A,n,E,k,a,b,c,d$ are explicit universal binders, while the ring structure is an implicit instance.

## D9. `Formalism.REAL.EtrCentral`

This is a nullary definition whose value is the following proposition. For every type $A$ in `Type`, every ring structure on $A$, every $n:\mathbb N$, and every

$$
E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A,
$$

if $\operatorname{GlRel}(E)$ holds, then for every $k:\mathbb N$ and every $c,d\in\mathrm{Fin}(n)$,

$$
\operatorname{etr}(E,k)\cdot E_{c d}
=
E_{c d}\cdot \operatorname{etr}(E,k).
$$

Thus the trace of every power of $E$ commutes with every entry of $E$. All variables in the quantifier are explicit except the ring instance.

## D10. `Formalism.REAL.UpperKill`

This is a nullary definition whose value is the following proposition. For every type $V$ in `Type`, every additive commutative group structure and complex module structure on $V$, every $n:\mathbb N$, every

$$
E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V),
$$

every $\nu:\mathrm{Fin}(n)\to\mathbb C$, and every $v:V$, if $\operatorname{GlRel}(E)$ and $\operatorname{IsHW}(E,\nu,v)$ hold, then for every $k:\mathbb N$ and every $a,b\in\mathrm{Fin}(n)$, if $a<b$, then

$$
\operatorname{epow}(E,k,a,b)\,v = 0.
$$

The equality is in $V$. The variables $V,n,E,\nu,v,k,a,b$ are explicit universal binders, while the additive group and module structures are implicit instances.

## D11. `Formalism.REAL.HWDiag`

This is a nullary definition whose value is the following proposition. For every type $V$ in `Type`, every additive commutative group structure and complex module structure on $V$, every $n:\mathbb N$, every

$$
E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V),
$$

every $\nu:\mathrm{Fin}(n)\to\mathbb C$, and every $v:V$, if $\operatorname{GlRel}(E)$ and $\operatorname{IsHW}(E,\nu,v)$ hold, then for every $k:\mathbb N$ and every $a\in\mathrm{Fin}(n)$,

$$
\operatorname{epow}(E,k+1,a,a)\,v
=
\operatorname{lsh}(\nu)(a)\bullet \operatorname{epow}(E,k,a,a)\,v
-
\sum_{\substack{b\in\mathrm{Fin}(n)\\ a<b}}
\operatorname{epow}(E,k,b,b)\,v.
$$

The sum is over all $b$ with $a<b$, and the equality is in $V$. All displayed variables are explicit universal binders except the group and module instances.

## D12. `Formalism.REAL.DiagChar`

This is a nullary definition whose value is the following proposition. For every type $V$ in `Type`, every additive commutative group structure and complex module structure on $V$, every $n:\mathbb N$, every

$$
E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V),
$$

every $\nu:\mathrm{Fin}(n)\to\mathbb C$, and every $v:V$, if $\operatorname{GlRel}(E)$ and $\operatorname{IsHW}(E,\nu,v)$ hold, then for every $a\in\mathrm{Fin}(n)$,

$$
\sum_{i=0}^{n}
c_i\bullet \operatorname{epow}(E,i,a,a)\,v
=
0,
$$

where

$$
P(X)=\prod_{s\in\mathrm{Fin}(n)}\bigl(X-\operatorname{lsh}(\nu)(s)\bigr)
\in \mathbb C[X],
$$

and $c_i$ is the coefficient of $X^i$ in $P(X)$. The sum is over $i\in\{0,1,\dots,n\}$, the scalar action is the complex action on $V$, and the equality is in $V$. All displayed variables are explicit universal binders except the group and module instances.

## D13. `Formalism.REAL.PPGen`

This is a nullary definition whose value is the following proposition. For every $n:\mathbb N$, every $l:\mathrm{Fin}(n)\to\mathbb C$, and every $u:\mathbb C$, if for every $a\in\mathrm{Fin}(n)$ one has $u\ne l(a)$, then

$$
\sum_{a,b\in\mathrm{Fin}(n)}
\bigl((uI-\operatorname{Amat}(l))^{-1}\bigr)_{a b}
=
1-\prod_{a\in\mathrm{Fin}(n)}
\frac{u-l(a)-1}{u-l(a)}.
$$

Here $I$ is the identity $n\times n$ complex matrix, $uI$ is the scalar multiple of $I$ by $u$, the inverse is the matrix inverse over $\mathbb C$, and the left sum is over all entries of that inverse matrix. The equality is in $\mathbb C$. All displayed variables are explicit universal binders.

## D14. `Formalism.REAL.DsVand`

This is a nullary definition whose value is the following proposition. For every $n:\mathbb N$ and every $l:\mathrm{Fin}(n)\to\mathbb C$, if $l$ is injective, then for every $s\in\mathrm{Fin}(n)$,

$$
\operatorname{Dfac}(l,s)
=
\frac{\operatorname{vand}(l-e_s)}{\operatorname{vand}(l)},
$$

where $e_s:\mathrm{Fin}(n)\to\mathbb C$ is the function with $e_s(s)=1$ and $e_s(a)=0$ for $a\ne s$, and $l-e_s$ is pointwise subtraction. The equality is in $\mathbb C$. All displayed variables are explicit universal binders.

## D15. `Formalism.REAL.DsSum`

This is a nullary definition whose value is the following proposition. For every $n:\mathbb N$ and every $l:\mathrm{Fin}(n)\to\mathbb C$, if $l$ is injective, then

$$
\sum_{s\in\mathrm{Fin}(n)} \operatorname{Dfac}(l,s)
=
(n:\mathbb C).
$$

The sum is over all indices $s$, and the equality is in $\mathbb C$. All displayed variables are explicit universal binders.

## D16. `Formalism.REAL.TrPowHW`

This is a nullary definition whose value is the following proposition. For every type $V$ in `Type`, every additive commutative group structure and complex module structure on $V$, every $n:\mathbb N$, every

$$
E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V),
$$

every $\nu:\mathrm{Fin}(n)\to\mathbb C$, and every $v:V$, if $\operatorname{GlRel}(E)$, $\operatorname{IsHW}(E,\nu,v)$, and the function $\operatorname{lsh}(\nu)$ is injective, then for every $k:\mathbb N$,

$$
\operatorname{etr}(E,k)\bullet v
=
\left(
\sum_{s\in\mathrm{Fin}(n)}
\operatorname{Dfac}(\operatorname{lsh}(\nu),s)\,
\bigl(\operatorname{lsh}(\nu)(s)\bigr)^k
\right)\bullet v.
$$

On the left, the scalar $\operatorname{etr}(E,k)\in\mathbb C$ acts on $v$; on the right, the complex sum is the scalar acting on $v$. The equality is in $V$. All displayed variables are explicit universal binders except the group and module instances.
