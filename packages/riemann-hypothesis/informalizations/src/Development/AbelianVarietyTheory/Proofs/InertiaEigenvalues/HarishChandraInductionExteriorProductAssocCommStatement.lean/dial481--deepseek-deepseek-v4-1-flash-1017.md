---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionExteriorProductAssocCommStatement.lean"
declarations: ["GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "90c7f34a502d19d90e79199131000c060a6c1c037edae4a70794a9ecf9e88a01", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module introduces no definitions, structures, or classes; it contains one theorem. It opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and opens scoped `Classical`; the theorem itself only uses names from `GlobalTheory.GLq` and the complex numbers. The heartbeat limit is raised for the proof, with no mathematical effect.

For a natural number $d$, let

$$
G_d=\mathrm{Gn}(g,d)=\mathrm{GL}_d(\mathbb Z/g\mathbb Z).
$$

This is a type in `Type`, not a universe-polymorphic type. The theorem assumes, as an implicit typeclass argument, that $g$ is prime (`Fact g.Prime`). For $\chi:G_d\to\mathbb C$, the predicate `GlobalTheory.GLq.IsClass χ` means

$$
\chi(yxy^{-1})=\chi(x)\qquad\text{for all }x,y\in G_d.
$$

The operation `GlobalTheory.GLq.hc a b α β n` takes $a,b,n\in\mathbb N$, functions $\alpha:G_a\to\mathbb C$, $\beta:G_b\to\mathbb C$, and returns a function $G_n\to\mathbb C$, as in the reference material. In the theorem below, the constant function $1$ is the constant function with value $1$ on $G_0$.

## D1. `GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm`

This is a theorem in `Prop`. Its binders, in order, are:

- explicit $g:\mathbb N$;
- implicit typeclass assumption `Fact g.Prime`, i.e. $g$ is prime;
- explicit $a,b,c,n:\mathbb N$;
- explicit functions
  

$$
\alpha:G_a\to\mathbb C,\qquad \beta:G_b\to\mathbb C,\qquad \gamma:G_c\to\mathbb C;
$$

- explicit hypotheses `IsClass α`, `IsClass β`, `IsClass γ`.

Assume $\alpha,\beta,\gamma$ are class functions. Define the four assertions

$$
\begin{aligned}
A&=\Bigl(n=a+b+c\implies
 \mathrm{hc}\,(a+b)\,c\,\bigl(\mathrm{hc}\,a\,b\,\alpha\,\beta\,(a+b)\bigr)\,\gamma\,n\\
&\qquad\qquad\qquad\qquad =
 \mathrm{hc}\,a\,(b+c)\,\alpha\,\bigl(\mathrm{hc}\,b\,c\,\beta\,\gamma\,(b+c)\bigr)\,n
\Bigr),\\[2mm]
B&=\Bigl(n=a+b\implies
 \mathrm{hc}\,a\,b\,\alpha\,\beta\,n
 =
 \mathrm{hc}\,b\,a\,\beta\,\alpha\,n
\Bigr),\\[2mm]
C&=\Bigl(\mathrm{hc}\,0\,a\,1\,\alpha\,a=\alpha\Bigr),\\[1mm]
D&=\Bigl(\mathrm{hc}\,a\,0\,\alpha\,1\,a=\alpha\Bigr).
\end{aligned}
$$

The conclusion is the conjunction

$$
A\land\bigl(B\land(C\land D)\bigr).
$$

In $A$ and $B$, the equalities are equalities of functions $G_n\to\mathbb C$. In $C$ and $D$, the equalities are equalities of functions $G_a\to\mathbb C$. The last two identities do not involve $n$.

The proof is a direct application of `GlobalTheory.GLq.HcRing.main`. The theorem `GlobalTheory.GLq.HcRing.main` has the same hypotheses and the same conclusion, so the proof applies it to the given $g,a,b,c,n,\alpha,\beta,\gamma$, discharging the three class-function hypotheses by assumption. No other earlier results are used.
