---
module: "src/Formalism/RealPlaceAnalysis/StatementKT.lean"
declarations: ["Formalism.REAL.KRel", "Formalism.REAL.KUnit", "Formalism.REAL.KStable", "Formalism.REAL.kSpan", "Formalism.REAL.ew", "Formalism.REAL.lowSpan", "Formalism.REAL.ckv", "Formalism.REAL.negT", "Formalism.REAL.glRel_kRel", "Formalism.REAL.isUnitary_kUnit", "Formalism.REAL.KNegT", "Formalism.REAL.KWtOrth", "Formalism.REAL.KLow", "Formalism.REAL.KCasSpan", "Formalism.REAL.KOrth", "Formalism.REAL.KHiUniq", "Formalism.REAL.KFormUniq", "Formalism.REAL.KCommScalar", "Formalism.REAL.KHiExist", "Formalism.REAL.KIrr", "Formalism.REAL.KDecomp", "Formalism.REAL.KWtBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5136f588eb10a00b1be5bcb80d6c078929e58aa3f3fdd7fbbc73e793e6a2ef52", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 3, "verified": 22, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.REAL`. It opens the inner-product notation scope and the finite-set namespace. Inner products are written $\langle x,y\rangle_{\mathbb C}$, norms are written $\|x\|$, and scalar multiplication is written $c\bullet x$.

In D1–D11 the type parameters $A$ and $V$ are universe-polymorphic. In D12–D25 the quantified type $V$ lies in the lowest universe, not an arbitrary higher universe. Typeclass assumptions such as “$A$ is a ring”, “$V$ is a complex vector space”, “$V$ is a normed complex inner-product space”, and “$S$ is a complex submodule” are implicit in the declarations.

The finite type with $n$ elements is denoted $\mathrm{Fin}(n)$. A function $\varepsilon:\mathrm{Fin}(n)\to \mathrm{Bool}$ assigns a Boolean value to each index. For a family $F$ indexed by $\mathrm{Fin}(n)\times\mathrm{Fin}(n)$, we write $F_{ab}$ for $F(a,b)$.

---

# D1. `Formalism.REAL.KRel`

Let $A$ be a ring, $n$ a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$. The proposition `KRel ε F` states that for all $a,b,c,d:\mathrm{Fin}(n)$, if $\varepsilon(a)=\varepsilon(b)$ and $\varepsilon(c)=\varepsilon(d)$, then

$$
F_{ab}F_{cd}-F_{cd}F_{ab}
=
\begin{cases}
F_{ad},& b=c,\\
0,& b\ne c,
\end{cases}
-
\begin{cases}
F_{cb},& d=a,\\
0,& d\ne a.
\end{cases}
$$

The multiplication and subtraction are those of $A$.

---

# D2. `Formalism.REAL.KUnit`

Let $V$ be a normed complex inner-product space, $n$ a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to \operatorname{End}_{\mathbb C}(V)$, where $\operatorname{End}_{\mathbb C}(V)$ is the algebra of complex-linear endomorphisms of $V$. The proposition `KUnit ε F` states that for all $a,b:\mathrm{Fin}(n)$, if $\varepsilon(a)=\varepsilon(b)$, then for all $x,y\in V$,

$$
\langle F_{ab}x,y\rangle_{\mathbb C}
=
\langle x,F_{ba}y\rangle_{\mathbb C}.
$$

Thus it is an adjointness condition within equal $\varepsilon$-classes, with no sign factor.

---

# D3. `Formalism.REAL.KStable`

Let $V$ be a complex vector space, $n$ a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, and $S$ a complex submodule of $V$. The proposition `KStable ε F S` states that for all $a,b:\mathrm{Fin}(n)$, if $\varepsilon(a)=\varepsilon(b)$, then for every $x\in S$, one has $F_{ab}x\in S$.

---

# D4. `Formalism.REAL.kSpan`

Let $V$ be a complex vector space, $n$ a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, and $x\in V$. The submodule `kSpan ε F x` is the infimum of the set of all complex submodules $S\le V$ such that $x\in S$ and `KStable ε F S` holds. Thus it is the smallest `KStable` submodule containing $x$.

---

# D5. `Formalism.REAL.ew`

Let $V$ be a complex vector space, $n$ a natural number, and $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$. The function `ew F` maps a list of pairs $(a,b):\mathrm{Fin}(n)\times\mathrm{Fin}(n)$ to a complex-linear endomorphism of $V$. It is defined recursively by:

- `ew F []` is the identity endomorphism;
- `ew F ((a,b)::w)` is the composition $F_{ab}\circ \operatorname{ew}(F,w)$.

---

# D6. `Formalism.REAL.lowSpan`

Let $V$ be a complex vector space, $n$ a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, and $x\in V$. The submodule `lowSpan ε F x` is the complex linear span of the set of all $y\in V$ for which there exists a list $w$ of pairs $(a,b):\mathrm{Fin}(n)\times\mathrm{Fin}(n)$ such that:

- for every pair $(a,b)$ occurring in $w$, one has $\varepsilon(a)=\varepsilon(b)$ and $b<a$;
- $y=\operatorname{ew}(F,w)x$.

Thus it is spanned by vectors obtained from $x$ by applying lists of lowering operators that stay within equal $\varepsilon$-classes.

---

# D7. `Formalism.REAL.isoPart`

Let $V$ be a complex vector space, $n$ a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, $T$ a set of real-valued functions $\mathrm{Fin}(n)\to\mathbb R$, and $S$ a complex submodule of $V$. The submodule `isoPart ε F T S` is the supremum

$$
\bigvee_{\substack{y\in V\\ y\in S,\ \exists \mu\in T,\ \operatorname{KHighest}(\varepsilon,F,\mu,y)}}
\operatorname{kSpan}(\varepsilon,F,y),
$$

where `KHighest` is the referenced highest-weight predicate. If there is no such $y$, this supremum is the bottom submodule.

---

# D8. `Formalism.REAL.ckv`

Let $n$ be a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and $\mu:\mathrm{Fin}(n)\to\mathbb R$. The real number `ckv ε μ` is

$$
\operatorname{nsq}(\mu+\rho_C(\varepsilon))
-
\operatorname{nsq}(\rho_C(\varepsilon)),
$$

where addition of functions is pointwise, and `nsq` and `rhoC` are the referenced definitions.

---

# D9. `Formalism.REAL.negT`

Let $A$ be a ring, $n$ a natural number, and $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$. The family `negT F` is defined by

$$
(\operatorname{negT}F)_{ab}=-F_{ba}.
$$

Thus it negates and transposes the matrix family $F$.

---

# D10. `Formalism.REAL.glRel_kRel`

Let $A$ be a ring, $n$ a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, and assume `GlRel F`. The theorem states:

$$
\operatorname{GlRel}(F)\implies \operatorname{KRel}(\varepsilon,F).
$$

The proof unfolds the definition of `GlRel` at the hypothesis, introduces arbitrary $a,b,c,d:\mathrm{Fin}(n)$, ignores the two $\varepsilon$-equality hypotheses, and applies the `GlRel` hypothesis to $a,b,c,d$. It uses the referenced `GlRel` and the definition D1 `KRel`.

---

# D11. `Formalism.REAL.isUnitary_kUnit`

Let $V$ be a normed complex inner-product space, $n$ a natural number, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, and assume `IsUnitary ε F`. The theorem states:

$$
\operatorname{IsUnitary}(\varepsilon,F)\implies \operatorname{KUnit}(\varepsilon,F).
$$

The proof unfolds the definition of `IsUnitary`, introduces $a,b:\mathrm{Fin}(n)$, assumes $\varepsilon(a)=\varepsilon(b)$, introduces $x,y\in V$, and applies the `IsUnitary` hypothesis to $a,b,x,y$. Under $\varepsilon(a)=\varepsilon(b)$, the referenced sign `sgn ε a b` equals $1$, so the scalar factor disappears and the identity becomes exactly the `KUnit` identity. It uses the referenced `IsUnitary` and `sgn`, and the definition D2 `KUnit`.

---

# D12. `Formalism.REAL.KNegT`

`KNegT` is a closed proposition. It quantifies over every type $V$ in the lowest universe equipped with a normed additive commutative group structure and a complex inner-product-space structure, every $n:\mathbb N$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$. It asserts the conjunction of three statements:

1. `KRel ε F` implies `KRel ε (negT F)`.
2. `KUnit ε F` implies `KUnit ε (negT F)`.
3. For every $\nu:\mathrm{Fin}(n)\to\mathbb R$ and every $x\in V$, the conjunction
   

$$
\operatorname{IsWeight}(F,\nu,x)
   \ \wedge\
   \forall a\,b,\ a<b \Rightarrow \varepsilon(a)=\varepsilon(b) \Rightarrow F_{ba}x=0
$$

   is equivalent to
   

$$
\operatorname{KHighest}(\varepsilon,\operatorname{negT}F,-\nu,x).
$$

This declaration defines a proposition; it is not a theorem proved in the module.

---

# D13. `Formalism.REAL.KWtOrth`

`KWtOrth` is a closed proposition. For every type $V$ in the lowest universe with a normed additive commutative group structure and a complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu,\nu:\mathrm{Fin}(n)\to\mathbb R$, and every $x,y\in V$, it asserts:

if `KUnit ε F`, `IsWeight F μ x`, `IsWeight F ν y`, and $\mu\ne\nu$, then

$$
\langle x,y\rangle_{\mathbb C}=0.
$$

---

# D14. `Formalism.REAL.KLow`

`KLow` is a closed proposition. For every type $V$ in the lowest universe with a complex vector-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu:\mathrm{Fin}(n)\to\mathbb R$, and every $x\in V$, it asserts:

if `KRel ε F` and `KHighest ε F μ x`, then

$$
\operatorname{kSpan}(\varepsilon,F,x)=\operatorname{lowSpan}(\varepsilon,F,x),
$$

and for every $y\in \operatorname{lowSpan}(\varepsilon,F,x)$, if `IsWeight F μ y`, then there exists $c\in\mathbb C$ such that

$$
y=c\bullet x.
$$

---

# D15. `Formalism.REAL.KCasSpan`

`KCasSpan` is a closed proposition. For every type $V$ in the lowest universe with a complex vector-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu:\mathrm{Fin}(n)\to\mathbb R$, and every $x\in V$, it asserts:

if `KRel ε F` and `KHighest ε F μ x`, then for every $y\in \operatorname{kSpan}(\varepsilon,F,x)$,

$$
\operatorname{CasK}(\varepsilon,F)y
=
\bigl((\operatorname{ckv}(\varepsilon,\mu):\mathbb R):\mathbb C\bigr)\bullet y.
$$

Here `CasK` is the referenced Casimir-type operator and `ckv` is D8.

---

# D16. `Formalism.REAL.KOrth`

`KOrth` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu,\nu:\mathrm{Fin}(n)\to\mathbb R$, and every $x,y\in V$, it asserts:

if `KRel ε F`, `KUnit ε F`, `KHighest ε F μ x`, `KHighest ε F ν y`, and $\mu\ne\nu$, then for every $x'\in \operatorname{kSpan}(\varepsilon,F,x)$ and every $y'\in \operatorname{kSpan}(\varepsilon,F,y)$,

$$
\langle x',y'\rangle_{\mathbb C}=0.
$$

---

# D17. `Formalism.REAL.KHiUniq`

`KHiUniq` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu,\nu:\mathrm{Fin}(n)\to\mathbb R$, and every $x,y\in V$, it asserts:

if `KRel ε F`, `KUnit ε F`, `KHighest ε F μ x`, $y\in \operatorname{kSpan}(\varepsilon,F,x)$, and `KHighest ε F ν y`, then

$$
y=0
\quad\text{or}\quad
\bigl(\nu=\mu\ \wedge\ \exists c\in\mathbb C,\ y=c\bullet x\bigr).
$$

---

# D18. `Formalism.REAL.KFormUniq`

`KFormUniq` is a closed proposition. It quantifies over every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu:\mathrm{Fin}(n)\to\mathbb R$, every $x\in V$, and every map

$$
H:V\to_{\ell\star[\mathbb C]}\bigl(V\to_{\ell[\mathbb C]}\mathbb C\bigr),
$$

meaning a map that is conjugate-linear in its first variable and complex-linear in its second variable, with values in $\mathbb C$.

It asserts: if `KRel ε F`, `KUnit ε F`, and `KHighest ε F μ x`, and if for all $a,b:\mathrm{Fin}(n)$ with $\varepsilon(a)=\varepsilon(b)$, and for all $y,z\in \operatorname{kSpan}(\varepsilon,F,x)$,

$$
H(F_{ab}y,z)=H(y,F_{ba}z),
$$

then for all $y,z\in \operatorname{kSpan}(\varepsilon,F,x)$,

$$
H(y,z)\cdot \bigl((\|x\|^2:\mathbb R):\mathbb C\bigr)
=
H(x,x)\cdot \langle y,z\rangle_{\mathbb C}.
$$

---

# D19. `Formalism.REAL.KCommScalar`

`KCommScalar` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu:\mathrm{Fin}(n)\to\mathbb R$, every $x\in V$, and every $T:\operatorname{End}_{\mathbb C}(V)$, it asserts:

if `KRel ε F`, `KUnit ε F`, and `KHighest ε F μ x`, and if

- $T$ preserves $\operatorname{kSpan}(\varepsilon,F,x)$, i.e. for every $y\in \operatorname{kSpan}(\varepsilon,F,x)$, one has $Ty\in \operatorname{kSpan}(\varepsilon,F,x)$;
- $T$ commutes with every $F_{ab}$ on that span whenever $\varepsilon(a)=\varepsilon(b)$, i.e. for all such $a,b$ and all $y\in \operatorname{kSpan}(\varepsilon,F,x)$,
  

$$
T(F_{ab}y)=F_{ab}(Ty),
$$

then there exists $c\in\mathbb C$ such that for every $y\in \operatorname{kSpan}(\varepsilon,F,x)$,

$$
Ty=c\bullet y.
$$

---

# D20. `Formalism.REAL.KHiExist`

`KHiExist` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, and every complex submodule $S\le V$, it asserts:

if $S$ is finite-dimensional over $\mathbb C$, `KRel ε F`, `KUnit ε F`, `KStable ε F S`, and $S\ne\bot$, then there exists $x\in S$ with $x\ne 0$ and there exists $\mu:\mathrm{Fin}(n)\to\mathbb R$ such that

$$
\operatorname{KHighest}(\varepsilon,F,\mu,x).
$$

---

# D21. `Formalism.REAL.KIrr`

`KIrr` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu:\mathrm{Fin}(n)\to\mathbb R$, and every $x\in V$, it asserts:

if $\operatorname{kSpan}(\varepsilon,F,x)$ is finite-dimensional over $\mathbb C$, `KRel ε F`, `KUnit ε F`, and `KHighest ε F μ x`, then for every complex submodule $S\le V$, if $S\le \operatorname{kSpan}(\varepsilon,F,x)$ and `KStable ε F S`, then

$$
S=\bot
\quad\text{or}\quad
S=\operatorname{kSpan}(\varepsilon,F,x).
$$

---

# D22. `Formalism.REAL.KDecomp`

`KDecomp` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, and every complex submodule $S\le V$, it asserts:

if $S$ is finite-dimensional over $\mathbb C$, `KRel ε F`, `KUnit ε F`, and `KStable ε F S`, then there exist a natural number $m$, a family $x:\mathrm{Fin}(m)\to V$, and a family $\mu:\mathrm{Fin}(m)\to(\mathrm{Fin}(n)\to\mathbb R)$ such that:

1. for every $i:\mathrm{Fin}(m)$, one has $x_i\in S$, $x_i\ne 0$, and `KHighest ε F (μ i) (x i)`;
2. for all distinct $i,i':\mathrm{Fin}(m)$, all $y\in \operatorname{kSpan}(\varepsilon,F,x_i)$, and all $z\in \operatorname{kSpan}(\varepsilon,F,x_{i'})$,
   

$$
\langle y,z\rangle_{\mathbb C}=0;
$$

3. the supremum of the submodules $\operatorname{kSpan}(\varepsilon,F,x_i)$ over $i:\mathrm{Fin}(m)$ equals $S$:
   

$$
\bigvee_i \operatorname{kSpan}(\varepsilon,F,x_i)=S.
$$

---

# D23. `Formalism.REAL.KIsoSplit`

`KIsoSplit` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every complex submodule $S\le V$, and every set $T$ of real-valued functions $\mathrm{Fin}(n)\to\mathbb R$, it asserts:

if $S$ is finite-dimensional over $\mathbb C$, `KRel ε F`, `KUnit ε F`, and `KStable ε F S`, then the following conjunction holds:

1. for every $y\in \operatorname{isoPart}(\varepsilon,F,T,S)$ and every $z\in \operatorname{isoPart}(\varepsilon,F,T^{\mathsf c},S)$,
   

$$
\langle y,z\rangle_{\mathbb C}=0;
$$

2. the join of the two parts is all of $S$:
   

$$
\operatorname{isoPart}(\varepsilon,F,T,S)
   \sqcup
   \operatorname{isoPart}(\varepsilon,F,T^{\mathsf c},S)
   =
   S.
$$

Here $T^{\mathsf c}$ is the complement of $T$ in the set of all real-valued weight functions.

---

# D24. `Formalism.REAL.KWtBound`

`KWtBound` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every $\mu,\nu:\mathrm{Fin}(n)\to\mathbb R$, and every $x,y\in V$, it asserts:

if `KRel ε F`, `KUnit ε F`, `KHighest ε F μ x`, $y\in \operatorname{kSpan}(\varepsilon,F,x)$, $y\ne 0$, and `IsWeight F ν y`, then

$$
\operatorname{nsq}(\nu)\le \operatorname{ckv}(\varepsilon,\mu),
$$

where `nsq` is the referenced squared norm on weight functions and `ckv` is D8.

---

# D25. `Formalism.REAL.KCasBound`

`KCasBound` is a closed proposition. For every type $V$ in the lowest universe with a normed complex inner-product-space structure, every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $F:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, every complex submodule $S\le V$, and every real number $R$, it asserts:

if $S$ is finite-dimensional over $\mathbb C$, `KRel ε F`, `KUnit ε F`, `KStable ε F S`, and $0\le R$, and if every weight $\mu$ of every nonzero weight vector $y\in S$ satisfies the componentwise bound

$$
|\mu(a)|\le R
\quad\text{for all }a:\mathrm{Fin}(n),
$$

then for every $y\in S$,

$$
\operatorname{Re}\!\left(\langle y,\operatorname{CasK}(\varepsilon,F)y\rangle_{\mathbb C}\right)
\le
(n:\mathbb R)\,(R+n)^2\,\|y\|^2.
$$

Here `CasK` is the referenced Casimir-type operator.
