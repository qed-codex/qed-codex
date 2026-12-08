---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/BoundsChain.lean"
declarations: ["Formalism.DivisionValues.lw_nonneg'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "aaab85ee69ef889c4e69d7e3009d90e43c92cbdf0c2d2eeabccae7ca9268a260", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.DivisionValues` and in a `noncomputable section`. It opens the namespaces `Module`, `NumberField`, and `IsDedekindDomain`. The notation `𝓞 K` denotes the ring of integers `NumberField.RingOfIntegers K`, and `HeightOneSpectrum` refers to `IsDedekindDomain.HeightOneSpectrum`.

The ambient type `K` is a type in `Type` (Lean’s `Type`, not an arbitrary higher universe). It is assumed to carry a field structure and a number-field structure. No other ambient assumptions are made. The theorem below concerns the previously defined real-valued function `Formalism.DivisionValues.lw`.

## D1. `Formalism.DivisionValues.lw_nonneg'`

Let `K` be a type in `Type` equipped with `Field K` and `NumberField K` instances, and let `w` be a height-one spectrum of the ring of integers `𝓞 K`. Then

$$
0 \le \operatorname{lw}(w).
$$

Here `K` is an implicit parameter and `w` is explicit.

**Proof.** The proof unfolds the definition of `Formalism.DivisionValues.lw`, reducing the goal to nonnegativity of a quotient. It then applies `div_nonneg`. For the numerator, it uses `Real.log_natCast_nonneg` to show that the logarithm of the absolute norm of the ideal underlying `w`, regarded as a real number, is nonnegative. For the denominator, it uses `Nat.cast_nonneg` to show that the natural number `finrank ℚ K`, cast to a real number, is nonnegative. Combining these two nonnegativities by `div_nonneg` gives the desired inequality.
