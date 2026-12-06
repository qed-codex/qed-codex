---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/TrPowSumFilterZero.lean"
declarations: ["Formalism.REAL.TrPow_m", "Formalism.REAL.TrPow_m_zero", "Formalism.REAL.TrPow_m_succ", "Formalism.REAL.TrPow_diag"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "dc1107b2590df3e0e2c0c15c2e4d2739c1c6a259ba32753697b65898dbfd6faa", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.REAL`, opens `Finset`, and is enclosed in a `noncomputable section`; hence the definition `TrPow_m` is noncomputable. It works with complex numbers `ℂ` and finite index types `Fin n` for `n : ℕ`. Sums of the form $\sum_{b : Fin n,\ a<b}$ mean sums over `Finset.univ.filter (fun b => a < b)`, using the usual order on `Fin n`.

No ambient variables are declared globally; each declaration introduces its own parameters. The theorem D4 refers to the reference declarations `HWDiag`, `GlRel`, `IsHW`, `epow`, and `lsh`; their definitions are not part of this module. In D4 the type `V` is `V : Type`, i.e. it lies in universe `Type` (universe 0), not in an arbitrary universe.

## D1. `Formalism.REAL.TrPow_m`

This is a recursive definition. For `n : ℕ` and `l : Fin n → ℂ`, it defines a sequence $T_k = \mathrm{TrPow\_m}(l,k)$ of functions $T_k : Fin n → ℂ$ by

$$
T_0(a)=1
$$

for every $a : Fin n$, and

$$
T_{k+1}(a)
=
l(a)\,T_k(a)
-
\sum_{\substack{b : Fin n\\ a<b}} T_k(b).
$$

The natural number `n` is implicit, the function `l : Fin n → ℂ` is explicit, and the recursion is on the natural number argument `k`. All arithmetic is in `ℂ`.

## D2. `Formalism.REAL.TrPow_m_zero`

For every `n : ℕ`, every `l : Fin n → ℂ`, and every `a : Fin n`,

$$
\mathrm{TrPow\_m}(l,0,a)=1.
$$

Here `n` is implicit, while `l` and `a` are explicit. The proof is immediate from the defining equation of `TrPow_m` at `0`; it holds by reflexivity.

## D3. `Formalism.REAL.TrPow_m_succ`

For every `n : ℕ`, every `l : Fin n → ℂ`, every `k : ℕ`, and every `a : Fin n`,

$$
\mathrm{TrPow\_m}(l,k+1,a)
=
l(a)\,\mathrm{TrPow\_m}(l,k,a)
-
\sum_{\substack{b : Fin n\\ a<b}} \mathrm{TrPow\_m}(l,k,b).
$$

Here `n` is implicit, while `l`, `k`, and `a` are explicit. The proof is immediate from the defining equation of `TrPow_m` at the successor `k+1`; it holds by reflexivity.

## D4. `Formalism.REAL.TrPow_diag`

Assume `h : HWDiag`. Let `V : Type` be a type in universe 0, equipped with an additive commutative group structure and a complex module structure. Let `n : ℕ`, let

$$
E : Fin n \to Fin n \to \operatorname{Module.End}_{\mathbb C}(V),
$$

let `ν : Fin n → ℂ`, let `v : V`, let `hE : GlRel E`, and let `hv : IsHW E ν v`. Then for every `k : ℕ` and every `a : Fin n`,

$$
\mathrm{epow}(E,k,a,a)(v)
=
\mathrm{TrPow\_m}(\mathrm{lsh}(\nu),k,a)\cdot v.
$$

The parameter `h` is explicit; `V` and `n` are implicit; the additive commutative group and complex module structures on `V` are typeclass assumptions; `E`, `ν`, `v`, `hE`, and `hv` are explicit. The scalar multiplication in the conclusion is the complex module structure on `V`.

The proof is by induction on `k`. In the base case `k=0`, `epow E 0` is the identity matrix, so its `(a,a)` entry applied to `v` is `v`; by D2, `TrPow_m (lsh ν) 0 a = 1`, hence the right-hand side is `1 • v = v`.

In the successor case, assume for all indices `a` that

$$
\mathrm{epow}(E,k,a,a)(v)
=
\mathrm{TrPow\_m}(\mathrm{lsh}(\nu),k,a)\cdot v.
$$

For a fixed `a`, apply the hypothesis `h : HWDiag` to the given data and to `k` and `a`, obtaining the recurrence

$$
\mathrm{epow}(E,k+1,a,a)(v)
=
\mathrm{lsh}(\nu)(a)\cdot \mathrm{epow}(E,k,a,a)(v)
-
\sum_{\substack{b : Fin n\\ a<b}} \mathrm{epow}(E,k,b,b)(v).
$$

Then rewrite the right-hand target using D3:

$$
\mathrm{TrPow\_m}(\mathrm{lsh}(\nu),k+1,a)
=
\mathrm{lsh}(\nu)(a)\,\mathrm{TrPow\_m}(\mathrm{lsh}(\nu),k,a)
-
\sum_{\substack{b : Fin n\\ a<b}}
\mathrm{TrPow\_m}(\mathrm{lsh}(\nu),k,b).
$$

Substitute the induction hypothesis for the diagonal terms `epow(E,k,a,a)(v)` and `epow(E,k,b,b)(v)`. Finally use the module identities

$$
c\cdot(d\cdot v)=(cd)\cdot v,
\qquad
(A-B)\cdot v=A\cdot v-B\cdot v,
\qquad
\sum_b c_b\cdot v=\left(\sum_b c_b\right)\cdot v
$$

to identify the two sides. The Lean proof performs these steps in the order: apply `HWDiag`, rewrite with D3, rewrite with the induction hypothesis, simplify all occurrences of the induction hypothesis, and then use the finite-sum scalar identity, subtraction of scalar multiples, and multiplication of scalars.
