---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/Duality.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The development establishes duality for integral lattices in a finite-dimensional real inner-product space. The central idea is that a lattice admits a biorthogonal dual basis: after choosing a basis of the lattice, the inverse Gram matrix produces dual vectors whose Gram determinant is reciprocal, and the integral span of those dual vectors is exactly the dual lattice. This yields the basic duality theorem—discreteness, equal rank, negated degree, and involutivity—and then, under the Harder–Narasimhan slope-characterisation hypothesis, the duality formula for extremal slopes. The final theorem asserts the full duality property unconditionally, using the slope-characterisation result supplied by the ambient theory.

Throughout, $E$ is a normed real inner-product space. For a $\mathbb Z$-submodule $L\subseteq E$, its dual lattice is
$$L^\vee=\left\{y\in E:\ y\in \operatorname{span}_{\mathbb R}L,\ \langle x,y\rangle\in\mathbb Z\ \text{for every }x\in L\right\}.$$
The integer span of a set $S$ is written $\operatorname{span}_{\mathbb Z}S$, and its real span is $\operatorname{span}_{\mathbb R}S$. A lattice means a discrete $\mathbb Z$-submodule. For a lattice $L$, $\operatorname{rk}L$ denotes its $\mathbb Z$-rank, and $\deg L=-\log\operatorname{covol}L$, where $\operatorname{covol}L$ is the Euclidean covolume in $\operatorname{span}_{\mathbb R}L$. If $T\subseteq E$ is a $\mathbb Z$-submodule, let $\pi_T$ be the orthogonal projection onto $(\operatorname{span}_{\mathbb R}T)^\perp$; for $T\le L$ set
$$Q(L,T)=\pi_T(L),$$
the projected quotient. For an additive map $\rho:V\to E$, write $\rho(N)$ for the image lattice of a submodule $N\le V$, and define
$$\operatorname{rk}_\rho(N)=\operatorname{rk}(\rho(N)),\qquad
\deg_\rho(N)=\deg(\rho(N)),\qquad
\operatorname{slope}_\rho(N)=\frac{\deg_\rho(N)}{\operatorname{rk}_\rho(N)}.$$
We also write
$$\mu_{\max}(\rho,L)=\sup\{\operatorname{slope}_\rho(N):N\le L,\ N\ne0\}$$
and
$$\mu_{\min}(\rho,L)=\inf\{\operatorname{slope}(Q(\rho(L),\rho(N))):N\le L\text{ saturated},\ N\ne L\}.$$
A submodule $N\le L$ is saturated in $L$ relative to $\rho$ when $\rho(N)$ is saturated in $\rho(L)$, i.e., $\rho(L)\cap\operatorname{span}_{\mathbb R}(\rho(N))\subseteq\rho(N)$ (when $\rho$ is injective on $L$, this is equivalent to $N$ being the full preimage in $L$ of $\operatorname{span}_{\mathbb R}(\rho(N))$; for the identity map on a discrete lattice $L$, this is the usual condition that $L/N$ be torsion-free). A map $\rho$ is a lattice embedding on $L$ when it is injective on $L$ and $\rho(L)$ is discrete. The slope-characterisation hypothesis says that, for every ring \(R\), \(R\)-module \(V\), finite-dimensional real inner-product space \(E\), additive map \(\rho:V\to E\), and submodule \(L\le V\) with \(L\ne0\) such that \(\rho\) is a lattice embedding on \(L\), the following four assertions hold: (i) for every \(\theta\in\mathbb R\), \(\mu_{\max}(\rho,L)\le\theta\) if and only if \(\deg_\rho(N)\le\theta\operatorname{rk}_\rho(N)\) for all \(N\le L\); (ii) for every \(\theta\in\mathbb R\), \(\theta\le\mu_{\min}(\rho,L)\) if and only if \(\theta(\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(N))\le\deg_\rho(L)-\deg_\rho(N)\) for all \(N\le L\); (iii) there exists a nonzero submodule \(N\le L\), saturated in \(L\) relative to \(\rho\), with \(\operatorname{slope}_\rho(N)=\mu_{\max}(\rho,L)\); and (iv) \(\mu_{\min}(\rho,L)\le\operatorname{slope}_\rho(L)\le\mu_{\max}(\rho,L)\). For a finite family \(u=(u_i)_{i\in I}\) in \(E\), write \(\operatorname{Gram}(u)=(\langle u_i,u_j\rangle)_{i,j\in I}\) for its Gram matrix.

<!-- lean: Formalism.HN.duality_mem_dualZ -->
**Theorem 1 (Characterization of the dual lattice).** Let $L\subseteq E$ be a $\mathbb Z$-submodule and let $y\in E$. Then $y\in L^\vee$ if and only if $y\in\operatorname{span}_{\mathbb R}L$ and for every $x\in L$ there is an integer $m$ such that $\langle x,y\rangle=m$.

**Proof.** This is immediate from the definition: membership in the real span is one factor, and membership in each preimage of the integers under the map $x\mapsto\langle x,y\rangle$ gives exactly the integrality condition for all $x\in L$.

<!-- lean: Formalism.HN.duality_inner_sum_dual -->
**Theorem 2 (Inner product against a dual combination).** Let $I$ be a finite index set, and let $(v_i)_{i\in I}$ and $(w_i)_{i\in I}$ be vectors in $E$ satisfying $\langle v_k,w_i\rangle=\delta_{ki}$ for all $k,i\in I$. Then for every choice of real numbers $c_i$ and every $k\in I$,
$$\left\langle v_k,\sum_{i\in I}c_iw_i\right\rangle=c_k.$$

**Proof.** By linearity of the inner product in its second argument,
$$\left\langle v_k,\sum_i c_iw_i\right\rangle
=\sum_i c_i\langle v_k,w_i\rangle
=\sum_i c_i\delta_{ki}=c_k.$$
The sum is finite by hypothesis.

<!-- lean: Formalism.HN.duality_eq_zero_of_inner -->
**Theorem 3 (Orthogonality on a spanning set).** Let $I$ be a finite index set and let $(v_i)_{i\in I}$ be vectors in $E$. If $z\in\operatorname{span}_{\mathbb R}\{v_i:i\in I\}$ and $\langle v_k,z\rangle=0$ for every $k\in I$, then $z=0$.

**Proof.** By induction over the real span, every vector $u$ in $\operatorname{span}_{\mathbb R}\{v_i\}$ satisfies $\langle u,z\rangle=0$: the assertion holds on the generators by hypothesis, and it is preserved by addition and real scaling. Taking $u=z$ gives $\langle z,z\rangle=0$. Positive definiteness of the real inner product gives $z=0$.

<!-- lean: Formalism.HN.duality_expand -->
**Theorem 4 (Expansion in a dual family).** Let $I$ be a finite index set, and let $(v_i)$ and $(w_i)$ satisfy $w_i\in\operatorname{span}_{\mathbb R}\{v_j\}$ for all $i$ and $\langle v_k,w_i\rangle=\delta_{ki}$ for all $k,i$. If $y\in\operatorname{span}_{\mathbb R}\{v_i\}$, then
$$y=\sum_{k\in I}\langle v_k,y\rangle\,w_k.$$

**Proof.** Let $s=\sum_k\langle v_k,y\rangle w_k$. Since each $w_k$ lies in the real span of the $v_i$, also $s$ lies in that span. For each $j\in I$, Theorem 2 gives
$$\langle v_j,s\rangle=\langle v_j,y\rangle.$$
Thus $\langle v_j,y-s\rangle=0$ for all $j$. Both $y$ and $s$ lie in $\operatorname{span}_{\mathbb R}\{v_i\}$, so $y-s$ does too; Theorem 3 gives $y-s=0$.

<!-- lean: Formalism.HN.duality_dualZ_span -->
**Theorem 5 (Dual of an integral span).** Let $I$ be finite, and let $(v_i)$ and $(w_i)$ satisfy $w_i\in\operatorname{span}_{\mathbb R}\{v_j\}$ for all $i$ and $\langle v_k,w_i\rangle=\delta_{ki}$ for all $k,i$. Then
$$\left(\operatorname{span}_{\mathbb Z}\{v_i\}\right)^\vee
=\operatorname{span}_{\mathbb Z}\{w_i\}.$$

**Proof.** The real span of the integer span of the $v_i$ is just $\operatorname{span}_{\mathbb R}\{v_i\}$. Let $y$ lie in the dual of $\operatorname{span}_{\mathbb Z}\{v_i\}$. By Theorem 1, $y$ lies in $\operatorname{span}_{\mathbb R}\{v_i\}$. Theorem 4 expands
$$y=\sum_k\langle v_k,y\rangle\,w_k.$$
Since each $v_k$ belongs to the integer span of the $v_i$, the integrality condition in the dual lattice gives $\langle v_k,y\rangle\in\mathbb Z$. Hence $y$ lies in the integer span of the $w_k$.

Conversely, fix $i$. The vector $w_i$ lies in $\operatorname{span}_{\mathbb R}\{v_j\}$. If $x=\sum_j m_jv_j$ is an integer combination of the $v_j$, then
$$\langle x,w_i\rangle=\sum_j m_j\langle v_j,w_i\rangle=m_i\in\mathbb Z.$$
Thus every $w_i$ lies in the dual lattice, and therefore the whole integer span of the $w_i$ does.

<!-- lean: Formalism.HN.duality_linIndep -->
**Theorem 6 (Linear independence from biorthogonality).** Let $I$ be finite, and let $(v_i)$ and $(w_i)$ satisfy $\langle v_k,w_i\rangle=\delta_{ki}$ for all $k,i$. Then $(w_i)_{i\in I}$ is linearly independent over $\mathbb R$.

**Proof.** Suppose $\sum_i c_iw_i=0$. Applying $\langle v_k,\cdot\rangle$ and using Theorem 2 gives $c_k=0$ for every $k$. Hence all coefficients vanish.

<!-- lean: Formalism.HN.duality_exists_dual -->
**Theorem 7 (Existence of a dual basis).** Let $I$ be a finite index set and let $(v_i)_{i\in I}$ be linearly independent over $\mathbb R$. Then there exist vectors $(w_i)_{i\in I}$ such that each $w_i$ lies in $\operatorname{span}_{\mathbb R}\{v_j\}$, the biorthogonality relations $\langle v_k,w_i\rangle=\delta_{ki}$ hold, and
$$\det\operatorname{Gram}(w)=\frac1{\det\operatorname{Gram}(v)}.$$

**Proof.** Let $G=(\langle v_i,v_j\rangle)$ be the Gram matrix of the $v_i$. Linear independence implies $\det G\ne0$: if $\det G=0$, there is a nonzero real vector $c$ with $Gc=0$. Then $z=\sum_i c_iv_i$ lies in the span of the $v_i$ and satisfies $\langle v_k,z\rangle=0$ for all $k$, so Theorem 3 gives $z=0$, contradicting linear independence.

Define
$$w_i=\sum_j (G^{-1})_{ji}\,v_j.$$
Each $w_i$ lies in $\operatorname{span}_{\mathbb R}\{v_j\}$, and
$$\langle v_k,w_i\rangle
=\sum_j (G^{-1})_{ji}\langle v_k,v_j\rangle
=(GG^{-1})_{ki}=\delta_{ki}.$$
The Gram matrix of the $w_i$ is $G^{-1}$, hence its determinant is $1/\det G$.

<!-- lean: Formalism.HN.duality_basic -->
**Theorem 8 (Basic duality).** Let $E$ be finite-dimensional, and let $L\subseteq E$ be a discrete $\mathbb Z$-submodule. Then $L^\vee$ is discrete,
$$\operatorname{rk}(L^\vee)=\operatorname{rk}L,\qquad
\deg(L^\vee)=-\deg L,\qquad
(L^\vee)^\vee=L.$$

**Proof.** Since $L$ is discrete, it is a lattice. Choose a $\mathbb Z$-basis $v_1,\dots,v_r$ of $L$, regarded as vectors in $E$; discreteness makes these vectors linearly independent over $\mathbb R$, and their integer span is $L$. Theorem 7 gives vectors $w_1,\dots,w_r$ in $\operatorname{span}_{\mathbb R}\{v_i\}$ with $\langle v_k,w_i\rangle=\delta_{ki}$ and reciprocal Gram determinant. Theorem 6 shows the $w_i$ are $\mathbb R$-linearly independent. Theorem 5 gives
$$L^\vee=\operatorname{span}_{\mathbb Z}\{w_i\}.$$

The integer span of an $\mathbb R$-independent family is discrete, so $L^\vee$ is discrete. Its rank is $r$, the same as the rank of $L$. For an $\mathbb R$-independent family $u_i$, the covolume of its integer span is $\sqrt{\det\operatorname{Gram}(u)}$. Hence
$$\operatorname{covol}(L^\vee)
=\sqrt{\det\operatorname{Gram}(w)}
=\frac1{\sqrt{\det\operatorname{Gram}(v)}}
=\frac1{\operatorname{covol}L}.$$
Taking negative logarithms gives $\deg(L^\vee)=-\deg L$.

Finally, the biorthogonality is symmetric after swapping the two families, and Theorem 4 shows that each $v_i$ lies in the real span of the $w_j$. Applying Theorem 5 with the roles of the two families interchanged gives
$$(L^\vee)^\vee=\operatorname{span}_{\mathbb Z}\{v_i\}=L.$$

<!-- lean: Formalism.HN.duality_ne_bot -->
**Theorem 9 (Nonzero dual).** Let $E$ be finite-dimensional, let $L\subseteq E$ be a discrete $\mathbb Z$-submodule, and suppose $L\ne0$. Then $L^\vee\ne0$.

**Proof.** If $L^\vee=0$, Theorem 8 gives $\operatorname{rk}L=\operatorname{rk}(L^\vee)=0$. But a nonzero discrete $\mathbb Z$-submodule of a finite-dimensional real vector space has positive rank: it contains a nonzero vector, whose integer multiples form a rank-one sublattice. Contradiction.

<!-- lean: Formalism.HN.duality_dualZ_quot_le -->
**Theorem 10 (Dual of a projected quotient).** Let $E$ be finite-dimensional, and let $T\le L$ be $\mathbb Z$-submodules. Then
$$\left(Q(L,T)\right)^\vee\le L^\vee.$$

**Proof.** Let $y\in(Q(L,T))^\vee$. Since $Q(L,T)$ is contained in $(\operatorname{span}_{\mathbb R}T)^\perp\cap\operatorname{span}_{\mathbb R}L$, Theorem 1 gives $y\in\operatorname{span}_{\mathbb R}L$. Fix $x\in L$. Orthogonal decomposition with respect to $\operatorname{span}_{\mathbb R}T$ writes $x=q+t$, where $q=\pi_T(x)\in Q(L,T)$ and $t\in\operatorname{span}_{\mathbb R}T$. Because $y$ lies in the real span of $Q(L,T)$, it is orthogonal to $t$, so $\langle t,y\rangle=0$. Since $y$ is in the dual of $Q(L,T)$, the number $\langle q,y\rangle$ is an integer. Therefore
$$\langle x,y\rangle=\langle q,y\rangle+\langle t,y\rangle\in\mathbb Z.$$
Thus $y\in L^\vee$.

<!-- lean: Formalism.HN.duality_compl -->
**Theorem 11 (Complement with rank and degree bounds).** Let $E$ be finite-dimensional, let $L\subseteq E$ be a discrete $\mathbb Z$-submodule, and let $S\le L$. Then there exists $N\le L^\vee$ such that
$$\operatorname{rk}N+\operatorname{rk}S=\operatorname{rk}L,
\qquad
\deg S-\deg L\le\deg N.$$

**Proof.** Let $T$ be the saturation of $S$ in $L$. Then $S\le T\le L$, $T$ is saturated in $L$, and $\operatorname{rk}T=\operatorname{rk}S$. Since $T\le L$ and $L$ is discrete, $T$ is discrete. For a saturated $T\le L$, the projected quotient $Q(L,T)$ is discrete and satisfies
$$\deg Q(L,T)=\deg L-\deg T.$$
Set $N=(Q(L,T))^\vee$. Theorem 10 gives $N\le L^\vee$. Theorem 8 applied to $Q(L,T)$ gives
$$\operatorname{rk}N=\operatorname{rk}Q(L,T)=\operatorname{rk}L-\operatorname{rk}T
=\operatorname{rk}L-\operatorname{rk}S,$$
and
$$\deg N=-\deg Q(L,T)=\deg T-\deg L.$$
Since $S\le T$ and $S$ and $T$ have the same rank, the covolume of $S$ is at least that of $T$, hence $\deg S\le\deg T$. Therefore
$$\deg S-\deg L\le\deg T-\deg L=\deg N.$$

<!-- lean: Formalism.HN.duality_zl_id -->
**Theorem 12 (Identity image).** Let $E$ be finite-dimensional, and let $N\subseteq E$ be a $\mathbb Z$-submodule. The image of $N$ under the identity additive map is $N$ itself.

**Proof.** The identity map fixes every vector, so its image on $N$ is exactly $N$.

For the next theorem, recall that the slope-characterisation hypothesis is the four-part Harder–Narasimhan assertion described above: the threshold characterisations of $\mu_{\max}$ and $\mu_{\min}$, the existence of a saturated nonzero submodule attaining $\mu_{\max}$, and the inequalities $\mu_{\min}\le\operatorname{slope}_\rho(L)\le\mu_{\max}$.

<!-- lean: Formalism.HN.duality_muMax -->
**Theorem 13 (Duality of maximal slopes).** Assume the slope-characterisation hypothesis. Let $E$ be finite-dimensional, let $L\subseteq E$ be a discrete nonzero $\mathbb Z$-submodule. Then
$$\mu_{\max}(\mathrm{id},L^\vee)=-\mu_{\min}(\mathrm{id},L).$$

**Proof.** Put $D=L^\vee$. By Theorem 8, $D$ is discrete, $\operatorname{rk}D=\operatorname{rk}L$, $\deg D=-\deg L$, and $D^\vee=L$; by Theorem 9, $D\ne0$. Hence the slope-characterisation hypothesis applies both to $L$ and to $D$.

We prove that for every real $\theta$,
$$\mu_{\max}(\mathrm{id},D)\le\theta
\quad\Longleftrightarrow\quad
-\theta\le\mu_{\min}(\mathrm{id},L).$$
First suppose $\mu_{\max}(\mathrm{id},D)\le\theta$. Fix $N\le L$. Theorem 11, applied to $N\le L$, gives $M\le D$ with
$$\operatorname{rk}M+\operatorname{rk}N=\operatorname{rk}L,
\qquad
\deg N-\deg L\le\deg M.$$
The characterisation of $\mu_{\max}$ for $D$ gives $\deg M\le\theta\operatorname{rk}M$. Therefore
$$\deg N-\deg L\le\theta(\operatorname{rk}L-\operatorname{rk}N),$$
which is equivalent to
$$-\theta(\operatorname{rk}L-\operatorname{rk}N)\le\deg L-\deg N.$$
The characterisation of $\mu_{\min}$ for $L$ now gives $-\theta\le\mu_{\min}(\mathrm{id},L)$.

Conversely, suppose $-\theta\le\mu_{\min}(\mathrm{id},L)$. Fix $M\le D$. Apply Theorem 11 to $M\le D$ and use $D^\vee=L$ to obtain $N\le L$ with
$$\operatorname{rk}M+\operatorname{rk}N=\operatorname{rk}D=\operatorname{rk}L,
\qquad
\deg M-\deg D\le\deg N.$$
Since $\deg D=-\deg L$, this says $\deg M+\deg L\le\deg N$. The characterisation of $\mu_{\min}$ for $L$ gives
$$-\theta(\operatorname{rk}L-\operatorname{rk}N)\le\deg L-\deg N,$$
so $\deg M\le\theta\operatorname{rk}M$. The characterisation of $\mu_{\max}$ for $D$ yields $\mu_{\max}(\mathrm{id},D)\le\theta$.

Thus the displayed equivalence holds for every $\theta$. Taking $\theta=\mu_{\max}(\mathrm{id},D)$ gives $-\mu_{\max}(\mathrm{id},D)\le\mu_{\min}(\mathrm{id},L)$, and taking $\theta=-\mu_{\min}(\mathrm{id},L)$ gives $\mu_{\max}(\mathrm{id},D)\le-\mu_{\min}(\mathrm{id},L)$. Hence equality.

The duality property for finite-dimensional real inner-product spaces and discrete integral lattices is the following assertion: for every such $E$ and every discrete $\mathbb Z$-submodule $L\subseteq E$, the dual lattice $L^\vee$ is discrete, has the same rank as $L$, has degree $-\deg L$, and satisfies $(L^\vee)^\vee=L$; moreover, if $L\ne0$, then
$$\mu_{\max}(\mathrm{id},L^\vee)=-\mu_{\min}(\mathrm{id},L),
\qquad
\mu_{\min}(\mathrm{id},L^\vee)=-\mu_{\max}(\mathrm{id},L).$$

<!-- lean: Formalism.HN.duality_of -->
**Theorem 14 (Duality from slope characterisation).** Assume the slope-characterisation hypothesis. Then the duality property holds for all finite-dimensional real inner-product spaces and all discrete integral lattices.

**Proof.** Fix a finite-dimensional real-inner-product space $E$ and a discrete $\mathbb Z$-submodule $L\subseteq E$. Theorem 8 gives discreteness of $L^\vee$, equality of ranks, negation of degree, and the double-dual identity.

If $L=0$, the slope conditions are vacuous. If $L\ne0$, Theorem 9 gives $L^\vee\ne0$, and Theorem 13 applied to $L$ gives
$$\mu_{\max}(\mathrm{id},L^\vee)=-\mu_{\min}(\mathrm{id},L).$$
Applying Theorem 13 to the nonzero lattice $L^\vee$ gives
$$\mu_{\max}(\mathrm{id},(L^\vee)^\vee)=-\mu_{\min}(\mathrm{id},L^\vee).$$
Using $(L^\vee)^\vee=L$, this becomes
$$\mu_{\max}(\mathrm{id},L)=-\mu_{\min}(\mathrm{id},L^\vee),$$
so $\mu_{\min}(\mathrm{id},L^\vee)=-\mu_{\max}(\mathrm{id},L)$. Thus all requirements of the duality property hold.

<!-- lean: Formalism.HN.slope_duality_formula -->
**Theorem 15 (Slope-duality formula).** The duality property holds for every finite-dimensional real inner-product space and every discrete integral lattice.

**Proof.** The ambient development supplies the slope-characterisation hypothesis. Theorem 14 then yields the duality property.
