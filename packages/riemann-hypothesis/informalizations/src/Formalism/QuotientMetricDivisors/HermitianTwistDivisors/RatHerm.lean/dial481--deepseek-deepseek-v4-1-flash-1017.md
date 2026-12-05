---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/RatHerm.lean"
declarations: ["Formalism.DivisionValues.RationalHermitianForm.hform_apply", "Formalism.DivisionValues.RationalHermitianForm.hform_eq_dot", "Formalism.DivisionValues.RationalHermitianForm.hform_single", "Formalism.DivisionValues.RationalHermitianForm.emb_det", "Formalism.DivisionValues.RationalHermitianForm.inv_det_ne_zero", "Formalism.DivisionValues.RationalHermitianForm.det_ne_zero", "Formalism.DivisionValues.RationalHermitianForm.gramR_std", "Formalism.DivisionValues.RationalHermitianForm.det_of_ne_zero", "Formalism.DivisionValues.RationalHermitianForm.gramR_eq_std", "Formalism.DivisionValues.jwGram_of", "Formalism.DivisionValues.ratHermLcv_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ade7783afe4308219e8fb1d329c279385fa1821a175abdf19dc523465ee96e08", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 5, "verified": 11, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.DivisionValues`. Declarations D1–D14 lie in the subnamespace `Formalism.DivisionValues.RationalHermitianForm` and share the ambient variable $K$: a type in `Type` equipped with `Field K`, `NumberField K`, and `StarRing K`. The star operation on $K$ is written $\overline{\cdot}$; on $\mathbb C$ it is complex conjugation. For an infinite place $v$, $v(a)$ denotes the complex embedding of $a\in K$. The standard vector with coordinate $1$ at $i$ and $0$ elsewhere is denoted $e_i$. Declarations D15–D16 lie directly in `Formalism.DivisionValues`; they are global implications between the named propositions from the reference material and do not carry the ambient $K$ variable.

## D1. `Formalism.DivisionValues.RationalHermitianForm.hform_apply`

For $n\in\mathbb N$, $H\in M_n(K)$, and $x,y\in K^n$,

$$
\operatorname{hform}(H)(x,y)
=
\sum_i\sum_j \overline{x_i}\,H_{ij}\,y_j .
$$

Here $\operatorname{hform}(H)$ is the sesquilinear form attached to $H$.

Proof: unfold the definition of $\operatorname{hform}$ and use the formula for the associated matrix-to-sesquilinear-map construction. Rewrite the star operation in coordinates, compare the finite sums term by term, and simplify by ring identities.

## D2. `Formalism.DivisionValues.RationalHermitianForm.hform_eq_dot`

For $n\in\mathbb N$, $H\in M_n(K)$, and $x,y\in K^n$,

$$
\operatorname{hform}(H)(x,y)
=
\overline{x}^{\,\mathsf T}\cdot (H y),
$$

i.e. it is the dot product of the conjugate transpose of $x$ with the matrix-vector product $H y$.

Proof: apply D1, unfold dot product and matrix-vector multiplication, and rearrange the finite sum using distributivity and associativity.

## D3. `Formalism.DivisionValues.RationalHermitianForm.hform_single`

For $n\in\mathbb N$, $H\in M_n(K)$, $i\in\{0,\dots,n-1\}$, and $y\in K^n$,

$$
\operatorname{hform}(H)(e_i,y) = (H y)_i .
$$

That is, evaluating the form in the first argument at the standard basis vector $e_i$ gives the $i$-th coordinate of $H y$.

Proof: use D1. The conjugate of the standard basis vector is itself. Then the sums collapse by the defining property of $e_i$, leaving the $i$-th coordinate of the matrix-vector product.

## D4. `Formalism.DivisionValues.RationalHermitianForm.herm_entry`

Let $K_0\le K$ be a subfield, let $n\in\mathbb N$, let $H\in M_n(K)$, and let $X$ assign to each infinite place $v$ a matrix $X_v\in M_n(\mathbb C)$. Assume $h_{\mathrm{cm}}:\operatorname{IsCMSub}(K_0)$ and $h_R:\operatorname{IsRatHerm}(K_0,H,X)$. Then for all $i,j$,

$$
H_{ji} = \overline{H_{ij}} .
$$

Thus the entries of $H$ satisfy the Hermitian symmetry condition.

Proof: choose an infinite place $v$. From the second component of $\operatorname{IsRatHerm}(K_0,H,X)$ one has

$$
((X_v)^{-1})^{\mathsf H}(X_v)^{-1}=H.map(v),
$$

so $H.map(v)$ is Hermitian. Comparing its $(i,j)$-entry with the $(j,i)$-entry gives

$$
v(H_{ji})=\overline{v(H_{ij})}.
$$

The hypothesis $h_{\mathrm{cm}}$ identifies $v(\overline{H_{ij}})$ with $\overline{v(H_{ij})}$. Since the embedding $v$ is injective, the desired equality in $K$ follows.

## D5. `Formalism.DivisionValues.RationalHermitianForm.emb_det`

With the same data $K_0,n,H,X$, assume $h_R:\operatorname{IsRatHerm}(K_0,H,X)$. For every infinite place $v$,

$$
v(\det H)
=
\overline{\det((X_v)^{-1})}\;\det((X_v)^{-1}).
$$

Proof: apply the embedding $v$ to the determinant, use the matrix identity from $\operatorname{IsRatHerm}$ to replace $H.map(v)$, then use multiplicativity of the determinant and the fact that the determinant of a conjugate transpose is the conjugate of the determinant.

## D6. `Formalism.DivisionValues.RationalHermitianForm.inv_det_ne_zero`

With the same data, assuming $h_R:\operatorname{IsRatHerm}(K_0,H,X)$, for every infinite place $v$,

$$
\det((X_v)^{-1})\ne 0.
$$

Proof: the hypothesis $\operatorname{IsRatHerm}$ gives that $\det(X_v)$ is a unit. The determinant of the inverse matrix is then a unit as well, hence nonzero.

## D7. `Formalism.DivisionValues.RationalHermitianForm.det_ne_zero`

With the same data, assuming $h_R:\operatorname{IsRatHerm}(K_0,H,X)$,

$$
\det H \ne 0.
$$

Proof: choose an infinite place $v$. If $\det H=0$, then D5 gives

$$
0=\overline{\det((X_v)^{-1})}\det((X_v)^{-1}).
$$

Both factors are nonzero by D6, a contradiction.

## D8. `Formalism.DivisionValues.RationalHermitianForm.hform_isSymm`

For $n\in\mathbb N$, $H\in M_n(K)$, assume

$$
\forall i\,j,\quad H_{ji}=\overline{H_{ij}}.
$$

Then $\operatorname{hform}(H)$ is symmetric in the sense that for all $x,y\in K^n$,

$$
\overline{\operatorname{hform}(H)(x,y)}
=
\operatorname{hform}(H)(y,x).
$$

Proof: compute both sides using D1, commute the two finite sums, and use the Hermitian entry condition $H_{ji}=\overline{H_{ij}}$. The star identities for sums, products, and double stars reduce the equality to the entrywise symmetry.

## D9. `Formalism.DivisionValues.RationalHermitianForm.hform_sepRight`

For $n\in\mathbb N$, $H\in M_n(K)$, assume $\det H\ne0$. Then $\operatorname{hform}(H)$ is separating on the right: if $y\in K^n$ satisfies

$$
\operatorname{hform}(H)(x,y)=0
$$

for all $x\in K^n$, then $y=0$.

Proof: evaluate the orthogonality condition at the standard basis vectors $e_i$. By D3 this gives $(H y)_i=0$ for every $i$, hence $H y=0$. Since $H$ is nonsingular, $y=0$.

## D10. `Formalism.DivisionValues.RationalHermitianForm.hform_nondeg`

For $n\in\mathbb N$, $H\in M_n(K)$, assume $\operatorname{hform}(H)$ is symmetric and $\det H\ne0$. Then $\operatorname{hform}(H)$ is nondegenerate; equivalently, it is separating on both the left and the right.

Proof: right separation is D9. For left separation, suppose $\operatorname{hform}(H)(x,y)=0$ for all $y$. By symmetry,

$$
\operatorname{hform}(H)(y,x)
=
\overline{\operatorname{hform}(H)(x,y)}
=0
$$

for all $y$. D9 then gives $x=0$.

## D11. `Formalism.DivisionValues.RationalHermitianForm.gramR_std`

For $D\in\mathbb N$ and $\Gamma\in M_D(K)$,

$$
\operatorname{gramR}(\Gamma;e_0,\dots,e_{D-1})=\det \Gamma.
$$

Proof: unfold $\operatorname{gramR}$. The matrix entry at $(a,b)$ is $\overline{e_a}^{\,\mathsf T}\Gamma e_b$, which is simply $\Gamma_{ab}$. Therefore the resulting matrix is $\Gamma$, and its determinant is $\det\Gamma$.

## D12. `Formalism.DivisionValues.RationalHermitianForm.expand_std`

For $d\in\mathbb N$ and $f:\{0,\dots,d-1\}\to K^d$, viewed as a matrix $f=(f_{ij})$,

$$
\left(i\mapsto \sum_k (f^{\mathsf T})_{k i}\,e_k\right)=f.
$$

Equivalently, the $i$-th vector of $f$ is expanded in the standard basis with coefficients given by the $i$-th column of the transpose of the matrix of $f$.

Proof: evaluate both sides at an arbitrary coordinate $j$. The sum over $k$ selects only $k=j$ because of the standard basis vector, and the remaining value is $f_{ij}$.

## D13. `Formalism.DivisionValues.RationalHermitianForm.det_of_ne_zero`

For $d\in\mathbb N$ and $f:\{0,\dots,d-1\}\to K^d$, assume the vectors $f_0,\dots,f_{d-1}$ are $K$-linearly independent. Then

$$
\det(f^{\mathsf T})\ne0.
$$

Proof: the determinant of the transpose equals the determinant of the matrix of $f$. Linear independence of the rows makes that matrix a unit. A unit matrix has unit determinant, hence nonzero determinant.

## D14. `Formalism.DivisionValues.RationalHermitianForm.gramR_eq_std`

For $d\in\mathbb N$, $H\in M_d(K)$, and $f:\{0,\dots,d-1\}\to K^d$, viewed as a matrix,

$$
\operatorname{gramR}(H;f)
=
\overline{\det(f^{\mathsf T})}\,\det(f^{\mathsf T})\,\det H .
$$

Proof: unfold $\operatorname{gramR}$. The matrix of inner products is

$$
(f^{\mathsf T})^{\mathsf H} H f^{\mathsf T}.
$$

Taking determinants, using multiplicativity, and using that the determinant of a conjugate transpose is the conjugate of the determinant gives the stated formula.

## D15. `Formalism.DivisionValues.jwGram_of`

The theorem states:

$$
\operatorname{IdxChange}\longrightarrow \operatorname{JwGram}.
$$

Thus, assuming the reference proposition `IdxChange`, the reference proposition `JwGram` holds.

Proof: assume `IdxChange` and prove `JwGram`. Fix the data $K,K_0,H,X,T,w,f$ required by `JwGram`, with $K_0$ a CM subfield, $H$ rational Hermitian with respect to $X$, $T$ a lattice, and $f$ a local basis of $T$ at $w$. Put $h=\operatorname{hform}(H)$.

Using D4, $H$ is Hermitian entrywise; by D7, $\det H\ne0$; by D8, $h$ is symmetric; by D10, $h$ is nondegenerate. The map `cO K` supplies the star-stability needed for the ring of integers inside $K$.

Define $M$ by $M_{ij}=h(f_i,f_j)$. D14 and D13 show

$$
\det M=\operatorname{gramR}(H,f)\ne0.
$$

Let $f^\ast$ be the dual basis with respect to $h$, defined using $M^{-1}$. Then

$$
h(f_i,f^\ast_j)=\delta_{ij},
$$

and $f^\ast$ is linearly independent. The span of $f$ is the whole $K$-vector space and is a lattice. Using `dualBasic_mem_dual` and `dualLattice_expand`, the dual of the span of $f$ with respect to $h$ is the span of $f^\ast$. Using `dualLattice`, the dual of $T$ is again a lattice. Using `LocDual`, localizing at $w$ shows that $f^\ast$ is a local basis of the dual of $T$ at $w$.

Apply `IdxChange` first to $T$ and $f$ with the identity matrix; this gives the index of the span of $f$ relative to $T$ as the valuation of $1$, hence zero. Apply `IdxChange` again to the dual of $T$, still with $f$, now with matrix $M^{-1}$; this gives the corresponding index as the valuation of $\det(M^{-1})$. Then use `IndexBasic` for the triple

$$
T,\qquad \operatorname{span}(f),\qquad \operatorname{dual}_h(T)
$$

to rewrite the local $j$-index of $T$ as a sum of two local indices. The first vanishes by the first application of `IdxChange`; the second is the valuation of $\det(M^{-1})$. Finally,

$$
\det(M^{-1})=(\det M)^{-1},
$$

and the valuation of an inverse is the negative of the valuation. Since $\det M=\operatorname{gramR}(H,f)$, this gives exactly

$$
\operatorname{jw}(H,w,T)
=
-\operatorname{vw}\bigl(w,\operatorname{gramR}(H,f)\bigr),
$$

which is the required instance of `JwGram`.

## D16. `Formalism.DivisionValues.ratHermLcv_of`

The theorem states:

$$
\operatorname{LcvBasis}\longrightarrow
\operatorname{IdxChange}\longrightarrow
\operatorname{LocBasisEx}\longrightarrow
\operatorname{RatHermLcv}.
$$

Thus, assuming the reference propositions `LcvBasis`, `IdxChange`, and `LocBasisEx`, the reference proposition `RatHermLcv` holds.

Proof: assume `LcvBasis`, `IdxChange`, and `LocBasisEx`. First use D15 to obtain `JwGram`. Now prove `RatHermLcv`. Fix the data $K,K_0,H,X,T$ required by `RatHermLcv`, with $K_0$ a CM subfield, $H$ rational Hermitian with respect to $X$, and $T$ a lattice.

Let $e_i$ be the standard basis vector of $K^d$. The family $e$ is $K$-linearly independent. Apply `LcvBasis` to $X$, the lattice $T$, and $e$. This gives both the finite support of

$$
w\mapsto \operatorname{lw}(w)\operatorname{idx}(w,\operatorname{span}(e),T)
$$

and the formula

$$
\operatorname{lcv}(X,T)
=
\frac{2}{[K:\mathbb Q]}
\sum_v \log\bigl((\operatorname{gram}(X,v,e).\det).\mathrm{re}\bigr)
+
2\sum_w \operatorname{lw}(w)\operatorname{idx}(w,\operatorname{span}(e),T).
$$

Using $\operatorname{IsRatHerm}(K_0,H,X)$, one shows

$$
\operatorname{gram}(X,v,e)=H.map(v).
$$

Then D5 and D7 give

$$
\log\bigl((\operatorname{gram}(X,v,e).\det).\mathrm{re}\bigr)
=
\log\|v(\det H)\|.
$$

Apply `prod_formula'` to $\det H$ (nonzero by D7). This gives the finite support and the identity replacing

$$
\frac{2}{[K:\mathbb Q]}\sum_v \log\|v(\det H)\|
$$

by

$$
\sum_w \operatorname{lw}(w)\operatorname{vw}(w,\det H).
$$

For each height-one place $w$, use `LocBasisEx` to choose a local basis $f_w$ of $T$ at $w$. Let $S=\operatorname{span}(e)$. By D12, the transpose matrix of $f_w$ gives a local basis of $T$ at $w$ expressed in the standard basis $e$. Applying `IdxChange` to this local basis gives

$$
\operatorname{idx}(w,S,T)
=
\operatorname{vw}(w,\det(f_w^{\mathsf T})),
$$

and

$$
\operatorname{idx}(\operatorname{conjPl} w,S,T)
=
\operatorname{vw}(\operatorname{conjPl} w,\det(f_w^{\mathsf T})).
$$

Using `JwGram`, one has

$$
\operatorname{jw}(H,w,T)
=
-\operatorname{vw}(w,\operatorname{gramR}(H,f_w)).
$$

By D14 and the basic valuation identities, this becomes

$$
\operatorname{lw}(w)\operatorname{jw}(H,w,T)
=
-\Bigl(
\operatorname{lw}(w)\operatorname{idx}(w,S,T)
+
\operatorname{lw}(w)\operatorname{idx}(\operatorname{conjPl} w,S,T)
+
\operatorname{lw}(w)\operatorname{vw}(w,\det H)
\Bigr).
$$

The first summand has finite support by `LcvBasis`; its conjugated version has finite support because `conjPl` is injective; the last summand has finite support by `prod_formula'`. Hence the function

$$
w\mapsto \operatorname{lw}(w)\operatorname{jw}(H,w,T)
$$

has finite support.

Finally, sum the displayed identity over all $w$. Use finite-sum additivity and `finite_sum_conjugation` to replace the sum of the $\operatorname{conjPl} w$-term by the sum of the $w$-term. Combining this with the formula from `LcvBasis` and the replacement obtained from `prod_formula'` yields

$$
\operatorname{lcv}(X,T)
=
-\sum_w \operatorname{lw}(w)\operatorname{jw}(H,w,T).
$$

Together with the finite-support statement, this proves `RatHermLcv`.
