---
module: "src/Lib/DiscreteSeries/Holomorphic/MaximalCompactMinors.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5aad8f0d4fc1cfd895640129681de2dcbbabd1651edcd5f6f76681e988b91bf8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 4, "verified": 12, "wrong": 7}
---

# Setting

All declarations lie in the namespace `New`. Names with a prefix such as `DiscreteSeries.`, `U.`, `maxCompactU.`, `blockDiagAlg.`, `IsHolOfWeight.` or `IsKDominant.` lie in the corresponding sub-namespace. For example, D1 is `New.DiscreteSeries.mem_blockDiagAlg_iff_commute`. The module has two sections.

**Section "MaximalCompact".** Ambient variables:
- an index type $n$, which must lie in `Type` (not an arbitrary universe), with finiteness and decidable equality;
- an implicit sign vector $\varepsilon:n\to\mathbb Z^\times$.

Notation:
- $J=\operatorname{signMatrix}\varepsilon=\operatorname{diag}(\varepsilon_i)$.
- `blockDiagAlg ε` is the centralizer of $J$ in $M_n(\mathbb C)$.
- `USign ε` is the unitary group $U(J)\subset GL_n(\mathbb C)$.
- `maxCompactU ε` is the subgroup of `USign ε` whose elements have matrix in $U(1)$.
- `haarK ε` is the Haar measure $\texttt{haarMeasure}\ \top$ on `maxCompactU ε`.
- A coercion of a group element to matrices means its underlying matrix.
- $A^H$ is the conjugate transpose, and inverses of matrices are matrix inverses.

**Section "MinorEquivariance".** Ambient variables: $n:\texttt{Type}$ with finiteness and decidable equality, and implicit $\varepsilon:n\to\mathbb Z^\times$ and $o,w:n\to\mathbb Z$. Four analyticity lemmas are tagged for the `fun_prop` tactic: analyticity of the two projections, of `weightMinors`, and of continuous linear maps. The declarations of this section introduce all other variables themselves.

Only `diagTorusK` is declared noncomputable. Two further instances for `haarK ε` (Haar measure, right invariance) are obtained by `deriving instance` and are not listed separately.

---

## D1. `New.DiscreteSeries.mem_blockDiagAlg_iff_commute`

For an implicit matrix $x\in M_n(\mathbb C)$: $x\in\texttt{blockDiagAlg}\ \varepsilon$ iff $J$ and $x$ commute, i.e. $Jx=xJ$.

Proof: unfold the centralizer definition, use the membership criterion for a centralizer of a singleton, and restate commuting as an equation.

## D2. `New.DiscreteSeries.diagonal_mem_blockDiagAlg`

For an explicit $d:n\to\mathbb C$, the diagonal matrix $\operatorname{diag}(d)$ lies in `blockDiagAlg ε`.

Proof: by D1 it suffices that $J$ commutes with $\operatorname{diag}(d)$. This holds because both matrices are diagonal.

## D3. `New.blockDiagPart_eq`

For an explicit matrix $x$: $\texttt{blockDiagPart}\ \varepsilon\ x=\tfrac12\,(x+JxJ)$, with the complex scalar $2^{-1}$.

Proof: compare entries. The $(i,j)$ entry of $JxJ$ is $\varepsilon_i\varepsilon_jx_{ij}$, since $J$ is diagonal. Then split into the four cases $\varepsilon_i,\varepsilon_j\in\{1,-1\}$, using that a unit of $\mathbb Z$ is $\pm1$. Unfold `blockDiagPart`, which keeps entries with $\varepsilon_i=\varepsilon_j$ and zeroes the rest. In the equal-sign cases the identity reduces to $x_{ij}+x_{ij}=2x_{ij}$. In the other cases both sides are $0$.

## D4. `New.mem_blockDiagAlg` (local simp lemma)

For implicit $x$: $x\in\texttt{blockDiagAlg}\ \varepsilon\iff\forall i,j,\ (\varepsilon_i\ne\varepsilon_j\Rightarrow x_{ij}=0)$.

Proof: rewrite via D1. The $(i,j)$ entries of $Jx$ and $xJ$ are $\varepsilon_ix_{ij}$ and $x_{ij}\varepsilon_j$. So the equation $Jx=xJ$ says $(\varepsilon_i-\varepsilon_j)x_{ij}=0$ for all $i,j$. Rewrite the implication as a disjunction and use injectivity of the map from units of $\mathbb Z$ to $\mathbb Z$.

## D5. `New.mem_blockDiagAlg_one` (simp)

For implicit $x$, $x\in\texttt{blockDiagAlg}\ 1$, where $1$ is the constant sign vector. Proof: by D4 the hypothesis $1\neq1$ is never satisfied, so the condition is vacuous.

## D6. `New.blockDiagPart_mem`

For explicit $x$, $\texttt{blockDiagPart}\ \varepsilon\ x\in\texttt{blockDiagAlg}\ \varepsilon$.

Proof: by D4, when $\varepsilon_i\neq\varepsilon_j$ the $(i,j)$ entry of the masked matrix is $0$ by definition of `blockDiagPart`.

## D7. `New.U.inv_coe_eq_mul_conjTranspose_mul`

For explicit $g\in\texttt{USign}\ \varepsilon$: the matrix inverse of $g$ is $J\,g^H\,J$.

Proof: apply `New.U.coe_inv`, which gives the matrix of the group inverse as $Jg^HJ$ under the hypothesis $JJ=1$. That hypothesis is supplied by the Hermitian-involution structure of $J$ (`IsHermitianInvolution.mul_self`). The matrix of the group inverse is the matrix inverse.

## D8. `New.maxCompactU.coe_inv`

For explicit $k\in\texttt{maxCompactU}\ \varepsilon$: the matrix inverse of $k$ equals $k^H$.

Proof: membership in the `subgroupOf` gives an element $k'$ of $U(1)$ with the same matrix. By `New.U_one_mem_unitaryGroup`, this matrix is unitary, so $k^Hk=1$. A left inverse equals the inverse, so $k^{-1}=k^H$.

## D9. `New.conjTranspose_mul_self_eq_one_iff_commute`

For implicit $J,A\in M_n(\mathbb C)$ with hypotheses $JJ=1$ and $A^HJA=J$: $\;A^HA=1\iff JA=AJ$.

Proof.
- ($\Rightarrow$) From $A^HA=1$ get $AA^H=1$. Then $JA=AA^H(JA)=A(A^HJA)=AJ$, using associativity and the form relation.
- ($\Leftarrow$) Suppose $JA=AJ$. Then $A^HA=A^H(AJ)J$, since $JJ=1$. This equals $A^HJAJ$ by the commutation, and then $JJ=1$ by the form relation and $JJ=1$.

## D10. `New.mem_maxCompactU`

For implicit $g$ in $U(J)$ (the group `U (signMatrix ε)`): $g\in\texttt{maxCompactU}\ \varepsilon\iff$ the matrix of $g$ lies in `blockDiagAlg ε`.

Proof: unfolding the definition and the membership criterion for `subgroupOf`, and for $U(1)$, shows the left side means $g^Hg=1$. Rewrite the right side with D1 as commuting with $J$. Conclude with D9, using $JJ=1$ (`New.signMatrix_mul_self`) and $g^HJg=J$ (from `New.mem_U` applied to the membership of $g$).

## D11. `New.fderiv_eq_on_blockDiagAlg`

Hypotheses, in order:
- implicit $\Phi:M_n(\mathbb C)\to\mathbb C$ and continuous linear $D:M_n(\mathbb C)\to\mathbb C$;
- `hΦ`: $\Phi$ has Fréchet derivative $D$ at the identity matrix $1$;
- explicit $\mathbb C$-linear $\varphi:M_n(\mathbb C)\to\mathbb C$;
- `h_deriv`: for every $Y$ in the real Lie algebra $\mathfrak u(J)=\texttt{unitaryLie}(J)$, if $\texttt{expU}(tY)\in\texttt{maxCompactU}\ \varepsilon$ for all real $t$, then the real derivative at $t=0$ of $t\mapsto\Phi(\exp(tY))$ equals $\varphi(Y)$;
- implicit $x$ with `hx_mem`: $x\in\texttt{blockDiagAlg}\ \varepsilon$.

Conclusion: $D(x)=\varphi(x)$.

Proof.
1. Claim: for $Y\in\mathfrak u(J)$ with $Y\in\texttt{blockDiagAlg}\ \varepsilon$, $D(Y)=\varphi(Y)$.
   - For every real $t$, $\texttt{expU}(tY)\in\texttt{maxCompactU}\ \varepsilon$. By D10 and D1 this means $J$ commutes with $\exp(tY)$. That holds because $J$ commutes with $Y$, hence with $tY$, hence with its exponential.
   - So `h_deriv` applies. The derivative of $t\mapsto\Phi(\exp(tY))$ at $0$ equals $D(Y)$ by the chain rule. Restrict `hΦ` to real scalars and compose with $t\mapsto\exp(tY)$, which has value $1$ and derivative $Y$ at $0$ (`hasDerivAt_exp_smul_const`).
2. Claim: for $y\in\texttt{blockDiagAlg}\ \varepsilon$, the real-Lie-algebra part $\texttt{unitaryLiePart}\ \varepsilon\ y=\tfrac12(y-J^{-1}y^HJ)$ satisfies $D=\varphi$.
   - Apply step 1. It remains to show this part lies in `blockDiagAlg ε`. By D4, it suffices that its $(i,j)$ entry vanishes when $\varepsilon_i\ne\varepsilon_j$. This follows from the diagonal form of $J^{-1}$ and from $y_{ij}=y_{ji}=0$ for such $i,j$.
3. Decompose $x=\texttt{unitaryLiePart}\ \varepsilon\ x+i\cdot\texttt{unitaryLiePart}\ \varepsilon(-i\,x)$ (`New.eq_unitaryLiePart_add_I_smul`). Use additivity and $\mathbb C$-linearity of $D$ and $\varphi$. Apply step 2 to $x$ and to $-ix$. The latter lies in `blockDiagAlg ε` because that subalgebra is closed under scalars.

## D12. `New.diagTorusK` (noncomputable abbrev)

Explicit parameter $t:n\to\texttt{Circle}$, with $\varepsilon$ implicit. It is the element of `maxCompactU ε` whose underlying element of `USign ε` is $\texttt{diagTorus}\ \varepsilon\ t$, the diagonal matrix $\operatorname{diag}(t_i)$. Membership is proved by D10 together with D2.

## D13. `New.continuous_diagTorus` (tagged `fun_prop`)

The map $\texttt{diagTorus}\ \varepsilon:(n\to\texttt{Circle})\to\texttt{USign}\ \varepsilon$ is continuous.

Proof: by `New.continuous_U_iff_matrix`, continuity into the group is equivalent to continuity of the matrix-valued map. That map, $t\mapsto\operatorname{diag}(t_i)$, is continuous by the automatic continuity tactic.

## D14. `New.instIsProbabilityMeasureSubtypeGeneralLinearGroupComplexMemSubgroupUSignMatrixMaxCompactUHaarK`

Instance: for every $\varepsilon$, $\texttt{haarK}\ \varepsilon$ is a probability measure on `maxCompactU ε`. Proof: `haarK ε` is the Haar measure normalised on the whole group $\top$, so its total mass is $1$ by the lemma `haarMeasure_self`.

## D15. `New.blockDiagPart_of_mem` (simp)

For implicit $x$ with $x\in\texttt{blockDiagAlg}\ \varepsilon$: $\texttt{blockDiagPart}\ \varepsilon\ x=x$.

Proof: compare entries and split on whether $\varepsilon_i=\varepsilon_j$. If so, the mask keeps the entry. If not, the mask gives $0$ and $x_{ij}=0$ by D4.

## D16. `New.blockDiagPart_mul_left` (simp)

For implicit $x\in\texttt{blockDiagAlg}\ \varepsilon$ and explicit $y$: $\texttt{blockDiagPart}\ \varepsilon(xy)=x\cdot\texttt{blockDiagPart}\ \varepsilon(y)$.

Proof: by D1, $Jx=xJ$. Express both sides by D3. Rewrite $J(xy)J=(Jx)yJ=x(JyJ)$. Then pull $x$ through the scalar and the sum.

## D17. `New.blockDiagPart_mul_right` (simp)

For implicit $x\in\texttt{blockDiagAlg}\ \varepsilon$ and explicit $y$: $\texttt{blockDiagPart}\ \varepsilon(yx)=\texttt{blockDiagPart}\ \varepsilon(y)\cdot x$.

Proof: express both sides by D3, reassociate, use $Jx=xJ$ to move $x$ to the right of $J$, and distribute the scalar and sum over the right factor.

## D18. `New.blockDiagPart_mul` (simp)

Same hypotheses as D16. Conclusion: both identities of D16 and D17 hold, as a conjunction. Proof: pair D16 with D17.

## D19. `New.blockDiagAlg.inv_mem` (simp)

For implicit $x\in\texttt{blockDiagAlg}\ \varepsilon$: $x^{-1}\in\texttt{blockDiagAlg}\ \varepsilon$.

Proof: by D1 it suffices that $J$ commutes with $x^{-1}$. View $x^{-1}$ as the integer power $x^{-1}$. A matrix commuting with $x$ commutes with every integer power of $x$ (`Matrix.Commute.zpow_right`).

---

## D20. `New.IsHolOfWeight.sum`

Parameters:
- implicit $\Phi:\texttt{Type}$ with a finiteness instance;
- implicit weights $u:\Phi\to n\to\mathbb Z$;
- implicit index type $\iota$ (any universe) and a finite set $T\subseteq\iota$;
- implicit functions $f_i:(\Phi\to\texttt{USign}\ \varepsilon)\to\mathbb C$ for $i\in\iota$;
- explicit coefficients $c:\iota\to\mathbb C$;
- a hypothesis that every $f_i$ is `IsHolOfWeight` for $\varepsilon$, $o$ and $u$ (with the default $\varepsilon'=1$).

Conclusion: the function $g\mapsto\sum_{i\in T}c_if_i(g)$ is `IsHolOfWeight` for $\varepsilon$, $o$ and $u$ (same default $\varepsilon'$).

Proof: for each $i$ choose a witness $F'_i$. Use $\sum_{i\in T}c_iF'_i$ as the witness. Take $h$ and $b$ satisfying the Borel and block-diagonal hypotheses. Analyticity at $hb$ follows from analyticity of each scalar multiple $c_iF'_i$ and of finite sums (`analyticAt_sum`). The value identity follows by evaluating the sum pointwise and using $F'_i(hb)=\prod_\tau\texttt{diagChar}(u_\tau)(b_\tau)\cdot f_i(h)$. The common factor is pulled out of the sum.

## D21. `New.IsHolOfWeight.mul`

Parameters:
- implicit $\Phi:\texttt{Type}$ with a finiteness instance;
- implicit $u,v:\Phi\to n\to\mathbb Z$;
- implicit $F,G:(\Phi\to\texttt{USign}\ \varepsilon)\to\mathbb C$;
- `ho`: $o$ is injective;
- `hF`: $F$ is `IsHolOfWeight` for $\varepsilon,o,u$;
- `hG`: $G$ is `IsHolOfWeight` for $\varepsilon,o,v$ (default $\varepsilon'=1$).

Conclusion: the pointwise product $FG$ is `IsHolOfWeight` for $\varepsilon$, $o$ and the pointwise sum $u+v$.

Proof: take witnesses $F',G'$ and use their pointwise product. For admissible $h,b$, analyticity of the product follows from analyticity of the factors. For the values, first show $\texttt{diagChar}((u+v)_\tau)(b_\tau)=\texttt{diagChar}(u_\tau)(b_\tau)\cdot\texttt{diagChar}(v_\tau)(b_\tau)$. This uses that the diagonal entries of a Borel matrix are nonzero for injective $o$ (`New.IsBorelMatrix.diag_ne_zero`), so exponents add, and that finite products distribute over products. Then substitute the two value identities, distribute the product over $\tau$, and finish by commutative-ring rearrangement.

## D22. `New.IsKDominant.weightMinors_mul_borel`

Hypotheses, in order: `ho`: $o$ injective; `hw`: $w$ is K-dominant for $\varepsilon$ and $o$; implicit $x,b\in M_n(\mathbb C)$; `hx`: $\det x\ne0$; `hb`: $b\in\texttt{blockDiagAlg}\ \varepsilon$; `hb_borel`: $b$ is a Borel matrix for $o$.

Conclusion: $\texttt{weightMinors}\ w\,(xb)=\texttt{weightMinors}\ w\,x\cdot\texttt{diagChar}\ w\ b$.

Proof.
1. If $w_i<w_j$ then $b_{ij}=0$.
   - If $\varepsilon_i=\varepsilon_j$, compare $o_i$ and $o_j$. If $o_i<o_j$, K-dominance gives $w_j\le w_i$, a contradiction. If $o_i=o_j$, then $i=j$ by injectivity, so $w_i<w_i$, a contradiction. If $o_j<o_i$, block triangularity of $b$ gives $b_{ij}=0$.
   - If $\varepsilon_i\ne\varepsilon_j$, then $b_{ij}=0$ by D4.
2. Let $d=\operatorname{diag}(b_{ii})$. For each integer $t$, the principal minors of $xb$ and $dx$ on $\{i:t\le w_i\}$ agree.
   - The product rule `New.principalMinor_mul` applies to $xb$, since $b_{jk}=0$ when $w_j<t\le w_k$ by step 1. It applies to $dx$ since $d$ is diagonal.
   - The principal minors of $b$ and of $d$ on that set agree. The relevant submatrix of $b$ is block triangular, so its determinant is the product of its diagonal entries (`New.DiscreteSeries.det_eq_prod_diag_of_blockTriangular`).
   - Hence each minor of $xb$ is $\text{minor}(x)\cdot\text{minor}(b)=\text{minor}(d)\cdot\text{minor}(x)$ up to commutativity.
3. Also $\det b=\prod b_{ii}=\det d$ by the same determinant lemma. Unfolding `weightMinors` then gives $\texttt{weightMinors}\ w\,(xb)=\texttt{weightMinors}\ w\,(dx)$.
4. Apply `New.weightMinors_diagonal_mul` (which needs $\det x\ne0$ and nonzero diagonal entries) to get $\prod_ib_{ii}^{w_i}\cdot\texttt{weightMinors}\ w\,x$. Reorder the factors and recognise the product as `diagChar`.

## D23. `New.IsKDominant.weightMinors_oppBorel_mul` (declared as a `lemma`)

Hypotheses: `ho`: $o$ injective; `hw`: $w$ is K-dominant for $\varepsilon$ and $o$; implicit $x,b$; `hx`: $\det x\ne0$; `hb`: $b\in\texttt{blockDiagAlg}\ \varepsilon$; `hb_borel`: $b$ is a Borel matrix for the reversed order $-o$.

Conclusion: $\texttt{weightMinors}\ w\,(bx)=\texttt{diagChar}\ w\ b\cdot\texttt{weightMinors}\ w\,x$.

Proof: pass to transposes.
- $b^T\in\texttt{blockDiagAlg}\ \varepsilon$. By D4 the condition at $(i,j)$ for $b^T$ is the condition for $b$ at $(j,i)$, and $\varepsilon_i\neq\varepsilon_j$ is symmetric.
- $b^T$ is a Borel matrix for $o$. Block triangularity for $o$ follows from that of $b$ for $-o$, since $o_i<o_j$ iff $-o_j<-o_i$. Also $\det b^T=\det b\ne0$.
- Apply D22 to $x^T$ and $b^T$, using $\det x^T=\det x\neq0$. This gives $\texttt{weightMinors}\ w\,(x^Tb^T)=\texttt{weightMinors}\ w\,x^T\cdot\texttt{diagChar}\ w\,b^T$.
- Rewrite $x^Tb^T=(bx)^T$. Use invariance of `weightMinors` under transposition (`New.weightMinors_transpose`) and the fact that `diagChar` depends only on diagonal entries, so $\texttt{diagChar}\ w\,b^T=\texttt{diagChar}\ w\,b$. Finish with commutativity of multiplication.
