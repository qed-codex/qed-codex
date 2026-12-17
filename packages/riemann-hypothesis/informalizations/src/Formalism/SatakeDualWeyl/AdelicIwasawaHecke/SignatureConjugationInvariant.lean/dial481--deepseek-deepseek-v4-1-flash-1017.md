---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SignatureConjugationInvariant.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the uniqueness of the signature of a complex square matrix under conjugate congruence. For a finite index set \(X\), a complex matrix \(J\) on \(X\) is said to have signature \((p,q)\) if, after relabeling the indices, it can be carried by an invertible conjugate congruence to the standard block matrix
\[
\Delta_{p,q}=\operatorname{diag}(I_p,-I_q).
\]
The theorem asserts that if two pairs \((p,q)\) and \((p',q')\) occur, then \(p=p'\) and \(q=q'\). The central idea is a dimension count: a congruence to \((p,q)\) and another to \((p',q')\) force an injective linear map \(\mathbb C^p\times \mathbb C^{q'}\to \mathbb C^{|X|}\), hence \(p+q'\le |X|\). Reversing the roles and using \(|X|=p+q=p'+q'\) then gives the equality of the two signatures.

**Lemma (Conjugation and transpose).** For every complex matrix \(M\), the matrix obtained by conjugating each entry and then transposing is the conjugate transpose \(M^{\mathsf H}\). In entries,
\[
(\overline M^T)_{ij}=\overline{M_{ji}}=(M^{\mathsf H})_{ij}.
\]
Thus entrywise complex conjugation followed by transpose is exactly the conjugate-transpose operation.

**Definition (Standard form).** Let \(\Delta_{p,q}\) be the complex matrix indexed by \(\operatorname{Fin}p\sqcup \operatorname{Fin}q\) whose block form is
\[
\Delta_{p,q}=
\begin{pmatrix}
I_p & 0\\
0 & -I_q
\end{pmatrix}.
\]
Equivalently, \(\Delta_{p,q}\) has entry \(1\) on the first diagonal block, \(-1\) on the second diagonal block, and \(0\) elsewhere.

**Definition (Signature).** Let \(J\) be a complex square matrix indexed by a finite set \(X\). The matrix \(J\) has signature \((p,q)\) if there exist a bijection
\[
e:X\to \operatorname{Fin}p\sqcup \operatorname{Fin}q
\]
and an invertible complex matrix \(P\) of size \(p+q\) such that
\[
P^{\mathsf H}J^{e}P=\Delta_{p,q},
\]
where \(J^{e}\) is the relabeling of \(J\) by \(e\), namely
\[
J^{e}_{ij}=J_{e^{-1}(i),e^{-1}(j)}.
\]

**Theorem (Signature data).** Let \(J\) be a complex square matrix on a finite set \(X\). If \(J\) has signature \((p,q)\), then
\[
|X|=p+q
\]
and there exists a complex matrix \(Q\) with rows indexed by \(X\) and columns indexed by \(\operatorname{Fin}p\sqcup \operatorname{Fin}q\) such that
\[
Q^{\mathsf H}JQ=\Delta_{p,q}.
\]
Indeed, by the definition of signature there are a bijection \(e:X\to \operatorname{Fin}p\sqcup \operatorname{Fin}q\) and an invertible matrix \(P\) with \(P^{\mathsf H}J^eP=\Delta_{p,q}\). The cardinality equality follows from the bijection \(e\). Define \(Q_{r,c}=P_{e(r),c}\). Then the conjugation-and-transpose lemma identifies the conjugate transpose of \(P\) with the conjugated transpose used in the defining congruence, and a direct reindexing computation gives \(Q^{\mathsf H}JQ=P^{\mathsf H}J^eP=\Delta_{p,q}\).

**Lemma (Quadratic identity).** Let \(J\) be a complex square matrix on \(X\), and let \(Q\) be a matrix with \(Q^{\mathsf H}JQ=\Delta_{p,q}\). Write the standard Hermitian pairing on a finite-dimensional complex vector space as
\[
\langle u,v\rangle=\sum_r \overline{u_r}v_r.
\]
For every vector \(x\in \mathbb C^p\oplus \mathbb C^q\), written as \(x=(x^+,x^-)\), one has
\[
\langle Qx,JQx\rangle
=
\sum_{i\in\operatorname{Fin}p}\overline{x^+_i}x^+_i
-
\sum_{j\in\operatorname{Fin}q}\overline{x^-_j}x^-_j.
\]
Indeed,
\[
\langle Qx,JQx\rangle
=
\langle x,Q^{\mathsf H}JQx\rangle
=
\langle x,\Delta_{p,q}x\rangle,
\]
and the last expression splits into the positive contribution from the first block and the negative contribution from the second block.

**Lemma (Vanishing of sums of squares).** Let \((\alpha_i)\) and \((\beta_j)\) be finite families of complex numbers. If
\[
\sum_i \overline{\alpha_i}\alpha_i+\sum_j \overline{\beta_j}\beta_j=0,
\]
then every \(\alpha_i\) and every \(\beta_j\) is zero. This follows because \(\overline z z=|z|^2\) is a nonnegative real number for each complex \(z\), and a sum of nonnegative real numbers is zero only when every term is zero.

**Theorem (Dimension bound).** Let \(J\) be a complex square matrix on a finite set \(X\). Let \(Q\) and \(Q'\) be complex matrices with rows indexed by \(X\) and columns indexed by \(\operatorname{Fin}p\sqcup \operatorname{Fin}q\) and \(\operatorname{Fin}p'\sqcup \operatorname{Fin}q'\), respectively. Suppose
\[
Q^{\mathsf H}JQ=\Delta_{p,q},
\qquad
(Q')^{\mathsf H}JQ'=\Delta_{p',q'}.
\]
Then
\[
p+q'\le |X|.
\]
Define a complex-linear map
\[
\Phi:\mathbb C^p\times \mathbb C^{q'}\to \mathbb C^X
\]
by
\[
\Phi(a,b)=Q(a,0)+Q'(0,b),
\]
where \(a\in\mathbb C^p\) is placed in the first block and \(b\in\mathbb C^{q'}\) in the second block. Suppose \(\Phi(a,b)=0\). Put \(a_+=(a,0)\in\mathbb C^p\oplus\mathbb C^q\) and \(b_-=(0,-b)\in\mathbb C^{p'}\oplus\mathbb C^{q'}\). Then
\[
Q a_+ = Q' b_-.
\]
Applying the quadratic identity to \(Q\) at \(a_+\) and to \(Q'\) at \(b_-\), and using that the vector \(Q a_+=Q' b_-\) is the same, gives
\[
\sum_i \overline{a_i}a_i
=
\langle Q a_+,JQ a_+\rangle
=
\langle Q' b_-,JQ' b_-\rangle
=
-\sum_j \overline{b_j}b_j.
\]
Thus
\[
\sum_i \overline{a_i}a_i+\sum_j \overline{b_j}b_j=0.
\]
By the vanishing-of-squares lemma, \(a=0\) and \(b=0\). Hence \(\Phi\) is injective. Therefore
\[
p+q'
=
\dim(\mathbb C^p\times \mathbb C^{q'})
\le
\dim \mathbb C^X
=
|X|.
\]

**Theorem (Uniqueness of signature).** Let \(J\) be a complex square matrix on a finite set \(X\). If \(J\) has signature \((p,q)\) and also signature \((p',q')\), then
\[
p=p'
\qquad\text{and}\qquad
q=q'.
\]
By the signature-data theorem, there are matrices \(Q,Q'\) such that
\[
Q^{\mathsf H}JQ=\Delta_{p,q},
\qquad
(Q')^{\mathsf H}JQ'=\Delta_{p',q'},
\]
and
\[
|X|=p+q=p'+q'.
\]
Write \(N=|X|\). Applying the dimension bound to \(Q,Q'\) gives
\[
p+q'\le N.
\]
Since \(N=p+q\), this implies \(q'\le q\). Applying the dimension bound with the roles of \(Q\) and \(Q'\) interchanged gives
\[
p'+q\le N.
\]
Since \(N=p'+q'\), this implies \(q\le q'\). Hence \(q=q'\). Finally, from \(p+q=p'+q'\) we obtain \(p=p'\). Thus the signature \((p,q)\) is unique whenever it exists.
