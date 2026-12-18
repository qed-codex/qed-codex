---
module: "src/Formalism/SatakeDualWeyl/StatementF.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the valuation-theoretic and group-theoretic objects used to state a Satake-type theory for an unramified quadratic unitary group. The main statements are five propositions: existence and uniqueness up to scalar of a normalized spherical function, commutativity of convolution on the integral Hecke space, the eigenvalue property of the Satake transform on spherical functions, its invariance under the Weyl symmetries given by permutations and coordinate inversions, and its multiplicativity. The module defines these five propositions and does not prove them.

Throughout, let \(L\) be a field equipped with a valuation \(v:L\to M_0\), where \(M=\operatorname{Multiplicative}(\mathbb Z)\) and \(M_0=\operatorname{WithZero}(M)\). Write \(\operatorname{ofAdd}:\mathbb Z\to M\) for the canonical identification, and for nonzero \(z\in M_0\) write \(\operatorname{toAdd}(z)\in\mathbb Z\) for the inverse of \(\operatorname{ofAdd}\) on the nonzero part. The identity of \(M\) inside \(M_0\) is denoted \(1\). For a natural number \(r\), let \([r]\) denote the finite set \(\operatorname{Fin} r=\{0,\dots,r-1\}\).

<!-- lean: Formalism.UG.ordL -->
**Definition 1 (Discrete order).** For \(x\in L\), the discrete order is
\[
\operatorname{ord}(x)=
\begin{cases}
0, & v(x)=0,\\
-\operatorname{toAdd}(v(x)), & v(x)\neq 0.
\end{cases}
\]

<!-- lean: Formalism.UG.intL -->
**Definition 2 (Integer ring).** The integer ring is the valuation ring
\[
\mathcal O=\{x\in L : v(x)\le 1\},
\]
where the inequality is taken in the value monoid with zero \(M_0\).

<!-- lean: Formalism.UG.IsUnramInv -->
**Definition 3 (Unramified involution).** Let \(\varpi\in L\), let \(\sigma:L\to L\) be a ring endomorphism, and let \(q\) be a natural number. Let \(\mathfrak m\) be the maximal ideal of the valuation ring \(\mathcal O\). The predicate \(\operatorname{IsUnramInv}(\varpi,\sigma,q)\) holds if:
1. \(\sigma(\sigma(x))=x\) for all \(x\in L\);
2. \(v(\sigma(x))=v(x)\) for all \(x\in L\);
3. \(\sigma(\varpi)=\varpi\);
4. \(v(\varpi)=\operatorname{ofAdd}(-1)\);
5. there exists \(y\in\mathcal O\) with \(v(\sigma(y)-y)=1\);
6. \(2\le q\);
7. \(\lvert \mathcal O/\mathfrak m\rvert=q^2\).

<!-- lean: Formalism.UG.antiJ -->
**Definition 4 (Anti-diagonal matrix).** For \(n\ge 0\), let \(J_n\) be the \(n\times n\) matrix over \(L\) with entries
\[
(J_n)_{ij}=
\begin{cases}
1, & i+j+1=n,\\
0, & \text{otherwise},
\end{cases}
\]
where \(i,j\in[n]\).

<!-- lean: Formalism.UG.GU -->
**Definition 5 (Unitary group).** For a commutative ring \(R\), let \(GL_n(R)\) be the group of invertible \(n\times n\) matrices over \(R\). For \(g\in GL_n(L)\), let \(\operatorname{Mat}(g)\) be its underlying matrix, and let \(\sigma(g)^{\mathsf T}\) be the matrix whose \((i,j)\)-entry is \(\sigma(\operatorname{Mat}(g)_{ji})\). The unitary group is
\[
G_U(\sigma,n)=\{g\in GL_n(L): \sigma(g)^{\mathsf T}J_n\operatorname{Mat}(g)=J_n\},
\]
where the matrix product is taken in the order \(\sigma(g)^{\mathsf T}\), then \(J_n\), then \(\operatorname{Mat}(g)\).

<!-- lean: Formalism.UG.KU -->
**Definition 6 (Integral unitary subgroup).** For a commutative ring \(A\), a commutative ring \(R\), a ring homomorphism \(\phi:R\to A\), and a subgroup \(H\le GL_n(A)\), let \(\operatorname{bc}_\phi:GL_n(R)\to GL_n(A)\) be the group homomorphism sending a matrix \((a_{ij})\) to \((\phi(a_{ij}))\), and set
\[
\operatorname{intPts}_\phi(H)=H\cap \operatorname{im}(\operatorname{bc}_\phi).
\]
Let \(\iota:\mathcal O\hookrightarrow L\) be the inclusion. The integral unitary subgroup is
\[
K_U(\sigma,n)=\{g\in G_U(\sigma,n): g\in \operatorname{intPts}_\iota(G_U(\sigma,n))\}.
\]
Equivalently, \(K_U(\sigma,n)\) is the subgroup of \(G_U(\sigma,n)\) whose underlying matrices lie in the image of \(GL_n(\mathcal O)\) under the entrywise extension along \(\iota:\mathcal O\hookrightarrow L\).

<!-- lean: Formalism.UG.IsBorelU -->
**Definition 7 (Upper triangular elements).** An element \(b\in G_U(\sigma,n)\) is upper triangular if its matrix \((b_{ij})\) satisfies \(b_{ij}=0\) whenever \(j<i\).

<!-- lean: Formalism.UG.IsUnipU -->
**Definition 8 (Unipotent upper triangular elements).** An element \(u\in G_U(\sigma,n)\) is unipotent upper triangular if it is upper triangular and every diagonal entry satisfies \(u_{ii}=1\).

<!-- lean: Formalism.UG.tMat -->
**Definition 9 (Torus matrix).** For \(\varpi\in L\), natural numbers \(n,m\), and a function \(a:[m]\to\mathbb Z\), let \(T_{\varpi,n,m}(a)\) be the diagonal \(n\times n\) matrix whose \(i\)-th diagonal entry, for \(i\in[n]\), is
\[
\begin{cases}
\varpi^{a(i)}, & i<m,\\
\varpi^{-a(n-1-i)}, & n-m\le i \text{ and } n-1-i<m,\\
1, & \text{otherwise}.
\end{cases}
\]
Here the first condition \(i<m\) uses the natural value of \(i\), and in the second condition \(a(n-1-i)\) is the entry of \(a\) at the index \(n-1-i\in[m]\).

<!-- lean: Formalism.UG.chiDeltaU -->
**Definition 10 (Borel character).** For a natural number \(q\), a function \(\alpha:[m]\to\mathbb C\), and \(w\in G_U(\sigma,n)\), define
\[
\chi_{\alpha,q}(w)=
\prod_{i\in[m]}
\begin{cases}
\alpha_i^{\operatorname{ord}(w_{ii})}q^{-\operatorname{ord}(w_{ii})((n-1)-2i)}, & i<n,\\
1, & i\ge n,
\end{cases}
\]
where \(w_{ii}\) is the \(i\)-th diagonal entry of \(\operatorname{Mat}(w)\), and \(q\) is viewed as a complex number. The condition \(i<n\) uses the natural value of \(i\in[m]\).

<!-- lean: Formalism.UG.SatU -->
**Definition 11 (Satake transform value).** For \(\varpi\in L\), a natural number \(q\), a function \(h:G_U(\sigma,n)\to\mathbb C\), and a function \(\alpha:[m]\to\mathbb C\), define
\[
\mathcal S_{\varpi,q}(h,\alpha)=
\sum_{a:[m]\to\mathbb Z}
\left(\prod_{i\in[m]}\alpha_i^{a(i)}q^{-a(i)((n-1)-2i)}\right)
\left(
\sum_{\xi\in G_U(\sigma,n)/K_U(\sigma,n)}
\begin{cases}
h(\dot\xi), & \begin{array}{l}\text{if there exist }u\in G_U(\sigma,n)\text{ with }\operatorname{IsUnipU}(u)\\
\text{and }\kappa\in K_U(\sigma,n)\text{ such that}\\
\operatorname{Mat}(\dot\xi)=T_{\varpi,n,m}(a)\operatorname{Mat}(u)\operatorname{Mat}(\kappa),\end{array}\\
0, & \text{otherwise},
\end{cases}
\right)
\]
where \(\dot\xi\) denotes the chosen representative of the left coset \(\xi\), the matrix product is taken in the order \(T_{\varpi,n,m}(a)\), then \(\operatorname{Mat}(u)\), then \(\operatorname{Mat}(\kappa)\), and the displayed sums are finitely supported sums. In the product, \(q\) is viewed as a complex number.

<!-- lean: Formalism.UG.IsSphericalU -->
**Definition 12 (Spherical function).** A function \(\varphi:G_U(\sigma,n)\to\mathbb C\) is spherical for \((q,\alpha)\) if for all \(b,g,\kappa\in G_U(\sigma,n)\) with \(b\) upper triangular and \(\kappa\in K_U(\sigma,n)\),
\[
\varphi(bg\kappa)=\chi_{\alpha,q}(b)\varphi(g),
\]
where the product \(bg\kappa\) is taken in the order \(b\), then \(g\), then \(\kappa\).

<!-- lean: Formalism.UG.SphericalExistsU -->
**Definition 13 (Spherical-existence proposition).** The proposition \(\mathrm{SphericalExistsU}\) asserts: for every type \(L\) with a field structure, a valuation \(v:L\to M_0\), and completeness with respect to that valuation, for every \(\varpi\in L\), every ring endomorphism \(\sigma:L\to L\), and all natural numbers \(q,n,m\), if \(\operatorname{IsUnramInv}(\varpi,\sigma,q)\) holds, \(2m\le n\), \(n\le 2m+1\), and \(\alpha:[m]\to\mathbb C\) satisfies \(\alpha_i\neq 0\) for all \(i\in[m]\), then there exists a function \(\varphi:G_U(\sigma,n)\to\mathbb C\) such that:
1. \(\varphi\) is spherical for \((q,\alpha)\);
2. \(\varphi(1)=1\);
3. for every function \(\psi:G_U(\sigma,n)\to\mathbb C\), if \(\psi\) is spherical for \((q,\alpha)\), then \(\psi(g)=\psi(1)\varphi(g)\) for all \(g\in G_U(\sigma,n)\).

The module defines this proposition; it does not prove it.

<!-- lean: Formalism.UG.HeckeCommU -->
**Definition 14 (Commutativity of convolution on the integral Hecke space).** Let \(G\) be a group, let \(K\le G\) be a subgroup, and let \(\Lambda\) be a commutative ring. A function \(f:G\to\Lambda\) is bi-invariant under \(K\) if \(f(\beta g\gamma)=f(g)\) for all \(\beta,\gamma\in K\) and \(g\in G\). It has finite double-coset support if there is a finite set \(S\subset G\) such that \(f(g)\neq 0\) implies \(g=\beta s\gamma\) for some \(s\in S\) and \(\beta,\gamma\in K\). The Hecke module \(\mathcal H_\Lambda(K)\) is the \(\Lambda\)-submodule of all such functions \(f:G\to\Lambda\). For \(f_1,f_2\in\mathcal H_\Lambda(K)\), their convolution is
\[
(f_1*f_2)(g)=\sum_{\xi\in G/K} f_1(\dot\xi)f_2(\dot\xi^{-1}g),
\]
where \(\dot\xi\) is the chosen representative of the left coset \(\xi\). The proposition \(\mathrm{HeckeCommU}\) asserts: for every complete valued field \(L\) with valuation \(v:L\to M_0\), every \(\varpi\in L\), every ring endomorphism \(\sigma:L\to L\), all natural numbers \(q,n\), and every commutative ring \(\Lambda\), if \(\operatorname{IsUnramInv}(\varpi,\sigma,q)\) holds, then for all \(f_1,f_2\in\mathcal H_\Lambda(K_U(\sigma,n))\),
\[
f_1*f_2=f_2*f_1.
\]
The module defines this proposition; it does not prove it.

<!-- lean: Formalism.UG.SatakeInert -->
**Definition 15 (Eigenvalue property of the Satake transform).** For a subgroup \(K\le G\), a function \(f:G\to\mathbb C\), and a function \(\varphi:G\to\mathbb C\), define the Hecke action
\[
(f\cdot\varphi)(g)=\sum_{\xi\in G/K} f(\dot\xi)\varphi(g\dot\xi),
\]
where \(\dot\xi\) is the chosen representative of the left coset \(\xi\), and the sum is a finitely supported sum. The proposition \(\mathrm{SatakeInert}\) asserts: for every complete valued field \(L\) with valuation \(v:L\to M_0\), every \(\varpi\in L\), every ring endomorphism \(\sigma:L\to L\), and all natural numbers \(q,n,m\), if \(\operatorname{IsUnramInv}(\varpi,\sigma,q)\) holds, \(2m\le n\), \(n\le 2m+1\), and \(\alpha:[m]\to\mathbb C\) satisfies \(\alpha_i\neq 0\) for all \(i\in[m]\), then for every \(h\in\mathcal H_\mathbb C(K_U(\sigma,n))\) and every spherical function \(\varphi:G_U(\sigma,n)\to\mathbb C\) for \((q,\alpha)\),
\[
h\cdot\varphi=\mathcal S_{\varpi,q}(h,\alpha)\varphi
\]
as functions, where the right-hand side is pointwise scalar multiplication. The module defines this proposition; it does not prove it.

<!-- lean: Formalism.UG.SatWeyl -->
**Definition 16 (Weyl invariance of the Satake transform).** The proposition \(\mathrm{SatWeyl}\) asserts: for every complete valued field \(L\) with valuation \(v:L\to M_0\), every \(\varpi\in L\), every ring endomorphism \(\sigma:L\to L\), and all natural numbers \(q,n,m\), if \(\operatorname{IsUnramInv}(\varpi,\sigma,q)\) holds, \(2m\le n\), \(n\le 2m+1\), and \(\alpha:[m]\to\mathbb C\) satisfies \(\alpha_i\neq 0\) for all \(i\in[m]\), then for every \(h\in\mathcal H_\mathbb C(K_U(\sigma,n))\) the following two statements hold:
1. For every permutation \(\pi\) of \([m]\), if \(\alpha\circ\pi\) denotes the function \(i\mapsto\alpha_{\pi(i)}\), then
\[
\mathcal S_{\varpi,q}(h,\alpha\circ\pi)=\mathcal S_{\varpi,q}(h,\alpha).
\]
2. For every \(i\in[m]\), let \(\alpha^{(i)}\) be the function obtained from \(\alpha\) by replacing the \(i\)-th entry with \(\alpha_i^{-1}\) and leaving all other entries unchanged. Then
\[
\mathcal S_{\varpi,q}(h,\alpha^{(i)})=\mathcal S_{\varpi,q}(h,\alpha).
\]
The module defines this proposition; it does not prove it.

<!-- lean: Formalism.UG.SatMul -->
**Definition 17 (Multiplicativity of the Satake transform).** The proposition \(\mathrm{SatMul}\) asserts: for every complete valued field \(L\) with valuation \(v:L\to M_0\), every \(\varpi\in L\), every ring endomorphism \(\sigma:L\to L\), and all natural numbers \(q,n,m\), if \(\operatorname{IsUnramInv}(\varpi,\sigma,q)\) holds, \(2m\le n\), \(n\le 2m+1\), and \(\alpha:[m]\to\mathbb C\) satisfies \(\alpha_i\neq 0\) for all \(i\in[m]\), then for all \(h_1,h_2\in\mathcal H_\mathbb C(K_U(\sigma,n))\),
\[
\mathcal S_{\varpi,q}(h_1*h_2,\alpha)=
\mathcal S_{\varpi,q}(h_1,\alpha)\mathcal S_{\varpi,q}(h_2,\alpha),
\]
where \(h_1*h_2\) is the convolution in the Hecke space. The module defines this proposition; it does not prove it.
