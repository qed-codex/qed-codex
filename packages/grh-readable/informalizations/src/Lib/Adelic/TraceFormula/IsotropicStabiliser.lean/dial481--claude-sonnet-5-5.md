---
module: "src/Lib/Adelic/TraceFormula/IsotropicStabiliser.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "81913cdaa4181e178fd5454b82fee614ccf3d26f1a887fa03dd8690102d95ce0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 14, "verified": 2, "wrong": 0}
---

# Setting

- The module is in namespace `New`, with `Matrix` and `Polynomial` opened.
- Ambient variables are `E n : Type`, both in `Type` and not in an arbitrary universe. Further, `E` is a field, `n` is a `Fintype`, and `n` has decidable equality.
- Nothing in the module is marked noncomputable.
- After D2, `E` also carries a `StarRing` structure. This makes `U J` (the unitary group of `J` over `E`), `dilationGroup`, and conjugate transpose `Mᴴ` available. For `J : Matrix n n E`, the group `U J` is the group of `g ∈ GL_n(E)` with `gᴴ J g = J`.
- From D4 onward there are implicit variables `J X Y : Matrix n n E`.
- When an element `γ : U J` is used as a matrix, it means its underlying matrix in `GL_n(E)`.
- `dilationGroup X` is a subgroup of `U J × Eˣ`, with `J` read off from the type.

## D1. `New.charpoly_add_mul_of_mul_eq_zero`

Implicit arguments: matrices `γ A r s : Matrix n n E`.

Hypotheses:
- `h_keeps : γ A = A r`
- `h_zero : s A = 0`

Conclusion: `(γ + A s).charpoly = γ.charpoly`.

Proof. Work with $2n\times 2n$ block matrices.
1. Direct block multiplication gives
   $\begin{pmatrix}1&0\\A&1\end{pmatrix}\begin{pmatrix}r&s\\-Ar&\gamma\end{pmatrix}=\begin{pmatrix}r&s\\0&\gamma+As\end{pmatrix}$.
2. Using `h_keeps` and `h_zero`, the product in the opposite order is
   $\begin{pmatrix}r&s\\-Ar&\gamma\end{pmatrix}\begin{pmatrix}1&0\\A&1\end{pmatrix}=\begin{pmatrix}r&s\\0&\gamma\end{pmatrix}$.
3. The characteristic polynomial of a block upper-triangular matrix is the product of those of the diagonal blocks (`charpoly_fromBlocks_zero₂₁`).
4. The two products in steps 1 and 2 have the same characteristic polynomial (`charpoly_mul_comm`). Hence $\chi_r\cdot\chi_{\gamma+As}=\chi_r\cdot\chi_\gamma$.
5. Since $\chi_r$ is monic, hence nonzero, it cancels.

## D2. `New.not_irreducible_charpoly_of_mul_eq_mul`

Implicit arguments: matrices `γ X r : Matrix n n E`.

Hypotheses, in order:
- `hγ : det γ ≠ 0`
- `hX : X ≠ 0`
- `h_keeps : γ X = X r`
- `hr : det r = 0`

Conclusion: `γ.charpoly` is not irreducible.

Proof. Assume it is irreducible.
1. From `h_keeps`, `aeval_semiconj` and Cayley–Hamilton (`aeval_self_charpoly`) give $\chi_r(\gamma)\,X = X\chi_r(r)=0$.
2. Then $\chi_\gamma\mid\chi_r$. Otherwise irreducibility makes $\chi_\gamma$ and $\chi_r$ coprime. By `isUnit_aeval_iff_isCoprime`, $\chi_r(\gamma)$ is then a unit, so $X=0$ by step 1, contradicting `hX`.
3. Both polynomials are monic. The degree of $\chi_r$ is at most that of $\chi_\gamma$, so `eq_of_monic_of_dvd_of_natDegree_le` gives $\chi_r=\chi_\gamma$.
4. The determinant is $\pm$ the constant coefficient of the characteristic polynomial (`det_eq_sign_charpoly_coeff`). So $\det\gamma=\pm$ const coeff of $\chi_\gamma$ $=\pm$ const coeff of $\chi_r=\det r=0$. This contradicts `hγ`.

## D3. `New.spanStabilizer`

Definition. Explicit arguments: `J X : Matrix n n E`. It is a subgroup of `U J`.
- Carrier: $\{\gamma\in U(J)\mid \exists r : \mathrm{Matrix}\ n\ n\ E,\ \gamma X = X r\}$.
- Identity: take $r=1$.
- Products: if $\gamma X=Xr$ and $\delta X=Xt$, then $\gamma\delta X=\gamma X t=X rt$.
- Inverses: let $\gamma X=Xr$. Since $\gamma$ is invertible, $\chi_\gamma$ and the polynomial $T$ are coprime. Pick $p,q$ with $p\chi_\gamma+qT=1$. Evaluating at $\gamma$ and using Cayley–Hamilton gives $q(\gamma)\gamma=1$. So $\gamma^{-1}=q(\gamma)$, and by `aeval_semiconj`, $\gamma^{-1}X=X\,q(r)$.

## D4. `New.gram_eq_zero_symm`

This lemma does not use `DecidableEq n`.

Hypotheses:
- `hJ : J.IsHermitian`
- implicit matrices `v w`
- `hvw : vᴴ (J w) = 0`

Conclusion: `wᴴ (J v) = 0`.

Proof. Apply conjugate transpose to `hvw`, use $J^{\mathsf H}=J$, and reassociate.

## D5. `New.mem_spanStabilizer`

For `γ : U J`: `γ ∈ spanStabilizer J X ↔ ∃ r, γ X = X r`. This holds by definition (`Iff.rfl`).

## D6. `New.mul_eq_self_of_mem_dilationGroup`

For `ν : U J` with `(ν, 1) ∈ dilationGroup X`, the conclusion is `ν X = X` (as matrices).

Proof. The first component of membership says $\nu X = 1\cdot X$. Simplify.

## D7. `New.gram_mul_eq_of_mem_dilationGroup`

Hypotheses:
- `ν : U J` with `(ν, 1) ∈ dilationGroup X`
- implicit matrices `v w`
- `hv : Xᴴ (J v) = 0`
- `hw : Xᴴ (J w) = 0`

Conclusion: `wᴴ (J (ν v)) = wᴴ (J v)`.

Proof. This is the second component of membership in `dilationGroup`, applied to `v, w, hv, hw`.

## D8. `New.mem_spanStabilizer_of_mem_dilationGroup`

Hypothesis: `(ν, 1) ∈ dilationGroup X` for `ν : U J`. Conclusion: `ν ∈ spanStabilizer J X`.

Proof. Use `mem_spanStabilizer` with $r=1$. Then $\nu X=X=X\cdot 1$ by D6.

## D9. `New.IsIsotropicFrame`

A structure in `Prop` with explicit parameters `J X Y : Matrix n n E`. The fields, in order, are:
1. `isHermitian : J.IsHermitian`
2. `isUnit : IsUnit J`
3. `isotropic : Xᴴ (J X) = 0`
4. `orthogonal : Xᴴ (J Y) = 0`
5. `spans : ∃ e b : Matrix n n E, Y e + b (Xᴴ J) = 1`

## D10. `New.IsIsotropicFrame.exists_mul_mul_eq_of_orthogonal_left`

Hypothesis: `h : IsIsotropicFrame J X Y`. Conclusion: there exists a matrix `e` such that for all matrices `v` with `Xᴴ (J v) = 0`, we have `Y (e v) = v`.

Proof. Take `e` and `b` from `spans`. For such `v`,
$Y(ev)=(Ye+b(X^{\mathsf H}J))v=v$.
The middle equality holds because $b X^{\mathsf H}Jv=0$ by assumption. The last equality is `spans`.

## D11. `New.IsIsotropicFrame.exists_mul_mul_eq_of_orthogonal_right`

Hypothesis: `h : IsIsotropicFrame J X Y`. Conclusion: there exists `c` such that for all `v` with `Yᴴ (J v) = 0`, we have `X (c v) = v`.

Proof.
1. Take `e, b` from `spans`. Applying conjugate transpose, with $J$ Hermitian, gives $e^{\mathsf H}Y^{\mathsf H}+JXb^{\mathsf H}=1$.
2. Choose $c=b^{\mathsf H}J$.
3. Since $J$ is a unit, it suffices to show $J(Xb^{\mathsf H}Jv)=Jv$.
4. We have $J X b^{\mathsf H}(Jv)=(e^{\mathsf H}Y^{\mathsf H}+JXb^{\mathsf H})(Jv)$, because $Y^{\mathsf H}Jv=0$.
5. By step 1 this equals $Jv$.

## D12. `New.IsIsotropicFrame.mem_spanStabilizer_iff`

Hypothesis: `h : IsIsotropicFrame J X Y`, with `γ : U J` implicit. Conclusion: `γ ∈ spanStabilizer J X ↔ Yᴴ (J (γ X)) = 0`.

Proof. Start from `mem_spanStabilizer`.
- (→) If $\gamma X=Xr$, then $Y^{\mathsf H}JXr=0$. Indeed $Y^{\mathsf H}JX=0$ by `gram_eq_zero_symm` applied to `orthogonal`.
- (←) Take $c$ from D11. Since $Y^{\mathsf H}J(\gamma X)=0$, we get $X(c\gamma X)=\gamma X$. So $r=c(\gamma X)$ works.

## D13. `New.IsIsotropicFrame.orthogonal_mul`

Hypotheses: `h : IsIsotropicFrame J X Y`, `γ : U J` implicit, and `hγ : γ ∈ spanStabilizer J X`. Conclusion: `Xᴴ (J (γ Y)) = 0`.

Proof.
1. Let $\beta=\gamma^{-1}\in U(J)$. It lies in the stabilizer, so $\beta X=Xr$ for some $r$.
2. By Gram invariance of $\beta$ (`U.gram_invariant`),
   $X^{\mathsf H}J\gamma Y=(\beta X)^{\mathsf H}J(\beta\gamma Y)$.
3. This equals $r^{\mathsf H}X^{\mathsf H}JY=0$.

## D14. `New.IsIsotropicFrame.det_eq_zero`

Hypotheses: `h : IsIsotropicFrame J X Y` and `hX : X ≠ 0`. Conclusion: `det X = 0`.

Proof. Suppose $\det X\ne0$. Then $X^{\mathsf H}$ is a unit. From `isotropic`, $JX=0$. Since $J$ is a unit, $X=0$, a contradiction.

## D15. `New.IsIsotropicFrame.not_irreducible_charpoly`

Hypotheses: `h : IsIsotropicFrame J X Y`, `hX : X ≠ 0`, `γ : U J` implicit, and `hγ : γ ∈ spanStabilizer J X`. Conclusion: the characteristic polynomial of $\gamma$ is not irreducible.

Proof.
1. Take $c$ from D11. By D12, $Y^{\mathsf H}J(\gamma X)=0$. Hence $X(c\gamma X)=\gamma X$, i.e. `h_keeps` holds with $r=c(\gamma X)$.
2. This $r$ is singular, since $\det X=0$ by D14.
3. $\det\gamma\ne0$, since $\gamma\in GL_n(E)$.
4. Apply D2.

## D16. `New.IsIsotropicFrame.charpoly_radical_mul`

Hypotheses: `h : IsIsotropicFrame J X Y`, implicit `ν γ : U J`, `hν : (ν, 1) ∈ dilationGroup X`, and `hγ : γ ∈ spanStabilizer J X`. Conclusion: the characteristic polynomial of the matrix of $\nu\gamma$ equals that of $\gamma$.

Proof.
1. Take $e$ from D10 and $c$ from D11, and $r$ with $\gamma X=Xr$.
2. Put $N=\nu-1$. By D6, $\nu X=X$. Hence $N(\gamma X)=0$.
3. From `U.gram_invariant` with $\nu$ applied to $X$ and $1$, we get $X^{\mathsf H}J\nu=X^{\mathsf H}J$. Hence $X^{\mathsf H}JN=0$.
4. By D7 applied with $v=\gamma Y$ (orthogonal to $X$ by D13) and $w=Y$, we get $Y^{\mathsf H}J(N\gamma Y)=0$.
5. Put $P=1-Ye$. By D10, $Pv=0$ whenever $X^{\mathsf H}Jv=0$. In particular $PY=0$ and $PX=0$.
6. Put $\delta=\gamma+Y\,(e\,N\gamma P)$. Then $\chi_\delta=\chi_\gamma$ by D1 with $A=Y$, $r=e(\gamma Y)$, $s=eN\gamma P$.
   - The condition $\gamma Y=Y\,e\gamma Y$ comes from D10 applied to $\gamma Y$, which is orthogonal to $X$ by D13.
   - The condition $sY=0$ follows from $PY=0$.
7. Let $\delta'=\delta+X\,(c\,N\gamma Y\,e)$. Then $\chi_{\delta'}=\chi_\delta$ by D1 with $A=X$, the original $r$, and $s=c(N\gamma Y)e$.
   - $\delta X=Xr$ holds because $PX=0$ and $\gamma X=Xr$.
   - $sX=0$ holds because D10 gives $Y(eX)=X$, and then $N\gamma X=0$.
8. The matrix identity $\delta'=\nu\gamma$ holds, as follows.
   - $N\gamma P$ is orthogonal to $X$, so $Y(eN\gamma P)=N\gamma P$ by D10.
   - $X(cN\gamma Y)=N\gamma Y$ by D11, since $N\gamma Y$ is orthogonal to $Y$ by step 4.
   - Then $\delta'=\gamma+N\gamma P+N\gamma Ye=\gamma+N\gamma(1-Ye)+N\gamma Ye=\gamma+N\gamma=\nu\gamma$.
   - The last step is noncommutative ring algebra.
9. Combine: $\chi_{\nu\gamma}=\chi_{\delta'}=\chi_\delta=\chi_\gamma$.
