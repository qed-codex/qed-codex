---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/SumOfSquaresIdentityHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the sum-of-squares identity for a sign-twisted family of complex-linear endomorphisms of a complex inner product space. It expresses the sum of the squared norms of the vectors \(E_{ab}w\) as the inner product of \(w\) with the action of the signed Casimir operator \(2\operatorname{CasK}_\epsilon(E)-\operatorname{Cas}(E)\) on \(w\). The proof rests on three elementary facts: the sign matrix is symmetric, the sign-unitarity relation converts each squared norm into an inner product, and an operator identity rewrites the signed Casimir operator as a sum of sign-weighted compositions.

Fix a natural number \(n\) and write \(I_n=\{1,\dots,n\}\). A sign vector is a function \(\epsilon:I_n\to\Sigma\), where \(\Sigma\) is a two-element set; only equality of values of \(\epsilon\) is used. Define the sign matrix by
\[
\sigma_\epsilon(a,b)=
\begin{cases}
1, & \epsilon(a)=\epsilon(b),\\
-1, & \epsilon(a)\ne \epsilon(b).
\end{cases}
\]
For any ring \(A\), any sign vector \(\epsilon\), and any matrix \(X=(X_{ab})_{a,b\in I_n}\) with entries in \(A\), define
\[
\operatorname{CasK}_\epsilon(X)
=
\sum_{a,b\in I_n}
\begin{cases}
X_{ab}X_{ba}, & \epsilon(a)=\epsilon(b),\\
0, & \epsilon(a)\ne \epsilon(b),
\end{cases}
\]
and
\[
\operatorname{Cas}(X)=\sum_{a,b\in I_n}X_{ab}X_{ba}.
\]
Here \(X_{ab}X_{ba}\) is the ring product. In the endomorphism ring of a complex vector space, this product is composition with the right factor first: \(X_{ab}X_{ba}\) means apply \(X_{ba}\), then \(X_{ab}\).

Let \(V\) be a complex inner product space, and let \(E=(E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\). We say that \(E\) is \(\epsilon\)-unitary if for all \(a,b\in I_n\) and all \(x,y\in V\),
\[
\langle E_{ab}x,y\rangle
=
\sigma_\epsilon(a,b)\langle x,E_{ba}y\rangle,
\]
where \(\sigma_\epsilon(a,b)\) is viewed as a complex scalar.

<!-- lean: Formalism.REAL.WDA_sgn_symm -->
**Lemma 1 (Symmetry of the sign matrix).** For every natural number \(n\), every sign vector \(\epsilon\) on \(I_n\), and all \(a,b\in I_n\),
\[
\sigma_\epsilon(a,b)=\sigma_\epsilon(b,a).
\]

Indeed, the condition \(\epsilon(a)=\epsilon(b)\) is symmetric in \(a\) and \(b\).

<!-- lean: Formalism.REAL.WDA_norm -->
**Lemma 2 (Squared norm as a sign-twisted inner product).** Let \(n\) be a natural number, let \(V\) be a complex inner product space, let \(\epsilon\) be a sign vector on \(I_n\), and let \(E=(E_{ab})\) be an \(\epsilon\)-unitary family of complex-linear endomorphisms of \(V\). For all \(a,b\in I_n\) and \(x\in V\),
\[
\lVert E_{ab}x\rVert^2_{\mathbb C}
=
\sigma_\epsilon(a,b)\bigl\langle x,E_{ba}(E_{ab}x)\bigr\rangle,
\]
where the left-hand side is the real squared norm embedded in \(\mathbb C\).

By \(\epsilon\)-unitarity applied with \(y=E_{ab}x\),
\[
\langle E_{ab}x,E_{ab}x\rangle
=
\sigma_\epsilon(a,b)\bigl\langle x,E_{ba}(E_{ab}x)\bigr\rangle.
\]
The complex inner product identity \(\langle z,z\rangle=\lVert z\rVert^2_{\mathbb C}\) with \(z=E_{ab}x\) identifies the left-hand side with the embedded squared norm.

<!-- lean: Formalism.REAL.WDA_op -->
**Lemma 3 (Signed Casimir operator identity).** Let \(n\) be a natural number, let \(V\) be a complex inner product space, let \(\epsilon\) be a sign vector on \(I_n\), and let \(E=(E_{ab})\) be a family of complex-linear endomorphisms of \(V\). Then, in the endomorphism ring of \(V\),
\[
2\operatorname{CasK}_\epsilon(E)-\operatorname{Cas}(E)
=
\sum_{a,b\in I_n}\sigma_\epsilon(a,b)\,E_{ab}E_{ba},
\]
where \(2\) denotes repeated addition in the endomorphism ring, \(\sigma_\epsilon(a,b)\) is viewed as a complex scalar, and \(E_{ab}E_{ba}\) is composition: apply \(E_{ba}\) first, then \(E_{ab}\).

For each fixed \(a,b\), set \(X_{ab}=E_{ab}E_{ba}\). The corresponding summand on the left is \(2X_{ab}-X_{ab}=X_{ab}\) when \(\epsilon(a)=\epsilon(b)\), and \(0-X_{ab}=-X_{ab}\) otherwise. These are exactly \(\sigma_\epsilon(a,b)X_{ab}\). Summing over all \(a,b\in I_n\) gives the identity.

<!-- lean: Formalism.REAL.sumOfSquaresIdentity_holds -->
**Theorem 4 (Sum-of-squares identity).** Let \(n\) be a natural number, let \(V\) be a complex inner product space, let \(\epsilon\) be a sign vector on \(I_n\), let \(E=(E_{ab})\) be an \(\epsilon\)-unitary family of complex-linear endomorphisms of \(V\), and let \(w\in V\). Then
\[
\left(\sum_{a,b\in I_n}\lVert E_{ab}w\rVert^2\right)_{\mathbb C}
=
\left\langle
w,
\bigl(2\operatorname{CasK}_\epsilon(E)-\operatorname{Cas}(E)\bigr)w
\right\rangle,
\]
where the left-hand side is the real sum embedded in \(\mathbb C\).

By Lemma 3 and the composition convention \(E_{ab}E_{ba}w=E_{ab}(E_{ba}w)\),
\[
\left\langle
w,
\bigl(2\operatorname{CasK}_\epsilon(E)-\operatorname{Cas}(E)\bigr)w
\right\rangle
=
\sum_{a,b\in I_n}
\sigma_\epsilon(a,b)
\bigl\langle w,E_{ab}(E_{ba}w)\bigr\rangle,
\]
using linearity of the inner product in its second argument to move the scalar and the finite sum outside.

On the other hand, Lemma 2 applied with \(x=w\) gives
\[
\left(\sum_{a,b\in I_n}\lVert E_{ab}w\rVert^2\right)_{\mathbb C}
=
\sum_{a,b\in I_n}
\sigma_\epsilon(a,b)
\bigl\langle w,E_{ba}(E_{ab}w)\bigr\rangle.
\]
It remains to compare the two sums. Interchanging the two finite summations and renaming the indices gives
\[
\sum_{a,b\in I_n}
\sigma_\epsilon(a,b)
\bigl\langle w,E_{ab}(E_{ba}w)\bigr\rangle
=
\sum_{a,b\in I_n}
\sigma_\epsilon(b,a)
\bigl\langle w,E_{ba}(E_{ab}w)\bigr\rangle.
\]
By Lemma 1, \(\sigma_\epsilon(b,a)=\sigma_\epsilon(a,b)\), so the right-hand side equals the sum obtained from Lemma 2. Hence the two sides agree, proving the identity.
