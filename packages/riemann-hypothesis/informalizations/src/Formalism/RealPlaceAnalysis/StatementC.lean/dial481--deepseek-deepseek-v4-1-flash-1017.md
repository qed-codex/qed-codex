---
module: "src/Formalism/RealPlaceAnalysis/StatementC.lean"
declarations: ["Formalism.REAL.cyc", "Formalism.REAL.chamber", "Formalism.REAL.DegVand"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1906fac81d66b7948efb8a6e073b07e307e5861912e115d24967acd532ebae36", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 2, "verified": 3, "wrong": 2}
---

# Setting

The module is contained in the namespace `Formalism.REAL`, opens the finite-set namespace `Finset`, and lies inside a `noncomputable` section. Its declarations are definitions; there are no theorems or instances in this module.

In `Formalism.REAL.cyc`, the type $V$ is universe-polymorphic, i.e. it may lie in any universe. In `Formalism.REAL.CasHW`, `Formalism.REAL.CasCyc`, and `Formalism.REAL.CharId`, the quantified type $V$ is required to lie in `Type` (universe $0$), not an arbitrary universe. In those three propositions, $V$ is equipped with an additive commutative group structure and a complex module structure.

Throughout, `Module.End ℂ V` denotes the type of complex-linear endomorphisms of $V$. Finite sums and products are over `Finset.univ` or `Finset.range` as indicated.

---

## D1. `Formalism.REAL.cyc`

This defines, for an implicit type $V$ in any universe with an additive commutative group structure and a complex module structure, an implicit natural number $n$, an explicit family

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{End}_{\mathbb C}(V),
$$

and an explicit vector $v \in V$, a complex submodule

$$
\mathrm{cyc}(E,v) \subseteq V.
$$

It is the infimum, in the lattice of complex submodules of $V$, of the set of all complex submodules $W \subseteq V$ satisfying:

1. $v \in W$;
2. for every $a,b : \mathrm{Fin}\,n$ and every $x \in W$, one has $E_{a b}(x) \in W$.

Equivalently, it is the smallest complex submodule of $V$ containing $v$ and stable under every endomorphism $E_{a b}$.

---

## D2. `Formalism.REAL.cval`

This defines, for an implicit natural number $n$ and an explicit function

$$
\nu : \mathrm{Fin}\,n \to \mathbb C,
$$

a complex number $\mathrm{cval}(\nu)$, namely

$$
\sum_{a : \mathrm{Fin}\,n} \nu(a)^2
+
\sum_{a : \mathrm{Fin}\,n}
\sum_{\substack{b : \mathrm{Fin}\,n \\ a<b}}
\bigl(\nu(a)-\nu(b)\bigr).
$$

Thus the second sum is over all ordered pairs $(a,b)$ with $a<b$ in the usual order on $\mathrm{Fin}\,n$.

---

## D3. `Formalism.REAL.chamber`

This defines, for an implicit natural number $n$ and an explicit function

$$
G : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathbb Z,
$$

a set of integer-valued functions on $\mathrm{Fin}\,n$:

$$
\mathrm{chamber}(G)
\subseteq \{\, m : \mathrm{Fin}\,n \to \mathbb Z \,\}.
$$

It consists exactly of those $m$ such that for every $a,b : \mathrm{Fin}\,n$, if $a<b$, then

$$
G(a,b) \le m(a)-m(b).
$$

---

## D4. `Formalism.REAL.CasHW`

This is a proposition with no external parameters. It asserts the following.

For every type $V$ in `Type` (universe $0$), with an additive commutative group structure and a complex module structure, for every natural number $n$, every family

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{End}_{\mathbb C}(V),
$$

every function $\nu : \mathrm{Fin}\,n \to \mathbb C$, and every $v \in V$, if:

1. $E$ satisfies `Formalism.REAL.GlRel`;
2. $(E,\nu,v)$ satisfies `Formalism.REAL.IsHW`;

then

$$
\mathrm{Cas}(E)(v) = \mathrm{cval}(\nu)\cdot v.
$$

Here $\mathrm{Cas}(E)$ is the endomorphism from the reference material

$$
\sum_{a}\sum_{b} E_{a b} E_{b a},
$$

applied to $v$, and scalar multiplication is complex scalar multiplication on $V$.

---

## D5. `Formalism.REAL.CasCyc`

This is a proposition with no external parameters. It asserts the following.

For every type $V$ in `Type` (universe $0$), with an additive commutative group structure and a complex module structure, for every natural number $n$, every family

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{End}_{\mathbb C}(V),
$$

every $\nu : \mathrm{Fin}\,n \to \mathbb C$, and every $v \in V$, if:

1. $E$ satisfies `Formalism.REAL.GlRel`;
2. $(E,\nu,v)$ satisfies `Formalism.REAL.IsHW`;

then for every vector $x$ in the cyclic submodule $\mathrm{cyc}(E,v)$ defined in D1,

$$
\mathrm{Cas}(E)(x) = \mathrm{cval}(\nu)\cdot x.
$$

Again, $\mathrm{Cas}(E)$ is the Casimir endomorphism from the reference material, and the scalar is complex scalar multiplication.

---

## D6. `Formalism.REAL.CharId`

This is a proposition with no external parameters. It asserts the following.

For every type $V$ in `Type` (universe $0$), with an additive commutative group structure and a complex module structure, for every natural number $n$, every family

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{End}_{\mathbb C}(V),
$$

every $\nu : \mathrm{Fin}\,n \to \mathbb C$, and every $v \in V$, if:

1. $E$ satisfies `Formalism.REAL.GlRel`;
2. $(E,\nu,v)$ satisfies `Formalism.REAL.IsHW`;

then for every $x$ in the cyclic submodule $\mathrm{cyc}(E,v)$, and for every $a,b : \mathrm{Fin}\,n$,

$$
\sum_{i=0}^{n}
\left([X^i]\prod_{s : \mathrm{Fin}\,n}\bigl(X-\mathrm{lsh}(\nu)(s)\bigr)\right)
\cdot \mathrm{epow}(E,i,a,b)(x)
=0.
$$

Here:

- $\mathrm{lsh}(\nu)$ is the function from the reference material;
- $[X^i]P$ denotes the coefficient of $X^i$ in the polynomial $P$;
- the product is over all $s : \mathrm{Fin}\,n$;
- $\mathrm{epow}(E,i,a,b)$ is the $(a,b)$-entry of the $i$-th power of $E$ as defined in the reference material, hence an endomorphism of $V$;
- the sum is taken in $V$, with complex scalar multiplication on each term.

The sum is indexed by all natural numbers $i$ in `range (n+1)`, i.e. $i=0,1,\dots,n$.

---

## D7. `Formalism.REAL.DegVand`

This is a proposition with no external parameters. It asserts the following.

For every natural number $n$, every complex number $c$, every integer-valued matrix

$$
G : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathbb Z,
$$

and every function

$$
f : (\mathrm{Fin}\,n \to \mathbb Z) \to \mathbb C,
$$

suppose the following two hypotheses hold.

1. For every $a,b : \mathrm{Fin}\,n$, if $a<b$, then
   

$$
1 \le G(a,b).
$$

2. For every $m : \mathrm{Fin}\,n \to \mathbb Z$ and every $s : \mathrm{Fin}\,n$, if
   

$$
m \in \mathrm{chamber}(G)
   \quad\text{and}\quad
   m - e_s \in \mathrm{chamber}(G),
$$

   where $e_s = \mathrm{Pi.single}(s,1)$ is the integer-valued function equal to $1$ at $s$ and $0$ elsewhere, then
   

$$
f(m-e_s)
   =
   \mathrm{Dfac}\bigl(c+m,\,s\bigr)\, f(m),
$$

   where $c+m$ denotes the function
   

$$
a \mapsto c+(m(a):\mathbb C).
$$

Under these hypotheses, for every $m,m' : \mathrm{Fin}\,n \to \mathbb Z$, if both $m$ and $m'$ lie in $\mathrm{chamber}(G)$, then

$$
f(m)\cdot \mathrm{vand}(c+m')
=
f(m')\cdot \mathrm{vand}(c+m),
$$

where $c+m$ and $c+m'$ denote the complex-valued functions

$$
a \mapsto c+(m(a):\mathbb C),
\qquad
a \mapsto c+(m'(a):\mathbb C),
$$

and $\mathrm{Dfac}$ and $\mathrm{vand}$ are the functions from the reference material.
