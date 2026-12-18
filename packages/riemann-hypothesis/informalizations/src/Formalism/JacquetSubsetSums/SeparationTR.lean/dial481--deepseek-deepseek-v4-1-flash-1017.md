---
module: "src/Formalism/JacquetSubsetSums/SeparationTR.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The module states four proposition schemas: a separation criterion for packet sums, a lattice-cutting statement, a rank-export principle for direct-sum decompositions under invertible changes of coordinates, and a spectral determinant multiplicativity formula. The central ideas are, respectively, that independent character data together with nonvanishing Fourier coefficients separate coefficient matrices; that intersecting a lattice with a subspace produces a lattice of the expected rank; that invertible coordinate changes preserve direct-sum rank decompositions; and that compatible Hermitian form relations on direct summands multiply into a global determinant ratio. The module contains only statements of propositions and no proofs. No external mathematical source is named in the module.

## Separation of packet sums

<!-- lean: Formalism.PacketSums.SeparationTR -->
**Proposition 1 (Separation of packet sums).** Let \(H\) be a type, let \(r\in\mathbb N\), and let \(\mathcal S\) and \(\mathcal P\) be finite sets. For each \(\sigma\in\mathcal S\), let \(\psi_\sigma:H\to\mathbb C\), and assume the family \((\psi_\sigma)_{\sigma\in\mathcal S}\) is linearly independent over \(\mathbb C\). For each \(\pi\in\mathcal P\), let \(\mathcal F_\pi\) be a finitely supported complex-valued function on the multiplicative characters of the additive group \(\mathbb Z^r\), that is, on monoid homomorphisms \((\mathbb Z^r,+)\to(\mathbb C^\times,\cdot)\). Assume the family \((\mathcal F_\pi)_{\pi\in\mathcal P}\) is linearly independent over \(\mathbb C\).

Let \(c:\mathbb Z^r\to\mathbb C\) and \(t_\pi:\mathbb Z^r\to\mathbb C\) for \(\pi\in\mathcal P\). Assume that \(c(a)\neq 0\) for every strictly decreasing \(r\)-tuple \(a\in\mathbb Z^r\). Assume also that for every \(\pi\in\mathcal P\) and every strictly decreasing \(a\in\mathbb Z^r\),
\[
t_\pi(a)
=
c(a)\sum_{\rho}\mathcal F_\pi(\rho)\,\rho(a),
\]
where the sum is over the finite support of \(\mathcal F_\pi\), and \(\rho(a)\) denotes the character \(\rho\) evaluated at \(a\) (with the additive group identified multiplicatively).

Let \(M,M':\mathcal S\times\mathcal P\to\mathbb N\). If for every \(h\in H\) and every strictly decreasing \(a\in\mathbb Z^r\),
\[
\sum_{\sigma\in\mathcal S}\sum_{\pi\in\mathcal P} M_{\sigma\pi}\,\psi_\sigma(h)\,t_\pi(a)
=
\sum_{\sigma\in\mathcal S}\sum_{\pi\in\mathcal P} M'_{\sigma\pi}\,\psi_\sigma(h)\,t_\pi(a),
\]
then \(M=M'\) as functions on \(\mathcal S\times\mathcal P\).

## Cutting a lattice by a subspace

<!-- lean: Formalism.PacketSums.LatticeCut -->
**Proposition 2 (Cutting a lattice by a subspace).** Let \(F\) be a number field with ring of integers \(\mathcal O_F\). Let \(V\) be a finite-dimensional \(F\)-vector space which is also an \(\mathcal O_F\)-module, compatibly with the \(F\)-action in the sense that the scalar actions satisfy the usual tower compatibility. Let \(L\subseteq V\) be an \(\mathcal O_F\)-lattice in \(V\), meaning a finitely generated \(\mathcal O_F\)-submodule of \(V\) whose \(F\)-linear span is all of \(V\). Then for every \(F\)-linear subspace \(A\subseteq V\), the following three assertions hold:

1. the intersection \(L\cap A\), where \(A\) is viewed as an \(\mathcal O_F\)-submodule by restricting scalars, is finitely generated as an \(\mathcal O_F\)-module;
2. the \(F\)-span of \(L\cap A\) is equal to \(A\);
3. the rank of \(L\cap A\) over \(\mathcal O_F\) equals the dimension of \(A\) over \(F\).

## Rank export across direct-sum decompositions

<!-- lean: Formalism.PacketSums.RankExport -->
**Proposition 3 (Exporting ranks across direct-sum decompositions).** Let \(\Bbbk\) be a field, let \(D_3\in\mathbb N\), let \(J_3\) be a type, let \(d_3:J_3\to\mathbb N\), and let \(I_3\) be a finite index set. For each \(p\in I_3\), let \(E_p\subseteq \Bbbk^{D_3}\) be a subspace; for each \(j\in J_3\) and \(p\in I_3\), let \(W_{j,p}\subseteq \Bbbk^{d_3(j)}\) be a subspace. A family of subspaces is called independent when each member meets the sum of all the others trivially. Assume that \((E_p)_{p\in I_3}\) is independent and spans \(\Bbbk^{D_3}\), and that for every \(j\in J_3\), the family \((W_{j,p})_{p\in I_3}\) is independent and spans \(\Bbbk^{d_3(j)}\).

Let \(m:I_3\to\mathbb N\), \(m':J_3\times I_3\to\mathbb N\), and \(n:I_3\to\mathbb N\). Assume
\[
\dim_{\Bbbk} E_p = m_p n_p,
\qquad
\dim_{\Bbbk} W_{j,p} = m'_{j,p} n_p,
\]
and assume that whenever \(n_p\neq 0\), one has \(m'_{j,p}=m_p\).

Let \(\gamma\) be a \(D_3\times D_3\) matrix over \(\Bbbk\) with nonzero determinant, and for each \(j\in J_3\), let \(\delta_j\) be a \(d_3(j)\times d_3(j)\) matrix over \(\Bbbk\) with nonzero determinant. For a subspace \(S\subseteq \Bbbk^{D_3}\), write \(\gamma^{-1}(S)\) for the inverse image of \(S\) under the linear map \(x\mapsto \gamma x\); similarly write \(\delta_j^{-1}(W_{j,p})\) for the inverse image under \(x\mapsto \delta_j x\).

Then the following assertions hold:

1. \(d_3(j)=D_3\) for every \(j\in J_3\);
2. \(D_3=\sum_{p\in I_3} m_p n_p\);
3. the family \((\gamma^{-1}(E_p))_{p\in I_3}\) is independent and spans \(\Bbbk^{D_3}\);
4. for every \(j\in J_3\), the family \((\delta_j^{-1}(W_{j,p}))_{p\in I_3}\) is independent and spans \(\Bbbk^{d_3(j)}\);
5. for every \(j\in J_3\) and \(p\in I_3\),
\[
\dim_{\Bbbk}\gamma^{-1}(E_p)
=
\dim_{\Bbbk}\delta_j^{-1}(W_{j,p}).
\]

## Spectral determinant multiplicativity

For the fourth proposition we use the following auxiliary Hermitian form and determinant ratio. Let \(N\) be a number field, \(w\) an infinite place of \(N\), \(U\) a finite-dimensional \(N\)-vector space, \(b=(b_i)_{i\in I_0}\) a basis of \(U\), and \(\Xi\) a function assigning to each infinite place a matrix in \(M_{I_0}(\mathbb C)\). For \(u\in U\), let \((\mu_i)\) be its coordinates in the basis \(b\), and set \(Z_i=w(\mu_i)\), where \(w:N\hookrightarrow\mathbb C\) denotes the embedding of the infinite place \(w\). When \(\Xi(w)\) is invertible, put
\[
C_i(u)=\bigl(\Xi(w)^{-1}Z(u)\bigr)_i.
\]
Define the complex-valued form
\[
\operatorname{maj}(b,\Xi,w,u_1,u_2)
=
\sum_{i\in I_0}\overline{C_i(u_1)}\,C_i(u_2).
\]
For vectors \(z_1,\ldots,z_m\in U\), its Gram matrix is
\[
G(b,\Xi,w;z_1,\ldots,z_m)_{ab}
=
\operatorname{maj}(b,\Xi,w,z_a,z_b).
\]
When \(U=N^d\) and \(b\) is the standard basis, this Gram matrix is written \(G(\Xi,w;z_1,\ldots,z_m)\). Finally, for \(N\)-vector spaces \(N^{d_0}\) and \(N^{d_1}\), a \(d_1\times d_0\) matrix \(\varphi\) over \(N\), and invertible matrix-valued functions \(\Xi\) of size \(d_0\) and \(\Upsilon\) of size \(d_1\), define
\[
\Delta(\Xi,\Upsilon,\varphi,w)
=
\frac{\operatorname{Re}\det G(\Upsilon,w;\varphi e_1,\ldots,\varphi e_{d_0})}
{\operatorname{Re}\det G(\Xi,w;e_1,\ldots,e_{d_0})},
\]
where \(e_1,\ldots,e_{d_0}\) is the standard basis of \(N^{d_0}\).

<!-- lean: Formalism.PacketSums.SpecDetMult -->
**Proposition 4 (Spectral determinant multiplicativity).** Let \(\mathbb K\) be a number field equipped with a star-ring structure, let \(v\) be an infinite place of \(\mathbb K\), and let \(D\in\mathbb N\). Let \(\mathbf Q,\mathbf E\) be functions assigning to every infinite place \(u\) a \(D\times D\) complex matrix, and assume \(\det \mathbf Q(u)\neq 0\) and \(\det \mathbf E(u)\neq 0\) for every infinite place \(u\). Let \(\alpha\) be a \(D\times D\) matrix over \(\mathbb K\) with nonzero determinant.

Let \(J\) be a finite set, let \(d:J\to\mathbb N\), and for each \(j\in J\) let \(\mathbf A_j,\mathbf B_j\) be functions assigning to every infinite place \(u\) a \(d(j)\times d(j)\) complex matrix, with \(\det \mathbf A_j(u)\neq 0\) and \(\det \mathbf B_j(u)\neq 0\) for every \(u\). Let \(\beta_j\) be a \(d(j)\times d(j)\) matrix over \(\mathbb K\) with nonzero determinant for each \(j\).

Let \(I\) be a finite index set, let \(\mathfrak E_p\subseteq \mathbb K^D\) for \(p\in I\), and let \(\mathfrak W_{j,p}\subseteq \mathbb K^{d(j)}\) for \(j\in J\) and \(p\in I\). Assume that \((\mathfrak E_p)_{p\in I}\) is independent and spans \(\mathbb K^D\), and that for every \(j\in J\), the family \((\mathfrak W_{j,p})_{p\in I}\) is independent and spans \(\mathbb K^{d(j)}\).

Let \(\mu:I\to\mathbb N\), \(\mu':J\times I\to\mathbb N\), and \(\nu:I\to\mathbb N\). Assume
\[
\dim_{\mathbb K}\mathfrak E_p=\mu_p \nu_p,
\qquad
\dim_{\mathbb K}\mathfrak W_{j,p}=\mu'_{j,p}\nu_p,
\]
and assume that whenever \(\nu_p\neq 0\), one has \(\mu'_{j,p}=\mu_p\).

Let \(s\in\mathbb R\) and \(\lambda:J\times I\to\mathbb R\). Assume first that for every \(p\in I\), every \(x\in\mathbb K^D\) with \(\alpha x\in\mathfrak E_p\), and every \(y\in\mathbb K^D\),
\[
\operatorname{maj}(\mathrm{std},\mathbf E,v,\alpha x,\alpha y)
=
s\Bigl(\prod_{j\in J}\lambda_{j,p}\Bigr)
\operatorname{maj}(\mathrm{std},\mathbf Q,v,x,y),
\]
where \(\alpha x\) denotes the matrix-vector product and \(\mathrm{std}\) denotes the standard basis of \(\mathbb K^D\). Assume second that for every \(j\in J\), \(p\in I\), every \(x\in\mathbb K^{d(j)}\) with \(\beta_j x\in\mathfrak W_{j,p}\), and every \(y\in\mathbb K^{d(j)}\),
\[
\operatorname{maj}(\mathrm{std},\mathbf B_j,v,\beta_j x,\beta_j y)
=
\lambda_{j,p}
\operatorname{maj}(\mathrm{std},\mathbf A_j,v,x,y),
\]
where \(\beta_j x\) denotes the matrix-vector product and \(\mathrm{std}\) denotes the standard basis of \(\mathbb K^{d(j)}\). Then \(d(j)=D\) for every \(j\in J\), and
\[
\Delta(\mathbf Q,\mathbf E,\alpha,v)
=
s^D\prod_{j\in J}\Delta(\mathbf A_j,\mathbf B_j,\beta_j,v).
\]
