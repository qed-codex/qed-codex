---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/JointDModelAppliesUnitLattice.lean"
declarations: ["Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_one", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_trace", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_gram_eq_smul", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.hilbert_schmidt_transfer_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_frame_operator_to_lin", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.quadratic_transfer_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.hs_sq_reindex", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.matrix_trace_reindex", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.kernel_matrix_reindex", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_gram_sub_one_reindex", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.quadratic_matrix_fin_reindex", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.transfer_fin_index_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.input_size_transfer_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_transfer_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.first_family_transfer_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.second_family_transfer_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.transfer_conclusion_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_linear_case_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.flat_lattice_theorem_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.sharp_flat_lattice_theorem_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_condition_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.joint_a_ramified_holds", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.slope_le_max_slope", "Formalism.LFunctionChainParameters.MatrixLatticeEstimates.word_count_bound_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2c3951d502c7e3f3fbdd12e89f5a83c917dfc862c1fadb9db3b1fb57a68ee5b2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 28, "undecided": 4, "verified": 24, "wrong": 0}
---

# Setting

All declarations below live in the namespace `Formalism.LFunctionChainParameters.MatrixLatticeEstimates`. The module is a noncomputable section. It opens the namespaces `Module`, `NumberField`, `Matrix`, `Formalism.CorankShareLayerCake.FR`, and `Formalism.HN`.

The first six declarations are inside an inner section with ambient type variables `m n o : Type` (Type 0) and assumptions that each is finite and has decidable equality. In the statements below, every type explicitly written as `Type` is in Type 0; this applies in particular to the explicit type parameters of D1–D7, D9, D11–D15, D24, D25, and D27. Reference declarations cited by name have the universes and assumptions recorded in the reference material.

Notation used below includes `Aᴴ` for conjugate transpose, `𝓞 K` for the ring of integers, `InfinitePlace K` for infinite places, `⊤` for the top submodule, and `FG` for finitely generated. The symbols `hs2`, `hsSq`, `frK`, `frQ`, `Kp`, `Kd`, `Qm`, `Rs`, `F1`, `F2`, `InputS`, `Isom`, `Bram`, `KpG`, `KdG`, `QmG`, `RsG`, `InputSG`, `toFin`, `toFinV`, `BridgeHS`, `BridgeQ`, `BridgeFin`, `BridgeInputS`, `BridgeRam`, `FrameTraceRatioFinEquiv`, `FrameDeviationFinEquiv`, `BridgeConcl`, `RamLin`, `TheoremFLat`, `JointARam`, and `WordsR` are as in the reference material.

## D1. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_mul`

Let `m`, `n`, and `o` be finite types with decidable equality (all in Type 0). For `A : Matrix m n ℂ` and `B : Matrix n o ℂ`, the Euclidean linear map attached to the matrix product `A * B` is the composition of the Euclidean linear maps attached to `A` and `B`:

$$
\operatorname{toEuclideanLin}(A B)
=
\operatorname{toEuclideanLin}(A)\circ \operatorname{toEuclideanLin}(B).
$$

The proof is exactly the matrix-to-$L^2$-linear-map multiplication result `Matrix.toLpLin_mul` with all $L^p$ exponents equal to $2$.

## D2. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_one`

Under the same ambient assumptions (only the finite decidable type `n` is used), the Euclidean linear map attached to the identity matrix `1 : Matrix n n ℂ` is the identity linear map on `EuclideanSpace ℂ n`:

$$
\operatorname{toEuclideanLin}(1)
=
\operatorname{id}.
$$

The proof uses `Matrix.toLpLin_one` with exponent $2$.

## D3. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_trace`

For a finite decidable type `n` and a matrix `A : Matrix n n ℂ`, the trace of the linear map `Matrix.toEuclideanLin A` on `EuclideanSpace ℂ n` equals the matrix trace of `A`:

$$
\operatorname{trace}_{\mathbb C}(\operatorname{EuclideanSpace}\mathbb C\,n)
(\operatorname{toEuclideanLin} A)
=
\operatorname{trace}(A).
$$

The proof rewrites `toEuclideanLin` using `Matrix.toEuclideanLin_eq_toLin_orthonormal`, then applies `Matrix.trace_toLin_eq`.

## D4. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_adjoint_eq`

For `A : Matrix m n ℂ`, the adjoint of the Euclidean linear map attached to `A` is the Euclidean linear map attached to the conjugate transpose `Aᴴ`:

$$
\operatorname{adjoint}(\operatorname{toEuclideanLin} A)
=
\operatorname{toEuclideanLin}(A^\mathsf H).
$$

The proof is the reverse direction of `Matrix.toEuclideanLin_conjTranspose_eq_adjoint`.

## D5. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.hs_norm_sq_to_euclidean_lin`

For `A : Matrix m n ℂ`, the Hilbert–Schmidt square of the Euclidean linear map attached to `A` equals the Hilbert–Schmidt square of the matrix `A`:

$$
\operatorname{hs2}(\operatorname{toEuclideanLin} A)
=
\operatorname{hsSq}(A).
$$

The proof unfolds `hs2`, rewrites the adjoint using D4, rewrites the composition as the Euclidean linear map of `Aᴴ * A` using D1, rewrites the trace using D3, and finally identifies the real part of the trace of `Aᴴ * A` with `hsSq A` using `HilbertSchmidtNormSquare.hsSq_eq_re`.

## D6. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.frame_kernel_to_lin_sub_id`

For a real number `c` and a matrix `A : Matrix m n ℂ`,

$$
\operatorname{frK}(c)(\operatorname{toEuclideanLin} A)-\operatorname{id}
=
\operatorname{toEuclideanLin}\big((c:\mathbb C)\bullet (A^\mathsf H A)-1\big).
$$

Here `frK c B` is the reference operator $(c:\mathbb C)\bullet(\operatorname{adjoint} B\circ B)$, and the identity matrix on the right has size `n`. The proof unfolds `frK`, rewrites the adjoint using D4, rewrites the composition using D1, pushes subtraction and scalar multiplication through `toEuclideanLin`, and uses D2 for the identity.

## D7. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_gram_eq_smul`

Let `I` and `α` be types with `α` finite. Let `ι : I → Type`, let `B i : Matrix α (ι i) ℂ`, let `ga : I → ℝ`, let `i : I`, and assume `0 ≤ ga i`. Then

$$
\operatorname{KdG} B ga i
=
(ga i : \mathbb C)\bullet \big((B i)^\mathsf H * B i\big).
$$

The proof unfolds `KdG` and `KpG`; the scalar becomes $\sqrt{ga i \cdot ga i}$, and the assumption `0 ≤ ga i` makes this equal to `ga i` by `Real.sqrt_mul_self`.

## D8. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.hilbert_schmidt_transfer_holds`

This theorem has no explicit parameters and asserts the proposition `BridgeHS` from the reference material.

The proof introduces the data and hypotheses appearing in `BridgeHS`. For each index `i` and hypothesis `0 ≤ ga i`, it rewrites the left-hand Hilbert–Schmidt expression using D6 with `c = ga i` and `A = B i`, then uses D5 to pass to `hsSq`, and finally uses D7 to replace `KdG` by the scalar multiple of $(B i)^\mathsf H (B i)$.

## D9. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_frame_operator_to_lin`

Let `I` and `α` be finite types, with `α` also decidable. Let `ι : I → Type` with each `ι i` finite and decidable. Let `B i : Matrix α (ι i) ℂ` and `ga : I → ℝ`. Then

$$
\operatorname{frQ}(ga)\big(i \mapsto \operatorname{toEuclideanLin}(B i)\big)
=
\operatorname{toEuclideanLin}(\operatorname{QmG} B ga).
$$

The proof unfolds `frQ` and `QmG`, pushes the sum through `toEuclideanLin`, applies a sum congruence, and for each summand uses scalar linearity, D1, and D4.

## D10. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.quadratic_transfer_holds`

This theorem has no explicit parameters and asserts the proposition `BridgeQ` from the reference material.

The proof introduces the data of `BridgeQ`. It rewrites both occurrences of the frame operator using D9, rewrites products of Euclidean linear maps using D1 in the reverse direction, and rewrites the traces using D3 twice. The two required trace equalities then become reflexivity.

## D11. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.hs_sq_reindex`

Let `m`, `n`, `m'`, and `n'` be finite types. Let `e : m ≃ m'`, `f : n ≃ n'`, and `M : Matrix m n ℂ`. Then

$$
\operatorname{hsSq}(\operatorname{reindex}_{e,f} M)
=
\operatorname{hsSq}(M).
$$

The proof unfolds `hsSq` as a double sum and reindexes the sums using `e.symm.sum_comp` and `f.symm.sum_comp`.

## D12. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.matrix_trace_reindex`

Let `m` and `m'` be finite types, let `e : m ≃ m'`, and let `M : Matrix m m ℂ`. Then

$$
\operatorname{trace}(\operatorname{reindex}_{e,e} M)
=
\operatorname{trace}(M).
$$

The proof unfolds the matrix trace and reindexes the sum using `e.symm.sum_comp`.

## D13. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.kernel_matrix_reindex`

Let `I` and `α` be types with `α` finite. Let `ι : I → Type` with each `ι i` finite. Let `B i : Matrix α (ι i) ℂ`, `ga : I → ℝ`, and `i j : I`. Then

$$
\operatorname{Kp}(\operatorname{toFin} B, ga, i, j)
=
\operatorname{reindex}_{\operatorname{equivFin}(\iota i),\operatorname{equivFin}(\iota j)}
\big(\operatorname{KpG} B ga i j\big).
$$

The proof unfolds `Kp`, `KpG`, and `toFin`, then simplifies the reindexed conjugate transpose, submatrix multiplication, and scalar action.

## D14. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_gram_sub_one_reindex`

Let `I` and `α` be types with `α` finite. Let `ι : I → Type` with each `ι i` finite and decidable. Let `B i : Matrix α (ι i) ℂ`, `ga : I → ℝ`, and `i : I`. Then

$$
\operatorname{Kd}(\operatorname{toFin} B, ga, i)-1
=
\operatorname{reindex}_{\operatorname{equivFin}(\iota i),\operatorname{equivFin}(\iota i)}
\big(\operatorname{KdG} B ga i-1\big).
$$

The proof unfolds `Kd` and `KdG`, applies D13, and simplifies reindexing of subtraction and of the identity matrix.

## D15. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.quadratic_matrix_fin_reindex`

Let `I` and `α` be finite types. Let `ι : I → Type` with each `ι i` finite. Let `B i : Matrix α (ι i) ℂ` and `ga : I → ℝ`. Then

$$
\operatorname{Qm}(\operatorname{toFin} B, ga)
=
\operatorname{reindex}_{\operatorname{equivFin}\alpha,\operatorname{equivFin}\alpha}
\big(\operatorname{QmG} B ga\big).
$$

The proof unfolds `Qm`, `QmG`, and `toFin`, rewrites using the reindex linear equivalence, pushes the sum through it, applies a sum congruence, and simplifies reindexed conjugate transpose, multiplication, and scalar action.

## D16. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.transfer_fin_index_holds`

This theorem has no explicit parameters and asserts the proposition `BridgeFin` from the reference material.

The proof introduces the data of `BridgeFin`. It proves the five conjuncts as follows: the first `Kp` Hilbert–Schmidt equality uses D13 and D11; the second `Kd` Hilbert–Schmidt equality uses D14 and D11; the first trace equality uses D15 and D12; the second trace equality uses D15, reindexing of matrix multiplication, and D12; the final equality for `Rs` is reflexivity.

## D17. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.input_size_transfer_holds`

This theorem has no explicit parameters and asserts the proposition `BridgeInputS` from the reference material.

The proof introduces the data of `BridgeInputS`. It extracts the first two components of D16, unfolds `InputS` and `InputSG`, and rewrites using those two equalities. The remaining size condition is identical because `toFin` uses `Fin (Fintype.card α)` in place of the abstract dimension.

## D18. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_transfer_holds`

This theorem has no explicit parameters and asserts the proposition `BridgeRam` from the reference material.

The proof introduces the data of `BridgeRam`. For the first required equality, it applies function extensionality, unfolds `toFin`, `Bram`, and `toFinV`, and simplifies reindexing and submatrix multiplication. For the second required equivalence, it unfolds `Isom` and `toFinV`, uses `forall_congr'`, and for each index uses reindexed conjugate transpose and multiplication; the forward direction applies the corresponding submatrix equivalence, and the reverse direction rewrites by the given equality and uses `Matrix.submatrix_one_equiv`.

## D19. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.first_family_transfer_holds`

This theorem has no explicit parameters and asserts the proposition `FrameTraceRatioFinEquiv` from the reference material.

The proof introduces the data of `FrameTraceRatioFinEquiv`. It obtains the trace equalities from D16 and the trace equalities for `frQ` and its square from D10, unfolds `F1` and `FrameTraceRatioLinear`, and rewrites using those equalities.

## D20. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.second_family_transfer_holds`

This theorem has no explicit parameters and asserts the proposition `FrameDeviationFinEquiv` from the reference material.

The proof introduces the data of `FrameDeviationFinEquiv`, including the nonnegativity assumption on `ga`. It extracts the relevant `Kd` Hilbert–Schmidt equality and `Rs` equality from D16, uses D8 pointwise under `0 ≤ ga i`, unfolds `F2` and `FrameDeviationLinear`, rewrites with those results, and closes by reflexivity.

## D21. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.transfer_conclusion_holds`

This theorem has no explicit parameters and asserts the proposition `BridgeConcl` from the reference material.

The proof introduces the real variables `s`, `mu`, `logI`, `δ`, `u`, `HH`, `η`, and `e`. It unfolds `ConclF`, `ErrF`, and `phi`, and rewrites the associativity of multiplication for the factor `4 * u`.

## D22. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_linear_case_holds`

This theorem has no explicit parameters and asserts the proposition `RamLin` from the reference material.

The proof introduces all data and hypotheses of `RamLin`. First, it applies the reverse direction of D17 to the given `InputSG` hypothesis, obtaining the corresponding `InputS` statement for `toFin Bf`. It then applies D18 to obtain the reindexing equality for `Bram` and the equivalence for `Isom`; using the hypothesis that each `(Vr i)ᴴ * Vr i = 1`, it obtains `Isom (toFinV Vr)`.

Next it applies the reference results `HilbertSchmidtNormSquare.compressTraceSquareBound` and `HilbertSchmidtNormSquare.compressDiagDefectBound` to the reindexed matrices. This gives the required `F1` and `F2` statements for `Bram (toFin Bf) (toFinV Vr)`, together with the rank-defect inequality. The equality from D18 is then used to rewrite `Bram` as `toFin (fun i => Bf i * Vr i)`. The `F1` statement is converted to `FrameTraceRatioLinear` using D19, and the `F2` statement is converted to `FrameDeviationLinear` using D20. Finally, the bound `2 * e0 ≤ 1/4` is proved by squaring the square-root hypothesis, and the positivity of the total cardinality sum is proved by deriving `RsG ιf > 0` from the assumptions and then using the rank-defect inequality.

## D23. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.flat_lattice_theorem_holds`

This theorem has no explicit parameters and asserts the proposition `TheoremFLat` from the reference material.

The proof introduces all data and hypotheses of `TheoremFLat`. It destructs the hypothesis `LatGeom` into its fifteen components and the hypothesis `LatNum` into its five components, then applies the reference theorem `theoremF` with those components and the remaining hypotheses `∀ i, 0 < γ i`, `FrameDeviationLinear Ball γ e`, `0 ≤ e`, `e ≤ 1/4`, `FrameTraceRatioLinear Ball γ η`, and `0 ≤ η`.

## D24. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.sharp_flat_lattice_theorem_holds`

The theorem states the following. Let `K`, `W`, `κ`, `κ₁`, and `I` be types in Type 0, with assumptions

$$
[\text{Field }K],\ [\text{NumberField }K],\ [\text{StarRing }K],\ [\text{IsTotallyComplex }K],
$$

$$
[\text{AddCommGroup }W],\ [\text{Module }K\,W],\ [\text{Module }(\mathcal O_K)\,W],\
[\text{IsScalarTower }(\mathcal O_K)\,K\,W],
$$

$$
[\text{Fintype }\kappa],\ [\text{DecidableEq }\kappa],\
[\text{Fintype }\kappa_1],\ [\text{DecidableEq }\kappa_1],\
[\text{Fintype }I],\ [\text{Nonempty }I].
$$

Let `V` and `ι` be functions `I → Type`, with assumptions

$$
[\forall i,\ \text{AddCommGroup }(V i)],\ [\forall i,\ \text{Module }K\,(V i)],\
[\forall i,\ \text{Module }(\mathcal O_K)\,(V i)],
$$

$$
[\forall i,\ \text{IsScalarTower }(\mathcal O_K)\,K\,(V i)],\
[\forall i,\ \text{Fintype }(\iota i)],\
[\forall i,\ \text{DecidableEq }(\iota i)].
$$

Let

$$
b' : \text{Basis }\kappa\,K\,W,\quad
X' : \text{InfinitePlace }K \to \text{Matrix }\kappa\,\kappa\,\mathbb C,\quad
cc : \text{Submodule }(\mathcal O_K)\,W,
$$

$$
b : \forall i,\ \text{Basis }(\iota i)\,K\,(V i),\quad
X : \forall i,\ \text{InfinitePlace }K \to \text{Matrix }(\iota i)\,(\iota i)\,\mathbb C,
$$

$$
N : \forall i,\ \text{Submodule }(\mathcal O_K)\,(V i),\quad
B : \forall i,\ V i \to_{\ell[K]} W,\quad
h : I \to \mathbb R,
$$

$$
v : \text{InfinitePlace }K,\quad
Y : \forall i,\ \text{Matrix }(\iota i)\,(\iota i)\,\mathbb C,\quad
Y' : \text{Matrix }\kappa\,\kappa\,\mathbb C,
$$

$$
Ball : \forall i,\ \text{Matrix }(\kappa\oplus\kappa_1)\,(\iota i)\,\mathbb C,\quad
\gamma : I \to \mathbb R,\quad
s,u,HH,e,\eta,\delta : \mathbb R.
$$

Assume

$$
\operatorname{LatGeom} b' X' cc b X N B h v Y Y' Ball \delta,
$$

$$
\operatorname{LatNum} b' X' cc b X N h s u HH,
$$

$$
(\forall i,\ 0 < \gamma i),\quad
\operatorname{FrameDeviationLinear} Ball \gamma e,\quad
0 \le e,\quad e \le 1/4,
$$

$$
\operatorname{FrameTraceRatioLinear} Ball \gamma \eta,\quad
0 \le \eta.
$$

Then

$$
s-(1-\delta)^{-1}
\left(
4u\log\left(1+\frac{HH}{u}\right)
+
(\eta+4\sqrt e)\,HH
\right)
\le
\operatorname{muDef} b' X' cc.
$$

The proof introduces all variables, destructs the `LatGeom` and `LatNum` hypotheses, and applies the reference theorem `theoremFSharp`.

## D25. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_condition_holds`

The theorem states the following. Let `K`, `W`, `κ`, `κ₁`, and `I` be types in Type 0, with the same assumptions as in D24:

$$
[\text{Field }K],\ [\text{NumberField }K],\ [\text{StarRing }K],\ [\text{IsTotallyComplex }K],
$$

$$
[\text{AddCommGroup }W],\ [\text{Module }K\,W],\ [\text{Module }(\mathcal O_K)\,W],\
[\text{IsScalarTower }(\mathcal O_K)\,K\,W],
$$

$$
[\text{Fintype }\kappa],\ [\text{DecidableEq }\kappa],\
[\text{Fintype }\kappa_1],\ [\text{DecidableEq }\kappa_1],\
[\text{Fintype }I],\ [\text{Nonempty }I].
$$

Let `V` and `ι` be functions `I → Type` with the same assumptions as in D24. Let

$$
b' : \text{Basis }\kappa\,K\,W,\quad
X' : \text{InfinitePlace }K \to \text{Matrix }\kappa\,\kappa\,\mathbb C,\quad
cc : \text{Submodule }(\mathcal O_K)\,W,
$$

$$
b : \forall i,\ \text{Basis }(\iota i)\,K\,(V i),\quad
X : \forall i,\ \text{InfinitePlace }K \to \text{Matrix }(\iota i)\,(\iota i)\,\mathbb C,
$$

$$
N : \forall i,\ \text{Submodule }(\mathcal O_K)\,(V i),\quad
B : \forall i,\ V i \to_{\ell[K]} W,\quad
h : I \to \mathbb R,
$$

$$
v : \text{InfinitePlace }K,\quad
Y : \forall i,\ \text{Matrix }(\iota i)\,(\iota i)\,\mathbb C,\quad
Y' : \text{Matrix }\kappa\,\kappa\,\mathbb C,
$$

$$
Ball : \forall i,\ \text{Matrix }(\kappa\oplus\kappa_1)\,(\iota i)\,\mathbb C,\quad
\gamma : I \to \mathbb R,
$$

$$
\iota_f : I \to \text{Type},\quad
[\forall i,\ \text{Fintype }(\iota_f i)],\quad
[\forall i,\ \text{DecidableEq }(\iota_f i)],
$$

$$
Bf : \forall i,\ \text{Matrix }(\kappa\oplus\kappa_1)\,(\iota_f i)\,\mathbb C,\quad
Vr : \forall i,\ \text{Matrix }(\iota_f i)\,(\iota i)\,\mathbb C,
$$

$$
s,u,HH,\delta,Dstar,sg,\eta_0,\eta_1,e_0,de : \mathbb R.
$$

Assume

$$
\operatorname{LatGeom} b' X' cc b X N B h v Y Y' Ball \delta,
$$

$$
\operatorname{LatNum} b' X' cc b X N h s u HH,
$$

$$
(\forall i,\ 0 < \gamma i),\quad
(\forall i,\ Ball i = Bf i * Vr i),\quad
(\forall i,\ (Vr i)^\mathsf H * Vr i = 1),
$$

$$
0 < Dstar,\quad 0 < sg,\quad sg \le 1/20,\quad Dstar/sg \le \operatorname{RsG} \iota_f,
$$

$$
-1 \le \eta_0,\quad \eta_0 \le sg/2,\quad \eta_1 \le sg/2,\quad
0 \le e_0,\quad \sqrt{e_0} \le sg/2,
$$

$$
0 \le de,\quad de \le 1/4,\quad
\sum_i \big((\operatorname{card}(\iota_f i):\mathbb R)-(\operatorname{card}(\iota i):\mathbb R)\big)
\le de \cdot \operatorname{RsG} \iota_f,
$$

$$
\operatorname{InputSG} Bf \gamma Dstar \eta_0 \eta_1 e_0.
$$

Then the following conjunction holds:

$$
\begin{aligned}
& s-\log(\operatorname{card} I)
-\left(1-\delta\right)^{-1}
\Big(
4u\log\left(1+\frac{HH}{u}\right)
+
\big((5sg+3\sqrt{de})+4\sqrt{2e_0}\big)HH
\Big)
\le
\operatorname{muDef} b' X' cc \\
&\quad\wedge\quad
s-(1-\delta)^{-1}
\Big(
4u\log\left(1+\frac{HH}{u}\right)
+
\big((5sg+3\sqrt{de})+4\sqrt{2e_0}\big)HH
\Big)
\le
\operatorname{muDef} b' X' cc.
\end{aligned}
$$

The proof introduces all variables and hypotheses. It applies D22 with the index type `κ ⊕ κ₁` and the matrices `Bf` and `Vr`, obtaining the trace-ratio and deviation bounds, the bound `2 e_0 ≤ 1/4`, and positivity of the total cardinality sum. It rewrites `Ball` using the equality `Ball = fun i => Bf i * Vr i`. Then it applies D23 with `e = 2 e_0` and `η = 5 sg + 3 √de` to obtain the first conjunct, and D24 with the same parameters to obtain the second conjunct.

## D26. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.joint_a_ramified_holds`

This theorem has no explicit parameters and asserts the proposition `JointARam` from the reference material.

The proof introduces all data and hypotheses of `JointARam`, applies D25 to those arguments, and takes the first component of the resulting conjunction.

## D27. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.slope_le_max_slope`

Let `K`, `V`, and `ι` be types in Type 0, with assumptions

$$
[\text{Field }K],\ [\text{NumberField }K],\ [\text{StarRing }K],
$$

$$
[\text{AddCommGroup }V],\ [\text{Module }K\,V],\ [\text{Module }(\mathcal O_K)\,V],\
[\text{IsScalarTower }(\mathcal O_K)\,K\,V],
$$

$$
[\text{Fintype }\iota],\ [\text{DecidableEq }\iota].
$$

Let

$$
b : \text{Basis }\iota\,K\,V,\quad
X : \text{InfinitePlace }K \to \text{Matrix }\iota\,\iota\,\mathbb C,
$$

$$
hX : \forall w,\ \operatorname{IsUnit}(X w).\det,\quad
N : \text{Submodule }(\mathcal O_K)\,V,\quad
hFG : N.FG,
$$

$$
hsp : \operatorname{span}_K(N) = \top,\quad
hc : 0 < \operatorname{card}\iota.
$$

Then

$$
\operatorname{muDef} b X N \le \operatorname{muMaxDef} b X N.
$$

The proof first shows `N ≠ ⊥`. If `N = ⊥`, then the spanning hypothesis gives `⊥ = ⊤` as `K`-submodules, hence `V` is a subsingleton, so its `K`-finrank is zero; but the basis `b` gives finrank equal to `card ι`, contradicting `hc`. Then the reference theorem `plLat` gives that `N` is a lattice for the realization of `b, X`. Applying the reference theorem `muChar` to this lattice and `N ≠ ⊥` yields in particular the inequality `slope ≤ muMax`. Finally, unfolding `muDef` and `muMaxDef` turns this into `muDef b X N ≤ muMaxDef b X N` by linear arithmetic.

## D28. `Formalism.LFunctionChainParameters.MatrixLatticeEstimates.word_count_bound_holds`

This theorem has no explicit parameters and asserts the proposition `WordsR` from the reference material.

The proof introduces the data and hypotheses appearing in `WordsR`: a finite type `I`, a family `ιf : I → Type` with each `ιf i` finite, real numbers `Dstar`, `sg`, `C0`, `Gam`, and the hypotheses

$$
0 < Dstar,\quad 0 < sg,\quad 0 < C0,\quad 0 < Gam,
$$

$$
C0 \cdot Gam^2 / sg \le \operatorname{card} I,
$$

$$
\forall i,\quad Dstar \cdot (Gam^2)^{-1} / C0 \le \operatorname{card}(\iota_f i).
$$

It proves

$$
(\operatorname{card} I : \mathbb R) \cdot (Dstar \cdot (Gam^2)^{-1} / C0)
\le
\operatorname{RsG} \iota_f
$$

by expanding `RsG` as a sum and applying the pointwise hypothesis. It also proves the nonnegativity of the constant `Dstar * (Gam^2)^{-1} / C0`. Then it uses the algebraic identity

$$
\frac{C0 \cdot Gam^2}{sg}\cdot
\frac{Dstar \cdot (Gam^2)^{-1}}{C0}
=
\frac{Dstar}{sg}.
$$

Combining these with the hypothesis `C0 * Gam^2 / sg ≤ card I` yields

$$
\frac{Dstar}{sg}
\le
\operatorname{RsG} \iota_f,
$$

which is the conclusion of `WordsR`.
