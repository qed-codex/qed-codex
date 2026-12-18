---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/IsAutFunDef.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a global datum with CM host field \(E\), maximal real subfield \(F\), CM endomorphism \(\sigma\), adele ring \(A_F\), infinite adele ring \(A_{F,\infty}\), and finite adele ring \(A_{F,f}\). For each space \(V\) in the datum, let \(n_V\) be its rank, let \(J_V\) be its Gram matrix, and let \(W_V\) be its underlying \(E\)-vector space. The central object is the adelic unitary group
\[
G_V = \mathrm{HA}(A_F,\sigma,J_V),
\]
defined as the subgroup of \(GL_{n_V}(A_F\otimes_F E)\) consisting of matrices preserving the Hermitian form \(J_V\) (base-changed via \(x \mapsto 1\otimes x\)) with respect to \(\mathrm{id}_{A_F}\otimes\sigma\), equipped with its imported adelic topology.

The module defines the basic adelic maps, the automorphic-function predicates, and several auxiliary subgroups and relations. Its main structural results say that a function satisfying the extended automorphic definition is automorphic, that its right translates by the infinite-adelic kernel span a finite-dimensional complex vector space, and that the basic automorphic predicate implies left invariance, a level condition, and continuity.

For a space \(V\), let \(\iota_E:E\to A_F\otimes_F E\) be the right inclusion \(x\mapsto 1\otimes x\); this is the map `incA`, obtained from the imported right inclusion `inclR`. The matrix realization
\[
M_V:G_V\longrightarrow GL_{n_V}(A_F\otimes_F E)
\]
is the monoid homomorphism given by the subgroup inclusion of the defining group `HA`; it sends \(g\) to its underlying matrix \(M_V(g)\).

The infinite and finite adelic projections are obtained by base change of this matrix realization. Let \(\pi_V^{\infty}:G_V\to GL_{n_V}(A_{F,\infty}\otimes_F E)\) be the map that first applies \(M_V\) and then base-changes along the first projection `fstA` from \(A_F\) to \(A_{F,\infty}\), tensored with the identity on \(E\). Let \(\pi_V^{\mathrm{fin}}:G_V\to GL_{n_V}(A_{F,f}\otimes_F E)\) be the analogous map that first applies \(M_V\) and then base-changes along the second projection `sndA` from \(A_F\) to \(A_{F,f}\), again tensored with the identity on \(E\). Both are monoid homomorphisms. Their kernels are the subgroups
\[
K_V^{\mathrm{fin}}=\ker \pi_V^{\infty},\qquad K_V^{\mathrm{inf}}=\ker \pi_V^{\mathrm{fin}}.
\]
Thus \(K_V^{\mathrm{fin}}\) is the finite-adelic kernel `GfC V`, while \(K_V^{\mathrm{inf}}\) is the infinite-adelic kernel `GinfC V`. The subgroup \(G_Q(V)\) is the subgroup `HFinIn` of \(G_V\) consisting of rational points, i.e., elements of \(G_V\) lying in the image of the unitary group \(U(J_V)(F) \le GL_{n_V}(E)\) under entrywise base change along \(\iota_E\).

An infinite family is a family \(\Theta=(\theta_\rho)_{\rho\in\mathcal T}\) of ring homomorphisms
\[
\theta_\rho:A_{F,\infty}\otimes_F E\longrightarrow \mathbb C,
\]
indexed by the Tau-set \(\mathcal T\) of the datum, such that for every \(\rho\) the map \(\theta_\rho\) is an infinite embedding in the sense of `IsInfEmb` relative to the embedding \(\tau_E(\rho):E\to\mathbb C\). Concretely, this means that for every \(x\in E\),
\[
\theta_\rho(1\otimes x)=\tau_E(\rho)(x),
\]
and that the map \(a\mapsto \theta_\rho(a\otimes 1)\) from \(A_{F,\infty}\) to \(\mathbb C\) is continuous.

For such a family \(\Theta\), a space \(V\), an index \(\tau\), a complex matrix \(X\) of size \(n_V\times n_V\), and an element \(h\in G_V\), the relation “\(h\) is concentrated at \(\tau\) with matrix \(X\)” means the following. First, \(h\in K_V^{\mathrm{inf}}\). Second, the complex matrix `infMat` obtained by applying \(\Theta(\tau)\) entrywise to \(\pi_V^\infty(h)\) equals \(X\). Third, for every \(\tau'\neq\tau\), the same matrix evaluated at \(\Theta(\tau')\) is the identity matrix.

A complex-valued function \(\varphi:G_V\to\mathbb C\) is called automorphic if it satisfies three conditions. First, it is left-invariant under \(G_Q(V)\): for every \(\gamma\in G_Q(V)\) and every \(g\in G_V\),
\[
\varphi(\gamma g)=\varphi(g).
\]
Second, it has a level condition: there exists an open subgroup \(U\le G_V\) such that for every \(k\in U\cap K_V^{\mathrm{fin}}\) and every \(g\in G_V\),
\[
\varphi(gk)=\varphi(g).
\]
Third, \(\varphi\) is continuous.

The right translation of \(\varphi\) by \(k\in G_V\) is the function \(\rho_k\varphi\) defined by
\[
(\rho_k\varphi)(g)=\varphi(gk).
\]
The extended automorphic predicate requires, in addition to the three conditions above, that the complex span of the set
\[
\{\rho_k\varphi : k\in K_V^{\mathrm{inf}}\}
\]
be finite-dimensional over \(\mathbb C\).

The basic consequences are as follows. If \(\varphi\) is automorphic, then it is left-invariant under \(G_Q(V)\): for all \(\gamma\in G_Q(V)\) and \(g\in G_V\), \(\varphi(\gamma g)=\varphi(g)\). If \(\varphi\) is automorphic, then there exists an open subgroup \(U\le G_V\) such that for all \(k\in U\cap K_V^{\mathrm{fin}}\) and all \(g\in G_V\), \(\varphi(gk)=\varphi(g)\). If \(\varphi\) is automorphic, then \(\varphi\) is continuous. These three statements are exactly the corresponding fields of the automorphic predicate. If \(\varphi\) is extended automorphic, then the span of the right translates \(\rho_k\varphi\) with \(k\in K_V^{\mathrm{inf}}\) is finite-dimensional over \(\mathbb C\); this is the additional finite-dimensionality field. Consequently, every extended automorphic function is automorphic, by forgetting the extra finite-dimensionality condition.

The module also defines isotropic frames and their unipotent subgroups \(N_I(V,C)\) and \(N_{I,Q}(V,C)\). Let \(C\) be an \(n_V\times r\) matrix over \(E\). It is an isotropic frame if \(r>0\), the \(r\) columns of \(C\) are linearly independent over \(E\), and
\[
(\sigma(C))^T J_V C=0,
\]
where \(\sigma(C)\) is obtained by applying \(\sigma\) entrywise and \((\sigma(C))^T\) is its transpose.

Given such a matrix \(C\), let \(N_I(V,C)\) be the subgroup of \(G_V\) generated by all \(g\in G_V\) for which the matrix
\[
m=M_V(g)-1
\]
over \(A_F\otimes_F E\) satisfies the following three conditions. First,
\[
m\,\iota_E(C)=0,
\]
where \(\iota_E(C)\) is obtained by applying \(\iota_E\) entrywise. Second,
\[
\iota_E((\sigma(C))^T J_V)\,m=0.
\]
Third, for every vector \(x\in E^{n_V}\) satisfying
\[
((\sigma(C))^T J_V)x=0,
\]
there exists a vector \(a\in(A_F\otimes_F E)^r\) such that
\[
m\,\iota_E(x)=\iota_E(C)\,a.
\]
The subgroup \(N_{I,Q}(V,C)\) is the intersection \(N_I(V,C)\cap G_Q(V)\), viewed as a subgroup of \(N_I(V,C)\).

A complex-valued function \(\varphi:G_V\to\mathbb C\) is cuspidal if, for every \(r\), every isotropic frame \(C\) of size \(n_V\times r\), every Haar measure \(\mu\) on \(N_I(V,C)\), every fundamental domain \(\mathcal F\) for \(N_{I,Q}(V,C)\) in \(N_I(V,C)\), and every \(g\in G_V\), one has
\[
\int_{\mathcal F}\varphi(n g)\,d\mu(n)=0,
\]
where \(n\) denotes the image of an element of \(N_I(V,C)\) in \(G_V\).

For a finite set \(S\) of height-one primes of the ring of integers of \(F\), the set \(\mathrm{KsphC}(V,S)\) consists of all \(h\in K_V^{\mathrm{fin}}\) satisfying two additional conditions. First, for every vector \(y\in (A_{F,f}\otimes_F E)^{n_V}\),
\[
y\in \mathrm{latHat}_{F,E}(\mathrm{L0c}(V))
\]
if and only if
\[
\mathrm{finMat}(\sigma,J_V,h)y\in \mathrm{latHat}_{F,E}(\mathrm{L0c}(V)),
\]
where `finMat` is the finite-adelic matrix of \(h\) over \(A_{F,f}\otimes_F E\) and \(\mathrm{latHat}_{F,E}(\mathrm{L0c}(V))\) is the finite-adelic completion of the standard lattice \(\mathrm{L0c}(V)\). Second, for every \(v\in S\), the reduction of that finite-adelic matrix under `evalV` (the \(v\)-adic evaluation map on \(A_{F,f}\)) tensored with the identity on \(E\) is the identity matrix.

Finally, for two spaces \(V\) and \(W\) and an \(E\)-linear map \(\ell:W_W\to W_V\), the frame matrix \(\mathrm{Fr}_\ell\) is the \(n_V\times n_W\) matrix of \(\ell\) relative to the chosen frames of \(W\) and \(V\): its entries are the coefficients of the images of the \(W\)-frame vectors in the \(V\)-frame. The relation \(\mathrm{EmbRel}(V,W,\ell,g,g')\) between \(g\in G_V\) and \(g'\in G_W\) says first that
\[
M_V(g)\,\iota_E(\mathrm{Fr}_\ell)=\iota_E(\mathrm{Fr}_\ell)\,M_W(g'),
\]
and second that for every \(x\in E^{n_V}\) satisfying
\[
((\sigma(\mathrm{Fr}_\ell))^T J_V)x=0,
\]
one has
\[
M_V(g)\,\iota_E(x)=\iota_E(x).
\]
This relation records the compatibility between the action on \(V\) and the action on \(W\) across the linear map \(\ell\).
