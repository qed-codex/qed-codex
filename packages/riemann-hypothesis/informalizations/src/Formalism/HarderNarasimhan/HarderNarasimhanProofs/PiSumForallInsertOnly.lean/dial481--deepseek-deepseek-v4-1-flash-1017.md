---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/PiSumForallInsertOnly.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the product slope-sum theorem: for a finite index set \(I\) with decidable equality, the product slope-sum property holds for a finite product of lattices. The central reduction proves this product property from the Harder–Narasimhan summation property. The module first constructs the isometric embedding of each factor \(E_i\) into the \(L^2\)-product of the \(E_i\), shows that this embedding transports rank and covolume, defines coordinate submodules and their finite sums, proves orthogonality and vanishing outside the chosen finite set of coordinates, and then performs a finite induction using the binary orthogonal gluing axiom in the Harder–Narasimhan summation property. The final unconditional product theorem is obtained by applying this reduction to the imported polygon slope-sum theorem, which supplies the Harder–Narasimhan summation property.

Throughout, \(R\) is a ring, \(I\) is an index set with decidable equality, \(V_i\) is an \(R\)-module, and \(E_i\) is a real inner product space. Let \(\Pi_2 E\) denote the \(L^2\)-product type; when \(I\) is finite, its inner product is
\[
\langle x,y\rangle=\sum_{i\in I}\langle x_i,y_i\rangle.
\]
For \(i\in I\), let \(\sigma_i:V_i\to\prod_j V_j\) be the single-coordinate inclusion, so that \(\sigma_i(v)_j=v\) if \(j=i\) and \(0\) otherwise. For finite \(I\) and additive maps \(\rho_i:V_i\to E_i\), let \(\Phi_\rho:\prod_i V_i\to\Pi_2 E\) be the product map \(\Phi_\rho(x)=(\rho_i(x_i))_{i\in I}\).

For an additive map \(\phi:V\to W\) and an \(R\)-submodule \(N\le V\), let \(\Lambda_\phi(N)\) be the image of the additive subgroup \(N\) under \(\phi\), regarded as a \(\mathbb Z\)-submodule of \(W\). A submodule \(N\le V\) is a lattice for \(\phi\) if \(\phi\) is injective on \(N\) and \(\Lambda_\phi(N)\) is discrete in \(W\). For an integral lattice \(M\) in a finite-dimensional real inner product space, write \(\operatorname{rk}(M)=\dim_{\mathbb Z}M\), and define the covolume by
\[
\operatorname{covol}(M)=
\begin{cases}
\sqrt{\det(\langle b_i,b_j\rangle)},& M \text{ discrete},\\
0,& \text{otherwise},
\end{cases}
\]
where in the discrete case \((b_i)\) is a \(\mathbb Z\)-basis of \(M\). Define the degree by \(\operatorname{deg}(M)=-\log\operatorname{covol}(M)\) and the slope by \(\operatorname{slope}(M)=\operatorname{deg}(M)/\operatorname{rk}(M)\) (with value \(0\) when \(\operatorname{rk}(M)=0\)). For an additive map \(\phi\) and submodule \(N\), write
\[
\operatorname{rk}_\phi(N)=\operatorname{rk}(\Lambda_\phi(N)),\qquad
\operatorname{deg}_\phi(N)=\operatorname{deg}(\Lambda_\phi(N)),\qquad
\operatorname{slope}_\phi(N)=\operatorname{slope}(\Lambda_\phi(N)).
\]
The extremal slopes \(\mu^\max_\phi\) and \(\mu^\min_\phi\) are defined for a submodule \(P\le V\) by \(\mu^\max_\phi(P)=\sup\{\operatorname{slope}_\phi(N):N\le P,\ N\ne0\}\) and \(\mu^\min_\phi(P)=\inf\{\operatorname{slope}(Q(\Lambda_\phi(P),\Lambda_\phi(N))):N<P\text{ saturated in }P\}\), where \(Q(A,B)\) denotes the image of \(A\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R}B)^\perp\) and \(N\) is saturated in \(P\) when \(N\le P\) and \(\Lambda_\phi(P)\cap\operatorname{span}_{\mathbb R}\Lambda_\phi(N)=\Lambda_\phi(N)\).

<!-- lean: Formalism.HN.piSum_emb -->
**Definition 1 (Coordinate embedding into the \(L^2\)-product).** Let \(I\) be an index set with decidable equality, and let \(E_i\) be real inner product spaces. For \(i\in I\), the coordinate embedding \(\varepsilon_i:E_i\to\Pi_2 E\) is the real-linear map obtained by inserting a vector in the \(i\)-th coordinate and zero elsewhere.

<!-- lean: Formalism.HN.piSum_emb_apply -->
**Lemma 1 (Coordinate formula).** Let \(I\) be finite. For \(i,j\in I\) and \(v\in E_i\),
\[
(\varepsilon_i(v))_j=
\begin{cases}
v,& j=i,\\
0,& j\ne i.
\end{cases}
\]

<!-- lean: Formalism.HN.piSum_emb_inner -->
**Lemma 2 (Isometry on a factor).** Let \(I\) be finite. For \(i\in I\) and \(u,v\in E_i\),
\[
\langle \varepsilon_i(u),\varepsilon_i(v)\rangle_{\Pi_2 E}=\langle u,v\rangle_{E_i}.
\]
Indeed, the inner product on the product is the finite sum over coordinates, and only the \(i\)-th summand is nonzero.

<!-- lean: Formalism.HN.piSum_emb_injective -->
**Lemma 3 (Injectivity).** Let \(I\) be finite. The map \(\varepsilon_i:E_i\to\Pi_2 E\) is injective. Comparing \(i\)-th coordinates in \(\varepsilon_i(u)=\varepsilon_i(v)\) gives \(u=v\).

<!-- lean: Formalism.HN.piSum_piReal_single -->
**Lemma 4 (Product map on a single coordinate).** Let \(I\) be finite. Let \(\rho_i:V_i\to E_i\) be additive maps. For \(i\in I\) and \(x\in V_i\),
\[
\Phi_\rho(\sigma_i(x))=\varepsilon_i(\rho_i(x)).
\]
The equality is coordinatewise: at \(i\) both sides are \(\rho_i(x)\), and at \(j\ne i\) both sides are \(0\).

<!-- lean: Formalism.HN.piSum_zl_single -->
**Lemma 5 (Image lattice of a single coordinate).** Let \(I\) be finite. For \(i\in I\) and an \(R\)-submodule \(N\le V_i\),
\[
\Lambda_{\Phi_\rho}(\sigma_i(N))
=
\varepsilon_i(\Lambda_{\rho_i}(N)),
\]
where on the right \(\varepsilon_i\) is regarded as a \(\mathbb Z\)-linear map. This follows immediately from Lemma 4.

<!-- lean: Formalism.HN.piSum_transfer -->
**Theorem 1 (Transport of rank and covolume).** Let \(I\) be finite and assume each \(E_i\) is finite-dimensional. Fix \(i\in I\) and a discrete \(\mathbb Z\)-submodule \(M\subseteq E_i\). Then \(\varepsilon_i(M)\) is discrete, and
\[
\operatorname{rk}(\varepsilon_i(M))=\operatorname{rk}(M),\qquad
\operatorname{covol}(\varepsilon_i(M))=\operatorname{covol}(M).
\]
The map \(\varepsilon_i\) restricts to a \(\mathbb Z\)-linear bijection \(M\to\varepsilon_i(M)\). Its inverse on the image is continuous: its underlying \(E_i\)-coordinate is the restriction of the continuous \(i\)-th coordinate projection, and the subtype \(M\) is determined by that coordinate. Since \(M\) is discrete, this continuous injective inverse makes the image discrete. The bijection gives equal \(\mathbb Z\)-rank. Lemma 2 shows that this bijection preserves inner products, hence the Gram determinants and covolumes agree. Because \(I\) is finite and each \(E_i\) is finite-dimensional, \(\Pi_2 E\) is finite-dimensional, so covolume is defined on the image.

<!-- lean: Formalism.HN.piSum_single -->
**Theorem 2 (A single lattice component).** Let \(I\) be finite and assume each \(E_i\) is finite-dimensional. If \(N\le V_i\) is a lattice for \(\rho_i\), then \(\sigma_i(N)\) is a lattice for \(\Phi_\rho\), and
\[
\operatorname{rk}_{\Phi_\rho}(\sigma_i(N))=\operatorname{rk}_{\rho_i}(N),\qquad
\operatorname{deg}_{\Phi_\rho}(\sigma_i(N))=\operatorname{deg}_{\rho_i}(N).
\]
Lemma 5 identifies \(\Lambda_{\Phi_\rho}(\sigma_i(N))\) with \(\varepsilon_i(\Lambda_{\rho_i}(N))\). Injectivity of \(\rho_i\) on \(N\) and injectivity of \(\varepsilon_i\) give injectivity of \(\Phi_\rho\) on \(\sigma_i(N)\). Theorem 1, applied to the discrete lattice \(\Lambda_{\rho_i}(N)\), gives discreteness of its image under \(\varepsilon_i\), and hence discreteness of \(\Lambda_{\Phi_\rho}(\sigma_i(N))\). The rank equality follows from Lemma 5 and Theorem 1. The degree equality follows because the imported degree function is defined from the covolume, and Theorem 1 gives equality of covolumes.

<!-- lean: Formalism.HN.piSumS -->
**Definition 2 (Coordinate submodule).** For a family \(L_i\le V_i\), define
\[
S_i(L)=\sigma_i(L_i)\subseteq\prod_{j\in I}V_j.
\]
This is an \(R\)-submodule.

<!-- lean: Formalism.HN.piSumT -->
**Definition 3 (Finite coordinate sum).** For a finite set \(s\subseteq I\), define
\[
T_s(L)=\sum_{i\in s}S_i(L),
\]
the \(R\)-submodule generated by the coordinate submodules indexed by \(s\). The empty sum is \(0\).

<!-- lean: Formalism.HN.piSum_single_mu -->
**Theorem 3 (Slopes of a single coordinate).** Let \(I\) be finite and assume each \(E_i\) is finite-dimensional. Let \(L_i\le V_i\) be a family, and fix \(i\in I\). Suppose \(L_i\) is a lattice for \(\rho_i\) and \(L_i\ne0\). Then \(S_i(L)\ne0\), and for every real \(\theta\),
\[
\mu^\max_{\Phi_\rho}(S_i(L))\le\theta
\iff
\mu^\max_{\rho_i}(L_i)\le\theta,
\]
and
\[
\theta\le\mu^\min_{\Phi_\rho}(S_i(L))
\iff
\theta\le\mu^\min_{\rho_i}(L_i).
\]
These equivalences for all \(\theta\) mean that the maximum slopes are equal and the minimum slopes are equal. The nonzero conclusion follows because \(\sigma_i\) is injective. The imported slope characterization says that for a nonzero lattice \(P\), \(\mu^\max_\phi(P)\le\theta\) is equivalent to \(\operatorname{deg}_\phi(N)\le\theta\operatorname{rk}_\phi(N)\) for all \(N\le P\), and \(\theta\le\mu^\min_\phi(P)\) is equivalent to \(\theta(\operatorname{rk}_\phi(P)-\operatorname{rk}_\phi(N))\le\operatorname{deg}_\phi(P)-\operatorname{deg}_\phi(N)\) for all \(N\le P\). Under the one-to-one correspondence \(N\leftrightarrow\sigma_i(N)\) between submodules \(N\le L_i\) and submodules of \(S_i(L)\), Theorem 2 shows that the rank and degree of \(\sigma_i(N)\) and of \(S_i(L)\) agree with those of \(N\) and \(L_i\). Therefore these characterizing inequalities match term by term for all \(\theta\).

<!-- lean: Formalism.HN.piSum_T_vanish -->
**Lemma 6 (Vanishing outside a finite index set).** Let \(x\in T_s(L)\) and let \(j\notin s\). Then \(x_j=0\). For each \(i\in s\), the submodule \(S_i(L)\) lies in the kernel of the \(j\)-th coordinate projection because \(j\ne i\). Hence their sum \(T_s(L)\) also lies in that kernel.

<!-- lean: Formalism.HN.piSum_inf -->
**Lemma 7 (Intersection of a coordinate submodule with a disjoint finite sum).** If \(a\notin s\), then
\[
S_a(L)\cap T_s(L)=0.
\]
Indeed, if \(x\in S_a(L)\cap T_s(L)\), then \(x=\sigma_a(v)\) for some \(v\in L_a\). Lemma 6 with \(j=a\) gives \(x_a=0\). But \(x_a=v\), so \(v=0\) and \(x=0\).

<!-- lean: Formalism.HN.piSum_forall_insert -->
**Lemma 8 (Insertion with true condition).** Let \(s\) be a finite set, \(a\) an element, and \(q,p\) predicates on the index set. If \(q(a)\) holds, then
\[
(\forall i\in s\cup\{a\},\;q(i)\Rightarrow p(i))
\iff
p(a)\land(\forall i\in s,\;q(i)\Rightarrow p(i)).
\]

<!-- lean: Formalism.HN.piSum_forall_insert_neg -->
**Lemma 9 (Insertion with false condition).** If \(\neg q(a)\), then
\[
(\forall i\in s\cup\{a\},\;q(i)\Rightarrow p(i))
\iff
(\forall i\in s,\;q(i)\Rightarrow p(i)).
\]
The condition at \(a\) is vacuous.

<!-- lean: Formalism.HN.piSum_forall_insert_only -->
**Lemma 10 (Insertion with unique true condition).** If \(q(a)\) holds and no \(i\in s\) satisfies \(q(i)\), then
\[
(\forall i\in s\cup\{a\},\;q(i)\Rightarrow p(i))
\iff
p(a).
\]

<!-- lean: Formalism.HN.piSum_orth -->
**Lemma 11 (Orthogonality of coordinate pieces).** Let \(I\) be finite. Let \(a\notin s\). For \(x\in S_a(L)\) and \(y\in T_s(L)\),
\[
\langle \Phi_\rho(x),\Phi_\rho(y)\rangle_{\Pi_2 E}=0.
\]
Write \(x=\sigma_a(v)\). By Lemma 6, \(y_a=0\). In the inner product sum over coordinates, the only nonzero coordinate of \(x\) is the \(a\)-th coordinate; at that coordinate \(y_a=0\), and at all other coordinates \(x\) is zero. Hence every summand vanishes.

The Harder–Narasimhan summation property is the following proposition. For every ring \(R\), \(R\)-module \(V\), finite-dimensional real inner product space \(W\), and additive map \(\eta:V\to W\):

1. For every lattice \(P\le V\) for \(\eta\), every nonempty finite set \(s\), submodules \(A_i\le P\) with \(A_i\ne0\), and real \(\theta\), if \(\theta\le\mu^\min_\eta(A_i)\) for all \(i\in s\), then
\[
\theta\le\mu^\min_\eta\Big(\sum_{i\in s}A_i\Big).
\]

2. For lattices \(A,B\le V\) for \(\eta\), if \(\langle \eta x,\eta y\rangle=0\) for all \(x\in A\) and \(y\in B\), then \(A\sqcup B\) is a lattice for \(\eta\),
\[
\operatorname{deg}_\eta(A\sqcup B)=\operatorname{deg}_\eta(A)+\operatorname{deg}_\eta(B),
\]
and if \(A,B\ne0\), then
\[
\mu^\max_\eta(A\sqcup B)=\max\big(\mu^\max_\eta(A),\mu^\max_\eta(B)\big),
\]
\[
\mu^\min_\eta(A\sqcup B)=\min\big(\mu^\min_\eta(A),\mu^\min_\eta(B)\big).
\]

The product slope-sum property is the following proposition. For every ring \(R\), finite index set \(I\) with decidable equality, \(R\)-modules \(V_i\), finite-dimensional real inner product spaces \(E_i\), additive maps \(\rho_i:V_i\to E_i\), and submodules \(L_i\le V_i\), if each \(L_i\) is a lattice for \(\rho_i\), then, writing
\[
\mathcal L=\prod_{i\in I}L_i
\]
for the product submodule of \(\prod_i V_i\), the submodule \(\mathcal L\) is a lattice for \(\Phi_\rho\),
\[
\operatorname{rk}_{\Phi_\rho}(\mathcal L)=\sum_{i\in I}\operatorname{rk}_{\rho_i}(L_i),
\qquad
\operatorname{deg}_{\Phi_\rho}(\mathcal L)=\sum_{i\in I}\operatorname{deg}_{\rho_i}(L_i),
\]
and if some \(L_i\ne0\), then for every real \(\theta\),
\[
\mu^\max_{\Phi_\rho}(\mathcal L)\le\theta
\iff
\forall i\in I,\;L_i\ne0\Rightarrow \mu^\max_{\rho_i}(L_i)\le\theta,
\]
and
\[
\theta\le\mu^\min_{\Phi_\rho}(\mathcal L)
\iff
\forall i\in I,\;L_i\ne0\Rightarrow \theta\le\mu^\min_{\rho_i}(L_i).
\]

<!-- lean: Formalism.HN.piSum_of -->
**Theorem 4 (From the Harder–Narasimhan summation property to the product property).** If the Harder–Narasimhan summation property holds, then the product slope-sum property holds.

Fix data as in the product property. For each finite set \(s\subseteq I\), put \(T_s=T_s(L)\). We prove by induction on \(s\) that \(T_s\) is a lattice for \(\Phi_\rho\), that its rank and degree are the corresponding sums over \(s\), and that the conditional maximum/minimum statement holds for \(T_s\).

For \(s=\varnothing\), \(T_\varnothing=0\). The zero submodule is a lattice of rank and degree zero, and the conditional statement is vacuous.

For the insertion step, let \(a\notin s\), set \(S=S_a(L)\) and \(T=T_s(L)\). By Theorem 2, \(S\) is a lattice; by induction, \(T\) is a lattice. Lemma 11 gives orthogonality of their images under \(\Phi_\rho\). Apply the binary orthogonal part of the Harder–Narasimhan summation property to \(A=S\) and \(B=T\). It gives that \(S\sqcup T\) is a lattice, degree additivity
\[
\operatorname{deg}_\Phi(S\sqcup T)=\operatorname{deg}_\Phi(S)+\operatorname{deg}_\Phi(T),
\]
and, when both are nonzero, the maximum and minimum formulas.

For rank additivity, Lemma 7 gives \(S\cap T=0\). The imported rank-supermodularity relation, applied to the lattice \(S\sqcup T\) and the submodules \(S\) and \(T\), gives
\[
\operatorname{rk}_\Phi(S\sqcup T)+\operatorname{rk}_\Phi(S\cap T)
=\operatorname{rk}_\Phi(S)+\operatorname{rk}_\Phi(T).
\]
Since \(S\cap T=0\) and \(\operatorname{rk}_\Phi(0)=0\), we obtain
\[
\operatorname{rk}_\Phi(S\sqcup T)=\operatorname{rk}_\Phi(S)+\operatorname{rk}_\Phi(T).
\]
Together with Theorem 2 and the induction hypothesis, this gives the rank formula for \(s\cup\{a\}\). The degree formula follows from the displayed degree additivity, Theorem 2, and the induction hypothesis.

For the maximum and minimum statements, split into cases according to whether \(L_a=0\) and whether some \(i\in s\) has \(L_i\ne0\). If \(L_a=0\), then \(S=0\) and \(T_{s\cup\{a\}}=T\); Lemma 9 removes \(a\) from the quantified condition. If \(L_a\ne0\), then \(S\ne0\) by Theorem 3. If some \(i\in s\) has \(L_i\ne0\), then \(T\ne0\) by induction; the binary formulas for \(S\sqcup T\), Theorem 3 for \(S\), and the induction hypothesis for \(T\) combine, and Lemma 8 combines the conditions over the insertion. If no \(i\in s\) has \(L_i\ne0\), then every \(L_i\) with \(i\in s\) is zero, so every \(S_i(L)\) is zero and hence \(T=0\); then \(T_{s\cup\{a\}}=S\). Lemma 10 reduces the condition to the single index \(a\), and Theorem 3 gives the result.

Finally take \(s=I\). Since \(I\) is finite,
\[
T_I(L)=\prod_{i\in I}L_i=\mathcal L,
\]
because every vector of the product is the finite sum of its coordinate projections. The induction result for \(s=I\) is exactly the product slope-sum property.

<!-- lean: Formalism.HN.product_slope_sum -->
**Theorem 5 (Product slope-sum theorem).** The product slope-sum property holds. The imported polygon slope-sum theorem establishes the Harder–Narasimhan summation property, and applying Theorem 4 to it yields the product slope-sum property.
