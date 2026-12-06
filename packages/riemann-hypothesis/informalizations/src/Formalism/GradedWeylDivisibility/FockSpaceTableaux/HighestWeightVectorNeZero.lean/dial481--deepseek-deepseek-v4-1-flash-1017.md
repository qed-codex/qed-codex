---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HighestWeightVectorNeZero.lean"
declarations: ["Formalism.GradedWeylDivisibility.highestWeightVectorNeZero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1107748d981ff4d542d900d987b7a0a0a86a4888a6bbd0d4fbc8c566b28c69a8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility` and opens `MvPolynomial`. There are no global section variables, no ambient hypotheses, and no local notation declared in the module. The only declaration is a theorem.

The theorem proves the proposition `Formalism.GradedWeylDivisibility.HWNe`. In that proposition the ring variable is quantified as a type in `Type` (Lean universe 0), together with `CommRing` and `Nontrivial` instances. Thus, at the level of this theorem, the ring is not an arbitrary-universe ring; it is universe-0. The referenced polynomial constructions may be universe-polymorphic, but this theorem uses their universe-0 specialization.

No definition in this module is marked noncomputable; the module contains only a proof.

## D1. `Formalism.GradedWeylDivisibility.highestWeightVectorNeZero`

This theorem has no explicit parameters. Its statement is exactly

`Formalism.GradedWeylDivisibility.HWNe`.

Expanded, this means: for every type $R$ in `Type` equipped with a commutative ring structure and a nontriviality hypothesis, for all natural numbers $r,n$, for every proof $h_n : n \le r$, and for every function $\nu : \mathrm{Fin}\,n \to \mathbb{N}$, the polynomial associated to $R,h_n,\nu$ by `Formalism.GradedWeylDivisibility.hw` in $\mathrm{MvPolynomial}(\mathrm{Fin}\,r \times \mathrm{Fin}\,n,R)$ is nonzero. There is no antitonicity or monotonicity hypothesis on $\nu$.

Proof outline. The proof argues by contradiction. It introduces the ring $R$ with its commutative-ring and nontriviality instances, the natural numbers $r,n$, the inequality $n \le r$, the function $\nu$, and assumes that the corresponding `hw` polynomial is equal to zero.

It then defines an evaluation homomorphism from polynomials in variables indexed by $\mathrm{Fin}\,r \times \mathrm{Fin}\,n$ to $R$, sending the variable indexed by $(i,j)$ to $1$ if the underlying natural values of $i$ and $j$ are equal, and to $0$ otherwise.

The key auxiliary claim is that for every natural number $s$ with $s \le r$ and $s \le n$, the evaluation of `Formalism.GradedWeylDivisibility.lpMinor` of size $s$ is $1$. Indeed, `lpMinor` is the determinant of the $s \times s$ matrix whose $(p,q)$-entry is the variable indexed by the two inclusions of $p$ and $q$ into $\mathrm{Fin}\,r$ and $\mathrm{Fin}\,n$. Under the chosen evaluation, this entry becomes $1$ exactly when $p=q$ and $0$ otherwise, so the evaluated matrix is the identity matrix on $\mathrm{Fin}\,s$. Evaluation commutes with determinants, and the determinant of the identity matrix is $1$. This proves the auxiliary claim.

Next, the proof applies the same evaluation homomorphism to both sides of the assumed equality `hw = 0`. By the definition of `hw`, it is a product over $s : \mathrm{Fin}\,n$ of powers of the corresponding `lpMinor` of size $s.\mathrm{val}+1$. The required inequalities $s.\mathrm{val}+1 \le r$ and $s.\mathrm{val}+1 \le n$ follow from $s.\mathrm{val} < n$ and $n \le r$. Evaluation commutes with finite products and powers. By the auxiliary claim, every `lpMinor` factor evaluates to $1$, so the whole left side evaluates to $1$. The right side evaluates to $0$. Hence the proof obtains $1=0$ in $R$, which contradicts the nontriviality of $R$. Therefore the assumed equality is impossible, and the `hw` polynomial is nonzero.
