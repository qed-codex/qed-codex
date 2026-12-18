---
module: "src/Formalism/LocalToGlobal/NormalizedHeckeFactors/CoeffZeroNeOfMonicIrr.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module has two connected parts. The first constructs a label conversion from a cyclotomic generator system and defines a twisted labeling law and a labeled idempotent series. The second proves that permuting an index set by a bijection transports finite-dimensional complex representations of general linear groups without changing simplicity, cuspidality, or cusp labels; it then proves a necessary shape for labeled polynomials and the resulting vanishing of the labeled idempotent series outside that shape. The main tool is the group isomorphism obtained by reindexing rows and columns of matrices.

For a field \(K\), write \(K[X]\) for the polynomial ring and \(\overline K\) for an algebraic closure, with \(\mathrm{alg}_K:K\to\overline K\) the canonical embedding. Write \(K^\times\) for the nonzero elements of \(K\). For a finite set \(I\) and field \(K\), let \(\mathrm{GL}(I,K)\) be the group of invertible \(I\times I\) matrices over \(K\). For \(n\in\mathbb N\), write \([n]=\{1,\dots,n\}\) and \(\mathrm{GL}(n,K)=\mathrm{GL}([n],K)\). A finite-dimensional complex representation of a group \(\Gamma\) is a finite-dimensional complex vector space \(V_\tau\) with a homomorphism \(\tau:\Gamma\to\mathrm{GL}(V_\tau)\), where \(\mathrm{GL}(V_\tau)\) is the group of complex-linear automorphisms of \(V_\tau\); it is simple if \(V_\tau\) has no nonzero proper invariant subspace. Its character is \(\chi_\tau(g)=\operatorname{tr}\tau(g)\).

For a finite field \(K\), a label conversion \(C\) consists of a multiplicative map \(\eta_C:\overline K\to\mathbb C\) with \(\eta_C(1)=1\), injective on nonzero elements, and elements \(\xi_{C,d}\in\overline K\) for every \(d\in\mathbb N\) such that for every \(d\ge 1\),
\[
\operatorname{ord}(\xi_{C,d})=|K|^d-1,
\]
and, for all \(d,e\ge 1\),
\[
\xi_{C,de}^{(|K|^{de}-1)/(|K|^d-1)}=\xi_{C,d}.
\]
For a prime \(g\), a cyclotomic generator system in \(\overline{\mathbb F}_g\) is a sequence \((\xi_d)_{d\in\mathbb N}\) such that for every \(d\ge 1\),
\[
\operatorname{ord}(\xi_d)=g^d-1,
\]
and, whenever \(d\mid d'\) with \(d\ge 1\) and \(d'\ge 1\),
\[
\xi_{d'}^{(g^{d'}-1)/(g^d-1)}=\xi_d.
\]

For \(f\in K[X]\), let \(\operatorname{Roots}_K(f)\) be the multiset of roots of \(f\) in \(\overline K\), that is, the multiset of roots of the image of \(f\) under \(\mathrm{alg}_K\).

A label map \(O\) for a label conversion \(C\) on \(K\) assigns to every natural number \(d\) and every finite-dimensional complex representation \(\tau\) of \(\mathrm{GL}(d,K)\) a polynomial \(L_O(d,\tau)\in K[X]\). It is invariant under isomorphism: if two representations are isomorphic, their polynomials are equal. For \(d\ge 1\) and simple cuspidal \(\tau\), the polynomial \(L_O(d,\tau)\) is monic, irreducible, not equal to \(X\), and has degree \(d\); for fixed \(d\), if two simple cuspidal representations have the same polynomial, then they are isomorphic. For \(d=1\), if \(\tau\) is simple, \(x\in K^\times\), and for every \(\gamma\in\mathrm{GL}(1,K)\) and \(m\in\mathbb N\) with \(\xi_{C,1}^m=\mathrm{alg}_K(\det\gamma)\) one has \(\chi_\tau(\gamma)=\eta_C(\mathrm{alg}_K(x))^m\), then \(L_O(1,\tau)=X-x\). For a representation \(\sigma\) of \(\mathrm{GL}(J,K)\) with \(J\) finite, set
\[
\ell_O(\sigma)=L_O\bigl(|J|,\sigma^{e_J}\bigr),
\]
where \(e_J:J\to[|J|]\) is a fixed bijection and \(\sigma^{e_J}\) denotes the representation of \(\mathrm{GL}(|J|,K)\) obtained by transporting \(\sigma\) along the matrix-reindexing isomorphism induced by \(e_J\) (see Proposition 7 below); invariance under isomorphism makes this independent of the choice.

For a finite field \(K\), a label conversion \(C\), a representation \(\tau\) of \(\mathrm{GL}(I,K)\), and \(P\in K[X]\), we say that \(\tau\) has cusp label \(P\) if \(P\) is monic, irreducible, \(P\ne X\), \(\deg P=|I|\), and for every root \(x\in\overline K\) of \(P\), every \(\gamma\in\mathrm{GL}(I,K)\) whose characteristic polynomial is irreducible, every root \(z\) of the characteristic polynomial of \(\gamma\), and every \(m\in\mathbb N\) with \(\xi_{C,|I|}^m=z\), one has
\[
\chi_\tau(\gamma)=(-1)^{|I|-1}\sum_{a=0}^{|I|-1}\eta_C(x)^{\,m\,|K|^a}.
\]

For a finite set \(I\), a natural number \(t\), and a map \(q:I\to\{1,\dots,t\}\), a matrix \(M\) is block upper triangular relative to \(q\) if \(M_{ij}=0\) whenever \(q(j)<q(i)\). Let \(\mathcal P_q\) be the subgroup of \(\mathrm{GL}(I,K)\) consisting of matrices \(g\) such that both \(g\) and \(g^{-1}\) are block upper triangular relative to \(q\). Let \(\mathcal U_q\) be the subset of \(\mathcal P_q\) consisting of those \(u\) with \(u_{ij}=\delta_{ij}\) whenever \(q(i)=q(j)\), where \(\delta_{ij}=1\) if \(i=j\) and \(0\) otherwise. A representation \(\tau\) of \(\mathrm{GL}(I,K)\) is cuspidal if for every \(s\ge 2\), every surjective \(b:I\to\{1,\dots,s\}\), and every vector \(v\in V_\tau\) fixed by all \(u\in\mathcal U_b\), one has \(v=0\).

Given finite \(I\), a map \(b:I\to\{1,\dots,k\}\), and representations \(\lambda_c\) of \(\mathrm{GL}(I_c,K)\) for \(I_c=\{i\in I:b(i)=c\}\), let \(W=\bigotimes_{c=1}^k V_{\lambda_c}\). Let \(W_{\mathcal H(b,\lambda)}\) be the subspace of functions \(F:\mathrm{GL}(I,K)\to W\) satisfying
\[
F(p x)=\Bigl(\bigotimes_{c=1}^k \lambda_c(\operatorname{lev}_c(p))\Bigr)F(x)
\]
for all \(p\in\mathcal P_b\) and \(x\in\mathrm{GL}(I,K)\), where \(\operatorname{lev}_c(p)\) is the diagonal block of \(p\) on \(I_c\). Let \(\mathcal H(b,\lambda)\) be the representation on \(W_{\mathcal H(b,\lambda)}\) with action \((g\cdot F)(x)=F(xg)\). A representation \(\tau\) is a constituent of \(\mathcal H(b,\lambda)\) if there is a nonzero \(\mathrm{GL}(I,K)\)-equivariant linear map \(V_\tau\to W_{\mathcal H(b,\lambda)}\).

For a label map \(O\), a finite set \(I\), a representation \(\tau\) of \(\mathrm{GL}(I,K)\), and \(f\in K[X]\), we say that \(\tau\) has label \(f\) if there exist a natural number \(k\), a surjective map \(\beta:I\to\{1,\dots,k\}\), and simple cuspidal representations \(\lambda_c\) of \(\mathrm{GL}(I_c,K)\) for \(I_c=\{i\in I:\beta(i)=c\}\), such that \(\tau\) is a constituent of \(\mathcal H(\beta,\lambda)\) and
\[
f=\prod_{c=1}^k \ell_O(\lambda_c).
\]

For a finite group \(\Gamma\) and a finite-dimensional complex representation \(\tau\) of \(\Gamma\), define
\[
z_\tau=\frac{\dim\tau}{|\Gamma|}\sum_{\gamma\in\Gamma}\chi_\tau(\gamma^{-1})[\gamma]\in\mathbb C[\Gamma],
\]
where \([\gamma]\) denotes the basis element of the complex monoid algebra \(\mathbb C[\Gamma]\).

<!-- lean: Formalism.L2.NT.convC -->
**Definition 1 (Label conversion from a cyclotomic generator system).** Let \(g\) be prime. Let \(\eta:\overline{\mathbb F}_g\to\mathbb C\) be a multiplicative map with \(\eta(1)=1\), injective on nonzero elements, and let \(\xi=(\xi_d)_{d\in\mathbb N}\) be a cyclotomic generator system in \(\overline{\mathbb F}_g\). Define the label conversion \(C\) on \(\mathbb F_g\) by \(\eta_C=\eta\) and \(\xi_{C,d}=\xi_d\) for every \(d\in\mathbb N\). Then for every \(d\ge 1\),
\[
\operatorname{ord}(\xi_{C,d})=g^d-1,
\]
and, for all \(d,e\ge 1\),
\[
\xi_{C,de}^{(g^{de}-1)/(g^d-1)}=\xi_{C,d}.
\]

<!-- lean: Formalism.L2.NT.LabTwLawO -->
**Definition 2 (Twisted labeling law).** Let \(K\) be a finite field, \(C\) a label conversion, and \(O\) a label map. The map \(O\) satisfies the twisted labeling law with respect to \(C\) if for every \(d\ge 1\), every \(a\in K^\times\), and every simple cuspidal representations \(\tau,\tau'\) of \(\mathrm{GL}(d,K)\), the following holds: if for every \(\gamma\in\mathrm{GL}(d,K)\) and \(m\in\mathbb N\) with \(\xi_{C,1}^m=\mathrm{alg}_K(\det\gamma)\) one has
\[
\chi_{\tau'}(\gamma)=\eta_C(\mathrm{alg}_K(a))^m\chi_\tau(\gamma),
\]
then \(\operatorname{Roots}_K(L_O(d,\tau'))\) is the multiset obtained from \(\operatorname{Roots}_K(L_O(d,\tau))\) by multiplying each root by \(\mathrm{alg}_K(a)\).

<!-- lean: Formalism.L2.NT.eSerO -->
**Definition 3 (Labeled idempotent series).** Let \(g\) be prime, \(C\) a label conversion on \(\mathbb F_g\), \(O\) a label map, \(r\ge 0\), and \(f\in\mathbb F_g[X]\). Define
\[
E_O(r,f)=\sum_{z} z,
\]
where \(z\) runs over elements of \(\mathbb C[\mathrm{GL}(r,\mathbb F_g)]\) for which there exists a simple finite-dimensional complex representation \(\tau\) of \(\mathrm{GL}(r,\mathbb F_g)\) with \(z_\tau=z\) and such that \(\tau\) has label \(f\).

<!-- lean: Formalism.L2.NT.coeff_zero_ne_of_monic_irr -->
**Theorem 4 (Constant term of a monic irreducible polynomial).** Let \(K\) be a field and let \(A\in K[X]\) be monic and irreducible. If \(A\ne X\), then \(A(0)\ne 0\).

Proof. Suppose \(A(0)=0\). Then \(X\) divides \(A\), so \(A=XB\) for some \(B\in K[X]\). Since \(A\) is irreducible, one of \(X\) and \(B\) is a unit. The polynomial \(X\) is not a unit, so \(B\) is a unit. Because \(X\) and \(A\) are monic, \(B\) is monic; the only monic unit in \(K[X]\) is \(1\). Hence \(A=X\), contradiction.

<!-- lean: Formalism.L2.PT.coe_glEquiv -->
**Proposition 5 (Matrix reindexing of general linear groups).** Let \(K\) be a finite field, let \(I,J\) be finite sets, and let \(e:I\to J\) be a bijection. Define \(\Theta_e:\mathrm{GL}(I,K)\to\mathrm{GL}(J,K)\) by
\[
(\Theta_e u)_{j,j'}=u_{e^{-1}(j),e^{-1}(j')}.
\]
Then \(\Theta_e\) is a group isomorphism, and for every \(u\in\mathrm{GL}(I,K)\), the underlying matrix of \(\Theta_e u\) is the matrix reindexed by \(e\).

<!-- lean: Formalism.L2.PT.coe_glEquiv_symm -->
**Proposition 6 (Inverse reindexing).** In the setting of Proposition 5, for every \(\gamma\in\mathrm{GL}(J,K)\), the underlying matrix of \(\Theta_e^{-1}(\gamma)\) is the matrix reindexed by \(e^{-1}\): its \((i,i')\)-entry is \(\gamma_{e(i),e(i')}\).

<!-- lean: Formalism.L2.PT.transp_ρ -->
**Proposition 7 (Action on transported representations).** Let \(K\) be a finite field, let \(e:I\to J\) be a bijection, and let \(\tau\) be a finite-dimensional complex representation of \(\mathrm{GL}(I,K)\). Define the transported representation \(\tau^e\) of \(\mathrm{GL}(J,K)\) on the same vector space \(V_\tau\) by
\[
\tau^e(\gamma)=\tau(\Theta_e^{-1}(\gamma)).
\]
Then for every \(\gamma\in\mathrm{GL}(J,K)\),
\[
\tau^e(\gamma)=\tau(\Theta_e^{-1}(\gamma)).
\]

<!-- lean: Formalism.L2.PT.character_transp -->
**Proposition 8 (Character of a transported representation).** In the setting of Proposition 7, for every \(\gamma\in\mathrm{GL}(J,K)\),
\[
\chi_{\tau^e}(\gamma)=\chi_\tau(\Theta_e^{-1}(\gamma)).
\]
Indeed, both sides are the trace of the same linear operator on \(V_\tau\).

<!-- lean: Formalism.L2.PT.simple_transp -->
**Theorem 9 (Simplicity is preserved by transport).** Let \(K\) be a finite field, let \(e:I\to J\) be a bijection, and let \(\tau\) be a simple finite-dimensional complex representation of \(\mathrm{GL}(I,K)\). Then \(\tau^e\) is simple.

Proof. For a finite group \(G\), a finite-dimensional complex representation \(\rho\) is simple if and only if
\[
\frac{1}{|G|}\sum_{h\in G}\chi_\rho(h)\chi_\rho(h^{-1})=1,
\]
equivalently
\[
\sum_{h\in G}\chi_\rho(h)\chi_\rho(h^{-1})=|G|.
\]
Apply this criterion to \(G=\mathrm{GL}(J,K)\). By Proposition 8,
\[
\sum_{\gamma\in\mathrm{GL}(J,K)}\chi_{\tau^e}(\gamma)\chi_{\tau^e}(\gamma^{-1})
=
\sum_{\gamma\in\mathrm{GL}(J,K)}\chi_\tau(\Theta_e^{-1}(\gamma))\chi_\tau(\Theta_e^{-1}(\gamma^{-1})).
\]
Since \(\Theta_e^{-1}\) is a group isomorphism, \(\Theta_e^{-1}(\gamma^{-1})=(\Theta_e^{-1}(\gamma))^{-1}\). Because \(\Theta_e^{-1}\) is a bijection, the last sum equals
\[
\sum_{u\in\mathrm{GL}(I,K)}\chi_\tau(u)\chi_\tau(u^{-1}).
\]
The map \(\Theta_e\) is a bijection, so \(|\mathrm{GL}(J,K)|=|\mathrm{GL}(I,K)|\). Since \(\tau\) is simple, the sum over \(\mathrm{GL}(I,K)\) equals \(|\mathrm{GL}(I,K)|\), hence the unnormalized sum for \(\tau^e\) equals \(|\mathrm{GL}(J,K)|\). Therefore its normalized sum is \(1\), so \(\tau^e\) is simple.

<!-- lean: Formalism.L2.PT.mem_unip_glEquiv -->
**Proposition 10 (Transport preserves membership in the unipotent radical of a parabolic subgroup).** Let \(K\) be a finite field, let \(t\) be a natural number, let \(q:J\to\{1,\dots,t\}\), and let \(e:I\to J\) be a bijection. If \(u\in\mathcal U_{q\circ e}\), then \(\Theta_e u\in\mathcal U_q\).

Proof. Let \(M=\Theta_e u\). If \(i,j\in J\) and \(q(j)<q(i)\), then \(q(e^{-1}j)<q(e^{-1}i)\). Since \(u\in\mathcal P_{q\circ e}\), the entry \(u_{e^{-1}i,e^{-1}j}\) is zero, and this is \(M_{ij}\); hence \(M\) is block upper triangular. Applying the same argument to \(u^{-1}\) shows that \(M^{-1}\) is block upper triangular, so \(M\in\mathcal P_q\). If \(q(i)=q(j)\), then \(q(e^{-1}i)=q(e^{-1}j)\), and the unipotent condition for \(u\) gives
\[
u_{e^{-1}i,e^{-1}j}=\delta_{e^{-1}i,e^{-1}j}=\delta_{ij},
\]
which is exactly the diagonal-block identity for \(M\). Thus \(M\in\mathcal U_q\).

<!-- lean: Formalism.L2.PT.isCuspidal_transp -->
**Theorem 11 (Cuspidality is preserved by transport).** Let \(K\) be a finite field, let \(e:I\to J\) be a bijection, and let \(\tau\) be a cuspidal finite-dimensional complex representation of \(\mathrm{GL}(I,K)\). Then \(\tau^e\) is cuspidal.

Proof. Let \(s\ge 2\), let \(b:J\to\{1,\dots,s\}\) be surjective, and let \(v\in V_\tau\) be fixed by \(\mathcal U_b\) under \(\tau^e\). We must show \(v=0\). The map \(b\circ e:I\to\{1,\dots,s\}\) is surjective because \(b\) and \(e\) are surjective. For every \(u\in\mathcal U_{b\circ e}\), Proposition 10 gives \(\Theta_e u\in\mathcal U_b\), so \(v\) is fixed by \(\tau^e(\Theta_e u)\). By Proposition 7, \(\tau^e(\Theta_e u)=\tau(u)\). Hence \(v\) is fixed by \(\mathcal U_{b\circ e}\) under \(\tau\). Since \(\tau\) is cuspidal, \(v=0\).

<!-- lean: Formalism.L2.PT.hasCuspLabel_transp -->
**Theorem 12 (Cusp labels are preserved by transport).** Let \(K\) be a finite field, let \(C\) be a label conversion, let \(e:I\to J\) be a bijection, let \(\tau\) be a finite-dimensional complex representation of \(\mathrm{GL}(I,K)\), and let \(P\in K[X]\). If \(\tau\) has cusp label \(P\), then \(\tau^e\) has cusp label \(P\).

Proof. The conditions that \(P\) is monic, irreducible, and not equal to \(X\) are unchanged. The degree condition follows from \(\deg P=|I|=|J|\). For the label formula, take a root \(x\in\overline K\) of \(P\), an element \(\gamma\in\mathrm{GL}(J,K)\) whose characteristic polynomial is irreducible, a root \(z\) of the characteristic polynomial of \(\gamma\), and \(m\in\mathbb N\) with \(\xi_{C,|J|}^m=z\). Let \(\gamma'=\Theta_e^{-1}(\gamma)\in\mathrm{GL}(I,K)\). By Proposition 6, the characteristic polynomial of \(\gamma'\) equals that of \(\gamma\), so it is irreducible and \(z\) is a root of it. Since \(|J|=|I|\), also \(\xi_{C,|I|}^m=z\). The cusp label condition for \(\tau\) applied to \(\gamma'\) gives
\[
\chi_\tau(\gamma')=(-1)^{|I|-1}\sum_{a=0}^{|I|-1}\eta_C(x)^{\,m\,|K|^a}.
\]
By Proposition 7, \(\tau^e(\gamma)=\tau(\gamma')\), so their characters are equal. Since \(|I|=|J|\), the same formula holds for \(\tau^e\). Thus \(\tau^e\) has cusp label \(P\).

<!-- lean: Formalism.L2.NT.hasLabelO_spec -->
**Theorem 13 (Necessary shape of a labeled polynomial).** Let \(g\) be prime, let \(C\) be a label conversion on \(\mathbb F_g\), let \(O\) be a label map, let \(r\ge 0\), let \(\tau\) be a finite-dimensional complex representation of \(\mathrm{GL}(r,\mathbb F_g)\), and let \(f\in\mathbb F_g[X]\). If \(\tau\) has label \(f\), then \(f\) is monic, \(\deg f=r\), and \(f(0)\ne 0\).

Proof. By the definition of having label \(f\), there exist \(k\), a surjective map \(\beta:[r]\to\{1,\dots,k\}\), and simple cuspidal representations \(\lambda_c\) of \(\mathrm{GL}(I_c,\mathbb F_g)\), where \(I_c=\{i\in[r]:\beta(i)=c\}\), such that
\[
f=\prod_{c=1}^k \ell_O(\lambda_c).
\]
If \(k=0\), then \(r=0\) and \(f=1\), so the conclusions are immediate. Otherwise, for each \(c\), the fiber \(I_c\) is nonempty because \(\beta\) is surjective. To apply the label map property to \(\ell_O(\lambda_c)\), transport \(\lambda_c\) along a bijection \(I_c\to[|I_c|]\); by Theorems 9 and 11 the transported representation is simple and cuspidal. Hence \(\ell_O(\lambda_c)\) is monic, irreducible, not equal to \(X\), and has degree \(|I_c|\). Therefore \(f\) is a product of monic polynomials, so \(f\) is monic. Its degree is
\[
\sum_{c=1}^k |I_c|=r
\]
because the fibers \(I_c\) partition \([r]\). Its constant term is the product of the constant terms of the factors. Each factor has nonzero constant term by Theorem 4, so \(f(0)\ne 0\).

<!-- lean: Formalism.L2.NT.eSerO_eq_zero -->
**Theorem 14 (Vanishing of the labeled idempotent series outside the monic degree-\(r\) nonzero-constant-term locus).** Let \(g\) be prime, let \(C\) be a label conversion on \(\mathbb F_g\), let \(O\) be a label map, let \(r\ge 0\), and let \(f\in\mathbb F_g[X]\). If it is not the case that \(f\) is monic, \(\deg f=r\), and \(f(0)\ne 0\), then
\[
E_O(r,f)=0.
\]

Proof. Suppose a term \(z\) occurs in the defining sum for \(E_O(r,f)\). Then there is a simple representation \(\tau\) of \(\mathrm{GL}(r,\mathbb F_g)\) with \(z_\tau=z\) and such that \(\tau\) has label \(f\). By Theorem 13, \(f\) is monic, \(\deg f=r\), and \(f(0)\ne 0\), contrary to the hypothesis. Hence the indexing set of the sum is empty, and the sum is zero.
