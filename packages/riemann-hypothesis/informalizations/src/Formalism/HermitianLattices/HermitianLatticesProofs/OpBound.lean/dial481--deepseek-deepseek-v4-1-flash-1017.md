---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/OpBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the **global operator bound**: for a linear endomorphism $g$ of a finite-dimensional $K$-vector space $V$, if at every infinite place $v$ of the number field $K$ a certain pointwise matrix inequality holds with constant $\delta$, then the realization of $g y-y$ is bounded by $\delta$ times the realization of $y$, uniformly in $y$. The central idea is to decompose the squared Euclidean norm of the realization into contributions from the infinite places, apply the pointwise bound at each place, and sum the resulting squared inequalities.

## Setting and notation

Let $K$ be a number field with a star-ring structure, let $V$ be a $K$-vector space, and let $S$ be a finite index set. Let $b=(b_i)_{i\in S}$ be a $K$-basis of $V$. Let $v$ run over the infinite places of $K$; each $v$ gives an embedding $K\to\mathbb C$.

For $u\in\mathbb C^S$, define the coordinate norm
$$
N(u)=\left(\sum_{i\in S}|u_i|^2\right)^{1/2}.
$$
For $x\in V$, let $\operatorname{vec}_v(x)\in\mathbb C^S$ be the coordinate vector of $x$ in the basis $b$, embedded componentwise by $v$. Thus, if $x=\sum_{i\in S}\lambda_i b_i$, then the $i$-th coordinate of $\operatorname{vec}_v(x)$ is $v(\lambda_i)$.

For a $K$-linear map $g:V\to V$, let $A_v(g)\in M_S(\mathbb C)$ be the matrix of $g$ in the basis $b$, with every entry embedded by $v$. Let $\mathrm{Id}$ denote the identity matrix in $M_S(\mathbb C)$.

For a family of complex matrices $X_v\in M_S(\mathbb C)$ indexed by the infinite places, define
$$
F_v(x)=X_v^{-1}\operatorname{vec}_v(x),
$$
where $X_v^{-1}$ denotes the matrix inverse in the totalized sense; no invertibility hypothesis is imposed.

Let $\mathcal R(z)$ be the realization of $z\in V$ in the real Euclidean space with coordinates indexed by the infinite places, the set $S$, and a two-element set corresponding to the two real coordinates of a complex number. Thus $\mathcal R(z)$ is obtained by identifying each complex number $F_v(z)_i$ with its pair of real coordinates. Write $\lVert\mathcal R(z)\rVert$ for the Euclidean norm of this realization.

For fixed $b$ and family $X_v$, and for a $K$-linear map $g:V\to V$ and real $\delta$, let $P_v(g,\delta)$ denote the pointwise condition
$$
N\!\left(X_v^{-1}\bigl((A_v(g)-\mathrm{Id})w\bigr)\right)\le \delta\, N\!\left(X_v^{-1}w\right)
\qquad\text{for all }w\in\mathbb C^S.
$$

<!-- lean: Formalism.HermitianLatticesTheory.opBound_cnorm_nonneg -->
**Lemma 1 (Nonnegativity of the coordinate norm).** For every finite index set $S$ and every $u\in\mathbb C^S$, one has $N(u)\ge 0$.

Indeed, $N(u)$ is the square root of the finite sum $\sum_{i\in S}|u_i|^2$, which is nonnegative.

<!-- lean: Formalism.HermitianLatticesTheory.opBound_cnorm_sq -->
**Lemma 2 (Square of the coordinate norm).** For every finite index set $S$ and every $u\in\mathbb C^S$,
$$
N(u)^2=\sum_{i\in S}|u_i|^2.
$$

The finite sum $\sum_{i\in S}|u_i|^2$ is nonnegative, so squaring its nonnegative square root returns the sum itself.

<!-- lean: Formalism.HermitianLatticesTheory.opBound_normSq -->
**Lemma 3 (Squared norm of the realization).** Let $K$ be a number field with a star-ring structure, let $V$ be a $K$-vector space, let $S$ be a finite index set, let $b$ be a $K$-basis of $V$, let $X_v$ be complex matrices indexed by the infinite places, and let $z\in V$. Then
$$
\lVert\mathcal R(z)\rVert^2=\sum_v N(F_v(z))^2.
$$

The realization $\mathcal R(z)$ has, for each pair $(v,i)$, two real coordinates whose squares sum to $|F_v(z)_i|^2$. Summing over $i\in S$ and using Lemma 2 gives the contribution $N(F_v(z))^2$ from the place $v$. Summing these contributions over the finite set of infinite places gives the stated formula.

<!-- lean: Formalism.HermitianLatticesTheory.opBound_vecAt_sub -->
**Lemma 4 (Subtraction of coordinate vectors).** In the above setting, for every infinite place $v$ and every $x,y\in V$,
$$
\operatorname{vec}_v(x-y)=\operatorname{vec}_v(x)-\operatorname{vec}_v(y).
$$

The coordinate functionals of a basis are linear, and the embedding $v:K\to\mathbb C$ is additive; applying them componentwise gives the identity.

<!-- lean: Formalism.HermitianLatticesTheory.opBound_vecAt_map -->
**Lemma 5 (Action of a linear map on coordinate vectors).** In the above setting, for every infinite place $v$, every $K$-linear map $g:V\to V$, and every $y\in V$,
$$
\operatorname{vec}_v(g y)=A_v(g)\operatorname{vec}_v(y).
$$

Let $(a_{ij})$ be the matrix of $g$ in the basis $b$. The $i$-th coordinate of $g y$ is $\sum_{j\in S}a_{ij}\lambda_j$, where $y=\sum_{j\in S}\lambda_j b_j$. Applying the ring homomorphism $v$ gives $\sum_{j\in S}v(a_{ij})v(\lambda_j)$, which is precisely the $i$-th entry of $A_v(g)\operatorname{vec}_v(y)$.

<!-- lean: Formalism.HermitianLatticesTheory.opBound_fcoord -->
**Lemma 6 (Fractional coordinates after applying $g$ and subtracting).** In the above setting, for every infinite place $v$, every family of complex matrices $X_v$, every $K$-linear map $g:V\to V$, and every $y\in V$,
$$
F_v(g y-y)=X_v^{-1}\bigl((A_v(g)-\mathrm{Id})\operatorname{vec}_v(y)\bigr).
$$

By Lemma 4 and Lemma 5,
$$
\operatorname{vec}_v(g y-y)
=A_v(g)\operatorname{vec}_v(y)-\operatorname{vec}_v(y)
=(A_v(g)-\mathrm{Id})\operatorname{vec}_v(y).
$$
Multiplying by $X_v^{-1}$ and using the definition of $F_v$ gives the formula.

<!-- lean: Formalism.HermitianLatticesTheory.opBound -->
**Theorem 1 (Global operator bound).** Let $K$ be a number field with a star-ring structure, let $V$ be a $K$-vector space, let $S$ be a finite index set, and let $b$ be a $K$-basis of $V$. Let $X_v$ be complex matrices indexed by the infinite places, let $g:V\to V$ be $K$-linear, and let $\delta\ge 0$. If the pointwise condition $P_v(g,\delta)$ holds for every infinite place $v$, then for every $y\in V$,
$$
\lVert\mathcal R(g y-y)\rVert\le \delta\,\lVert\mathcal R(y)\rVert.
$$

Fix $y\in V$. For each infinite place $v$, Lemma 6 and the pointwise condition $P_v(g,\delta)$ applied to $w=\operatorname{vec}_v(y)$ give
$$
N(F_v(g y-y))\le \delta\, N(F_v(y)).
$$
Both sides are nonnegative: the left by Lemma 1, and the right because $\delta\ge 0$ and $N(F_v(y))\ge 0$ by Lemma 1. Hence, after squaring,
$$
N(F_v(g y-y))^2\le \delta^2 N(F_v(y))^2.
$$
Summing over the finite set of infinite places and applying Lemma 3 to $g y-y$ and to $y$ yields
$$
\lVert\mathcal R(g y-y)\rVert^2
=\sum_v N(F_v(g y-y))^2
\le \delta^2\sum_v N(F_v(y))^2
=\delta^2\lVert\mathcal R(y)\rVert^2
=\bigl(\delta\lVert\mathcal R(y)\rVert\bigr)^2.
$$
The quantities $\lVert\mathcal R(g y-y)\rVert$ and $\delta\lVert\mathcal R(y)\rVert$ are nonnegative, the latter because $\delta\ge 0$. Taking nonnegative square roots gives
$$
\lVert\mathcal R(g y-y)\rVert\le \delta\,\lVert\mathcal R(y)\rVert.
$$
Since $y\in V$ was arbitrary, the global operator bound follows.
