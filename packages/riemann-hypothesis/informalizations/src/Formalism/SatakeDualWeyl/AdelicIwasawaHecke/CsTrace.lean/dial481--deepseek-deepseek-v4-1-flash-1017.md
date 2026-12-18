---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsTrace.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves three positivity results for number fields. The main theorem is Theorem 3: a trace-positivity property for a sesquilinear form twisted by an algebra endomorphism. The central idea is to reduce positivity of the trace of the form to positivity of an element of the base field under all real embeddings, then to multiply the form by a suitable nonzero algebraic integer so that the trace of every nonzero diagonal value becomes positive. The first two theorems supply the trace-positivity input for this reduction.

## Terminology and constructions

Let \(A\) be a commutative ring, let \(m\) be a finite index set, let \(\tau:A\to A\) be a ring endomorphism, and let \(M=(M_{ij})\) be an \(m\times m\) matrix over \(A\). For vectors \(P,Q:m\to A\), define
\[
H_{\tau,M}(P,Q)
=
\sum_{i\in m}\sum_{j\in m}\tau(P_i)\,M_{ij}\,Q_j .
\]
In the applications below, \(A\) is a number field, \(\tau\) is an algebra endomorphism, and \(P,Q\) are vectors over an extension field.

For a number field \(F\), let \(\mathcal O_F\) denote its ring of integers, and let \(\operatorname{Tr}_{F/\mathbb Q}\) denote the field trace from \(F\) to \(\mathbb Q\). If \(F\subseteq E\) is an extension of number fields, let \(\operatorname{alg}_{F}^{E}:F\to E\) denote the structure map.

A real embedding of a number field \(F_0\) is a ring homomorphism \(\rho:F_0\to\mathbb R\). Let \(E_0\) be a number field with an \(F_0\)-algebra structure, let \(n_0\) be a finite index set, let \(\sigma_0:E_0\to E_0\) be an \(F_0\)-algebra endomorphism, and let \(J_0\) be an \(n_0\times n_0\) matrix over \(E_0\). The form \(H_{\sigma_0,J_0}\) is positive definite at \(\rho\) if for every nonzero \(Z\in E_0^{n_0}\) there exists \(a\in F_0\) such that
\[
\operatorname{alg}_{F_0}^{E_0}(a)=H_{\sigma_0,J_0}(Z,Z)
\quad\text{and}\quad
\rho(a)>0.
\]
It is negative definite at \(\rho\) if the same holds with \(\rho(a)<0\). It is definite at \(\rho\) if it is either positive definite or negative definite at \(\rho\). We say that \((\sigma_0,J_0)\) is totally definite if \(F_0\) is totally real and \(H_{\sigma_0,J_0}\) is definite at every real embedding of \(F_0\).

The trace-positivity property is the following proposition. For every pair of number fields \(F,E\) with an \(F\)-algebra structure, every finite index set \(n\), every \(F\)-algebra endomorphism \(\sigma:E\to E\), and every \(n\times n\) matrix \(J\) over \(E\), if \((\sigma,J)\) is totally definite, then there exists \(c\in\mathcal O_F\setminus\{0\}\) such that for every nonzero \(X\in E^n\),
\[
\operatorname{Tr}_{E/\mathbb Q}\!\left(\operatorname{alg}_{F}^{E}(c_F)\,H_{\sigma,J}(X,X)\right)>0,
\]
where \(c_F\) is the image of \(c\) in \(F\).

<!-- lean: Formalism.UG.P.csTrace_trace_pos -->
**Theorem 1 (Positivity of the field trace).** Let \(K\) be a totally real number field, and let \(u\in K\). If \(\eta(u)>0\) for every real embedding \(\eta:K\to\mathbb R\), then
\[
\operatorname{Tr}_{K/\mathbb Q}(u)>0.
\]

Proof. For every \(\mathbb Q\)-algebra embedding \(\sigma:K\to\mathbb C\), the trace formula gives
\[
\operatorname{alg}_{\mathbb Q}^{\mathbb C}\!\left(\operatorname{Tr}_{K/\mathbb Q}(u)\right)
=
\sum_{\sigma:K\to_{\mathbb Q}\mathbb C}\sigma(u).
\]
Because \(K\) is totally real, each complex embedding \(\sigma\) has real image; equivalently, \(\sigma(u)\) is a real number and equals \(\eta(u)\) for some real embedding \(\eta:K\to\mathbb R\). The hypothesis therefore gives \(\sigma(u)>0\) for every complex embedding \(\sigma\). The set of embeddings is nonempty, so the sum of these positive real numbers is positive. Taking real parts, and using that \(\operatorname{Tr}_{K/\mathbb Q}(u)\in\mathbb Q\), gives \(\operatorname{Tr}_{K/\mathbb Q}(u)>0\). This uses total reality of \(K\) and the number-field trace formula.

<!-- lean: Formalism.UG.P.csTrace_trace_algebraMap_pos -->
**Theorem 2 (Positivity of the trace after extending scalars).** Let \(K_1\) be a totally real number field, let \(L\) be a number field with a \(K_1\)-algebra structure, and let \(v\in K_1\). If \(\theta(v)>0\) for every real embedding \(\theta:K_1\to\mathbb R\), then
\[
\operatorname{Tr}_{L/\mathbb Q}\!\left(\operatorname{alg}_{K_1}^{L}(v)\right)>0.
\]

Proof. Since \(K_1\) and \(L\) are number fields and \(K_1\subseteq L\), the extension \(L/K_1\) is finite of positive degree. The tower formula for traces gives
\[
\operatorname{Tr}_{L/\mathbb Q}\!\left(\operatorname{alg}_{K_1}^{L}(v)\right)
=
\operatorname{Tr}_{K_1/\mathbb Q}\!\left(
\operatorname{Tr}_{L/K_1}\!\left(\operatorname{alg}_{K_1}^{L}(v)\right)
\right).
\]
For a base-field element,
\[
\operatorname{Tr}_{L/K_1}\!\left(\operatorname{alg}_{K_1}^{L}(v)\right)
=
[L:K_1]\,v.
\]
Hence
\[
\operatorname{Tr}_{L/\mathbb Q}\!\left(\operatorname{alg}_{K_1}^{L}(v)\right)
=
[L:K_1]\,\operatorname{Tr}_{K_1/\mathbb Q}(v).
\]
Theorem 1 gives \(\operatorname{Tr}_{K_1/\mathbb Q}(v)>0\). Since \([L:K_1]\) is a positive integer, multiplying by it preserves strict positivity. This proves the claim. The proof uses total reality of \(K_1\), the number-field property of \(L\), and the positivity of the extension degree.

<!-- lean: Formalism.UG.P.trace_form_positive -->
**Theorem 3 (Positivity of the trace of a totally definite form).** The trace-positivity property holds. Equivalently, for every pair of number fields \(F,E\) with an \(F\)-algebra structure, every finite index set \(n\), every \(F\)-algebra endomorphism \(\sigma:E\to E\), and every \(n\times n\) matrix \(J\) over \(E\), if \((\sigma,J)\) is totally definite, then there exists \(c\in\mathcal O_F\setminus\{0\}\) such that for every nonzero \(X\in E^n\),
\[
\operatorname{Tr}_{E/\mathbb Q}\!\left(\operatorname{alg}_{F}^{E}(c_F)\,H_{\sigma,J}(X,X)\right)>0.
\]

Proof. Assume \((\sigma,J)\) is totally definite. In particular, \(F\) is totally real. Choose a real embedding \(\rho_0:F\to\mathbb R\). For every nonzero \(Z\in E^n\), definiteness at \(\rho_0\) gives some \(a_Z\in F\) such that
\[
\operatorname{alg}_{F}^{E}(a_Z)=H_{\sigma,J}(Z,Z).
\]
The algebra map \(F\to E\) is injective because both are fields, so such a representative is unique.

We need the following observation. For any nonzero \(Z,Y\in E^n\), any real embedding \(\rho:F\to\mathbb R\), and any representatives \(a_Z,a_Y\in F\) of \(H_{\sigma,J}(Z,Z)\) and \(H_{\sigma,J}(Y,Y)\), one has
\[
\rho(a_Z)\rho(a_Y)>0.
\]
Indeed, at the fixed real embedding \(\rho\), the definiteness alternative is uniform in the vector: either the representative is positive for every nonzero vector, or it is negative for every nonzero vector. Thus \(a_Z\) and \(a_Y\) have the same strict sign under \(\rho\), so their product is positive. This uses the uniform “for all nonzero vectors” clause in the definition of definiteness and the injectivity of the algebra map to identify the representatives.

If \(E^n\) has no nonzero vector, take \(c=1\in\mathcal O_F\). The required trace condition is vacuous. Otherwise choose a nonzero \(Z_0\in E^n\), and let \(a_0\in F\) satisfy
\[
\operatorname{alg}_{F}^{E}(a_0)=H_{\sigma,J}(Z_0,Z_0).
\]
Applying the observation with \(Z=Y=Z_0\) and \(\rho=\rho_0\) shows \(\rho_0(a_0)^2>0\), hence \(a_0\neq0\).

Since \(F\) is the fraction field of \(\mathcal O_F\), write \(a_0=p/q\) with \(p,q\in\mathcal O_F\) and \(q\neq0\). Set \(c=pq\in\mathcal O_F\). Viewing \(c\) and \(q\) in \(F\), we have
\[
c_F=a_0 q_F^2,
\]
where \(q_F\) is the image of \(q\) in \(F\). Since \(a_0\neq0\) and \(q_F\neq0\), the element \(c_F\) is nonzero, so \(c\neq0\).

Now let \(X\in E^n\) be nonzero, and choose \(a_X\in F\) with
\[
\operatorname{alg}_{F}^{E}(a_X)=H_{\sigma,J}(X,X).
\]
For every real embedding \(\rho:F\to\mathbb R\), the observation gives \(\rho(a_0)\rho(a_X)>0\). Also \(\rho(q_F)^2>0\), because \(q_F\neq0\) and \(\rho\) is injective. Hence
\[
\rho(a_0 q_F^2 a_X)
=
\rho(a_0)\rho(a_X)\rho(q_F)^2
>0.
\]
Thus all real embeddings of the element \(a_0 q_F^2 a_X\in F\) are positive. By Theorem 2, applied to \(K_1=F\), \(L=E\), and \(v=a_0 q_F^2 a_X\),
\[
\operatorname{Tr}_{E/\mathbb Q}\!\left(
\operatorname{alg}_{F}^{E}(a_0 q_F^2 a_X)
\right)>0.
\]
By multiplicativity of the algebra map, this trace equals
\[
\operatorname{Tr}_{E/\mathbb Q}\!\left(
\operatorname{alg}_{F}^{E}(c_F)\,H_{\sigma,J}(X,X)
\right).
\]
Since \(X\) was an arbitrary nonzero vector, the constructed nonzero algebraic integer \(c\) has the required property. This completes the proof of the trace-positivity property.
