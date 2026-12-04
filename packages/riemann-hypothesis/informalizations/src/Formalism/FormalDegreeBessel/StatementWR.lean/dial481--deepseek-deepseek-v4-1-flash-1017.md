---
module: "src/Formalism/FormalDegreeBessel/StatementWR.lean"
declarations: ["Formalism.QuantumDeterminants.OmX", "Formalism.QuantumDeterminants.WSm", "Formalism.QuantumDeterminants.wirt", "Formalism.QuantumDeterminants.wirtBar", "Formalism.QuantumDeterminants.pOp", "Formalism.QuantumDeterminants.pbOp", "Formalism.QuantumDeterminants.cOp", "Formalism.QuantumDeterminants.ciOp", "Formalism.QuantumDeterminants.cbOp", "Formalism.QuantumDeterminants.cbiOp", "Formalism.QuantumDeterminants.holoIdx", "Formalism.QuantumDeterminants.WeylFun"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d80fc1cc46405bdf9c48eadeac4b1b04d965403a756e629aa6dcbd16e7e4de04", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 5, "verified": 12, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.QuantumDeterminants`, in a noncomputable section, with the scoped `ContDiff` notation available. Complex conjugation is written $\overline{z}$, and $i$ denotes the complex imaginary unit. For several definitions there are ambient implicit variables $m:\mathbb N$ and a universe-polymorphic type $E$ with a normed additive commutative group structure and a normed complex vector space structure. The space $\operatorname{Fin} m \to \mathbb C$ is regarded as an $m$-tuple of complex numbers, with its real vector-space structure used for real Fréchet derivatives. In the propositions D13–D16, the quantified type $E$ is explicitly a type in Type $0$, not an arbitrary universe. The listed declarations are definitions; none is a theorem or an instance.

## D1. `Formalism.QuantumDeterminants.OmX`

For an explicit natural number $m$, `OmX m` is the subset of $\operatorname{Fin} m \to \mathbb C$ consisting of all tuples $x$ such that every coordinate $x_l$ is nonzero:

$$
\operatorname{OmX}(m)=\{x:\operatorname{Fin} m\to\mathbb C \mid \forall l,\ x_l\neq 0\}.
$$

There are no other parameters or assumptions.

## D2. `Formalism.QuantumDeterminants.WSm`

For explicit parameters $m:\mathbb N$ and $E$ a universe-polymorphic type, with implicit instance assumptions that $E$ is a normed additive commutative group and a normed complex vector space, `WSm m E` is the complex submodule of the function module $(\operatorname{Fin} m\to\mathbb C)\to E$ whose carrier consists of functions $f$ such that:

1. $f$ is real $C^\infty$ on $\operatorname{OmX}(m)$, i.e. $\operatorname{ContDiffOn}_{\mathbb R}^{\infty} f(\operatorname{OmX}(m))$;
2. for every $x\notin \operatorname{OmX}(m)$, one has $f(x)=0$.

The ambient addition and complex scalar multiplication are pointwise. As a `Submodule` term, its fields are:

- `carrier`: the set of functions described above;
- `zero_mem'`: the zero function is real $C^\infty$ on $\operatorname{OmX}(m)$ and vanishes outside it;
- `add_mem'`: if $f,g$ satisfy the two carrier conditions, then $f+g$ is real $C^\infty$ on $\operatorname{OmX}(m)$, because differentiability is closed under addition, and vanishes outside it, because both summands do;
- `smul_mem'`: if $a:\mathbb C$ and $f$ satisfies the carrier conditions, then $a\bullet f$ is real $C^\infty$ on $\operatorname{OmX}(m)$, because differentiability is closed under constant complex scalar multiplication, and vanishes outside it.

## D3. `Formalism.QuantumDeterminants.wirt`

Let $m,E$ be the ambient implicit variables, with the same assumptions on $E$, and let $l:\operatorname{Fin} m$, $f:(\operatorname{Fin} m\to\mathbb C)\to E$, and $x:\operatorname{Fin} m\to\mathbb C$ be explicit. Then

$$
\operatorname{wirt}(l,f,x)
=
\frac12 \bullet \left(
Df_x(e_l) - i \bullet Df_x(i e_l)
\right),
$$

where $Df_x$ is the real Fréchet derivative `fderiv ℝ f x`, $e_l$ is the tuple with coordinate $l$ equal to $1$ and all other coordinates $0$, and $i e_l$ is the tuple with coordinate $l$ equal to $i$ and all other coordinates $0$. The subtraction and scalar multiplication are in the complex vector space $E$.

## D4. `Formalism.QuantumDeterminants.wirtBar`

With the same ambient variables and explicit parameters $l,f,x$ as in D3,

$$
\operatorname{wirtBar}(l,f,x)
=
\frac12 \bullet \left(
Df_x(e_l) + i \bullet Df_x(i e_l)
\right).
$$

Here again $Df_x$ is the real Fréchet derivative at $x$, and $e_l$ and $i e_l$ are the same coordinate vectors as above.

## D5. `Formalism.QuantumDeterminants.pOp`

With ambient implicit $m,E$ and explicit $l:\operatorname{Fin} m$, $f:(\operatorname{Fin} m\to\mathbb C)\to E$, `pOp l f` is the function on $\operatorname{Fin} m\to\mathbb C$ defined by

$$
x\longmapsto
\begin{cases}
x_l \bullet \operatorname{wirt}(l,f,x), & x\in \operatorname{OmX}(m),\\
0, & x\notin \operatorname{OmX}(m).
\end{cases}
$$

The definition uses classical decidability for the membership test and is noncomputable. The scalar $x_l$ is complex and acts on $E$.

## D6. `Formalism.QuantumDeterminants.pbOp`

With the same ambient variables and explicit $l,f$,

$$
(\operatorname{pbOp} l f)(x)
=
\begin{cases}
\overline{x_l}\bullet \operatorname{wirtBar}(l,f,x), & x\in \operatorname{OmX}(m),\\
0, & x\notin \operatorname{OmX}(m).
\end{cases}
$$

Again the membership test uses classical decidability and the definition is noncomputable. Here $\overline{x_l}$ is the complex conjugate of $x_l$.

## D7. `Formalism.QuantumDeterminants.cOp`

For explicit $l:\operatorname{Fin} m$ and $f:(\operatorname{Fin} m\to\mathbb C)\to E$, with ambient implicit $m,E$,

$$
(\operatorname{cOp} l f)(x)=x_l\bullet f(x)
$$

for every $x:\operatorname{Fin} m\to\mathbb C$. This is pointwise multiplication by the coordinate $x_l$. There is no condition that $x\in\operatorname{OmX}(m)$.

## D8. `Formalism.QuantumDeterminants.ciOp`

For explicit $l:\operatorname{Fin} m$ and $f:(\operatorname{Fin} m\to\mathbb C)\to E$,

$$
(\operatorname{ciOp} l f)(x)=x_l^{-1}\bullet f(x).
$$

This is pointwise multiplication by the inverse of the coordinate $x_l$, using the total inverse operation on $\mathbb C$; in particular, the inverse of $0$ is $0$ in this convention.

## D9. `Formalism.QuantumDeterminants.cbOp`

For explicit $l:\operatorname{Fin} m$ and $f:(\operatorname{Fin} m\to\mathbb C)\to E$,

$$
(\operatorname{cbOp} l f)(x)=\overline{x_l}\bullet f(x).
$$

This is pointwise multiplication by the complex conjugate of the coordinate $x_l$.

## D10. `Formalism.QuantumDeterminants.cbiOp`

For explicit $l:\operatorname{Fin} m$ and $f:(\operatorname{Fin} m\to\mathbb C)\to E$,

$$
(\operatorname{cbiOp} l f)(x)=\left(\overline{x_l}\right)^{-1}\bullet f(x).
$$

This is pointwise multiplication by the inverse of the complex conjugate of the coordinate $x_l$, again using the total inverse operation on $\mathbb C$.

## D11. `Formalism.QuantumDeterminants.opL`

For ambient implicit $m,E$ and explicit $l:\operatorname{Fin} m$, `opL l` is the family of operators indexed by $\operatorname{Fin} 6$:

$$
\operatorname{opL}(l):\operatorname{Fin} 6\to
\left((\operatorname{Fin} m\to\mathbb C)\to E\right)\to
\left((\operatorname{Fin} m\to\mathbb C)\to E\right),
$$

with values

$$
\begin{aligned}
0&\mapsto \operatorname{pOp} l,\\
1&\mapsto \operatorname{cOp} l,\\
2&\mapsto \operatorname{ciOp} l,\\
3&\mapsto \operatorname{pbOp} l,\\
4&\mapsto \operatorname{cbOp} l,\\
5&\mapsto \operatorname{cbiOp} l.
\end{aligned}
$$

Thus $\operatorname{opL} l i$ denotes the $i$-th operator for $i=0,\dots,5$.

## D12. `Formalism.QuantumDeterminants.holoIdx`

For explicit $i:\operatorname{Fin} 6$, `holoIdx i` is the proposition

$$
(i:\mathbb N)<3.
$$

Thus it is true for $i=0,1,2$ and false for $i=3,4,5$. There are no other parameters.

## D13. `Formalism.QuantumDeterminants.PresOps`

`PresOps` is the proposition with no explicit parameters stating that for every natural number $m$, every type $E$ in Type $0$ equipped with a normed additive commutative group structure and a normed complex vector space structure, every $l:\operatorname{Fin} m$, every $i:\operatorname{Fin} 6$, and every $f:(\operatorname{Fin} m\to\mathbb C)\to E$,

$$
f\in \operatorname{WSm}(m,E)
\implies
\operatorname{opL}(l,i)(f)\in \operatorname{WSm}(m,E).
$$

This is a definition of a proposition, not an assertion or theorem.

## D14. `Formalism.QuantumDeterminants.LinOps`

`LinOps` is the proposition stating that for every natural number $m$, every type $E$ in Type $0$ with the same normed structures, every $l:\operatorname{Fin} m$, every $i:\operatorname{Fin} 6$, every $f,g:(\operatorname{Fin} m\to\mathbb C)\to E$, and every $a:\mathbb C$, if $f\in\operatorname{WSm}(m,E)$ and $g\in\operatorname{WSm}(m,E)$, then both of the following equalities of functions hold:

$$
\operatorname{opL}(l,i)(f+g)
=
\operatorname{opL}(l,i)(f)+\operatorname{opL}(l,i)(g),
$$

$$
\operatorname{opL}(l,i)(a\bullet f)
=
a\bullet \operatorname{opL}(l,i)(f).
$$

The addition and scalar multiplication on functions are pointwise.

## D15. `Formalism.QuantumDeterminants.WeylFun`

`WeylFun` is the proposition stating that for every natural number $m$, every type $E$ in Type $0$ with the same normed structures, every $l:\operatorname{Fin} m$, and every $f:(\operatorname{Fin} m\to\mathbb C)\to E$, if $f\in\operatorname{WSm}(m,E)$, then all six of the following equalities hold:

$$
\operatorname{cOp}_l(\operatorname{ciOp}_l f)=f,
$$

$$
\operatorname{ciOp}_l(\operatorname{cOp}_l f)=f,
$$

$$
\operatorname{pOp}_l(\operatorname{cOp}_l f)
=
\operatorname{cOp}_l(\operatorname{pOp}_l f)+\operatorname{cOp}_l f,
$$

$$
\operatorname{cbOp}_l(\operatorname{cbiOp}_l f)=f,
$$

$$
\operatorname{cbiOp}_l(\operatorname{cbOp}_l f)=f,
$$

$$
\operatorname{pbOp}_l(\operatorname{cbOp}_l f)
=
\operatorname{cbOp}_l(\operatorname{pbOp}_l f)+\operatorname{cbOp}_l f.
$$

Here the subscripts abbreviate the operators from D5–D10.

## D16. `Formalism.QuantumDeterminants.CommFun`

`CommFun` is the proposition stating that for every natural number $m$, every type $E$ in Type $0$ with the same normed structures, every $l,k:\operatorname{Fin} m$, every $i,j:\operatorname{Fin} 6$, and every $f:(\operatorname{Fin} m\to\mathbb C)\to E$, if $f\in\operatorname{WSm}(m,E)$ and

$$
l\neq k \quad\text{or}\quad
\bigl(\operatorname{holoIdx}(i)\iff \neg \operatorname{holoIdx}(j)\bigr),
$$

then

$$
\operatorname{opL}(l,i)\bigl(\operatorname{opL}(k,j)(f)\bigr)
=
\operatorname{opL}(k,j)\bigl(\operatorname{opL}(l,i)(f)\bigr).
$$

Thus when the coordinates are distinct there is no further index restriction; when the coordinates are equal, the condition says that exactly one of the two indices lies in $\{0,1,2\}$.

## D17. `Formalism.QuantumDeterminants.AdjFun`

`AdjFun` is the proposition stating the following. For every natural number $m$, every $l:\operatorname{Fin} m$, and every pair of complex-valued functions

$$
f,g:(\operatorname{Fin} m\to\mathbb C)\to\mathbb C,
$$

if

$$
f\in\operatorname{WSm}(m,\mathbb C),\qquad
g\in\operatorname{WSm}(m,\mathbb C),
$$

and if $f$ and $g$ have compact support and their topological supports satisfy

$$
\operatorname{tsupport}(f)\subseteq \operatorname{OmX}(m),\qquad
\operatorname{tsupport}(g)\subseteq \operatorname{OmX}(m),
$$

then

$$
\int_x \operatorname{pOp}_l(f)(x)\,\overline{g(x)}\,
\left(\prod_{k:\operatorname{Fin} m}\|x_k\|^2\right)^{-1}
=
-\int_x f(x)\,\overline{\operatorname{pbOp}_l(g)(x)}\,
\left(\prod_{k:\operatorname{Fin} m}\|x_k\|^2\right)^{-1}.
$$

The integrals are over $x:\operatorname{Fin} m\to\mathbb C$ with respect to the default volume measure on the underlying real vector space, and are complex-valued. The factor $\left(\prod_k\|x_k\|^2\right)^{-1}$ is a real number, coerced to a complex scalar in the multiplication. The topological support `tsupport` is the closure of the set where the function is nonzero.
