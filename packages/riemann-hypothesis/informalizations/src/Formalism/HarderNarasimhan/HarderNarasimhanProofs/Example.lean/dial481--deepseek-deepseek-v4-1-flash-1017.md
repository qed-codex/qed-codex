---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/Example.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main purpose of this development is to construct an explicit two-dimensional worked example for the Harder–Narasimhan formalism. In the real Euclidean plane \(E=\mathbb R^2\), with standard basis \(e_0,e_1\), one considers the lattice \(L_x=\mathbb Z e_0\oplus \mathbb Z(2e_1)\) and the sublattice \(P_x=\mathbb Z e_0\). The central results compute that \(L_x\) has rank \(2\) and covolume \(2\), that \(P_x\) has rank \(1\) and covolume \(1\), that every integer submodule of \(L_x\) has rank at most \(2\) and degree at most \(0\) (with the sharpened full-rank bound \(-\log 2\)), that \(P_x\) is saturated in \(L_x\), and that the Harder–Narasimhan slope list of \(L_x\) is \(0,-\log 2\), with step submodules \(P_x\) at threshold \(0\) and \(L_x\) at threshold \(-\log 2\). The final theorem packages these facts into the worked-example property, first under three imported structural Harder–Narasimhan statements and then unconditionally using the imported slope and step theorems.

<!-- lean: Formalism.HN.PolygonExample.E2 -->
**Definition 1 (Ambient plane).** Let \(E\) be the real Euclidean plane \(\mathbb R^2\), equipped with the standard inner product and norm \(\lVert\cdot\rVert\). A point is written \(x=(x_0,x_1)\).

<!-- lean: Formalism.HN.PolygonExample.e₀ -->
**Definition 2 (First coordinate vector).** Set \(e_0=(1,0)\).

<!-- lean: Formalism.HN.PolygonExample.e₁ -->
**Definition 3 (Second coordinate vector).** Set \(e_1=(0,1)\).

<!-- lean: Formalism.HN.PolygonExample.Lx -->
**Definition 4 (Main lattice).** Define
\[
L_x=\mathbb Z e_0\oplus \mathbb Z(2e_1)
=\{a e_0+c(2e_1):a,c\in\mathbb Z\}.
\]

<!-- lean: Formalism.HN.PolygonExample.Px -->
**Definition 5 (Sublattice).** Define
\[
P_x=\mathbb Z e_0=\{a e_0:a\in\mathbb Z\}.
\]

For a ring \(R\), an \(R\)-module \(V\), a finite-dimensional real inner product space \(E'\), an additive homomorphism \(\varphi:V\to E'\), and an \(R\)-submodule \(N\subseteq V\), write \(\operatorname{zl}(\varphi,N)\) for the image \(\varphi(N)\), regarded as an integer submodule of \(E'\).

<!-- lean: Formalism.HN.PolygonExample.zl_id -->
**Lemma 6 (Identity image).** For every integer submodule \(N\subseteq E\),
\[
\operatorname{zl}(\operatorname{id}_E,N)=N.
\]
Indeed, the image of \(N\) under the identity map is \(N\) itself.

<!-- lean: Formalism.HN.PolygonExample.coord0 -->
**Lemma 7 (First coordinate).** For integers \(a,c\), the first coordinate of \(a e_0+c(2e_1)\) is \(a\).

<!-- lean: Formalism.HN.PolygonExample.coord1 -->
**Lemma 8 (Second coordinate).** For integers \(a,c\), the second coordinate of \(a e_0+c(2e_1)\) is \(2c\).

<!-- lean: Formalism.HN.PolygonExample.one_le_norm -->
**Lemma 9 (Separation from zero).** If \(x\in L_x\) and \(x\ne0\), then \(\lVert x\rVert\ge1\). Write \(x=a e_0+c(2e_1)\) with \(a,c\in\mathbb Z\). If \(a\ne0\), then \(|a|\ge1\), and the coordinate bound \(|x_0|\le\lVert x\rVert\) gives \(\lVert x\rVert\ge1\). If \(a=0\), then \(x\ne0\) forces \(c\ne0\), so \(|x_1|=|2c|\ge2\), and again \(\lVert x\rVert\ge1\). The hypothesis \(x\in L_x\) is used to write \(x\) in this coordinate form.

<!-- lean: Formalism.HN.PolygonExample.discrete_of_le -->
**Lemma 10 (Discreteness of sublattices).** If \(N\le L_x\), then the induced topology on \(N\) is discrete. Indeed, by Lemma 9 every nonzero element of \(N\) has norm at least \(1\), so the open ball of radius \(1\) around \(0\) meets \(N\) only at \(0\). Thus \(\{0\}\) is open in \(N\). The hypothesis \(N\le L_x\) is used precisely to apply Lemma 9 to elements of \(N\).

<!-- lean: Formalism.HN.PolygonExample.vx -->
**Definition 11 (Ordered basis family).** Let \(u_0=e_0\) and \(u_1=2e_1\). This is the ordered family indexed by \(\{0,1\}\).

<!-- lean: Formalism.HN.PolygonExample.vx_li -->
**Lemma 12 (Integral independence).** The vectors \(u_0,u_1\) are linearly independent over \(\mathbb Z\). If \(a u_0+c u_1=0\), comparing first coordinates gives \(a=0\), and comparing second coordinates gives \(2c=0\), hence \(c=0\).

<!-- lean: Formalism.HN.PolygonExample.Lx_eq -->
**Lemma 13 (Basis spans the main lattice).** \(L_x=\mathbb Z u_0\oplus\mathbb Z u_1\). This is immediate from the definitions \(u_0=e_0\) and \(u_1=2e_1\).

For an integer submodule \(N\subseteq E\), let \(\operatorname{rk}(N)\) denote its \(\mathbb Z\)-rank. If \(N\) is discrete, choose a \(\mathbb Z\)-basis \(v_1,\dots,v_r\) of \(N\) and define
\[
\operatorname{covol}(N)=\sqrt{\det(\langle v_i,v_j\rangle)};
\]
if \(N\) is not discrete, set \(\operatorname{covol}(N)=0\). Define the degree by \(\deg(N)=-\log\operatorname{covol}(N)\), and the slope by \(\operatorname{slope}(N)=\deg(N)/\operatorname{rk}(N)\) when the rank is nonzero. The zero submodule has covolume \(1\) and degree \(0\).

<!-- lean: Formalism.HN.PolygonExample.rk_Lx -->
**Lemma 14 (Rank of the main lattice).** \(\operatorname{rk}(L_x)=2\). By Lemma 13, \(L_x\) has the two independent generators \(u_0,u_1\), so its \(\mathbb Z\)-rank is \(2\).

<!-- lean: Formalism.HN.PolygonExample.covol_Lx -->
**Lemma 15 (Covolume of the main lattice).** \(\operatorname{covol}(L_x)=2\). Lemma 10 with \(N=L_x\) shows that \(L_x\) is discrete. Relative to the basis \(u_0,u_1\), the Gram matrix is
\[
\begin{pmatrix}
1&0\\
0&4
\end{pmatrix},
\]
whose determinant is \(4\). Hence \(\operatorname{covol}(L_x)=\sqrt4=2\).

<!-- lean: Formalism.HN.PolygonExample.Px_le -->
**Lemma 16 (Inclusion of the sublattice).** \(P_x\le L_x\). Indeed, \(e_0\in L_x\), so every integer multiple of \(e_0\) belongs to \(L_x\).

<!-- lean: Formalism.HN.PolygonExample.e₀_ne -->
**Lemma 17 (Nonzero first basis vector).** \(e_0\ne0\). Its first coordinate is \(1\).

<!-- lean: Formalism.HN.PolygonExample.covol_Px -->
**Lemma 18 (Covolume of the sublattice).** \(\operatorname{covol}(P_x)=1\). The standard covolume of the \(\mathbb Z\)-span of a nonzero vector \(v\) is \(\lVert v\rVert\). Since \(\lVert e_0\rVert=1\), the claim follows.

<!-- lean: Formalism.HN.PolygonExample.rk_Px -->
**Lemma 19 (Rank of the sublattice).** \(\operatorname{rk}(P_x)=1\). The vector \(e_0\) is independent over \(\mathbb Z\), and \(P_x=\mathbb Z e_0\).

For an additive homomorphism \(\varphi:V\to E'\) as above and an \(R\)-submodule \(N\subseteq V\), define
\[
\deg_{\mathrm{HN}}(\varphi,N)=\deg(\operatorname{zl}(\varphi,N)),\quad
\operatorname{rk}_{\mathrm{HN}}(\varphi,N)=\operatorname{rk}(\operatorname{zl}(\varphi,N)),
\]
and
\[
\operatorname{slope}_{\mathrm{HN}}(\varphi,N)=\operatorname{slope}(\operatorname{zl}(\varphi,N)).
\]
Say that \(N\) is a lattice for \(\varphi\) if \(\varphi\) is injective on \(N\) and \(\operatorname{zl}(\varphi,N)\) is discrete. Say that \(N\) is saturated in \(L\) for \(\varphi\) if \(N\le L\) and \(\operatorname{zl}(\varphi,N)\) is saturated in \(\operatorname{zl}(\varphi,L)\) in the real-span sense: every element \(x\in\operatorname{zl}(\varphi,L)\) that lies in \(\operatorname{span}_{\mathbb R}(\operatorname{zl}(\varphi,N))\) already belongs to \(\operatorname{zl}(\varphi,N)\).

<!-- lean: Formalism.HN.ex_deg -->
**Theorem 20 (Degree reduces to the identity image).** For every integer submodule \(N\subseteq E\),
\[
\deg_{\mathrm{HN}}(\operatorname{id}_E,N)=\deg(N).
\]
This follows from Lemma 6.

<!-- lean: Formalism.HN.ex_rk -->
**Theorem 21 (Rank reduces to the identity image).** For every integer submodule \(N\subseteq E\),
\[
\operatorname{rk}_{\mathrm{HN}}(\operatorname{id}_E,N)=\operatorname{rk}(N).
\]
This follows from Lemma 6.

<!-- lean: Formalism.HN.ex_slope -->
**Theorem 22 (Slope reduces to the identity image).** For every integer submodule \(N\subseteq E\),
\[
\operatorname{slope}_{\mathrm{HN}}(\operatorname{id}_E,N)=\operatorname{slope}(N).
\]
This follows from Lemma 6.

<!-- lean: Formalism.HN.ex_isLat -->
**Theorem 23 (Lattice condition).** If \(N\le L_x\), then \(N\) is a lattice for \(\operatorname{id}_E\). The identity is injective on \(N\), and Lemma 6 together with Lemma 10 applied to the hypothesis \(N\le L_x\) shows that \(\operatorname{zl}(\operatorname{id}_E,N)=N\) is discrete.

<!-- lean: Formalism.HN.ex_bounds -->
**Theorem 24 (Uniform bounds).** If \(N\le L_x\), then
\[
\operatorname{rk}(N)\le2,\qquad \deg(N)\le0,
\]
and if \(\operatorname{rk}(N)=2\), then
\[
\deg(N)\le-\log2.
\]
The rank bound follows from rank monotonicity, the hypothesis \(N\le L_x\), and Lemma 14. For the degree bounds, by Lemma 10 both \(N\) and \(L_x\) are discrete. When \(\operatorname{rk}(N)=2\), the imported full-rank sublattice estimate and Lemma 15 give \(\operatorname{covol}(N)\ge\operatorname{covol}(L_x)=2\). The zero submodule has covolume \(1\) and degree \(0\). For nonzero \(N\), the imported short-vector estimate provides a nonzero \(v\in N\) with \(\lVert v\rVert\le\sqrt{\operatorname{rk}(N)}\,\operatorname{covol}(N)^{1/\operatorname{rk}(N)}\), and Lemma 9 (using \(N\le L_x\)) gives \(\lVert v\rVert\ge1\). Since \(\operatorname{rk}(N)\le2\), either \(\operatorname{rk}(N)=0\) (which forces \(\lVert v\rVert\le0\), contradicting \(v\ne0\)), or \(\operatorname{rk}(N)=1\) (which gives \(1\le\lVert v\rVert\le\operatorname{covol}(N)\)), or \(\operatorname{rk}(N)=2\) (which gives \(\operatorname{covol}(N)\ge2\ge1\)). Hence \(\operatorname{covol}(N)\ge1\) in all cases. Taking logarithms (which is increasing) and negating yields \(\deg(N)=-\log\operatorname{covol}(N)\le0\), and \(\deg(N)\le-\log2\) when \(\operatorname{rk}(N)=2\). The hypothesis \(N\le L_x\) is used for discreteness, the rank comparison, the lower bound on nonzero vector norms via Lemma 9, and the full-rank covolume comparison with \(L_x\).

<!-- lean: Formalism.HN.ex_Psat -->
**Theorem 25 (Saturation).** The sublattice \(P_x\) is saturated in \(L_x\) for \(\operatorname{id}_E\). Lemma 16 gives \(P_x\le L_x\), and Lemma 6 identifies the identity images with \(L_x\) and \(P_x\). Let \(x=a e_0+c(2e_1)\in L_x\) with \(a,c\in\mathbb Z\), and suppose \(x\in\operatorname{span}_{\mathbb R}(P_x)=\mathbb R e_0\), so \(x=r e_0\) for some \(r\in\mathbb R\). Comparing second coordinates gives \(2c=0\), hence \(c=0\), and therefore \(x=a e_0\in P_x\). Thus the real-span saturation condition holds.

<!-- lean: Formalism.HN.ex_slopes -->
**Lemma 26 (Slope uniqueness).** Let \(s_0,s_1\) be real numbers. Assume \(s_1\le s_0\), that for every positive \(\theta\) no \(s_j\) satisfies \(\theta\le s_j\), that exactly one of \(s_0,s_1\) is nonnegative, and that \(s_0+s_1=-\log2\). Then \(s_0=0\) and \(s_1=-\log2\). The “no positive threshold” hypothesis implies \(s_0\le0\) and \(s_1\le0\). If \(s_1\ge0\), then the inequality \(s_1\le s_0\) gives \(s_0\ge0\), so both entries are nonnegative, contradicting the “exactly one” hypothesis; hence \(s_1<0\). If \(s_0<0\), then \(s_1\le s_0<0\), so neither entry is nonnegative, again a contradiction. Therefore \(s_0=0\). The sum then gives \(s_1=-\log2\). All four hypotheses are used: monotonicity to compare \(s_0\) and \(s_1\), the positive-threshold condition to obtain nonpositivity, the exact count to locate the unique nonnegative entry, and the sum to identify the other entry.

For a lattice \(L\) for \(\varphi\), define the extremal slopes
\[
\mu_{\max}(\varphi,L)=\sup\{\operatorname{slope}_{\mathrm{HN}}(\varphi,N):N\le L,\ N\ne0\},
\]
\[
\mu_{\min}(\varphi,L)=\inf\left\{\operatorname{slope}\bigl(\operatorname{quot}(\operatorname{zl}(\varphi,L),\operatorname{zl}(\varphi,N))\bigr):N\text{ saturated in }L\text{ for }\varphi,\ N\ne L\right\},
\]
where \(\operatorname{quot}(M,M')\) is the image of \(M\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R}M')^\perp\). For \(\theta\in\mathbb R\), define the Harder–Narasimhan step submodule
\[
\operatorname{hnStep}(\varphi,L,\theta)=\sup\{N\le L:N\ne0\text{ and }\theta\le\mu_{\min}(\varphi,N)\},
\]
the Harder–Narasimhan slope list \(\operatorname{slopeList}(\varphi,L):\{0,\dots,\operatorname{rk}_{\mathrm{HN}}(\varphi,L)-1\}\to\mathbb R\) by
\[
\operatorname{slopeList}(\varphi,L)(j)=\sup\{\theta\in\mathbb R: j<\operatorname{rk}_{\mathrm{HN}}(\varphi,\operatorname{hnStep}(\varphi,L,\theta))\},
\]
and the polygon function \(\operatorname{hnPoly}(\varphi,L,k)=\sum_{j<k}\operatorname{slopeList}(\varphi,L)(j)\). The three imported structural statements used below are quantified universally over all rings \(R\), \(R\)-modules \(V\), finite-dimensional real inner product spaces \(E'\) (in universe \(0\)), and additive homomorphisms \(\varphi:V\to E'\) (Theorem 27 instantiates them only in the case \(R=\mathbb Z\), \(V=E'=E=\mathbb R^2\), and \(\varphi=\operatorname{id}_E\)):
- **Extremal-slope characterisation:** for every lattice \(L\ne0\) for \(\varphi\), (i) for all \(\theta\in\mathbb R\), \(\mu_{\max}(\varphi,L)\le\theta\) iff \(\deg_{\mathrm{HN}}(\varphi,N)\le\theta\operatorname{rk}_{\mathrm{HN}}(\varphi,N)\) for all \(N\le L\); (ii) for all \(\theta\in\mathbb R\), \(\theta\le\mu_{\min}(\varphi,L)\) iff \(\theta(\operatorname{rk}_{\mathrm{HN}}(\varphi,L)-\operatorname{rk}_{\mathrm{HN}}(\varphi,N))\le\deg_{\mathrm{HN}}(\varphi,L)-\deg_{\mathrm{HN}}(\varphi,N)\) for all \(N\le L\); (iii) there exists a nonzero \(N\le L\) saturated in \(L\) with \(\operatorname{slope}_{\mathrm{HN}}(\varphi,N)=\mu_{\max}(\varphi,L)\); and (iv) \(\mu_{\min}(\varphi,L)\le\operatorname{slope}_{\mathrm{HN}}(\varphi,L)\le\mu_{\max}(\varphi,L)\).
- **Harder–Narasimhan step statement:** for every lattice \(L\) for \(\varphi\) and every \(\theta\in\mathbb R\), \(S=\operatorname{hnStep}(\varphi,L,\theta)\) is saturated in \(L\), satisfies \(\theta\le\mu_{\min}(\varphi,S)\) when \(S\ne0\), contains every nonzero \(N\le L\) with \(\theta\le\mu_{\min}(\varphi,N)\), and satisfies \(\deg_{\mathrm{HN}}(\varphi,N)-\deg_{\mathrm{HN}}(\varphi,S)<\theta(\operatorname{rk}_{\mathrm{HN}}(\varphi,N)-\operatorname{rk}_{\mathrm{HN}}(\varphi,S))\) whenever \(S<N\le L\).
- **Slope-list polygon statement:** for every lattice \(L\) for \(\varphi\), \(\operatorname{slopeList}(\varphi,L)\) is antitone, \(\#\{j:\theta\le\operatorname{slopeList}(\varphi,L)(j)\}=\operatorname{rk}_{\mathrm{HN}}(\varphi,\operatorname{hnStep}(\varphi,L,\theta))\) for all \(\theta\in\mathbb R\), \(\sum_j\operatorname{slopeList}(\varphi,L)(j)=\deg_{\mathrm{HN}}(\varphi,L)\), \(\deg_{\mathrm{HN}}(\varphi,N)\le\operatorname{hnPoly}(\varphi,L,\operatorname{rk}_{\mathrm{HN}}(\varphi,N))\) for all \(N\le L\), and \(\deg_{\mathrm{HN}}(\varphi,\operatorname{hnStep}(\varphi,L,\theta))=\operatorname{hnPoly}(\varphi,L,\operatorname{rk}_{\mathrm{HN}}(\varphi,\operatorname{hnStep}(\varphi,L,\theta)))\) for all \(\theta\in\mathbb R\).

For the present data, the worked-example property is the conjunction of the following assertions: \(L_x\) is a lattice for \(\operatorname{id}_E\); \(\operatorname{rk}_{\mathrm{HN}}(\operatorname{id}_E,L_x)=2\); the slope list of \(L_x\) has entries \(0\) and \(-\log2\); \(\operatorname{hnStep}(\operatorname{id}_E,L_x,0)=P_x\) and \(\operatorname{hnStep}(\operatorname{id}_E,L_x,-\log2)=L_x\); and \(\mu_{\max}(\operatorname{id}_E,L_x)=0\), \(\mu_{\min}(\operatorname{id}_E,L_x)=-\log2\).

<!-- lean: Formalism.HN.example_of -->
**Theorem 27 (Construction of the worked example).** Assume the imported extremal-slope characterisation, the imported Harder–Narasimhan step statement, and the imported slope-list statement. Then the worked-example property holds for \(L_x\) and \(P_x\).

By Theorem 23, \(L_x\) is a lattice for \(\operatorname{id}_E\), and by Lemma 14 and Theorem 21 its rank is \(2\). Lemma 15 and Theorem 20 give \(\deg_{\mathrm{HN}}(\operatorname{id}_E,L_x)=-\log2\). Lemma 18 and Lemma 19 give \(\deg_{\mathrm{HN}}(\operatorname{id}_E,P_x)=0\) and rank \(1\). Lemma 16 gives \(P_x\le L_x\), and both \(L_x\) and \(P_x\) are nonzero.

Apply the extremal-slope characterisation to \(\operatorname{id}_E\) and \(L_x\). It gives, for all real \(\theta\),
\[
\mu_{\max}\le\theta
\iff
\forall N\le L_x,\ \deg_{\mathrm{HN}}(\operatorname{id}_E,N)\le\theta\,\operatorname{rk}_{\mathrm{HN}}(\operatorname{id}_E,N),
\]
and
\[
\theta\le\mu_{\min}
\iff
\forall N\le L_x,\ 
\theta\bigl(2-\operatorname{rk}_{\mathrm{HN}}(\operatorname{id}_E,N)\bigr)
\le
\deg_{\mathrm{HN}}(\operatorname{id}_E,L_x)-\deg_{\mathrm{HN}}(\operatorname{id}_E,N).
\]
Using the bounds of Theorem 24, taking \(\theta=0\) in the first equivalence gives \(\mu_{\max}\le0\), while taking \(N=P_x\) and \(\theta=\mu_{\max}\) gives \(0\le\mu_{\max}\). Hence \(\mu_{\max}=0\). Taking \(N=P_x\) in the second equivalence gives \(\mu_{\min}\le-\log2\). Conversely, substituting \(\theta=-\log2\) into the second equivalence reduces the required inequality, by Theorem 24, to the three rank cases \(\operatorname{rk}(N)=0,1,2\). Thus \(-\log2\le\mu_{\min}\), and therefore \(\mu_{\min}=-\log2\).

If \(\theta>0\) and \(S=\operatorname{hnStep}(\operatorname{id}_E,L_x,\theta)\) were nonzero, the step statement would give \(S\le L_x\), \(S\) saturated, and \(\theta\le\mu_{\min}(S)\). The extremal-slope characterisation applied to \(S\), using Theorem 23 for \(S\le L_x\), gives \(\mu_{\min}(S)\le\operatorname{slope}(S)\). Theorem 24 gives \(\operatorname{slope}(S)\le0\). Hence \(\theta\le0\), a contradiction. Therefore \(\operatorname{hnStep}(\operatorname{id}_E,L_x,\theta)\) is the zero submodule for every \(\theta>0\).

For threshold \(0\), first \(0\le\mu_{\min}(P_x)\): by the extremal-slope characterisation for \(P_x\), this reduces to \(\deg_{\mathrm{HN}}(\operatorname{id}_E,N)\le0\) for all \(N\le P_x\), which follows from Theorem 24. Since \(P_x\) is nonzero, the maximality part of the step statement gives \(P_x\le\operatorname{hnStep}(\operatorname{id}_E,L_x,0)\). The step is contained in \(L_x\), and it is nonzero because it contains \(P_x\). If its rank were \(2\), Theorem 24 would give negative degree at most \(-\log2\), so its slope would be negative; but the step statement gives \(0\le\mu_{\min}\) of the step, and the extremal-slope characterisation gives \(\mu_{\min}\le\) its slope, a contradiction. Hence the step has rank \(1\). If \(x=a e_0+c(2e_1)\) belongs to the step with \(c\ne0\), then \(e_0\) and \(x\) are independent over \(\mathbb Z\), because the second coordinate of \(x\) is nonzero. Both lie in the step, forcing rank at least \(2\), a contradiction. Therefore \(c=0\), so \(x\in P_x\). Thus the step at \(0\) is exactly \(P_x\).

For threshold \(-\log2\), the equality \(\mu_{\min}(\operatorname{id}_E,L_x)=-\log2\) and the maximality part of the step statement give \(L_x\le\operatorname{hnStep}(\operatorname{id}_E,L_x,-\log2)\). The reverse inclusion is the defining containment of the step. Hence \(\operatorname{hnStep}(\operatorname{id}_E,L_x,-\log2)=L_x\).

Finally, the slope-list statement applied to \(L_x\) says that the slope list is antitone, that the number of slopes at least \(\theta\) equals the rank of the step at \(\theta\), and that the sum of the slopes equals \(\deg_{\mathrm{HN}}(\operatorname{id}_E,L_x)=-\log2\). For \(\theta>0\), the step is zero, so the count is \(0\). For \(\theta=0\), the step is \(P_x\), so the count is \(1\). Lemma 26 therefore identifies the two slopes as \(0\) and \(-\log2\). This proves the worked-example property.

<!-- lean: Formalism.HN.polygon_worked_example -->
**Theorem 28 (Unconditional worked example).** The worked-example property holds without additional hypotheses. The imported slope characterisation supplies the extremal-slope statement; the imported construction of Harder–Narasimhan steps from degree supermodularity, the slope characterisation, maximal slope ratio, finite supremum of slopes, the real saturation property, and the basic saturation properties supplies the step statement; and the imported polygon slope characterisation supplies the slope-list statement. Theorem 27 then applies.
