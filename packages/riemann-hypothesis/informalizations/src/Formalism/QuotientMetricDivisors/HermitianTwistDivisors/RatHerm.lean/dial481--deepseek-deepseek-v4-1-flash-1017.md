---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/RatHerm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module develops the linear algebra of a sesquilinear form defined by a square matrix over a number field with an involution, and then applies determinant identities for Gram matrices to two conditional global statements about local indices. The main conclusions are: an index-change hypothesis implies the local Gram formula for rational Hermitian forms; and this, together with an LCV basis formula and the existence of local bases, implies the rational Hermitian LCV formula. The central idea is that rational Hermitian data force the matrix of the form to be Hermitian and nonsingular, so the form is nondegenerate; Gram determinant identities then convert local index changes into valuations of Gram determinants. 

Throughout, let \(K\) be a number field equipped with an involution \(a\mapsto a^\dagger\). For an \(n\times n\) matrix \(H=(H_{ij})\) over \(K\), define the sesquilinear form
\[
\Phi_H(x,y)=\sum_{i,j} x_i^\dagger H_{ij} y_j
\]
on \(K^n\). It is conjugate-linear in the first variable and linear in the second. Let \(\varepsilon_i\) denote the \(i\)-th standard basis vector.

**Lemma 1 (Evaluation identities).** For all \(x,y\in K^n\),
\[
\Phi_H(x,y)=\sum_i x_i^\dagger (Hy)_i,
\]
and for every \(i\),
\[
\Phi_H(\varepsilon_i,y)=(Hy)_i.
\]
Thus the form is the usual Hermitian form with matrix \(H\).

**Lemma 2 (Hermitian matrices give symmetric forms).** If \(H_{ji}=H_{ij}^\dagger\) for all \(i,j\), then for all \(x,y\in K^n\),
\[
\Phi_H(x,y)^\dagger=\Phi_H(y,x).
\]
In particular, \(\Phi_H\) is a Hermitian symmetric form.

**Lemma 3 (Right separation from nonzero determinant).** If \(\det H\neq 0\), then \(\Phi_H\) is right-separating: whenever \(y\in K^n\) satisfies \(\Phi_H(x,y)=0\) for every \(x\), one has \(y=0\). Indeed, taking \(x=\varepsilon_i\) gives \((Hy)_i=0\) for all \(i\), so \(Hy=0\), and invertibility of \(H\) forces \(y=0\).

**Lemma 4 (Nondegeneracy).** If \(H\) is Hermitian and \(\det H\neq 0\), then \(\Phi_H\) is nondegenerate: both its left and right radicals are zero. The right radical vanishes by Lemma 3, and the left radical vanishes by combining Lemma 3 with the symmetry in Lemma 2.

Now let \(F\subseteq K\) be a subfield. Call \(F\) CM-compatible if for every ring embedding \(\sigma:K\to\mathbb C\) and every \(a\in F\),
\[
\sigma(a^\dagger)=\overline{\sigma(a)}.
\]
For an infinite place \(v\) of \(K\), write \(\sigma_v:K\to\mathbb C\) for the complex embedding representing \(v\) and \(H^{(v)}=(\sigma_v(H_{ij}))\). A rational Hermitian datum for \(H\) consists of complex matrices \(X_v\), one for each infinite place \(v\), such that:

- every entry of \(H\) lies in \(F\);
- each \(X_v\) is invertible;
- \((X_v^{-1})^{\mathsf H}X_v^{-1}=H^{(v)}\), where \(^{\mathsf H}\) denotes conjugate transpose.

**Lemma 5 (Entries are Hermitian).** If \(F\) is CM-compatible and \((H,X_v)\) is a rational Hermitian datum, then
\[
H_{ji}=H_{ij}^\dagger
\]
for all \(i,j\). The defining equation shows that \(H^{(v)}\) is a Hermitian complex matrix at any infinite place \(v\); hence \(\overline{\sigma_v(H_{ij})}=\sigma_v(H_{ji})\). CM-compatibility and injectivity of \(\sigma_v\) then give the claim.

**Lemma 6 (Determinants under embeddings).** Let \(F\subseteq K\) be a subfield and let \((H,X_v)\) be a rational Hermitian datum for \(F\). For every infinite place \(v\),
\[
\sigma_v(\det H)=\overline{\det(X_v^{-1})}\,\det(X_v^{-1}).
\]
This follows by taking determinants in \((X_v^{-1})^{\mathsf H}X_v^{-1}=H^{(v)}\).

**Lemma 7 (Inverse determinants are nonzero).** Let \(F\subseteq K\) be a subfield and let \((H,X_v)\) be a rational Hermitian datum for \(F\). Then \(\det(X_v^{-1})\neq 0\) for every infinite place \(v\), because \(X_v\) is invertible.

**Lemma 8 (Nonzero determinant of \(H\)).** Let \(F\subseteq K\) be a subfield and let \((H,X_v)\) be a rational Hermitian datum for \(F\). Then \(\det H\neq 0\). If \(\det H=0\), then applying Lemma 6 at any infinite place would give
\[
0=\overline{\det(X_v^{-1})}\,\det(X_v^{-1}),
\]
contradicting Lemma 7.

Next, for a \(D\times D\) matrix \(\Gamma\) over \(K\) and vectors \(u_1,\dots,u_m\in K^D\), define the Gram determinant
\[
G_\Gamma(u_1,\dots,u_m)=\det\bigl((u_a^\dagger \Gamma u_b)_{a,b}\bigr),
\]
where \(u_a^\dagger \Gamma u_b=\sum_{i,j}(u_{a,i})^\dagger \Gamma_{ij}u_{b,j}\).

**Lemma 9 (Standard basis).** For every \(D\times D\) matrix \(\Gamma\),
\[
G_\Gamma(\varepsilon_1,\dots,\varepsilon_D)=\det\Gamma.
\]

For a family \(f_1,\dots,f_d\in K^d\), let \(M_f\) be the matrix with \((M_f)_{ki}=f_i(k)\); equivalently, \(M_f\) is the transpose of the matrix whose rows are \(f_1,\dots,f_d\).

**Lemma 10 (Expansion in the standard basis).** For every \(i\),
\[
f_i=\sum_k (M_f)_{ki}\,\varepsilon_k.
\]

**Lemma 11 (Linear independence gives nonzero determinant).** If \(f_1,\dots,f_d\) are linearly independent over \(K\), then \(\det M_f\neq 0\). Indeed, the matrix with rows \(f_1,\dots,f_d\) is invertible, and taking transposes preserves invertibility and nonzero determinant.

**Lemma 12 (Gram determinant formula).** For every \(d\times d\) matrix \(H\) and every \(f_1,\dots,f_d\in K^d\),
\[
G_H(f_1,\dots,f_d)=\det(M_f)^\dagger\,\det(M_f)\,\det H.
\]
The Gram matrix is \(M_f^{\mathsf H} H M_f\), with multiplication ordered as \(M_f^{\mathsf H}\) times \(H\) times \(M_f\), so the formula follows from multiplicativity of the determinant and \(\det(M_f^{\mathsf H})=\det(M_f)^\dagger\).

We now introduce the local and global invariants appearing in the conditional statements. For a height-one prime \(w\) of \(\mathcal O_K\):

- \(\mathrm{conjPl}(w)\) (`conjPl`) is the conjugate height-one prime ideal obtained by applying the ring involution of \(\mathcal O_K\) to \(w\);
- \(\mathrm{vw}(w,a)\in\mathbb Z\) (`vw`) is the \(w\)-adic valuation of \(a\in K\), i.e., the multiplicity of \(w\) in the principal fractional ideal \(a\mathcal O_K\);
- \(\mathrm{lw}(w)=\frac{\log N(w)}{[K:\mathbb Q]}\in\mathbb R\) (`lw`) is the normalized logarithmic norm of \(w\);
- a family \(f_1,\dots,f_d\in K^d\) is a *local basis* of an \(\mathcal O_K\)-lattice \(L\subseteq K^d\) at \(w\) (`IsLocBasis`) if \(f_1,\dots,f_d\) are \(K\)-linearly independent and the \(\mathcal O_K\)-span of \(f_1,\dots,f_d\) has the same localization at \(w\) as \(L\) (with respect to the multiplicative set generated by elements \(s\in\mathcal O_K\setminus w\) whose conjugates also lie outside \(w\));
- \(\mathrm{idx}(w,A,B)\in\mathbb Z\) (`idx`) is the local lattice index of two \(\mathcal O_K\)-lattices \(A,B\subseteq K^d\) at \(w\), defined as
  \[
  \mathrm{idx}(w,A,B)=\operatorname{len}_{\mathcal O_K}\bigl(A_{(w)}/(A\cap B)_{(w)}\bigr)-\operatorname{len}_{\mathcal O_K}\bigl(B_{(w)}/(A\cap B)_{(w)}\bigr),
  \]
  where \(M_{(w)}=\{x\in K^d:\exists s\in\mathcal O_K\setminus w,\ sx\in M\}\) is the localization of \(M\) at \(w\) and \(\operatorname{len}_{\mathcal O_K}\) denotes \(\mathcal O_K\)-module length;
- \(\mathrm{jw}(H,w,T)\in\mathbb Z\) (`jw`) is the local Hermitian index of a lattice \(T\subseteq K^d\) at \(w\) with respect to \(\Phi_H\), defined by \(\mathrm{jw}(H,w,T)=\mathrm{idx}(w,T,T^*)\), where \(T^*=\{x\in K^d:\Phi_H(y,x)\in\mathcal O_K\ \text{for all }y\in T\}\) is the dual lattice of \(T\) under \(\Phi_H\).

For a family of invertible complex \(d\times d\) matrices \(X=(X_v)_v\) indexed by the infinite places of \(K\), a lattice \(L\subseteq K^d\), an infinite place \(v\), and a family \(e=(e_1,\dots,e_d)\) in \(K^d\):

- \(\mathrm{lcv}(X,L)\in\mathbb R\) (`lcv`) is the normalized logarithmic height \(\frac{2}{[K:\mathbb Q]}\log\mathrm{ht}(X,L)\), where
  \[
  \mathrm{ht}(X,L)=2^{n_{\mathrm{pl}}(K)\,\operatorname{rk}_K(L)}\,\lvert\operatorname{disc}(K)\rvert^{-\operatorname{rk}_K(L)/2}\,\operatorname{covol}\bigl(\rho_X(L)\bigr)
  \]
  is the Harder–Narasimhan height of \((L,X)\), with \(n_{\mathrm{pl}}(K)\) the number of infinite places of \(K\), \(\operatorname{rk}_K(L)=\dim_K(K\cdot L)\), \(\operatorname{disc}(K)\) the discriminant of \(K\), and \(\rho_X:K^d\to\mathbb R^{\{\text{infinite places of }K\}\times\{1,\dots,d\}\times\{0,1\}}\) the Euclidean realization sending \(x\) to the real and imaginary parts of \(X_v^{-1}\sigma_v(x)\) at each infinite place \(v\);
- \(\mathrm{gram}(X,v,e)\in M_d(\mathbb C)\) (`gram`) is the complex Gram matrix of \(e\) at \(v\) with \((a,c)\)-entry
  \[
  \mathrm{gram}(X,v,e)_{ac}=\sum_{i=1}^{d}\overline{\bigl(X_v^{-1}\sigma_v(e_a)\bigr)_i}\,\bigl(X_v^{-1}\sigma_v(e_c)\bigr)_i;
  \]
  in particular, for the standard basis \(\varepsilon=(\varepsilon_1,\dots,\varepsilon_d)\), \(\mathrm{gram}(X,v,\varepsilon)=(X_v^{-1})^{\mathsf H}X_v^{-1}\).

The index-change hypothesis `IdxChange` says: for every number field \(K\) with involution, every dimension \(d\), every \(\mathcal O_K\)-lattice \(L\subseteq K^d\), every linearly independent family \(e_1,\dots,e_d\in K^d\), every height-one prime \(w\), and every matrix \(\gamma\), if the family
\[
i\mapsto \sum_k \gamma_{ki} e_k
\]
is a local basis of \(L\) at \(w\), then
\[
\mathrm{idx}\bigl(w,\operatorname{span}_{\mathcal O_K}(e),L\bigr)=\mathrm{vw}(w,\det\gamma),
\]
and the same identity holds with \(w\) replaced by the conjugate prime \(\mathrm{conjPl}(w)\).

The local Gram assertion `JwGram` says: for every totally complex number field \(K\) with involution, every CM-compatible subfield \(F\subseteq K\), every rational Hermitian datum \((H,X_v)\), every \(\mathcal O_K\)-lattice \(T\subseteq K^d\), every height-one prime \(w\), and every local basis \(f_1,\dots,f_d\) of \(T\) at \(w\),
\[
\mathrm{jw}(H,w,T)=-\mathrm{vw}\bigl(w,G_H(f_1,\dots,f_d)\bigr).
\]

**Theorem 13 (Index change implies the local Gram formula).** If `IdxChange` holds, then `JwGram` holds.

Indeed, fix the data in `JwGram`. By Lemma 5, \(H\) is Hermitian, and by Lemma 8, \(\det H\neq 0\). Hence \(\Phi_H\) is nondegenerate by Lemma 4. Let \(M\) be the Gram matrix of the local basis \(f_1,\dots,f_d\). Its determinant is \(G_H(f_1,\dots,f_d)\), which is nonzero by Lemmas 11 and 12. Form the dual basis \(f'_j=\sum_k (M^{-1})_{kj} f_k\), so that \(\Phi_H(f_i,f'_j)=\delta_{ij}\). Using the nondegeneracy of \(\Phi_H\), the dual lattice of \(S_f=\operatorname{span}_{\mathcal O_K}(f)\) equals \(\operatorname{span}_{\mathcal O_K}(f')\). Because localization at \(w\) commutes with taking the dual lattice and \(S_f\) has the same localization at \(w\) as \(T\), the family \(f'_1,\dots,f'_d\) is a local basis of the dual lattice \(T^*\) at \(w\). Applying `IdxChange` with the identity matrix to \(T\) gives \(\mathrm{idx}(w,S_f,T)=\mathrm{vw}(w,1)=0\), and applying `IdxChange` with \(M^{-1}\) to \(T^*\) gives \(\mathrm{idx}(w,S_f,T^*)=\mathrm{vw}(w,\det(M^{-1}))=-\mathrm{vw}(w,\det M)\). Combining these with the additivity and antisymmetry of the local index (\(\mathrm{idx}(w,T,T^*)=\mathrm{idx}(w,S_f,T^*)-\mathrm{idx}(w,S_f,T)\)) and the definition of \(\mathrm{jw}\) gives the asserted identity
\[
\mathrm{jw}(H,w,T)=-\mathrm{vw}\bigl(w,\det M\bigr)=-\mathrm{vw}\bigl(w,G_H(f_1,\dots,f_d)\bigr).
\]

The LCV basis formula `LcvBasis` says: for every totally complex number field \(K\), every dimension \(d\), every family of complex \(d\times d\) matrices \(X_v\) with invertible determinants at all infinite places, every \(\mathcal O_K\)-lattice \(L\subseteq K^d\), and every linearly independent family \(e_1,\dots,e_d\in K^d\), the support of
\[
w\mapsto \mathrm{lw}(w)\,\mathrm{idx}\bigl(w,\operatorname{span}_{\mathcal O_K}(e),L\bigr)
\]
is finite and
\[
\mathrm{lcv}(X,L)
=
\frac{2}{[K:\mathbb Q]}\sum_v \log\bigl(\Re\det(\mathrm{gram}(X,v,e))\bigr)
+
2\sum_w^{\mathrm{fin}} \mathrm{lw}(w)\,\mathrm{idx}\bigl(w,\operatorname{span}_{\mathcal O_K}(e),L\bigr).
\]
Here \(\sum_w^{\mathrm{fin}}\) denotes the finite sum over the support.

The local-basis existence hypothesis `LocBasisEx` says: for every number field \(K\), every dimension \(d\), every \(\mathcal O_K\)-lattice \(L\subseteq K^d\), and every height-one prime \(w\), there exists a local basis \(f_1,\dots,f_d\) of \(L\) at \(w\).

The rational Hermitian LCV formula `RatHermLcv` says: for every totally complex number field \(K\), every CM-compatible subfield \(F\subseteq K\), every rational Hermitian datum \((H,X_v)\), and every \(\mathcal O_K\)-lattice \(T\subseteq K^d\), the support of
\[
w\mapsto \mathrm{lw}(w)\,\mathrm{jw}(H,w,T)
\]
is finite and
\[
\mathrm{lcv}(X,T)
=
-\sum_w^{\mathrm{fin}} \mathrm{lw}(w)\,\mathrm{jw}(H,w,T).
\]

**Theorem 14 (Rational Hermitian LCV formula).** If `LcvBasis`, `IdxChange`, and `LocBasisEx` hold, then `RatHermLcv` holds.

By Theorem 13, `IdxChange` gives `JwGram`. Fix the data in `RatHermLcv` and choose the standard basis \(\varepsilon_1,\dots,\varepsilon_d\), which is linearly independent. Apply `LcvBasis` to this basis to express \(\mathrm{lcv}(X,T)\). For each height-one prime \(w\), use `LocBasisEx` to choose a local basis \(f_{w,1},\dots,f_{w,d}\) of \(T\) at \(w\). Apply `JwGram` to this local basis:
\[
\mathrm{jw}(H,w,T)=-\mathrm{vw}\bigl(w,G_H(f_{w,1},\dots,f_{w,d})\bigr).
\]
By Lemma 10, \(f_{w,i}=\sum_k (M_{f_w})_{ki}\varepsilon_k\), and Lemma 12 expands \(G_H(f_{w,1},\dots,f_{w,d})\) as
\[
\det(M_{f_w})^\dagger\det(M_{f_w})\det H.
\]
Since \(\det M_{f_w}\neq 0\) (Lemma 11) and \(\det H\neq 0\) (Lemma 8), multiplicativity of \(\mathrm{vw}\) and the conjugation identity \(\mathrm{vw}(w,a^\dagger)=\mathrm{vw}(\mathrm{conjPl}(w),a)\) give
\[
\mathrm{jw}(H,w,T)=-\bigl(\mathrm{vw}(w,\det M_{f_w})+\mathrm{vw}(\mathrm{conjPl}(w),\det M_{f_w})+\mathrm{vw}(w,\det H)\bigr).
\]
Setting \(S=\operatorname{span}_{\mathcal O_K}(\varepsilon)\), the index-change hypothesis `IdxChange` applied with \(\gamma=M_{f_w}\) identifies the first two terms as \(\mathrm{idx}(w,S,T)\) and \(\mathrm{idx}(\mathrm{conjPl}(w),S,T)\), yielding
\[
\mathrm{jw}(H,w,T)=-\bigl(\mathrm{idx}(w,S,T)+\mathrm{idx}(\mathrm{conjPl}(w),S,T)+\mathrm{vw}(w,\det H)\bigr).
\]
For the archimedean term in `LcvBasis`, the definition of \(\mathrm{gram}\) on the standard basis and the rational Hermitian datum equation \((X_v^{-1})^{\mathsf H}X_v^{-1}=H^{(v)}\) give \(\mathrm{gram}(X,v,\varepsilon)=H^{(v)}\), so \(\det(\mathrm{gram}(X,v,\varepsilon))=\sigma_v(\det H)\). By Lemma 6, \(\sigma_v(\det H)=\lvert\det(X_v^{-1})\rvert^2\) is a nonnegative real number, whence \(\Re\det(\mathrm{gram}(X,v,\varepsilon))=\lvert\sigma_v(\det H)\rvert\) and therefore \(\log\bigl(\Re\det(\mathrm{gram}(X,v,\varepsilon))\bigr)=\log\lvert\sigma_v(\det H)\rvert\). Because \(\mathrm{conjPl}\) is an involution (hence bijective), reindexing via \(\mathrm{conjPl}\) together with conjugation symmetry of the weights, \(\mathrm{lw}(\mathrm{conjPl}(w))=\mathrm{lw}(w)\), ensures that the support of \(w\mapsto\mathrm{lw}(w)\,\mathrm{idx}(\mathrm{conjPl}(w),S,T)\) is finite and doubles the index sum, while the product formula for the nonzero element \(\det H\) (nonzero by Lemma 8) turns the \(\det H\) terms into the archimedean sum. The support finiteness follows from `LcvBasis` and the finite support supplied by the product formula. This yields precisely the equality and finiteness required by `RatHermLcv`.
