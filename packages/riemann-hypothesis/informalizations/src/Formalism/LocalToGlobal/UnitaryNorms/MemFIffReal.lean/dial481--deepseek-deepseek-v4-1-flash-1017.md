---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/MemFIffReal.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a ranks datum \(R\), whose underlying frame carries a finite abelian group \(A_R\) of positive order \(n_R\) (written multiplicatively) and the group
\[
G_R=G_0\times A_R,
\qquad
G_0=\mathbb Z^\times\times\mathbb Z^\times,
\]
together with the subgroup
\[
\Psi_R=\{g\in G_R:\text{ the second component of the }G_0\text{-factor of }g\text{ is }1\}.
\]
Let \(\overline{\mathbb Q}\) be the algebraic closure of \(\mathbb Q\). For a host \(H\) over \(R\), let \(E\) be its Galois number field, let \(\gamma_H:\operatorname{Aut}_{\mathbb Q}(E)\to G_R\) be its Galois identification, let \(\varphi_H:E\to\mathbb C\) be its fixed complex embedding, let \(c_H=\gamma_H^{-1}((-1,-1),1)\) be its complex conjugation automorphism on \(E\), let \(d_H\in\mathbb N\) be its quadratic parameter, and let \(a_H\in E\) be its chosen square root of \(-d_H\) (so \(a_H^2=-d_H\) and \(\varphi_H(a_H)=i\sqrt{d_H}\)). For \(g\in G_R\), set \(\sigma_g=\gamma_H^{-1}(g)\), and define \(\mathrm{emb}_H(g)=\varphi_H\circ\sigma_g:E\to\mathbb C\). The field \(E_H^{\mathrm{EQ}}\subset\overline{\mathbb Q}\) is the compositum of the images \(e(E)\) over all \(\mathbb Q\)-algebra embeddings \(e:E\to\overline{\mathbb Q}\). The field \(F_H^{\mathrm Q}\subset\overline{\mathbb Q}\) is the compositum of the images \(e(F_H)\), where \(F_H\subset E\) is the maximal real subfield of \(E\). The field \(K_H^{\mathrm Q}\subset\overline{\mathbb Q}\) is generated over \(\mathbb Q\) by all square roots of \(-d_H\), and \(K_H=\mathbb Q(a_H)\subset E\). For a \(\mathbb Q\)-algebra homomorphism \(\lambda:E_H^{\mathrm{EQ}}\to\overline{\mathbb Q}\) and \(g\in G_R\), say that \(\lambda\) acts as \(g\) if
\[
\lambda(e(x))=e(\sigma_g(x))
\]
for every \(\mathbb Q\)-embedding \(e:E\to\overline{\mathbb Q}\) and every \(x\in E\).

The main results are: every host admits a frame; the range of any frame embedding is exactly \(E_H^{\mathrm{EQ}}\); frames transport the host action to \(E_H^{\mathrm{EQ}}\) and give a unique label \(g\in G_R\) for every \(\mathbb Q\)-algebra homomorphism \(E_H^{\mathrm{EQ}}\to\overline{\mathbb Q}\) acting compatibly; and every global arithmetic datum \(D\) coupling a host with a larger Galois number field and compatible complex embeddings (as in Definition 24) admits a tied host extending the frame to that larger field.

<!-- lean: Formalism.L2.Host.Frame -->
**Definition 1 (Frame).** A frame \(T\) for \(H\) consists of a \(\mathbb Q\)-algebra embedding \(j_T:E\to\overline{\mathbb Q}\) and a ring homomorphism \(\iota_T:\overline{\mathbb Q}\to\mathbb C\) such that
\[
\iota_T(j_T(x))=\varphi_H(x)
\]
for every \(x\in E\).

<!-- lean: Formalism.L2.Host.Frame.range -->
**Theorem 2 (Range of a frame).** For every frame \(T\) for \(H\), the image \(j_T(E)\) is exactly the field \(E_H^{\mathrm{EQ}}\).

<!-- lean: Formalism.L2.Host.Frame.iso -->
**Definition 3 (Frame equivalence).** The frame equivalence \(\Phi_T:E\to E_H^{\mathrm{EQ}}\) is the \(\mathbb Q\)-algebra equivalence defined by \(\Phi_T(x)=j_T(x)\), with codomain restricted to \(E_H^{\mathrm{EQ}}\).

<!-- lean: Formalism.L2.Host.Frame.iso_coe -->
**Lemma 4 (Underlying value of the frame equivalence).** For every \(x\in E\), the element \(\Phi_T(x)\in E_H^{\mathrm{EQ}}\subset\overline{\mathbb Q}\) is equal to \(j_T(x)\).

<!-- lean: Formalism.L2.Host.Frame.galOf -->
**Proposition 5 (Fixing subgroup of the frame range).** Let \(\operatorname{GalOf}(L)\) denote the subgroup of \(\operatorname{Aut}_{\mathbb Q}(\overline{\mathbb Q})\) fixing \(L\) pointwise. Then the fixing subgroup of \(j_T(E)\) equals \(\operatorname{GalOf}(E_H^{\mathrm{EQ}})\). This follows immediately from Theorem 2.

<!-- lean: Formalism.L2.Host.Frame.mem_F -->
**Proposition 6 (Real elements via a frame).** For \(x\in E\), one has \(x\in F_H\) if and only if \(j_T(x)\in F_H^{\mathrm Q}\).

<!-- lean: Formalism.L2.Host.Frame.mem_K -->
**Proposition 7 (Elements of the quadratic field via a frame).** For \(x\in E\), one has \(x\in K_H\) if and only if \(j_T(x)\in K_H^{\mathrm Q}\).

<!-- lean: Formalism.L2.Host.Frame.conj -->
**Proposition 8 (Conjugation under a frame).** For every \(x\in E\),
\[
\iota_T(j_T(c_H x))=\overline{\iota_T(j_T x)},
\]
where the bar denotes complex conjugation. This is the host conjugation axiom applied to the embedding \(\iota_T\circ j_T\).

<!-- lean: Formalism.L2.Host.Frame.mem_F_iff_real -->
**Theorem 9 (Real subfield characterized by real values).** For \(x\in E\), one has \(x\in F_H\) if and only if \(\iota_T(j_T(x))\) is fixed by complex conjugation.

*Proof.* By Proposition 8, \(\iota_T(j_T(c_H x))=\overline{\iota_T(j_T x)}\). If \(x\in F_H\), then \(c_H x=x\), so the value is real. Conversely, if \(\overline{\iota_T(j_T x)}=\iota_T(j_T x)\), then Proposition 8 gives \(\iota_T(j_T(c_H x))=\iota_T(j_T x)\). The maps \(j_T\) and \(\iota_T\) are injective field homomorphisms, hence \(c_H x=x\), so \(x\) lies in the fixed field \(F_H\). \(\square\)

<!-- lean: Formalism.L2.Host.Frame.sqrtMinusD -->
**Theorem 10 (Image of a chosen square root of minus \(d\)).** For the chosen square root \(a_H\in E\) of \(-d_H\), one has
\[
\iota_T(j_T(a_H))=i\sqrt{d_H},
\]
where \(i\) is the imaginary unit and \(\sqrt{d_H}\) is the nonnegative real square root. Indeed, the frame compatibility gives \(\iota_T(j_T(a_H))=\varphi_H(a_H)\), and the host axiom for the complex embedding gives \(\varphi_H(a_H)=i\sqrt{d_H}\).

<!-- lean: Formalism.L2.Host.Frame.carry -->
**Definition 11 (Carried automorphism).** For \(\sigma\in\operatorname{Aut}_{\mathbb Q}(E)\), define \(C_T(\sigma):E_H^{\mathrm{EQ}}\to\overline{\mathbb Q}\) by
\[
C_T(\sigma)(x)=j_T\bigl(\sigma(\Phi_T^{-1}(x))\bigr).
\]
Thus one first applies \(\Phi_T^{-1}\), then \(\sigma\), then \(j_T\). This is a \(\mathbb Q\)-algebra homomorphism.

<!-- lean: Formalism.L2.Host.Frame.carry_iso -->
**Lemma 12 (Carried automorphism on the embedded copy).** For every \(\sigma\in\operatorname{Aut}_{\mathbb Q}(E)\) and every \(x\in E\),
\[
C_T(\sigma)(\Phi_T(x))=j_T(\sigma(x)).
\]

<!-- lean: Formalism.L2.Host.Frame.galE_acts -->
**Proposition 13 (Carried automorphisms realize the host action).** For every \(\sigma\in\operatorname{Aut}_{\mathbb Q}(E)\), the map \(C_T(\sigma)\) acts as \(\gamma_H(\sigma)\). This is exactly the host action axiom for the embedding \(j_T\).

<!-- lean: Formalism.L2.Host.Frame.sQ -->
**Definition 14 (Action map on the host closure).** For \(g\in G_R\), define
\[
s_{T,Q}(g)=C_T(\sigma_g).
\]
Equivalently, \(s_{T,Q}(g)(x)=j_T(\sigma_g(\Phi_T^{-1}(x)))\) for \(x\in E_H^{\mathrm{EQ}}\).

<!-- lean: Formalism.L2.Host.Frame.sQ_acts -->
**Proposition 15 (The action map realizes the given element).** For every \(g\in G_R\), the homomorphism \(s_{T,Q}(g)\) acts as \(g\). This follows from Proposition 13 and \(\gamma_H(\sigma_g)=g\).

<!-- lean: Formalism.L2.Host.Frame.sQ_injective -->
**Theorem 16 (Injectivity of the action map).** The map \(g\mapsto s_{T,Q}(g)\) from \(G_R\) to \(\mathbb Q\)-algebra homomorphisms \(E_H^{\mathrm{EQ}}\to\overline{\mathbb Q}\) is injective.

*Proof.* Suppose \(s_{T,Q}(g)=s_{T,Q}(h)\). For every \(x\in E\), Proposition 15 applied to both \(g\) and \(h\), using the embedding \(j_T\), gives
\[
j_T(\sigma_g x)=s_{T,Q}(g)(j_T x)=s_{T,Q}(h)(j_T x)=j_T(\sigma_h x).
\]
Since \(j_T\) is injective, \(\sigma_g x=\sigma_h x\) for all \(x\), hence \(\sigma_g=\sigma_h\). Applying the injective map \(\gamma_H\) gives \(g=h\). \(\square\)

<!-- lean: Formalism.L2.Host.Frame.label -->
**Theorem 17 (Unique label of a homomorphism).** For every \(\mathbb Q\)-algebra homomorphism \(\lambda:E_H^{\mathrm{EQ}}\to\overline{\mathbb Q}\), there exists a unique \(g\in G_R\) such that \(\lambda\) acts as \(g\).

*Proof.* Let \(\lambda'=\lambda\circ\Phi_T:E\to\overline{\mathbb Q}\). The host's identification of \(E\) with \(E_H^{\mathrm{EQ}}\) along \(\lambda'\) gives an equivalence \(\alpha:E\to E_H^{\mathrm{EQ}}\) whose underlying value at \(x\) is \(\lambda'(x)\). Define \(\sigma=\Phi_T^{-1}\circ\alpha\in\operatorname{Aut}_{\mathbb Q}(E)\). Then for \(x\in E\),
\[
C_T(\sigma)(\Phi_T(x))=j_T(\sigma(x))
=j_T(\Phi_T^{-1}(\alpha(x)))=\alpha(x)=\lambda(\Phi_T(x)).
\]
Thus \(C_T(\sigma)=\lambda\). Set \(g=\gamma_H(\sigma)\). Then \(\lambda=C_T(\sigma)=s_{T,Q}(g)\), so by Proposition 15, \(\lambda\) acts as \(g\). The host supplies uniqueness of the acting label, so this \(g\) is unique. \(\square\)

<!-- lean: Formalism.L2.Host.Frame.emb_eq -->
**Theorem 18 (Formula for the complex embedding).** For every \(g\in G_R\) and \(x\in E\),
\[
\mathrm{emb}_H(g)(x)=\iota_T\bigl(s_{T,Q}(g)(\Phi_T(x))\bigr).
\]

*Proof.* By definition \(s_{T,Q}(g)=C_T(\sigma_g)\). Lemma 12 gives \(s_{T,Q}(g)(\Phi_T(x))=j_T(\sigma_g x)\). Applying \(\iota_T\) and the frame compatibility yields \(\iota_T(j_T(\sigma_g x))=\varphi_H(\sigma_g x)=\mathrm{emb}_H(g)(x)\). \(\square\)

<!-- lean: Formalism.L2.Host.Frame.emb_eq_of_acts -->
**Corollary 19 (Formula for any acting homomorphism).** Let \(\lambda:E_H^{\mathrm{EQ}}\to\overline{\mathbb Q}\) act as \(g\in G_R\). Then for every \(x\in E\),
\[
\mathrm{emb}_H(g)(x)=\iota_T(\lambda(\Phi_T(x))).
\]

*Proof.* Since \(\lambda\) acts as \(g\), evaluating at the embedding \(j_T\) gives \(\lambda(j_T x)=j_T(\sigma_g x)\). Because \(\Phi_T(x)\) has underlying value \(j_T(x)\), we obtain \(\iota_T(\lambda(\Phi_T(x)))=\iota_T(j_T(\sigma_g x))=\varphi_H(\sigma_g x)=\mathrm{emb}_H(g)(x)\). \(\square\)

<!-- lean: Formalism.L2.Host.Frame.sQ_sqrt_d -->
**Theorem 20 (Action on square roots of minus \(d\)).** Let \(g\in G_R\), and let \(x\in E_H^{\mathrm{EQ}}\) satisfy \(x^2=-d_H\) in \(\overline{\mathbb Q}\). Let \(v(g)\in\mathbb Z^\times\) be the second component of the \(G_0\)-factor of \(g\), viewed as an element of \(\overline{\mathbb Q}\). Then
\[
s_{T,Q}(g)(x)=v(g)x.
\]
This follows from Proposition 15 and the host action axiom describing how \(g\) permutes square roots of \(-d_H\).

<!-- lean: Formalism.L2.Host.Frame.exists -->
**Theorem 21 (Existence of frames).** Every host \(H\) admits a frame.

*Proof.* Choose a \(\mathbb Q\)-algebra embedding \(j:E\to\overline{\mathbb Q}\), possible because \(\overline{\mathbb Q}\) is algebraically closed. Since \(\overline{\mathbb Q}\) is algebraic over \(\mathbb Q\), it is algebraic over \(E\) via \(j\). The algebraically closed field \(\mathbb C\) therefore admits an \(E\)-embedding \(\iota:\overline{\mathbb Q}\to\mathbb C\) extending \(\varphi_H:E\to\mathbb C\). Then \(\iota(j(x))=\varphi_H(x)\) for all \(x\in E\), so \((j,\iota)\) is a frame. \(\square\)

<!-- lean: Formalism.L2.Host.realPl -->
**Definition 22 (Real place induced by a host element).** For \(g\in\Psi_R\), let \(\mathrm{realPl}_H(g)\) be the infinite place of \(F_H\) represented by the embedding \(F_H\hookrightarrow E\xrightarrow{\mathrm{emb}_H(g)}\mathbb C\).

<!-- lean: Formalism.L2.Host.RealPlBij -->
**Definition 23 (Real-place bijectivity condition).** The proposition \(\mathrm{RealPlBij}(H)\) states that the map
\[
g\mapsto \mathrm{realPl}_H(g)
\]
is a bijection from \(\Psi_R\) onto the set of infinite places of \(F_H\). This is a condition on \(H\); it is not proved in the present module.

<!-- lean: Formalism.L2.Host.HostTied -->
**Definition 24 (Tied host).** Let \(D\) be a global \(D7\)-datum, which supplies a ranks datum \(R_D\), a host \(H_D\) over \(R_D\) with number field \(E_D\) and fixed complex embedding \(\varphi_{0,D}:E_D\to\mathbb C\), a totally complex Galois number field \(L\) with a complex embedding \(\mathrm{emb}_L:L\to\mathbb C\), and a ring homomorphism \(\mathrm{emb}_{E,L}:E_D\to L\) such that
\[
\mathrm{emb}_L\circ\mathrm{emb}_{E,L}=\varphi_{0,D}.
\]
A tied host \(U\) over \(D\) consists of a frame \(T_U\) for \(H_D\), a ring homomorphism \(j_{L,U}:L\to\overline{\mathbb Q}\), and the compatibility
\[
\iota_{T_U}(j_{L,U}(y))=\mathrm{emb}_L(y)
\]
for every \(y\in L\).

<!-- lean: Formalism.L2.Host.HostTied.embE -->
**Proposition 25 (Compatibility on the host field).** For every \(x\in E_D\),
\[
j_{L,U}(\mathrm{emb}_{E,L}(x))=j_{T_U}(x).
\]

*Proof.* Apply the injective map \(\iota_{T_U}\). By the tied-host compatibility and the defining identity \(\mathrm{emb}_L\circ\mathrm{emb}_{E,L}=\varphi_{0,D}\),
\[
\iota_{T_U}(j_{L,U}(\mathrm{emb}_{E,L}(x)))
=\mathrm{emb}_L(\mathrm{emb}_{E,L}(x))
=\varphi_{0,D}(x)
=\iota_{T_U}(j_{T_U}(x)).
\]
Injectivity of \(\iota_{T_U}\) gives the claim. \(\square\)

<!-- lean: Formalism.L2.Host.HostTied.LLQ -->
**Definition 26 (Field generated by the extended embedding).** Let \(L_U\) be the image \(j_{L,U}(L)\subset\overline{\mathbb Q}\), regarded as an intermediate field of \(\overline{\mathbb Q}/\mathbb Q\).

<!-- lean: Formalism.L2.Host.HostTied.EQ_le_LLQ -->
**Theorem 27 (Containment of the host closure).** One has
\[
E_D^{\mathrm{EQ}}\le L_U.
\]

*Proof.* Let \(y\in E_D^{\mathrm{EQ}}\). By Theorem 2 applied to the frame \(T_U\), the element \(y\) lies in \(j_{T_U}(E_D)\), say \(y=j_{T_U}(x)\). Proposition 25 gives \(y=j_{L,U}(\mathrm{emb}_{E,L}(x))\), so \(y\in L_U\). \(\square\)

<!-- lean: Formalism.L2.Host.HostTied.exists -->
**Theorem 28 (Existence of tied hosts).** Every \(D7\)-datum \(D\) admits a tied host.

*Proof.* Choose a \(\mathbb Q\)-algebra embedding \(j_L:L\to\overline{\mathbb Q}\). Since \(\overline{\mathbb Q}\) is algebraic over \(L\) via \(j_L\) and \(\mathbb C\) is algebraically closed, there is an \(L\)-embedding \(\iota:\overline{\mathbb Q}\to\mathbb C\) extending \(\mathrm{emb}_L:L\to\mathbb C\). Define \(j_T=j_L\circ\mathrm{emb}_{E,L}:E_D\to\overline{\mathbb Q}\); this is a \(\mathbb Q\)-algebra embedding. For \(x\in E_D\),
\[
\iota(j_T(x))=\mathrm{emb}_L(\mathrm{emb}_{E,L}(x))=\varphi_{0,D}(x),
\]
so \((j_T,\iota)\) is a frame for \(H_D\). Together with \(j_L\), this frame satisfies the tied-host compatibility, hence gives a tied host over \(D\). \(\square\)
