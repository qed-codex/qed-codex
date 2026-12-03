---
module: "src/Formalism/RealPlaceAnalysis/StatementE.lean"
declarations: ["Formalism.REAL.Tm", "Formalism.REAL.qminor", "Formalism.REAL.qdet", "Formalism.REAL.RTT", "Formalism.REAL.QSkewRow", "Formalism.REAL.QSkewCol", "Formalism.REAL.QDetCentral", "Formalism.REAL.QDetHW", "Formalism.REAL.QComatrix"]
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0f93e3a1657c08ccc5f2569a24287ff7783e5d576418f9a9a9d3c5d36b5e9821", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

This module concerns the *quantum minors* and the *quantum determinant* attached to a family of "matrix units" $E_{ab}$ ($a,b\in\{0,\dots,n-1\}$) satisfying the commutation relations of the general linear Lie algebra $\mathfrak{gl}_n$. These are the objects of Yangian theory (Molev's quantum determinant, evaluated representation of the Yangian $Y(\mathfrak{gl}_n)$). The module is stated in the namespace `Formalism.REAL`; the nine target declarations are all definitions. The first four are data-valued (they produce ring elements), and the last five are *propositions* (each a universally quantified statement, stated but not proved here).

**Conventions.**

* Indices are elements of the finite type $\mathrm{Fin}\,n=\{0,1,\dots,n-1\}$, linearly ordered in the usual way. For $k\in\mathrm{Fin}\,n$ the symbol $(k:\mathbb C)$ means the complex number whose value is the underlying natural number of $k$ (so it is $0,1,\dots,n-1$). The same convention is used for $(m:\mathbb C)$ with $m\in\mathbb N$.
* $A$ denotes an associative unital ring that is also an algebra over $\mathbb C$, so there is a ring homomorphism $\iota=\texttt{algebraMap}:\mathbb C\to A$ whose image is central. I write $\iota(u)$ for the scalar $u\in\mathbb C$ viewed as an element of $A$. The ring $A$ is only assumed to be a ring with a $\mathbb C$-algebra structure; it is not assumed commutative. The universe of $A$ is the lowest one (types of the base universe, `Type`) in the three statements that quantify over rings and the one that quantifies over vector spaces; this matters for the exact form of the quantifiers below.
* For an integer $z$, the symbol $\underline z\in A$ denotes the image of $z$ under the canonical ring homomorphism $\mathbb Z\to A$ (that is, $z\cdot 1_A$). The sign $\operatorname{sgn}(\sigma)\in\{\pm1\}$ of a permutation is first regarded as an integer and then mapped into $A$ this way.
* Products of non-commuting elements are always taken in the order indicated.
* $E$ always denotes a family $E=(E_{ab})_{a,b\in \mathrm{Fin}\,n}$ of elements of $A$, formally a function from $\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$ (so $E_{ab}$ is the application of $E$ to $a$, then to $b$).

**Context definition used throughout** (it is supplied in the context file, `Formalism.REAL.GlRel`). A family $E$ in a ring $A$ is said to satisfy the $\mathfrak{gl}_n$ relations, written $\mathrm{GlRel}(E)$, when for all $a,b,c,d\in\mathrm{Fin}\,n$
$$E_{ab}E_{cd}-E_{cd}E_{ab}\;=\;\delta_{bc}\,E_{ad}-\delta_{da}\,E_{cb},$$
where $\delta_{bc}E_{ad}$ means $E_{ad}$ if $b=c$ and $0$ otherwise, and $\delta_{da}E_{cb}$ means $E_{cb}$ if $d=a$ and $0$ otherwise. (The $1$ and $0$ here are those of $A$, no scalar multiplication being involved.)

**Context definition used in `Formalism.REAL.QDetHW`** (`Formalism.REAL.IsHW`, also in the context file). Let $V$ be a complex vector space (an additive commutative group with a $\mathbb C$-module structure), let $E_{ab}$ be $\mathbb C$-linear endomorphisms of $V$, let $\nu:\mathrm{Fin}\,n\to\mathbb C$, and let $v\in V$. Then $v$ is a *highest-weight vector of weight $\nu$* for $E$ when $E_{aa}v=\nu_a v$ for every $a$, and $E_{ab}v=0$ for all $a<b$ (strict inequality in the order of $\mathrm{Fin}\,n$).

In the statements about vector spaces below, the ring $A$ is the ring $\mathrm{End}_{\mathbb C}(V)$ of $\mathbb C$-linear endomorphisms of $V$, with multiplication being composition, with its standard $\mathbb C$-algebra structure in which a scalar $c\in\mathbb C$ acts as multiplication by $c$.

No other context definitions (such as the Casimir element, power sums, the shift $\mathrm{lsh}$, or the unitarity predicate) are needed in the nine target declarations.

---

# Targets

## D1. `Formalism.REAL.Tm`

**Binders.** A ring $A$ with a $\mathbb C$-algebra structure, a natural number $n$ (implicit), and four explicit arguments: a family $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$, a complex number $u$ (the *spectral parameter*), and two indices $a,b\in\mathrm{Fin}\,n$. The value lies in $A$.

**Definition.** The *shifted matrix entry*
$$T_{ab}(u)\;=\;\mathrm{Tm}(E,u,a,b)\;:=\;\delta_{ab}\,\iota(u)\;+\;E_{ab}\in A,$$
that is, it equals $\iota(u)+E_{aa}$ when $a=b$ and $E_{ab}$ when $a\ne b$. In matrix language, $T(u)=u\cdot I+E$, the entrywise affine pencil. I shall write $T_{ab}(u)$ for $\mathrm{Tm}(E,u,a,b)$ when the family $E$ is clear from context.

## D2. `Formalism.REAL.qminor`

**Binders.** A ring $A$ with a $\mathbb C$-algebra structure; natural numbers $n$ and $t$ (both implicit, determined by the types of the remaining arguments); a family $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$; two functions $a,b:\mathrm{Fin}\,t\to\mathrm{Fin}\,n$ (the *row-index tuple* and the *column-index tuple*, not assumed injective or monotone); and a complex number $u$. The value lies in $A$.

**Definition.** The *quantum minor* is
$$\mathrm{qminor}(E,a,b,u)\;:=\;\sum_{\sigma\in S_t}\underline{\operatorname{sgn}(\sigma)}\;\cdot\;\prod_{k=0}^{t-1}\!{}^{\to}\;T_{a(\sigma(k)),\,b(k)}\bigl(u-k\bigr),$$
where $S_t$ is the group of all permutations of $\mathrm{Fin}\,t$ (a finite sum with $t!$ terms), $\operatorname{sgn}(\sigma)\in\{\pm1\}$ is the sign, and the arrow on the product indicates that the factors are multiplied in $A$ **in increasing order of $k$ from left to right**:
$$\prod_{k=0}^{t-1}\!{}^{\to}x_k\;=\;x_0\,x_1\cdots x_{t-1}.$$
Explicitly the $k$-th factor is $T_{a(\sigma(k)),\,b(k)}(u-(k:\mathbb C))$, that is, the permutation is applied to the row index $a$ while the column index $b(k)$ is not permuted, and the spectral parameter is shifted downward by $k$. For $t=0$ the sum has the single term of the empty permutation and the empty product is $1_A$, so $\mathrm{qminor}=1_A$.

Because the entries do not commute, the order of multiplication in the product is part of the definition and must be respected.

## D3. `Formalism.REAL.qdet`

**Binders.** A ring $A$ with a $\mathbb C$-algebra structure, a natural number $n$ (implicit), a family $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$, and $u\in\mathbb C$. The value lies in $A$.

**Definition.** The *quantum determinant* is the quantum minor of full size $t=n$ with both index tuples equal to the identity function of $\mathrm{Fin}\,n$:
$$\mathrm{qdet}(E,u)\;:=\;\mathrm{qminor}(E,\mathrm{id},\mathrm{id},u)\;=\;\sum_{\sigma\in S_n}\underline{\operatorname{sgn}(\sigma)}\;T_{\sigma(0),0}(u)\,T_{\sigma(1),1}(u-1)\cdots T_{\sigma(n-1),n-1}(u-n+1).$$

## D4. `Formalism.REAL.RTT`

**Binders.** None; this is a closed proposition (a definition whose body is a statement).

**Statement.** For **every** ring $A$ in the base universe (`Type`) equipped with a $\mathbb C$-algebra structure, **every** natural number $n$, and **every** family $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$ satisfying $\mathrm{GlRel}(E)$; and then for all $x,y\in\mathbb C$ and all $a,b,c,d\in\mathrm{Fin}\,n$ one has
$$\iota(x-y)\Bigl(T_{ab}(x)\,T_{cd}(y)-T_{cd}(y)\,T_{ab}(x)\Bigr)\;=\;T_{cb}(x)\,T_{ad}(y)\;-\;T_{cb}(y)\,T_{ad}(x).$$
Note carefully the arrangement on the right-hand side: in the first product the spectral parameters are $(x,y)$ attached to the entries $(c,b)$ and $(a,d)$ in that order, while in the second product the parameters are $(y,x)$ attached to the *same* pair of entries $(c,b)$ and $(a,d)$ in that order. The scalar $\iota(x-y)$ multiplies on the left of the commutator. This is the $RTT$ relation of the Yangian $Y(\mathfrak{gl}_n)$ in components, here claimed to hold for the evaluation homomorphism determined by $E$.

## D5. `Formalism.REAL.QSkewRow`

**Binders.** None; a closed proposition.

**Statement.** For every ring $A:\mathrm{Type}$ with $\mathbb C$-algebra structure, all natural numbers $n,t$, **every** family $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$ (**no** hypothesis $\mathrm{GlRel}(E)$ is imposed), all tuples $a,b:\mathrm{Fin}\,t\to\mathrm{Fin}\,n$, every permutation $\tau\in S_t$, and every $u\in\mathbb C$:
$$\mathrm{qminor}(E,\;a\circ\tau,\;b,\;u)\;=\;\underline{\operatorname{sgn}(\tau)}\cdot\mathrm{qminor}(E,a,b,u),$$
where $a\circ\tau$ is the tuple $k\mapsto a(\tau(k))$. In words: the quantum minor is skew-symmetric under permuting the row indices.

## D6. `Formalism.REAL.QSkewCol`

**Binders.** None; a closed proposition.

**Statement.** For every ring $A:\mathrm{Type}$ with $\mathbb C$-algebra structure, all natural numbers $n,t$, and every family $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$ **satisfying $\mathrm{GlRel}(E)$**; then for all tuples $a,b:\mathrm{Fin}\,t\to\mathrm{Fin}\,n$, every $\tau\in S_t$, and every $u\in\mathbb C$:
$$\mathrm{qminor}(E,\;a,\;b\circ\tau,\;u)\;=\;\underline{\operatorname{sgn}(\tau)}\cdot\mathrm{qminor}(E,a,b,u),$$
with $b\circ\tau$ the tuple $k\mapsto b(\tau(k))$. (Contrast with D5: column skew-symmetry needs the $\mathfrak{gl}_n$ relations, whereas row skew-symmetry is a formal consequence of the definition. In the statement the order of quantifiers is: ring, $n$, $t$, $E$, hypothesis $\mathrm{GlRel}(E)$, then $a$, $b$, $\tau$, $u$.)

## D7. `Formalism.REAL.QDetCentral`

**Binders.** None; a closed proposition.

**Statement.** For every ring $A:\mathrm{Type}$ with $\mathbb C$-algebra structure, every $n\in\mathbb N$, and every family $E$ with $\mathrm{GlRel}(E)$; then for every $u\in\mathbb C$ and all $c,d\in\mathrm{Fin}\,n$:
$$\mathrm{qdet}(E,u)\cdot E_{cd}\;=\;E_{cd}\cdot\mathrm{qdet}(E,u).$$
That is, the quantum determinant commutes with every generator $E_{cd}$, i.e. it is central in the algebra generated by the $E_{cd}$.

## D8. `Formalism.REAL.QDetHW`

**Binders.** None; a closed proposition.

**Statement.** For every additive commutative group $V:\mathrm{Type}$ equipped with a $\mathbb C$-module structure, every $n\in\mathbb N$, every family $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to\mathrm{End}_{\mathbb C}(V)$ of $\mathbb C$-linear endomorphisms, every weight $\nu:\mathrm{Fin}\,n\to\mathbb C$, and every vector $v\in V$: if $\mathrm{GlRel}(E)$ holds (in the ring $\mathrm{End}_{\mathbb C}(V)$) and $v$ is a highest-weight vector of weight $\nu$ for $E$ in the sense recalled in the Setting, then for every $u\in\mathbb C$
$$\mathrm{qdet}(E,u)\,(v)\;=\;\Bigl(\prod_{k\in\mathrm{Fin}\,n}\bigl(u-(k:\mathbb C)+\nu_k\bigr)\Bigr)\cdot v,$$
where on the left $\mathrm{qdet}(E,u)\in\mathrm{End}_{\mathbb C}(V)$ is evaluated on $v$, and on the right the scalar (an ordinary complex-number product $\prod_{k=0}^{n-1}(u-k+\nu_k)$ of $n$ commuting factors) multiplies $v$ in the module structure. Thus $v$ is an eigenvector of the quantum determinant with eigenvalue $(u+\nu_0)(u-1+\nu_1)\cdots(u-n+1+\nu_{n-1})$.

## D9. `Formalism.REAL.QComatrix`

**Binders.** None; a closed proposition.

**Statement.** Here the size is of the form $m+1$ with $m\in\mathbb N$. For every ring $A:\mathrm{Type}$ with $\mathbb C$-algebra structure, every $m\in\mathbb N$, and every family $E:\mathrm{Fin}(m+1)\to\mathrm{Fin}(m+1)\to A$ with $\mathrm{GlRel}(E)$; then for every $u\in\mathbb C$ and all $i,l\in\mathrm{Fin}(m+1)$:
$$\sum_{j\in\mathrm{Fin}(m+1)}\underline{(-1)^{\,i+j}}\;\cdot\;\mathrm{qminor}\bigl(E,\;\sigma_j,\;\sigma_i,\;u\bigr)\;\cdot\;T_{jl}\bigl(u-m\bigr)\;=\;\begin{cases}\mathrm{qdet}(E,u)&\text{if } i=l,\\[2pt] 0&\text{if } i\neq l.\end{cases}$$
The notation is as follows.

* The exponent $i+j$ is the sum of the natural numbers underlying $i$ and $j$; the integer $(-1)^{i+j}$ is mapped into $A$.
* For $p\in\mathrm{Fin}(m+1)$, the map $\sigma_p:\mathrm{Fin}\,m\to\mathrm{Fin}(m+1)$ is the strictly increasing injection that omits the value $p$, namely the "skip-over" function with $\sigma_p(k)=k$ for $k<p$ and $\sigma_p(k)=k+1$ for $k\ge p$ (Mathlib's `Fin.succAbove`). The quantum minor is thus of size $t=m$, a minor of size $m$ of the $(m+1)\times(m+1)$ matrix, obtained by deleting row $j$ and column $i$ (the first index tuple, for rows, is $\sigma_j$; the second, for columns, is $\sigma_i$).
* The quantum minor is multiplied on the right by the shifted entry $T_{jl}(u-m)$, with spectral parameter $u-(m:\mathbb C)$, and the three factors in each summand are associated as (sign scalar times minor) times entry, in this non-commutative order.

Informally, this is the quantum analogue of the Laplace/cofactor expansion: the (adjugate-type) matrix of signed quantum minors of size $m$, multiplied by the matrix $T(u-m)$, gives the quantum determinant times the identity matrix.

---

# Summary of quantifier structure

For quick reference, with $\mathcal A$ denoting "every ring $A:\mathrm{Type}$ with a $\mathbb C$-algebra structure":

| target | quantifies over | hypothesis on $E$ |
|---|---|---|
| D4 `Formalism.REAL.RTT` | $\mathcal A$, $n$, $E$, $x,y,a,b,c,d$ | $\mathrm{GlRel}(E)$ |
| D5 `Formalism.REAL.QSkewRow` | $\mathcal A$, $n,t$, $E$, $a,b,\tau,u$ | none |
| D6 `Formalism.REAL.QSkewCol` | $\mathcal A$, $n,t$, $E$, $a,b,\tau,u$ | $\mathrm{GlRel}(E)$ |
| D7 `Formalism.REAL.QDetCentral` | $\mathcal A$, $n$, $E$, $u,c,d$ | $\mathrm{GlRel}(E)$ |
| D8 `Formalism.REAL.QDetHW` | $V:\mathrm{Type}$, $n$, $E$, $\nu$, $v$, $u$ | $\mathrm{GlRel}(E)$ and highest weight |
| D9 `Formalism.REAL.QComatrix` | $\mathcal A$, $m$, $E$, $u,i,l$ | $\mathrm{GlRel}(E)$ |

All declarations live in the namespace `Formalism.REAL`, which has no further opened scopes beyond the big-operator notation for finite sums and products over finite types; the section is noncomputable.
