---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SignatureExists.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the existence of a signature for every finite complex Hermitian matrix with nonzero determinant. The central idea is to diagonalize the matrix by a unitary change of basis and then rescale the eigenvectors by inverse square roots of the absolute values of the eigenvalues. This converts each eigenvalue into its sign, \(+1\) or \(-1\); counting the positive and negative signs yields the signature.

Throughout, \(M^*\) denotes the conjugate transpose of a complex matrix \(M\).

**Lemma (conjugate transpose).** For every complex matrix \(M\), applying complex conjugation entrywise and then transposing gives \(M^*\). This identifies the Hermitian condition `IsHerm` (defined for a ring endomorphism \(\sigma\) by \(\operatorname{cT}_\sigma(J)=J\), where \(\operatorname{cT}_\sigma(M)=(M^{\sigma})^{\mathsf{T}}\)) for complex conjugation with ordinary Hermitian symmetry.

**Definition (scaling vector).** For a real-valued function \(v\) on an index set, define
\[
s_v(i)=\left(\sqrt{|v_i|}\right)^{-1},
\]
viewed as a complex number. The inverse is the totalized field inverse, so \(s_v(i)=0\) when \(v_i=0\).

**Lemma (real scaling is self-conjugate).** For every real-valued \(v\) and every index \(i\),
\[
\overline{s_v(i)}=s_v(i).
\]
Thus the whole vector \(s_v\) is fixed by complex conjugation.

**Lemma (scaling square identity).** For every real-valued \(v\) and every index \(i\),
\[
s_v(i)\,v_i\,s_v(i)=\frac{v_i}{|v_i|},
\]
with totalized division on the right. In particular, when \(v_i\ne0\), the right-hand side is the sign of \(v_i\).

**Lemma (diagonal congruence).** Let \(J\) be a Hermitian complex matrix on a finite index set. By the spectral theorem for finite Hermitian complex matrices, there are a unitary matrix \(U\) and real eigenvalues \(\lambda_i\) such that
\[
U^*JU=\operatorname{diag}(\lambda_i).
\]
Put \(D=\operatorname{diag}(s_\lambda(i))\) and \(Q=UD\). Then
\[
Q^*JQ=\operatorname{diag}\!\left(\frac{\lambda_i}{|\lambda_i|}\right),
\]
where a zero eigenvalue gives a zero diagonal entry under totalized division. The proof uses that \(D\) is real diagonal, hence \(D^*=D\), and the scaling square identity.

**Lemma (nonzero eigenvalues).** If \(J\) is a finite Hermitian complex matrix with nonzero determinant, then every eigenvalue of \(J\) is nonzero. Indeed, the determinant equals the product of the eigenvalues, so a zero eigenvalue would force the determinant to be zero.

**Lemma (positive sign).** For every real \(x>0\),
\[
\frac{x}{|x|}=1.
\]

**Lemma (negative sign).** For every real \(x<0\),
\[
\frac{x}{|x|}=-1.
\]

**Theorem (signature existence).** For every finite complex Hermitian matrix \(J\) on an index set \(n\) with nonzero determinant, there exist natural numbers \(p\) and \(q\) such that `HasSignature J p q` holds, meaning there exist a bijection \(e: n \simeq \operatorname{Fin} p \oplus \operatorname{Fin} q\) and an invertible matrix \(P \in \operatorname{GL}(\operatorname{Fin} p \oplus \operatorname{Fin} q, \mathbb{C})\) satisfying \(P^* (J \text{ reindexed by } e) P = \operatorname{diag}(I_p, -I_q)\).

Proof. The source's `IsHerm` condition for complex conjugation is ordinary Hermitian symmetry by the conjugate-transpose lemma. Diagonalize \(J\) as \(U^*JU=\operatorname{diag}(\lambda_i)\) with \(U\) unitary and \(\lambda_i\) real. Let \(D=\operatorname{diag}(s_\lambda(i))\) and \(Q=UD\). The diagonal congruence lemma gives
\[
Q^*JQ=\operatorname{diag}\!\left(\frac{\lambda_i}{|\lambda_i|}\right).
\]
Since \(J\) has nonzero determinant, the nonzero-eigenvalue lemma shows every \(\lambda_i\ne0\). Hence each diagonal entry is \(+1\) when \(\lambda_i>0\) and \(-1\) when \(\lambda_i<0\), by the two sign lemmas. Let \(p\) be the number of positive eigenvalues and let \(q\) be the number of the remaining, hence negative, eigenvalues. Order the index set so that the positive eigenvalues come first and the negative eigenvalues come second. The reindexed matrix \(Q\) then gives a conjugate-transpose congruence sending \(J\) to the block diagonal matrix with \(p\) entries \(+1\) and \(q\) entries \(-1\).

Finally, \(Q\) is nonsingular: \(Q=UD\), the unitary matrix \(U\) has nonzero determinant, and every diagonal entry \(s_\lambda(i)\) is nonzero because \(\lambda_i\ne0\). Therefore the required signature predicate `HasSignature J p q` holds for these \(p\) and \(q\). This proves the signature-existence theorem.
