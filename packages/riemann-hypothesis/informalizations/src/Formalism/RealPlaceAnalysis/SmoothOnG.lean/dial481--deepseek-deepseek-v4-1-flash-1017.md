---
module: "src/Formalism/RealPlaceAnalysis/SmoothOnG.lean"
declarations: ["Formalism.REAL.cpart1", "Formalism.REAL.cpart2", "Formalism.REAL.Rd", "Formalism.REAL.Ec", "Formalism.REAL.Eab", "Formalism.REAL.CpartMem", "Formalism.REAL.RdLeft"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0ad076dc4e1d1568c9e87a3439968ac2cd9d2e4fe058113daa8b46c8875189e5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 6, "verified": 7, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, is a noncomputable section, opens the matrix namespace, and opens the `ContDiff` scope. It locally enables the matrix normed additive commutative group and normed space instances, so that matrix exponential, derivatives, Fréchet derivatives, and differentiability make sense for complex matrices.

Throughout, fix a natural number $n$ and write $M_n$ for the type of $n\times n$ complex matrices. Write $J_\varepsilon$ for `Formalism.REAL.Jm ε`, and write $Z^*$ for the conjugate transpose of a matrix $Z$. The reference predicates `Formalism.REAL.inUJ`, `Formalism.REAL.inG`, etc. are used as supplied. All types appearing below are concrete ordinary types in `Type`, not universe-polymorphic ones; the propositions defined are in `Prop`. Several listed declarations are definitions of propositions, not theorems proving them.

## D1. `Formalism.REAL.cpart1`

For $n$ implicit, $\varepsilon : \mathrm{Fin}(n)\to \mathrm{Bool}$ explicit, and $Z : M_n$ explicit, the definition returns a matrix in $M_n$, namely

$$
\operatorname{cpart1}(\varepsilon,Z)
=
\frac12\left(Z-J_\varepsilon Z^* J_\varepsilon\right).
$$

The scalar $\frac12$ is complex scalar multiplication. There are no additional assumptions.

## D2. `Formalism.REAL.cpart2`

For $n$ implicit, $\varepsilon : \mathrm{Fin}(n)\to \mathrm{Bool}$ explicit, and $Z : M_n$ explicit, the definition returns a matrix in $M_n$, namely

$$
\operatorname{cpart2}(\varepsilon,Z)
=
\frac{1}{2i}\left(Z+J_\varepsilon Z^* J_\varepsilon\right),
$$

where $i$ is the complex imaginary unit. There are no additional assumptions.

## D3. `Formalism.REAL.SmoothOnG`

For $n$ implicit, $\varepsilon : \mathrm{Fin}(n)\to \mathrm{Bool}$ explicit, and $f:M_n\to\mathbb C$ explicit, the definition gives a proposition `SmoothOnG ε f` meaning:

for every $g_0\in M_n$ with $\operatorname{inUJ}(\varepsilon,g_0)$, there exist a set $U\subseteq M_n$ and a function $F:M_n\to\mathbb C$ such that

$$
U \text{ is open},\quad
g_0\in U,\quad
F \text{ is } C^\infty \text{ on } U \text{ over } \mathbb R,
$$

and for every $g\in U$ satisfying $\operatorname{inUJ}(\varepsilon,g)$, one has $f(g)=F(g)$.

Thus smoothness is required only near the $J_\varepsilon$-unitary set, and the extension $F$ need only agree with $f$ on that set inside $U$.

## D4. `Formalism.REAL.Rd`

For $n$ implicit, $X:M_n$ explicit, and $f:M_n\to\mathbb C$ explicit, the definition returns a function $M_n\to\mathbb C$ given by

$$
g\longmapsto
\left.\frac{d}{dt}\right|_{t=0}
f\!\left(g\exp(tX)\right),
$$

where $t$ is a real variable, $t$ is coerced to a complex scalar, and $\exp$ is the matrix exponential. The derivative is the real derivative at $0$ of the real one-variable function $t\mapsto f(g\exp(tX))$. There are no additional assumptions.

## D5. `Formalism.REAL.Ec`

For $n$ implicit, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$ explicit, $Z:M_n$ explicit, and $f:M_n\to\mathbb C$ explicit, the definition returns a function $M_n\to\mathbb C$ given by

$$
g\longmapsto
\operatorname{Rd}_{\operatorname{cpart1}(\varepsilon,Z)} f(g)
+
i\,\operatorname{Rd}_{\operatorname{cpart2}(\varepsilon,Z)} f(g),
$$

where $i$ is the complex imaginary unit and addition and multiplication are in $\mathbb C$. There are no additional assumptions.

## D6. `Formalism.REAL.Eab`

For $n$ implicit, $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$ explicit, indices $a,b:\mathrm{Fin}(n)$ explicit, and $f:M_n\to\mathbb C$ explicit, the definition returns a function $M_n\to\mathbb C$ given by

$$
\operatorname{Eab}(\varepsilon,a,b,f)
=
\operatorname{Ec}\!\left(\varepsilon,\operatorname{single}(a,b,1),f\right),
$$

where $\operatorname{single}(a,b,1)$ is the matrix with entry $1$ in row $a$, column $b$, and all other entries $0$. There are no additional assumptions.

## D7. `Formalism.REAL.CpartMem`

This declaration has no parameters and defines a proposition. It says that for every natural number $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and every $Z:M_n$,

$$
\operatorname{inG}\!\left(\varepsilon,\operatorname{cpart1}(\varepsilon,Z)\right),
$$

and

$$
\operatorname{inG}\!\left(\varepsilon,\operatorname{cpart2}(\varepsilon,Z)\right),
$$

and

$$
Z=\operatorname{cpart1}(\varepsilon,Z)+i\,\operatorname{cpart2}(\varepsilon,Z),
$$

and finally, if $\operatorname{inG}(\varepsilon,Z)$, then

$$
\operatorname{cpart1}(\varepsilon,Z)=Z
\quad\text{and}\quad
\operatorname{cpart2}(\varepsilon,Z)=0.
$$

Here $i\,\operatorname{cpart2}(\varepsilon,Z)$ is complex scalar multiplication on matrices. This is a definition of the proposition, not a proof of it.

## D8. `Formalism.REAL.RdExt`

This declaration has no parameters and defines a proposition. It says that for every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every pair of functions $f,F:M_n\to\mathbb C$, every set $U\subseteq M_n$, and every $g,X:M_n$, the following implication holds.

Assume, in order:

$$
U \text{ is open},\quad
g\in U,\quad
\operatorname{inUJ}(\varepsilon,g),
$$

$$
F \text{ is } C^\infty \text{ on } U \text{ over } \mathbb R,
$$

$$
\forall h\in U,\ \operatorname{inUJ}(\varepsilon,h)\Rightarrow f(h)=F(h),
$$

and

$$
\operatorname{inG}(\varepsilon,X).
$$

Then

$$
\operatorname{Rd}_X f(g)
=
\left(\operatorname{fderiv}_{\mathbb R} F(g)\right)(gX),
$$

where $\operatorname{fderiv}_{\mathbb R} F(g)$ is the real Fréchet derivative of $F$ at $g$, applied to the matrix product $gX$. This is a definition of the proposition, not a proof of it.

## D9. `Formalism.REAL.RdSmooth`

This declaration has no parameters and defines a proposition. It says that for every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $f:M_n\to\mathbb C$, and every $X:M_n$, if

$$
\operatorname{SmoothOnG}(\varepsilon,f)
\quad\text{and}\quad
\operatorname{inG}(\varepsilon,X),
$$

then

$$
\operatorname{SmoothOnG}\!\left(\varepsilon,\operatorname{Rd}_X f\right).
$$

Thus the directional derivative operator $\operatorname{Rd}_X$ preserves the smoothness condition on the $J_\varepsilon$-unitary set, under the assumption that $X$ lies in the relevant Lie algebra condition. This is a definition of the proposition, not a proof of it.

## D10. `Formalism.REAL.RdLin`

This declaration has no parameters and defines a proposition. It says that for every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $f,f':M_n\to\mathbb C$, every $X,Y:M_n$, every real scalar $r:\mathbb R$, every complex scalar $c:\mathbb C$, and every $g:M_n$, the following implication holds.

Assume, in order:

$$
\operatorname{SmoothOnG}(\varepsilon,f),\quad
\operatorname{SmoothOnG}(\varepsilon,f'),\quad
\operatorname{inG}(\varepsilon,X),\quad
\operatorname{inG}(\varepsilon,Y),\quad
\operatorname{inUJ}(\varepsilon,g).
$$

Then all three identities hold:

$$
\operatorname{Rd}_{X+Y} f(g)
=
\operatorname{Rd}_X f(g)+\operatorname{Rd}_Y f(g),
$$

$$
\operatorname{Rd}_{(r:\mathbb C)X} f(g)
=
(r:\mathbb C)\,\operatorname{Rd}_X f(g),
$$

and

$$
\operatorname{Rd}_X\!\left(h\mapsto f(h)+c\,f'(h)\right)(g)
=
\operatorname{Rd}_X f(g)
+
c\,\operatorname{Rd}_X f'(g).
$$

Here $r$ is first regarded as a real number and then coerced to a complex scalar. This is a definition of the proposition, not a proof of it.

## D11. `Formalism.REAL.RdBracket`

This declaration has no parameters and defines a proposition. It says that for every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $f:M_n\to\mathbb C$, and every $X,Y,g:M_n$, if

$$
\operatorname{SmoothOnG}(\varepsilon,f),\quad
\operatorname{inG}(\varepsilon,X),\quad
\operatorname{inG}(\varepsilon,Y),\quad
\operatorname{inUJ}(\varepsilon,g),
$$

then

$$
\operatorname{Rd}_X(\operatorname{Rd}_Y f)(g)
-
\operatorname{Rd}_Y(\operatorname{Rd}_X f)(g)
=
\operatorname{Rd}_{XY-YX} f(g).
$$

This is a definition of the proposition, not a proof of it.

## D12. `Formalism.REAL.EabGl`

This declaration has no parameters and defines a proposition. It says that for every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, every $f:M_n\to\mathbb C$, every $a,b,c,d:\mathrm{Fin}(n)$, and every $g:M_n$, if

$$
\operatorname{SmoothOnG}(\varepsilon,f)
\quad\text{and}\quad
\operatorname{inUJ}(\varepsilon,g),
$$

then

$$
\operatorname{Eab}_{\varepsilon,a,b}\!\left(\operatorname{Eab}_{\varepsilon,c,d}f\right)(g)
-
\operatorname{Eab}_{\varepsilon,c,d}\!\left(\operatorname{Eab}_{\varepsilon,a,b}f\right)(g)
=
\begin{cases}
\operatorname{Eab}_{\varepsilon,a,d} f(g), & b=c,\\
0, & b\ne c,
\end{cases}
-
\begin{cases}
\operatorname{Eab}_{\varepsilon,c,b} f(g), & d=a,\\
0, & d\ne a.
\end{cases}
$$

The equalities $b=c$ and $d=a$ are equalities in $\mathrm{Fin}(n)$. This is a definition of the proposition, not a proof of it.

## D13. `Formalism.REAL.RdLeft`

This declaration has no parameters and defines a proposition. It says that for every $n$, every $f:M_n\to\mathbb C$, and every $X,h,g:M_n$,

$$
\operatorname{Rd}_X\!\left(x\mapsto f(hx)\right)(g)
=
\operatorname{Rd}_X f(hg),
$$

where $hx$ and $hg$ are matrix products. There are no openness, unitarity, or Lie-algebra assumptions. This is a definition of the proposition, not a proof of it.
