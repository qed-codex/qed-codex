---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/IsCharTraceOfMul.lean"
declarations: ["GlobalTheory.GLm.isChar_trace_of_mul", "GlobalTheory.GLm.sum_fibre_one", "GlobalTheory.GLm.isChar_fibre_mean"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "934ce73ef4c031e27584789035a253cff4521ef45e9f60b012e29faf036daf36", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory.GLm`. It opens `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, and `GlobalTheory.GLm`, and uses scoped `Classical` in proofs. The module introduces no new definitions, structures, classes, or instances; the three declarations are theorems.

All types appearing in the declarations lie in `Type` (Lean’s `Type 0`); there are no universe-polymorphic parameters. The predicate `IsChar` is `GlobalTheory.GLq.IsChar`. The notation `Module.End ℂ V` means the complex-linear endomorphism ring of a complex vector space `V`, with multiplication given by composition. The expression `LinearMap.trace ℂ V` denotes the complex trace of an endomorphism of a finite-dimensional complex vector space `V`.

## D1. `GlobalTheory.GLm.isChar_trace_of_mul`

Let `M` and `V` be types in `Type`. Assume `M` is a group, and assume `V` is an additive commutative group, a complex module, and finite-dimensional over `ℂ`. Let

$$
T : M \to \operatorname{End}_{\mathbb C}(V)
$$

be a function satisfying

$$
T(ab)=T(a)\circ T(b)
$$

for all `a b : M`. Then

$$
\operatorname{IsChar}\bigl(m \mapsto \operatorname{tr}_{\mathbb C,V}(T(m))\bigr)
$$

holds.

In the Lean signature, `M` and `V` are implicit parameters, while `T` and its multiplicativity hypothesis are explicit.

Proof description: Let `p` be the range of `T(1)`. First one shows that for every `m : M` and `v : V`, the vector `T(m) v` lies in `p`. Indeed, using multiplicativity with `1` and `m`,

$$
T(1)(T(m)v)=T(m)v,
$$

so `T(m)v` is fixed by `T(1)` and hence belongs to the range of `T(1)`. Thus every `T(m)` maps `V` into `p`.

Because `V` is finite-dimensional, `p` is finite-dimensional. One defines a representation `ρ` of `M` on `p` by restricting `T(m)` to `p`. The map `ρ` is a representation: `ρ(1)` is the identity on `p` because `T(1)` is idempotent on its range, and `ρ(ab)=ρ(a)ρ(b)` follows from `T(ab)=T(a)T(b)`. This gives a finite-dimensional complex representation of `M`, hence an element of `FDRep ℂ M`.

The character of this representation at `m` is the trace of the restriction of `T(m)` to `p`. Since `p` is invariant under `T(m)` and contains the image of `T(m)`, the trace restriction lemma `LinearMap.trace_restrict_eq_of_forall_mem` gives that this restricted trace equals the trace of `T(m)` on all of `V`. Therefore the constructed representation witnesses that `m ↦ trace(T(m))` is a character.

## D2. `GlobalTheory.GLm.sum_fibre_one`

Let `P` and `M` be types in `Type`. Assume `P` is a finite group and `M` is a group. Let `π : P →* M` be a group homomorphism, let `hπ` be the hypothesis that `π` is surjective, and let `m : M`. Then

$$
\sum_{x:P} \begin{cases}
1 & \text{if } \pi(x)=m,\\
0 & \text{otherwise}
\end{cases}
=
(\operatorname{Nat.card}(\ker \pi) : \mathbb C).
$$

Here the sum is over the finite group `P`, the values are complex numbers, and `Nat.card(ker π)` is the natural cardinality of the kernel subgroup, coerced to `ℂ`.

Proof description: Since `π` is surjective, choose `x₀ : P` with `π(x₀)=m`. Reindex the sum by the bijection `x ↦ x₀ x` of `P`. The summand becomes the indicator of the condition `π(x₀ x)=m`. Using multiplicativity, this condition is

$$
m\,\pi(x)=m.
$$

By left cancellation in the group `M`, this is equivalent to `π(x)=1`, i.e. to `x ∈ ker π`. Thus the sum counts exactly the kernel elements. The indicator sum is converted to the cardinality of the corresponding subtype using `Finset.sum_boole` and `Fintype.card_subtype`, and then `MonoidHom.mem_ker` identifies this subtype with the kernel. The result is the complex coercion of `Nat.card(ker π)`.

## D3. `GlobalTheory.GLm.isChar_fibre_mean`

For all types `P` and `M` in `Type`, assume `P` is a finite group and `M` is a finite group. Let `π : P →* M` be a group homomorphism and let `χ : P → ℂ` be a function. If `π` is surjective and `χ` satisfies `GlobalTheory.GLq.IsChar`, then the function

$$
m \mapsto
(\operatorname{Nat.card}(\ker \pi) : \mathbb C)^{-1}
\sum_{x:P}
\begin{cases}
\chi(x) & \text{if } \pi(x)=m,\\
0 & \text{otherwise}
\end{cases}
$$

also satisfies `GlobalTheory.GLq.IsChar`.

In the Lean statement, `P` and `M` are explicit universally quantified parameters, followed by the group and finite-type instances, then `π` and `χ`, then the hypotheses that `π` is surjective and that `χ` is a character.

Proof description: Unpack the hypothesis `IsChar χ` as a finite-dimensional complex representation `V` of `P` whose character is `χ`; write `ρ(x)` for the endomorphism of `V` attached to `x : P`, so that `trace(ρ(x)) = χ(x)`. Let

$$
N = (\operatorname{Nat.card}(\ker \pi) : \mathbb C).
$$

Since `P` is finite, the kernel is finite and positive, so `N ≠ 0`.

Define, for `m : M`, an endomorphism

$$
S(m)=\sum_{x:P} \begin{cases}
\rho(x) & \text{if } \pi(x)=m,\\
0 & \text{otherwise}.
\end{cases}
$$

One proves the multiplicativity relation

$$
S(a)S(b)=N\,S(ab)
$$

for all `a b : M`. To see this, expand the product as a double sum. For a fixed `x` with `π(x)=a`, the inner sum over `y` with `π(y)=b` can be reindexed by `y ↦ x y`; using multiplicativity of `π` and of `ρ`, the condition `π(y)=b` becomes `π(xy)=ab`, and the summand becomes `ρ(xy)`. Thus that inner sum is `S(ab)`. Summing over the `N` elements `x` with `π(x)=a`—the count is given by D2, `sum_fibre_one`—gives `N S(ab)`.

Now define

$$
T(m)=N^{-1}S(m).
$$

The relation for `S` implies

$$
T(a)T(b)=N^{-1}S(ab)=T(ab),
$$

so the family `T` is multiplicative. Applying D1, `isChar_trace_of_mul`, to `T` shows that

$$
m \mapsto \operatorname{trace}(T(m))
$$

is a character of `M`.

Finally, using linearity of trace,

$$
\operatorname{trace}(T(m))
=
N^{-1}\operatorname{trace}(S(m))
=
N^{-1}\sum_{\substack{x:P\\ \pi(x)=m}} \operatorname{trace}(\rho(x))
=
N^{-1}\sum_{\substack{x:P\\ \pi(x)=m}} \chi(x).
$$

Thus the trace-character obtained from D1 is exactly the displayed fibre-average function, so that function satisfies `IsChar`.
