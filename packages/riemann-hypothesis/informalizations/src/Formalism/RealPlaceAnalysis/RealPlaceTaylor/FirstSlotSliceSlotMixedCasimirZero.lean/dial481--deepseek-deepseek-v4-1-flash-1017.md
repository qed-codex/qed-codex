---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/FirstSlotSliceSlotMixedCasimirZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results are the stability theorem for positive arrays and the implication from three structural conditions to the positivity condition. The central idea is to split the array Casimir operator into position and pointwise parts, use permutation symmetry to reduce all mixed Casimir terms to the first position, and control that first position by a first-slice decomposition. The module also proves that the compact Casimir span condition implies the Casimir array condition, and it establishes the symmetric-slice mixed-Casimir identity.

Let \(\mathrm{Fin}_n=\{0,\dots,n-1\}\), and fix a sign function \(\varepsilon:\mathrm{Fin}_n\to\{\pm 1\}\). For a complex vector space \(V\), let \(A_{n,j}(V)\) denote the vector space of all functions
\[
F:\big(\mathrm{Fin}_j\to \mathrm{Fin}_n\times\mathrm{Fin}_n\big)\to V,
\]
and write \(F(\alpha)\) for the value at \(\alpha\). If \(V\) is a complex inner product space, \(A_{n,j}(V)\) is given the \(2\)-sum inner product
\[
\langle F,G\rangle=\sum_{\alpha}\langle F(\alpha),G(\alpha)\rangle
\]
and norm \(\lVert F\rVert^2=\sum_{\alpha}\lVert F(\alpha)\rVert^2\). For \(\alpha\) and \(i\in\mathrm{Fin}_j\), \(c,d\in\mathrm{Fin}_n\), write \(\alpha[i\mapsto(c,d)]\) for the function obtained by replacing the \(i\)-th entry. All products of endomorphisms are compositions, with the right factor applied first.

For \(i\in\mathrm{Fin}_j\) and \(c,d\in\mathrm{Fin}_n\), define the factor action \(\operatorname{fact}_{i,c,d}\) on \(A_{n,j}(V)\) by
\[
(\operatorname{fact}_{i,c,d}F)(\alpha)
=\mathbf{1}_{(\alpha i)_1=c}F\bigl(\alpha[i\mapsto(d,(\alpha i)_2)]\bigr)
-\mathbf{1}_{(\alpha i)_2=d}F\bigl(\alpha[i\mapsto((\alpha i)_1,c)]\bigr).
\]
For a family \(E=(E_{c,d})_{c,d\in\mathrm{Fin}_n}\) of endomorphisms of \(V\), define the pointwise action
\[
(\operatorname{pt}_{c,d}^{E}F)(\alpha)=E_{c,d}(F(\alpha)),
\]
the total position action
\[
\operatorname{pos}_{c,d}=\sum_{i\in\mathrm{Fin}_j}\operatorname{fact}_{i,c,d},
\]
and the array action
\[
\mathcal{A}^{(j)}_{c,d}=\operatorname{pos}_{c,d}+\operatorname{pt}_{c,d}^{E}.
\]
For a permutation \(\sigma\) of \(\mathrm{Fin}_j\), define
\[
(\operatorname{perm}_{\sigma}F)(\alpha)=F(\alpha\circ\sigma).
\]
For \(\alpha':\mathrm{Fin}_j\to\mathrm{Fin}_n\times\mathrm{Fin}_n\), define the first-position slice
\[
(\operatorname{slice}_{\alpha'}F)(\beta)=F(\operatorname{cons}(\beta(0),\alpha')),
\]
where \(\operatorname{cons}(x,\alpha')\) is the function on \(\mathrm{Fin}_{j+1}\) with value \(x\) at \(0\) and value \(\alpha'(k)\) at \(k+1\).

For a family \(T=(T_{a,b})\) of endomorphisms, define the compact Casimir operator
\[
\mathcal{C}_{\varepsilon}(T)=\sum_{a,b:\ \varepsilon(a)=\varepsilon(b)}T_{a,b}T_{b,a}.
\]
For the family \(E\), define the mixed Casimir operators
\[
\mathcal{M}_{\varepsilon,E,i}
=\sum_{c,d:\ \varepsilon(c)=\varepsilon(d)}\operatorname{fact}_{i,c,d}\,\operatorname{pt}_{d,c}^{E}.
\]
A submodule \(S\) is called \((\varepsilon,T)\)-stable if \(T_{a,b}S\subseteq S\) for all \(a,b\) with \(\varepsilon(a)=\varepsilon(b)\). Let \(\mathcal{K}_{\varepsilon,T}(x)\) be the smallest \((\varepsilon,T)\)-stable submodule containing \(x\). Define the admissible-array submodule
\[
\mathcal{V}^{(j)}_{\varepsilon,E,u}
=\Bigl\{F\in A_{n,j}(V):\ \forall\alpha,\ 
F(\alpha)\in
\begin{cases}
\mathcal{K}_{\varepsilon,E}(u),& \text{if }\forall i,\ \varepsilon((\alpha i)_1)\ne\varepsilon((\alpha i)_2),\\
0,&\text{otherwise}
\end{cases}
\Bigr\}.
\]
Let
\[
\operatorname{Sym}_{n,j}(V)=\{F\in A_{n,j}(V):\operatorname{perm}_{\sigma}F=F\text{ for every }\sigma\}.
\]

For auxiliary scalar data, put
\[
\rho_C^{\varepsilon}(a)=\frac12\Bigl(\#\{b:a<b,\ \varepsilon(b)=\varepsilon(a)\}
-\#\{b:b<a,\ \varepsilon(b)=\varepsilon(a)\}\Bigr),
\]
\[
\rho_N^{\varepsilon}(a)=\frac12\Bigl(\#\{b:a<b,\ \varepsilon(b)\ne\varepsilon(a)\}
-\#\{b:b<a,\ \varepsilon(b)\ne\varepsilon(a)\}\Bigr),
\]
and
\[
\operatorname{sgn}_{\varepsilon}(a,b)=
\begin{cases}1,&\varepsilon(a)=\varepsilon(b),\\ -1,&\varepsilon(a)\ne\varepsilon(b).\end{cases}
\]
For \(\lambda:\mathrm{Fin}_n\to\mathbb R\), define \(\Lambda_{\varepsilon}(\lambda):\mathrm{Fin}_n\to\mathbb R\) by
\[
\Lambda_{\varepsilon}(\lambda)_a
=\lambda_a+\rho_N^{\varepsilon}(a)-\rho_C^{\varepsilon}(a).
\]
Let \(r_{a,b}:\mathrm{Fin}_n\to\mathbb R\) be the root vector \(r_{a,b}(c)=\delta_{a,c}-\delta_{b,c}\). For \(w:\mathrm{Fin}_n\to\mathbb R\), write \(\lVert w\rVert_2^2=\sum_a w_a^2\), and define
\[
c_{\varepsilon}(\mu)=\lVert\mu+\rho_C^{\varepsilon}\rVert_2^2-\lVert\rho_C^{\varepsilon}\rVert_2^2.
\]

For a family \(T\) on a complex vector space, we say that \(T\) satisfies the same-sign commutation relations (with respect to \(\varepsilon\)) if for all \(a,b,c,d\) with \(\varepsilon(a)=\varepsilon(b)\) and \(\varepsilon(c)=\varepsilon(d)\),
\[
T_{a,b}T_{c,d}-T_{c,d}T_{a,b}
=\delta_{b,c}T_{a,d}-\delta_{d,a}T_{c,b}.
\]
We say that \(E\) satisfies the full \(\mathfrak{gl}_n\) commutation relations if the same identity holds for all \(a,b,c,d\) without the \(\varepsilon\)-conditions. A vector \(x\) is an \(E\)-weight vector of weight \(\mu:\mathrm{Fin}_n\to\mathbb R\) if \(E_{a,a}x=\mu_a x\) for all \(a\), and an \((\varepsilon,E)\)-highest-weight vector of weight \(\mu\) if it is an \(E\)-weight vector of weight \(\mu\) and \(E_{a,b}x=0\) for all \(a<b\) with \(\varepsilon(a)=\varepsilon(b)\). We say that \(E\) satisfies the \(\varepsilon\)-unitarity condition if
\[
\langle E_{a,b}x,y\rangle
=\operatorname{sgn}_{\varepsilon}(a,b)\langle x,E_{b,a}y\rangle
\]
for all \(a,b,x,y\).

For a weight \(\Lambda:\mathrm{Fin}_n\to\mathbb R\), set \(T^{+}_{\varepsilon}(\Lambda)=\{\Lambda+r_{a,b}:a<b,\ \varepsilon(a)\ne\varepsilon(b)\}\), and define the positive-root isotypic submodule
\[
V^{+}_{\varepsilon,E,\Lambda,u}
=\bigvee_{\substack{y\in\mathcal{V}^{(1)}_{\varepsilon,E,u}\\ \exists\mu\in T^{+}_{\varepsilon}(\Lambda),\ y\text{ is }(\varepsilon,\mathcal{A}^{(1)})\text{-highest-weight of weight }\mu}}
\mathcal{K}_{\varepsilon,\mathcal{A}^{(1)}}(y)
\]
and the positive-array submodule
\[
\mathcal{N}^{(j)}_{\varepsilon,E,\Lambda,u}
=\mathcal{V}^{(j+1)}_{\varepsilon,E,u}
\cap\operatorname{Sym}_{n,j+1}(V)
\cap\bigcap_{\alpha'}\operatorname{slice}_{\alpha'}^{-1}\bigl(V^{+}_{\varepsilon,E,\Lambda,u}\bigr).
\]

We record the six structural properties referenced in the main theorems below.
- The **compact Casimir span property** states that for every complex vector space \(W\), every \(n,\varepsilon\), every family \(F\) on \(W\) satisfying the same-sign commutation relations, every \(\mu:\mathrm{Fin}_n\to\mathbb R\), and every \((\varepsilon,F)\)-highest-weight vector \(x\in W\) of weight \(\mu\), one has
\[
\mathcal{C}_{\varepsilon}(F)y=c_{\varepsilon}(\mu)y
\]
for every \(y\in\mathcal{K}_{\varepsilon,F}(x)\).
- The **Casimir array property** states that for every complex inner product space \(V\) and every \(n,\varepsilon,E,\Lambda,u,j\): first, if \(E\) satisfies the full \(\mathfrak{gl}_n\) commutation relations, \(u\) is an \((\varepsilon,E)\)-highest-weight vector of weight \(\Lambda\), and \(F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}\), then
\[
\mathcal{C}_{\varepsilon}(\mathcal{A}^{(j)})F
=\mathcal{C}_{\varepsilon}(\operatorname{pos})F
+c_{\varepsilon}(\Lambda)F
+2\sum_{i\in\mathrm{Fin}_j}\mathcal{M}_{\varepsilon,E,i}F;
\]
second, for every \(F\in A_{n,j}(V)\),
\[
0\le \operatorname{Re}\langle F,\mathcal{C}_{\varepsilon}(\operatorname{pos})F\rangle.
\]
- The **symmetric-slice mixed-Casimir property** states that for every complex inner product space \(V\), every \(n,\varepsilon,E,j\), and every \(F\in A_{n,j+1}(V)\), one has
\[
F\in\operatorname{Sym}_{n,j+1}(V)
\implies
\langle F,\mathcal{M}_{\varepsilon,E,i}F\rangle
=\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle
\quad\text{for all }i\in\mathrm{Fin}_{j+1},
\]
and
\[
\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle
=\sum_{\alpha'}\bigl\langle \operatorname{slice}_{\alpha'}F,
\mathcal{M}_{\varepsilon,E,0}(\operatorname{slice}_{\alpha'}F)\bigr\rangle.
\]
- The **positive-slice mixed-Casimir lower bound** states that for every complex inner product space \(V\) and every \(n,\varepsilon,E,\lambda,g,u\), if \(E\) satisfies the full \(\mathfrak{gl}_n\) commutation relations and the \(\varepsilon\)-unitarity condition, \(u\) is an \((\varepsilon,E)\)-highest-weight vector of weight \(\Lambda_{\varepsilon}(\lambda)\), the space \(\mathcal{K}_{\varepsilon,E}(u)\) is finite-dimensional, and \(g\le\lambda_a-\lambda_b\) for all \(a<b\) with \(\varepsilon(a)\ne\varepsilon(b)\), then for every \(F\in V^{+}_{\varepsilon,E,\Lambda_{\varepsilon}(\lambda),u}\),
\[
(g-2n)\lVert F\rVert^2
\le \operatorname{Re}\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle.
\]
- The **positive-array Casimir lower bound** states that under the same hypotheses on \(V,n,\varepsilon,E,\lambda,g,u\), for every \(j\) and every \(F\in\mathcal{N}^{(j)}_{\varepsilon,E,\Lambda_{\varepsilon}(\lambda),u}\),
\[
\bigl(c_{\varepsilon}(\Lambda_{\varepsilon}(\lambda))
+2(j+1)(g-2n)\bigr)\lVert F\rVert^2
\le
\operatorname{Re}\langle F,\mathcal{C}_{\varepsilon}(\mathcal{A}^{(j+1)})F\rangle.
\]
- The **positive-array stability property** states that for every complex inner product space \(V\) and every \(n,\varepsilon,E,\Lambda,u,j\), the submodule \(\mathcal{N}^{(j)}_{\varepsilon,E,\Lambda,u}\) is \((\varepsilon,\mathcal{A}^{(j+1)})\)-stable.

<!-- lean: Formalism.REAL.indexArray_ext -->
**Lemma 1 (Extensionality for arrays).** Two arrays in \(A_{n,j}(V)\) are equal if they agree at every index function \(\alpha\).

This is immediate from the definition of functions.

<!-- lean: Formalism.REAL.factorAction_apply -->
**Lemma 2 (Evaluation of the factor action).** For \(i\in\mathrm{Fin}_j\), \(c,d\in\mathrm{Fin}_n\), \(F\in A_{n,j}(V)\), and \(\alpha\),
\[
(\operatorname{fact}_{i,c,d}F)(\alpha)
=\mathbf{1}_{(\alpha i)_1=c}F\bigl(\alpha[i\mapsto(d,(\alpha i)_2)]\bigr)
-\mathbf{1}_{(\alpha i)_2=d}F\bigl(\alpha[i\mapsto((\alpha i)_1,c)]\bigr).
\]

This is the definition evaluated at \(\alpha\).

<!-- lean: Formalism.REAL.pointwiseAction_apply -->
**Lemma 3 (Evaluation of the pointwise action).** For \(c,d\in\mathrm{Fin}_n\), \(F\in A_{n,j}(V)\), and \(\alpha\),
\[
(\operatorname{pt}_{c,d}^{E}F)(\alpha)=E_{c,d}(F(\alpha)).
\]

This is immediate from the definition.

<!-- lean: Formalism.REAL.permutePositions_apply -->
**Lemma 4 (Evaluation of the permutation action).** For a permutation \(\sigma\) of \(\mathrm{Fin}_j\), \(F\in A_{n,j}(V)\), and \(\alpha\),
\[
(\operatorname{perm}_{\sigma}F)(\alpha)=F(\alpha\circ\sigma).
\]

This is immediate from the definition.

<!-- lean: Formalism.REAL.firstPositionSlice_apply -->
**Lemma 5 (Evaluation of the first-position slice).** For \(\alpha':\mathrm{Fin}_j\to\mathrm{Fin}_n\times\mathrm{Fin}_n\), \(F\in A_{n,j+1}(V)\), and \(\beta:\mathrm{Fin}_1\to\mathrm{Fin}_n\times\mathrm{Fin}_n\),
\[
(\operatorname{slice}_{\alpha'}F)(\beta)=F(\operatorname{cons}(\beta(0),\alpha')).
\]

This is immediate from the definition.

<!-- lean: Formalism.REAL.indexArray_sum_apply -->
**Lemma 6 (Evaluation commutes with finite sums).** For any finite set \(I\), any family \((F_i)_{i\in I}\) in \(A_{n,j}(V)\), and any \(\alpha\),
\[
\Bigl(\sum_{i\in I}F_i\Bigr)(\alpha)=\sum_{i\in I}F_i(\alpha).
\]

This follows from linearity of evaluation.

<!-- lean: Formalism.REAL.mem_admissibleArrays -->
**Lemma 7 (Membership criterion for admissible arrays).** For \(F\in A_{n,j}(V)\),
\[
F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}
\iff
\forall\alpha,\ 
F(\alpha)\in
\begin{cases}
\mathcal{K}_{\varepsilon,E}(u),& \text{if }\forall i,\ \varepsilon((\alpha i)_1)\ne\varepsilon((\alpha i)_2),\\
0,&\text{otherwise}.
\end{cases}
\]

This is the defining pointwise description of the admissible-array submodule.

<!-- lean: Formalism.REAL.sum_update_involution -->
**Lemma 8 (Reindexing by an involution).** Let \(X\) be a finite set, \(M\) an additive commutative monoid, \(i\in\mathrm{Fin}_j\), and \(\sigma:X\to X\) an involution, so \(\sigma(\sigma(x))=x\) for all \(x\). For any predicate \(P\) on \(X\) and any \(f:(X^{\mathrm{Fin}_j})^2\to M\),
\[
\sum_{\alpha}
\mathbf{1}_{P(\alpha_i)}f\bigl(\alpha[i\mapsto\sigma(\alpha_i)],\alpha\bigr)
=
\sum_{\beta}
\mathbf{1}_{P(\sigma(\beta_i))}f\bigl(\beta,\beta[i\mapsto\sigma(\beta_i)]\bigr).
\]

The map \(\alpha\mapsto\alpha[i\mapsto\sigma(\alpha_i)]\) is an involution, so it permutes the summation index.

<!-- lean: Formalism.REAL.indexArray_inner -->
**Lemma 9 (Inner product as a sum over indices).** For \(F,G\in A_{n,j}(V)\),
\[
\langle F,G\rangle=\sum_{\alpha}\langle F(\alpha),G(\alpha)\rangle.
\]

This is the definition of the \(2\)-sum inner product.

<!-- lean: Formalism.REAL.inner_positionAction -->
**Lemma 10 (Adjointness of the factor action).** For \(i\in\mathrm{Fin}_j\), \(c,d\in\mathrm{Fin}_n\), and \(F,G\in A_{n,j}(V)\),
\[
\langle \operatorname{fact}_{i,c,d}F,G\rangle
=
\langle F,\operatorname{fact}_{i,d,c}G\rangle.
\]

Expand both sides by Lemma 9, apply Lemma 2, and reindex the two resulting sums by the involutions from Lemma 8.

<!-- lean: Formalism.REAL.inner_totalPositionAction -->
**Lemma 11 (Adjointness of the total position action).** For \(c,d\in\mathrm{Fin}_n\) and \(F,G\in A_{n,j}(V)\),
\[
\langle \operatorname{pos}_{c,d}F,G\rangle
=
\langle F,\operatorname{pos}_{d,c}G\rangle.
\]

Sum Lemma 10 over \(i\in\mathrm{Fin}_j\).

<!-- lean: Formalism.REAL.compactCasimir_apply -->
**Lemma 12 (Evaluation of the compact Casimir operator).** For a family \(T\) on \(W\), \(\varepsilon\), and \(x\in W\),
\[
\mathcal{C}_{\varepsilon}(T)x
=\sum_{a,b:\ \varepsilon(a)=\varepsilon(b)}T_{a,b}(T_{b,a}x).
\]

This is the definition of \(\mathcal{C}_{\varepsilon}(T)\).

<!-- lean: Formalism.REAL.compactCasimir_add -->
**Lemma 13 (Additivity of the compact Casimir operator).** Let \(S\) and \(R\) be families of endomorphisms of \(W\) such that
\[
S_{a,b}R_{c,d}=R_{c,d}S_{a,b}
\]
for all \(a,b,c,d\). Then
\[
\mathcal{C}_{\varepsilon}(S+R)
=
\mathcal{C}_{\varepsilon}(S)+\mathcal{C}_{\varepsilon}(R)
+2\sum_{a,b:\ \varepsilon(a)=\varepsilon(b)}S_{a,b}R_{b,a}.
\]

Expand \((S_{a,b}+R_{a,b})(S_{b,a}+R_{b,a})\) and sum over all pairs \((a,b)\) with \(\varepsilon(a)=\varepsilon(b)\). Reindexing the cross sum \(\sum_{\varepsilon(a)=\varepsilon(b)} R_{a,b}S_{b,a}\) by swapping \(a\) and \(b\) (which preserves \(\varepsilon(a)=\varepsilon(b)\)) gives \(\sum_{\varepsilon(a)=\varepsilon(b)} R_{b,a}S_{a,b}\), which equals \(\sum_{\varepsilon(a)=\varepsilon(b)} S_{a,b}R_{b,a}\) by the commutation hypothesis; combining the two cross sums yields the factor of \(2\).

<!-- lean: Formalism.REAL.factorAction_mul_pointwiseAction -->
**Lemma 14 (Factor and pointwise actions commute).** For all \(i,a,b,c,d\),
\[
\operatorname{fact}_{i,a,b}\operatorname{pt}_{c,d}^{E}
=
\operatorname{pt}_{c,d}^{E}\operatorname{fact}_{i,a,b}.
\]

Evaluate both composites at an arbitrary \(\alpha\) using Lemmas 2 and 3.

<!-- lean: Formalism.REAL.totalPositionAction_mul_pointwiseAction -->
**Lemma 15 (Total position and pointwise actions commute).** For all \(a,b,c,d\),
\[
\operatorname{pos}_{a,b}\operatorname{pt}_{c,d}^{E}
=
\operatorname{pt}_{c,d}^{E}\operatorname{pos}_{a,b}.
\]

Sum Lemma 14 over the position index.

<!-- lean: Formalism.REAL.sum_positionMixedCasimir -->
**Lemma 16 (Sum of mixed Casimir operators).** For all \(\varepsilon,E\),
\[
\sum_{i\in\mathrm{Fin}_j}\mathcal{M}_{\varepsilon,E,i}
=
\sum_{c,d:\ \varepsilon(c)=\varepsilon(d)}
\operatorname{pos}_{c,d}\operatorname{pt}_{d,c}^{E}.
\]

Interchange the sums over \(i\), \(c\), and \(d\) in the definition of \(\mathcal{M}_{\varepsilon,E,i}\).

<!-- lean: Formalism.REAL.compactSpan_invariant -->
**Lemma 17 (The invariant span is invariant).** For every \(\varepsilon,T,x\), the submodule \(\mathcal{K}_{\varepsilon,T}(x)\) is \((\varepsilon,T)\)-stable.

By definition, \(\mathcal{K}_{\varepsilon,T}(x)\) is the intersection of all \((\varepsilon,T)\)-stable submodules containing \(x\). For \(y\) in the intersection and \(\varepsilon(a)=\varepsilon(b)\), \(T_{a,b}y\) lies in every such submodule, hence in the intersection.

<!-- lean: Formalism.REAL.admissibleArrays_apply_mem -->
**Lemma 18 (Values of admissible arrays lie in the invariant span).** If \(F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}\), then for every \(\alpha\),
\[
F(\alpha)\in\mathcal{K}_{\varepsilon,E}(u).
\]

Use Lemma 7; when the \(\varepsilon\)-condition fails, the value is zero, and zero belongs to every submodule.

<!-- lean: Formalism.REAL.admissibleArrays_apply_eq_zero -->
**Lemma 19 (Vanishing on forbidden indices).** If \(F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}\) and for some \(i\in\mathrm{Fin}_j\) one has \(\varepsilon((\alpha i)_1)=\varepsilon((\alpha i)_2)\), then
\[
F(\alpha)=0.
\]

Use Lemma 7 and the fact that the zero submodule contains only \(0\).

<!-- lean: Formalism.REAL.compactCasimir_pointwiseAction_apply -->
**Lemma 20 (Compact Casimir of the pointwise action).** Let \(\operatorname{pt}^{E}\) denote the family \((\operatorname{pt}_{a,b}^{E})_{a,b}\) of endomorphisms of \(A_{n,j}(V)\). For every \(F\) and \(\alpha\),
\[
\bigl(\mathcal{C}_{\varepsilon}(\operatorname{pt}^{E})F\bigr)(\alpha)
=
\mathcal{C}_{\varepsilon}(E)(F(\alpha)).
\]

Use Lemma 12 twice and Lemma 6 to move evaluation inside the finite sums.

<!-- lean: Formalism.REAL.casArr_of -->
**Theorem 21 (The compact Casimir span property implies the Casimir array property).** If the compact Casimir span property holds, then the Casimir array property holds.

For the decomposition, write \(\mathcal{A}^{(j)}=\operatorname{pos}+\operatorname{pt}^{E}\). The position and pointwise actions commute by Lemma 15, so Lemma 13 gives
\[
\mathcal{C}_{\varepsilon}(\mathcal{A}^{(j)})
=\mathcal{C}_{\varepsilon}(\operatorname{pos})
+\mathcal{C}_{\varepsilon}(\operatorname{pt}^{E})
+2\sum_{a,b:\ \varepsilon(a)=\varepsilon(b)}
\operatorname{pos}_{a,b}\operatorname{pt}_{b,a}^{E}.
\]
Lemma 16 identifies the last sum with \(\sum_i\mathcal{M}_{\varepsilon,E,i}\). For \(F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}\), Lemma 20 gives
\[
\bigl(\mathcal{C}_{\varepsilon}(\operatorname{pt}^{E})F\bigr)(\alpha)
=\mathcal{C}_{\varepsilon}(E)(F(\alpha)).
\]
By Lemma 18, \(F(\alpha)\in\mathcal{K}_{\varepsilon,E}(u)\). Since \(E\) satisfies the full \(\mathfrak{gl}_n\) commutation relations, it satisfies the same-sign commutation relations, and \(u\) is an \((\varepsilon,E)\)-highest-weight vector of weight \(\Lambda\), so the compact Casimir span property yields
\[
\mathcal{C}_{\varepsilon}(E)(F(\alpha))=c_{\varepsilon}(\Lambda)F(\alpha).
\]
Thus the decomposition in the Casimir array property follows.

For nonnegativity, expand \(\mathcal{C}_{\varepsilon}(\operatorname{pos})\) and use Lemma 11:
\[
\langle F,\operatorname{pos}_{a,b}\operatorname{pos}_{b,a}F\rangle
=
\langle \operatorname{pos}_{b,a}F,\operatorname{pos}_{b,a}F\rangle.
\]
Its real part is the square of the norm of \(\operatorname{pos}_{b,a}F\), hence is nonnegative. Summing over the allowed pairs gives the required inequality.

<!-- lean: Formalism.REAL.update_comp_perm -->
**Lemma 22 (Updating after a permutation).** For a permutation \(\sigma\) of \(\mathrm{Fin}_j\), \(\alpha:\mathrm{Fin}_j\to X\), \(i\in\mathrm{Fin}_j\), and \(x\in X\),
\[
\bigl(k\mapsto \alpha[i\mapsto x](\sigma(k))\bigr)
=
(\alpha\circ\sigma)[\sigma^{-1}(i)\mapsto x].
\]

Check the two cases \(k=\sigma^{-1}(i)\) and \(k\ne\sigma^{-1}(i)\).

<!-- lean: Formalism.REAL.factorAction_mul_permuteFactors -->
**Lemma 23 (Factor action and permutation).** For every \(\sigma,i,c,d\),
\[
\operatorname{fact}_{i,c,d}\operatorname{perm}_{\sigma}
=
\operatorname{perm}_{\sigma}\operatorname{fact}_{\sigma^{-1}(i),c,d}.
\]

Evaluate both sides at an arbitrary \(\alpha\), use Lemmas 2 and 4, and apply Lemma 22.

<!-- lean: Formalism.REAL.pointwiseAction_mul_permutePositions -->
**Lemma 24 (Pointwise action and permutation commute).** For every \(\sigma,c,d\),
\[
\operatorname{pt}_{c,d}^{E}\operatorname{perm}_{\sigma}
=
\operatorname{perm}_{\sigma}\operatorname{pt}_{c,d}^{E}.
\]

Evaluate both sides at \(\alpha\).

<!-- lean: Formalism.REAL.mixedCasimir_mul_permuteFactors -->
**Lemma 25 (Mixed Casimir and permutation).** For every \(\sigma,i\),
\[
\mathcal{M}_{\varepsilon,E,i}\operatorname{perm}_{\sigma}
=
\operatorname{perm}_{\sigma}\mathcal{M}_{\varepsilon,E,\sigma^{-1}(i)}.
\]

Expand \(\mathcal{M}_{\varepsilon,E,i}\), use Lemma 23 for the factor action and Lemma 24 for the pointwise action, and sum.

<!-- lean: Formalism.REAL.indexArrayAction_mul_permutePositions -->
**Lemma 26 (Array action and permutation commute).** For every \(\sigma,a,b\),
\[
\mathcal{A}^{(j)}_{a,b}\operatorname{perm}_{\sigma}
=
\operatorname{perm}_{\sigma}\mathcal{A}^{(j)}_{a,b}.
\]

Use \(\mathcal{A}^{(j)}=\sum_i\operatorname{fact}_{i,a,b}+\operatorname{pt}_{a,b}^{E}\), Lemma 23, Lemma 24, and reindex the sum over \(i\) by \(\sigma^{-1}\).

<!-- lean: Formalism.REAL.mem_symmetricArrays -->
**Lemma 27 (Characterization of symmetric arrays).** For \(F\in A_{n,j}(V)\),
\[
F\in\operatorname{Sym}_{n,j}(V)
\iff
\operatorname{perm}_{\sigma}F=F
\quad\text{for every permutation }\sigma\text{ of }\mathrm{Fin}_j.
\]

This is the definition of the intersection of the kernels of \(\operatorname{perm}_{\sigma}-1\).

<!-- lean: Formalism.REAL.sum_fin_cons -->
**Lemma 28 (Sum over a new first coordinate).** For a finite set \(X\), an additive commutative monoid \(M\), and a function \(f\) on \(X^{\mathrm{Fin}_{j+1}}\),
\[
\sum_{\alpha}f(\alpha)
=
\sum_{\alpha':\mathrm{Fin}_j\to X}
\sum_{\beta:\mathrm{Fin}_1\to X}
f(\operatorname{cons}(\beta(0),\alpha')).
\]

Use the bijection between functions on \(\mathrm{Fin}_{j+1}\) and pairs consisting of the first value and the tail.

<!-- lean: Formalism.REAL.firstPositionSlice_positionAction_zero -->
**Lemma 29 (First slice commutes with the zeroth factor action).** For every \(\alpha',c,d,F\),
\[
\operatorname{slice}_{\alpha'}(\operatorname{fact}_{0,c,d}F)
=
\operatorname{fact}_{0,c,d}(\operatorname{slice}_{\alpha'}F).
\]

Evaluate both sides at \(\beta\) using Lemmas 5 and 2, and use the identity for updating the zeroth entry of a cons.

<!-- lean: Formalism.REAL.firstPositionSlice_pointwiseAction -->
**Lemma 30 (First slice commutes with the pointwise action).** For every \(\alpha',c,d,F\),
\[
\operatorname{slice}_{\alpha'}(\operatorname{pt}_{c,d}^{E}F)
=
\operatorname{pt}_{c,d}^{E}(\operatorname{slice}_{\alpha'}F).
\]

Evaluate both sides at \(\beta\) using Lemmas 5 and 3.

<!-- lean: Formalism.REAL.firstPositionSlice_positionMixedCasimir_zero -->
**Lemma 31 (First slice commutes with the zeroth mixed Casimir operator).** For every \(\alpha',F\),
\[
\operatorname{slice}_{\alpha'}(\mathcal{M}_{\varepsilon,E,0}F)
=
\mathcal{M}_{\varepsilon,E,0}(\operatorname{slice}_{\alpha'}F).
\]

Expand \(\mathcal{M}_{\varepsilon,E,0}\) as a sum over \(c,d\), use Lemma 29 for the factor action and Lemma 30 for the pointwise action.

<!-- lean: Formalism.REAL.firstPositionSlice_positionAction_succ_apply -->
**Lemma 32 (First slice of a successor factor action: point formula).** For \(k\in\mathrm{Fin}_j\), \(a,b\in\mathrm{Fin}_n\), \(F\in A_{n,j+1}(V)\), \(\alpha'\), and \(\beta\),
\[
\begin{aligned}
&\operatorname{slice}_{\alpha'}(\operatorname{fact}_{k+1,a,b}F)(\beta)\\
&=\mathbf{1}_{(\alpha'k)_1=a}
F\bigl(\operatorname{cons}(\beta(0),\alpha'[k\mapsto(b,(\alpha'k)_2)])\bigr)\\
&\quad-\mathbf{1}_{(\alpha'k)_2=b}
F\bigl(\operatorname{cons}(\beta(0),\alpha'[k\mapsto((\alpha'k)_1,a)])\bigr).
\end{aligned}
\]

Evaluate the slice by Lemma 5 and the factor action by Lemma 2, using the successor/cons update identity.

<!-- lean: Formalism.REAL.firstPositionSlice_positionAction_succ -->
**Lemma 33 (First slice of a successor factor action: array formula).** For \(k\in\mathrm{Fin}_j\), \(a,b\in\mathrm{Fin}_n\), \(F\in A_{n,j+1}(V)\), and \(\alpha'\),
\[
\begin{aligned}
\operatorname{slice}_{\alpha'}(\operatorname{fact}_{k+1,a,b}F)
&=\mathbf{1}_{(\alpha'k)_1=a}
\operatorname{slice}_{\alpha'[k\mapsto(b,(\alpha'k)_2)]}F\\
&\quad-\mathbf{1}_{(\alpha'k)_2=b}
\operatorname{slice}_{\alpha'[k\mapsto((\alpha'k)_1,a)]}F.
\end{aligned}
\]

Apply Lemma 32 at an arbitrary \(\beta\) and identify the two slice terms by Lemma 5.

<!-- lean: Formalism.REAL.kStable_iSup_iSup -->
**Lemma 34 (Stability of suprema).** Let \((S_{i,k})_{i\in I,k\in\kappa(i)}\) be a family of submodules. If each \(S_{i,k}\) is \((\varepsilon,T)\)-stable, then their supremum
\[
\bigvee_{i}\bigvee_{k\in\kappa(i)}S_{i,k}
\]
is \((\varepsilon,T)\)-stable.

For \(\varepsilon(a)=\varepsilon(b)\), the operator \(T_{a,b}\) maps each summand into itself and hence into the supremum. Since the supremum is the least submodule containing all summands, it is stable.

<!-- lean: Formalism.REAL.raisingPart_invariant -->
**Lemma 35 (Invariance of the plus part).** For every \(\varepsilon,E,\Lambda,u\), the submodule \(V^{+}_{\varepsilon,E,\Lambda,u}\) is \((\varepsilon,\mathcal{A}^{(1)})\)-stable.

The submodule \(V^{+}_{\varepsilon,E,\Lambda,u}\) is the supremum of the invariant spans \(\mathcal{K}_{\varepsilon,\mathcal{A}^{(1)}}(y)\) over all \(y\in\mathcal{V}^{(1)}_{\varepsilon,E,u}\) that are \((\varepsilon,\mathcal{A}^{(1)})\)-highest-weight vectors of weight \(\mu\in T^{+}_{\varepsilon}(\Lambda)\). Each such span is \((\varepsilon,\mathcal{A}^{(1)})\)-stable by Lemma 17, so Lemma 34 applies.

<!-- lean: Formalism.REAL.factorAction_mem_admissibleArrays -->
**Lemma 36 (Factor action preserves admissible arrays).** If \(F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}\) and \(\varepsilon(a)=\varepsilon(b)\), then
\[
\operatorname{fact}_{i,a,b}F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}.
\]

Use Lemma 7. If the \(\varepsilon\)-condition holds at \(\alpha\), each term in the factor-action formula is either \(0\) or a value of \(F\) lying in \(\mathcal{K}_{\varepsilon,E}(u)\) by Lemma 18, so their difference belongs to \(\mathcal{K}_{\varepsilon,E}(u)\). If the condition fails at some index \(k\), so \(\varepsilon((\alpha k)_1)=\varepsilon((\alpha k)_2)\), then whenever \((\alpha i)_1=a\) the updated index function \(\alpha'=\alpha[i\mapsto(b,(\alpha i)_2)]\) still satisfies \(\varepsilon((\alpha' k)_1)=\varepsilon((\alpha' k)_2)\) (immediately if \(k\ne i\), and via \(\varepsilon(b)=\varepsilon(a)=\varepsilon((\alpha i)_1)=\varepsilon((\alpha i)_2)\) if \(k=i\)), so \(F(\alpha')=0\) by Lemma 19. Symmetrically, whenever \((\alpha i)_2=b\), we have \(F(\alpha[i\mapsto((\alpha i)_1,a)])=0\) using \(\varepsilon(a)=\varepsilon(b)\). Thus both terms vanish and the result is \(0\).

<!-- lean: Formalism.REAL.pointwiseAction_mem_admissibleArrays -->
**Lemma 37 (Pointwise action preserves admissible arrays).** If \(F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}\) and \(\varepsilon(a)=\varepsilon(b)\), then
\[
\operatorname{pt}_{a,b}^{E}F\in\mathcal{V}^{(j)}_{\varepsilon,E,u}.
\]

Use Lemma 7. When the \(\varepsilon\)-condition holds, apply the stability of \(\mathcal{K}_{\varepsilon,E}(u)\) under \(E_{a,b}\) with \(\varepsilon(a)=\varepsilon(b)\). When it fails, Lemma 19 gives \(F(\alpha)=0\), hence the image is zero.

<!-- lean: Formalism.REAL.admissibleArrays_invariant -->
**Lemma 38 (Admissible arrays are invariant under the array action).** For every \(\varepsilon,E,u,j\), the submodule \(\mathcal{V}^{(j)}_{\varepsilon,E,u}\) is \((\varepsilon,\mathcal{A}^{(j)})\)-stable.

Write \(\mathcal{A}^{(j)}_{a,b}=\sum_i\operatorname{fact}_{i,a,b}+\operatorname{pt}_{a,b}^{E}\). For \(\varepsilon(a)=\varepsilon(b)\), Lemma 36 shows every factor-action term preserves \(\mathcal{V}^{(j)}_{\varepsilon,E,u}\), and Lemma 37 shows the pointwise term preserves it. Submodules are closed under finite sums.

<!-- lean: Formalism.REAL.firstPositionSlice_indexArrayAction -->
**Lemma 39 (First slice of the array action).** For \(F\in A_{n,j+1}(V)\),
\[
\operatorname{slice}_{\alpha'}(\mathcal{A}^{(j+1)}_{a,b}F)
=
\mathcal{A}^{(1)}_{a,b}(\operatorname{slice}_{\alpha'}F)
+
\sum_{k\in\mathrm{Fin}_j}
\operatorname{slice}_{\alpha'}(\operatorname{fact}_{k+1,a,b}F).
\]

Split the sum defining \(\mathcal{A}^{(j+1)}_{a,b}\) into the zeroth index and the successor indices. The zeroth factor action and the pointwise action commute with the slice by Lemmas 29 and 30, giving the \(\mathcal{A}^{(1)}_{a,b}\) term.

<!-- lean: Formalism.REAL.positiveArraysInvariant_holds -->
**Theorem 40 (Positive arrays are stable).** The positive-array stability property holds: for every complex inner product space \(V\) and every \(n,\varepsilon,E,\Lambda,u,j\), the submodule \(\mathcal{N}^{(j)}_{\varepsilon,E,\Lambda,u}\) is \((\varepsilon,\mathcal{A}^{(j+1)})\)-stable.

Let \(F\in\mathcal{N}^{(j)}_{\varepsilon,E,\Lambda,u}\) and assume \(\varepsilon(a)=\varepsilon(b)\). We must show \(\mathcal{A}^{(j+1)}_{a,b}F\in\mathcal{N}^{(j)}_{\varepsilon,E,\Lambda,u}\). The admissible-array part follows from Lemma 38. For the symmetric part, Lemma 26 gives
\[
\mathcal{A}^{(j+1)}_{a,b}(\operatorname{perm}_{\sigma}F)
=
\operatorname{perm}_{\sigma}(\mathcal{A}^{(j+1)}_{a,b}F).
\]
Since \(F\) is symmetric, Lemma 27 shows \(\mathcal{A}^{(j+1)}_{a,b}F\) is symmetric. For the slice condition, Lemma 39 gives
\[
\operatorname{slice}_{\alpha'}(\mathcal{A}^{(j+1)}_{a,b}F)
=
\mathcal{A}^{(1)}_{a,b}(\operatorname{slice}_{\alpha'}F)
+
\sum_{k\in\mathrm{Fin}_j}
\operatorname{slice}_{\alpha'}(\operatorname{fact}_{k+1,a,b}F).
\]
The first term lies in \(V^{+}_{\varepsilon,E,\Lambda,u}\) by Lemma 35 and the hypothesis \(\operatorname{slice}_{\alpha'}F\in V^{+}_{\varepsilon,E,\Lambda,u}\). Each summand is controlled by Lemma 33 and the hypothesis that the updated slices of \(F\) lie in \(V^{+}_{\varepsilon,E,\Lambda,u}\). Hence the sum lies in \(V^{+}_{\varepsilon,E,\Lambda,u}\).

<!-- lean: Formalism.REAL.inner_permutePositions -->
**Lemma 41 (Permutation action is unitary).** For every permutation \(\sigma\) and \(F,G\in A_{n,j}(V)\),
\[
\langle \operatorname{perm}_{\sigma}F,\operatorname{perm}_{\sigma}G\rangle
=
\langle F,G\rangle.
\]

Use Lemma 9 and reindex the sum over \(\alpha\) by \(\alpha\mapsto\alpha\circ\sigma^{-1}\).

<!-- lean: Formalism.REAL.inner_eq_sum_firstPositionSlice -->
**Lemma 42 (Inner product decomposes over first slices).** For \(F,G\in A_{n,j+1}(V)\),
\[
\langle F,G\rangle
=
\sum_{\alpha'}
\bigl\langle \operatorname{slice}_{\alpha'}F,\operatorname{slice}_{\alpha'}G\bigr\rangle.
\]

Apply Lemma 9, Lemma 28, and Lemma 5.

<!-- lean: Formalism.REAL.symmetricSliceMixedCasimir_holds -->
**Theorem 43 (Symmetric-slice mixed-Casimir identity).** The symmetric-slice mixed-Casimir property holds.

Let \(F\in A_{n,j+1}(V)\). First suppose \(F\) is symmetric. For \(i\in\mathrm{Fin}_{j+1}\), Lemma 25 applied to the transposition swapping \(0\) and \(i\) gives
\[
\mathcal{M}_{\varepsilon,E,i}\operatorname{perm}_{\sigma}F
=
\operatorname{perm}_{\sigma}\mathcal{M}_{\varepsilon,E,0}F
\]
for the appropriate transposition \(\sigma\). Since \(F\) is fixed by \(\operatorname{perm}_{\sigma}\), this expresses \(\mathcal{M}_{\varepsilon,E,i}F\) as a permutation of \(\mathcal{M}_{\varepsilon,E,0}F\). Lemma 41 then gives
\[
\langle F,\mathcal{M}_{\varepsilon,E,i}F\rangle
=
\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle.
\]
For the slice identity, expand \(\mathcal{M}_{\varepsilon,E,0}\) and use Lemma 31 to move the slice through it. Lemma 42 then gives
\[
\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle
=
\sum_{\alpha'}
\bigl\langle \operatorname{slice}_{\alpha'}F,
\mathcal{M}_{\varepsilon,E,0}(\operatorname{slice}_{\alpha'}F)\bigr\rangle.
\]

<!-- lean: Formalism.REAL.re_inner_self_indexArray -->
**Lemma 44 (Real part of the self inner product is the norm squared).** For every \(F\in A_{n,j}(V)\),
\[
\operatorname{Re}\langle F,F\rangle=\lVert F\rVert^2.
\]

This is the standard relation between the complex inner product and the norm.

<!-- lean: Formalism.REAL.norm_sq_eq_sum_firstPositionSlice -->
**Lemma 45 (Norm squared decomposes over first slices).** For \(F\in A_{n,j+1}(V)\),
\[
\lVert F\rVert^2
=
\sum_{\alpha'}\lVert \operatorname{slice}_{\alpha'}F\rVert^2.
\]

Use Lemma 44, Lemma 42, and Lemma 44 applied to each slice.

<!-- lean: Formalism.REAL.nPos_of -->
**Theorem 46 (The three structural properties imply positivity).** If the Casimir array property, the symmetric-slice mixed-Casimir property, and the positive-slice mixed-Casimir lower bound hold, then the positive-array Casimir lower bound holds.

Let \(V,n,\varepsilon,E,\lambda,g,u,j\) be such that \(E\) satisfies the full \(\mathfrak{gl}_n\) commutation relations and the \(\varepsilon\)-unitarity condition, \(u\) is an \((\varepsilon,E)\)-highest-weight vector of weight \(\Lambda_{\varepsilon}(\lambda)\), \(\mathcal{K}_{\varepsilon,E}(u)\) is finite-dimensional, and \(g\le\lambda_a-\lambda_b\) for all \(a<b\) with \(\varepsilon(a)\ne\varepsilon(b)\). Put \(\Lambda=\Lambda_{\varepsilon}(\lambda)\). Let \(F\in\mathcal{N}^{(j)}_{\varepsilon,E,\Lambda,u}\). Then \(F\) is admissible, symmetric, and every slice \(\operatorname{slice}_{\alpha'}F\) lies in \(V^{+}_{\varepsilon,E,\Lambda,u}\).

By the Casimir array property, applied to \(F\) and the parameter \(\Lambda\),
\[
\mathcal{C}_{\varepsilon}(\mathcal{A}^{(j+1)})F
=
\mathcal{C}_{\varepsilon}(\operatorname{pos})F
+c_{\varepsilon}(\Lambda)F
+2\sum_{i\in\mathrm{Fin}_{j+1}}\mathcal{M}_{\varepsilon,E,i}F.
\]
Since \(F\) is symmetric, the symmetric-slice mixed-Casimir property gives
\[
\langle F,\mathcal{M}_{\varepsilon,E,i}F\rangle
=
\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle
\]
for every \(i\), so the mixed-Casimir sum contributes \(2(j+1)\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle\). The symmetric-slice mixed-Casimir property also gives
\[
\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle
=
\sum_{\alpha'}
\bigl\langle \operatorname{slice}_{\alpha'}F,
\mathcal{M}_{\varepsilon,E,0}(\operatorname{slice}_{\alpha'}F)\bigr\rangle.
\]
Each slice lies in \(V^{+}_{\varepsilon,E,\Lambda,u}\), so the positive-slice mixed-Casimir lower bound yields
\[
(g-2n)\lVert \operatorname{slice}_{\alpha'}F\rVert^2
\le
\operatorname{Re}\bigl\langle \operatorname{slice}_{\alpha'}F,
\mathcal{M}_{\varepsilon,E,0}(\operatorname{slice}_{\alpha'}F)\bigr\rangle.
\]
Summing over \(\alpha'\) and using Lemma 45 gives
\[
(g-2n)\lVert F\rVert^2
\le
\operatorname{Re}\langle F,\mathcal{M}_{\varepsilon,E,0}F\rangle.
\]
Finally, the second part of the Casimir array property gives
\[
0\le \operatorname{Re}\langle F,\mathcal{C}_{\varepsilon}(\operatorname{pos})F\rangle.
\]
Taking real parts in the decomposition and combining the three inequalities yields
\[
\bigl(c_{\varepsilon}(\Lambda)+2(j+1)(g-2n)\bigr)\lVert F\rVert^2
\le
\operatorname{Re}\langle F,\mathcal{C}_{\varepsilon}(\mathcal{A}^{(j+1)})F\rangle,
\]
which is exactly the conclusion of the positive-array Casimir lower bound.
