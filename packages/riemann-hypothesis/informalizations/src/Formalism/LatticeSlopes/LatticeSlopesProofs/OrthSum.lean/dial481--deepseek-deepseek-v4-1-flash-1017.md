---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/OrthSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, $V$ is a finite-dimensional real inner product space, with inner product $\langle\cdot,\cdot\rangle$ and norm $\lVert\cdot\rVert$. An integer lattice is a $\mathbb Z$-submodule $L\subseteq V$ whose subspace topology is discrete. For such an $L$, let $r(L)=\dim_{\mathbb Z}L$, which is finite. If $\alpha_1,\dots,\alpha_r$ is a $\mathbb Z$-basis of $L$, the covolume is
\[
\operatorname{covol}(L)=\sqrt{\det\bigl(\langle \alpha_i,\alpha_j\rangle\bigr)},
\]
with $\operatorname{covol}(\{0\})=1$. The degree is $\delta(L)=-\log \operatorname{covol}(L)$, and for nonzero $L$ the slope is $\sigma(L)=\delta(L)/r(L)$. For a lattice $L$, let
\[
\mathcal S(L)=\{\sigma(N): N\subseteq L,\ N\neq \{0\}\}
\]
and let $\mu(L)=\sup \mathcal S(L)$, with the convention $\mu(\{0\})=0$. The main result is the orthogonal-sum theorem: for two discrete orthogonal lattices, the sum is discrete, degrees add, and, when both lattices are nonzero, the maximal slope of the sum is the maximum of the two maximal slopes. The central tools are the Gram determinant formula for covolumes, block-diagonal Gram matrices for orthogonal sums, and an orthogonal-projection argument that splits a submodule of a sum into a part in one summand and a quotient part mapping boundedly into the other.

<!-- lean: Formalism.F.discreteTopology_span_range_and_covol -->
**Theorem 1 (Gram formula for integer spans).** Let $I$ be a finite index set and let $u_i\in V$ for $i\in I$. If the family $(u_i)_{i\in I}$ is linearly independent over $\mathbb R$, then the integer span
\[
L=\operatorname{span}_{\mathbb Z}\{u_i:i\in I\}
\]
is discrete, and
\[
\operatorname{covol}(L)=\sqrt{\det G},
\qquad
G=(\langle u_i,u_j\rangle)_{i,j\in I}.
\]

**Proof.** Real linear independence implies integer linear independence by restricting scalars from $\mathbb R$ to $\mathbb Z$. Thus the $u_i$ form a $\mathbb Z$-basis of $L$. Since their real span has dimension $|I|$, the finite integer span is a discrete lattice. The Gram matrix of this basis is $G$, and the standard basis formula for covolume gives $\operatorname{covol}(L)=\sqrt{\det G}$. The determinant is positive when the rank is positive and equals $1$ in rank zero, so the square root is the positive real covolume.

<!-- lean: Formalism.F.discreteTopology_sup_and_covol_sup -->
**Theorem 2 (Orthogonal sums multiply covolumes).** Let $L_1,L_2\subseteq V$ be discrete integer lattices. Assume that
\[
\langle x,y\rangle=0
\]
for all $x\in L_1$ and all $y\in L_2$. Then $L_1+L_2$ is discrete, and
\[
\operatorname{covol}(L_1+L_2)
=
\operatorname{covol}(L_1)\operatorname{covol}(L_2).
\]

**Proof.** Choose a $\mathbb Z$-basis $\alpha_1,\dots,\alpha_s$ of $L_1$ and a $\mathbb Z$-basis $\beta_1,\dots,\beta_t$ of $L_2$. Because the lattices are discrete, their basis vectors are real-linearly independent. Orthogonality of $L_1$ and $L_2$ implies that the real spans $\operatorname{span}_{\mathbb R}L_1$ and $\operatorname{span}_{\mathbb R}L_2$ are orthogonal, so the combined family $\alpha_1,\dots,\alpha_s,\beta_1,\dots,\beta_t$ is real-linearly independent. Its integer span is exactly $L_1+L_2$. By Theorem 1, $L_1+L_2$ is discrete and its covolume is the square root of the determinant of the Gram matrix of the combined basis. This Gram matrix is block diagonal:
\[
\begin{pmatrix}
G_1 & 0\\
0 & G_2
\end{pmatrix},
\]
where $G_1$ and $G_2$ are the Gram matrices of the two bases. Hence
\[
\operatorname{covol}(L_1+L_2)
=
\sqrt{\det G_1\,\det G_2}
=
\sqrt{\det G_1}\sqrt{\det G_2}
=
\operatorname{covol}(L_1)\operatorname{covol}(L_2).
\]
The determinants are nonnegative, so the square-root factorization is valid.

<!-- lean: Formalism.F.degree_le_rank_mul_maxSlope -->
**Theorem 3 (Degree bound by rank times maximal slope).** Let $L\subseteq V$ be a discrete integer lattice and let $N\subseteq L$ be an integer submodule. Then
\[
\delta(N)\le r(N)\,\mu(L).
\]

**Proof.** If $N=\{0\}$, then $\operatorname{covol}(N)=1$, so $\delta(N)=0$ and $r(N)=0$, giving the claim. Assume $N\neq\{0\}$. Since $N\subseteq L$ and $L$ is discrete, $N$ is discrete as a subspace of $L$. The slope $\sigma(N)$ belongs to $\mathcal S(L)$ because $N\subseteq L$ and $N\neq\{0\}$. The slopes of nonzero submodules of a discrete lattice are bounded above by the Gram determinant bound, so the definition of $\mu(L)$ as a supremum gives
\[
\sigma(N)\le \mu(L).
\]
Because $N\neq\{0\}$, its rank satisfies $r(N)>0$. Multiplying the inequality by the positive number $r(N)$ and using $\sigma(N)=\delta(N)/r(N)$ yields
\[
\delta(N)=r(N)\sigma(N)\le r(N)\mu(L).
\]

<!-- lean: Formalism.F.degree_le_rank_mul_maxSlope_of_injective -->
**Theorem 4 (Injective norm-nonincreasing maps preserve the degree bound).** Let $Q,M\subseteq V$ be discrete integer lattices. Let $\psi:Q\to M$ be an injective $\mathbb Z$-linear map such that
\[
\lVert \psi(x)\rVert\le \lVert x\rVert
\]
for every $x\in Q$. Then
\[
\delta(Q)\le r(Q)\,\mu(M).
\]

**Proof.** If $Q=\{0\}$, then $\delta(Q)=0$ and $r(Q)=0$, so the inequality is immediate. Assume $Q\neq\{0\}$. Then $r(Q)>0$. The slope inequality for an injective $\mathbb Z$-linear map with norm bound $c$ gives $\sigma(Q)\le \mu(M)+\log c$; here the norm bound is $c=1$, so $\log c=0$ and therefore
\[
\sigma(Q)\le \mu(M).
\]
Multiplying by the positive rank $r(Q)$ gives
\[
\delta(Q)=r(Q)\sigma(Q)\le r(Q)\mu(M).
\]

<!-- lean: Formalism.F.slope_le_max_maxSlope -->
**Theorem 5 (Slopes in an orthogonal sum are bounded by the two maximal slopes).** Let $L_1,L_2\subseteq V$ be discrete orthogonal integer lattices, and assume that $L_1+L_2$ is discrete. Let $N\subseteq L_1+L_2$ be a nonzero integer submodule. Then
\[
\sigma(N)\le \max\{\mu(L_1),\mu(L_2)\}.
\]

**Proof.** Because $V$ is finite-dimensional, it is complete, and every real subspace is closed; hence the orthogonal projections used below are defined. Let $p$ be the orthogonal projection onto $\operatorname{span}_{\mathbb R}L_2$. Orthogonality gives $p(s)=0$ for every $s\in \operatorname{span}_{\mathbb R}L_1$, and $p(t)=t$ for every $t\in \operatorname{span}_{\mathbb R}L_2$. Thus, for $x=s+t\in L_1+L_2$ with $s\in L_1$ and $t\in L_2$, one has $p(x)=t\in L_2$ and $x-p(x)=s\in L_1$.

Let $K=N\cap L_1$. We claim that $K$ is saturated in $N$: if $x\in N$ and $x\in \operatorname{span}_{\mathbb R}K$, then $x\in K$. Indeed, $\operatorname{span}_{\mathbb R}K\subseteq \operatorname{span}_{\mathbb R}L_1$, so $p(x)=0$. Since $x\in N\subseteq L_1+L_2$, the property above gives $x-p(x)\in L_1$. With $p(x)=0$, this says $x\in L_1$, and since also $x\in N$, we get $x\in K$.

Let $R$ be the image of $N$ under the orthogonal projection onto $(\operatorname{span}_{\mathbb R}K)^\perp$. The quotient theorem for a saturated submodule of a discrete lattice says that $R$ is discrete and that
\[
r(N)=r(K)+r(R),
\qquad
\delta(N)=\delta(K)+\delta(R).
\]
The assumption that $L_1+L_2$ is discrete makes $N$ discrete, so this quotient theorem applies.

Define $\varphi:R\to L_2$ by $\varphi(y)=p(y)$. For $y\in R$, choose $x\in N$ with $y=\pi_{K^\perp}(x)$, where $\pi_{K^\perp}$ is the orthogonal projection onto $(\operatorname{span}_{\mathbb R}K)^\perp$. Since $p$ vanishes on $\operatorname{span}_{\mathbb R}K$, we have $p(y)=p(x)$. Because $x\in N\subseteq L_1+L_2$, the earlier property gives $p(x)\in L_2$, so $\varphi$ indeed maps into $L_2$. The map $\varphi$ is norm-nonincreasing because $p$ is an orthogonal projection, so $\lVert \varphi(y)\rVert\le \lVert y\rVert$.

We next show that $\varphi$ is injective. Suppose $\varphi(y)=0$. Then $p(y)=0$, hence $p(x)=p(y)=0$. Therefore $x-p(x)=x$ lies in $L_1$. Since also $x\in N$, we have $x\in N\cap L_1=K$. Consequently $y=\pi_{K^\perp}(x)=0$. Thus $\varphi$ is injective.

Apply Theorem 3 to $K\subseteq L_1$:
\[
\delta(K)\le r(K)\mu(L_1).
\]
Apply Theorem 4 to the injective norm-nonincreasing map $\varphi:R\to L_2$:
\[
\delta(R)\le r(R)\mu(L_2).
\]
Combining these inequalities and the rank and degree relations for $N,K,R$ gives
\[
\delta(N)
=
\delta(K)+\delta(R)
\le
r(K)\mu(L_1)+r(R)\mu(L_2)
\le
(r(K)+r(R))\max\{\mu(L_1),\mu(L_2)\}
=
r(N)\max\{\mu(L_1),\mu(L_2)\}.
\]
Since $N\neq\{0\}$, we have $r(N)>0$, so dividing by $r(N)$ yields
\[
\sigma(N)=\frac{\delta(N)}{r(N)}
\le
\max\{\mu(L_1),\mu(L_2)\}.
\]

<!-- lean: Formalism.F.orthogonal_sum_slope -->
**Theorem 6 (Orthogonal sum theorem).** Let $L_1,L_2\subseteq V$ be discrete orthogonal integer lattices. Then:

1. $L_1+L_2$ is discrete;
2. $\delta(L_1+L_2)=\delta(L_1)+\delta(L_2)$;
3. if $L_1\neq\{0\}$ and $L_2\neq\{0\}$, then
\[
\mu(L_1+L_2)=\max\{\mu(L_1),\mu(L_2)\}.
\]

**Proof.** The discreteness of $L_1+L_2$ follows from Theorem 2. The same theorem gives
\[
\operatorname{covol}(L_1+L_2)
=
\operatorname{covol}(L_1)\operatorname{covol}(L_2).
\]
Discrete lattices have positive covolume, so taking negative logarithms gives
\[
\delta(L_1+L_2)
=
-\log\bigl(\operatorname{covol}(L_1)\operatorname{covol}(L_2)\bigr)
=
-\log\operatorname{covol}(L_1)-\log\operatorname{covol}(L_2)
=
\delta(L_1)+\delta(L_2).
\]

Now assume $L_1\neq\{0\}$ and $L_2\neq\{0\}$. For the upper bound, let $N\subseteq L_1+L_2$ be any nonzero integer submodule. Theorem 5, applied with the already established discreteness of $L_1+L_2$, gives
\[
\sigma(N)\le \max\{\mu(L_1),\mu(L_2)\}.
\]
Taking the supremum over all such $N$ yields
\[
\mu(L_1+L_2)\le \max\{\mu(L_1),\mu(L_2)\}.
\]
For the reverse inequality, use monotonicity of the maximal slope under inclusion: if $A\subseteq B$ are nonzero discrete integer lattices, then every nonzero submodule of $A$ is also a nonzero submodule of $B$, so $\mathcal S(A)\subseteq\mathcal S(B)$ and hence $\mu(A)\le\mu(B)$. Since $L_1\subseteq L_1+L_2$ and $L_2\subseteq L_1+L_2$, we obtain
\[
\mu(L_1)\le \mu(L_1+L_2),
\qquad
\mu(L_2)\le \mu(L_1+L_2).
\]
Therefore
\[
\max\{\mu(L_1),\mu(L_2)\}\le \mu(L_1+L_2).
\]
Together with the upper bound, this proves
\[
\mu(L_1+L_2)=\max\{\mu(L_1),\mu(L_2)\}.
\]
Thus the orthogonal-sum statement holds.
