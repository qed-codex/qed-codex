---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Stdform.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module develops the real quadratic form attached to a complex matrix and uses it to prove two definiteness criteria. The central idea is to pass from a Hermitian form over a number field, together with a compatible complex embedding, to the ordinary real quadratic form of a complex matrix; definiteness is then equivalent to the complex matrix having purely positive or purely negative signature. The main results are the definiteness–signature criterion for such Hermitian forms and the total definiteness of the standard forms \(\mathrm{Id}_I\) and \(-\mathrm{Id}_I\) over a totally real base field.

For a finite index set \(I\), a complex matrix \(A=(A_{ij})\), and a vector \(v\in\mathbb C^I\), define the complex quadratic form
\[
Q_A(v)=\Re\left(\sum_{i,j\in I}\overline{v_i}\,A_{ij}\,v_j\right).
\]
We write \(\langle u,v\rangle=\sum_i \overline{u_i}v_i\) for the standard complex inner product and \(\operatorname{reindex}_e A\) for the matrix obtained from \(A\) by a bijection \(e:I\to I'\), namely \((\operatorname{reindex}_e A)_{ab}=A_{e^{-1}(a),e^{-1}(b)}\).

<!-- lean: Formalism.UG.P.stdformQ -->
**Definition 1 (Complex quadratic form).** For a complex matrix \(A\) on a finite index set \(I\), the associated real-valued quadratic form is \(Q_A(v)=\Re\left(\sum_{i,j}\overline{v_i}A_{ij}v_j\right)\).

<!-- lean: Formalism.UG.P.stdform_continuous_Q -->
**Theorem 2 (Continuity).** For every complex matrix \(A\) on a finite index set \(I\), the map \(v\mapsto Q_A(v)\) is continuous on \(\mathbb C^I\).

*Proof.* The formula is a finite sum of products of continuous coordinate functions and constants, followed by the continuous real-part map.

<!-- lean: Formalism.UG.P.stdform_Q_dot -->
**Theorem 3 (Inner-product formula).** For every complex matrix \(A\) and every \(v\in\mathbb C^I\),
\[
Q_A(v)=\Re\langle v,Av\rangle,
\]
where \(\langle u,w\rangle=\sum_i\overline{u_i}w_i\).

*Proof.* Expand \(\langle v,Av\rangle\) as \(\sum_i\overline{v_i}\sum_j A_{ij}v_j\) and take real parts.

<!-- lean: Formalism.UG.P.stdform_Q_reindex -->
**Theorem 4 (Reindexing invariance).** Let \(e:I\to I'\) be a bijection of finite index sets. For every complex matrix \(A\) on \(I\) and every \(v\in\mathbb C^I\),
\[
Q_{\operatorname{reindex}_e A}(v\circ e^{-1})=Q_A(v),
\]
where \(v\circ e^{-1}\) denotes the vector \(k\mapsto v(e^{-1}(k))\).

*Proof.* Change summation variables from \(a,b\in I'\) to \(e(i),e(j)\in I'\). The entries and the vector components match by definition of \(\operatorname{reindex}_e A\).

<!-- lean: Formalism.UG.P.stdform_Q_real -->
**Theorem 5 (Real decomposition).** Suppose \(A\) is a complex matrix all of whose entries are real. Then for every \(v\in\mathbb C^I\),
\[
Q_A(v)=Q_A(\Re v)+Q_A(\Im v),
\]
where \(\Re v\) and \(\Im v\) are the coordinatewise real and imaginary parts, embedded into \(\mathbb C\).

*Proof.* Expand the real part of each product \(\overline{v_i}A_{ij}v_j\). Since \(A_{ij}\) is real, the imaginary part of \(v_i\) contributes only to the \(Q_A(\Im v)\) term and the real part only to the \(Q_A(\Re v)\) term.

<!-- lean: Formalism.UG.P.stdform_normSq -->
**Lemma 6 (Norm-square identity).** For every \(z\in\mathbb C\),
\[
\Re(\overline z\,z)=|z|^2.
\]

*Proof.* This is the identity \(|z|^2=(\Re z)^2+(\Im z)^2\).

<!-- lean: Formalism.UG.P.stdform_psd -->
**Theorem 7 (Positive semidefiniteness from a dense field image).** Let \(L\) be a field, let \(\tau:L\to\mathbb C\) be a ring homomorphism, let \(G\) be a complex matrix on a finite index set \(I\), and let \(c\in\mathbb R\). Suppose every entry of \(G\) lies in the image of \(\tau\), and suppose that
\[
c\,Q_G(\tau x)>0
\]
for every nonzero \(x\in L^I\). Then
\[
c\,Q_G(y)\ge 0
\]
for every \(y\in\mathbb C^I\).

*Proof.* The set \(\{y:cQ_G(y)\ge0\}\) is closed by Theorem 2. The hypothesis shows it contains all vectors \(\tau x\) with \(x\in L^I\). If some \(\tau(e_0)\) is non-real, then the real span of \(1\) and \(\tau(e_0)\) is all of \(\mathbb C\); using rational coefficients in this span and taking products over coordinates gives a dense subset of \(\mathbb C^I\) contained in the closed set, hence the inequality holds everywhere. If all \(\tau(e)\) are real, then \(G\) has real entries. Rational vectors give a dense subset of the real vectors satisfying the inequality, and continuity extends it to all real vectors. Theorem 5 then gives the inequality for arbitrary complex vectors by splitting into real and imaginary parts.

<!-- lean: Formalism.UG.P.stdform_ext -->
**Theorem 8 (Extension of a real embedding).** Let \(F\subseteq E\) be number fields and let \(\iota:F\to\mathbb R\) be a ring homomorphism. Then there exists a ring homomorphism \(\tau:E\to\mathbb C\) such that
\[
\tau\circ\alpha_{F,E}=\rho\circ\iota,
\]
where \(\alpha_{F,E}:F\to E\) is the inclusion and \(\rho:\mathbb R\to\mathbb C\) is the inclusion.

*Proof.* Since \(E\) is algebraic over \(\mathbb Q\), it is algebraic over \(F\). Because \(\mathbb C\) is algebraically closed, the embedding \(\rho\circ\iota:F\to\mathbb C\) extends to an embedding of \(E\) into \(\mathbb C\).

For a commutative ring \(R\), an endomorphism \(\sigma:R\to R\), an \(R\)-matrix \(J=(J_{ij})\), and vectors \(x,y\in R^I\), set
\[
H_\sigma(J;x,y)=\sum_{i,j}\sigma(x_i)J_{ij}y_j.
\]
We call \(J\) \(\sigma\)-Hermitian if \(\sigma(J_{ij})=J_{ji}\) for all \(i,j\). For a field extension \(F\subseteq E\), write \(\alpha_{F,E}:F\to E\) for the structure map.

<!-- lean: Formalism.UG.P.stdform_conj -->
**Theorem 9 (Conjugation law).** Let \(F\subseteq E\) be fields, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, and let \(\tau:E\to\mathbb C\) be a ring homomorphism. If
\[
\tau\circ\sigma=\overline{\cdot}\circ\tau,
\]
where the right-hand side means applying \(\tau\) and then complex conjugation, then
\[
\tau(\sigma(e))=\overline{\tau(e)}
\]
for every \(e\in E\).

*Proof.* This is the equality of functions \(\tau\circ\sigma=\overline{\cdot}\circ\tau\) evaluated at \(e\).

<!-- lean: Formalism.UG.P.stdform_invol -->
**Theorem 10 (Involution property).** Under the hypotheses of Theorem 9, \(\sigma(\sigma(e))=e\) for every \(e\in E\).

*Proof.* Apply \(\tau\) to \(\sigma(\sigma(e))\). By Theorem 9 twice,
\[
\tau(\sigma(\sigma(e)))=\overline{\tau(\sigma(e))}=\overline{\overline{\tau(e)}}=\tau(e).
\]
Since a field homomorphism \(\tau:E\to\mathbb C\) is injective, \(\sigma(\sigma(e))=e\).

<!-- lean: Formalism.UG.P.stdform_hform_map -->
**Theorem 11 (Complex realization of a Hermitian form).** Under the hypotheses of Theorem 9, for every \(E\)-matrix \(J\) and every \(x\in E^I\),
\[
\tau(H_\sigma(J;x,x))
=
\sum_{i,j}\overline{\tau(x_i)}\,\tau(J_{ij})\,\tau(x_j).
\]

*Proof.* Expand \(H_\sigma(J;x,x)\), apply the ring homomorphism \(\tau\) to the finite sum, use multiplicativity, and replace \(\tau(\sigma(x_i))\) by \(\overline{\tau(x_i)}\) using Theorem 9.

<!-- lean: Formalism.UG.P.stdform_hform_fixed -->
**Theorem 12 (Fixedness of Hermitian diagonal values).** Under the hypotheses of Theorem 9, if \(J\) is \(\sigma\)-Hermitian, then
\[
\sigma(H_\sigma(J;x,x))=H_\sigma(J;x,x)
\]
for every \(x\in E^I\).

*Proof.* Apply \(\sigma\) to the sum. By Theorem 10, \(\sigma(\sigma(x_i))=x_i\). By \(\sigma\)-Hermiticity, \(\sigma(J_{ij})=J_{ji}\). After swapping the summation indices, the sum is unchanged.

<!-- lean: Formalism.UG.P.stdform_Q_eq -->
**Theorem 13 (Equality of quadratic values).** Under the hypotheses of Theorem 9, let \(\iota:F\to\mathbb R\) be a ring homomorphism satisfying
\[
\tau\circ\alpha_{F,E}=\rho\circ\iota.
\]
If \(a\in F\) satisfies
\[
\alpha_{F,E}(a)=H_\sigma(J;x,x),
\]
then
\[
Q_{\tau(J)}(\tau x)=\iota(a).
\]

*Proof.* By Theorem 11, the real part defining \(Q_{\tau(J)}(\tau x)\) equals the real part of \(\tau(H_\sigma(J;x,x))\). Using \(\alpha_{F,E}(a)=H_\sigma(J;x,x)\) and the compatibility of \(\tau\) with \(\iota\), this becomes the real number \(\iota(a)\), whose real part is itself.

For a complex matrix \(M\), let \(M^*\) denote its conjugate transpose. For \(p,q\ge0\), let
\[
J_{p,q}=\operatorname{diag}(I_p,-I_q)
\]
be the block diagonal matrix with \(p\) entries \(1\) and \(q\) entries \(-1\), indexed by the disjoint union \(I_{p,q}=\{1,\dots,p\}\sqcup\{1,\dots,q\}\). We say that a complex matrix \(M\) on \(I\) has signature \((p,q)\), written \(\operatorname{Sig}(M;p,q)\), if there exist a bijection \(e:I\to I_{p,q}\) and an invertible complex matrix \(U\) on \(I_{p,q}\) such that
\[
U^*(\operatorname{reindex}_e M)U=J_{p,q}.
\]

<!-- lean: Formalism.UG.P.stdform_sig_diag -->
**Theorem 14 (Diagonalization formula).** Let \(M\) be a complex matrix on \(I\), let \(e:I\to I_{p,q}\) be a bijection, and let \(U\) be an invertible complex matrix on \(I_{p,q}\). Suppose
\[
U^*(\operatorname{reindex}_e M)U=J_{p,q}.
\]
Then for every \(y\in\mathbb C^I\) there exists \(x=(x^+,x^-)\in\mathbb C^p\times\mathbb C^q\cong \mathbb C^{I_{p,q}}\) such that \(y\ne0\) implies \(x\ne0\), and
\[
Q_M(y)=\sum_{i=1}^{p}|x^+_i|^2
-\sum_{j=1}^{q}|x^-_j|^2.
\]

*Proof.* Put \(x=U^{-1}(y\circ e^{-1})\). By Theorem 4, \(Q_M(y)=Q_{\operatorname{reindex}_e M}(y\circ e^{-1})\). Theorem 3 and the identity \(U^*(\operatorname{reindex}_e M)U=J_{p,q}\) reduce this to the quadratic form of \(J_{p,q}\) at \(x\), which is the displayed difference of norm squares. Since \(U\) is invertible and \(e\) is bijective, \(y\ne0\) implies \(x\ne0\).

<!-- lean: Formalism.UG.P.stdform_sig_pos -->
**Theorem 15 (Positive signature implies positive definiteness).** If a complex matrix \(M\) has signature \((p,0)\), then \(Q_M(y)>0\) for every nonzero \(y\in\mathbb C^I\).

*Proof.* Apply Theorem 14 with \(q=0\). If \(y\ne0\), then \(x\ne0\), so some component of \(x^+\in\mathbb C^p\) is nonzero. All norm squares are nonnegative and at least one is positive.

<!-- lean: Formalism.UG.P.stdform_sig_neg -->
**Theorem 16 (Negative signature implies negative definiteness).** If a complex matrix \(M\) has signature \((0,q)\), then \(Q_M(y)<0\) for every nonzero \(y\in\mathbb C^I\).

*Proof.* Apply Theorem 14 with \(p=0\). If \(y\ne0\), then \(x\ne0\), so some component of \(x^-\in\mathbb C^q\) is nonzero. Thus the negative sum is strictly negative.

<!-- lean: Formalism.UG.P.stdform_sig_one -->
**Theorem 17 (Signature of the identity).** The identity matrix \(\mathrm{Id}_I\) has signature \((|I|,0)\).

*Proof.* Use a bijection \(I\to \{1,\dots,|I|\}\sqcup\varnothing\) and \(U=\mathrm{Id}\). Then \(J_{|I|,0}\) is the identity matrix.

<!-- lean: Formalism.UG.P.stdform_sig_neg_one -->
**Theorem 18 (Signature of the negative identity).** The matrix \(-\mathrm{Id}_I\) has signature \((0,|I|)\).

*Proof.* Use a bijection \(I\to \varnothing\sqcup\{1,\dots,|I|\}\) and \(U=\mathrm{Id}\). Then \(J_{0,|I|}\) is \(-\mathrm{Id}_I\).

Let \(F\) be a field, let \(E\) be a commutative ring with an \(F\)-algebra structure, and let \(\alpha_{F,E}:F\to E\) be the structure map. For an \(F\)-algebra endomorphism \(\sigma:E\to E\), an \(E\)-matrix \(J\), and a ring homomorphism \(\iota:F\to\mathbb R\), say that \(J\) is positive definite at \(\iota\) if for every nonzero \(x\in E^I\) there exists \(a\in F\) with
\[
\alpha_{F,E}(a)=H_\sigma(J;x,x)
\quad\text{and}\quad
\iota(a)>0.
\]
Define negative definiteness at \(\iota\) by the same condition with \(\iota(a)<0\). Write \(\operatorname{Def}_\iota(\sigma,J)\) if one of these two alternatives holds. Write \(\operatorname{TotDef}(\sigma,J)\) if \(F\) is totally real and \(\operatorname{Def}_\iota(\sigma,J)\) holds for every ring homomorphism \(\iota:F\to\mathbb R\).

We write \(\mathrm{DefSig}\) for the following assertion. For all fields \(F,E\) with an \(F\)-algebra structure on \(E\), finite \(I\), \(F\)-algebra endomorphism \(\sigma:E\to E\), \(E\)-matrix \(J\), and ring homomorphisms \(\iota:F\to\mathbb R\), \(\tau:E\to\mathbb C\), if
\[
\tau\circ\sigma=\overline{\cdot}\circ\tau,
\qquad
\tau\circ\alpha_{F,E}=\rho\circ\iota,
\]
where \(\rho:\mathbb R\to\mathbb C\) is the inclusion, and if every fixed point of \(\sigma\) lies in \(\alpha_{F,E}(F)\), \(J\) is \(\sigma\)-Hermitian, and \(\det J\) is a unit, then
\[
\operatorname{Def}_\iota(\sigma,J)
\iff
\operatorname{Sig}(\tau(J);|I|,0)
\ \text{or}\
\operatorname{Sig}(\tau(J);0,|I|).
\]
Here \(\tau(J)\) is the complex matrix with entries \(\tau(J_{ij})\).

<!-- lean: Formalism.UG.P.definite_form_signature -->
**Theorem 19 (Definiteness–signature criterion).** The assertion \(\mathrm{DefSig}\) holds. Explicitly, under the hypotheses just stated, a Hermitian form is definite at \(\iota\) if and only if its complex realization has purely positive signature \((|I|,0)\) or purely negative signature \((0,|I|)\).

*Proof.* Suppose first that the form is definite at \(\iota\). For every nonzero \(x\in E^I\), the fixed-point hypothesis and Theorem 12 provide \(a\in F\) with \(\alpha_{F,E}(a)=H_\sigma(J;x,x)\). By Theorem 13, \(Q_{\tau(J)}(\tau x)=\iota(a)\). Since \(\tau\) is injective, \(\tau x\ne0\). Thus in the positive definite case \(Q_{\tau(J)}(\tau x)>0\) for all nonzero \(x\), and Theorem 7 with \(c=1\) gives \(Q_{\tau(J)}\ge0\) everywhere. The complex matrix \(\tau(J)\) is Hermitian and has nonzero determinant because \(J\) is Hermitian and \(\det J\) is a unit. By Sylvester’s law of inertia, \(\tau(J)\) admits a signature decomposition; positive semidefiniteness rules out any negative directions, so the signature is \((|I|,0)\). In the negative definite case the same argument with \(c=-1\) gives \(Q_{\tau(J)}\le0\) everywhere, and the signature is \((0,|I|)\).

Conversely, if \(\tau(J)\) has signature \((|I|,0)\), then for every nonzero \(x\in E^I\) the fixed-point hypothesis and Theorem 12 provide \(a\in F\) with \(\alpha_{F,E}(a)=H_\sigma(J;x,x)\). Theorem 13 gives \(Q_{\tau(J)}(\tau x)=\iota(a)\), and Theorem 15 gives \(\iota(a)>0\). Hence the form is positive definite at \(\iota\). The negative signature case is identical, using Theorem 16.

We write \(\mathrm{StdFormDef}\) for the following assertion. For all number fields \(F,E\) with an \(F\)-algebra structure on \(E\), finite \(I\), and \(F\)-algebra endomorphism \(\sigma:E\to E\), if for every ring homomorphism \(\tau:E\to\mathbb C\),
\[
\tau\circ\sigma=\overline{\cdot}\circ\tau,
\]
and if every fixed point of \(\sigma\) lies in \(\alpha_{F,E}(F)\), and if \(F\) is totally real, then \(\mathrm{Id}_I\) is \(\sigma\)-Hermitian, and both \(\operatorname{TotDef}(\sigma,\mathrm{Id}_I)\) and \(\operatorname{TotDef}(\sigma,-\mathrm{Id}_I)\) hold.

<!-- lean: Formalism.UG.P.standard_hermitian_form_definite -->
**Theorem 20 (Definiteness of the standard Hermitian forms).** The assertion \(\mathrm{StdFormDef}\) holds. Explicitly, under the stated number-field hypotheses, the identity matrix is Hermitian for \(\sigma\), and both the identity matrix and its negative are totally definite for \(\sigma\).

*Proof.* The identity matrix is \(\sigma\)-Hermitian because \(\sigma(1)=1\) and transposition fixes it. The negative identity is \(\sigma\)-Hermitian because \(\sigma(-1)=-1\) and the off-diagonal entries vanish. Let \(\iota:F\to\mathbb R\) be any real embedding. By Theorem 8, choose \(\tau:E\to\mathbb C\) extending \(\iota\). For \(J=\mathrm{Id}_I\), all hypotheses of Theorem 19 hold: the compatibility with \(\tau\) is assumed, the fixed-point condition is assumed, \(\mathrm{Id}_I\) is Hermitian, and its determinant is a unit. Theorem 17 gives that \(\tau(\mathrm{Id}_I)=\mathrm{Id}\) has signature \((|I|,0)\), so Theorem 19 yields \(\operatorname{Def}_\iota(\sigma,\mathrm{Id}_I)\). Thus \(\operatorname{TotDef}(\sigma,\mathrm{Id}_I)\) holds because \(F\) is totally real. For \(J=-\mathrm{Id}_I\), the same argument applies with Theorem 18: \(\tau(-\mathrm{Id}_I)=-\mathrm{Id}\) has signature \((0,|I|)\), and \(\det(-\mathrm{Id}_I)\) is nonzero. Hence \(\operatorname{Def}_\iota(\sigma,-\mathrm{Id}_I)\) holds for every \(\iota\), giving \(\operatorname{TotDef}(\sigma,-\mathrm{Id}_I)\).
