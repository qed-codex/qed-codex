---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/OneMemOfMulMemOfForallPrimeNotDvdStatement.lean"
declarations: ["GlobalTheory.T.one_mem_of_mul_mem_of_forall_prime_exists_not_dvd"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "826c7b8b987b56b3e051d37e920dbf6317518b32cfbc3170e8f5467d083b876d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module concerns integer-valued functions on a finite type. The type $X$ lies in `Type` (the ordinary universe, not a higher universe), and there is an implicit assumption that $X$ is finite. The symbol $S$ denotes an additive subgroup of the additive group of all functions $X \to \mathbb{Z}$, with pointwise addition. Pointwise multiplication of functions is also used, and $1$ denotes the constant function $x \mapsto 1$ on $X$. For a natural number $p$, the expression $(p : \mathbb{Z})$ is its coercion to an integer, and divisibility is integer divisibility.

The module contains only one theorem and no definitions, structures, classes, or instances. Therefore there are no computability annotations attached to definitions in this module.

## D1. `GlobalTheory.T.one_mem_of_mul_mem_of_forall_prime_exists_not_dvd`

Let $X$ be a type in `Type`, assumed finite. Let $S$ be an additive subgroup of $X \to \mathbb{Z}$. Suppose the following two hypotheses hold:

1. Multiplicative closure of $S$: for every $f \in S$ and every $g \in S$, the pointwise product $f \cdot g$ belongs to $S$.
2. Prime-divisibility condition: for every $x \in X$ and every prime natural number $p$, there exists $f \in S$ such that the integer $p$ does not divide the integer $f(x)$.

Then the constant function $1 : X \to \mathbb{Z}$, defined by $1(x)=1$ for all $x$, belongs to $S$.

More precisely, the parameters are: $X$ explicitly, the finiteness of $X$ as an implicit typeclass assumption, $S$ explicitly, and the two hypotheses explicitly. The conclusion is $1 \in S$.

The proof is a direct application of the earlier theorem `GlobalTheory.one_mem_of_mul_mem_of_forall_prime_not_dvd`. That theorem has the same hypotheses: the same finite type $X$, the same additive subgroup $S$, the same closure under pointwise multiplication, and the same prime-divisibility condition phrased using the coercion of $p$ to $\mathbb{Z}$. Applying it immediately gives $1 \in S$. The source proof may introduce the arguments and then invoke this theorem, discharging both hypotheses by assumption, but mathematically it is exactly this single application.
