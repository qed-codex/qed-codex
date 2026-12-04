---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/HNStep.lean"
declarations: ["Formalism.HN.imageLattice_mono", "Formalism.HN.hnStep_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f98daf204e93512695f1a7c31adbaf62b8012023f6b593fcef6f1c5d0c2db238", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module opens the namespaces `Module` and `Submodule`, is contained in a `noncomputable` section, and places both declarations in the namespace `Formalism.HN`. No global variables, local notation, or ambient hypotheses are introduced.

The types in D1 are arbitrary-universe types; none is required to lie specifically in `Type` rather than in a higher universe. D2 is universe-polymorphic in three universe levels `u`, `v`, `w`. The symbols `zl`, `rk`, `deg`, `muMin`, `muMax`, `hnStep`, `IsLat`, `IsSat`, `satur`, and `saturProps` have the meanings given in the reference material.

## D1. `Formalism.HN.imageLattice_mono` (theorem)

Let `R`, `V`, and `E` be types in arbitrary universes. Assume `R` is a ring, `V` is an additive commutative group and an `R`-module, and `E` is a normed additive commutative group with a real inner product. Let `ρ : V →+ E` be an explicit additive homomorphism. Let `A` and `B` be implicit `R`-submodules of `V`, and let `h : A ≤ B` be an explicit inclusion. Then

$$
zl(\rho)(A)\le zl(\rho)(B),
$$

where `zl ρ N` is the `ℤ`-submodule of `E` obtained by taking the image of the additive subgroup `N` under `ρ` and regarding it as an integer submodule.

Proof: By the definition of `zl`, an element of `zl ρ A` is of the form `ρ y` for some `y ∈ A`. Since `A ≤ B`, this `y` also lies in `B`, hence `ρ y ∈ zl ρ B`. The proof uses precisely the characterization of membership in an image additive subgroup (`AddSubgroup.mem_map`): first to extract the preimage from membership in `zl ρ A`, and then to insert it into `zl ρ B`.

## D2. `Formalism.HN.hnStep_of` (theorem)

For any universe levels `u`, `v`, `w`, the theorem has six explicit hypotheses, in this order:
1. `Formalism.HN.DegSupermod.{u,v,w}`;
2. `Formalism.HN.MuChar.{u,v,w}`;
3. `Formalism.HN.RatioMax.{u,v,w}`;
4. `Formalism.HN.FinSup.{u,v,w}`;
5. `Formalism.HN.SatR.{u,v,w}`;
6. `Formalism.HN.SatBasic.{u,v,w}`.

Its conclusion is

$$
\texttt{Formalism.HN.HNStep.{u,v,w}}.
$$

There are no other explicit parameters.

Unpacked, the conclusion says the following. For every admissible `R`, `V`, `E`, every additive homomorphism `ρ : V →+ E`, every `R`-submodule `L` of `V`, every proof of `IsLat ρ L`, and every real number `θ`, if

$$
F=\texttt{hnStep}(\rho)(L)(\theta),
$$

then:
1. `IsSat ρ L F`;
2. if `F ≠ ⊥`, then `θ ≤ muMin ρ F`;
3. every nonzero submodule `N ≤ L` with `θ ≤ muMin ρ N` satisfies `N ≤ F`;
4. every submodule `N` with `F < N` and `N ≤ L` satisfies

$$
\deg_\rho N-\deg_\rho F
<
\theta\bigl((\operatorname{rk}_\rho N)-(\operatorname{rk}_\rho F)\bigr),
$$

with the ranks regarded as real numbers.

Proof outline.

Fix `R`, `V`, `E`, `ρ`, `L`, a proof `hL : IsLat ρ L`, and a real number `θ`. Define

$$
S=\{N\le L\mid N\ne\bot \text{ and } \theta\le \operatorname{muMin}_\rho N\},
$$

so that

$$
F=\texttt{hnStep}(\rho)(L)(\theta)=\sup S.
$$

From the sixth hypothesis, `SatBasic` applied to `L`, the proof extracts in particular that every submodule of `L` is a lattice, that rank and degree are monotone under inclusion with the expected equality criterion, that equal-rank saturated intermediate submodules coincide, and that `⊥` is saturated.

Next define an auxiliary real-valued function on submodules by

$$
g(N)=\deg_\rho N-\theta\,\operatorname{rk}_\rho N.
$$

Using the first hypothesis, `DegSupermod`, for submodules `A,B ≤ L`, one has the rank equality

$$
\operatorname{rk}(A\sqcup B)+\operatorname{rk}(A\sqcap B)
=
\operatorname{rk}A+\operatorname{rk}B
$$

and the degree inequality

$$
\deg A+\deg B\le \deg(A\sqcup B)+\deg(A\sqcap B).
$$

After converting the rank equality to real numbers and multiplying by `θ`, these combine to the supermodularity inequality

$$
g(A)+g(B)\le g(A\sqcup B)+g(A\sqcap B)
$$

for all `A,B ≤ L`.

Using the second hypothesis, `MuChar`, one obtains the characterization

$$
\theta\le \operatorname{muMin}_\rho M
\iff
\forall N\le M,\ g(N)\le g(M)
$$

for every nonzero `M ≤ L`. Indeed, `MuChar` gives the usual inequality characterization of `muMin`; subtracting `θ` times rank converts it exactly to the displayed statement about `g`.

Now apply the fourth hypothesis, `FinSup`, to the set `S`. It gives a finite subset `t ⊆ S` with

$$
\sup S=t.\sup.
$$

Thus `F` is a finite supremum of members of `S`. By induction over this finite supremum, using the supermodularity of `g` and the `muMin` characterization above, one shows two facts: first, `F ≤ L`; second, every `N ≤ F` satisfies `g(N) ≤ g(F)`. Also, by definition of `F` as the supremum of `S`, every member of `S` is contained in `F`.

The next step is to prove that `F` is saturated. Apply the fifth hypothesis, `SatR`, to `L` and `F`. It yields a submodule `F'` with

$$
F\le F'\le L
$$

and

$$
zl(\rho)(F')=\texttt{satur}(zl(\rho)(L))(zl(\rho)(F)).
$$

Since `F ≤ L`, D1 gives `zl ρ F ≤ zl ρ L`. The reference result `Formalism.F.saturProps`, applied to `zl ρ L` and `zl ρ F`, says that this saturation is saturated with the same rank as `zl ρ F`. Hence `F'` is saturated and

$$
\operatorname{rk}_\rho F'=\operatorname{rk}_\rho F.
$$

If `F'=⊥`, then `F=⊥` because `F≤F'`; the `SatBasic` hypothesis supplies that `⊥` is saturated, so `F` is saturated. Otherwise, one proves that every `M≤F'` satisfies `g(M)≤g(F')`. The argument uses the supermodularity inequality for `M` and `F`, the already established inequality `g(N)≤g(F)` for `N≤F`, and the monotonicity of rank and degree from `SatBasic` to compare `M⊔F` with `F'`. Since `F'` has the same rank as `F`, the equality criterion from `SatBasic` gives `g(M⊔F)≤g(F')`. Combining these inequalities yields `g(M)≤g(F')`. Therefore the `muMin` characterization applies to `F'`, so `F'∈S`; hence `F'≤F`. Together with `F≤F'`, this gives `F'=F`, so `F` is saturated.

This proves the first clause of `HNStep`. The second clause follows immediately from the `muMin` characterization when `F≠⊥`, since all `N≤F` have `g(N)≤g(F)`. The third clause is just the defining property of `F` as the supremum of `S`.

For the final strict inequality, take any `N` with `F<N` and `N≤L`. Suppose for contradiction that

$$
\theta\bigl(\operatorname{rk}N-\operatorname{rk}F\bigr)
\le
\deg N-\deg F.
$$

Using saturation of `F` and the rank-equality criterion from `SatBasic`, one first shows that every `X` with `F<X≤L` has strictly larger rank than `F`. In particular `F≠L`. Apply the third hypothesis, `RatioMax`, to the saturated submodule `F` of `L`. It yields a saturated submodule `N₀` with `F<N₀≤L` and the maximal ratio property:

$$
(\deg N'-\deg F)(\operatorname{rk}N₀-\operatorname{rk}F)
\le
(\deg N₀-\deg F)(\operatorname{rk}N'-\operatorname{rk}F)
$$

for every `N'` with `F<N'≤L`. Taking `N'=N` and combining this inequality with the assumed inequality above gives, by elementary algebra,

$$
\theta\bigl(\operatorname{rk}N₀-\operatorname{rk}F\bigr)
\le
\deg N₀-\deg F.
$$

One then proves that every `M≤N₀` satisfies `g(M)≤g(N₀)`. The proof again uses supermodularity with `F` and the maximality property of `N₀`; the case `M⊔F=F` is handled using the displayed inequality for `N₀`, and the strict case `F<M⊔F` uses `RatioMax` for `M⊔F`. Hence the `muMin` characterization gives `N₀∈S`, so `N₀≤F`, contradicting `F<N₀`. Therefore the desired strict inequality holds.

This completes the proof of `Formalism.HN.HNStep.{u,v,w}` from the six hypotheses.
