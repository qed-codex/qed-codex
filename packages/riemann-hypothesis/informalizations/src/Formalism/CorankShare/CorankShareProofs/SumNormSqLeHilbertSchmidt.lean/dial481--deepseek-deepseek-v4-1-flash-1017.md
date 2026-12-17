---
module: "src/Formalism/CorankShare/CorankShareProofs/SumNormSqLeHilbertSchmidt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a frame-theoretic linear-algebra bound. The central idea is to combine Hilbert–Schmidt estimates for finite-dimensional complex inner-product spaces with trace identities for a frame operator, then feed the resulting inequalities into a purely real numerical estimate. The main result is that a certain orthogonal-complement dimension is controlled by a linear combination of the frame error, the trace defect, and the overlap defect. The proof is elementary: it uses orthonormal-basis expansions, Bessel’s inequality, Cauchy–Schwarz, cyclic invariance of trace, and adjoint identities.

Throughout, all inner-product spaces are finite-dimensional complex Hilbert spaces. For a complex-linear map $T:\mathcal E\to\mathcal F$, we write $T^*:\mathcal F\to\mathcal E$ for its adjoint and define the Hilbert–Schmidt square

$$
\operatorname{HS}(T)=\Re\operatorname{tr}_{\mathcal E}(T^*T).
$$

Here $\operatorname{tr}_{\mathcal E}$ denotes trace on $\mathcal E$, and $\Re$ denotes real part. Composition is read from right to left: $T^*T$ means apply $T$ first, then $T^*$.

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.norm_inner_swap -->
**Lemma 1 (Symmetry of the inner-product norm).** For $x,y\in\mathcal E$,

$$
\lVert\langle x,y\rangle\rVert=\lVert\langle y,x\rangle\rVert.
$$

*Proof.* Complex conjugation has the same modulus as the original number, so swapping the two arguments of the inner product does not change the norm of the resulting scalar. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_adj_eq -->
**Lemma 2 (Equality of Hilbert–Schmidt sums for a map and its adjoint).** Let $A:\mathcal E\to\mathcal F$. Let $(v_i)_{i\in I}$ be an orthonormal basis of $\mathcal E$ and let $(u_j)_{j\in J}$ be an orthonormal basis of $\mathcal F$. Then

$$
\sum_{j\in J}\lVert A^*u_j\rVert^2
=
\sum_{i\in I}\lVert A v_i\rVert^2.
$$

*Proof.* For each $j$, expand $A^*u_j$ in the orthonormal basis $(v_i)$. Using the adjoint identity $\langle v_i,A^*u_j\rangle=\langle A v_i,u_j\rangle$ and Lemma 1, we get

$$
\lVert A^*u_j\rVert^2
=
\sum_{i\in I}\lVert\langle u_j,A v_i\rangle\rVert^2.
$$

Summing over $j$, interchanging the two finite sums, and applying Parseval in $\mathcal F$ to each vector $A v_i$ gives the claim. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.hilbert_schmidt_eq_basis_sum -->
**Lemma 3 (Hilbert–Schmidt square from an orthonormal basis).** Let $A:\mathcal E\to\mathcal F$ and let $(v_i)_{i\in I}$ be an orthonormal basis of $\mathcal E$. Then

$$
\operatorname{HS}(A)=\sum_{i\in I}\lVert A v_i\rVert^2.
$$

*Proof.* The trace in an orthonormal basis is the sum of diagonal matrix entries. Thus

$$
\operatorname{tr}_{\mathcal E}(A^*A)
=
\sum_{i\in I}\langle v_i,A^*A v_i\rangle
=
\sum_{i\in I}\langle A v_i,A v_i\rangle.
$$

Taking real parts gives $\sum_i\lVert A v_i\rVert^2$. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.hilbert_schmidt_nonneg_alt -->
**Lemma 4 (Nonnegativity).** For every $A:\mathcal E\to\mathcal F$,

$$
\operatorname{HS}(A)\ge 0.
$$

*Proof.* Apply Lemma 3 with the standard orthonormal basis of $\mathcal E$. The right-hand side is a finite sum of nonnegative real numbers. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_norm_sq_le_hilbert_schmidt -->
**Lemma 5 (Bessel bound for Hilbert–Schmidt).** Let $A:\mathcal E\to\mathcal F$ and let $g:J\to\mathcal E$ be an orthonormal family indexed by a finite set $J$. Then

$$
\sum_{j\in J}\lVert A g_j\rVert^2\le \operatorname{HS}(A).
$$

*Proof.* Choose the standard orthonormal basis $(u_k)$ of $\mathcal F$ and the standard orthonormal basis $(v_m)$ of $\mathcal E$. For each $j$,

$$
\lVert A g_j\rVert^2
=
\sum_k \lVert\langle g_j,A^*u_k\rangle\rVert^2.
$$

Summing over $j$ and interchanging sums gives

$$
\sum_j\lVert A g_j\rVert^2
=
\sum_k\sum_j \lVert\langle g_j,A^*u_k\rangle\rVert^2.
$$

For each fixed $k$, Bessel’s inequality for the orthonormal family $(g_j)$ gives

$$
\sum_j \lVert\langle g_j,A^*u_k\rangle\rVert^2
\le \lVert A^*u_k\rVert^2.
$$

Summing over $k$ yields

$$
\sum_j\lVert A g_j\rVert^2 \le \sum_k \lVert A^*u_k\rVert^2.
$$

By Lemma 2, the right-hand side equals $\sum_m\lVert A v_m\rVert^2$, which is $\operatorname{HS}(A)$ by Lemma 3. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.sum_re_inner_bound -->
**Lemma 6 (Real-part sum bound).** Let $S:\mathcal E\to\mathcal E$ and let $g:J\to\mathcal E$ be an orthonormal family indexed by a finite set $J$. Then

$$
\left|\sum_{j\in J}\Re\langle g_j,S g_j\rangle\right|
\le
\sqrt{|J|}\,\sqrt{\operatorname{HS}(S)}.
$$

*Proof.* For each $j$,

$$
|\Re\langle g_j,S g_j\rangle|
\le |\langle g_j,S g_j\rangle|
\le \lVert g_j\rVert\,\lVert S g_j\rVert
= \lVert S g_j\rVert,
$$

because the family is orthonormal. Hence

$$
\left|\sum_j \Re\langle g_j,S g_j\rangle\right|
\le \sum_j \lVert S g_j\rVert.
$$

By Cauchy–Schwarz,

$$
\left(\sum_j \lVert S g_j\rVert\right)^2
\le |J|\sum_j \lVert S g_j\rVert^2
\le |J|\operatorname{HS}(S),
$$

where the last inequality is Lemma 5. Taking square roots gives the claim. $\square$

For a real scalar $c$ and a linear map $L:\mathcal E\to\mathcal F$, put

$$
K_{c,L}=c\,L^*L:\mathcal E\to\mathcal E.
$$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.fam_bound -->
**Lemma 7 (Frame error bound).** Let $c\in\mathbb R$, let $L:\mathcal E\to\mathcal F$, and let $g:J\to\mathcal E$ be an orthonormal family indexed by a finite set $J$. Then

$$
\left|c\sum_{j\in J}\lVert L g_j\rVert^2-|J|\right|
\le
\sqrt{|J|}\,\sqrt{\operatorname{HS}(K_{c,L}-I_{\mathcal E})}.
$$

*Proof.* For each $j$,

$$
\Re\langle g_j,(K_{c,L}-I_{\mathcal E})g_j\rangle
=
c\lVert L g_j\rVert^2-1,
$$

because $K_{c,L}=cL^*L$, $\langle g_j,L^*Lg_j\rangle=\lVert Lg_j\rVert^2$, and $\lVert g_j\rVert=1$. Summing over $j$ gives

$$
\sum_j \Re\langle g_j,(K_{c,L}-I_{\mathcal E})g_j\rangle
=
c\sum_j\lVert Lg_j\rVert^2-|J|.
$$

Now apply Lemma 6 to the operator $K_{c,L}-I_{\mathcal E}$. $\square$

Now let $I$ be a finite index set. For each $i\in I$, let $V_i$ be a finite-dimensional complex Hilbert space, and let $\mathcal H$ be a finite-dimensional complex Hilbert space. Let $c_i\in\mathbb R$ and let $B_i:V_i\to\mathcal H$ be complex-linear. Define the frame operator $Q_{c,B}:\mathcal H\to\mathcal H$ by

$$
Q_{c,B}(x)=\sum_{i\in I}c_i\,B_i(B_i^*x).
$$

Equivalently, $Q_{c,B}=\sum_i c_i\,B_iB_i^*$, where $B_iB_i^*$ means apply $B_i^*$ first and then $B_i$.

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.re_inner_Q -->
**Lemma 8 (Real quadratic form of the frame operator).** For every $x\in\mathcal H$,

$$
\Re\langle x,Q_{c,B}x\rangle
=
\sum_{i\in I}c_i\lVert B_i^*x\rVert^2.
$$

*Proof.* Expand $Q_{c,B}$ and use the adjoint identity
$\langle x,B_iB_i^*x\rangle=\langle B_i^*x,B_i^*x\rangle$. Taking real parts gives $\lVert B_i^*x\rVert^2$ for each $i$, and the sum is finite. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.Q_symm -->
**Lemma 9 (Self-adjointness of the frame operator).** For all $x,y\in\mathcal H$,

$$
\langle Q_{c,B}x,y\rangle=\langle x,Q_{c,B}y\rangle.
$$

*Proof.* Expand both sides in the sum defining $Q_{c,B}$. The real scalars $c_i$ commute with conjugation, and the adjoint identity for $B_i$ gives the equality term by term. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.tQ_eq -->
**Lemma 10 (Trace of the frame operator).** For each $i$, let $(e_{i,m})$ be the standard orthonormal basis of $V_i$. Then

$$
\Re\operatorname{tr}_{\mathcal H}(Q_{c,B})
=
\sum_{i\in I}c_i\sum_m\lVert B_i e_{i,m}\rVert^2.
$$

*Proof.* By linearity of trace,

$$
\operatorname{tr}_{\mathcal H}(Q_{c,B})
=
\sum_i c_i\operatorname{tr}_{\mathcal H}(B_iB_i^*).
$$

Cyclic invariance of trace gives
$\operatorname{tr}_{\mathcal H}(B_iB_i^*)=\operatorname{tr}_{V_i}(B_i^*B_i)$.
Taking real parts and applying Lemma 3 to $B_i$ with the standard orthonormal basis yields
$\Re\operatorname{tr}_{V_i}(B_i^*B_i)=\sum_m\lVert B_i e_{i,m}\rVert^2$. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.trace_frame_sq_eq_sum -->
**Lemma 11 (Trace of the square of the frame operator).** Let $(f_n)$ be the standard orthonormal basis of $\mathcal H$. Then

$$
\Re\operatorname{tr}_{\mathcal H}(Q_{c,B}^2)
=
\sum_n\lVert Q_{c,B}f_n\rVert^2.
$$

*Proof.* By Lemma 9, $Q_{c,B}$ is self-adjoint, so $Q_{c,B}^*Q_{c,B}=Q_{c,B}^2$. The Hilbert–Schmidt formula of Lemma 3 applied to $Q_{c,B}$ with the standard orthonormal basis gives the stated sum. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.hilbert_schmidt_sub_scalar -->
**Lemma 12 (Hilbert–Schmidt square after subtracting a scalar).** For every real $\lambda$,

$$
\operatorname{HS}(Q_{c,B}-\lambda I_{\mathcal H})
=
\Re\operatorname{tr}_{\mathcal H}(Q_{c,B}^2)
-2\lambda\,\Re\operatorname{tr}_{\mathcal H}(Q_{c,B})
+\lambda^2\dim_{\mathbb C}\mathcal H.
$$

*Proof.* Since $Q_{c,B}$ is self-adjoint by Lemma 9, so is $Q_{c,B}-\lambda I_{\mathcal H}$. Hence

$$
(Q_{c,B}-\lambda I_{\mathcal H})^*(Q_{c,B}-\lambda I_{\mathcal H})
=
(Q_{c,B}-\lambda I_{\mathcal H})^2.
$$

Expanding the square gives
$Q_{c,B}^2-2\lambda Q_{c,B}+\lambda^2 I_{\mathcal H}$.
Taking trace and real parts, and using
$\operatorname{tr}_{\mathcal H}(I_{\mathcal H})=\dim_{\mathbb C}\mathcal H$, yields the formula. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.W_upper -->
**Lemma 13 (Orthogonality estimate).** Let $C:V\to\mathcal H$ be complex-linear, let $N\subseteq V$ be a complex subspace, and let $g:J\to\mathcal H$ be an orthonormal family indexed by a finite set $J$. Assume that for every $j\in J$ and every $n\in N$,

$$
\langle C n,g_j\rangle=0.
$$

Let $(e_m^\perp)$ be the standard orthonormal basis of the orthogonal complement $N^\perp$. Then

$$
\sum_{j\in J}\lVert C^*g_j\rVert^2
\le
\sum_m\lVert C e_m^\perp\rVert^2.
$$

*Proof.* For each $j$, the vector $C^*g_j$ lies in $N^\perp$, because for $n\in N$,

$$
\langle n,C^*g_j\rangle=\langle C n,g_j\rangle=0.
$$

Expanding $\lVert C^*g_j\rVert^2$ in the standard orthonormal basis $(e_m^\perp)$ of $N^\perp$ gives

$$
\lVert C^*g_j\rVert^2
=
\sum_m \lVert\langle C e_m^\perp,g_j\rangle\rVert^2.
$$

Summing over $j$ and interchanging sums, Bessel’s inequality for the orthonormal family $(g_j)$ gives, for each $m$,

$$
\sum_j \lVert\langle C e_m^\perp,g_j\rangle\rVert^2
\le
\lVert C e_m^\perp\rVert^2.
$$

Summing over $m$ yields the claim. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.Pgsn2pfrla.final_real -->
**Lemma 14 (Real numerical inequality).** Let $D,R,w,e,\varepsilon,\eta,t,X,T_W\in\mathbb R$. Assume

$$
D>0,\qquad R>0,\qquad 0\le e\le \frac14,\qquad 0\le\varepsilon,\qquad 0\le w\le D,
$$

$$
R(1-\sqrt e)\le t,\qquad 0\le X,\qquad X\le \frac{\eta t^2}{D},
$$

$$
\frac{t}{D}w-\sqrt w\,\sqrt X\le T_W,
\qquad
T_W\le \varepsilon R+R\sqrt{\varepsilon e}.
$$

Then

$$
w\le (2\eta+4\varepsilon+4\sqrt e)D.
$$

*Proof.* Since $0\le e\le1/4$, we have $0\le\sqrt e\le1/2$. Hence
$t\ge R(1-\sqrt e)\ge R/2>0$. From $0\le X\le\eta t^2/D$ and $t^2/D>0$, we get $\eta\ge0$.

If $1\le 2\eta+4\varepsilon+4\sqrt e$, then $w\le D\le(2\eta+4\varepsilon+4\sqrt e)D$. So assume

$$
2\eta+4\varepsilon+4\sqrt e<1.
$$

Then $\varepsilon<1/4$, hence $\sqrt\varepsilon\le1$.

If $w\le\eta D$, then $w\le\eta D\le(2\eta+4\varepsilon+4\sqrt e)D$. So assume $w>\eta D$.

From $X\le\eta t^2/D$ we have $XD\le\eta t^2$. Therefore

$$
4D^2wX\le 4Dw\eta t^2\le t^2(w+\eta D)^2,
$$

where the last inequality is the identity
$(w+\eta D)^2-4w\eta D=(w-\eta D)^2\ge0$. Taking square roots gives

$$
D\sqrt w\,\sqrt X\le \frac{t}{2}(w+\eta D).
$$

Multiplying the lower bound by $D>0$ gives

$$
tw-D\sqrt w\,\sqrt X\le D T_W.
$$

Combining,

$$
\frac{t}{2}(w-\eta D)
\le tw-D\sqrt w\,\sqrt X
\le D T_W
\le DR(\varepsilon+\sqrt{\varepsilon e}).
$$

Since $w>\eta D$ and $t\ge R/2$, the left side is at least $\frac{R}{4}(w-\eta D)$. Dividing by $R>0$,

$$
w-\eta D\le 4D(\varepsilon+\sqrt{\varepsilon e}).
$$

Because $\varepsilon\le1$, we have $\sqrt{\varepsilon e}\le\sqrt e$. Thus

$$
w\le \eta D+4\varepsilon D+4\sqrt e\,D
\le (2\eta+4\varepsilon+4\sqrt e)D,
$$

using $\eta\ge0$. $\square$

<!-- lean: Formalism.CorankShareLayerCake.FR.frame_linear_algebra_bound -->
**Theorem 15 (Frame linear-algebra bound).** Let $I$ be a finite index set. For each $i\in I$, let $V_i$ be a finite-dimensional complex Hilbert space, and let $\mathcal H$ be a finite-dimensional complex Hilbert space. Let $B_i:V_i\to\mathcal H$ be complex-linear, let $c_i\in\mathbb R$, and let $N_i\subseteq V_i$ be complex subspaces. Let $e_0,\eta_0,\varepsilon_0\in\mathbb R$. Assume

$$
c_i>0\quad\text{for all }i,\qquad
\sum_{i\in I}\dim_{\mathbb C}V_i>0,
$$

$$
\sum_{i\in I}\operatorname{HS}\bigl(c_iB_i^*B_i-I_{V_i}\bigr)
\le
e_0\sum_{i\in I}\dim_{\mathbb C}V_i,
\qquad
0\le e_0\le \frac14,
$$

$$
\Re\operatorname{tr}_{\mathcal H}(Q_{c,B}^2)
\le
(1+\eta_0)\,
\frac{\bigl(\Re\operatorname{tr}_{\mathcal H}Q_{c,B}\bigr)^2}
{\dim_{\mathbb C}\mathcal H},
$$

where the right-hand side is $0$ if $\dim_{\mathbb C}\mathcal H=0$, and

$$
\sum_{i\in I}\bigl(\dim_{\mathbb C}V_i-\dim_{\mathbb C}N_i\bigr)
\le
\varepsilon_0\sum_{i\in I}\dim_{\mathbb C}V_i.
$$

Let

$$
M=\sum_{i\in I}B_i(N_i)
$$

be the submodule generated by the images of the subspaces $N_i$. Then

$$
\dim_{\mathbb C}M^\perp
\le
(2\eta_0+4\varepsilon_0+4\sqrt{e_0})\,\dim_{\mathbb C}\mathcal H.
$$

*Proof.* If $\dim_{\mathbb C}\mathcal H=0$, then $M^\perp\subseteq\mathcal H$ has dimension $0$, and the right-hand side is also $0$. So assume $m=\dim_{\mathbb C}\mathcal H>0$.

Write $d_i=\dim_{\mathbb C}V_i$, $d=\sum_i d_i$, and $n_i=\dim_{\mathbb C}N_i$. The hypothesis $d>0$ is given. From

$$
\sum_i(d_i-n_i)\le\varepsilon_0 d
$$

and $d_i-n_i=\dim_{\mathbb C}N_i^\perp\ge0$, we obtain $\varepsilon_0\ge0$.

Let $Q=Q_{c,B}$ and $T=\Re\operatorname{tr}_{\mathcal H}Q$. For each $i$, let $(e_{i,r})$ be the standard orthonormal basis of $V_i$, and put

$$
P_i=\sum_r\lVert B_i e_{i,r}\rVert^2,
\qquad
\Delta_i=\operatorname{HS}(c_iB_i^*B_i-I_{V_i}).
$$

By Lemma 7 applied to $c_i$, $B_i$, and $(e_{i,r})$,

$$
|c_iP_i-d_i|\le \sqrt{d_i}\,\sqrt{\Delta_i}.
$$

Hence

$$
c_iP_i\ge d_i-\sqrt{d_i}\,\sqrt{\Delta_i}.
$$

Summing over $i$ and using Lemma 10,

$$
T=\sum_i c_iP_i
\ge
d-\sum_i\sqrt{d_i}\,\sqrt{\Delta_i}.
$$

By Cauchy–Schwarz,

$$
\sum_i\sqrt{d_i}\,\sqrt{\Delta_i}
\le
\sqrt{d}\,\sqrt{\sum_i\Delta_i}
\le
\sqrt{d}\,\sqrt{e_0 d}
=
d\sqrt{e_0}.
$$

Thus

$$
T\ge d(1-\sqrt{e_0}).
$$

Let $w_0=\dim_{\mathbb C}M^\perp$, and choose the standard orthonormal basis $(g_j)_{j=1}^{w_0}$ of $M^\perp$. Since $M^\perp\subseteq\mathcal H$, $0\le w_0\le m$. Define

$$
\Sigma=\sum_{j=1}^{w_0}\Re\langle g_j,Qg_j\rangle.
$$

For each $i$, the basis vectors $g_j$ are orthogonal to $B_i(N_i)$, because $B_i(N_i)\subseteq M$. By Lemma 13 applied to $C=B_i$ and $N=N_i$,

$$
\sum_j\lVert B_i^*g_j\rVert^2
\le
\sum_r\lVert B_i e_{i,r}^\perp\rVert^2,
$$

where $(e_{i,r}^\perp)$ is the standard orthonormal basis of $N_i^\perp$. Applying Lemma 7 to $B_i$ and this basis gives

$$
c_i\sum_r\lVert B_i e_{i,r}^\perp\rVert^2
\le
(d_i-n_i)+\sqrt{d_i-n_i}\,\sqrt{\Delta_i}.
$$

Multiplying the inequality from Lemma 13 by $c_i>0$ and using the last display, then summing over $i$ and applying Lemma 8, yields

$$
\Sigma
\le
\sum_i(d_i-n_i)
+
\sum_i\sqrt{d_i-n_i}\,\sqrt{\Delta_i}.
$$

By Cauchy–Schwarz and the overlap hypothesis,

$$
\sum_i\sqrt{d_i-n_i}\,\sqrt{\Delta_i}
\le
\sqrt{\sum_i(d_i-n_i)}\,\sqrt{\sum_i\Delta_i}
\le
\sqrt{\varepsilon_0 d}\,\sqrt{e_0 d}
=
d\sqrt{\varepsilon_0 e_0}.
$$

Hence

$$
\Sigma
\le
\varepsilon_0 d+d\sqrt{\varepsilon_0 e_0}.
$$

Put $\lambda=T/m$. By Lemma 6 applied to $Q-\lambda I_{\mathcal H}$ and the orthonormal basis $(g_j)$,

$$
\left|\Sigma-\lambda w_0\right|
\le
\sqrt{w_0}\,\sqrt{X},
$$

where

$$
X=\operatorname{HS}(Q-\lambda I_{\mathcal H}).
$$

Thus

$$
\frac{T}{m}w_0-\sqrt{w_0}\,\sqrt X\le \Sigma.
$$

By Lemma 12,

$$
X
=
\Re\operatorname{tr}_{\mathcal H}(Q^2)-2\lambda T+\lambda^2 m.
$$

Using the trace hypothesis and $\lambda=T/m$,

$$
X
\le
(1+\eta_0)\frac{T^2}{m}
-
2\frac{T^2}{m}
+
\frac{T^2}{m}
=
\eta_0\frac{T^2}{m}.
$$

Also $X\ge0$ by Lemma 4.

We now apply Lemma 14 with

$$
D=m,\quad R=d,\quad w=w_0,\quad e=e_0,\quad
\varepsilon=\varepsilon_0,\quad \eta=\eta_0,\quad t=T,\quad X\text{ as above},\quad T_W=\Sigma.
$$

The required hypotheses have been verified:
$m>0$, $d>0$, $0\le e_0\le1/4$, $\varepsilon_0\ge0$,
$0\le w_0\le m$, $d(1-\sqrt{e_0})\le T$,
$0\le X$, $X\le\eta_0T^2/m$,
$\frac{T}{m}w_0-\sqrt{w_0}\sqrt X\le\Sigma$,
and $\Sigma\le\varepsilon_0d+d\sqrt{\varepsilon_0e_0}$.
Lemma 14 gives

$$
w_0\le(2\eta_0+4\varepsilon_0+4\sqrt{e_0})m.
$$

Since $w_0=\dim_{\mathbb C}M^\perp$ and $m=\dim_{\mathbb C}\mathcal H$, this is the desired bound. $\square$
