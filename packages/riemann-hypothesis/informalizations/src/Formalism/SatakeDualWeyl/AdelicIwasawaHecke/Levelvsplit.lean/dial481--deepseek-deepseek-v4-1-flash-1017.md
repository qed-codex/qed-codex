---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Levelvsplit.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the level subgroup splitting theorem: after a completed tensor product is split into two factors, a unitary matrix lies in the level subgroup, meaning it preserves a standard lattice, exactly when its first projection is integral. The proof reduces this statement to elementary matrix facts about induced maps on general linear groups, unitary relations under a product decomposition, and a one-sided inverse calculation.

Throughout, for a commutative ring \(R_0\) and a finite index set \(I_0\), let \(\operatorname{GL}_{I_0}(R_0)\) denote the group of invertible \(I_0\times I_0\) matrices over \(R_0\). For a ring homomorphism \(f_0:R_0\to S_0\), let \(B_{f_0}:\operatorname{GL}_{I_0}(R_0)\to \operatorname{GL}_{I_0}(S_0)\) be the induced map that applies \(f_0\) entrywise to matrices. The identity matrix is denoted by \(1\), and transpose by \({}^T\).

<!-- lean: Formalism.UG.P.levelvsplit_coe_bc -->
**Lemma 1 (Entrywise form of the induced map on general linear groups).** Let \(R_0,S_0\) be commutative rings, let \(I_0\) be finite, and let \(f_0:R_0\to S_0\) be a ring homomorphism. For every \(u_0\in \operatorname{GL}_{I_0}(R_0)\), the underlying matrix of \(B_{f_0}(u_0)\) is obtained from the underlying matrix of \(u_0\) by applying \(f_0\) entrywise.

This is immediate from the definition of the induced map: the entries of \(B_{f_0}(u_0)\) are \(f_0((u_0)_{ij})\).

<!-- lean: Formalism.UG.P.levelvsplit_mem_range_iff -->
**Lemma 2 (Image criterion for the induced map on general linear groups).** Let \(f_0:R_0\to S_0\) be an injective ring homomorphism, and let \(g_0\in \operatorname{GL}_{I_0}(S_0)\). Then \(g_0\) lies in the image of \(B_{f_0}\) if and only if every entry of \(g_0\) and every entry of \(g_0^{-1}\) lies in the image of \(f_0\).

For the forward direction, if \(g_0=B_{f_0}(u_0)\), then the entries of \(g_0\) are images under \(f_0\) of the entries of \(u_0\), while the entries of \(g_0^{-1}\) are images under \(f_0\) of the entries of \(u_0^{-1}\), because \(B_{f_0}\) is a group homomorphism.

For the reverse direction, choose matrices \(M,N\) over \(R_0\) whose entries map to those of \(g_0\) and \(g_0^{-1}\), respectively. Since \(f_0\) is injective, the entrywise map on matrices is injective. The identities \(g_0g_0^{-1}=1\) and \(g_0^{-1}g_0=1\) therefore lift to \(MN=1\) and \(NM=1\). Thus \(M\) is a unit matrix over \(R_0\), and its image under \(B_{f_0}\) is \(g_0\). Injectivity of \(f_0\) is used precisely to perform these lifts.

<!-- lean: Formalism.UG.P.levelvsplit_unitary -->
**Lemma 3 (Unitary relation after splitting a ring into two factors).** Let \(B,K\) be commutative rings, let \(I\) be finite, let \(\tau:B\to B\) be a ring endomorphism, and let \(\psi:B\to K\times K\) be a ring isomorphism. Let \(\operatorname{sw}:K\times K\to K\times K\) be the swap map \(\operatorname{sw}(x,y)=(y,x)\). Assume that for every \(x\in B\),
\[
\psi(\tau(x))=\operatorname{sw}(\psi(x)).
\]
For a matrix \(J\in M_{I}(B)\), let
\[
U(\tau,J)=\left\{h\in \operatorname{GL}_{I}(B):(\tau(h))^T J h=J\right\},
\]
where \(\tau(h)\) means the matrix obtained by applying \(\tau\) entrywise. Let \(f=\pi_1\circ \psi\) and \(s=\pi_2\circ \psi\), where \(\pi_1,\pi_2\) are the two projections. If \(h\in U(\tau,J)\), then
\[
s(h)^T f(J) f(h)=f(J).
\]

Starting from the defining relation \((\tau(h))^T J h=J\), apply the ring homomorphism \(f\) entrywise to both sides. The assumed intertwining law gives \(f(\tau(h))=s(h)\), and the left side becomes \(s(h)^T f(J) f(h)\), while the right side is \(f(J)\).

<!-- lean: Formalism.UG.P.levelvsplit_solve -->
**Lemma 4 (Solving a matrix relation with one-sided inverses).** Let \(L\) be a commutative ring, let \(I\) be finite, and let \(A,A^\sharp,P_1,P_1^\sharp,P_2\in M_{I}(L)\). Assume
\[
A A^\sharp=1,\qquad P_1P_1^\sharp=1,\qquad P_2^T A P_1=A.
\]
Then
\[
P_2=(A P_1^\sharp A^\sharp)^T.
\]

Multiplying \(P_2^T A P_1=A\) on the right by \(P_1^\sharp\) and using \(P_1P_1^\sharp=1\) gives
\[
P_2^T A=A P_1^\sharp.
\]
Multiplying this on the right by \(A^\sharp\) and using \(A A^\sharp=1\) gives
\[
P_2^T=A P_1^\sharp A^\sharp.
\]
Taking transposes yields the claim. Only the stated one-sided inverse identities are used.

<!-- lean: Formalism.UG.P.levelvsplit_int_mul -->
**Lemma 5 (Closure of subring-valued matrices under multiplication).** Let \(L\) be a commutative ring, let \(I\) be finite, and let \(O\) be a subring of \(L\). If all entries of \(M\in M_{I}(L)\) and all entries of \(N\in M_{I}(L)\) lie in \(O\), then all entries of \(M N\) lie in \(O\).

Indeed,
\[
(M N)_{ij}=\sum_{k\in I}M_{ik}N_{kj}.
\]
Each product lies in \(O\) because \(O\) is closed under multiplication, and the finite sum lies in \(O\) because \(O\) is closed under addition.

For the final theorem, let \(F,E\) be number fields with an \(F\)-algebra structure on \(E\). Let \(I\) be a finite index set. Let \(\sigma\in \operatorname{End}_F(E)\) be an \(F\)-algebra endomorphism, let \(J\in M_I(E)\), and let \(v\) be a height-one prime of the ring of integers of \(F\). Let \(C=F_v\) be the \(v\)-adic completion of \(F\), and let \(O=\mathcal O_{F_v}\subseteq C\) be its valuation ring. Let
\[
W=E\otimes_F C.
\]
Let \(\mathcal O_E\) be the image in \(E\) of the ring of integers of \(E\). Let \(T\) be the subring of \(W\) generated by all \(x\otimes 1\) with \(x\in\mathcal O_E\) and all \(1\otimes y\) with \(y\in O\). Let \(\iota:E\to W\) be the map \(\iota(e)=e\otimes 1\), and for a matrix \(J\) over \(E\) write \(J_W=(\iota(J_{ij}))\). Let
\[
\sigma_C:W\to W,\qquad \sigma_C(x\otimes y)=\sigma(x)\otimes y.
\]
Let \(U(\sigma_C,J_W)\) be the subgroup of \(\operatorname{GL}_I(W)\) defined by
\[
U(\sigma_C,J_W)=\left\{g\in \operatorname{GL}_I(W):(\sigma_C(g))^T J_W g=J_W\right\},
\]
where \(\sigma_C(g)\) is entrywise. Let
\[
\mathcal K_I(O)=B_{\iota_O}(\operatorname{GL}_I(O)),
\]
where \(\iota_O:O\to C\) is the inclusion. By Lemma 2, this is equivalently the subgroup of \(\operatorname{GL}_I(C)\) whose matrix entries and inverse-matrix entries all lie in \(O\). Finally, let \(T^I\) denote the standard lattice of vectors in \(W^I\) all of whose coordinates lie in \(T\), and let \(\operatorname{Stab}(T^I)\) be its stabilizer in \(\operatorname{GL}_I(W)\). Define
\[
K_v(\sigma,J)=U(\sigma_C,J_W)\cap \operatorname{Stab}(T^I).
\]

<!-- lean: Formalism.UG.P.level_subgroup_split -->
**Theorem 6 (Level subgroup splitting).** In the notation above, let \(\varphi:W\to C\times C\) be a ring isomorphism. Assume:

1. For every \(x\in W\),
\[
\varphi(\sigma_C(x))=\operatorname{sw}(\varphi(x)),
\]
where \(\operatorname{sw}:C\times C\to C\times C\) is the swap map.

2. For every \(x\in W\), \(x\in T\) if and only if both components of \(\varphi(x)\) lie in \(O\).

3. There exists \(u\in \mathcal K_I(O)\) such that
\[
u_{ij}=\pi_1(\varphi(J_{ij}\otimes 1))
\]
for all \(i,j\in I\), where \(\pi_1\) is the first projection from \(C\times C\).

Then for every \(g\in \operatorname{GL}_I(W)\) with \(g\in U(\sigma_C,J_W)\), one has
\[
g\in K_v(\sigma,J)
\iff
B_{\pi_1\circ\varphi}(g)\in \mathcal K_I(O).
\]

Let \(f=\pi_1\circ\varphi\) and \(s=\pi_2\circ\varphi\), where \(\pi_2\) is the second projection. Since \(g\in U(\sigma_C,J_W)\) and \(K_v(\sigma,J)\) is the intersection of \(U(\sigma_C,J_W)\) with the stabilizer of \(T^I\), the condition \(g\in K_v(\sigma,J)\) is equivalent to \(g\in \operatorname{Stab}(T^I)\).

Because the inclusion \(T\hookrightarrow W\) is injective, the standard-lattice stabilizer criterion says that \(g\) stabilizes \(T^I\) if and only if all entries of \(g\) and all entries of \(g^{-1}\) lie in \(T\). By hypothesis 2, this is equivalent to saying that all entries of \(f(g),s(g),f(g^{-1}),s(g^{-1})\) lie in \(O\).

On the other hand, by Lemma 2 applied to the injective inclusion \(O\hookrightarrow C\), the condition \(B_f(g)\in \mathcal K_I(O)\) is equivalent to saying that all entries of \(f(g)\) and \(f(g^{-1})\) lie in \(O\). Thus it remains to show that, under the unitary hypothesis on \(g\), the integrality of \(f(g)\) and \(f(g^{-1})\) is equivalent to the integrality of all four matrices \(f(g),s(g),f(g^{-1}),s(g^{-1})\).

Choose \(u\in \mathcal K_I(O)\) as in hypothesis 3. Then \(u=f(J_W)\), and by Lemma 2 both \(u\) and \(u^{-1}\) have all entries in \(O\). Since \(g\in U(\sigma_C,J_W)\) and \(g^{-1}\in U(\sigma_C,J_W)\), Lemma 3 applies to both \(g\) and \(g^{-1}\). Using hypothesis 1 and \(f(J_W)=u\), we obtain
\[
s(g)^T u f(g)=u,
\qquad
s(g^{-1})^T u f(g^{-1})=u.
\]

Suppose first that all entries of \(f(g)\) and \(f(g^{-1})\) lie in \(O\). Apply Lemma 4 with
\[
A=u,\qquad A^\sharp=u^{-1},\qquad P_1=f(g),\qquad P_1^\sharp=f(g^{-1}),\qquad P_2=s(g).
\]
The identities \(A A^\sharp=1\) and \(P_1P_1^\sharp=1\) hold because \(u\) and \(g\) are invertible, and the relation \(P_2^T A P_1=A\) is exactly \(s(g)^T u f(g)=u\). Lemma 4 gives
\[
s(g)=(u\,f(g^{-1})\,u^{-1})^T.
\]
Since \(u\), \(f(g^{-1})\), and \(u^{-1}\) all have entries in \(O\), Lemma 5 shows that the product has entries in \(O\); hence \(s(g)\) has entries in \(O\). Applying the same argument to the second unitary relation gives
\[
s(g^{-1})=(u\,f(g)\,u^{-1})^T,
\]
so \(s(g^{-1})\) also has entries in \(O\). Therefore all entries of \(g\) and \(g^{-1}\) lie in \(T\) by hypothesis 2, and \(g\) stabilizes \(T^I\). Hence \(g\in K_v(\sigma,J)\).

Conversely, if \(g\in K_v(\sigma,J)\), then \(g\) stabilizes \(T^I\), so all entries of \(g\) and \(g^{-1}\) lie in \(T\). By hypothesis 2, all entries of \(f(g)\) and \(f(g^{-1})\) lie in \(O\). Lemma 2 then gives \(B_f(g)\in \mathcal K_I(O)\). This proves the desired equivalence.
