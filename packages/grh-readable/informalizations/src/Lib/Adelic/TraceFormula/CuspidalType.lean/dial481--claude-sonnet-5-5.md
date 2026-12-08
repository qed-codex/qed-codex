---
module: "src/Lib/Adelic/TraceFormula/CuspidalType.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "725656fe91e468a4a1ad5cb2a0c144787aa71345ba86cdb5dee2a8677105c43d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 3, "verified": 5, "wrong": 3}
---

# Setting

- Everything lies in the namespace `New`, with `NumberField`, `MonoidAlgebra`, `Matrix`, `Multiplicative`, `Finset` and `Polynomial` open. I write $\mathbb C[G]$ for the monoid algebra of $G$ over $\mathbb C$ and $k[X]$ for the polynomial ring over $k$.
- Only D1 is a definition, and it is noncomputable. All other items are lemmas, and D11 is called a theorem.
- **Finite-field part (D1–D6).**
  - The variables are $n,k:\mathrm{Type}$. They lie in `Type`, not in an arbitrary universe.
  - The assumptions are that $n$ is a finite type with decidable equality, and that $k$ is a field and a finite type.
  - D2, D3 and D6 do not use finiteness of $k$. The source drops that hypothesis in D2 and D3, and D6 is stated with it available. D1 carries it from the section.
  - $T$ is a finite set of indices (coordinates) of $n$. $T^c$ denotes its complement. The coordinate subtype of $T$ is `{i // ¬ i ∉ T}` and that of $T^c$ is `{i // i ∉ T}`.
  - `radicalHom` and `coordProjector` are used as in the reference material. For a matrix $Z$, $\mathrm{radicalHom}(\mathrm{ofAdd}\,Z)$ is the invertible matrix $1+\varepsilon Z(1-\varepsilon)$, where $\varepsilon$ is the diagonal $0/1$ projector onto the coordinates in $T$.
- **Adelic part (D7–D11).**
  - The variables are $E,n,\iota:\mathrm{Type}$, all in `Type`.
  - The assumptions are that $E$ is a field, a number field and a CM field, and that $n$ is a finite type with decidable equality.
  - There is an implicit family of finite places $w:\iota\to\mathrm{FinPlace}(E)$, and $\iota$ is a finite type.
  - D7 does not assume $\iota$ finite.
  - D10 and D11 additionally assume decidable equality on $\iota$.
  - Finiteness of $\iota$ is what makes `liftResidue`, `levelOf` and related notions available.

I use this shorthand, which is mine and not the source's.
- $K_\bot=\mathrm{levelOf}\ w\ \bot\subseteq G_f$, with $G_f=\mathrm{Gf}\ E\ n$.
- $\mathbf 1_{K_\bot}*a$ is the value of the linear map `convIndicator` (for the openness and compactness data of $K_\bot$) at $a\in\mathbb C[G_f]$.
- $\Lambda(s)=(\mathrm{liftResidue}\,s)$ viewed in $G_f$.
- $\Lambda_*$ is the push-forward `mapDomain` of $\Lambda$ on group algebras. It takes $\mathbb C[\prod_i GL_n(\mathrm{ResField}(w_i))]$ to $\mathbb C[G_f]$.

## D1. `New.upperRightBlock`

A noncomputable definition with one explicit parameter, $T:\mathrm{Finset}\ n$. It is an additive group homomorphism
$$\mathrm{Matrix}\ n\ n\ k\ \to+\ \big(k^{T^c}\to_k k^{T}\big).$$
It sends $Z$ to the linear map attached (via `toLin'`) to the submatrix of $Z$ with row indices in $T$ and column indices in $T^c$. Additivity holds because the submatrix of a sum is the sum of the submatrices.

## D2. `New.upperRightBlock_surjective`

For every $T:\mathrm{Finset}\ n$, the homomorphism $\mathrm{upperRightBlock}\,T$ is surjective. Finiteness of $k$ is not used.

Proof. Take a linear map $X:k^{T^c}\to k^{T}$. Define $Z$ by $Z_{ij}=(\mathrm{toMatrix}'\,X)_{ij}$ when $i\in T$ and $j\notin T$, and $Z_{ij}=0$ otherwise. Its $T\times T^c$ submatrix is $\mathrm{toMatrix}'\,X$. Applying `toLin'` then returns $X$, so $Z$ is a preimage.

## D3. `New.simClassOf_radicalHom`

For $T:\mathrm{Finset}\ n$ and $Z:\mathrm{Matrix}\ n\ n\ k$, finiteness of $k$ unused:
$$\mathrm{simClassOf}\big(\text{the endomorphism of }k^n\text{ given by }\mathrm{radicalHom}(\mathrm{ofAdd}\,Z)\big)=\mathrm{simClassOf}\big(\mathrm{blockTriangularEnd}(1,1,\mathrm{upperRightBlock}\,T\,Z)\big).$$
On the right, $a$ and $b$ are the identity endomorphisms of $k^{T}$ and $k^{T^c}$, and the off-diagonal map is $\mathrm{upperRightBlock}\,T\,Z$.

Proof.
1. Let $e:T^c\sqcup T\simeq n$ be the equivalence `Equiv.sumCompl`.
2. By `coe_radicalHom` and the formula for the coordinate projector, case analysis on $i\in T$ and $j\in T$ shows the $(i,j)$ entry of $\mathrm{radicalHom}(\mathrm{ofAdd}\,Z)$ is $\delta_{ij}$, plus $Z_{ij}$ when $i\in T$ and $j\notin T$.
3. Hence the submatrix of this matrix along $e$ on both sides is the block matrix with blocks $1,0$ in the first row and the $T\times T^c$ part of $Z$, $1$ in the second row.
4. Rewrite the left side with `simClassOf_submatrix` for $e$, and substitute the block form.
5. Conclude with `simClassOf_eq_iff`, using the linear equivalence $(A\sqcup B\to k)\simeq(A\to k)\times(B\to k)$. The intertwining relation is verified on each of the two components with the block formula for `mulVec`.

## D4. `New.finMean_comp_upperRightBlock`

For $T:\mathrm{Finset}\ n$ and any $f:\mathrm{Hom}_k(k^{T^c},k^{T})\to\mathbb C$:
$$\mathrm{finMean}\big(Z\mapsto f(\mathrm{upperRightBlock}\,T\,Z)\big)=\mathrm{finMean}\,f.$$
Proof: apply `finMean_comp_surjective` to the additive homomorphism $\mathrm{upperRightBlock}\,T$, which is surjective by D2.

## D5. `New.finMean_labelChar_radicalHom`

Hypotheses, in order:
- $c\in k[X]$ is monic.
- $c$ is irreducible.
- $T:\mathrm{Finset}\ n$ with $T\ne\emptyset$ and $T\ne\mathrm{univ}$.

Conclusion: the mean over $Z\in\mathrm{Matrix}\ n\ n\ k$ of $\Xi_c(\mathrm{radicalHom}(\mathrm{ofAdd}\,Z))$ is $0$. Here $\Xi_c$ is `evalGL` of `labelChar` of `faithfulChar k` at $c$.

Proof. Put $V=k^{T}$, $W=k^{T^c}$, $\chi=\mathrm{greenTau}(\mathrm{faithfulChar}\,k)\,c$, and $f(X)=\chi(\mathrm{simClassOf}(\mathrm{blockTriangularEnd}(1,1,X)))$ for $X:W\to V$.
1. $\mathrm{finrank}\,V\ne0$ follows from $T\ne\emptyset$. $\mathrm{finrank}\,W\ne0$ follows from $T\ne\mathrm{univ}$, via the fact that a finset is proper iff its cardinality is below that of the ambient finite type.
2. The mean in question equals $\mathrm{finMean}(Z\mapsto f(\mathrm{upperRightBlock}\,T\,Z))$. This uses `labelChar_eq_greenTau` (valid for monic irreducible $c$), the definition of `evalGL`, and D3.
3. By D4 this equals $\mathrm{finMean}\,f$. By `Hall.blockAverage_simClassOf`, read backwards, this is $\chi.\mathrm{blockAverage}(\mathrm{simClassOf}\,1_V,\mathrm{simClassOf}\,1_W)$.
4. This is $0$ by `isCuspidal_greenTau`. Its two nonzero-dimension side conditions are the nonvanishing finranks from step 1, rewritten with `dim_simClassOf`.

## D6. `New.sum_coeff_labelIdem_radicalHom`

Hypotheses, in order:
- $c\in k[X]$ is a label of degree $|n|$ (`IsLabel` with $r=\mathrm{card}\ n$).
- $c$ is irreducible.
- $T$ satisfies $T\ne\emptyset$ and $T\ne\mathrm{univ}$.
- $y,z\in GL_n(k)$.

Conclusion: the finsum over $Z\in\mathrm{Matrix}\ n\ n\ k$ of the coefficient of $\mathrm{labelIdem}\ n\ c$ at the group element $y\cdot\mathrm{radicalHom}(\mathrm{ofAdd}\,Z)\cdot z$ equals $0$.

Proof. Give the matrices a `Fintype` structure. Let $\chi$ be `evalGL` of `labelChar` of `faithfulChar k` at $c$, a function on $GL_n(k)$. Let $U$ be `radicalHom` (for $T$) as a homomorphism from the additive group of matrices.
1. The character of the trivial representation of $\mathrm{Multiplicative}(\mathrm{Matrix}\,n\,n\,k)$ on $\mathbb C$ is the constant function $1$. So the mean of $\chi\circ U$ times this character equals the mean of $\chi\circ U$. That is $0$ by D5, with monicity of $c$ read off from the label hypothesis.
2. `IsLabel.isIrreducibleChar_labelChar` shows $\chi$ is a character. Apply `IsChar.asAlgebraHom_groupAlgElem_eq_zero` to $U$, to the element $zy$, and to the mean statement of step 1. The trivial representation then kills the group-algebra element with coefficient $\chi(U(Z)\,zy)$ at $Z$. Evaluate at $1\in\mathbb C$, and use `asAlgebraHom_eq_sum` and reindexing by `ofAdd`. This gives $\sum_Z\chi(U(\mathrm{ofAdd}\,Z)\,zy)=0$.
3. For $u\in GL_n(k)$, the definition of `labelIdem` under the label hypothesis gives
$$\mathrm{coeff}(y\,u\,z)=\frac{\chi(1)}{|GL_n(k)|}\ \overline{\chi(u\,z\,y)}.$$
This uses that $\chi$ is a class function, via `isClassFunction_evalGL`, applied to the conjugation $y(uzy)y^{-1}=yuz$.
4. Rewrite the finsum as a finite sum. Pull out the constant factor and the complex conjugation, and apply step 2. The result is $0$.

## D7. `New.coe_mem_levelOf_bot`

Implicit argument $k$ in the standard level $K_0=\mathrm{stdLevel}\ E\ n$. For the family $w$:
$$k\in\mathrm{levelOf}\ w\ \bot\iff\mathrm{stdLevel.reduceFamily}\ w\ k=1.$$
Proof: unfold with `mem_levelOf`, discharge the existential using the membership of $k$ in $K_0$, and apply the characterization of membership in the trivial subgroup.

## D8. `New.convIndicator_mapDomain_liftResidue`

Assumption: $w$ is conjugate-apart (`IsConjApart`). The implicit arguments are the openness and compactness proofs for $K_\bot$ in $G_f$. The explicit arguments are $a\in\mathbb C[\prod_iGL_n(\mathrm{ResField}(w_i))]$ and $k\in K_0$.

Conclusion: $(\mathbf 1_{K_\bot}*\Lambda_*a)(k)=a.\mathrm{coeff}(\mathrm{reduceFamily}\ w\ k)$.

Proof. Induct on $a$ with `induction_linear`.
- The zero case is trivial.
- The additive case uses `mapDomain_add` and the two induction hypotheses.
- For $a=\mathrm{single}\ s\ c$, first show $\Lambda(s)^{-1}k\in K_\bot\iff s=\mathrm{reduceFamily}\ w\ k$. This uses D7, multiplicativity and inverse-compatibility of `reduceFamily`, the identity `reduceFamily_liftResidue`, and the equivalence of $x^{-1}y=1$ with $x=y$. Then use `convIndicator_single` and the formula for the value of a single-supported finsupp.

## D9. `New.convIndicator_mapDomain_liftResidue_of_notMem`

Same assumptions as D8. The explicit argument is $a$, the implicit argument is $g\in G_f$, and there is a hypothesis $g\notin K_0$. Conclusion: $(\mathbf 1_{K_\bot}*\Lambda_*a)(g)=0$.

Proof. Induct on $a$ as in D8, with the zero and additive cases identical. For $a=\mathrm{single}\ s\ c$, the element $\Lambda(s)^{-1}g$ does not lie in $K_\bot$. Otherwise it would lie in $K_0$ by `levelOf_le_stdLevel`. Since $\Lambda(s)^{-1}\in K_0$, cancelling it would put $g$ in $K_0$, a contradiction. Then `mapDomain_single` and `convIndicator_single` give $0$.

## D10. `New.sum_coeff_tupleIdem_radicalHom`

Setting: decidable equality on $\iota$ and $\iota$ finite. There is a family of fields $k_i$ $(i\in\iota)$ in `Type`, each finite. This family is new and is not the single field of the first part.

Hypotheses, in order:
- $c=(c_i)_i$ with $c_i\in k_i[X]$.
- $x\in\iota$.
- $c_x$ is a label of degree $|n|$.
- $c_x$ is irreducible.
- $T$ satisfies $T\ne\emptyset$ and $T\ne\mathrm{univ}$.
- $s\in\prod_iGL_n(k_i)$.
- $t\in GL_n(k_x)$.

Conclusion: the finsum over $Z\in\mathrm{Matrix}\ n\ n\ k_x$ of the coefficient of $\mathrm{tupleIdem}\ n\ c$ at $s\cdot\mathrm{mulSingle}_x(\mathrm{radicalHom}(\mathrm{ofAdd}\,Z)\cdot t)$ is $0$.

Proof.
1. Since `tupleIdem` is the tensor element built from the `labelIdem`s, its coefficient at a tuple is the product over $i$ of the coefficients of $\mathrm{labelIdem}\ n\ c_i$ at the $i$-th components.
2. For $u\in GL_n(k_x)$, separate the factor at $x$. This gives
$$\mathrm{coeff}(s\cdot\mathrm{mulSingle}_x\,u)=\mathrm{coeff}_{\mathrm{labelIdem}\ n\ c_x}(s_xu)\cdot\prod_{i\ne x}\mathrm{coeff}_{\mathrm{labelIdem}\ n\ c_i}(s_i).$$
 For $i\ne x$ the $i$-th component of $\mathrm{mulSingle}_x\,u$ is $1$ (`Pi.mulSingle_eq_of_ne`).
3. The second factor is independent of $Z$, so it comes out of the finsum (`finsum_mul`).
4. The remaining finsum vanishes by D6 with $y=s_x$ and $z=t$. Multiplying by $0$ gives the conclusion.

## D11. `New.isCuspidalAt_convIndicator_tupleIdem`

Assumption: $w$ is conjugate-apart. Implicit arguments:
- the openness and compactness proofs for $K_\bot$;
- $c_i\in\mathrm{ResField}(w_i)[X]$ for each $i$;
- an index $x\in\iota$.

Explicit hypotheses: $c_x$ is a label of degree $|n|$, $c_x$ is irreducible, and $b\in\mathbb C[G_f]$.

Conclusion: the test function $\mathbf 1_{K_\bot}*\big(b\cdot\Lambda_*(\mathrm{tupleIdem}\ n\ c)\big)$ is cuspidal at $w_x$ in the sense of `IsCuspidalAt`. Here `tupleIdem` is taken with $k_i=\mathrm{ResField}(w_i)$. The splitness of $w_x$ is witnessed by `IsConjApart.star_ne` at $(x,x)$, which says $\mathrm{star}(w_x)\ne w_x$.

Proof.
1. Apply `IsCuspidalAt.convIndicator_mul`. This reduces the claim to cuspidality of $\mathbf 1_{K_\bot}*\Lambda_*(\mathrm{tupleIdem}\ n\ c)$ itself, that is, to the case $b=1$.
2. Unfold the cuspidality. Take $T$ with $T\ne\emptyset$ and $T\ne\mathrm{univ}$, an element $t\in GL_n(\mathrm{ResField}(w_x))$, a map $\mathrm{lift}$ from matrices over the residue field to the local integral group, the hypothesis that each $\mathrm{lift}\,Z$ reduces to $\mathrm{radicalHom}(\mathrm{ofAdd}\,Z)\cdot t$, and $g\in G_f$.
3. Define $u(Z)=\mathrm{ofSplitPlace}(\mathrm{lift}\,Z)$. It lies in $K_0$ by `ofSplitPlace_mem_stdLevel` and the integrality of $\mathrm{lift}\,Z$.
4. **Case $g\in K_0$.** Regard $g$ as an element of $K_0$.
   - By multiplicativity of `reduceFamily`, the hypothesis on the lifts, and `reduceFamily_ofSplitPlace`, we have $\mathrm{reduceFamily}\,w(g\,u(Z))=\mathrm{reduceFamily}\,w(g)\cdot\mathrm{mulSingle}_x(\mathrm{radicalHom}(\mathrm{ofAdd}\,Z)\cdot t)$.
   - Termwise D8 turns each summand into the coefficient of $\mathrm{tupleIdem}\ n\ c$ at this element.
   - The finsum is therefore the one in D10 with $s=\mathrm{reduceFamily}\,w(g)$. It is $0$.
5. **Case $g\notin K_0$.** For every $Z$, $g\,u(Z)\notin K_0$. Otherwise cancelling $u(Z)\in K_0$ on the right would put $g$ in $K_0$. Each summand then vanishes by D9, so the finsum is $0$ by `finsum_eq_zero_of_forall_eq_zero`.
