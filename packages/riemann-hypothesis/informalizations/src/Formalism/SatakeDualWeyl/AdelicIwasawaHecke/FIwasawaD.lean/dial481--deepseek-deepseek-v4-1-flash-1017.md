---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FIwasawaD.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module records two elementary steps in the Iwasawa decomposition for matrices over a discretely valued field. The first theorem shows that, under a valuation-preserving ring endomorphism and a unitary condition, an \(r\)-triangular matrix can be multiplied on the left by an integral unitary permutation matrix so that a prescribed position \(\rho\) becomes a nonzero pivot of maximal valuation in its column over the interval between \(\rho\) and its reversal. The second theorem shows that a matrix of Iwasawa type, built from a vector whose nonzero entries lie strictly between an index and its reversal, fixes every vector that vanishes at that index and throughout the same open interval. The proofs are elementary: the first uses the unitary relation to locate a nonzero column entry, a maximality argument to avoid the reversal-fixed case, and a reversal-commuting permutation; the second is a direct matrix-vector computation.

Let \(F\) be a field with a valuation \(v\) taking values in the monoid obtained by adjoining a zero to the multiplicative copy of the integers. For \(n\ge 0\), write indices as elements of \(\{0,\dots,n-1\}\), and let
\[
\operatorname{rev}_n(i)=n-1-i
\]
be the reversal of indices. Let \(J_n\) be the anti-identity matrix with
\[
(J_n)_{ij}=
\begin{cases}
1,& i+j+1=n,\\
0,& \text{otherwise}.
\end{cases}
\]
For a ring homomorphism \(\sigma:F\to F\), let \(M^\sigma\) denote the transpose of the matrix obtained by applying \(\sigma\) entrywise, so that
\[
(M^\sigma)_{ij}=\sigma(M_{j i}).
\]
Call an \(n\times n\) matrix \(M\) unitary with respect to \(\sigma\) if
\[
(M^\sigma J_n)M=J_n.
\]
Call \(M\) integral if \(v(M_{ij})\le 1\) for all \(i,j\), and call \(M\) admissible if it is both unitary and integral. For a natural number \(r\), call \(M\) \(r\)-triangular if for all indices \(i,j\), whenever \(j<r\) as an integer and \(j<i\), one has \(M_{ij}=0\). Thus the first \(r\) columns of \(M\) have zeros strictly below the diagonal.

For vectors \(y,z\in F^n\) and a scalar \(c\in F\), define the Iwasawa matrix \(E_\sigma(y,z,c)\) by
\[
E_\sigma(y,z,c)_{ij}
=
\delta_{ij}
+z_i\,\sigma\!\bigl(y_{\operatorname{rev}_n(j)}\bigr)
-y_i\,\sigma\!\bigl(z_{\operatorname{rev}_n(j)}\bigr)
+c\,y_i\,\sigma\!\bigl(y_{\operatorname{rev}_n(j)}\bigr),
\]
where \(\delta_{ij}\) is the Kronecker delta.

<!-- lean: Formalism.UG.P.fIwasawa_exists_max_pivot -->
**Theorem 1 (Existence of a maximal pivot after an integral unitary change of basis).**
Let \(\sigma:F\to F\) be a ring homomorphism satisfying
\[
v(\sigma(x))=v(x)\qquad\text{for all }x\in F.
\]
Let \(M\) be an \(n\times n\) matrix over \(F\) that is unitary with respect to \(\sigma\). Let \(r\) be a natural number and let \(\rho\) be an index whose numerical value is \(r\). Assume \(\rho<\operatorname{rev}_n(\rho)\) and that \(M\) is \(r\)-triangular. Then there exists an \(n\times n\) matrix \(k\) over \(F\) such that:

1. \(k\) is admissible;
2. \(kM\) is \(r\)-triangular;
3. \((kM)_{\rho\rho}\ne 0\);
4. for every index \(i\) with \(\rho\le i\le \operatorname{rev}_n(\rho)\),
\[
v\bigl((kM)_{i\rho}\bigr)\le v\bigl((kM)_{\rho\rho}\bigr).
\]

**Proof.**
The unitary condition gives, for all indices \(i,\ell\),
\[
\sum_{j=0}^{n-1}\sigma(M_{\operatorname{rev}_n(j),i})\,M_{j\ell}
=
\begin{cases}
1,& i=\operatorname{rev}_n(\ell),\\
0,& i\ne \operatorname{rev}_n(\ell).
\end{cases}
\tag{1}
\]
Let
\[
W=\{i:\rho\le i\le \operatorname{rev}_n(\rho)\}.
\]
Using (1) with \(i=\operatorname{rev}_n(\rho)\) and \(\ell=\rho\), the right-hand side is \(1\). The triangularity of \(M\) and the unitary relation imply that the summands with \(j\notin W\) vanish: if \(j>\operatorname{rev}_n(\rho)\), then \(M_{j\rho}=0\), while if \(j<\rho\), then \(M_{\operatorname{rev}_n(j),\operatorname{rev}_n(\rho)}=0\). Hence at least one entry \(M_{j\rho}\) with \(j\in W\) is nonzero.

Choose \(a_0\in W\) where \(v(M_{a_0\rho})\) is maximal among the values \(v(M_{j\rho})\) with \(j\in W\). Since some entry in the column is nonzero, this maximal value is nonzero. If \(a_0\ne \operatorname{rev}_n(a_0)\), set \(a=a_0\). If \(a_0=\operatorname{rev}_n(a_0)\), suppose for contradiction that every maximizer in \(W\) is fixed by reversal. Then \(a_0\) is the unique maximizer in \(W\). Using (1) with \(i=\rho\) and \(\ell=\rho\), the sum over all \(j\) is \(0\), because \(\rho\ne \operatorname{rev}_n(\rho)\). The summand at \(j=a_0\) equals \(\sigma(M_{a_0\rho})M_{a_0\rho}\), and since \(a_0\) is reversal-fixed and \(\sigma\) preserves \(v\), its value is \(v(M_{a_0\rho})^2\). Every other summand has strictly smaller value: for \(j\in W\) maximality gives \(v(M_{\operatorname{rev}_n(j),\rho})\le v(M_{a_0\rho})\) and strictness for \(v(M_{j\rho})\), while summands with \(j\notin W\) vanish. The non-Archimedean triangle inequality then gives the sum of all summands other than the \(a_0\)-term a value strictly less than \(v(M_{a_0\rho})^2\). But the total sum is \(0\), so the \(a_0\)-term equals the negative of the rest, a contradiction. Thus there is a maximizer \(a\in W\) with \(a\ne \operatorname{rev}_n(a)\).

Because \(W\) is a reversal-invariant interval and \(a\ne \operatorname{rev}_n(a)\), there exists a permutation \(\pi\) of the index set that commutes with reversal, sends \(\rho\) to \(a\), and fixes every index outside \(W\). Let \(P\) be the permutation matrix with
\[
(PM)_{ij}=M_{\pi(i),j}.
\]
Then \(P\) is integral, since its entries are \(0\) and \(1\). A direct computation shows that the unitary condition for a permutation matrix is exactly commutation of the permutation with reversal, so \(P\) is unitary. Thus \(P\) is admissible.

The matrix \(PM\) is \(r\)-triangular. Indeed, if \(j<r\) and \(j<i\), then for \(i\in W\) we have \(\rho\le \pi(i)\), hence \(j<\pi(i)\), and triangularity of \(M\) gives \(M_{\pi(i),j}=0\); for \(i\notin W\), the permutation fixes \(i\), and the same conclusion follows from the \(r\)-triangularity of \(M\). Also,
\[
(PM)_{\rho\rho}=M_{\pi(\rho),\rho}=M_{a\rho}\ne 0.
\]
Finally, for \(i\in W\), the index \(\pi(i)\) also lies in \(W\), so maximality of \(a\) gives
\[
v\bigl((PM)_{i\rho}\bigr)
=
v\bigl(M_{\pi(i),\rho}\bigr)
\le
v(M_{a\rho})
=
v\bigl((PM)_{\rho\rho}\bigr).
\]
Taking \(k=P\) completes the proof. \(\square\)

<!-- lean: Formalism.UG.P.fIwasawa_E_fix -->
**Theorem 2 (Fixed vectors for an Iwasawa matrix).**
Let \(K\) be a field with a valuation \(u\) into the same value monoid, let \(\tau:K\to K\) be a ring homomorphism, and let \(m\ge 0\). Let \(\eta\) be an index, let \(z\in K^m\), and let \(c\in K\). Assume that for every index \(t\),
\[
z_t\ne 0\quad\Longrightarrow\quad \eta<t<\operatorname{rev}_m(\eta).
\]
Let \(e\) be the standard basis vector with \(e_{\operatorname{rev}_m(\eta)}=1\) and all other entries \(0\). Put
\[
E=E_\tau(e,z,c).
\]
Let \(w\in K^m\) satisfy
\[
w_\eta=0
\]
and
\[
w_t=0\qquad\text{whenever }\eta<t<\operatorname{rev}_m(\eta).
\]
Then
\[
E w=w.
\]

**Proof.**
Since \(e\) is supported only at \(\operatorname{rev}_m(\eta)\), we have
\[
\tau(e_{\operatorname{rev}_m(j)})=\delta_{j,\eta},
\qquad
e_i=\delta_{i,\operatorname{rev}_m(\eta)}.
\]
Thus the \(i\)-th coordinate of \(Ew\) is
\[
(Ew)_i
=
w_i
+z_i w_\eta
-\delta_{i,\operatorname{rev}_m(\eta)}
\sum_j \tau(z_{\operatorname{rev}_m(j)})w_j
+c\,\delta_{i,\operatorname{rev}_m(\eta)}w_\eta.
\]
Because \(w_\eta=0\), the second and fourth terms vanish, so it remains only to show that
\[
S=\sum_j \tau(z_{\operatorname{rev}_m(j)})w_j=0.
\]
If \(z_{\operatorname{rev}_m(j)}=0\), then the corresponding summand is zero. If \(z_{\operatorname{rev}_m(j)}\ne 0\), the hypothesis gives
\[
\eta<\operatorname{rev}_m(j)<\operatorname{rev}_m(\eta).
\]
Applying reversal, which preserves the open interval \((\eta,\operatorname{rev}_m(\eta))\), yields
\[
\eta<j<\operatorname{rev}_m(\eta),
\]
and hence \(w_j=0\). Therefore every summand of \(S\) is zero, so \(S=0\). It follows that \((Ew)_i=w_i\) for all \(i\), and \(Ew=w\). \(\square\)
