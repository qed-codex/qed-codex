---
module: "src/Formalism/LocalToGlobal/NormalizedHeckeFactors/TypesDefs.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the vocabulary used for normalized Hecke factors and ray-class-field constructions. The central idea is to compare arithmetic data for primes and reductions through valuation subrings with cyclotomic and Teichmüller data, and then to package character-theoretic and parabolic series used later. The main proved results are the invariance of the number of primes above a rational prime and of the rational dimension under a ring equivalence, injectivity and vanishing at zero for Teichmüller lifts, elementary multiplicativity and power properties of reduction through a valuation subring, the invariance of that reduction under the prime-to-\(\ell\) part, the monicity and degree statement for labels of series elements, the elementary offset inequalities for block decompositions, and the power identity and containment in the valuation subring for tame quotients. The ray-class-field property and the uniqueness of cuspidal Green data are recorded as proposition-valued definitions, not proved here.

Throughout, \(\overline{\mathbb Q}\) denotes the algebraic closure of \(\mathbb Q\), and a base field is an intermediate field \(K\) with \(\mathbb Q\le K\le\overline{\mathbb Q}\). For a base field \(L\), \(\mathcal O_L\) denotes its ring of integers, and \(\operatorname{HeightOneSpectrum}(\mathcal O_L)\) denotes its set of height-one prime ideals. For \(v\) in this set, \(\mathfrak p_v\) is the underlying prime ideal. For a finite set, \(\#\) denotes its cardinality. For a field \(L\), \([L:\mathbb Q]=\dim_{\mathbb Q}L\). All field divisions in this exposition are interpreted with the totalized convention \(a/0=0\).

<!-- lean: Formalism.L2.NT.plOver -->
**Definition 1 (Primes above a rational prime).** For a base field \(L\) and a natural number \(p\), let
\[
\operatorname{plOver}(L,p)=\{v\in \operatorname{HeightOneSpectrum}(\mathcal O_L): p\in \mathfrak p_v\}.
\]
Thus these are the height-one primes of \(\mathcal O_L\) containing the image of the natural number \(p\).

<!-- lean: Formalism.L2.NT.SplitsIn -->
**Definition 2 (Complete splitting).** For a base field \(L\) and a natural number \(p\), say that \(p\) splits completely in \(L\) when
\[
\#\operatorname{plOver}(L,p)=[L:\mathbb Q].
\]

<!-- lean: Formalism.L2.NT.IsRayPrime -->
**Definition 3 (Ray primes).** Let \(K\) be a base field, let \(\mu\) be a natural number, and let \(q\) be a natural number. The condition \(\operatorname{IsRayPrime}(K,\mu,q)\) holds if \(q\) is prime and there exists \(\pi\in K\) such that \(\pi\) is integral over \(\mathbb Z\), the element \((\pi-1)/\mu\) is integral over \(\mathbb Z\), and there exists a \(\mathbb Q\)-algebra homomorphism \(\eta:\overline{\mathbb Q}\to\overline{\mathbb Q}\) with \(\pi\,\eta(\pi)=q\).

<!-- lean: Formalism.L2.NT.RayAdm -->
**Definition 4 (Ray-admissible fields).** For base fields \(K,L\) and a natural number \(\mu\), the field \(L\) is ray-admissible for \((K,\mu)\) if \(K\le L\), \(L\) is finite-dimensional over \(\mathbb Q\), and every ray prime \(q\) for \((K,\mu)\) splits completely in \(L\).

<!-- lean: Formalism.L2.NT.rayField -->
**Definition 5 (Ray field).** For a base field \(K\) and a natural number \(\mu\), the ray field is the supremum, in the lattice of intermediate fields \(\mathbb Q\le L\le\overline{\mathbb Q}\), of all ray-admissible \(L\):
\[
\operatorname{rayField}(K,\mu)=\bigvee\{L:\operatorname{RayAdm}(K,\mu,L)\}.
\]

<!-- lean: Formalism.L2.NT.le_rayField -->
**Lemma 1 (Every ray-admissible field lies in the ray field).** If \(L\) is ray-admissible for \((K,\mu)\), then \(L\le \operatorname{rayField}(K,\mu)\).

*Proof.* This is the defining universal property of the supremum: \(\operatorname{rayField}(K,\mu)\) is an upper bound for all ray-admissible intermediate fields. \(\square\)

<!-- lean: Formalism.L2.NT.RayCFT -->
**Definition 6 (Ray class field property).** For a base field \(K\) and a natural number \(\mu\), the ray-class-field property is the assertion
\[
\operatorname{RayAdm}(K,\mu,\operatorname{rayField}(K,\mu)).
\]
This proposition asserts that \(K\le\operatorname{rayField}(K,\mu)\), that the ray field is finite over \(\mathbb Q\), and that every ray prime for \((K,\mu)\) splits completely in the ray field.

<!-- lean: Formalism.L2.NT.ncard_places_of_equiv -->
**Theorem 1 (Invariance of the number of primes above a rational prime).** Let \(E_1,E_2\) be fields and let \(e:E_1\to E_2\) be a ring equivalence. For every natural number \(p\), the cardinalities of the sets of height-one primes of \(\mathcal O_{E_1}\) and \(\mathcal O_{E_2}\) containing \(p\) are equal.

*Proof.* The ring equivalence \(e\) induces a ring equivalence \(e':\mathcal O_{E_1}\to\mathcal O_{E_2}\). Sending a height-one prime \(\mathfrak p\subset \mathcal O_{E_1}\) to \(e'(\mathfrak p)\) gives a bijection onto the height-one primes of \(\mathcal O_{E_2}\). Indeed, images and inverse images under a ring equivalence preserve prime ideals, height one, and nonzeroness. Also \(p\in\mathfrak p\) if and only if \(p\in e'(\mathfrak p)\), because \(e'\) fixes the image of \(p\). Hence the two sets have the same cardinality. \(\square\)

<!-- lean: Formalism.L2.NT.finrank_eq_of_equiv -->
**Theorem 2 (Invariance of rational dimension).** Let \(E_1,E_2\) be fields of characteristic zero and let \(e:E_1\to E_2\) be a ring equivalence. Then
\[
\dim_{\mathbb Q}E_1=\dim_{\mathbb Q}E_2.
\]

*Proof.* Since both fields have characteristic zero, they are \(\mathbb Q\)-vector spaces. The ring equivalence \(e\) fixes the prime field \(\mathbb Q\), hence is \(\mathbb Q\)-linear. It is bijective by hypothesis, so it is a \(\mathbb Q\)-linear equivalence. Therefore the two \(\mathbb Q\)-dimensions are equal. \(\square\)

For a prime \(\ell\), write \(\mathbb F_\ell=\mathbb Z/\ell\mathbb Z\) and let \(\overline{\mathbb F}_\ell\) be its algebraic closure. For a valuation subring \(A\) of a field \(\Omega\), let \(\mathfrak m_A\) be its maximal ideal, let \(k_A=A/\mathfrak m_A\) be its residue field, and let \(\operatorname{res}_A:A\to k_A\) be the residue map.

<!-- lean: Formalism.L2.NT.IsTeich -->
**Definition 7 (Teichmüller lift).** Let \(\Omega\) be a field, \(A\le \Omega\) a valuation subring, \(\ell\) a prime, \(\kappa_A:k_A\to\overline{\mathbb F}_\ell\) a ring equivalence, and \(t:\overline{\mathbb F}_\ell\to\Omega\) a multiplicative map. Then \(t\) is a Teichmüller lift through \((A,\kappa_A)\) if for every \(x\in\overline{\mathbb F}_\ell\) one has \(t(x)\in A\) and
\[
\kappa_A\bigl(\operatorname{res}_A(t(x))\bigr)=x.
\]

<!-- lean: Formalism.L2.NT.IsTeich.injective -->
**Lemma 2 (A Teichmüller lift is injective).** Under the hypotheses of Definition 7, every Teichmüller lift \(t\) is injective.

*Proof.* Suppose \(t(x)=t(y)\). By the Teichmüller condition, \(t(x)\in A\) and \(t(y)\in A\) with \(\kappa_A(\operatorname{res}_A(t(x)))=x\) and \(\kappa_A(\operatorname{res}_A(t(y)))=y\). Since \(t(x)=t(y)\) in \(A\), applying \(\kappa_A\circ\operatorname{res}_A\) yields \(x=\kappa_A(\operatorname{res}_A(t(x)))=\kappa_A(\operatorname{res}_A(t(y)))=y\). \(\square\)

<!-- lean: Formalism.L2.NT.IsTeich.map_zero -->
**Lemma 3 (A Teichmüller lift sends zero to zero).** Under the hypotheses of Definition 7, every Teichmüller lift \(t\) satisfies \(t(0)=0\).

*Proof.* Let \(z=t(0)\). Multiplicativity gives \(z^2=t(0)t(0)=t(0\cdot 0)=t(0)=z\). If \(z\ne0\), cancellation yields \(z=1\). But the Teichmüller condition at \(0\) says \(z\in A\) and \(\kappa_A(\operatorname{res}_A(z))=0\). Since \(z=1\), this becomes \(1=0\) in \(\overline{\mathbb F}_\ell\), a contradiction. Hence \(z=0\). \(\square\)

<!-- lean: Formalism.L2.NT.redThrough -->
**Definition 8 (Reduction through a valuation subring).** Let \(\Omega\) be a field, \(B\le\Omega\) a valuation subring, \(\ell\) a prime, and \(\kappa_B:k_B\to\overline{\mathbb F}_\ell\) a ring equivalence. For \(z\in\Omega\), define
\[
\operatorname{red}_{B,\kappa_B}(z)=
\begin{cases}
\kappa_B(\operatorname{res}_B(z)), & z\in B,\\
0, & z\notin B.
\end{cases}
\]

<!-- lean: Formalism.L2.NT.mem_of_pow_eq_one -->
**Lemma 4 (Roots of unity lie in the valuation subring).** Let \(B\le\Omega\) be a valuation subring. If \(n>0\) and \(z^n=1\), then \(z\in B\).

*Proof.* A valuation subring satisfies \(z\in B\) or \(z^{-1}\in B\). In the first case we are done. In the second, \(z\ne0\), and \(z^n=1\) gives \(z=z^{-(n-1)}\). Since \(z^{-1}\in B\), its power \(z^{-(n-1)}\) also lies in \(B\). \(\square\)

<!-- lean: Formalism.L2.NT.redThrough_mul -->
**Lemma 5 (Reduction is multiplicative on the valuation subring).** If \(z,w\in B\), then
\[
\operatorname{red}_{B,\kappa_B}(zw)=\operatorname{red}_{B,\kappa_B}(z)\operatorname{red}_{B,\kappa_B}(w).
\]

*Proof.* Since \(z,w\in B\), also \(zw\in B\). The residue map \(B\to k_B\) is a ring homomorphism, and \(\kappa_B\) is multiplicative. Thus the positive branch of Definition 8 applies to all three terms and gives the identity. \(\square\)

<!-- lean: Formalism.L2.NT.redThrough_one -->
**Lemma 6 (Reduction sends one to one).** \(\operatorname{red}_{B,\kappa_B}(1)=1\).

*Proof.* Since \(1\in B\), the positive branch applies. The residue of \(1\) is \(1\), and \(\kappa_B(1)=1\). \(\square\)

<!-- lean: Formalism.L2.NT.redThrough_pow -->
**Lemma 7 (Reduction commutes with powers).** If \(z\in B\), then for every \(n\ge0\),
\[
\operatorname{red}_{B,\kappa_B}(z^n)=\operatorname{red}_{B,\kappa_B}(z)^n.
\]

*Proof.* Induct on \(n\). The base case is Lemma 6. For the successor step, use \(z^{n+1}=z^n z\), Lemma 5, and the induction hypothesis; note that \(z^n\in B\). \(\square\)

<!-- lean: Formalism.L2.NT.pow_eq_one_of_charP -->
**Lemma 8 (Removing an \(\ell\)-power from a root of unity in characteristic \(\ell\)).** Let \(F\) be a field of characteristic a prime \(\ell\). If \(y\in F\) and \(y^{\ell^a n}=1\), then \(y^n=1\).

*Proof.* In characteristic \(\ell\), the Frobenius identity gives
\[
(y^n-1)^{\ell^a}=y^{n\ell^a}-1=0.
\]
Since \(\ell^a>0\), a power being zero implies \(y^n-1=0\). Hence \(y^n=1\). \(\square\)

For a monoid \(M\), an element \(u\in M\) of finite order \(o=\operatorname{ord}(u)>0\), and a prime \(\ell\), let \(a\) be the exponent of \(\ell\) in the prime factorization of \(o\), and set \(o'=o/\ell^a\). Let \(s\) be the natural representative in \(\{0,\dots,o'-1\}\) of the inverse of \(\ell^a\) modulo \(o'\). Define
\[
\operatorname{primeToPart}_\ell(u)=u^{\ell^a s}.
\]
This is the part of the cyclic subgroup generated by \(u\) whose order is prime to \(\ell\).

<!-- lean: Formalism.L2.NT.redThrough_primeToPart -->
**Lemma 9 (Reduction is unchanged by the prime-to-\(\ell\) part).** Let \(M\) be a monoid, \(t:M\to\Omega\) a multiplicative map, \(u\in M\), and \(\ell\) a prime. If \(\operatorname{ord}(u)>0\), then
\[
\operatorname{red}_{B,\kappa_B}\bigl(t(\operatorname{primeToPart}_\ell(u))\bigr)
=
\operatorname{red}_{B,\kappa_B}(t(u)).
\]

*Proof.* Let \(o=\operatorname{ord}(u)\), let \(a\) be the exponent of \(\ell\) in \(o\), and let \(o'=o/\ell^a\). Since \(t(u)^o=t(u^o)=t(1)=1\), Lemma 4 gives \(t(u)\in B\). Put \(y=\operatorname{red}_{B,\kappa_B}(t(u))\). Lemma 7 gives \(y^o=1\). Because \(o=\ell^a o'\), Lemma 8 applied in \(\overline{\mathbb F}_\ell\) yields \(y^{o'}=1\). By construction \(\ell^a s\equiv1\pmod{o'}\), so \(y^{\ell^a s}=y\). On the other hand,
\[
\operatorname{red}_{B,\kappa_B}\bigl(t(u^{\ell^a s})\bigr)
=
\operatorname{red}_{B,\kappa_B}(t(u))^{\ell^a s}
=
y^{\ell^a s}
=
y.
\]
Thus the two reductions agree. \(\square\)

For a natural number \(N\), write \(R_N=\mathbb Z/N\mathbb Z\). For a group \(G\), let \(\mathbb C[G]\) be its complex group algebra.

<!-- lean: Formalism.L2.NT.degSer -->
**Definition 9 (Degree-series indicator).** Let \(G\) be a group and \(N\) a natural number. For polynomials \(f_0,f\in R_N[X]\), define \(\operatorname{degSer}_{f_0}(f)\in \mathbb C[G]\) to be the identity element of \(\mathbb C[G]\) if \(f=f_0\), and \(0\) otherwise.

<!-- lean: Formalism.L2.NT.ipG -->
**Definition 10 (Inner product of functions on a finite type).** Let \(S\) be a finite type and \(\chi,\psi:S\to\mathbb C\). Define
\[
\langle \chi,\psi\rangle=\sum_{x\in S}\chi(x)\overline{\psi(x)}.
\]
This is the unnormalized Hermitian inner product.

<!-- lean: Formalism.L2.NT.IsChar -->
**Definition 11 (Character of a representation).** For a group \(G\), a function \(\chi:G\to\mathbb C\) is a character if there exist \(n\ge0\) and a representation \(\rho:G\to GL_n(\mathbb C)\) such that \(\chi(x)=\operatorname{tr}(\rho(x))\) for all \(x\in G\).

<!-- lean: Formalism.L2.NT.IsIrrChar -->
**Definition 12 (Irreducible character).** For a finite group \(G\), a function \(\chi:G\to\mathbb C\) is an irreducible character if it is a character and
\[
\langle \chi,\chi\rangle=\#G.
\]
Thus the inner product is unnormalized.

<!-- lean: Formalism.L2.NT.unipBlock -->
**Definition 13 (Upper-right unipotent block).** Let \(F\) be a field and \(d,b\) natural numbers. Let
\[
U_{d,b}(F)=\left\{v\in GL_d(F): v_{ij}=\delta_{ij}\text{ unless } i<b\le j\right\}.
\]
Thus \(v\) is the identity outside the upper-right block consisting of rows \(i<b\) and columns \(j\ge b\).

<!-- lean: Formalism.L2.NT.IsCuspChar -->
**Definition 14 (Cuspidal character).** Let \(F\) be a finite field and \(d\ge0\). A function \(\chi:GL_d(F)\to\mathbb C\) is cuspidal if it is an irreducible character and, for every integer \(b\) with \(0<b<d\),
\[
\sum_{v\in U_{d,b}(F)}\chi(v)=0.
\]

<!-- lean: Formalism.L2.NT.offs -->
**Definition 15 (Block offsets).** For \(m\ge0\), \(c:\{0,\dots,m-1\}\to\mathbb N\), and \(i\in\{0,\dots,m-1\}\), define
\[
\operatorname{offs}_c(i)=\sum_{\substack{j\in\{0,\dots,m-1\}\\ j<i}} c_j.
\]
This is the total length of all blocks strictly before block \(i\).

<!-- lean: Formalism.L2.NT.offs_add_le -->
**Lemma 10 (An earlier block ends before a later block starts).** If \(j<i\), then
\[
\operatorname{offs}_c(j)+c_j\le \operatorname{offs}_c(i).
\]

*Proof.* The left side is the sum of \(c_k\) over \(k\le j\), while the right side is the sum of \(c_k\) over \(k<i\). Since \(j<i\) and all \(c_k\) are nonnegative, the inclusion \(\{k:k\le j\}\subseteq\{k:k<i\}\) gives the inequality. \(\square\)

<!-- lean: Formalism.L2.NT.offs_add_le_sum -->
**Lemma 11 (A block ends before the total length).** For every \(i\),
\[
\operatorname{offs}_c(i)+c_i\le \sum_{k=0}^{m-1} c_k.
\]

*Proof.* The left side is the sum of \(c_k\) over \(k\le i\), which is at most the sum over all \(k\). \(\square\)

<!-- lean: Formalism.L2.NT.IsBaseBlockVar -->
**Definition 16 (Membership in a block).** For \(c:\{0,\dots,m-1\}\to\mathbb N\), \(i\in\{0,\dots,m-1\}\), and \(x\in\mathbb N\), say that \(x\) lies in block \(i\) when
\[
\operatorname{offs}_c(i)\le x < \operatorname{offs}_c(i)+c_i.
\]

<!-- lean: Formalism.L2.NT.IsParab -->
**Definition 17 (Block upper-triangular parabolic).** Let \(F\) be a field, \(c:\{0,\dots,m-1\}\to\mathbb N\), and \(P\in GL_r(F)\). Say that \(P\) is parabolic for the block sizes \(c\) if, for all \(x,y\in\{0,\dots,r-1\}\) and \(i,j\in\{0,\dots,m-1\}\), whenever \(x\) lies in block \(i\), \(y\) lies in block \(j\), and \(j<i\), one has \(P_{xy}=0\). Thus \(P\) is block upper triangular.

<!-- lean: Formalism.L2.NT.blkOf -->
**Definition 18 (Diagonal block extraction).** For \(c:\{0,\dots,m-1\}\to\mathbb N\), \(i\in\{0,\dots,m-1\}\), and \(X\in M_r(F)\), define the \(i\)-th diagonal block \(B_i(X)\in M_{c_i}(F)\) by
\[
B_i(X)_{ab}=
\begin{cases}
X_{\operatorname{offs}_c(i)+a,\ \operatorname{offs}_c(i)+b}, & \operatorname{offs}_c(i)+a<r\text{ and }\operatorname{offs}_c(i)+b<r,\\
0, & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.L2.NT.onMat -->
**Definition 19 (Extension of a class function to all matrices).** Let \(F\) be a finite field and \(\chi:GL_n(F)\to\mathbb C\). For \(X\in M_n(F)\), define
\[
\widetilde\chi(X)=
\begin{cases}
\chi(u), & X\text{ is invertible with corresponding unit }u\in GL_n(F),\\
0, & X\text{ is not invertible}.
\end{cases}
\]

<!-- lean: Formalism.L2.NT.eOf -->
**Definition 20 (Group-algebra idempotent from a character).** For a finite group \(G\) and a function \(\chi:G\to\mathbb C\), define
\[
e_\chi=\frac{\chi(1)}{\#G}\sum_{x\in G}\chi(x^{-1})\,x\in\mathbb C[G].
\]

Let \(g\) be a prime, \(\mathbb F_g=\mathbb Z/g\mathbb Z\), and \(\overline{\mathbb F}_g\) its algebraic closure. For \(f\in \mathbb F_g[X]\), let \(\operatorname{rootsBar}(f)\) be the multiset of roots of \(f\) in \(\overline{\mathbb F}_g\).

<!-- lean: Formalism.L2.NT.GreenAt -->
**Definition 21 (Green function condition).** Let \(\tau:\overline{\mathbb F}_g\to\mathbb C\) be a multiplicative map, let \(d\ge0\), let \(\chi:GL_d(\mathbb F_g)\to\mathbb C\), and let \(n\ge0\). The condition \(\operatorname{GreenAt}_\tau(\chi,n)\) holds if for every \(x\in GL_d(\mathbb F_g)\) whose characteristic polynomial is irreducible over \(\mathbb F_g\),
\[
\chi(x)=(-1)^{d-1}\sum_{\alpha\in\operatorname{rootsBar}(\operatorname{charpoly}(x))}\tau(\alpha)^n.
\]

<!-- lean: Formalism.L2.NT.IsGenSys -->
**Definition 22 (Compatible system of primitive roots).** A sequence \(\zeta:\mathbb N\to\overline{\mathbb F}_g\) is a generator system if for every positive \(d\),
\[
\operatorname{ord}(\zeta_d)=g^d-1,
\]
and for every positive multiple \(d'\) of \(d\),
\[
\zeta_{d'}^{(g^{d'}-1)/(g^d-1)}=\zeta_d.
\]

<!-- lean: Formalism.L2.NT.labCusp -->
**Definition 23 (Cuspidal label polynomial).** For a sequence \(\zeta:\mathbb N\to\overline{\mathbb F}_g\) and natural numbers \(d,n\), define
\[
\operatorname{labCusp}_\zeta(d,n)=\operatorname{minpoly}_{\mathbb F_g}(\zeta_d^n)\in\mathbb F_g[X].
\]

<!-- lean: Formalism.L2.NT.InSeries -->
**Definition 24 (Membership in the series).** Let \(\tau:\overline{\mathbb F}_g\to\mathbb C\) be multiplicative, \(\zeta:\mathbb N\to\overline{\mathbb F}_g\), \(r\ge0\), \(\chi:GL_r(\mathbb F_g)\to\mathbb C\), and \(f\in\mathbb F_g[X]\). The relation \(\operatorname{InSeries}_\tau(\zeta,\chi,f)\) holds if there exist \(m\ge0\), positive integers \(c_i\) for \(i=0,\dots,m-1\), cuspidal characters \(\chi_i:GL_{c_i}(\mathbb F_g)\to\mathbb C\), and integers \(n_i\ge0\), such that
\[
\sum_i c_i=r,\qquad
\prod_i \operatorname{labCusp}_\zeta(c_i,n_i)=f,
\]
each \(\chi_i\) satisfies \(\operatorname{GreenAt}_\tau(\chi_i,n_i)\) and \(\deg \operatorname{labCusp}_\zeta(c_i,n_i)=c_i\), and
\[
\sum_{\substack{P\in GL_r(\mathbb F_g)\\ \operatorname{IsParab}_c(P)}}
\chi(P)\,
\overline{\prod_i \widetilde{\chi_i}(B_i(P))}
\neq0.
\]
Here \(c=(c_i)\) and \(B_i(P)\) is the \(i\)-th diagonal block of \(P\).

<!-- lean: Formalism.L2.NT.CuspGreenUnique -->
**Definition 25 (Uniqueness of cuspidal Green data).** For a multiplicative map \(\tau:\overline{\mathbb F}_g\to\mathbb C\), the uniqueness assertion \(\operatorname{CuspGreenUnique}(\tau)\) is the proposition that for all \(d,n\ge0\) and all cuspidal characters \(\chi,\chi':GL_d(\mathbb F_g)\to\mathbb C\), if both \(\operatorname{GreenAt}_\tau(\chi,n)\) and \(\operatorname{GreenAt}_\tau(\chi',n)\) hold, then \(\chi=\chi'\).

<!-- lean: Formalism.L2.NT.eSerC -->
**Definition 26 (The cuspidal series).** For \(\tau:\overline{\mathbb F}_g\to\mathbb C\), \(\zeta:\mathbb N\to\overline{\mathbb F}_g\), \(r\ge0\), and \(f\in\mathbb F_g[X]\), define
\[
\operatorname{eSerC}_{\tau,\zeta,r}(f)
=
\sum_{\substack{\chi:GL_r(\mathbb F_g)\to\mathbb C\\
\operatorname{IsIrrChar}(\chi)\ \text{and}\ \operatorname{InSeries}_\tau(\zeta,\chi,f)}}
e_\chi
\in \mathbb C[GL_r(\mathbb F_g)].
\]
The sum is finite because there are only finitely many irreducible characters of the finite group \(GL_r(\mathbb F_g)\).

<!-- lean: Formalism.L2.NT.InSeries.label -->
**Theorem 3 (Labels of series elements).** Let \(\tau:\overline{\mathbb F}_g\to\mathbb C\) be multiplicative, let \(\zeta\) be a generator system, let \(r\ge0\), let \(\chi:GL_r(\mathbb F_g)\to\mathbb C\), and let \(f\in\mathbb F_g[X]\). If \(\operatorname{InSeries}_\tau(\zeta,\chi,f)\) holds, then \(f\) is monic, \(\deg f=r\), and the constant coefficient of \(f\) is nonzero.

*Proof.* By Definition 24, \(f=\prod_i L_i\) where \(L_i=\operatorname{labCusp}_\zeta(c_i,n_i)=\operatorname{minpoly}_{\mathbb F_g}(\zeta_{c_i}^{n_i})\), with \(c_i>0\), \(\sum_i c_i=r\), and \(\deg L_i=c_i\). Each minimal polynomial \(L_i\) is monic, so \(f\) is monic and
\[
\deg f=\sum_i \deg L_i=\sum_i c_i=r.
\]
For the constant term, \(\zeta\) is a generator system, so \(\operatorname{ord}(\zeta_{c_i})=g^{c_i}-1>0\) because \(g\) is prime and \(c_i>0\). Hence \(\zeta_{c_i}\ne0\), and therefore \(\zeta_{c_i}^{n_i}\ne0\). The minimal polynomial of a nonzero element has nonzero constant term, so each \(L_i(0)\ne0\). The product of nonzero constants is nonzero, so \(f(0)\ne0\). \(\square\)

Let \(E\subseteq\Delta\) be fields, let \(C\le\Delta\) be a valuation subring, let \(\wp\) be a prime, let \(\kappa_C:k_C\to\overline{\mathbb F}_\wp\) be a ring equivalence, let \(\sigma\in \operatorname{Gal}(\Delta/E)\) be an \(E\)-algebra automorphism, and let \(\xi:\mathbb N\to\overline{\mathbb F}_\wp\).

<!-- lean: Formalism.L2.NT.TameCoupled -->
**Definition 27 (Tame coupling).** The condition \(\operatorname{TameCoupled}(C,\kappa_C,\sigma,\xi)\) holds if for every positive \(d\) and every \(y\in\Delta\) satisfying
\[
y^{\wp^d-1}=\wp
\]
with \(\wp\) regarded as the natural scalar in \(\Delta\), one has
\[
\operatorname{red}_{C,\kappa_C}\left(\frac{\sigma(y)}{y}\right)=\xi_d.
\]

<!-- lean: Formalism.L2.NT.tameQuot_pow -->
**Lemma 12 (The tame quotient has finite order dividing the exponent).** Let \(\sigma\in \operatorname{Gal}(\Delta/E)\), let \(y\in\Delta\), and let \(n,\nu\in\mathbb N\). If \(\nu\ne0\) in \(\Delta\) and \(y^n=\nu\), then
\[
\left(\frac{\sigma(y)}{y}\right)^n=1.
\]

*Proof.* Since \(\sigma\) fixes natural scalars, \(\sigma(\nu)=\nu\). Using the identities \((a/b)^n=a^n/b^n\) and \(\sigma(a^n)=\sigma(a)^n\), which hold for every \(n\) under the totalized division convention, we compute
\[
\left(\frac{\sigma(y)}{y}\right)^n
=
\frac{\sigma(y)^n}{y^n}
=
\frac{\sigma(y^n)}{y^n}
=
\frac{\sigma(\nu)}{\nu}
=
\frac{\nu}{\nu}
=
1.
\]
\(\square\)

<!-- lean: Formalism.L2.NT.tameQuot_mem -->
**Lemma 13 (The tame quotient lies in the valuation subring).** Let \(C\le\Delta\) be a valuation subring, \(\sigma\in \operatorname{Gal}(\Delta/E)\), \(y\in\Delta\), and \(n,\nu\in\mathbb N\). If \(n>0\), \(\nu\ne0\) in \(\Delta\), and \(y^n=\nu\), then
\[
\frac{\sigma(y)}{y}\in C.
\]

*Proof.* By Lemma 12, \((\sigma(y)/y)^n=1\). Since \(n>0\), Lemma 4 applied to the valuation subring \(C\) gives \(\sigma(y)/y\in C\). \(\square\)

<!-- lean: Formalism.L2.NT.toZModAlgEquiv -->
**Definition 28 (Ring automorphisms as algebra automorphisms).** Let \(g\) be a prime. Every ring automorphism \(\varphi:\overline{\mathbb F}_g\to\overline{\mathbb F}_g\) is also an \(\mathbb F_g\)-algebra automorphism. Define
\[
\operatorname{toZModAlgEquiv}(\varphi)=\varphi
\]
viewed as an element of \(\operatorname{Aut}_{\mathbb F_g}(\overline{\mathbb F}_g)\). This is well-defined because a ring automorphism fixes the image of the prime field \(\mathbb F_g\), hence commutes with the scalar action of \(\mathbb F_g\).
