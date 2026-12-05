---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/FractionFieldToGenericStalkAlgebraMapEq.lean"
declarations: ["Formalism.MainNotions.S.Loc.LocE", "Formalism.MainNotions.S.Loc.SplitG", "Formalism.MainNotions.S.Loc.Model", "Formalism.MainNotions.S.Loc.Model.R", "Formalism.MainNotions.S.Loc.Model.trR", "Formalism.MainNotions.S.Loc.Model.psiR", "Formalism.MainNotions.S.Loc.Model.HaarOK", "Formalism.MainNotions.S.Loc.Model.OK", "Formalism.MainNotions.S.Loc.Model.Rsub", "Formalism.MainNotions.S.Loc.Model.modK", "Formalism.MainNotions.S.Loc.Model.Mat", "Formalism.MainNotions.S.Loc.Model.Cok", "Formalism.MainNotions.S.Loc.Model.eCls", "Formalism.MainNotions.S.Loc.Model.lamRaw", "Formalism.MainNotions.S.Loc.Model.lamRaw_range", "Formalism.MainNotions.S.Loc.Model.lam", "Formalism.MainNotions.S.Loc.Model.Iso", "Formalism.MainNotions.S.Loc.Model.nIso", "Formalism.MainNotions.S.Loc.Model.isoSetoid", "Formalism.MainNotions.S.Loc.Model.Cls", "Formalism.MainNotions.S.Loc.Model.nAut", "Formalism.MainNotions.S.Loc.ptEntryL", "Formalism.MainNotions.S.Loc.sameBlock", "Formalism.MainNotions.S.Loc.Pt", "Formalism.MainNotions.S.Loc.Pt.mat", "Formalism.MainNotions.S.Loc.Pt.snoc", "Formalism.MainNotions.S.Loc.IL", "Formalism.MainNotions.S.Loc.IN", "Formalism.MainNotions.S.Loc.uLow", "Formalism.MainNotions.S.Loc.uUp", "Formalism.MainNotions.S.Loc.simpleLow", "Formalism.MainNotions.S.Loc.simpleUp", "Formalism.MainNotions.S.Loc.Model.bbIntegrand", "Formalism.MainNotions.S.Loc.Model.BB", "Formalism.MainNotions.S.Loc.Model.Kk", "Formalism.MainNotions.S.Loc.Model.N0", "Formalism.MainNotions.S.Loc.Model.Ns", "Formalism.MainNotions.S.Loc.Model.detMod", "Formalism.MainNotions.S.Loc.Model.InGLR", "Formalism.MainNotions.S.Loc.Model.CuspSpanExtension", "Formalism.MainNotions.S.Loc.Model.Kk_succ", "Formalism.MainNotions.S.Loc.Pt.cast", "Formalism.MainNotions.S.Loc.Pt.cast_blocks", "Formalism.MainNotions.S.Loc.add_natPred_succ", "Formalism.MainNotions.S.Loc.ofPoint"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "796a267bca921d58c0448786162925136e89d7e8db084b3838bca566ad635a69", "reformalizer": "gpt-6.2-sol", "total": 45, "undecided": 0, "verified": 45, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file starts a `noncomputable section`. It opens `ValuativeRel`, `MeasureTheory` and `ComplexConjugate`, and works in the namespace `Formalism.MainNotions.S.Loc`.

For a field $F$ with a valuative relation, `𝒪[F]` denotes its ring of integers, a subring of $F$ given by the `ValuativeRel` notation. Elements of `𝒪[F]` are coerced to $F$ when needed.

Context (namespace `Formalism.MainNotions.S`, other file) supplies:
* `Point K i`, the subtype of lists of pairs (value, block size) with nonzero values, sizes at least $1$, and sizes summing to $i$;
* `ptEntry`, the entry function of the associated anti-diagonal block matrix;
* `ptMat`.

Section variables. After the structure `LocE`, the file declares:
* implicit `F : Type`, with instance variables `Field`, `ValuativeRel` and `TopologicalSpace` on $F$ (in that order);
* implicit `E : Type`, with `CommRing E`, then `Algebra F E`, then `TopologicalSpace E`, as instance variables.

Inside each `namespace Model` block it adds `variable [MeasurableSpace E]`. The file has three parts:
1. Up to `end Model` (D1–D21).
2. The declarations after that (D22–D32) in the outer namespace, including `namespace Pt`, then a second `namespace Model` block (D33–D39) with its own `[MeasurableSpace E]` variable, then the end of the namespace and of the section.
3. A second part (D40–D45), which starts a new `noncomputable section` and opens only `ComplexConjugate`. It re-enters `Formalism.MainNotions.S.Loc` and declares the variables again. This time `[MeasurableSpace E]` is on the same `variable` line as $E$, after `[TopologicalSpace E]`. It then has `namespace Model` and `namespace Pt` blocks.

Lean 4 inclusion rules apply:
* a theorem takes the section variables mentioned in its statement, plus each instance variable whose variables are all taken;
* a definition or structure takes only the variables actually used in its elaborated header and body.

Taken variables come first, in `variable` order. For every `Model` declaration below that has an argument `M : Model F E`, the type of `M` already needs every one of these instances. So such a declaration takes, in order, all of the following before its own arguments:
* `{F : Type}`, `[Field F]`, `[ValuativeRel F]`, `[TopologicalSpace F]`;
* `{E : Type}`, `[CommRing E]`, `[Algebra F E]`, `[TopologicalSpace E]`;
* `[MeasurableSpace E]`.

Mathematically: $F$ is a non-archimedean local field, $E$ a quadratic étale $F$-algebra (a field or $F\times F$) with conjugation, and `Model` packages an order $R$ of $E$, a character and a Haar measure.

## D1. `Formalism.MainNotions.S.Loc.LocE`

A structure (declared before the `variable` lines, so it uses no section variables). Its explicit parameters, in order:
* `(F : Type)` with `[Field F]`, `[ValuativeRel F]`, `[TopologicalSpace F]`;
* `(E : Type)` with `[CommRing E]`, `[Algebra F E]`, `[TopologicalSpace E]`.

Fields, in order:
1. `cj`, an $F$-algebra automorphism of $E$ (`E ≃ₐ[F] E`).
2. `cj_cj`: for all $x$, applying `cj` twice gives $x$.
3. `cj_fix`: for all $x$, `cj x = x` iff there is `a : F` with `algebraMap F E a = x`.
4. `free : Module.Free F E`.
5. `rank`: `Module.finrank F E = 2`.
6. `reduced : IsReduced E`.
7. `top : IsModuleTopology F E`.
8. `O : Subring E`.
9. `O_def`: for every `x : E`, $x \in O$ iff `IsIntegral` over `𝒪[F]` holds for $x$.
10. `unram`: for every `ϖ : 𝒪[F]` with `Irreducible ϖ` and every $x\in O$, the following holds. Let $J$ be the `Submodule.span` over the subring $O$ of the singleton containing the image of $\varpi$ under `algebraMap F E` (with $\varpi$ coerced to $F$). If $x \cdot x \in J$, then $x \in J$.
11. `psi0 : AddChar E ℂ`.
12. `local_additive_char_continuous : Continuous psi0`.
13. `local_additive_char_conj`: for all $y$, `psi0 (cj y) = psi0 y`.
14. `additive_character_dual_ring`: for every `x : E`, $x\in O$ iff for every $y \in O$, `psi0 (x * y) = 1`. In Lean the `∀` side is written first: "(∀ y ∈ O, …) ↔ x ∈ O".

## D2. `Formalism.MainNotions.S.Loc.SplitG`

A structure. It takes the section variables `{F}`, `[Field F]`, `[ValuativeRel F]`, `[TopologicalSpace F]`, `{E}`, `[CommRing E]`, `[Algebra F E]` and `[TopologicalSpace E]`, then the explicit parameter `(L : LocE F E)`. It records a splitting $E\cong F\times F$. Fields, in order:
1. `e`, an $F$-algebra isomorphism `E ≃ₐ[F] F × F`.
2. `e_cj`: for all $x$, `e (L.cj x)` equals `(e x).swap`.
3. `q : 𝒪[F]`.
4. `q_irr : Irreducible q`.
5. `psiF : AddChar F ℂ`.
6. `psiF_cont : Continuous psiF`.
7. `psiF_o`: for every $y\in$ `𝒪[F]` (as a subset of $F$), `psiF y = 1`.
8. `psiF_cond`: there is `y : 𝒪[F]` such that `psiF` of $y/q$ is not $1$, where $y$ and $q$ are coerced to $F$ before dividing.
9. `fractionFieldToGenericStalk_algebraMap_eq`: for every $x$, `L.psi0 x` equals `psiF` of the sum of the two coordinates of `e x` (first `.1`, plus second `.2`).

## D3. `Formalism.MainNotions.S.Loc.Model`

A structure with its own explicit parameters. These shadow the section variables, so it uses none of them. Parameters, in order:
* `(F : Type)` with `[Field F]`, `[ValuativeRel F]`, `[TopologicalSpace F]`;
* `(E : Type)` with `[CommRing E]`, `[Algebra F E]`, `[TopologicalSpace E]` and `[MeasurableSpace E]`.

Fields:
1. `L : LocE F E`.
2. `split`, an `Option` of `SplitG L`.
3. `mu`, a `Measure E`.

## D4. `Formalism.MainNotions.S.Loc.Model.R`

A def in `namespace Model`. It takes the full prefix described in the Setting, then explicit `M : Model F E`, and returns a `Subring E`. Value: by `match` on `M.split`.
* `none`: the subring `M.L.O`.
* `some g`: first define the subring `S` of `𝒪[F] × 𝒪[F]` by a `let`. It is the equalizer `RingHom.eqLocus` of two ring maps $(\mathcal O\times\mathcal O)\to\mathcal O/(q)$:
    * the first projection `RingHom.fst _ _` followed by `Ideal.Quotient.mk` of `Ideal.span {g.q}`;
    * the second projection `RingHom.snd _ _` followed by the same quotient map.

  So $S$ is the set of pairs congruent modulo $q$. The result is $S$ mapped (`Subring.map`) into $F\times F$ along `prodMap` of the two inclusions `(𝒪[F]).subtype`, then pulled back (`Subring.comap`) along the ring hom underlying `g.e` (namely `g.e.toRingEquiv.toRingHom`).

## D5. `Formalism.MainNotions.S.Loc.Model.trR`

A def. It takes the full prefix, then explicit `M : Model F E` and explicit `g : SplitG M.L`. Its type is the additive monoid homs from $E$ to $F$ (`E →+ F`), built with fields:
* `toFun`: $x$ goes to the first coordinate of `g.e x` minus its second coordinate, divided by $q$ coerced to $F$;
* `map_zero'`, proved `by simp`;
* `map_add'`, proved by `simp only` with the lemmas `map_add`, then `Prod.fst_add`, then `Prod.snd_add`, followed by `ring`.

## D6. `Formalism.MainNotions.S.Loc.Model.psiR`

A def. It takes the full prefix, then explicit `M`, and returns `AddChar E ℂ`. Value, by `match` on `M.split`:
* `none` gives `M.L.psi0`;
* `some g` gives `g.psiF` composed with `M.trR g`, via `AddChar.compAddMonoidHom`. That is, $x\mapsto \psi_F\bigl((e_1(x)-e_2(x))/q\bigr)$.

## D7. `Formalism.MainNotions.S.Loc.Model.HaarOK`

A structure in `Prop`. It takes the full prefix, then explicit `M`. Fields:
1. `haar : M.mu.IsAddHaarMeasure`.
2. `sf : SigmaFinite M.mu`.
3. `volR`: `M.mu` of the subring `M.R`, coerced to a set of $E$, equals $1$.

## D8. `Formalism.MainNotions.S.Loc.Model.OK`

A structure in `Prop`. It takes the full prefix, then explicit `M`. Fields:
1. `loc : IsNonarchimedeanLocalField F`.
2. `char0 : CharZero F`.
3. `borel : BorelSpace E`.
4. `haar : M.HaarOK`.

## D9. `Formalism.MainNotions.S.Loc.Model.Rsub`

A def. It takes the full prefix, then explicit `M`, and returns a `Submodule M.R E` (with $E$ a module over the subring). Value: `LinearMap.range` of `Algebra.linearMap M.R E`, i.e. $R$ viewed as an $R$-submodule of $E$.

## D10. `Formalism.MainNotions.S.Loc.Model.modK`

A def. It takes the full prefix, then explicit `M` and explicit `x : E`, and returns a real number. Value: `ENNReal.toReal` of the `M.mu`-measure of the image of the set `M.R` (coerced to a set) under $y\mapsto x\cdot y$. The image is `Set.image`, written with `''`, of the lambda multiplying by $x$ on the left.

## D11. `Formalism.MainNotions.S.Loc.Model.Mat`

A structure. It takes the full prefix, then explicit `M` and explicit natural `m`. Fields:
1. `Z`, an $m\times m$ matrix (`Matrix (Fin m) (Fin m)`) with entries in the subring `M.R`.
2. `unit`: the determinant of `Z.map M.R.subtype` (the same matrix with entries in $E$) is a unit (`IsUnit`).

## D12. `Formalism.MainNotions.S.Loc.Model.Cok`

An abbrev of type `Type`. It takes the full prefix, then explicit `M`, implicit `m : ℕ` and explicit `ZZ : M.Mat m`. Value: the quotient (`⧸`) of the free module `Fin m → M.R` by `LinearMap.range` of the linear map `ZZ.Z.mulVecLin`. This is the cokernel of $Z$.

## D13. `Formalism.MainNotions.S.Loc.Model.eCls`

A def. It takes the full prefix, then explicit `M`, implicit `m`, and explicit `ZZ : M.Mat (m + 1)`. It returns an element of `M.Cok ZZ`: the class (`Submodule.Quotient.mk`) of the basis vector `Pi.single (Fin.last m) 1` at the last coordinate.

## D14. `Formalism.MainNotions.S.Loc.Model.lamRaw`

A def. It takes the full prefix, then explicit `M`, implicit `m`, and explicit `ZZ : M.Mat (m + 1)`. Its type is the `M.R`-linear maps from `Fin (m + 1) → M.R` to the quotient `E ⧸ M.Rsub`. Value: a composite of four linear maps, with `∘ₗ` written right to left:
1. `LinearMap.compLeft` applied to `Algebra.linearMap M.R E` and the index type of size $m+1$, which includes the vector into $E^{m+1}$;
2. the inverse matrix $(Z_E)^{-1}$ acting by `mulVecLin`, with scalars restricted to `M.R` (`restrictScalars M.R`), where $Z_E$ is `ZZ.Z.map M.R.subtype`;
3. the projection `LinearMap.proj (Fin.last m)` to the last coordinate;
4. the quotient map `M.Rsub.mkQ`.

So $v\mapsto$ (last coordinate of $Z^{-1}v$) mod $R$.

## D15. `Formalism.MainNotions.S.Loc.Model.lamRaw_range`

A theorem (stated with `lemma`). It takes the full prefix, then explicit `M`, implicit `m`, and explicit `ZZ : M.Mat (m + 1)`. Statement: `LinearMap.range ZZ.Z.mulVecLin` is `≤` the kernel `LinearMap.ker (M.lamRaw ZZ)`.

Proof:
1. Take an element of the range as $Zw$ (`rintro _ ⟨w, rfl⟩`) and rewrite with `LinearMap.mem_ker`.
2. Prove that including $Zw$ in $E$ gives $Z_E$ times the inclusion of $w$. This uses `funext` and unfolds `mulVecLin_apply`, `mulVec`, `dotProduct`, `map_apply` and `Algebra.linearMap_apply` with `simp only`, then `push_cast` and `rfl`.
3. Prove $Z_E^{-1}(Z_E v) = v$, by `Matrix.mulVec_mulVec`, `Matrix.nonsing_inv_mul` (using `ZZ.unit`) and `Matrix.one_mulVec`.
4. Rewrite the goal with these. Conclude with `Submodule.mkQ_apply`, `Submodule.Quotient.mk_eq_zero`, and the witness `w (Fin.last m)`, since the last coordinate of $w$ lies in $R$.

## D16. `Formalism.MainNotions.S.Loc.Model.lam`

A def. It takes the full prefix, then explicit `M`, implicit `m`, and explicit `ZZ : M.Mat (m + 1)`. Its type is the `M.R`-linear maps from `M.Cok ZZ` to `E ⧸ M.Rsub`. Value: `Submodule.liftQ` with the submodule left as `_`, the map `M.lamRaw ZZ`, and the proof given by the lemma `lamRaw_range` at `M` and `ZZ`, i.e. `lamRaw` descended to the cokernel.

## D17. `Formalism.MainNotions.S.Loc.Model.Iso`

A def of type `Type`. It takes the full prefix, then explicit `M`, implicit `m`, and two explicit matrices `ZZ` and `ZZ'` of type `M.Mat` at size $m+1$. Value: the subtype of `M.R`-linear equivalences `φ` from `M.Cok ZZ` to `M.Cok ZZ'` (`≃ₗ[M.R]`) such that both of the following hold:
* `φ` sends the class `M.eCls ZZ` to `M.eCls ZZ'`;
* for every `v`, applying `M.lam ZZ'` to the image of `v` under `φ` gives `M.lam ZZ v`.

## D18. `Formalism.MainNotions.S.Loc.Model.nIso`

A def. It takes the full prefix, then explicit `M`, implicit `m`, and explicit `ZZ ZZ'`. It returns a natural number: `Nat.card` of `M.Iso ZZ ZZ'`.

## D19. `Formalism.MainNotions.S.Loc.Model.isoSetoid`

A def. It takes the full prefix, then explicit `M` and explicit `m : ℕ`, and returns a `Setoid` on `M.Mat (m + 1)`. Its fields:
* `r ZZ ZZ'` is `Nonempty (M.Iso ZZ ZZ')`.
* `iseqv` is proved by `refine` with three parts:
    1. Reflexivity uses `LinearEquiv.refl` with two `rfl` proofs.
    2. Symmetry uses `φ.symm`. The compatibility goals are closed by rewriting backwards with the hypotheses and `simp`.
    3. Transitivity uses `φ.trans ψ`, closed by `simp` with the hypotheses.

## D20. `Formalism.MainNotions.S.Loc.Model.Cls`

A def of type `Type`. It takes the full prefix, then explicit `M` and explicit `m : ℕ`. Value: `Quotient (M.isoSetoid m)`, the isomorphism classes.

## D21. `Formalism.MainNotions.S.Loc.Model.nAut`

A def. It takes the full prefix, then explicit `M`, implicit `m`, and explicit `c : M.Cls m`. It returns a natural number: `M.nIso` applied to `Quotient.out c` twice, i.e. the number of automorphisms of a representative.

## D22. `Formalism.MainNotions.S.Loc.ptEntryL`

Kind: def (structural recursion on a list; it lives directly in namespace `Formalism.MainNotions.S.Loc`, after `end Model`, so the `[MeasurableSpace E]` variable of the first `Model` block is no longer in scope).

Section variables taken, in order: `{E : Type}` and `[CommRing E]` only. Nothing about `F` is used (the `[Algebra F E]` and `[TopologicalSpace E]` variables are not used, so they are dropped). It has no named binders of its own; its type after the section variables is the arrow type: a list of pairs (unit of `E`, positive natural), i.e. `List (Eˣ × ℕ+)`, then `ℕ`, then `ℕ`, returning `E`.

Defined by two pattern-matching equations (the two natural-number arguments are called $a$, $b$ below; in the empty case they are wildcards):

- empty list, any $a$, $b$: the value is `0`.
- list with head `(t, s)` and tail `bs`, at $a$, $b$: first test whether both $a < s$ and $b < s$ (here `s : ℕ+` is coerced to `ℕ`, the comparisons are in `ℕ`). If so, the value is: if $a + b + 1 = s$ (equality in `ℕ`, written with `(s : ℕ)` on the right) then the unit `t` coerced to `E`, i.e. `(t : E)`, else `0`. Otherwise (the first test fails), if both $s \le a$ and $s \le b$ (again with `s` cast to `ℕ`), the value is the recursive call on the tail `bs` at the shifted indices $a - s$ and $b - s$ (truncated natural subtraction); otherwise `0`.

This is the `E`-valued, unit-labelled analogue of `Formalism.MainNotions.S.ptEntry`: a block-diagonal matrix whose block for `(t, s)` is the $s\times s$ antidiagonal matrix with entries `t`.

## D23. `Formalism.MainNotions.S.Loc.sameBlock`

Kind: def (structural recursion on a list), in namespace `Formalism.MainNotions.S.Loc`.

Section variables taken: `{E : Type}`, `[CommRing E]` (needed for `Eˣ`); nothing else. Its type after them is the function type taking `List (Eˣ × ℕ+)`, then two naturals, and returning `Bool`.

Equations:

- empty list, any two naturals: `false`.
- head `(_, s)` (first component ignored), tail `bs`, indices $a$, $b$: the Boolean disjunction `||` of
  - `decide` of the proposition ($a < s$ and $b < s$), and
  - the Boolean conjunction `&&` of `decide` of ($s \le a$ and $s \le b$, with `s` cast to `ℕ` as `(s : ℕ)`) with the recursive call on `bs` at $a - s$, $b - s$.

So it returns `true` iff indices $a, b$ fall in the same diagonal block of the block structure encoded by the list.

## D24. `Formalism.MainNotions.S.Loc.Pt`

Kind: structure. It rebinds its own parameters, so it takes NO section variables: parameters are `(E : Type)` (explicit), `[CommRing E]` (instance), `(n : ℕ)` (explicit). It lives in `Type`.

Fields, in order:

1. `blocks : List (Eˣ × ℕ+)` — a list of (unit, positive size) blocks.
2. `size` — a proof that the sum of the block sizes is `n`: map `blocks` by the function sending `b` to its second component coerced to `ℕ` (`(b.2 : ℕ)`), take `List.sum`, and that equals `n`. Concretely, `List.sum` of `blocks.map` applied to the lambda sending `b` to `(b.2 : ℕ)` is equal to `n`.

## D25. `Formalism.MainNotions.S.Loc.Pt.mat`

Kind: def, in namespace `Pt`.

Arguments in order: `{E : Type}`, `[CommRing E]` (section variables; no `F`, no other instances), then `{n : ℕ}`, `(w : Pt E n)`. Result type is `Matrix (Fin n) (Fin n) E`.

Value: the function of `a b : Fin n` given by `ptEntryL w.blocks a b`, where `a` and `b` are coerced to `ℕ` (`Fin.val`) when passed to `ptEntryL`. Written as a lambda `fun a b => …`, not via `Matrix.of`.

## D26. `Formalism.MainNotions.S.Loc.Pt.snoc`

Kind: def, in namespace `Pt`, given with `where` structure-instance syntax.

Arguments in order: `{E : Type}`, `[CommRing E]` (section variables), `{n : ℕ}`, `(h : Pt E n)`, `(t : Eˣ)`, `(s : ℕ+)`. Result type: `Pt E (n + s)` where `s` is coerced to `ℕ`, i.e. `Pt E (n + (s : ℕ))`.

Fields: `blocks` is `h.blocks` appended (`++`) with the singleton list `[(t, s)]`; `size` is proved by `simp` using `h.size`.

## D27. `Formalism.MainNotions.S.Loc.IL`

Kind: abbrev. Takes no section variables.

Argument: `(n : ℕ)` (explicit). Type: `Type`.

Value: the subtype of pairs `p : Fin n × Fin n` with `p.2 < p.1` (strictly lower-triangular index pairs: second coordinate less than first).

## D28. `Formalism.MainNotions.S.Loc.IN`

Kind: abbrev.

Arguments in order: `{E : Type}`, `[CommRing E]` (section variables), `{n : ℕ}`, `(w : Pt E n)`. Type: `Type`.

Value: the subtype of `p : Fin n × Fin n` such that `p.1 < p.2` AND `sameBlock` applied to `w.blocks`, `p.1`, `p.2` is `false` (with `p.1`, `p.2` coerced to `ℕ`). I.e. strictly upper-triangular positions not lying in a common diagonal block of `w`.

## D29. `Formalism.MainNotions.S.Loc.uLow`

Kind: def.

Arguments in order: `{E : Type}`, `[CommRing E]` (section variables), `{n : ℕ}`, `(x : IL n → E)`. Result type is `Matrix (Fin n) (Fin n) E`.

Value: lambda `fun a b => …`: if `a = b` then `1`; else, using a dependent if `if h : b < a`, the value `x ⟨(a, b), h⟩` (the subtype element of `IL n` built from the pair `(a, b)` and proof `h`); else `0`. So a unipotent lower-triangular matrix with below-diagonal entries given by `x`.

## D30. `Formalism.MainNotions.S.Loc.uUp`

Kind: def.

Arguments in order: `{E : Type}`, `[CommRing E]` (section variables), `{n : ℕ}`, `(w : Pt E n)`, `(y : IN w → E)`. Result type is `Matrix (Fin n) (Fin n) E`.

Value: a lambda in row `a` and column `b`: the entry is `1` when `a = b`; otherwise, with a dependent if on `h` the conjunction ($a < b$ and `sameBlock w.blocks a b = false`, with `a`, `b` cast to `ℕ`), the value `y ⟨(a, b), h⟩`; otherwise `0`. A unipotent upper-triangular matrix supported off the diagonal blocks of `w`.

## D31. `Formalism.MainNotions.S.Loc.simpleLow`

Kind: def.

Arguments in order: `{E : Type}`, `[CommRing E]`, `{n : ℕ}`, and the explicit matrix `A` of type `Matrix (Fin n) (Fin n) E`. Result: `E`.

Value: the double finite sum over `a : Fin n` (outer) and `b : Fin n` (inner) of the entry $A_{ab}$ when the naturals satisfy `(a : ℕ) = b + 1`, and `0` otherwise (an if-then-else). That is, $\sum_a \sum_b [a = b+1]\, A_{ab}$, the sum of the first subdiagonal.

## D32. `Formalism.MainNotions.S.Loc.simpleUp`

Kind: def.

Arguments in order: `{E : Type}`, `[CommRing E]`, `{n : ℕ}`, and the explicit matrix `A` of type `Matrix (Fin n) (Fin n) E`. Result: `E`.

Value: double sum over `a : Fin n` (outer) and `b : Fin n` (inner) of the entry $A_{ab}$ when the naturals satisfy `(b : ℕ) = a + 1`, and `0` otherwise (an if-then-else); i.e. $\sum_a\sum_b [b = a+1]\, A_{ab}$, the sum of the first superdiagonal.

## D33. `Formalism.MainNotions.S.Loc.Model.bbIntegrand`

Kind: def, in the second `namespace Model` block (still inside the first `noncomputable section`, with `open ValuativeRel MeasureTheory ComplexConjugate` in force). That block re-declares `variable [MeasurableSpace E]`, and the def is preceded by `open scoped Classical in` (so classical decidability is used for the `if`).

Arguments in order: section variables `{F : Type}`, `[Field F]`, `[ValuativeRel F]`, `[TopologicalSpace F]`, `{E : Type}`, `[CommRing E]`, `[Algebra F E]`, `[TopologicalSpace E]`, `[MeasurableSpace E]` (all needed for `Model F E`); then `(M : Model F E)`, `{m : ℕ}`, `w` (explicit) of type `Pt E (m + 1)`, `(c : M.Cls m)`, and explicit `xy` in the binary product type whose factors are `IL (m + 1) → E` and `IN w → E`. Result: `ℂ`.

Value: let `Z` (an $(m+1)\times(m+1)$ matrix over `E`, indexed by `Fin (m + 1)`) be the triple matrix product of `uLow xy.1`, then `w.mat`, then `uUp w xy.2` (in that order, multiplied left to right). Then a dependent if on `h` being the conjunction (every entry `Z a b` lies in `M.R`, for all `a b`) and (`IsUnit Z.det`):

- if true: the product of the natural number `M.nIso ZZ (Quotient.out c)` cast to `ℂ`, times `M.psiR` applied to the sum of `simpleLow (uLow xy.1)` and `simpleUp (uUp w xy.2)`. Here `ZZ : M.Mat (m + 1)` is the anonymous-constructor element whose matrix field is `Matrix.of` of the function sending `a b` to the element of the subring `M.R` with underlying value `Z a b` and membership proof `h.1 a b`, and whose unit field is proved by noting (by `rfl`) that mapping this matrix along `M.R.subtype` gives back `Z`, then rewriting and using `h.2`. `Quotient.out c` is the chosen representative in `M.Mat (m + 1)` of the class `c`.
- else: `0`.

## D34. `Formalism.MainNotions.S.Loc.Model.BB`

Kind: def (second `Model` block; not under `open scoped Classical`).

Arguments in order: the nine section variables `{F : Type}`, `[Field F]`, `[ValuativeRel F]`, `[TopologicalSpace F]`, `{E : Type}`, `[CommRing E]`, `[Algebra F E]`, `[TopologicalSpace E]`, `[MeasurableSpace E]`; then `(M : Model F E)`, `{m : ℕ}`, `w` (explicit) of type `Pt E (m + 1)`, `(c : M.Cls m)`. Result: `ℂ`.

Value: the Bochner integral (`MeasureTheory.integral`, notation $\int xy,\ \dots \,\partial\mu$) of `M.bbIntegrand w c xy` over `xy`, with respect to the product measure (`Measure.prod`) of two product measures: first `Measure.pi` of the constant family with value `M.mu` indexed by `IL (m + 1)`, then `Measure.pi` of the constant family with value `M.mu` indexed by `IN w`. That is, $\int f\, d\big((\bigotimes_{IL} \mu) \times (\bigotimes_{IN\,w} \mu)\big)$ with $\mu$ = `M.mu`.

## D35. `Formalism.MainNotions.S.Loc.Model.Kk`

Kind: def by pattern matching (no actual self-recursion).

Arguments: the nine section variables (as in D34, in the same order), then `(M : Model F E)`. Its type continues as a dependent arrow: for each `i : ℕ`, a function `Pt E i → Pt E i → ℂ`.

Equations:

- `0`, any two points: `1`.
- `m + 1`, `w`, `w'`: the unconditional sum `tsum` (notation `∑'`) over `c : M.Cls m` of the product of `M.BB w c` with `conj (M.BB w' c)`, divided by the natural `M.nAut c` cast to `ℂ`. Here `conj` is complex conjugation (`starRingEnd ℂ`, from `open ComplexConjugate`).

## D36. `Formalism.MainNotions.S.Loc.Model.N0`

Kind: def.

Arguments: nine section variables (as D34), `(M : Model F E)`, `{m : ℕ}`, `(h h' : Pt E m)` (two explicit binders). Result: `ℂ`.

Value: `M.Kk m h h'`.

## D37. `Formalism.MainNotions.S.Loc.Model.Ns`

Kind: def.

Arguments in order: nine section variables (as D34), `(M : Model F E)`, `{m : ℕ}`, `(s : ℕ+)`, `(t t' : Eˣ)` (explicit), `(h h' : Pt E m)` (explicit). Result: `ℂ`.

Value: a real number cast to `ℂ`, times a `Kk` value. The real number is `M.modK` of the product `(t : E) * t'` (both units coerced to `E`), raised to the natural-number power (`HPow ℝ ℕ`, i.e. monoid power) $s(s-1)/2$, computed in `ℕ` as the product of `(s : ℕ)` with the truncated difference `(s : ℕ) - 1`, then natural division by `2`; this power is ascribed type `ℝ` and then cast to `ℂ`. It is multiplied by `M.Kk` at index `m + s`, applied to `h.snoc t s` and to `h'.snoc t' s` (with `m + s` meaning `m + (s : ℕ)`). In formula: $\mathrm{modK}(t t')^{s(s-1)/2}\cdot K_{m+s}(h\cdot(t,s),\, h'\cdot(t',s))$.

## D38. `Formalism.MainNotions.S.Loc.Model.detMod`

Kind: def.

Arguments: nine section variables (as D34), `(M : Model F E)`, `{m : ℕ}`, `(h : Pt E m)`. Result: `ℝ`.

Value: `M.modK` applied to the determinant `h.mat.det` (i.e. `Matrix.det (Pt.mat h)`).

## D39. `Formalism.MainNotions.S.Loc.Model.InGLR`

Kind: def, value a `Prop`.

Arguments: nine section variables (as D34), `(M : Model F E)`, `{m : ℕ}`, `(h : Pt E m)`. Result: `Prop`.

Value: the conjunction of (for all `a b` (in `Fin m`), the entry `h.mat a b` belongs to `M.R`) and (there exists `u` with `u ∈ M.R` such that `h.mat.det * u = 1`), the latter written with the bounded-existential binder `∃ u ∈ M.R, …`.

## D40. `Formalism.MainNotions.S.Loc.Model.CuspSpanExtension`

Kind: def. It is in the SECOND part of the file: after `end` of the first noncomputable section, a new `noncomputable section` with only `open ComplexConjugate`, namespace `Formalism.MainNotions.S.Loc` reopened, the variables redeclared: the same line for `F` as before, and a single line for `E` binding `{E : Type}` with `[CommRing E]`, `[Algebra F E]`, `[TopologicalSpace E]` and now also `[MeasurableSpace E]`; then `namespace Model`, and `open scoped Classical in` before this def.

Arguments in order: the nine section variables `{F : Type}`, `[Field F]`, `[ValuativeRel F]`, `[TopologicalSpace F]`, `{E : Type}`, `[CommRing E]`, `[Algebra F E]`, `[TopologicalSpace E]`, `[MeasurableSpace E]`; then `(M : Model F E)`, `{m : ℕ}`, `(c : E)`, `(h h' : Pt E m)`. Result: `ℂ`.

Value: a dependent if on `hc` : there exists `n : Fin 3` such that `c` plus the cast `((n : ℕ) : E)` satisfies `IsUnit` (the `Fin 3` element cast first to `ℕ` then to `E`). If true: `M.Ns 1 u u h h'` where `s = 1 : ℕ+` and BOTH unit arguments are the same unit `u := hc.choose_spec.unit` (the `IsUnit.unit` of the chosen witness's proof). Else: `0`. (Classical decidability from `open scoped Classical`.)

## D41. `Formalism.MainNotions.S.Loc.Model.Kk_succ`

Kind: theorem.

Arguments in order: section variables `{F : Type}`, `[Field F]`, `[ValuativeRel F]`, `[TopologicalSpace F]`, `{E : Type}`, `[CommRing E]`, `[Algebra F E]`, `[TopologicalSpace E]`, `[MeasurableSpace E]` (all included: `F`, `E` are mentioned via `Model F E`, and every instance variable depends only on them); then `(M : Model F E)`, `(m : ℕ)` (explicit), then `w` and `w'`, explicit, both of type `Pt E (m + 1)`.

Statement: the value of `M.Kk` at index `m + 1` on the points `w` and `w'` equals the `tsum` over `c : M.Cls m` of the product of `M.BB w c` with `conj (M.BB w' c)`, divided by `(M.nAut c : ℂ)`, exactly the right-hand side of the successor equation of D35.

Proof: `rfl` (definitional unfolding of the second equation of `Kk`).

## D42. `Formalism.MainNotions.S.Loc.Pt.cast`

Kind: def, in namespace `Pt` (second part of the file, after `end Model`).

Arguments in order: `{E : Type}`, `[CommRing E]` (the only section variables used), `{n n' : ℕ}`, `(e : n = n')`, `(w : Pt E n)`. Result: `Pt E n'`.

Value: the anonymous constructor with blocks `w.blocks` and size proof the transitivity `w.size.trans e` (i.e. `Eq.trans w.size e`).

## D43. `Formalism.MainNotions.S.Loc.Pt.cast_blocks`

Kind: theorem, tagged `@[simp]`, in namespace `Pt`.

Arguments in order: section variables `{E : Type}`, `[CommRing E]`, `[TopologicalSpace E]`, `[MeasurableSpace E]` — `E` is mentioned, so every instance variable depending only on `E` is included (`[Algebra F E]` is NOT, since `F` is not taken; no `F` variables at all); then `{n n' : ℕ}`, `(e : n = n')`, `(w : Pt E n)`.

Statement: the `blocks` field of `w.cast e` (that is, `Pt.cast e w`) equals `w.blocks`.

Proof: `rfl`.

## D44. `Formalism.MainNotions.S.Loc.add_natPred_succ`

Kind: theorem, in namespace `Formalism.MainNotions.S.Loc` (not in `Pt` or `Model`).

Arguments: no section variables (neither `F` nor `E` is mentioned); `(m : ℕ)`, `(s : ℕ+)`, both explicit.

Statement (in `ℕ`): `m + (s : ℕ)` equals `(m + s.natPred) + 1`, using `PNat.natPred`.

Proof: rewrite with `add_assoc` and then `PNat.natPred_add_one`.

## D45. `Formalism.MainNotions.S.Loc.ofPoint`

Kind: def, in namespace `Formalism.MainNotions.S.Loc`, given with `where` syntax.

Arguments in order: `{E : Type}`, `[CommRing E]` (only section variables used; the `Zero E` needed by `Point` comes from `CommRing E`), `{n : ℕ}`, explicit `p` of type `Formalism.MainNotions.S.Point E n`, and explicit `hu`, a proof that for every `b ∈ p.1` one has `IsUnit b.1` (every pair `b` in the underlying list `p.1 : List (E × ℕ)` has unit first component). Result: `Pt E n`.

Fields:

- `blocks`: map over `p.1.attach` (elements `b` of the subtype of membership in `p.1`) the function sending `b` to the pair whose first component is `IsUnit.unit` of the proof `hu b.1 b.2` (an element of `Eˣ`) and whose second component is the positive natural given by anonymous constructor `⟨b.1.2, _⟩`, with positivity proved by obtaining `1 ≤ b.1.2` from the second conjunct of the first property of `p` (i.e. `p.2.1`) applied to `b.1` and the membership `b.2`, and calling `omega`.
- `size`: proved by `Eq.trans _ p.2.2` (reducing to the size condition of the point), then `congr 1`, rewriting with `List.map_map`, rewriting the right side using `List.attach_map_subtype_val` backwards, `List.map_map` again, and `rfl`.
