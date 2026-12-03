---
module: "src/Formalism/RealPlaceAnalysis/StatementA.lean"
declarations: ["Formalism.REAL.GlRel", "Formalism.REAL.sgn", "Formalism.REAL.Cas", "Formalism.REAL.CasK", "Formalism.REAL.IsWeight", "Formalism.REAL.KHighest", "Formalism.REAL.rhoC", "Formalism.REAL.rhoN", "Formalism.REAL.dot", "Formalism.REAL.nsq", "Formalism.REAL.root", "Formalism.REAL.RhoStd", "Formalism.REAL.RhoBound", "Formalism.REAL.CasKHighest", "Formalism.REAL.CasCentral", "Formalism.REAL.Om", "Formalism.REAL.GrowthIter", "Formalism.REAL.TaylorRadius", "Formalism.REAL.volU", "Formalism.REAL.QuadraticInequalityBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ead7b6cec5b26de907463b131ccc146d44e341206e52891633b1f5bdd7e5883c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 34, "undecided": 8, "verified": 20, "wrong": 6}
---

# Setting

The module is in the namespace `Formalism.REAL` and in a noncomputable section. It opens scoped notation for inner product spaces and tensor products, and opens `Finset`.

For a natural number $n$, `Fin n` denotes $\{0,\dots,n-1\}$, with the usual inherited order. A map $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$ is used throughout. Finite sums such as $\sum_a$ and $\sum_b$ range over all elements of $\mathrm{Fin}\,n$. `univ` denotes the full finite type $\mathrm{Fin}\,n$, and `range n` denotes $\{0,\dots,n-1\}$. Pointwise addition, subtraction, and scalar multiplication are used on functions $\mathrm{Fin}\,n \to \mathbb R$. The notation $(x:\mathbb C)$ is the coercion $\mathbb R \to \mathbb C$, and $(n:\mathbb R)$ is the natural-number coercion. Norms are written $\|\cdot\|$, and $\langle\cdot,\cdot\rangle_{\mathbb C}$ is the complex inner product. `Module.End ℂ V` is the type of complex-linear endomorphisms of $V$. Tensor products are over $\mathbb C$. `Matrix (Fin n) (Fin n) ℂ` is the type of square matrices, and `Matrix.single i j c` is the elementary matrix with entry $c$ at $(i,j)$ and zero elsewhere. `Pi.single i c` is the standard-basis function with value $c$ at $i$ and zero elsewhere.

Types marked `Type*` below are universe-polymorphic. Several proposition-valued declarations explicitly quantify over types in `Type` (universe $0$); this is noted in each case. The proposition-valued declarations are definitions of propositions, not theorems.

---

### D1. `Formalism.REAL.GlRel`

Implicit parameters: a type $A$ in a universe `Type*`, a ring structure on $A$, and a natural number $n$. Explicit parameter: a function

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to A.
$$

The definition is the proposition that for all $a,b,c,d \in \mathrm{Fin}\,n$,

$$
E_{a b}E_{c d}-E_{c d}E_{a b}
=
\begin{cases}
E_{a d}, & \text{if } b=c,\\
0, & \text{if } b\ne c,
\end{cases}
-
\begin{cases}
E_{c b}, & \text{if } d=a,\\
0, & \text{if } d\ne a.
\end{cases}
$$

Here the subtraction is in the ring $A$.

---

### D2. `Formalism.REAL.sgn`

Implicit parameter: $n$. Explicit parameters: $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$ and $a,b \in \mathrm{Fin}\,n$. The definition is the real number

$$
\operatorname{sgn}(\varepsilon,a,b)=
\begin{cases}
1, & \text{if } \varepsilon(a)=\varepsilon(b),\\
-1, & \text{if } \varepsilon(a)\ne \varepsilon(b).
\end{cases}
$$

---

### D3. `Formalism.REAL.IsUnitary`

Implicit parameters: a type $V$ and $n$. Explicit parameters: $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$ and

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(V).
$$

Assumptions on $V$: `NormedAddCommGroup V` and `InnerProductSpace ℂ V`.

The definition is the proposition that for all $a,b \in \mathrm{Fin}\,n$ and all $x,y \in V$,

$$
\langle E_{a b}x,y\rangle_{\mathbb C}
=
\operatorname{sgn}(\varepsilon,a,b)\cdot \langle x,E_{b a}y\rangle_{\mathbb C},
$$

where the real sign is coerced to $\mathbb C$.

---

### D4. `Formalism.REAL.Cas`

Implicit parameters: a type $A$ in a universe `Type*`, a ring structure on $A$, and $n$. Explicit parameter:

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to A.
$$

The definition is

$$
\operatorname{Cas}(E)=\sum_{a}\sum_{b} E_{a b}E_{b a}\in A.
$$

---

### D5. `Formalism.REAL.CasK`

Implicit parameters: a type $A$ in a universe `Type*`, a ring structure on $A$, and $n$. Explicit parameters:

$$
\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool},\qquad
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to A.
$$

The definition is

$$
\operatorname{CasK}(\varepsilon,E)
=
\sum_{a}\sum_{b}
\begin{cases}
E_{a b}E_{b a}, & \text{if } \varepsilon(a)=\varepsilon(b),\\
0, & \text{if } \varepsilon(a)\ne \varepsilon(b).
\end{cases}
$$

---

### D6. `Formalism.REAL.IsWeight`

Implicit parameters: a type $V$ and $n$. Explicit parameters:

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(V),\qquad
\mu : \mathrm{Fin}\,n \to \mathbb R,\qquad
w \in V.
$$

Assumptions on $V$: `AddCommGroup V` and `Module ℂ V`.

The definition is the proposition that for every $a \in \mathrm{Fin}\,n$,

$$
E_{a a}(w)=(\mu(a):\mathbb C)\bullet w.
$$

---

### D7. `Formalism.REAL.KHighest`

Implicit parameters: a type $V$ and $n$. Explicit parameters:

$$
\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool},\qquad
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(V),\qquad
\mu : \mathrm{Fin}\,n \to \mathbb R,\qquad
w \in V.
$$

Assumptions on $V$: `AddCommGroup V` and `Module ℂ V`.

The definition is the proposition consisting of two conditions:

1. $\operatorname{IsWeight}(E,\mu,w)$.
2. For all $a,b \in \mathrm{Fin}\,n$, if $a<b$ and $\varepsilon(a)=\varepsilon(b)$, then

$$
E_{a b}(w)=0.
$$

---

### D8. `Formalism.REAL.rhoC`

Implicit parameter: $n$. Explicit parameter: $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$. The definition is the function $\rho_C : \mathrm{Fin}\,n \to \mathbb R$ given by

$$
\rho_C(a)
=
\frac{
\#\{b\in \mathrm{Fin}\,n : a<b \text{ and } \varepsilon(b)=\varepsilon(a)\}
-
\#\{b\in \mathrm{Fin}\,n : b<a \text{ and } \varepsilon(b)=\varepsilon(a)\}
}{2}.
$$

The cardinalities are coerced to real numbers.

---

### D9. `Formalism.REAL.rhoN`

Implicit parameter: $n$. Explicit parameter: $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$. The definition is the function $\rho_N : \mathrm{Fin}\,n \to \mathbb R$ given by

$$
\rho_N(a)
=
\frac{
\#\{b\in \mathrm{Fin}\,n : a<b \text{ and } \varepsilon(b)\ne\varepsilon(a)\}
-
\#\{b\in \mathrm{Fin}\,n : b<a \text{ and } \varepsilon(b)\ne\varepsilon(a)\}
}{2}.
$$

The cardinalities are coerced to real numbers.

---

### D10. `Formalism.REAL.dot`

Implicit parameter: $n$. Explicit parameters: $u,v : \mathrm{Fin}\,n \to \mathbb R$. The definition is

$$
\operatorname{dot}(u,v)=\sum_{a} u(a)v(a)\in\mathbb R.
$$

---

### D11. `Formalism.REAL.nsq`

Implicit parameter: $n$. Explicit parameter: $u : \mathrm{Fin}\,n \to \mathbb R$. The definition is

$$
\operatorname{nsq}(u)=\operatorname{dot}(u,u)=\sum_a u(a)^2.
$$

---

### D12. `Formalism.REAL.root`

Implicit parameter: $n$. Explicit parameters: $a,b \in \mathrm{Fin}\,n$. The definition is the function $\mathrm{Fin}\,n \to \mathbb R$

$$
\operatorname{root}(a,b)=\operatorname{Pi.single}(a,1)-\operatorname{Pi.single}(b,1).
$$

Thus at $c$ it has value $1$ if $c=a$, value $-1$ if $c=b$, and $0$ otherwise; in particular, if $a=b$, the result is the zero function.

---

### D13. `Formalism.REAL.WDCas`

This is a proposition with no external parameters. It asserts that for every type $V$ in `Type`, every `NormedAddCommGroup V` and `InnerProductSpace ℂ V`, every $n$, every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, every

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(V),
$$

every $\mu : \mathrm{Fin}\,n \to \mathbb R$, and every $w\in V$, if

$$
\operatorname{GlRel}(E),\qquad
\operatorname{IsUnitary}(\varepsilon,E),\qquad
\operatorname{KHighest}(\varepsilon,E,\mu,w),
$$

then

$$
\langle w,(\operatorname{Cas}E)(w)\rangle_{\mathbb C}
=
\left(
\left(\operatorname{nsq}(\mu+\rho_C(\varepsilon))-\operatorname{nsq}(\rho_C(\varepsilon))\right)\|w\|^2
-
\sum_a\sum_b
\begin{cases}
0, & \text{if }\varepsilon(a)=\varepsilon(b),\\
\|E_{a b}(w)\|^2, & \text{if }\varepsilon(a)\ne\varepsilon(b)
\end{cases}
\right)
$$

with the real right-hand side coerced to $\mathbb C$.

---

### D14. `Formalism.REAL.WDRoot`

This proposition asserts that for every type $V$ in `Type` with `NormedAddCommGroup V` and `InnerProductSpace ℂ V`, every $n$, $\varepsilon$, $E$, $\mu : \mathrm{Fin}\,n \to \mathbb R$, and $w\in V$, if

$$
\operatorname{GlRel}(E),\qquad
\operatorname{IsUnitary}(\varepsilon,E),\qquad
\operatorname{IsWeight}(E,\mu,w),
$$

then for all $a,b\in\mathrm{Fin}\,n$, if $\varepsilon(a)\ne\varepsilon(b)$, then

$$
\|E_{a b}(w)\|^2-\|E_{b a}(w)\|^2
=
(\mu(a)-\mu(b))\|w\|^2.
$$

---

### D15. `Formalism.REAL.WDBound`

This proposition asserts that for every type $V$ in `Type` with `NormedAddCommGroup V` and `InnerProductSpace ℂ V`, every $n$, $\varepsilon$, $E$, $\mu$, and $w$, if

$$
\operatorname{GlRel}(E),\qquad
\operatorname{IsUnitary}(\varepsilon,E),\qquad
\operatorname{KHighest}(\varepsilon,E,\mu,w),
$$

then

$$
\operatorname{Re}\langle w,(\operatorname{Cas}E)(w)\rangle_{\mathbb C}
\le
\left(
\operatorname{nsq}(\mu+\rho_C(\varepsilon)-\rho_N(\varepsilon))
-
\operatorname{nsq}(\rho_C(\varepsilon)-\rho_N(\varepsilon))
\right)\|w\|^2.
$$

---

### D16. `Formalism.REAL.WDKind`

This proposition asserts that for every type $V$ in `Type` with `NormedAddCommGroup V` and `InnerProductSpace ℂ V`, every $n$, $\varepsilon$, $E$, $\lambda : \mathrm{Fin}\,n \to \mathbb R$, and $w\in V$, if

$$
\operatorname{GlRel}(E),\qquad
\operatorname{IsUnitary}(\varepsilon,E),\qquad
\operatorname{KHighest}(\varepsilon,E,\lambda+\rho_N(\varepsilon)-\rho_C(\varepsilon),w),
$$

and

$$
(\operatorname{Cas}E)(w)
=
\left(
\operatorname{nsq}(\lambda)
-
\operatorname{nsq}(\rho_C(\varepsilon)+\rho_N(\varepsilon))
:\mathbb R
\right)_{\mathbb C}\bullet w,
$$

then

$$
2\sum_a\sum_b
\begin{cases}
\|E_{b a}(w)\|^2, & \text{if } a<b \text{ and }\varepsilon(a)\ne\varepsilon(b),\\
0, & \text{otherwise}
\end{cases}
=
\left(
\operatorname{nsq}(\rho_C(\varepsilon)+\rho_N(\varepsilon))
-
\operatorname{nsq}(\rho_C(\varepsilon)-\rho_N(\varepsilon))
\right)\|w\|^2.
$$

Here the subscript $\mathbb C$ denotes coercion of the real scalar to $\mathbb C$.

---

### D17. `Formalism.REAL.RhoStd`

This proposition asserts that for every $n$, every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, and every $a\in\mathrm{Fin}\,n$,

$$
\rho_C(\varepsilon)(a)+\rho_N(\varepsilon)(a)
=
\frac{(n:\mathbb R)-1}{2}-(a:\mathbb R).
$$

---

### D18. `Formalism.REAL.RhoBound`

This proposition asserts that for every $n$ and every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$,

$$
\operatorname{nsq}(\rho_C(\varepsilon)+\rho_N(\varepsilon))
-
\operatorname{nsq}(\rho_C(\varepsilon)-\rho_N(\varepsilon))
\le
(n:\mathbb R)^3.
$$

---

### D19. `Formalism.REAL.WDExclude`

This proposition asserts that for every type $V$ in `Type` with `NormedAddCommGroup V` and `InnerProductSpace ℂ V`, every $n$, $\varepsilon$, $E$, $\lambda : \mathrm{Fin}\,n \to \mathbb R$, $w\in V$, and $a,b\in\mathrm{Fin}\,n$, if

$$
a<b,\qquad
\varepsilon(a)\ne\varepsilon(b),\qquad
w\ne 0,\qquad
\operatorname{GlRel}(E),\qquad
\operatorname{IsUnitary}(\varepsilon,E),
$$

and

$$
\operatorname{KHighest}\bigl(\varepsilon,E,
\lambda+\rho_N(\varepsilon)-\rho_C(\varepsilon)-\operatorname{root}(a,b),w\bigr),
$$

and

$$
(\operatorname{Cas}E)(w)
=
\left(
\operatorname{nsq}(\lambda)
-
\operatorname{nsq}(\rho_C(\varepsilon)+\rho_N(\varepsilon))
:\mathbb R
\right)_{\mathbb C}\bullet w,
$$

then

$$
2(\lambda(a)-\lambda(b))-2\le (n:\mathbb R)^3.
$$

---

### D20. `Formalism.REAL.SumSq`

This proposition asserts that for every type $V$ in `Type` with `NormedAddCommGroup V` and `InnerProductSpace ℂ V`, every $n$, $\varepsilon$, $E$, and $w\in V$, if

$$
\operatorname{IsUnitary}(\varepsilon,E),
$$

then

$$
\left(\sum_a\sum_b \|E_{a b}(w)\|^2 : \mathbb R\right)_{\mathbb C}
=
\left\langle
w,\,
\left(2\operatorname{CasK}(\varepsilon,E)-\operatorname{Cas}E\right)(w)
\right\rangle_{\mathbb C}.
$$

The real sum is coerced to $\mathbb C$.

---

### D21. `Formalism.REAL.CasKHighest`

This proposition asserts that for every type $V$ in `Type` with `AddCommGroup V` and `Module ℂ V`, every $n$, $\varepsilon$, $E$, $\mu$, and $w\in V$, if

$$
\operatorname{GlRel}(E),\qquad
\operatorname{KHighest}(\varepsilon,E,\mu,w),
$$

then

$$
(\operatorname{CasK}(\varepsilon,E))(w)
=
\left(
\operatorname{nsq}(\mu+\rho_C(\varepsilon))
-
\operatorname{nsq}(\rho_C(\varepsilon))
:\mathbb R
\right)_{\mathbb C}\bullet w.
$$

---

### D22. `Formalism.REAL.CasCentral`

This proposition asserts that for every type $A$ in `Type`, every ring structure on $A$, every $n$, every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, and every

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to A,
$$

if $\operatorname{GlRel}(E)$, then both of the following hold:

1. For all $c,d\in\mathrm{Fin}\,n$,

$$
(\operatorname{Cas}E)E_{c d}=E_{c d}(\operatorname{Cas}E).
$$

2. For all $c,d\in\mathrm{Fin}\,n$, if $\varepsilon(c)=\varepsilon(d)$, then

$$
(\operatorname{CasK}(\varepsilon,E))E_{c d}
=
E_{c d}(\operatorname{CasK}(\varepsilon,E)).
$$

All products are in the ring $A$.

---

### D23. `Formalism.REAL.tens`

Implicit parameters: types $V,W$ in `Type*`, `AddCommGroup V`, `Module ℂ V`, `AddCommGroup W`, `Module ℂ W`, and $n$. Explicit parameters:

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(V),
$$

$$
F : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(W).
$$

The definition is the family

$$
(\operatorname{tens}(E,F))_{a b}
:
\mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(V\otimes_{\mathbb C}W)
$$

given by

$$
(\operatorname{tens}(E,F))_{a b}
=
E_{a b}\otimes \operatorname{id}_W
+
\operatorname{id}_V\otimes F_{a b}.
$$

Here the tensor product of linear maps is the induced map on $V\otimes_{\mathbb C}W$.

---

### D24. `Formalism.REAL.Om`

Implicit parameters: types $V,W$ in `Type*`, `AddCommGroup V`, `Module ℂ V`, `AddCommGroup W`, `Module ℂ W`, and $n$. Explicit parameters:

$$
\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool},\qquad
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(V),
$$

$$
F : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(W).
$$

The definition is the endomorphism of $V\otimes_{\mathbb C}W$

$$
\operatorname{Om}(\varepsilon,E,F)
=
\sum_a\sum_b
\begin{cases}
E_{a b}\otimes F_{b a}, & \text{if }\varepsilon(a)=\varepsilon(b),\\
0, & \text{if }\varepsilon(a)\ne\varepsilon(b).
\end{cases}
$$

---

### D25. `Formalism.REAL.TensorCas`

This proposition asserts that for every types $V,W$ in `Type`, every `AddCommGroup` and complex module structures on $V$ and $W$, every $n$, every $\varepsilon$, and every

$$
E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(V),
$$

$$
F : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{Module.End}_{\mathbb C}(W),
$$

if

$$
\operatorname{GlRel}(E)\quad\text{and}\quad \operatorname{GlRel}(F),
$$

then both:

$$
\operatorname{GlRel}(\operatorname{tens}(E,F))
$$

and

$$
\operatorname{CasK}\bigl(\varepsilon,\operatorname{tens}(E,F)\bigr)
=
\operatorname{CasK}(\varepsilon,E)\otimes \operatorname{id}_W
+
\operatorname{id}_V\otimes \operatorname{CasK}(\varepsilon,F)
+
2\cdot \operatorname{Om}(\varepsilon,E,F).
$$

This is an equality of endomorphisms of $V\otimes_{\mathbb C}W$.

---

### D26. `Formalism.REAL.adj`

Implicit parameter: $n$. Explicit parameters: $a,b\in\mathrm{Fin}\,n$. The definition is the complex-linear endomorphism of the matrix space

$$
\mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,\mathbb C)
$$

given by

$$
\operatorname{adj}(a,b)
=
L_{M_{a b}} - R_{M_{a b}},
$$

where $M_{a b}=\operatorname{Matrix.single}(a,b,1)$ is the elementary matrix with $1$ in position $(a,b)$, $L_{M}$ is left multiplication by $M$, and $R_{M}$ is right multiplication by $M$. Thus it sends a matrix $X$ to

$$
M_{a b}X-XM_{a b}.
$$

---

### D27. `Formalism.REAL.CasKp`

This proposition asserts that for every $n$, every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, and every $a_0,b_0\in\mathrm{Fin}\,n$, if

$$
\varepsilon(a_0)\ne \varepsilon(b_0),
$$

$$
\forall c\in\mathrm{Fin}\,n,\ \varepsilon(c)=\varepsilon(a_0)\Rightarrow a_0\le c,
$$

and

$$
\forall c\in\mathrm{Fin}\,n,\ \varepsilon(c)=\varepsilon(b_0)\Rightarrow c\le b_0,
$$

then the following three statements hold:

1. The family $(a,b)\mapsto \operatorname{adj}(a,b)$ satisfies $\operatorname{GlRel}$ in the endomorphism ring of the matrix space.
2. The vector $M_{a_0 b_0}=\operatorname{Matrix.single}(a_0,b_0,1)$ satisfies

$$
\operatorname{KHighest}\bigl(\varepsilon,\ (a,b)\mapsto \operatorname{adj}(a,b),\ \operatorname{root}(a_0,b_0),\ M_{a_0 b_0}\bigr).
$$

3. In the matrix space,

$$
\operatorname{CasK}\bigl(\varepsilon,\ (a,b)\mapsto \operatorname{adj}(a,b)\bigr)(M_{a_0 b_0})
=
(n:\mathbb C)\bullet M_{a_0 b_0}.
$$

---

### D28. `Formalism.REAL.OmEigen`

This proposition asserts that for every $n$, every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, every $\lambda : \mathrm{Fin}\,n \to \mathbb R$, and every $a,b\in\mathrm{Fin}\,n$, if $a\ne b$, then

$$
\frac{
\left(
\operatorname{nsq}\bigl(\lambda+\rho_N(\varepsilon)-\rho_C(\varepsilon)+\operatorname{root}(a,b)+\rho_C(\varepsilon)\bigr)
-
\operatorname{nsq}(\rho_C(\varepsilon))
\right)
-(n:\mathbb R)
-
\left(
\operatorname{nsq}\bigl(\lambda+\rho_N(\varepsilon)-\rho_C(\varepsilon)+\rho_C(\varepsilon)\bigr)
-
\operatorname{nsq}(\rho_C(\varepsilon))
\right)
}{2}
$$

equals

$$
(\lambda(a)+\rho_N(\varepsilon)(a))
-
(\lambda(b)+\rho_N(\varepsilon)(b))
+1-\frac{(n:\mathbb R)}{2}.
$$

All operations on functions are pointwise.

---

### D29. `Formalism.REAL.UGap`

This proposition asserts that for every $n$, every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, every $\lambda : \mathrm{Fin}\,n \to \mathbb R$, every $g\in\mathbb R$, and every $a,b\in\mathrm{Fin}\,n$, if

$$
a<b,\qquad
\varepsilon(a)\ne\varepsilon(b),\qquad
g\le \lambda(a)-\lambda(b),
$$

then

$$
g-2(n:\mathbb R)
\le
(\lambda(a)+\rho_N(\varepsilon)(a))
-
(\lambda(b)+\rho_N(\varepsilon)(b))
+1-\frac{(n:\mathbb R)}{2}.
$$

---

### D30. `Formalism.REAL.GrowthIter`

This proposition asserts that for every type $V$ in `Type` with `NormedAddCommGroup V` and `NormedSpace ℂ V`, every complex-linear endomorphism

$$
X : \mathrm{Module.End}_{\mathbb C}(V),
$$

every sequence of complex submodules

$$
U : \mathbb N \to \mathrm{Submodule}_{\mathbb C}(V),
$$

and every $B,C\in\mathbb R$, if

$$
0\le B,\qquad 0\le C,
$$

and for every $j\in\mathbb N$ and every $w\in U_j$,

$$
X(w)\in U_{j+1}
\quad\text{and}\quad
\|X(w)\|\le C(B+j)\|w\|,
$$

then for every $j,k\in\mathbb N$ and every $w\in U_j$,

$$
\|(X^k)(w)\|\le C^k(B+j+k)^k\|w\|.
$$

Here $X^k$ is the $k$-fold composition power of $X$, and the real expressions use natural-number coercions.

---

### D31. `Formalism.REAL.TaylorRadius`

This proposition asserts that for all real $C,m,t$, if

$$
0\le C,\qquad 0\le m,\qquad 0\le t,\qquad
C\,t\,e<1,
$$

where $e=\operatorname{Real.exp}(1)$, then the real sequence

$$
k\mapsto
\frac{(C t)^k(m+k)^k}{(k!:\mathbb R)}
$$

is summable.

---

### D32. `Formalism.REAL.volU`

This is a function $\mathrm{volU}:\mathbb N\to\mathbb R$ defined by recursion:

$$
\operatorname{volU}(0)=1,
$$

and for every $i\in\mathbb N$,

$$
\operatorname{volU}(i+1)
=
\operatorname{volU}(i)\cdot
\frac{2\pi^{i+1}}{(i!:\mathbb R)}.
$$

Here $\pi$ is the real number $\operatorname{Real.pi}$, the power is the natural power, and $i!$ is the factorial of $i$ coerced to $\mathbb R$.

---

### D33. `Formalism.REAL.VolConst`

This proposition asserts that for every $n\in\mathbb N$,

$$
\operatorname{volU}(n)\prod_{i\in \operatorname{range}(n)} (i!:\mathbb R)
=
(2\pi)^n\pi^{\,n(n-1)/2},
$$

where the product is over $i=0,\dots,n-1$, the factorial is coerced to $\mathbb R$, and the exponent $n(n-1)/2$ is computed in $\mathbb N$ (so the subtraction $n-1$ is natural subtraction).

---

### D34. `Formalism.REAL.QuadraticInequalityBound`

This proposition asserts that for all real $A,p,t$ and every $n\in\mathbb N$, if

$$
0<A,\qquad 0\le p,\qquad 0\le t,
$$

and

$$
\frac{A p^2}{2}\le 4(n:\mathbb R)^4\,t\,p,
$$

then

$$
p\le \frac{8(n:\mathbb R)^4\,t}{A}.
$$
