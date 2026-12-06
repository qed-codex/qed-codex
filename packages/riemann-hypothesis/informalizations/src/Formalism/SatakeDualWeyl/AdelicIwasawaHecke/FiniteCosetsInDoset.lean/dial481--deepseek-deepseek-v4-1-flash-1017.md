---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FiniteCosetsInDoset.lean"
declarations: ["Formalism.UG.P.finite_cosets_in_doset", "Formalism.UG.P.finite_support_cosets"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "685462fd402873bfb6577f0a85d5c59f1f2ec7ee9473cb5c52cf806cce9391e2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 3, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable` section. Its namespace is `Formalism.UG.P`, and it opens the namespace `Formalism.UG`, so the names from that namespace are available without qualification.

Throughout, `G` is an ambient group. In the Lean signature, `G` lies in `Type` (not a universe-polymorphic `Type u`) and carries a `Group G` instance. This `G` is implicit in all declarations. Subgroups of `G` are written `K`, `Γ`, etc.; when such a subgroup is itself regarded as a group, it is the subtype group.

For a subgroup `K` of `G`, the notation `G ⧸ K` denotes the quotient of `G` by `K`, and `x.out` denotes the chosen representative in `G` of the quotient class `x`. Similarly, for a subgroup `H` of `K`, `K ⧸ H` is the quotient group of `K` by `H`. These choices of representatives are noncomputable.

---

## D1. `Formalism.UG.P.conjInter`

For a subgroup `K` of `G` and an element `s` of `G`, this abbrev defines a subgroup of `K`, denoted `conjInter K s`.

As a subset of `G`, it is

$$
K\cap sKs^{-1}=\{k\in K \mid \exists m\in K,\ k=sms^{-1}\}.
$$

Equivalently, as a subset of `K`, it is

$$
\{k\in K \mid s^{-1}(k:G)s\in K\}.
$$

Here `(k : G)` means the element of `G` underlying `k ∈ K`.

The parameters are: `G` implicit with its group structure, `K` explicit as a subgroup of `G`, and `s` explicit as an element of `G`. The result is a subgroup of the subtype group `K`. This is an abbrev, and it is in the noncomputable section.

---

## D2. `Formalism.UG.P.finite_quot_conjInter`

Let `K` be a subgroup of `G`, let `hK : Formalism.UG.IsCommensurated K`, and let `s : G`. Then the quotient group

$$
K \big/ \texttt{conjInter K s}
$$

is finite.

The parameter `K` is implicit, while `hK` and `s` are explicit.

Proof: from the commensurated hypothesis `hK`, applied to `s`, one obtains that `conjInter K s` has finite index in `K`. More precisely, `hK s` supplies the nonzero relative index corresponding to the subgroup `conjInter K s`, so `conjInter K s` is a finite-index subgroup of `K`. The Mathlib lemma `Subgroup.finite_quotient_of_finiteIndex` then gives finiteness of the quotient `K ⧸ conjInter K s`.

---

## D3. `Formalism.UG.P.mul_eq_out_mul`

Let `K` be a subgroup of `G`, let `s : G`, and let `k : K`. Let `q` be the chosen representative in `K` of the coset of `k` in

$$
K \big/ \texttt{conjInter K s}.
$$

Then there exists an element `k' : K` such that, in `G`,

$$
k\cdot s = q\cdot s\cdot k'.
$$

Here `k`, `q`, and `k'` are coerced from `K` to `G`.

The parameters `K`, `s`, and `k` are explicit; `G` is implicit. The conclusion is an existential statement over `k' : K`.

Proof: apply the quotient-representative lemma `QuotientGroup.mk_out_eq_mul` to the subgroup `conjInter K s` and the element `k`. This writes `k` as the chosen representative `q` times an inverse of an element `h` lying in `conjInter K s`. Since `conjInter K s` is a subgroup, `h⁻¹` also lies in it. Unfolding `conjInter` as the intersection with the conjugate image of `K`, one obtains an element `m : K` such that conjugation of `m` by `s` is the underlying element of `h⁻¹`, i.e.

$$
s m s^{-1} = h^{-1}
$$

in `G`. Rearranging gives

$$
s m = h^{-1}s.
$$

Substituting the representative identity for `k` yields

$$
k s = q h^{-1} s = q s m.
$$

Thus the required element is `k' = m`.

---

## D4. `Formalism.UG.P.finite_cosets_in_doset`

Let `K` be a subgroup of `G`, let `hK : Formalism.UG.IsCommensurated K`, and let `s : G`. Then the set of cosets

$$
\{x : G ⧸ K \mid \exists a,b : K,\ x.out = a s b\}
$$

is finite. Here `a` and `b` are regarded as elements of `G` via the coercion from `K`, and `x.out` is the chosen representative in `G` of the coset `x`.

The parameter `K` is implicit, while `hK` and `s` are explicit.

Proof: first use `finite_quot_conjInter hK s` to make the quotient

$$
K \big/ \texttt{conjInter K s}
$$

finite. Consider the function from this quotient to `G ⧸ K` sending a class `y` to the coset of

$$
(y.out : K)\cdot s
$$

in `G`. Its range is finite because its domain is finite.

Now take a coset `x` in the target set, so `x.out = a s b` for some `a,b : K`. Apply `mul_eq_out_mul` to `a` and `s`. This gives `k' : K` such that

$$
a s = q s k',
$$

where `q` is the chosen representative of the class of `a` in `K / conjInter K s`. Hence

$$
x.out = a s b = q s k' b.
$$

Since `k' b ∈ K`, the cosets of `x.out` and of `q s` in `G ⧸ K` are equal. Therefore `x` lies in the range of the above function. Thus the target set is contained in a finite range, so it is finite.

---

## D5. `Formalism.UG.P.finite_support_cosets`

Let `k` be a type in `Type` with a zero element, let `K` be a subgroup of `G`, let `hK : Formalism.UG.IsCommensurated K`, let `f : G → k`, and let `hf : Formalism.UG.FinDosetSupp K f`. Then the set

$$
\{x : G ⧸ K \mid f(x.out) \neq 0\}
$$

is finite.

The parameter `k` is implicit and lies in `Type`; the `Zero k` instance is implicit. The subgroup `K` is implicit, `hK` is explicit, the function `f` is implicit, and `hf` is explicit.

Proof: unfold the hypothesis `FinDosetSupp K f`. It gives a finite set `S` of elements of `G` such that for every `g : G` with `f g ≠ 0`, there exist `s ∈ S` and `a,b : K` with

$$
g = a s b.
$$

For each `s ∈ S`, apply `finite_cosets_in_doset hK s` to obtain that the set of cosets whose chosen representative lies in `K s K` is finite.

If a coset `x` satisfies `f(x.out) ≠ 0`, then by the defining property of `S`, the representative `x.out` lies in `K s K` for some `s ∈ S`. Therefore `x` belongs to the finite set associated to that `s`. Hence the desired support set is contained in the union, over the finite set `S`, of these finite sets. A finite union of finite sets is finite, so the support set is finite.
