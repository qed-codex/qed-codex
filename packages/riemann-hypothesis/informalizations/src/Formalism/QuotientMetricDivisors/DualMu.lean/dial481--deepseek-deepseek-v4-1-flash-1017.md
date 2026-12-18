---
module: "src/Formalism/QuotientMetricDivisors/DualMu.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module defines a single proposition, the dual \(\mu\) identity. For every totally complex number field \(K\), every positive integer \(D\), every family \(X=(X_v)_v\) of invertible complex \(D\times D\) matrices indexed by the infinite places, and every \(\mathcal O_K\)-submodule \(R\subseteq K^D\) that is a \(K\)-lattice (finitely generated over \(\mathcal O_K\) and spanning \(K^D\) over \(K\)), it asserts that the \(\mu\)-invariant of the dual frame and dual lattice equals the logarithmic covolume functional divided by \(D\):
\[
\mu(e_D^*,X^{\dagger},R^{\vee})=\frac{\operatorname{lcv}(X,R)}{D}.
\]
The module only states this proposition; it contains no proof.

Let \(K\) be a number field with a star-ring structure, ring of integers \(\mathcal O_K\), discriminant \(\operatorname{disc}(K)\), and degree \([K:\mathbb Q]=\dim_{\mathbb Q}K\). Let \(n_K\) be the number of infinite places of \(K\). For an infinite place \(v\), write \(v:K\hookrightarrow\mathbb C\) for the associated complex embedding.

Let \(e_D\) be the standard basis of \(K^D\), and let \(e_D^*\) be its dual basis in the \(K\)-linear dual \((K^D)^*\). For a square complex matrix \(A\), write \(A^{-1}\) for its matrix inverse (the usual inverse when \(\det A\neq 0\), and the adjugate scaled by \((\det A)^{-1}\) in general).

For an \(\mathcal O_K\)-submodule \(L\) of a finite-dimensional \(K\)-vector space \(V\), its dual lattice is
\[
L^{\vee}=\{f\in\operatorname{Hom}_K(V,K): f(x)\in\mathcal O_K\text{ for all }x\in L\},
\]
where \(\mathcal O_K\) is identified with its image in \(K\). For a family \(X=(X_v)_v\) of complex matrices, its dual frame is
\[
X^{\dagger}(v)=\bigl((X_v)^{\mathsf T}\bigr)^{-1}.
\]

For a \(K\)-basis \(b=(b_i)_{i\in I}\) of \(V\) and \(x\in V\), write \(x=\sum_i x_i b_i\). Define
\[
\operatorname{vecAt}(b,v,x)_i=v(x_i),
\]
and
\[
\operatorname{fcoord}(b,X,v,x)=X_v^{-1}\cdot \operatorname{vecAt}(b,v,x).
\]
The raw realization is
\[
\operatorname{realizeRaw}(b,X)(x)(v,i,\epsilon)=
\begin{cases}
\operatorname{Re}\bigl(\operatorname{fcoord}(b,X,v,x)_i\bigr), & \epsilon=0,\\
\operatorname{Im}\bigl(\operatorname{fcoord}(b,X,v,x)_i\bigr), & \epsilon=1.
\end{cases}
\]
The realization \(\operatorname{realize}(b,X)\) is the same map, regarded as an additive map into the real Euclidean space
\(\ell^2(\Sigma_\infty(K)\times I\times\{0,1\})\) (where \(\Sigma_\infty(K)\) is the set of infinite places of \(K\)) equipped with the standard \(\ell^2\) inner product.

For an additive homomorphism \(\rho:V\to E\) into a finite-dimensional real inner product space \(E\), and an \(\mathcal O_K\)-submodule \(L\subseteq V\), put
\[
\operatorname{zl}(\rho,L)=\rho(L),
\]
considered as a \(\mathbb Z\)-submodule of \(E\). For a \(\mathbb Z\)-submodule \(M\subseteq E\), let
\[
\operatorname{rk}_{\mathbb Z}(M)=\dim_{\mathbb Z}M.
\]
If the induced topology on \(M\) is discrete, let \(\operatorname{covol}(M)\) be the square root of the determinant of the Gram matrix of an integral basis of \(M\); otherwise set \(\operatorname{covol}(M)=0\). Set
\[
\deg(M)=-\log(\operatorname{covol}(M)),
\qquad
\operatorname{slope}_{\mathbb Z}(M)=\frac{\deg(M)}{\operatorname{rk}_{\mathbb Z}(M)}.
\]
For \(\rho\) and \(L\) as above, set
\[
\operatorname{slope}(\rho,L)=\operatorname{slope}_{\mathbb Z}(\operatorname{zl}(\rho,L)).
\]

For an \(\mathcal O_K\)-submodule \(L\subseteq V\), let
\[
\operatorname{rk}_K(L)=\dim_K(K\cdot L),
\]
where \(K\cdot L\) is the \(K\)-span of \(L\) in \(V\). Define
\[
\operatorname{ht}(b,X,L)
=
2^{n_K\operatorname{rk}_K(L)}
\,|\operatorname{disc}(K)|^{-\operatorname{rk}_K(L)/2}
\,\operatorname{covol}\bigl(\operatorname{zl}(\operatorname{realize}(b,X),L)\bigr).
\]
Also set
\[
\operatorname{logDisc}(K)=\log|\operatorname{disc}(K)|,
\]
and for \(L\subseteq K^D\),
\[
\operatorname{lcv}(X,L)=\frac{2}{[K:\mathbb Q]}\log\bigl(\operatorname{ht}(e_D,X,L)\bigr).
\]
Finally, for a basis \(b\) of \(V\), a family \(X\), and an \(\mathcal O_K\)-submodule \(L\subseteq V\), define
\[
\mu(b,X,L)
=
2\operatorname{slope}(\operatorname{realize}(b,X),L)
-\log 2
+\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.DivisionValues.DualMu -->
**Definition 1 (The dual \(\mu\) identity proposition).** Let \(K\) be a number field with a star-ring structure and satisfying the totally complex condition. Let \(D\) be a positive integer. Let \(X=(X_v)_v\) be a family of \(D\times D\) complex matrices indexed by the infinite places of \(K\), such that \(\det X_v\) is a unit in \(\mathbb C\) for every \(v\). Let \(R\subseteq K^D\) be a \(K\)-lattice (that is, an \(\mathcal O_K\)-submodule that is finitely generated over \(\mathcal O_K\) and spans \(K^D\) over \(K\)). The proposition asserts that
\[
\mu(e_D^*,X^{\dagger},R^{\vee})=\frac{\operatorname{lcv}(X,R)}{D},
\]
where \(\mu(e_D^*,X^{\dagger},R^{\vee})\) is taken with \(V=(K^D)^*\), basis \(e_D^*\), matrix family \(X^{\dagger}\), and \(\mathcal O_K\)-submodule \(R^{\vee}\). This is the proposition defined by the module; it is not proved there.
