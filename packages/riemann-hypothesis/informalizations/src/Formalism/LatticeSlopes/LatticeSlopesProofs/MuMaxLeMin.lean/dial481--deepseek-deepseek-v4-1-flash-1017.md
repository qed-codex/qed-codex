---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/MuMaxLeMin.lean"
declarations: ["Formalism.F.muMaxLeMin_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c687a572356884fc0832f77367463c92a1635acf7fb72d53ecdeffa3815ed711", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.F` and opens the namespace `Module`. It fixes a universe `u`. The only declaration is a theorem; no noncomputable definitions are introduced. The theorem uses the universe-`u` versions of the propositions `CovolPos`, `ShortVector`, and `MuMaxLeMin`. In the expanded conclusion, the quantified real inner-product space lies in `Type u`.

## D1. `Formalism.F.muMaxLeMin_of`

The theorem has two explicit hypotheses, in order:

1. `hP : CovolPos.{u}`;
2. `hS : ShortVector.{u}`.

Its conclusion is `MuMaxLeMin.{u}`.

Unfolded, the conclusion says the following. Let `E` be a real inner-product space in `Type u`, with a normed additive commutative group structure, an `ℝ`-inner-product-space structure, and finite dimension over `ℝ`. Let `L` be a `ℤ`-submodule of `E`. Assume that `L` has the discrete topology and that `L ≠ ⊥`. Let `r` be a positive real number. Assume that every nonzero element `x` of `L` satisfies `r ≤ ‖x‖`. Then

$$
\operatorname{muMax}(L)\le -\log r+\frac{\log(\operatorname{rk}L)}{2},
$$

where `muMax` and `rk` are the reference definitions `Formalism.F.muMax` and `Formalism.F.rk`, and the logarithm is the real logarithm.

### Proof

The proof begins by introducing the data in the expanded conclusion: the space `E`, the submodule `L`, the discreteness assumption on `L`, the hypothesis `L ≠ ⊥`, a positive real `r`, and the lower bound `r ≤ ‖x‖` for every nonzero `x ∈ L`. It installs the discrete topology on `L`.

It first shows that the set `slopes L` is nonempty. The witness is `slope L` itself, corresponding to the submodule `L`: one has `L ≤ L`, `L ≠ ⊥`, and `slope L = slope L`. The definition of `muMax` is unfolded to `sSup (slopes L)`, and the proof applies `csSup_le` to this nonempty set. Thus it remains to show that every element of `slopes L` is at most the desired bound.

Take an arbitrary element of `slopes L`. By definition, it has the form `slope N` for some `ℤ`-submodule `N` with `N ≤ L` and `N ≠ ⊥`. The proof then uses `Formalism.F.discreteTopology_of_le` with `N ≤ L` and the discreteness of `L` to obtain the discrete topology on `N`.

Next it obtains two rank facts. From `N ≠ ⊥`, it applies `Formalism.F.att_rk_pos` to get

$$
0<\operatorname{rk}N.
$$

From `N ≤ L`, it applies `Formalism.F.att_rk_le` to get

$$
\operatorname{rk}N\le \operatorname{rk}L.
$$

It also applies the hypothesis `hP` (`CovolPos`) to `E` and `N` with the discrete topology on `N`, obtaining

$$
0<\operatorname{covol}N.
$$

Then it applies `hS` (`ShortVector`) to `E` and `N`, using the discreteness of `N` and `N ≠ ⊥`. This gives a vector `v` with

$$
v\in N,\qquad v\ne 0,\qquad
\|v\|\le \sqrt{\operatorname{rk}N}\cdot \operatorname{covol}(N)^{1/\operatorname{rk}N}.
$$

Since `N ≤ L`, the vector `v` also lies in `L`. The assumed lower bound for nonzero elements of `L` therefore gives

$$
r\le \|v\|.
$$

Combining this with the short-vector bound yields

$$
r\le \sqrt{\operatorname{rk}N}\cdot \operatorname{covol}(N)^{1/\operatorname{rk}N}.
$$

The proof now takes real logarithms. It uses positivity of `covol N` and positivity of `rk N` to justify the logarithm identities. It applies `Real.log_le_log` to the inequality above, expands the logarithm of the product using `Real.log_mul`, simplifies using `Real.log_sqrt` and `Real.log_rpow`, and rewrites the coefficient `(1 / rk N) * log(covol N)` as `log(covol N) / rk N`. This gives

$$
\log r
\le
\frac{\log(\operatorname{rk}N)}{2}
+
\frac{\log(\operatorname{covol}N)}{\operatorname{rk}N}.
$$

Separately, using the rank inequality `rk N ≤ rk L`, positivity of `rk N`, and monotonicity of the real logarithm, the proof obtains

$$
\log(\operatorname{rk}N)\le \log(\operatorname{rk}L).
$$

It also rewrites the slope of `N` using the definitions of `slope` and `deg`:

$$
\operatorname{slope}(N)
=
-\frac{\log(\operatorname{covol}N)}{\operatorname{rk}N}.
$$

Finally, linear arithmetic combines the three displayed inequalities to obtain

$$
\operatorname{slope}(N)
\le
-\log r
+
\frac{\log(\operatorname{rk}L)}{2}.
$$

Since `N` was an arbitrary submodule representing an element of `slopes L`, every element of `slopes L` satisfies this bound. The earlier application of `csSup_le` therefore gives

$$
\operatorname{muMax}(L)
\le
-\log r
+
\frac{\log(\operatorname{rk}L)}{2}.
$$

This is exactly the unfolded statement of `MuMaxLeMin.{u}`.
