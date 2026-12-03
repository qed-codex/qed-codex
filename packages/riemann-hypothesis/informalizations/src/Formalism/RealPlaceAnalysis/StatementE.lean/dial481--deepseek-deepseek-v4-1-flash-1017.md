---
module: "src/Formalism/RealPlaceAnalysis/StatementE.lean"
declarations: ["Formalism.REAL.Tm", "Formalism.REAL.qminor", "Formalism.REAL.qdet", "Formalism.REAL.RTT", "Formalism.REAL.QSkewRow", "Formalism.REAL.QSkewCol", "Formalism.REAL.QDetCentral", "Formalism.REAL.QDetHW"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6b5a0d6ba90e56f4196f94184d5cf9754e7cabbc010c4ad1019b445775350b89", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 1, "verified": 8, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, opens `Finset`, and lies in a `noncomputable` section; all declarations below are noncomputable definitions. There are no ambient free variables. The symbol $\mathbb C$ denotes the complex numbers, and $\mathrm{Fin}(n)$ denotes the finite type of natural numbers less than $n$.

In D1–D3, the ring $A$ is a type in an arbitrary universe, equipped with a ring structure and a $\mathbb C$-algebra structure. In D4–D7 and D9, the quantified type $A$ is explicitly in `Type` (universe 0), not an arbitrary universe; in D8 the quantified type $V$ is also in `Type` (universe 0). The ring $A$ is not assumed commutative. Finite sums and products are taken in the indicated order; in particular, products in $A$ are ordered. The map $\mathbb C\to A$ is the algebra structure map, written `algebraMap` in the source. The symbol $\operatorname{sign}(\sigma)$ denotes the integer sign of a permutation, cast into $A$.

No theorem or instance declarations occur in the module; D1–D9 are all definitions. D4–D9 are closed propositions, with all variables bound inside the definition.

---

## D1. `Formalism.REAL.Tm`

For an arbitrary-universe type $A$ with a ring structure and a $\mathbb C$-algebra structure, an implicit natural number $n$, an explicit matrix $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, an explicit complex number $u$, and explicit indices $a,b:\mathrm{Fin}(n)$, the definition is

$$
\operatorname{Tm}(E,u,a,b)
=
\begin{cases}
\operatorname{algebraMap}_{\mathbb C\to A}(u)+E(a,b), & a=b,\\
0+E(a,b), & a\neq b.
\end{cases}
$$

Equivalently,

$$
\operatorname{Tm}(E,u,a,b)
=
\bigl(\text{if }a=b\text{ then }\operatorname{algebraMap}(u)\text{ else }0\bigr)+E(a,b).
$$

The parameters $A$, the ring and algebra structures, and $n$ are implicit; $E,u,a,b$ are explicit.

---

## D2. `Formalism.REAL.qminor`

For an arbitrary-universe type $A$ with a ring structure and a $\mathbb C$-algebra structure, implicit natural numbers $n,t$, an explicit matrix $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, explicit row and column maps

$$
a,b:\mathrm{Fin}(t)\to\mathrm{Fin}(n),
$$

and an explicit complex number $u$, the definition is

$$
\operatorname{qminor}(E,a,b,u)
=
\sum_{\sigma\in \operatorname{Perm}(\mathrm{Fin}(t))}
\left(\operatorname{sign}(\sigma)\right)_A
\prod_{k=0}^{t-1}
\operatorname{Tm}\!\left(E,\,u-k,\,a(\sigma(k)),\,b(k)\right).
$$

Here $\left(\operatorname{sign}(\sigma)\right)_A$ is the integer sign of $\sigma$ cast into $A$. The product is the ordered product over $k:\mathrm{Fin}(t)$ in increasing order $0,1,\dots,t-1$, where $k$ is viewed as a complex number in $u-k$. There are no injectivity or size assumptions on $a,b$. The parameters $A,n,t$ and typeclass assumptions are implicit; $E,a,b,u$ are explicit.

---

## D3. `Formalism.REAL.qdet`

For an arbitrary-universe type $A$ with a ring structure and a $\mathbb C$-algebra structure, an implicit natural number $n$, an explicit matrix $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, and an explicit complex number $u$, the definition is

$$
\operatorname{qdet}(E,u)=\operatorname{qminor}(E,\operatorname{id},\operatorname{id},u),
$$

where $\operatorname{id}:\mathrm{Fin}(n)\to\mathrm{Fin}(n)$ is the identity map.

Explicitly, this is the sum over permutations $\sigma$ of $\mathrm{Fin}(n)$ of

$$
\operatorname{sign}(\sigma)_A
\prod_{k=0}^{n-1}
\operatorname{Tm}\!\left(E,\,u-k,\,\sigma(k),\,k\right).
$$

The parameters $A$ and $n$ are implicit; $E,u$ are explicit.

---

## D4. `Formalism.REAL.RTT`

`Formalism.REAL.RTT` is a closed proposition with no explicit parameters. It states:

For every type $A$ in universe 0 with a ring structure and a $\mathbb C$-algebra structure, every natural number $n$, every matrix $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$ satisfying `Formalism.REAL.GlRel E`, every complex numbers $x,y$, and every $a,b,c,d:\mathrm{Fin}(n)$,

$$
\operatorname{algebraMap}(x-y)\,
\Bigl(
\operatorname{Tm}(E,x,a,b)\operatorname{Tm}(E,y,c,d)
-
\operatorname{Tm}(E,y,c,d)\operatorname{Tm}(E,x,a,b)
\Bigr)
=
\operatorname{Tm}(E,x,c,b)\operatorname{Tm}(E,y,a,d)
-
\operatorname{Tm}(E,y,c,b)\operatorname{Tm}(E,x,a,d).
$$

The equality is in $A$. The hypothesis `Formalism.REAL.GlRel E` is the reference property from the surrounding development.

---

## D5. `Formalism.REAL.QSkewRow`

`Formalism.REAL.QSkewRow` is a closed proposition with no explicit parameters. It states:

For every type $A$ in universe 0 with a ring structure and a $\mathbb C$-algebra structure, every natural numbers $n,t$, every matrix $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, every row and column maps

$$
a,b:\mathrm{Fin}(t)\to\mathrm{Fin}(n),
$$

every permutation $\tau\in\operatorname{Perm}(\mathrm{Fin}(t))$, and every complex number $u$,

$$
\operatorname{qminor}(E,\,a\circ \tau,\,b,\,u)
=
\left(\operatorname{sign}(\tau)\right)_A
\operatorname{qminor}(E,a,b,u).
$$

There is no `GlRel` hypothesis in this definition. Here $a\circ\tau$ means the row map $k\mapsto a(\tau(k))$.

---

## D6. `Formalism.REAL.QSkewCol`

`Formalism.REAL.QSkewCol` is a closed proposition with no explicit parameters. It states:

For every type $A$ in universe 0 with a ring structure and a $\mathbb C$-algebra structure, every natural numbers $n,t$, and every matrix $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, if `Formalism.REAL.GlRel E` holds, then for every row and column maps

$$
a,b:\mathrm{Fin}(t)\to\mathrm{Fin}(n),
$$

every permutation $\tau\in\operatorname{Perm}(\mathrm{Fin}(t))$, and every complex number $u$,

$$
\operatorname{qminor}(E,\,a,\,b\circ \tau,\,u)
=
\left(\operatorname{sign}(\tau)\right)_A
\operatorname{qminor}(E,a,b,u).
$$

Here $b\circ\tau$ means the column map $k\mapsto b(\tau(k))$. The `GlRel E` hypothesis occurs before $a,b,\tau,u$.

---

## D7. `Formalism.REAL.QDetCentral`

`Formalism.REAL.QDetCentral` is a closed proposition with no explicit parameters. It states:

For every type $A$ in universe 0 with a ring structure and a $\mathbb C$-algebra structure, every natural number $n$, and every matrix $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, if `Formalism.REAL.GlRel E` holds, then for every complex number $u$ and every $c,d:\mathrm{Fin}(n)$,

$$
\operatorname{qdet}(E,u)\,E(c,d)
=
E(c,d)\,\operatorname{qdet}(E,u).
$$

The equality is in $A$.

---

## D8. `Formalism.REAL.QDetHW`

`Formalism.REAL.QDetHW` is a closed proposition with no explicit parameters. It states:

For every type $V$ in universe 0 with an additive commutative group structure and a $\mathbb C$-module structure, every natural number $n$, every family

$$
E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to \operatorname{End}_{\mathbb C}(V),
$$

every weight vector $\nu:\mathrm{Fin}(n)\to\mathbb C$, and every $v\in V$, if `Formalism.REAL.GlRel E` holds and `Formalism.REAL.IsHW E ν v` holds, then for every complex number $u$,

$$
\bigl(\operatorname{qdet}(E,u)\bigr)(v)
=
\left(\prod_{k\in\mathrm{Fin}(n)} \bigl(u-k+\nu(k)\bigr)\right)\bullet v.
$$

Here $\operatorname{qdet}(E,u)$ is an element of $\operatorname{End}_{\mathbb C}(V)$, so it acts on $v$. The product is a product of complex numbers, with $k$ viewed as a complex number; the result multiplies $v$ by complex scalar multiplication. The hypotheses `GlRel E` and `IsHW E ν v` are the reference properties from the surrounding development.

---

## D9. `Formalism.REAL.QComatrix`

`Formalism.REAL.QComatrix` is a closed proposition with no explicit parameters. It states:

For every type $A$ in universe 0 with a ring structure and a $\mathbb C$-algebra structure, every natural number $m$, and every matrix

$$
E:\mathrm{Fin}(m+1)\to\mathrm{Fin}(m+1)\to A,
$$

if `Formalism.REAL.GlRel E` holds, then for every complex number $u$ and every $i,l:\mathrm{Fin}(m+1)$,

$$
\sum_{j\in\mathrm{Fin}(m+1)}
(-1)^{i+j}_A\,
\operatorname{qminor}\!\left(E,\,
\operatorname{Fin.succAbove}(j),\,
\operatorname{Fin.succAbove}(i),\,u\right)
\operatorname{Tm}\!\left(E,\,u-m,\,j,\,l\right)
=
\begin{cases}
\operatorname{qdet}(E,u), & i=l,\\
0, & i\neq l.
\end{cases}
$$

Here $(-1)^{i+j}_A$ means $(-1)^{(i:\mathbb N)+(j:\mathbb N)}$ cast into $A$. The maps

$$
\operatorname{Fin.succAbove}(j),\ \operatorname{Fin.succAbove}(i)
$$

are the increasing embeddings $\mathrm{Fin}(m)\to\mathrm{Fin}(m+1)$ obtained by omitting $j$ and $i$, respectively. Thus the `qminor` in the sum is used with size parameter $t=m$, row map omitting $j$, and column map omitting $i$. The final factor is $\operatorname{Tm}(E,u-m,j,l)$, where $m$ is viewed as a complex number.
