---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/InducedClassFunctionFromSubgroupEqFinsumCosetsStatement.lean"
declarations: ["GlobalTheory.T.inducedClassFunctionFromSubgroup_eq_finsum_cosets"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "294fcb445f540f37f0feb95015085cd5ddb0cd975a4f3a46549f94202bae5ad8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so the unqualified names `ind` and `ext0` in the statement refer to `GlobalTheory.BI.ind` and `GlobalTheory.BI.ext0`.

There are no ambient variables declared outside the theorem. The theorem is placed in the namespace `GlobalTheory.T` under the full name `GlobalTheory.T.inducedClassFunctionFromSubgroup_eq_finsum_cosets`. The types $L$ and $G$ occurring in the statement both lie in `Type`; they are not universe-polymorphic. The field $L$ is assumed to have characteristic zero. The group $G$ is assumed finite. The module sets a local `maxHeartbeats` option for this theorem only; this has no mathematical content. No definitions in the module are noncomputable, and the only declaration is a theorem.

## D1. `GlobalTheory.T.inducedClassFunctionFromSubgroup_eq_finsum_cosets`

The theorem states the following.

Let $L$ be a type in `Type` equipped with a field structure and a `CharZero L` instance. Let $G$ be a type in `Type` equipped with a group structure and a `Finite G` instance. Let $H$ be a subgroup of $G$, and let $\psi : H \to L$ be a function on the underlying subtype of $H$. Assume that $\psi$ is invariant under conjugation by elements of $H$:

$$
\forall h,x\in H,\quad \psi(x^{-1} h x)=\psi(h).
$$

Then for every $g\in G$,

$$
\operatorname{ind}_H^G \psi(g)
=
\sum_{q\in G/H}^{\mathrm{fin}}
\operatorname{ext0}_H \psi\bigl(r_q^{-1} g r_q\bigr),
$$

where:

- $\operatorname{ind}_H^G \psi$ is the function `GlobalTheory.BI.ind H ψ`;
- $\operatorname{ext0}_H \psi$ is the function `GlobalTheory.BI.ext0 H ψ`;
- $G/H$ denotes the quotient type $G \mathbin{⧸} H$;
- $r_q$ denotes the chosen representative `Quotient.out q` of the quotient class $q$;
- the sum is the finite sum `∑ᶠ q : G ⧸ H, ...`.

In terms of parameters and assumptions, in order: $L$ is explicit and lies in `Type`; `Field L` and `CharZero L` are typeclass assumptions; $G$ is explicit and lies in `Type`; `Group G` and `Finite G` are typeclass assumptions; $H : \operatorname{Subgroup} G$ is explicit; $\psi : H \to L$ is explicit; the conjugation-invariance hypothesis is an explicit premise; and $g : G$ is explicitly universally quantified in the conclusion.

Proof: the theorem is a direct restatement of `GlobalTheory.BI.ind_eq_finsum_cosets`. The proof applies that earlier theorem with the same $L$, characteristic-zero field instance, $G$, group and finiteness instances, subgroup $H$, function $\psi$, and the given conjugation-invariance hypothesis. After introducing $g$, the goal is exactly the conclusion supplied by `GlobalTheory.BI.ind_eq_finsum_cosets`. The proof uses no other earlier results; the source presents the proof as an exact application of `GlobalTheory.BI.ind_eq_finsum_cosets`, or, alternatively, as introducing the variables and applying that theorem with the hypotheses discharged by assumption.
