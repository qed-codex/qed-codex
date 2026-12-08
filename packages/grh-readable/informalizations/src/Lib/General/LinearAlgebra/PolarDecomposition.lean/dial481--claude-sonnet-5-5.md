---
module: "src/Lib/General/LinearAlgebra/PolarDecomposition.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8bca77584e92163bb1646686a36e3b4aede9d21cfa39c1cc94ba9f6a49939595", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 4, "verified": 1, "wrong": 6}
---

# Setting

- D1 is in a section that opens `Matrix` and `InnerProductSpace`. Its name is in the namespace `New`, so `HasLeftInv` refers to `New.HasLeftInv`: a matrix $X$ has a left inverse over $\mathbb C$.
- D2–D4 are in `namespace New`. The section variables are:
  - types $E, I$, both in `Type` (not an arbitrary universe);
  - $E$ a field with instances `CMType E` and `WeilData E`;
  - an explicit $w : I \to E$;
  - `Fintype I`.
- A section variable becomes a parameter of a declaration only if the statement mentions it. So `finiteImage` takes neither $w$ nor `Fintype I`.
- D5–D10 are in a section that opens `New`, `Matrix`, `Norms.L2Operator`, `ComplexOrder`, `MatrixOrder`, `CFC`, `IsHermitianInvolution` and `U`. Its variables are $n$ with `Fintype n` and `DecidableEq n`. The declarations use `maxCompactU`, `blockDiagPart` and `USign`, which require $n$ in `Type`, so here $n$ lies in `Type`.
- D11 is in a section that opens `Matrix` and `ComplexOrder`. So $\le$ on $\mathbb C$ is the complex order: $a\le b$ iff $\operatorname{Re}a\le\operatorname{Re}b$ and $\operatorname{Im}a=\operatorname{Im}b$.
- Only `finiteImage` is declared noncomputable.

---

## D1. `New.exists_orthonormal_mul`

**Statement.** Let $n,k,\alpha$ be types in arbitrary universes. Assume `Fintype n`, `Fintype k`, `DecidableEq k` and a linear order on $\alpha$. Take an explicit $wt : k\to\alpha$, an implicit $X\in M_{n\times k}(\mathbb C)$, and a hypothesis that $X$ has a left inverse over $\mathbb C$. Then there is an invertible $b\in GL_k(\mathbb C)$ such that:
- $b$ is block triangular with respect to $wt$, meaning $b_{ij}=0$ whenever $wt(j)<wt(i)$;
- $(Xb)^{*}(Xb)=1$, where $*$ is the conjugate transpose.

**Proof.**
1. Choose $L$ with $LX=1$.
2. Order $k$ lexicographically by the pair $(wt(i),\ \iota(i))$, where $\iota$ is an injection of $k$ into a cardinal. This is a linear order, and $wt(j)<wt(i)$ implies $j<i$ in it. Make it locally finite with a bottom element by transport from `Fin (card k)`.
3. The map $v\mapsto Xv$ on $\mathbb C^k$ (Euclidean) is injective, since $v\mapsto Lv$ is a left inverse. Pull back the norm and inner product along it.
4. Run Gram–Schmidt normalisation, for the ordered index set, on the standard basis with this pulled-back inner product. Let $G$ be the matrix whose $(i,j)$ entry is the $i$-th coordinate of the $j$-th normalised vector.
5. $(XG)^*(XG)$ is the Gram matrix of the normalised family, which is orthonormal. So it equals $1$ (`gram_eq_one_iff_orthonormal`, `gramSchmidtNormed_orthonormal`).
6. For triangularity, suppose $wt(j)<wt(i)$. Then $j<i$. By `gramSchmidt_triangular` the unnormalised $j$-th Gram–Schmidt vector has vanishing $i$-th coordinate. Hence $G_{ij}=0$.
7. From step 5, $\big((XG)^*X\big)G=1$. So $G$ is a unit, and $b$ is the element of $GL_k(\mathbb C)$ with underlying matrix $G$.

---

## D2. `New.finiteImage`

**Definition.** For $E$ with `CMType E` and `WeilData E`, and a type $I$, this is an $E$-linear map
$$\texttt{finiteImage}:(I\to E)\to_E (I\to \mathbb A_f(E)).$$
It is post-composition with the $E$-linear map $E\to\mathbb A_f(E)$, $x\mapsto \alpha^{-1}\cdot x$. Here $\alpha=$ `WeilData.α` is the finite idele of the Weil data, $\alpha^{-1}$ is the underlying element of the inverse unit, and $x$ is mapped to $\mathbb A_f(E)$ by the algebra map. Thus $\texttt{finiteImage}(v)(i)=\alpha^{-1}\,v(i)$.

It is noncomputable and has no explicit argument other than the vector it is applied to.

---

## D3. `New.IsTightFrame`

**Structure** (a `Prop`). Parameters, in order: the section variable $w:I\to E$ (explicit), then $m:I\to\mathbb N$, then $M\in\mathbb N$. It needs `Fintype I`.

Fields, in order:
1. `finiteImage_mem`: for every $i\in I$, the $i$-th coordinate of $\texttt{finiteImage}(w)$ lies in the subring $\hat O_E\subseteq\mathbb A_f(E)$ of integral finite adeles.
2. `sum_mul_conj`: for all infinite places $\sigma,\tau$ of $E$,
$$\sum_{i\in I} m_i\,\Phi_\sigma(w_i)\,\overline{\Phi_\tau(w_i)}=\begin{cases}M&\sigma=\tau\\0&\sigma\ne\tau,\end{cases}$$
where $\Phi_\sigma:E\to\mathbb C$ is the chosen complex embedding at $\sigma$, and the sum is in $\mathbb C$.

---

## D4. `New.IsTightFrame.repeat_vectors`

**Statement.** Let $w:I\to E$ be explicit, let $m:I\to\mathbb N$ and $M\in\mathbb N$ be implicit, and assume $w$ is a tight frame with multiplicities $m$ and constant $M$. Then the family indexed by the sigma type $\Sigma_{i\in I}\,\mathrm{Fin}(m_i)$, sending $(i,r)\mapsto w_i$, is a tight frame with constant multiplicity $1$ and the same $M$.

**Proof.** The two fields are proved separately.
- The integrality field at $(i,r)$ is the integrality field of the hypothesis at $i$.
- For the sum field, fix $\sigma,\tau$. Use `Fintype.sum_sigma` to write the sum over the sigma type as $\sum_i\sum_{r<m_i}(\cdots)$. The inner term does not depend on $r$, so the inner sum is $m_i$ times it. This is exactly the sum in the hypothesis's second field for $\sigma,\tau$, so that field gives the result.

---

## D5. `New.exists_polar`

**Statement.** Let $\varepsilon:n\to\mathbb Z^\times$ be implicit and $g\in U(\operatorname{diag}\varepsilon)$ (`USign ε`) explicit. Then there exist $k\in K=U(\operatorname{diag}\varepsilon)\cap U(n)$ (`maxCompactU ε`) and $z\in U(\operatorname{diag}\varepsilon)$ such that:
- the matrix $z$ is positive definite;
- $g=kz$ (with $k$ viewed in the group);
- $z$ lies in the range of `expU`, i.e. $z=\exp X$ for some $X$ in the Lie algebra `unitaryLie (signMatrix ε)`.

**Proof.** Let $J=\operatorname{diag}\varepsilon$.
1. Put $P=g^*g$ and $L=\log P$ (continuous functional calculus). $P$ is positive semidefinite, so $\exp L=P$. Also $L$ is Hermitian.
2. $J^{-1}=J$, since $J$ is a Hermitian involution.
3. Since $g^{-1}=J g^* J$ (`U.inv_coe_eq_mul_conjTranspose_mul`), one gets $(J^{-1}P^*J)^{-1}=P$.
4. The matrix $-J^{-1}L^*J$ is self-adjoint. Its exponential is $(J^{-1}P^*J)^{-1}=P$, so its logarithm is $L$. Hence $-J^{-1}L^*J=L$, i.e. $L^*J+JL=0$. So $L\in$ `unitaryLie J`.
5. Let $z=\texttt{expU}(\tfrac12 L)$. Its matrix is $\exp(L/2)$, which is nonnegative and invertible, hence strictly positive, hence positive definite.
6. By `exp_add_of_commute`, $z\cdot z=\exp L=P$. Thus $g^*=z\,z\,g^{-1}$.
7. Then $(gz^{-1})^*(gz^{-1})=1$, using that $z^{-1}$ is Hermitian. So $gz^{-1}\in U(1)$ by `mem_U`, i.e. $gz^{-1}\in K$.
8. Take $k=gz^{-1}$. Then $g=kz$, and $z$ is in the range of `expU` by construction.

---

## D6. `Matrix.IsAccretive.setOf_mem_nhds`

**Statement.** For $z\in M_n(\mathbb C)$ that is accretive (i.e. $z+z^*$ is positive definite), the set of accretive matrices is a neighbourhood of $z$.

**Proof.**
1. The map $y\mapsto\operatorname{spec}_{\mathbb R}(y+y^*)$ is upper hemicontinuous. It is the composite of the upper hemicontinuity of the spectrum (`upperHemicontinuous_spectrum`) with the continuous map $y\mapsto y+y^*$.
2. A matrix $y$ is accretive iff $\operatorname{spec}_{\mathbb R}(y+y^*)\subseteq(0,\infty)$. This holds because positive definite is strictly positive, and a self-adjoint element is strictly positive iff its spectrum is positive (`CStarAlgebra.isStrictlyPositive_iff_isSelfAdjoint_and_spectrum_pos`).
3. $(0,\infty)$ is open and contains the spectrum at $z$. By upper hemicontinuity, for all $y$ near $z$ the spectrum at $y$ lies in $(0,\infty)$. By step 2, those $y$ are accretive.

---

## D7. `Matrix.IsAccretive.weightMinors_ne_zero` (simp lemma)

**Statement.** If $z\in M_n(\mathbb C)$ is accretive, then for every $w:n\to\mathbb Z$, `weightMinors w z` $\neq 0$.

**Proof.** `weightMinors w z` is a finite product over $t\in\mathbb Z$ of $\text{minor}_{\{i:\,t\le w_i\}}(z)$ divided by $\det z$ if $t\le 0$, and by $1$ otherwise. Every factor is nonzero, and the lemma `finprod_ne_zero` then gives the claim.
- Each principal minor is the determinant of a submatrix of $z$. A submatrix of an accretive matrix is accretive, so its determinant is nonzero by `Matrix.IsAccretive.det_ne_zero`.
- Each denominator is $\det z\neq0$ (again by `det_ne_zero`) or $1$.
- So each factor is a quotient of nonzero numbers, nonzero by `div_ne_zero`.

---

## D8. `Matrix.IsAccretive.conjTranspose_mul_mul` (simp lemma)

**Statement.** If $z$ is accretive and $k\in M_n(\mathbb C)$ has $\det k\ne0$, then $k^*zk$ is accretive.

**Proof.** The map $v\mapsto kv$ is injective (`mulVec_injective_of_det_ne_zero`). So `PosDef.conjTranspose_mul_mul_same` shows $k^*(z+z^*)k$ is positive definite. Distributing the products gives $k^*(z+z^*)k=k^*zk+(k^*zk)^*$, which is the required statement.

---

## D9. `Matrix.IsAccretive.det_ne_zero_and_inv_mul`

**Statement.** For $z,k\in M_n(\mathbb C)$, if $k^{-1}z$ is accretive, then $\det z\neq0$ and $z^{-1}k$ is accretive.

**Proof.**
1. By `Matrix.IsAccretive.det_ne_zero`, $\det(k^{-1}z)\ne0$. This gives $\det k\ne0$ and $\det z\ne0$.
2. Apply D8 to the accretive matrix $k^{-1}z$ with conjugating matrix $z^{-1}k$, whose determinant is nonzero. Since $(z^{-1}k)^*(k^{-1}z)(z^{-1}k)$ simplifies to $(z^{-1}k)^*$, the matrix $(z^{-1}k)^*$ is accretive.
3. A matrix $A$ is accretive iff $A^*$ is, because $A+A^*=A^*+A$. So $z^{-1}k$ is accretive.

---

## D10. `New.isAccretive_blockDiagPart_inv_mul` (simp lemma)

**Statement.** For implicit $\varepsilon:n\to\mathbb Z^\times$ and explicit $g\in U(\operatorname{diag}\varepsilon)$, with $g$ also denoting its matrix and $D=$ `blockDiagPart ε g`:
- $\det D\neq0$;
- $D^{-1}g$ is accretive.

**Proof.** Let $J=\operatorname{diag}\varepsilon$.
1. The matrix $\tfrac12(1+g^{-1}(g^{-1})^*)$ is positive definite. It is $\tfrac12$ times the sum of $1$ (positive definite) and $g^{-1}(g^{-1})^*$ (positive semidefinite).
2. By `inv_coe_eq_mul_conjTranspose_mul` and the Hermitian property of $J$, $JgJ=(g^{-1})^*$.
3. By `blockDiagPart_eq`, $D=\tfrac12(g+JgJ)=\tfrac12(g+(g^{-1})^*)$. Hence $g^{-1}D=\tfrac12(1+g^{-1}(g^{-1})^*)$, which is positive definite, hence accretive (`Matrix.PosDef.isAccretive`).
4. Apply D9 with $z=D$ and $k=g$.

---

## D11. `New.exists_mem_dotProduct_mulVec_eq_one`

**Statement.** Let $m$ be a finite type (any universe), $\beta\in M_m(\mathbb C)$ Hermitian, and $S\subseteq\mathbb C^m$ a $\mathbb C$-subspace. Suppose it is false that $\bar v^{\!\top}\beta v\le 0$ for every $v\in S$. Then there is $v\in S$ with $\bar v^{\!\top}\beta v=1$. Here $\bar v^{\!\top}\beta v$ is the dot product of $\operatorname{star}v$ with $\beta v$, and $\le$ is the complex order.

**Proof.**
1. From the hypothesis, pick $v\in S$ with $q=\bar v^{\!\top}\beta v$ not $\le0$.
2. Since $\beta$ is Hermitian, $\operatorname{Im}q=0$ (`IsHermitian.im_star_dotProduct_mulVec_self`). In the complex order, "$q\not\le 0$" then means $c=\operatorname{Re}q>0$.
3. Scale $v$ by $(\sqrt c)^{-1}\in\mathbb C$. The scaled vector is in $S$ because $S$ is a submodule. The quadratic form is multiplied by $(\sqrt c)^{-2}$, and $(\sqrt c)^{-2}c=1$ by `Real.sq_sqrt`. So the new vector has value $1$.
