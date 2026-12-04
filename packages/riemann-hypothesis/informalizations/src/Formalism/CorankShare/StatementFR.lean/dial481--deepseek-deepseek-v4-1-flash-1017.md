---
module: "src/Formalism/CorankShare/StatementFR.lean"
declarations: ["Formalism.CorankShareLayerCake.FR.CorankShare", "Formalism.CorankShareLayerCake.FR.LayerCake", "Formalism.CorankShareLayerCake.FR.FrameLast"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2c29a6f10bffd704f403f5553151cefa64581c66709b5c4f7b13d298f5d35643", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 3, "verified": 3, "wrong": 1}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.CorankShareLayerCake.FR`. It opens `Finset`, `Module`, and `LinearMap`. There are no ambient variables shared by all declarations; each declaration introduces its own variables and typeclass assumptions.

In D1–D3, the type parameters are universe-polymorphic (`Type*`). In D5, the quantified types $\iota$, $V_i$, and $H$ are in `Type` (universe 0), not arbitrary universes. In D4, D6, and D7, the only types involved are $\mathbb N$, $\mathbb R$, and the finite index types $\mathrm{Fin}(R)$, $\mathrm{Fin}(D)$, which lie in `Type`.

Throughout, $\operatorname{finrank}_{\mathbb C}$ denotes complex dimension, $\operatorname{tr}$ denotes the $\mathbb C$-linear trace, $\operatorname{adj}$ denotes the Hilbert adjoint, $\sqrt{\phantom{x}}$ denotes real square root, and $\log$ denotes the natural logarithm. Cardinalities of finite sets are coerced to real numbers when they occur in real inequalities. The finite set `univ` means the full finite index set, and `filter` means the subset satisfying the stated inequality. The measure used for interval integration is Lebesgue measure.

All seven declarations are definitions. D4–D7 define propositions.

---

## D1. `Formalism.CorankShareLayerCake.FR.hs2`

Let $E$ and $F$ be types in arbitrary universes. Assume $E$ and $F$ are normed additive commutative groups, inner product spaces over $\mathbb C$, and finite-dimensional over $\mathbb C$. The type parameters $E,F$ are implicit; the typeclass assumptions are instance-implicit.

For the explicit $\mathbb C$-linear map

$$
A : E \to_{\mathbb C} F,
$$

`hs2 A` is the real number

$$
\operatorname{Re}\operatorname{tr}_{E}\bigl(\operatorname{adj}(A)\circ A\bigr).
$$

Here $\operatorname{adj}(A) : F \to_{\mathbb C} E$ is the Hilbert adjoint of $A$, and $\operatorname{adj}(A)\circ A$ is an endomorphism of $E$. The trace is taken over $\mathbb C$, and then its real part is taken.

---

## D2. `Formalism.CorankShareLayerCake.FR.frK`

Let $V$ and $H$ be types in arbitrary universes. Assume $V$ and $H$ are normed additive commutative groups, inner product spaces over $\mathbb C$, and finite-dimensional over $\mathbb C$. The type parameters $V,H$ are implicit; the typeclass assumptions are instance-implicit.

For explicit parameters $c:\mathbb R$ and

$$
B : V \to_{\mathbb C} H,
$$

`frK c B` is the $\mathbb C$-linear endomorphism

$$
V \to_{\mathbb C} V
$$

defined by

$$
(c)_{\mathbb C}\cdot \bigl(\operatorname{adj}(B)\circ B\bigr).
$$

Here $c$ is regarded as a complex scalar, and the scalar multiplication is on the space of $\mathbb C$-linear endomorphisms of $V$. No positivity or other condition on $c$ is imposed.

---

## D3. `Formalism.CorankShareLayerCake.FR.frQ`

Let $\iota$ be a type in an arbitrary universe with a finite type structure. Let $V$ be a family of types over $\iota$, each in an arbitrary universe, and assume that for every $i:\iota$, the type $V_i$ is a normed additive commutative group, an inner product space over $\mathbb C$, and finite-dimensional over $\mathbb C$. Let $H$ be a type in an arbitrary universe, also a normed additive commutative group, an inner product space over $\mathbb C$, and finite-dimensional over $\mathbb C$.

The type parameter $\iota$ and the family $V$ are implicit; the typeclass assumptions are instance-implicit. The parameters

$$
c : \iota \to \mathbb R,
\qquad
B : \prod_{i:\iota} (V_i \to_{\mathbb C} H)
$$

are explicit.

`frQ c B` is the $\mathbb C$-linear endomorphism

$$
H \to_{\mathbb C} H
$$

defined by the finite sum

$$
\sum_{i:\iota} (c_i)_{\mathbb C}\cdot
\bigl(B_i\circ \operatorname{adj}(B_i)\bigr).
$$

Each term maps $H$ to $V_i$ via $\operatorname{adj}(B_i)$, then back to $H$ via $B_i$. No positivity or other condition on the family $c$ is imposed.

---

## D4. `Formalism.CorankShareLayerCake.FR.CorankShare`

`CorankShare` is the proposition stating the following.

For every natural number $R$, every function $x:\mathrm{Fin}(R)\to\mathbb R$, and every $s,u,\tau:\mathbb R$, if

1. $0<u$,
2. $0\le \tau$,
3. $R\cdot s \le \sum_{j\in \mathrm{Fin}(R)} x_j$, where $R$ is viewed as a real number,
4. $x_j\le s+u$ for every $j\in \mathrm{Fin}(R)$,

then

$$
\left|\{\,j\in \mathrm{Fin}(R) : x_j < s-\tau\,\}\right|_{\mathbb R}
\le
R\cdot \frac{u}{u+\tau}.
$$

Here the left-hand side is the cardinality of the indicated finite subset, coerced to a real number, and $R$ on the right-hand side is again viewed as a real number. The inequality inside the filtered set is strict: $x_j<s-\tau$.

---

## D5. `Formalism.CorankShareLayerCake.FR.FrameLA`

`FrameLA` is the proposition stating the following.

For every type $\iota$ in `Type` with a finite type structure, every family of types $V:\iota\to\texttt{Type}$ in `Type`, every type $H$ in `Type`, assume that each $V_i$ is a normed additive commutative group, an inner product space over $\mathbb C$, and finite-dimensional over $\mathbb C$, and that $H$ is a normed additive commutative group, an inner product space over $\mathbb C$, and finite-dimensional over $\mathbb C$.

Let

$$
B_i : V_i \to_{\mathbb C} H
$$

be $\mathbb C$-linear maps for each $i:\iota$, let $c:\iota\to\mathbb R$, let $N_i$ be a complex submodule of $V_i$ for each $i$, and let $e,\eta,\varepsilon:\mathbb R$.

If the following hypotheses hold, in order:

1. $0<c_i$ for every $i:\iota$;
2. $\displaystyle 0<\sum_{i:\iota}\operatorname{finrank}_{\mathbb C}(V_i)$, where the sum is a natural-number sum;
3. 

$$
\sum_{i:\iota}
   \operatorname{hs2}\!\left(\operatorname{frK}(c_i)(B_i)-\operatorname{id}_{V_i}\right)
   \le
   e\cdot \sum_{i:\iota} \bigl(\operatorname{finrank}_{\mathbb C}(V_i):\mathbb R\bigr);
$$

4. $0\le e$;
5. $e\le \frac14$;
6. 

$$
\operatorname{Re}\operatorname{tr}_{H}\!\left(
     \operatorname{frQ}(c,B)\circ \operatorname{frQ}(c,B)
   \right)
   \le
   \frac{(1+\eta)\left(\operatorname{Re}\operatorname{tr}_{H}(\operatorname{frQ}(c,B))\right)^2}
        {\bigl(\operatorname{finrank}_{\mathbb C}(H):\mathbb R\bigr)};
$$

7. 

$$
\sum_{i:\iota}
   \left(
     \bigl(\operatorname{finrank}_{\mathbb C}(V_i):\mathbb R\bigr)
     -
     \bigl(\operatorname{finrank}_{\mathbb C}(N_i):\mathbb R\bigr)
   \right)
   \le
   \varepsilon\cdot
   \sum_{i:\iota}\bigl(\operatorname{finrank}_{\mathbb C}(V_i):\mathbb R\bigr);
$$

then

$$
\left(
\operatorname{finrank}_{\mathbb C}\!\left(
\left(\bigvee_{i:\iota} (N_i).\mathrm{map}(B_i)\right)^{\perp}
\right)
:\mathbb R
\right)
\le
\bigl(2\eta+4\varepsilon+4\sqrt e\bigr)\,
\bigl(\operatorname{finrank}_{\mathbb C}(H):\mathbb R\bigr).
$$

Here the supremum $\bigvee_i$ is taken in the lattice of complex submodules of $H$; $(N_i).\mathrm{map}(B_i)$ is the image of $N_i$ under $B_i$; the orthogonal complement is taken inside $H$. All finranks used in arithmetic are coerced to real numbers. The variables $\iota,V,H,B,c,N,e,\eta,\varepsilon$ are bound explicitly in the universal statement, with the typeclass assumptions instance-implicit. No additional positivity hypothesis on $\operatorname{finrank}_{\mathbb C}(H)$ is included.

---

## D6. `Formalism.CorankShareLayerCake.FR.LayerCake`

`LayerCake` is the proposition stating the following.

For every natural number $D$, every function $x:\mathrm{Fin}(D)\to\mathbb R$, every $a,H:\mathbb R$, and every function $w:\mathbb R\to\mathbb R$, if

1. $0<D$ as a natural number,
2. $0\le H$,
3. $a-H\le x_j$ for every $j\in\mathrm{Fin}(D)$,
4. the function $\tau\mapsto \min(1,w(\tau))$ is interval-integrable with respect to Lebesgue measure on the interval $[0,H]$,
5. for every $\tau\in[0,H]$,
   

$$
\left|\{\,j\in\mathrm{Fin}(D): x_j<a-\tau\,\}\right|_{\mathbb R}
   \le w(\tau)\cdot D,
$$

   where the left-hand side is a cardinality coerced to $\mathbb R$ and $D$ on the right-hand side is coerced to $\mathbb R$,

then

$$
a-\int_{0}^{H}\min(1,w(\tau))\,d\tau
\le
\frac{\sum_{j\in\mathrm{Fin}(D)} x_j}{D},
$$

where $D$ in the denominator is coerced to $\mathbb R$. The integral is the interval integral from $0$ to $H$.

---

## D7. `Formalism.CorankShareLayerCake.FR.FrameLast`

`FrameLast` is the proposition stating the following.

For every natural number $D$, every function $x:\mathrm{Fin}(D)\to\mathbb R$, and every

$$
s,h,L,u,H,\eta,e:\mathbb R,
$$

if

1. $0<D$ as a natural number,
2. $0\le L$,
3. $0<u$,
4. $0\le H$,
5. $0\le \eta$,
6. $0\le e$,
7. $s-h-H\le x_j$ for every $j\in\mathrm{Fin}(D)$,
8. for every $\tau\in[0,H]$,
   

$$
\left|\{\,j\in\mathrm{Fin}(D): x_j<s-\tau-h-L\,\}\right|_{\mathbb R}
   \le
   \left(
     2\eta+4\frac{u}{u+\tau}+4\sqrt e
   \right)\cdot D,
$$

   where the cardinality on the left is coerced to $\mathbb R$ and $D$ on the right is coerced to $\mathbb R$,

then

$$
s-h-L
-
u\left(1+8\log\left(1+\frac{H}{u}\right)\right)
-
\bigl(4\eta+8\sqrt e\bigr)H
\le
\frac{\sum_{j\in\mathrm{Fin}(D)} x_j}{D},
$$

where $D$ in the denominator is coerced to $\mathbb R$, $\sqrt{\phantom{x}}$ is the real square root, and $\log$ is the natural logarithm. The inequality inside the filtered set is strict: $x_j<s-\tau-h-L$.
