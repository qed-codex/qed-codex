---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/LocalAlgebraInertPrime.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is the local inertness statement for a height-one prime of a number field, proved by transferring twisted unitary and level subgroups across a ring equivalence. The central mechanism is elementary: a ring equivalence compatible with endomorphisms preserves the twisted unitary condition; conjugation by an integral matrix satisfying an anti-unitary relation converts the identity form to the anti-diagonal form; integrality of entries is preserved under the equivalence; and the level subgroup is carried onto the integral subgroup.

Throughout, for a finite index set \(I\) and a commutative ring \(R\), write \(GL_I(R)\) for the group of invertible \(I\times I\) matrices over \(R\). For a ring homomorphism \(f:R\to S\), let \(f_*:GL_I(R)\to GL_I(S)\) be entrywise application of \(f\). For an endomorphism \(\sigma\) of \(R\) and a matrix \(C\), write \(C^{\sigma,\top}\) for the transpose of the entrywise \(\sigma\)-image:
\[
(C^{\sigma,\top})_{ij}=\sigma(C_{ji}).
\]
For a matrix \(J\) over \(R\), define the twisted unitary subgroup
\[
\mathcal U_\sigma(J)=\{\,g\in GL_I(R): (g^{\sigma,\top})Jg=J\,\}.
\]
This is indeed a subgroup. When \(J\) is the identity matrix, the condition is \((g^{\sigma,\top})g=1\). For a natural number \(m\), let \(J_0^{(m)}\) be the \(m\times m\) matrix whose \((i,j)\)-entry is \(1\) when \(i+j+1=m\) and \(0\) otherwise; this is the anti-diagonal matrix. If \(K\) is a field with a valuation in \(\mathbb Z\cup\{\infty\}\), write \(\mathcal O_K\) for its valuation ring, and put
\[
G_\sigma^{(m)}=\mathcal U_\sigma(J_0^{(m)}),
\qquad
\mathcal K_\sigma^{(m)}=G_\sigma^{(m)}\cap \operatorname{im}\bigl(GL_m(\mathcal O_K)\to GL_m(K)\bigr).
\]
For a subring \(T\subseteq A\), the image of \(GL_I(T)\to GL_I(A)\) consists exactly of invertible matrices whose entries and inverse entries all lie in \(T\); this criterion will be used below. For an \(R\)-algebra \(A\), an endomorphism \(\sigma\) of \(A\), a matrix \(J\), and an \(R\)-submodule \(\Lambda\subseteq A^I\), define the level subgroup
\[
\operatorname{Level}_\sigma(J,\Lambda)
=
\mathcal U_\sigma(J)\cap \operatorname{Stab}_{GL_I(A)}(\Lambda),
\]
where the stabilizer consists of those \(g\) with \(g\Lambda=\Lambda\), equivalently with \(x\in\Lambda\) if and only if \(gx\in\Lambda\) for every \(x\in A^I\).

<!-- lean: Formalism.UG.P.gLoc_bc_coe -->
**Lemma 1 (Entrywise formula for the induced map on general linear groups).**  
Let \(f:R\to S\) be a ring homomorphism and let \(g\in GL_I(R)\). Then the underlying matrix of \(f_*(g)\) is the entrywise \(f\)-image of \(g\). This is immediate from the definition of entrywise application.

<!-- lean: Formalism.UG.P.gLoc_bc_symm -->
**Lemma 2 (Inverse of the induced map).**  
Let \(\eta:R\to S\) be a ring equivalence and let \(h\in GL_I(S)\). Then
\[
\eta_*\bigl((\eta^{-1})_*(h)\bigr)=h,
\]
where \((\eta^{-1})_*\) is applied first and \(\eta_*\) second. Indeed, on entries this says \(\eta(\eta^{-1}(h_{ij}))=h_{ij}\), using \(\eta\circ\eta^{-1}=\mathrm{id}\).

<!-- lean: Formalism.UG.P.gLoc_bc_inj -->
**Lemma 3 (Injectivity of the induced map).**  
Let \(\eta:R\to S\) be a ring equivalence. Then \(\eta_*:GL_I(R)\to GL_I(S)\) is injective. If two matrices have equal entrywise \(\eta\)-images, then their entries are equal because \(\eta\) is injective.

<!-- lean: Formalism.UG.P.gLoc_mem_one_iff -->
**Lemma 4 (Transfer of the twisted unitary condition).**  
Let \(\alpha:R\to R\) and \(\beta:S\to S\) be ring endomorphisms, and let \(\eta:R\to S\) be a ring equivalence satisfying
\[
\eta(\alpha(x))=\beta(\eta(x))
\]
for all \(x\in R\). For every \(g\in GL_I(R)\),
\[
g\in\mathcal U_\alpha(1)
\quad\Longleftrightarrow\quad
\eta_*(g)\in\mathcal U_\beta(1).
\]
Indeed, the compatibility hypothesis gives
\[
\eta_*\bigl(g^{\alpha,\top}\bigr)=\bigl(\eta_*(g)\bigr)^{\beta,\top},
\]
and \(\eta_*\) is an injective ring homomorphism on matrices. Thus the condition
\((g^{\alpha,\top})g=1\) is equivalent to
\(\bigl(\eta_*(g)\bigr)^{\beta,\top}\eta_*(g)=1\), with injectivity of \(\eta_*\) giving the reverse implication.

<!-- lean: Formalism.UG.P.gLoc_conj_iff -->
**Lemma 5 (Conjugation of the twisted unitary subgroup).**  
Let \(\beta:S\to S\) be a ring endomorphism, let \(J\) be an \(I\times I\) matrix over \(S\), and let \(Q\in GL_I(S)\) satisfy
\[
Q^{\beta,\top}Q=J.
\]
Then for every \(g\in GL_I(S)\),
\[
g\in\mathcal U_\beta(1)
\quad\Longleftrightarrow\quad
Q^{-1}gQ\in\mathcal U_\beta(J).
\]
Set \(h=Q^{-1}gQ\). Since
\[
(h^{\beta,\top})Jh
=
Q^{\beta,\top}\bigl(g^{\beta,\top}g\bigr)Q,
\]
the condition \((h^{\beta,\top})Jh=J\) is equivalent to
\[
Q^{\beta,\top}\bigl(g^{\beta,\top}g\bigr)Q=Q^{\beta,\top}Q.
\]
Both \(Q\) and \(Q^{\beta,\top}\) are invertible, so cancellation gives
\(g^{\beta,\top}g=1\), which is exactly \(g\in\mathcal U_\beta(1)\).

<!-- lean: Formalism.UG.P.gLoc_range_subtype -->
**Lemma 6 (Range of a subring inclusion).**  
Let \(T_0\subseteq R\) be a subring and let \(x\in R\). Then \(x\) lies in the image of the inclusion \(T_0\hookrightarrow R\) if and only if \(x\in T_0\). This is immediate from the definition of the inclusion map.

<!-- lean: Formalism.UG.P.gLoc_int_iff -->
**Lemma 7 (Transfer of integral points).**  
Let \(\eta:R\to S\) be a ring equivalence, let \(T_0\subseteq R\) and \(O_0\subseteq S\) be subrings, and assume
\[
x\in T_0 \quad\Longleftrightarrow\quad \eta(x)\in O_0
\]
for every \(x\in R\). Then for every \(g\in GL_I(R)\),
\[
g\in \operatorname{im}\bigl(GL_I(T_0)\to GL_I(R)\bigr)
\quad\Longleftrightarrow\quad
\eta_*(g)\in \operatorname{im}\bigl(GL_I(O_0)\to GL_I(S)\bigr).
\]
For a subring \(S_0\subseteq B\), a matrix \(u\in GL_I(B)\) lies in the image of \(GL_I(S_0)\to GL_I(B)\) exactly when all entries of \(u\) and of \(u^{-1}\) lie in \(S_0\). Applying this criterion to \(g\), then applying the entrywise equivalence \(\eta\), and using \(\eta(x)\in O_0\Leftrightarrow x\in T_0\), gives the stated equivalence. The inverse is carried to the inverse because \(\eta\) is a ring homomorphism.

<!-- lean: Formalism.UG.P.gLoc_conj_mem -->
**Lemma 8 (Conjugation within a subgroup).**  
Let \(\Gamma\) be a group, let \(M\subseteq \Gamma\) be a subgroup, let \(W\in M\), and let \(\gamma\in\Gamma\). Then
\[
\gamma\in M \quad\Longleftrightarrow\quad W^{-1}\gamma W\in M.
\]
If \(\gamma\in M\), then \(W^{-1}\gamma W\) is a product of elements of \(M\). Conversely, if \(W^{-1}\gamma W\in M\), then
\[
\gamma=W(W^{-1}\gamma W)W^{-1},
\]
and all factors on the right lie in \(M\).

Now let \(A\) be a commutative ring, let \(K\) be a field, let \(m\) be a natural number, and let \(e:A\to K\) be a ring equivalence. Let \(\sigma_A:A\to A\) and \(\sigma_K:K\to K\) be endomorphisms satisfying
\[
e(\sigma_A(x))=\sigma_K(e(x))
\]
for all \(x\in A\). Let \(P\in GL_m(K)\) satisfy
\[
P^{\sigma_K,\top}P=J_0^{(m)}.
\]
Let \(H\subseteq GL_m(A)\) be a subgroup with
\[
H=\mathcal U_{\sigma_A}(1).
\]

<!-- lean: Formalism.UG.P.gLoc_hom -->
**Definition (Twisted local map).**  
Define
\[
\Phi:H\to G_{\sigma_K}^{(m)},
\qquad
\Phi(x)=P^{-1}e_*(x)P,
\]
where \(P^{-1}\) is multiplied on the left and \(P\) on the right. This is a group homomorphism. For \(x\in H\), the hypothesis \(H=\mathcal U_{\sigma_A}(1)\) gives \(x\in\mathcal U_{\sigma_A}(1)\). Lemma 4, using the compatibility of \(e\) with \(\sigma_A\) and \(\sigma_K\), gives \(e_*(x)\in\mathcal U_{\sigma_K}(1)\). Lemma 5, using \(P^{\sigma_K,\top}P=J_0^{(m)}\), then gives
\[
P^{-1}e_*(x)P\in\mathcal U_{\sigma_K}(J_0^{(m)})=G_{\sigma_K}^{(m)}.
\]
Thus \(\Phi\) is well defined. It preserves the identity because \(e_*(1)=1\) and \(P^{-1}P=1\). It preserves multiplication because \(e_*\) is a homomorphism and conjugation is a homomorphism:
\[
\Phi(xy)=P^{-1}e_*(x)e_*(y)P
=
(P^{-1}e_*(x)P)(P^{-1}e_*(y)P).
\]

<!-- lean: Formalism.UG.P.gLoc_hom_apply -->
**Lemma 9 (Value of the twisted local map).**  
Let \(K\) be equipped with a valuation in \(\mathbb Z\cup\{\infty\}\), and let the data be as above. For every \(x\in H\), the underlying matrix of \(\Phi(x)\) is
\[
P^{-1}e_*(x)P.
\]
This is the defining formula for \(\Phi\).

<!-- lean: Formalism.UG.P.gLoc_hom_bij -->
**Theorem 10 (Bijectivity of the twisted local map).**  
With \(K\) a field equipped with a valuation in \(\mathbb Z\cup\{\infty\}\), and with the data above, the map \(\Phi:H\to G_{\sigma_K}^{(m)}\) is bijective.

For injectivity, suppose \(\Phi(x)=\Phi(y)\). Multiplying on the left by \(P\) and on the right by \(P^{-1}\) gives \(e_*(x)=e_*(y)\). Lemma 3, using that \(e\) is a ring equivalence, gives \(x=y\).

For surjectivity, let \(y\in G_{\sigma_K}^{(m)}\), and set
\[
z=(e^{-1})_*\bigl(PyP^{-1}\bigr)\in GL_m(A).
\]
Lemma 2 gives \(e_*(z)=PyP^{-1}\). Since \(y\in\mathcal U_{\sigma_K}(J_0^{(m)})\), Lemma 5 applied to \(g=PyP^{-1}\) shows that \(PyP^{-1}\in\mathcal U_{\sigma_K}(1)\). Lemma 4 then gives \(z\in\mathcal U_{\sigma_A}(1)=H\). Finally,
\[
\Phi(z)=P^{-1}e_*(z)P
=
P^{-1}(PyP^{-1})P=y.
\]
Thus \(\Phi\) is surjective.

<!-- lean: Formalism.UG.P.gLoc_level -->
**Theorem 11 (Level subgroups under the twisted local map).**  
Let \(A\) be a commutative ring, let \(K\) be a field with a valuation in \(\mathbb Z\cup\{\infty\}\), let \(e:A\to K\) be a ring equivalence, and let \(T\subseteq A\) be a subring satisfying
\[
x\in T \quad\Longleftrightarrow\quad e(x)\in\mathcal O_K
\]
for every \(x\in A\). Let \(P\in GL_m(K)\) lie in the image of \(GL_m(\mathcal O_K)\to GL_m(K)\). Let \(H,H_{\mathrm{lev}}\subseteq GL_m(A)\) be subgroups such that
\[
g\in H_{\mathrm{lev}}
\quad\Longleftrightarrow\quad
g\in H
\ \text{and}\
g\in\operatorname{im}\bigl(GL_m(T)\to GL_m(A)\bigr).
\]
Let \(\Phi:H\to G_{\sigma_K}^{(m)}\) be a group isomorphism satisfying
\[
\Phi(x)=P^{-1}e_*(x)P
\]
for every \(x\in H\). Then
\[
\Phi\bigl(H_{\mathrm{lev}}\cap H\bigr)=\mathcal K_{\sigma_K}^{(m)},
\]
where \(H_{\mathrm{lev}}\cap H\) is viewed as a subgroup of \(H\).

For the inclusion “\(\subseteq\)”, take \(x\in H_{\mathrm{lev}}\cap H\). Then \(x\in H\) and \(x\in\operatorname{im}(GL_m(T)\to GL_m(A))\). By Lemma 7 and the hypothesis \(e(T)=\mathcal O_K\), we have \(e_*(x)\in\operatorname{im}(GL_m(\mathcal O_K)\to GL_m(K))\). Since \(P\) lies in this same image, Lemma 8 shows that
\[
\Phi(x)=P^{-1}e_*(x)P
\]
also lies in \(\operatorname{im}(GL_m(\mathcal O_K)\to GL_m(K))\). Also \(\Phi(x)\in G_{\sigma_K}^{(m)}\), so \(\Phi(x)\in\mathcal K_{\sigma_K}^{(m)}\).

For the reverse inclusion, take \(y\in\mathcal K_{\sigma_K}^{(m)}\). Since \(\Phi\) is bijective, write \(y=\Phi(x)\) for some \(x\in H\). Then \(y\in G_{\sigma_K}^{(m)}\) and \(y\in\operatorname{im}(GL_m(\mathcal O_K)\to GL_m(K))\). The formula gives \(y=P^{-1}e_*(x)P\). Since \(P\) lies in the integral image, Lemma 8 gives \(e_*(x)\in\operatorname{im}(GL_m(\mathcal O_K)\to GL_m(K))\). Lemma 7 and \(e(T)=\mathcal O_K\) then give \(x\in\operatorname{im}(GL_m(T)\to GL_m(A))\). Together with \(x\in H\), this shows \(x\in H_{\mathrm{lev}}\cap H\), so \(y=\Phi(x)\) lies in the image.

<!-- lean: Formalism.UG.P.gLoc_main -->
**Theorem 12 (Local transfer of twisted unitary and level subgroups).**  
Let \(A\) be a commutative ring, let \(K\) be a field with a valuation in \(\mathbb Z\cup\{\infty\}\), and let \(m\) be a natural number. Let \(\sigma_A:A\to A\), \(\sigma_K:K\to K\), and \(e:A\to K\) satisfy the compatibility
\[
e(\sigma_A(x))=\sigma_K(e(x))
\]
for all \(x\in A\). Let \(T\subseteq A\) be a subring with
\[
x\in T \quad\Longleftrightarrow\quad e(x)\in\mathcal O_K
\]
for all \(x\in A\). Let \(P\in GL_m(K)\) lie in \(\operatorname{im}(GL_m(\mathcal O_K)\to GL_m(K))\) and satisfy
\[
P^{\sigma_K,\top}P=J_0^{(m)}.
\]
Let \(H,H_{\mathrm{lev}}\subseteq GL_m(A)\) be subgroups such that
\[
H=\mathcal U_{\sigma_A}(1),
\qquad
g\in H_{\mathrm{lev}}
\Longleftrightarrow
g\in H
\ \text{and}\
g\in\operatorname{im}\bigl(GL_m(T)\to GL_m(A)\bigr).
\]
Then there exists a group isomorphism
\[
\Phi:H\to G_{\sigma_K}^{(m)}
\]
such that
\[
\Phi(x)=P^{-1}e_*(x)P
\]
for every \(x\in H\), and such that
\[
\Phi(H_{\mathrm{lev}}\cap H)=\mathcal K_{\sigma_K}^{(m)}.
\]
Indeed, the twisted local map is a group homomorphism by definition, Theorem 10 makes it bijective, and Theorem 11 identifies the image of the level subgroup.

Now we state the local inertness assertion. Let \(F\) and \(E\) be number fields with \(E\) an \(F\)-algebra, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(n\) be a natural number, and let \(v\) be a height-one prime of the ring of integers \(\mathcal O_F\). Write \(F_v\) for the adic completion, \(\mathcal O_{F,v}\) for its valuation ring, and \(\mathcal O_E\) for the ring of integers of \(E\). Let
\[
\sigma_v=\sigma\otimes \mathrm{id}_{F_v}
\]
be the endomorphism of \(E\otimes_F F_v\) induced by \(\sigma\) on \(E\) and the identity on \(F_v\). Let \(T_v\) be the subring of \(E\otimes_F F_v\) generated by \(\mathcal O_E\otimes 1\) and \(1\otimes \mathcal O_{F,v}\), and let \(\Lambda_v=T_v^n\). Define
\[
U_{\sigma,v}=\mathcal U_{\sigma_v}(1)\subseteq GL_n(E\otimes_F F_v),
\qquad
L_{\sigma,v}=U_{\sigma,v}\cap \operatorname{Stab}_{GL_n(E\otimes_F F_v)}(\Lambda_v).
\]
Let \(L\) be a complete field with a valuation in \(\mathbb Z\cup\{\infty\}\), let
\[
\epsilon:E\otimes_F F_v\to L
\]
be a ring equivalence, and let \(\sigma_w:L\to L\) be a ring endomorphism. Define
\[
G_{\sigma_w}=\mathcal U_{\sigma_w}(J_0^{(n)})\subseteq GL_n(L),
\qquad
\mathcal K_{\sigma_w}=G_{\sigma_w}\cap \operatorname{im}\bigl(GL_n(\mathcal O_L)\to GL_n(L)\bigr).
\]
Local inertness asserts that, given a matrix \(\Pi\in GL_n(L)\), if

1. \(\epsilon(\sigma_v(x))=\sigma_w(\epsilon(x))\) for every \(x\in E\otimes_F F_v\),
2. \(x\in T_v\) if and only if \(\epsilon(x)\in\mathcal O_L\), for every \(x\in E\otimes_F F_v\),
3. \(\Pi\in \operatorname{im}(GL_n(\mathcal O_L)\to GL_n(L))\),
4. \(\Pi^{\sigma_w,\top}\Pi=J_0^{(n)}\),

then there exists a group isomorphism
\[
\Psi:U_{\sigma,v}\to G_{\sigma_w}
\]
such that
\[
\Psi(x)=\Pi^{-1}\epsilon_*(x)\Pi
\]
for every \(x\in U_{\sigma,v}\), and such that
\[
\Psi(L_{\sigma,v})=\mathcal K_{\sigma_w}.
\]

<!-- lean: Formalism.UG.P.local_algebra_inert_prime -->
**Theorem 13 (Local inertness at a prime).**  
Local inertness holds. Given the data above, set
\[
A=E\otimes_F F_v,
\qquad
K=L,
\qquad
m=n,
\qquad
\sigma_A=\sigma_v,
\qquad
\sigma_K=\sigma_w,
\qquad
e=\epsilon,
\qquad
T=T_v,
\qquad
P=\Pi,
\qquad
H=U_{\sigma,v},
\qquad
H_{\mathrm{lev}}=L_{\sigma,v}.
\]
The equality \(H=\mathcal U_{\sigma_A}(1)\) is exactly the definition of \(U_{\sigma,v}\), because the identity matrix mapped through \(E\hookrightarrow E\otimes_F F_v\) is again the identity matrix. The equality describing \(H_{\mathrm{lev}}\) follows because the stabilizer of the standard lattice \(T_v^n\) is precisely the set of invertible matrices with entries and inverse entries in \(T_v\), equivalently the image of \(GL_n(T_v)\to GL_n(E\otimes_F F_v)\). The hypotheses (1)–(4) above are exactly the hypotheses of Theorem 12. Applying that theorem produces the required group isomorphism \(\Psi:U_{\sigma,v}\to G_{\sigma_w}\), with the stated formula and the stated identification of the level subgroup with \(\mathcal K_{\sigma_w}\).
