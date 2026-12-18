---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/Rerealize.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a transfer principle for number-field lattice realizations: if a \(K\)-linear injection between two finite-dimensional \(K\)-vector spaces preserves the placewise norms \(\operatorname{normAt}_{b,\Theta}\) and \(\operatorname{normAt}_{b',\Theta'}\) at all infinite places, then every finitely generated \(\mathcal O_K\)-submodule has the same height, size, slope, maximal and minimal slopes, least size, and largest size in the two realizations. The central mechanism is elementary: two additive maps with the same norm on every element induce the same inner products, hence the same covolumes and ranks of their discrete images; saturation and quotient invariants then transfer as well. The number-field theorem is obtained by applying this mechanism to the two realizations.

Throughout, for a finite-dimensional real inner product space \(W\) and a \(\mathbb Z\)-submodule \(M\subseteq W\), define the covolume \(\operatorname{covol}(M)\) as follows. If \(M\) is discrete in the subspace topology and \((m_i)\) is a \(\mathbb Z\)-basis of \(M\), then
\[
\operatorname{covol}(M)=\left(\det\bigl(\langle m_i,m_j\rangle\bigr)_{i,j}\right)^{1/2};
\]
otherwise set \(\operatorname{covol}(M)=0\). The determinant is independent of the chosen basis, because a change of integral basis has a unimodular matrix whose determinant has square \(1\) after scalar extension to \(\mathbb R\). The \(\mathbb Z\)-rank of \(M\) is written \(\operatorname{rk}(M)\). Define
\[
\deg(M)=-\log \operatorname{covol}(M),
\qquad
\operatorname{slope}(M)=\frac{\deg(M)}{\operatorname{rk}(M)},
\]
with the formal real division convention. If \(N\subseteq M\) are \(\mathbb Z\)-submodules, let \(\operatorname{quot}(M,N)\) be the image of \(M\) under the orthogonal projection onto the orthogonal complement of the real span of \(N\), regarded as a \(\mathbb Z\)-submodule. Say that \(N\) is saturated in \(M\) if \(N\subseteq M\) and
\[
M\cap \operatorname{span}_{\mathbb R}(N)=N.
\]

For an additive map \(\phi\) from an \(R\)-module \(U\) to a real normed space \(W\), and an \(R\)-submodule \(P\subseteq U\), write \(\operatorname{zl}_\phi(P)\) for the image of \(P\) under \(\phi\), regarded as a \(\mathbb Z\)-submodule. Define
\[
\operatorname{rk}_\phi(P)=\operatorname{rk}(\operatorname{zl}_\phi(P)),
\quad
\deg_\phi(P)=\deg(\operatorname{zl}_\phi(P)),
\quad
\operatorname{slope}_\phi(P)=\operatorname{slope}(\operatorname{zl}_\phi(P)).
\]
Say that \(\phi\) is a lattice map on \(P\) if \(\phi\) is injective on \(P\) and \(\operatorname{zl}_\phi(P)\) is discrete. Say that \(Q\subseteq P\) is saturated with respect to \(\phi\) if \(Q\subseteq P\) and \(\operatorname{zl}_\phi(Q)\) is saturated in \(\operatorname{zl}_\phi(P)\). Define
\[
\mu_{\max}(\phi,P)
=
\sup\{\operatorname{slope}_\phi(Q): Q\subseteq P,\ Q\neq 0\},
\]
and
\[
\mu_{\min}(\phi,P)
=
\inf\{\operatorname{slope}(\operatorname{quot}(\operatorname{zl}_\phi(P),\operatorname{zl}_\phi(Q))):
Q\subseteq P \text{ saturated with respect to }\phi,\ Q\neq P\}.
\]

<!-- lean: Formalism.HN.Rerealization.eq_of_eq -->
**Lemma 1 (Equality from equal norms).** Let \(G_0\) be an additive abelian group, let \(E_0,F_0\) be finite-dimensional real inner product spaces, and let \(\alpha:G_0\to E_0\), \(\beta:G_0\to F_0\) be additive maps such that
\[
\lVert \beta(g)\rVert=\lVert \alpha(g)\rVert
\]
for every \(g\in G_0\). If \(x,y\in G_0\) satisfy \(\alpha(x)=\alpha(y)\), then \(\beta(x)=\beta(y)\).

Proof. By the norm equality and additivity of \(\alpha\),
\[
\lVert \beta(x-y)\rVert = \lVert \alpha(x-y)\rVert = \lVert \alpha(x)-\alpha(y)\rVert = 0.
\]
Hence \(\beta(x-y)=0\), and additivity of \(\beta\) yields \(\beta(x)=\beta(y)\).

<!-- lean: Formalism.HN.Rerealization.inner_eq -->
**Theorem 1 (Inner products from equal norms).** Let \(G_0\) be an additive abelian group, let \(E_0,F_0\) be finite-dimensional real inner product spaces, and let \(\alpha:G_0\to E_0\), \(\beta:G_0\to F_0\) be additive maps such that
\[
\lVert \beta(g)\rVert=\lVert \alpha(g)\rVert
\]
for every \(g\in G_0\). Then for all \(x,y\in G_0\),
\[
\langle \beta(x),\beta(y)\rangle_{F_0}
=
\langle \alpha(x),\alpha(y)\rangle_{E_0}.
\]

Proof. Use the real polarization identity
\[
\langle u,v\rangle
=
\frac{\lVert u+v\rVert^2-\lVert u\rVert^2-\lVert v\rVert^2}{2}.
\]
Applying it on both sides reduces the claim to the equalities of norms of \(\alpha(x+y),\alpha(x),\alpha(y)\) with those of \(\beta(x+y),\beta(x),\beta(y)\). Additivity gives \(\alpha(x)+\alpha(y)=\alpha(x+y)\) and \(\beta(x)+\beta(y)=\beta(x+y)\), and the assumed pointwise norm equality applies to \(x+y\), \(x\), and \(y\). Hence the two polarization expressions agree.

<!-- lean: Formalism.HN.Rerealization.covol_rk_eq -->
**Theorem 2 (Covolumes and ranks of images).** Let \(G_0,E_0,F_0,\alpha,\beta\) be as in Theorem 1, with \(\lVert \beta(g)\rVert=\lVert \alpha(g)\rVert\) for all \(g\in G_0\). Let \(H\le G_0\) be an additive subgroup. Suppose that the images \(\alpha(H)\subseteq E_0\) and \(\beta(H)\subseteq F_0\), regarded as \(\mathbb Z\)-submodules, are discrete in the subspace topology. Then
\[
\operatorname{covol}(\beta(H))=\operatorname{covol}(\alpha(H)),
\qquad
\operatorname{rk}(\beta(H))=\operatorname{rk}(\alpha(H)).
\]

Proof. Define \(\tau:\alpha(H)\to\beta(H)\) as follows: for \(y\in\alpha(H)\), choose \(g\in H\) with \(\alpha(g)=y\), and set \(\tau(y)=\beta(g)\). This is well defined. Indeed, if \(\alpha(g)=\alpha(g')\), then \(\alpha(g-g')=0\), so the norm equality gives \(\lVert \beta(g-g')\rVert=0\), hence \(\beta(g)=\beta(g')\). The map \(\tau\) is additive and bijective: surjectivity is immediate from the definition, and injectivity follows by the same norm argument. By Theorem 1, \(\tau\) preserves inner products.

The discreteness hypotheses allow the nonzero branch of the covolume definition to be used for both images. Choose a \(\mathbb Z\)-basis \(e_1,\dots,e_r\) of \(\alpha(H)\). Its images \(\tau(e_1),\dots,\tau(e_r)\) form a \(\mathbb Z\)-basis of \(\beta(H)\). Since \(\tau\) preserves inner products, the Gram matrix of the image basis equals that of the original basis. Hence the covolumes agree. The same \(\mathbb Z\)-linear bijection gives equality of \(\mathbb Z\)-ranks.

<!-- lean: Formalism.HN.Rerealization.covol_eq_exp -->
**Theorem 3 (Covolume as exponential of negative degree).** Let \(E_1\) be a finite-dimensional real inner product space, and let \(L_1\subseteq E_1\) be a \(\mathbb Z\)-submodule with discrete subspace topology. Then
\[
\operatorname{covol}(L_1)=\exp\bigl(-\deg(L_1)\bigr).
\]

Proof. By definition, \(\deg(L_1)=-\log \operatorname{covol}(L_1)\). Since \(L_1\) is discrete, its Gram determinant is positive, so \(\operatorname{covol}(L_1)>0\). Therefore \(-\deg(L_1)=\log \operatorname{covol}(L_1)\), and exponentiating gives the claim. The discreteness hypothesis is used precisely to ensure positivity of the covolume.

<!-- lean: Formalism.HN.Rerealization.transfer -->
**Theorem 4 (Transfer of lattice invariants).** Let \(R_2\) be a ring, let \(V_2\) be an \(R_2\)-module, and let \(E_2,F_2\) be finite-dimensional real inner product spaces. Let \(\rho:V_2\to E_2\) and \(\sigma:V_2\to F_2\) be additive maps such that
\[
\lVert \sigma(x)\rVert=\lVert \rho(x)\rVert
\]
for every \(x\in V_2\). Let \(L_2\subseteq V_2\) be a submodule such that both \(\rho\) and \(\sigma\) are lattice maps on \(L_2\). Then:

1. For every submodule \(N\subseteq L_2\),
\[
\operatorname{covol}(\sigma(N))=\operatorname{covol}(\rho(N)),
\qquad
\operatorname{rk}(\sigma(N))=\operatorname{rk}(\rho(N)),
\]
and consequently
\[
\deg_\sigma(N)=\deg_\rho(N),
\qquad
\operatorname{slope}_\sigma(N)=\operatorname{slope}_\rho(N).
\]

2. For every submodule \(N\subseteq V_2\), the condition that \(N\) is saturated with respect to \(\sigma,L_2\) is equivalent to the condition that \(N\) is saturated with respect to \(\rho,L_2\).

3. If \(N\subseteq L_2\) is saturated with respect to \(\rho,L_2\) (equivalently, with respect to \(\sigma,L_2\)), then
\[
\operatorname{covol}\bigl(\operatorname{quot}(\sigma(L_2),\sigma(N))\bigr)
=
\operatorname{covol}\bigl(\operatorname{quot}(\rho(L_2),\rho(N))\bigr),
\]
and
\[
\operatorname{slope}\bigl(\operatorname{quot}(\sigma(L_2),\sigma(N))\bigr)
=
\operatorname{slope}\bigl(\operatorname{quot}(\rho(L_2),\rho(N))\bigr).
\]

Proof. For \(N\subseteq L_2\), the restriction of the lattice hypothesis on \(L_2\) to the subgroup \(N\) shows that \(\rho(N)\) and \(\sigma(N)\) are discrete. Applying Theorem 2 to the additive subgroup \(N\) gives equality of covolumes and ranks. The degree equality follows from the definition of degree in terms of covolume, and the slope equality follows from the degree and rank equalities.

For saturation, use the rank-maximality characterization of saturation: for a lattice map \(\phi\) on \(L_2\), a submodule \(N\subseteq V_2\) is saturated in \(L_2\) with respect to \(\phi\) if and only if \(N\subseteq L_2\) and every submodule \(N'\) with \(N\subseteq N'\subseteq L_2\) and \(\operatorname{rk}_\phi(N')=\operatorname{rk}_\phi(N)\) satisfies \(N'=N\). By Part 1, \(\operatorname{rk}_\sigma(M)=\operatorname{rk}_\rho(M)\) for every submodule \(M\subseteq L_2\). Applying this rank equality to \(N\) and to any intermediate submodule \(N'\) with \(N\subseteq N'\subseteq L_2\) shows that the rank-maximality condition holds for \(\sigma\) if and only if it holds for \(\rho\); hence \(N\) is saturated with respect to \(\sigma,L_2\) if and only if it is saturated with respect to \(\rho,L_2\).

Now assume \(N\) is saturated. For a lattice \(M\) and a saturated \(\mathbb Z\)-submodule \(N\subseteq M\), the quotient lattice \(\operatorname{quot}(M,N)\) is discrete, and its rank and degree are additive:
\[
\operatorname{rk}(\operatorname{quot}(M,N))
=
\operatorname{rk}(M)-\operatorname{rk}(N),
\qquad
\deg(\operatorname{quot}(M,N))
=
\deg(M)-\deg(N).
\]
Applying this to \(\rho(L_2),\rho(N)\) and to \(\sigma(L_2),\sigma(N)\), together with the already established rank and degree equalities for \(L_2\) and \(N\), gives equal ranks and equal degrees for the two quotient lattices. These quotient lattices are discrete, so Theorem 3 expresses their covolumes as exponentials of the negatives of their degrees; hence the covolumes agree. Their slopes then agree because their degrees and ranks agree.

For the number-field application, let \(K\) be a number field with a star-ring structure, let \(\mathcal O_K\) be its ring of integers, let \(n_\infty(K)\) be the number of infinite places, and let \(d_K\) be the discriminant. Let \(V\) be a \(K\)-vector space with a finite basis \(b=(b_i)_{i\in\iota}\), equipped with a compatible \(\mathcal O_K\)-module structure, and let \(V'\) be another such space with finite basis \(b'=(b'_j)_{j\in\kappa}\). For each infinite place \(v\), let \(\Theta(v)\) and \(\Theta'(v)\) be invertible complex matrices of the appropriate sizes.

For \(x=\sum_i c_i b_i\), let \(\iota_v:K\to\mathbb C\) be the chosen complex embedding of \(v\), and put
\[
\xi_v(x)=(\iota_v(c_i))_{i\in\iota},
\qquad
u_v(x)=\Theta(v)^{-1}\xi_v(x).
\]
Define the placewise norm
\[
\operatorname{normAt}_{b,\Theta}(v,x)
=
\left(\sum_{i\in\iota}|u_{v,i}(x)|^2\right)^{1/2}.
\]
The realization \(\rho_{b,\Theta}(x)\) is the real vector whose coordinates are the real and imaginary parts of the numbers \(u_{v,i}(x)\), as \(v\) ranges over the infinite places and \(i\in\iota\). Its squared norm is
\[
\lVert \rho_{b,\Theta}(x)\rVert^2
=
\sum_v \operatorname{normAt}_{b,\Theta}(v,x)^2.
\]
For an \(\mathcal O_K\)-submodule \(P\subseteq V\), define
\[
\operatorname{rk}_K(P)=\dim_K \operatorname{span}_K(P),
\]
and set
\[
\operatorname{ht}_{b,\Theta}(P)
=
2^{n_\infty(K)\operatorname{rk}_K(P)}
|d_K|^{-\operatorname{rk}_K(P)/2}
\operatorname{covol}\bigl(\operatorname{zl}_{\rho_{b,\Theta}}(P)\bigr),
\]
\[
\operatorname{size}_{b,\Theta}(P)
=
\operatorname{ht}_{b,\Theta}(P)^{1/(2n_\infty(K)\operatorname{rk}_K(P))}.
\]
For a saturated inclusion \(Q\subseteq P\), define
\[
\operatorname{htQ}_{b,\Theta}(P,Q)
=
2^{n_\infty(K)(\operatorname{rk}_K(P)-\operatorname{rk}_K(Q))}
|d_K|^{-(\operatorname{rk}_K(P)-\operatorname{rk}_K(Q))/2}
\operatorname{covol}\bigl(\operatorname{quot}(\operatorname{zl}_{\rho_{b,\Theta}}(P),\operatorname{zl}_{\rho_{b,\Theta}}(Q))\bigr),
\]
\[
\operatorname{sizeQ}_{b,\Theta}(P,Q)
=
\operatorname{htQ}_{b,\Theta}(P,Q)^{1/(2n_\infty(K)(\operatorname{rk}_K(P)-\operatorname{rk}_K(Q)))}.
\]
Finally,
\[
\operatorname{leastSize}_{b,\Theta}(P)
=
\inf\{\operatorname{size}_{b,\Theta}(Q): Q\subseteq P,\ Q\neq 0\},
\]
and
\[
\operatorname{largestSize}_{b,\Theta}(P)
=
\sup\{\operatorname{sizeQ}_{b,\Theta}(P,Q):
Q\subseteq P \text{ saturated with respect to }\rho_{b,\Theta},\ Q\neq P\}.
\]

<!-- lean: Formalism.HN.lattice_rerealization -->
**Theorem 5 (Realization transfer for number-field lattices).** Let \(K\) be a number field with a star-ring structure, and let \(V,V'\) be \(K\)-vector spaces with finite bases \(b=(b_i)_{i\in\iota}\) and \(b'=(b'_j)_{j\in\kappa}\), equipped with compatible \(\mathcal O_K\)-module structures. Let \(\Theta(v)\) and \(\Theta'(v)\) be invertible complex matrices for every infinite place \(v\). Let \(\psi:V\to V'\) be an injective \(K\)-linear map. Suppose that for every infinite place \(v\) and every \(x\in V\),
\[
\operatorname{normAt}_{b',\Theta'}(v,\psi(x))
=
\operatorname{normAt}_{b,\Theta}(v,x).
\]
Then for every finitely generated \(\mathcal O_K\)-submodule \(A\subseteq V\), writing \(A'=\psi(A)\) for its image under \(\psi\) (regarded as an \(\mathcal O_K\)-submodule using the scalar tower), one has
\[
\operatorname{ht}_{b',\Theta'}(A')=\operatorname{ht}_{b,\Theta}(A),
\]
\[
\operatorname{size}_{b',\Theta'}(A')=\operatorname{size}_{b,\Theta}(A),
\]
\[
\operatorname{slope}_{\rho_{b',\Theta'}}(A')=\operatorname{slope}_{\rho_{b,\Theta}}(A),
\]
\[
\mu_{\max}(\rho_{b',\Theta'},A')=\mu_{\max}(\rho_{b,\Theta},A),
\]
\[
\mu_{\min}(\rho_{b',\Theta'},A')=\mu_{\min}(\rho_{b,\Theta},A),
\]
\[
\operatorname{leastSize}_{b',\Theta'}(A')=\operatorname{leastSize}_{b,\Theta}(A),
\]
\[
\operatorname{largestSize}_{b',\Theta'}(A')=\operatorname{largestSize}_{b,\Theta}(A).
\]

Proof. Set \(\rho=\rho_{b,\Theta}\) and \(\sigma(x)=\rho_{b',\Theta'}(\psi(x))\) for \(x\in V\); thus \(\sigma\) applies \(\psi\) first and then the realization \(\rho_{b',\Theta'}\). The placewise norm equality and the \(L^2\) description of the realizations give
\[
\lVert \sigma(x)\rVert=\lVert \rho(x)\rVert
\]
for every \(x\in V\), since both squared norms are sums over infinite places of the squares of the displayed placewise norms, and the sums agree termwise by hypothesis.

Let \(A\subseteq V\) be finitely generated over \(\mathcal O_K\), and put \(A'=\psi(A)\). The standard place-lattice structure theorem used here states: if the matrices at every infinite place are invertible and \(P\) is a finitely generated \(\mathcal O_K\)-submodule, then the realization is injective on \(P\) and its image is discrete. Applying this to \(A\) with \(b,\Theta\), and to \(A'\) with \(b',\Theta'\), shows that \(\rho\) is a lattice map on \(A\) and \(\rho_{b',\Theta'}\) is a lattice map on \(A'\). Since \(\psi\) is injective, \(\sigma\) is injective on \(A\), and its image is exactly \(\rho_{b',\Theta'}(A')\). Hence \(\sigma\) is a lattice map on \(A\) as well. The hypotheses that \(A\) is finitely generated and that \(\psi\) is injective are used here; the scalar tower is used to regard \(\psi(A)\) as an \(\mathcal O_K\)-submodule.

Now apply Theorem 4 to \(\rho\) and \(\sigma\) on \(A\). It gives, for every \(N\subseteq A\), equality of covolumes, ranks, degrees, and slopes of the images, equivalence of saturation, and equality of quotient covolumes and slopes for saturated \(N\).

The map \(N\mapsto\psi(N)\) is a bijection between submodules \(N\subseteq A\) and submodules \(N'\subseteq A'\). Injectivity of \(\psi\) makes it injective, and its inverse is the preimage under \(\psi\). It preserves the zero submodule and equality with the ambient module. Also,
\[
\operatorname{rk}_K(\psi(N))=\operatorname{rk}_K(N),
\]
because \(\psi\) restricts to a \(K\)-linear isomorphism between the \(K\)-spans; injectivity of \(\psi\) is used here.

For \(N=A\), the equality of covolumes from Theorem 4 and the equality of \(K\)-ranks give
\[
\operatorname{ht}_{b',\Theta'}(A')=\operatorname{ht}_{b,\Theta}(A).
\]
The size equality follows from the height formula and the same \(K\)-rank equality. The slope equality is exactly the slope equality from Theorem 4 applied to \(N=A\).

For \(\mu_{\max}\), the bijection \(N\mapsto\psi(N)\) matches the nonzero submodules of \(A\) with the nonzero submodules of \(A'\). For each such pair, the slopes agree by Theorem 4. Hence the suprema defining \(\mu_{\max}\) are equal.

For \(\mu_{\min}\), the saturation equivalence matches saturated submodules of \(A\) with saturated submodules of \(A'\), and it matches \(A\) with \(A'\). For each saturated \(N\), the quotient slope equality from Theorem 4 gives equality of the quotient slopes. Hence the infima defining \(\mu_{\min}\) are equal.

For \(\operatorname{leastSize}\), the same bijection of nonzero submodules and the size equality for every \(N\subseteq A\), obtained from height equality and \(K\)-rank equality, show that the two defining sets of sizes are equal. Therefore their infima agree.

For \(\operatorname{largestSize}\), let \(N\subseteq A\) be saturated. The \(K\)-ranks of \(A,N,\psi(A),\psi(N)\) agree pairwise, and Theorem 4 gives equality of the covolumes of the quotient lattices. Therefore the numbers \(\operatorname{htQ}\) for \((A,N)\) and \((A',\psi(N))\) agree, and the exponents in the definition of \(\operatorname{sizeQ}\) also agree. Thus
\[
\operatorname{sizeQ}_{b',\Theta'}(A',\psi(N))
=
\operatorname{sizeQ}_{b,\Theta}(A,N).
\]
The saturation equivalence and the correspondence \(A\leftrightarrow A'\) match the index sets, so the suprema defining \(\operatorname{largestSize}\) agree.
