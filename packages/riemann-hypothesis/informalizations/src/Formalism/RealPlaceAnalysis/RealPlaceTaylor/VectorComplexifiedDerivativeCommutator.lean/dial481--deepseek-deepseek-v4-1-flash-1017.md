---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/VectorComplexifiedDerivativeCommutator.lean"
declarations: ["Formalism.REAL.vector_right_derivative_extends", "Formalism.REAL.vector_right_derivative_left_invariant", "Formalism.REAL.rdSmoothV_of", "Formalism.REAL.rdLinV_of", "Formalism.REAL.rdBracketV_of", "Formalism.REAL.eabGlV_of", "Formalism.REAL.rdVPair_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2995f45e0ad03efd1d32373846fbeb9446c4ee747c9b3e75623ce9f7fc7dfcb5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 6, "verified": 7, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.REAL`. The module is a noncomputable section. It opens `Matrix`, `Filter`, and `Topology`, and opens the scoped notation `ContDiff`. It locally activates the matrix instances for normed additive commutative group and normed space, so matrix spaces carry their usual normed vector-space structure for differentiability and derivatives.

Write $M_n$ for the matrix algebra $\mathrm{Mat}_{n\times n}(\mathbb C)$. For $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, the reference definitions give $J_m(\varepsilon)$, and the predicates `inG ε X` and `inUJ ε g`. In words, `inG ε X` means

$$
X^\* J_m(\varepsilon)+J_m(\varepsilon)X=0,
$$

and `inUJ ε g` means

$$
g^\* J_m(\varepsilon)g=J_m(\varepsilon).
$$

Here $X^\*$ is the conjugate transpose. The two “complex parts” used below are

$$
\operatorname{cpart1}_\varepsilon(Z)
=\frac12\bigl(Z-J_m(\varepsilon)Z^\*J_m(\varepsilon)\bigr),
$$

$$
\operatorname{cpart2}_\varepsilon(Z)
=\frac{1}{2i}\bigl(Z+J_m(\varepsilon)Z^\*J_m(\varepsilon)\bigr).
$$

For a function $f:M_n\to E$, where $E$ is a type with a normed additive commutative group structure and a complex normed vector-space structure, the right derivative is

$$
\operatorname{RdV}_X f(g)
=\left.\frac{d}{dt}\right|_{t=0}
f\bigl(g\exp((t:\mathbb C)\cdot X)\bigr),
$$

where $t$ is real and is embedded in $\mathbb C$. The complexified derivative is

$$
\operatorname{EcV}_\varepsilon(Z,f)(g)
=\operatorname{RdV}_{\operatorname{cpart1}_\varepsilon(Z)}f(g)
+i\cdot \operatorname{RdV}_{\operatorname{cpart2}_\varepsilon(Z)}f(g).
$$

For indices $a,b:\mathrm{Fin}\,n$, the elementary derivative is

$$
\operatorname{EabV}_\varepsilon(a,b,f)(g)
=\operatorname{EcV}_\varepsilon\bigl(\text{the matrix with }1\text{ at }(a,b)\text{ and }0\text{ elsewhere},f\bigr)(g),
$$

which is `Matrix.single a b 1` in the reference material.

The predicate `SmoothOnGV ε f` means: for every $g_0$ with `inUJ ε g₀`, there are an open set $U\subseteq M_n$ and a function $F:M_n\to E$ such that $g_0\in U$, $F$ is $C^\infty$ on $U$ over $\mathbb R$, and $f=F$ on $U\cap\{g:\text{inUJ }\varepsilon\,g\}$.

In declarations D6–D11 the section variables are implicitly fixed: $n:\mathbb N$, $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, and a type $E$ lying in `Type` (i.e. Type 0), equipped with `NormedAddCommGroup E` and `NormedSpace ℂ E`. In D13 the two auxiliary types $E$ and $E'$ also lie in `Type`, not in an arbitrary universe.

---

## D1. `Formalism.REAL.vector_right_derivative_extends`

The theorem asserts the proposition `Formalism.REAL.RdExtV`. Spelled out, for every $n$, every $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$, every type $E$ in `Type` with `NormedAddCommGroup E` and `NormedSpace ℂ E`, every $f,F:M_n\to E$, every open $U\subseteq M_n$, and every $g,X\in M_n$, if

1. $g\in U$,
2. `inUJ ε g`,
3. $F$ is $C^\infty$ on $U$ over $\mathbb R$,
4. for every $h\in U$, if `inUJ ε h`, then $f(h)=F(h)$,
5. `inG ε X`,

then

$$
\operatorname{RdV}_X f(g)
= \bigl(D_{\mathbb R}F\bigr)(g)(gX).
$$

Here $D_{\mathbb R}F(g)$ is the real Fréchet derivative of $F$ at $g$.

Proof outline: the proof unfolds $\operatorname{RdV}$. It uses `hasDerivAt_mul_exp_smul_zero` to see that

$$
t\mapsto g\exp((t:\mathbb C)X)
$$

has derivative $gX$ at $0$, with value $g$ at $0$. Since $F$ is $C^\infty$ on the open set $U$, it is differentiable at $g$, so the chain rule gives the derivative of $t\mapsto F(g\exp(tX))$ at $0$ as $D_{\mathbb R}F(g)(gX)$. By continuity of the exponential curve, for $t$ near $0$ the point $g\exp(tX)$ lies in $U$. For such $t$, the hypotheses `inUJ ε g` and `inG ε X` imply that the exponential factor stays in the indefinite unitary group, using `exp_indefinite_unitary_holds` and `indefinite_unitary_mul_mem`; hence $f=F$ on that curve near $0$. Therefore the derivative of $f$ along the curve equals that of $F$, yielding the stated equality.

---

## D2. `Formalism.REAL.vector_right_derivative_left_invariant`

The theorem asserts the proposition `Formalism.REAL.RdLeftV`. Spelled out, for every $n$, every type $E$ in `Type` with `NormedAddCommGroup E` and `NormedSpace ℂ E`, every $f:M_n\to E$, and every $X,h,g\in M_n$,

$$
\operatorname{RdV}_X\bigl(x\mapsto f(hx)\bigr)(g)
=
\operatorname{RdV}_X f(hg).
$$

There are no smoothness or Lie-algebra hypotheses.

Proof: unfold both sides. The identity follows immediately from associativity of matrix multiplication:

$$
(h g)\exp(tX)=h\bigl(g\exp(tX)\bigr).
$$

---

## D3. `Formalism.REAL.rdSmoothV_of`

Given a proof $h$ of `Formalism.REAL.RdExtV`, the theorem proves `Formalism.REAL.RdSmoothV`. Spelled out, for every $n$, every $\varepsilon$, every type $E$ in `Type` with `NormedAddCommGroup E` and `NormedSpace ℂ E`, every $f:M_n\to E$, and every $X\in M_n$, if `SmoothOnGV ε f` and `inG ε X`, then

$$
\text{SmoothOnGV ε (RdV X f)}.
$$

That is, the function $g\mapsto \operatorname{RdV}_X f(g)$ is again locally $C^\infty$ on the indefinite unitary set.

Proof outline: fix $g_0$ with `inUJ ε g₀`. From `SmoothOnGV ε f`, choose an open neighbourhood $U$ of $g_0$ and a smooth extension $F$ of $f$ on $U$. The proof uses the same open set $U$ and defines the extension

$$
G(x)=D_{\mathbb R}F(x)(xX).
$$

The derivative map $x\mapsto D_{\mathbb R}F(x)$ is $C^\infty$ on $U$ because $F$ is $C^\infty$ on the open set $U$, using `contDiffOn_infty_iff_fderiv_of_isOpen`. Right multiplication by $X$ is a continuous linear map and is smooth. Hence $G$ is $C^\infty$ on $U$. For $x\in U$ with `inUJ ε x`, the already proved extension theorem D1 gives

$$
\operatorname{RdV}_X f(x)=D_{\mathbb R}F(x)(xX)=G(x).
$$

Thus `RdV X f` has the required local smooth extension at every point of the indefinite unitary set.

---

## D4. `Formalism.REAL.rdLinV_of`

Given a proof $h$ of `Formalism.REAL.RdExtV`, the theorem proves `Formalism.REAL.RdLinV`. Spelled out, for every $n,\varepsilon,E,f,f',X,Y,r,c,g$, if

- `SmoothOnGV ε f`,
- `SmoothOnGV ε f'`,
- `inG ε X`,
- `inG ε Y`,
- `inUJ ε g`,

then all three equalities hold:

1. 

$$
\operatorname{RdV}_{X+Y}f(g)
=\operatorname{RdV}_X f(g)+\operatorname{RdV}_Y f(g).
$$

2. If $r_{\mathbb C}$ denotes the image of the real number $r$ in $\mathbb C$, then

$$
\operatorname{RdV}_{r_{\mathbb C}X}f(g)
=r_{\mathbb C}\cdot \operatorname{RdV}_X f(g),
$$

where the scalar on the right acts on the vector space $E$.
3. For complex $c$,

$$
\operatorname{RdV}_X\bigl(f+c\,f'\bigr)(g)
=\operatorname{RdV}_X f(g)+c\cdot \operatorname{RdV}_X f'(g).
$$

Proof outline: choose local smooth extensions $F$ and $F'$ of $f$ and $f'$ near $g$. The extension theorem D1 expresses each right derivative as the Fréchet derivative of the corresponding extension at $g$, applied to $g$ times the matrix direction. For the first equality, use that $X+Y$ is again `inG` (via `lie_algebra_add_mem`), and use additivity of the Fréchet derivative in its argument. For the second, use `lie_algebra_real_smul_mem` and real/complex scalar linearity of the derivative. For the third, use the smooth extension $F+cF'$ on the intersection of the two open neighbourhoods and the derivative rule for sums and constant scalar multiples. The three statements are proved in that order.

---

## D5. `Formalism.REAL.rdBracketV_of`

Given $h:\text{RdExtV}$ and a proof `_hs : RdSmoothV`, the theorem proves `Formalism.REAL.RdBracketV`. Spelled out, for every $n,\varepsilon,E,f,X,Y,g$, if

- `SmoothOnGV ε f`,
- `inG ε X`,
- `inG ε Y`,
- `inUJ ε g`,

then

$$
\operatorname{RdV}_X(\operatorname{RdV}_Y f)(g)
-
\operatorname{RdV}_Y(\operatorname{RdV}_X f)(g)
=
\operatorname{RdV}_{XY-YX}f(g).
$$

The proof does not use the supplied `_hs : RdSmoothV`.

Proof outline: choose a local smooth extension $F$ of $f$ near $g$. Define

$$
G_X(y)=D_{\mathbb R}F(y)(yX),\qquad
G_Y(y)=D_{\mathbb R}F(y)(yY).
$$

These are smooth on the same open set. Applying D1 first to $\operatorname{RdV}_Y f$ and then to $X$ expresses $\operatorname{RdV}_X(\operatorname{RdV}_Y f)(g)$ as the derivative at $g$ of $y\mapsto D_{\mathbb R}F(y)(yY)$ in direction $gX$. Similarly, $\operatorname{RdV}_Y(\operatorname{RdV}_X f)(g)$ is the derivative of $y\mapsto D_{\mathbb R}F(y)(yX)$ in direction $gY$. The product rule gives

$$
D_{\mathbb R}F(g)(gX\,Y)
+
D^2_{\mathbb R}F(g)(gX)(gY),
$$

and similarly with $X$ and $Y$ interchanged. Since $F$ is $C^\infty$ on an open neighbourhood of $g$, its second derivative is symmetric at $g$: the two mixed second derivatives cancel. Finally, a private computation shows that the commutator $XY-YX$ is again `inG` when $X$ and $Y$ are, and D1 gives

$$
\operatorname{RdV}_{XY-YX}f(g)
=D_{\mathbb R}F(g)\bigl(g(XY-YX)\bigr).
$$

Expanding $g(XY-YX)=gXY-gYX$ and cancelling the symmetric second derivatives yields the desired equality.

---

## D6. `Formalism.REAL.vector_right_derivative_neg`

In the section variables $n,\varepsilon,E$, let `hl : RdLinV`, let $f:M_n\to E$, and let $B,g\in M_n$. If

- `SmoothOnGV ε f`,
- `inG ε B`,
- `inUJ ε g`,

then

$$
\operatorname{RdV}_{-B}f(g)
=
-\operatorname{RdV}_{B}f(g).
$$

Here $f$, $B$, and $g$ are implicit arguments of the lemma; `hl`, the smoothness hypothesis, `inG ε B`, and `inUJ ε g` are explicit.

Proof: use the second component of the linearity proposition `hl` with $X=B$, $Y=B$, $r=-1$, and $c=0$. Since the real number $-1$ maps to the complex scalar $-1$, and $(-1)_{\mathbb C}\cdot B=-B$, the scalar-linearity identity gives the result.

---

## D7. `Formalism.REAL.vector_right_derivative_add`

In the same section variables, let `hl : RdLinV`, $f:M_n\to E$, and $A,B,g\in M_n$. If

- `SmoothOnGV ε f`,
- `inG ε A`,
- `inG ε B`,
- `inUJ ε g`,

then

$$
\operatorname{RdV}_{A+B}f(g)
=
\operatorname{RdV}_{A}f(g)+\operatorname{RdV}_{B}f(g).
$$

Again $f,A,B,g$ are implicit; `hl` and the three hypotheses are explicit.

Proof: this is exactly the first component of `hl`, applied with $X=A$, $Y=B$, $r=0$, and $c=0$.

---

## D8. `Formalism.REAL.vector_right_derivative_sub`

In the same section variables, let `hl : RdLinV`, $f:M_n\to E$, and $A,B,g\in M_n$. If

- `SmoothOnGV ε f`,
- `inG ε A`,
- `inG ε B`,
- `inUJ ε g`,

then

$$
\operatorname{RdV}_{A-B}f(g)
=
\operatorname{RdV}_{A}f(g)-\operatorname{RdV}_{B}f(g).
$$

Proof: first check directly from the defining equation of `inG` that $-B$ is again `inG` when $B$ is. Rewrite $A-B$ as $A+(-B)$. Apply the addition result D7 to $A$ and $-B$, apply the negation result D6 to $B$, and rearrange using the identity $u-v=u+(-v)$.

---

## D9. `Formalism.REAL.vector_complexified_derivative_sub`

In the same section variables, let `hl : RdLinV`, $f:M_n\to E$, $g\in M_n$, and $Z,W\in M_n$. If

- `SmoothOnGV ε f`,
- `inUJ ε g`,

then

$$
\operatorname{EcV}_\varepsilon(Z-W,f)(g)
=
\operatorname{EcV}_\varepsilon(Z,f)(g)
-
\operatorname{EcV}_\varepsilon(W,f)(g).
$$

Here $f$ and $g$ are implicit arguments; `hl`, the smoothness hypothesis, `inUJ ε g`, and the matrices $Z,W$ are explicit.

Proof outline: first compute that `cpart1` and `cpart2` are additive in their matrix argument:

$$
\operatorname{cpart1}_\varepsilon(Z-W)
=\operatorname{cpart1}_\varepsilon(Z)-\operatorname{cpart1}_\varepsilon(W),
$$

and similarly for `cpart2`. The definitions of `cpart1` and `cpart2` are linear in $Z$. Also, for every $Z$, both `cpart1 ε Z` and `cpart2 ε Z` are `inG`; this is checked by direct expansion using $J_m(\varepsilon)^2=1$ and $J_m(\varepsilon)^*=J_m(\varepsilon)$. Then the subtraction rule D8 is applied to the `cpart1` directions and to the `cpart2` directions. Finally, use $i(u-v)=iu-iv$ and rearrange.

---

## D10. `Formalism.REAL.vector_complexified_derivative_zero`

In the same section variables, for every $\varepsilon$, every $f:M_n\to E$, and every $g\in M_n$,

$$
\operatorname{EcV}_\varepsilon(0,f)(g)=0.
$$

Here $\varepsilon,f,g$ are explicit arguments; $n$ and $E$ are implicit. There are no smoothness or group-membership hypotheses.

Proof: by definition,

$$
\operatorname{cpart1}_\varepsilon(0)=0,\qquad
\operatorname{cpart2}_\varepsilon(0)=0.
$$

Therefore both right derivatives are derivatives of the constant curve $t\mapsto f(g\exp(t\cdot 0))=f(g)$, hence both vanish. Thus the complexified derivative is zero.

---

## D11. `Formalism.REAL.vector_complexified_derivative_commutator`

Let `hl : RdLinV`, `hb : RdBracketV`, and `hs : RdSmoothV`. For fixed $n,\varepsilon,E$, let $f:M_n\to E$, $Z,W,g\in M_n$. If

- `SmoothOnGV ε f`,
- `inUJ ε g`,

then

$$
\operatorname{EcV}_\varepsilon\bigl(Z,\operatorname{EcV}_\varepsilon(W,f)\bigr)(g)
-
\operatorname{EcV}_\varepsilon\bigl(W,\operatorname{EcV}_\varepsilon(Z,f)\bigr)(g)
=
\operatorname{EcV}_\varepsilon(ZW-WZ,f)(g).
$$

Here `hl`, `hb`, `hs`, $\varepsilon$, $f$, $Z,W,g$, the smoothness hypothesis, and `inUJ ε g` are explicit; $n$ and $E$ are implicit.

Proof outline: decompose

$$
Z=A_1+iA_2,\qquad W=B_1+iB_2,
$$

where $A_1=\operatorname{cpart1}_\varepsilon(Z)$, $A_2=\operatorname{cpart2}_\varepsilon(Z)$, $B_1=\operatorname{cpart1}_\varepsilon(W)$, and $B_2=\operatorname{cpart2}_\varepsilon(W)$. All four matrices are `inG`. The complexified derivative is linear in its direction, so the left-hand side expands into four terms of the form

$$
\operatorname{RdV}_{A_i}\bigl(\operatorname{RdV}_{B_j}f\bigr)(g)
$$

with signs and powers of $i$. The bracket identity `hb` replaces each difference

$$
\operatorname{RdV}_{A_i}\bigl(\operatorname{RdV}_{B_j}f\bigr)(g)
-
\operatorname{RdV}_{B_j}\bigl(\operatorname{RdV}_{A_i}f\bigr)(g)
$$

by

$$
\operatorname{RdV}_{A_iB_j-B_jA_i}f(g).
$$

The smoothness proposition `hs` is used to know that the inner derivatives such as $\operatorname{RdV}_{B_j}f$ are again `SmoothOnGV`, so that `hl` may be applied to split derivatives of complexified expressions. The linearity `hl` also supplies additivity and scalar linearity in the direction and in the function.

A direct expansion of the commutator of $A_1+iA_2$ and $B_1+iB_2$ gives

$$
[A_1,B_1]-[A_2,B_2]
+i\bigl([A_1,B_2]+[A_2,B_1]\bigr).
$$

The private auxiliary computations show that the `cpart1` of $ZW-WZ$ is exactly the first term and the `cpart2` of $ZW-WZ$ is exactly the second term, using the fact that all $A_i,B_j$ are `inG`. Substituting these identifications and using the subtraction and addition rules D8 and D7 for right derivatives reassembles the right-hand side as

$$
\operatorname{EcV}_\varepsilon(ZW-WZ,f)(g).
$$

---

## D12. `Formalism.REAL.eabGlV_of`

Given `hl : RdLinV`, `hb : RdBracketV`, and `hs : RdSmoothV`, the theorem proves `Formalism.REAL.EabGlV`. Spelled out, for every $n,\varepsilon,E$, every $f:M_n\to E$, every $a,b,c,d:\mathrm{Fin}\,n$, and every $g\in M_n$, if

- `SmoothOnGV ε f`,
- `inUJ ε g`,

then

$$
\operatorname{EabV}_\varepsilon(a,b,\operatorname{EabV}_\varepsilon(c,d,f))(g)
-
\operatorname{EabV}_\varepsilon(c,d,\operatorname{EabV}_\varepsilon(a,b,f))(g)
$$

equals

$$
\begin{cases}
\operatorname{EabV}_\varepsilon(a,d,f)(g),& b=c,\\
0,& b\neq c,
\end{cases}
-
\begin{cases}
\operatorname{EabV}_\varepsilon(c,b,f)(g),& d=a,\\
0,& d\neq a.
\end{cases}
$$

The zeroes are the zero vector of $E$.

Proof outline: unfold `EabV` to write everything in terms of `EcV` in the elementary matrix directions

$$
Z=\text{the matrix with }1\text{ at }(a,b)\text{ and }0\text{ elsewhere},
$$

$$
W=\text{the matrix with }1\text{ at }(c,d)\text{ and }0\text{ elsewhere}.
$$

Apply the commutator identity D11 to $Z$ and $W$. Then apply the subtraction identity D9 to split

$$
\operatorname{EcV}_\varepsilon(ZW-WZ,f)(g)
$$

into $\operatorname{EcV}_\varepsilon(ZW,f)(g)-\operatorname{EcV}_\varepsilon(WZ,f)(g)$. The products of elementary matrices are computed as

$$
ZW=
\begin{cases}
\text{the matrix with }1\text{ at }(a,d)\text{ and }0\text{ elsewhere},& b=c,\\
0,& b\neq c,
\end{cases}
$$

and

$$
WZ=
\begin{cases}
\text{the matrix with }1\text{ at }(c,b)\text{ and }0\text{ elsewhere},& d=a,\\
0,& d\neq a.
\end{cases}
$$

Finally, split into the cases $b=c$ and $d=a$. In the zero cases, use D10 to see that the corresponding complexified derivative is zero.

---

## D13. `Formalism.REAL.rdVPair_of`

Given $h:\text{RdExtV}$, the theorem proves `Formalism.REAL.RdVPair`. Spelled out, for every $n,\varepsilon$, every types $E,E'$ in `Type` with `NormedAddCommGroup` and `NormedSpace ℂ`, every continuous complex-linear map

$$
\phi:E\to_{\mathbb C}E',
$$

every $f:M_n\to E$, and every $X,g\in M_n$, if

- `SmoothOnGV ε f`,
- `inG ε X`,
- `inUJ ε g`,

then the following conjunction holds:

1. `SmoothOnGV ε (x ↦ φ(f(x)))`.
2. 

$$
\phi\bigl(\operatorname{RdV}_X f(g)\bigr)
=
\operatorname{RdV}_X\bigl(x\mapsto \phi(f(x))\bigr)(g).
$$

Proof outline: for smoothness, take a local smooth extension $F$ of $f$ near any point of the indefinite unitary set. Restrict the continuous complex-linear map $\phi$ to a real-linear continuous map. The composition $\phi\circ F$ is $C^\infty$ on the same open set, and on the intersection with the indefinite unitary set it agrees with $x\mapsto \phi(f(x))$. Hence the first assertion.

For the derivative identity, choose a local smooth extension $F$ of $f$ near $g$. Apply the extension theorem D1 twice: once to $f$ with extension $F$, and once to $\phi\circ f$ with extension $\phi\circ F$. This expresses both right derivatives as Fréchet derivatives applied to $gX$. The derivative of $\phi\circ F$ at $g$ is the real-linear composition of the derivative of $\phi$ (which is $\phi$ itself, restricted to real scalars) with the real Fréchet derivative of $F$ at $g$. Applying this derivative to $gX$ gives exactly $\phi$ applied to the derivative of $F$ at $g$ in direction $gX$, proving the desired equality.
