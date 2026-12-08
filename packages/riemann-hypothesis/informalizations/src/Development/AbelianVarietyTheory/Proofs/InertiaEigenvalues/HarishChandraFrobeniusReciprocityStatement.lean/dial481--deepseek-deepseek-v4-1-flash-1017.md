---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraFrobeniusReciprocityStatement.lean"
declarations: ["GlobalTheory.T.harishChandra_frobenius_reciprocity"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6da0937e1395e7c196fb4fa883d117150859655b31e9461cfb978ac78ac6932f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works with the complex numbers $\mathbb C$ and the types `GlobalTheory.GLq.Gn g n`, which lie in `Type`. It opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and enables scoped `Classical`. The single theorem is declared at the root with full name `GlobalTheory.T.harishChandra_frobenius_reciprocity`. Its elaboration uses an increased heartbeat limit, which has no mathematical content. All variables are quantified in the theorem itself; there are no ambient variables.

The theorem refers to `GlobalTheory.GLq.IsClass`, `GlobalTheory.GLq.ip`, `GlobalTheory.GLq.hcT`, and `GlobalTheory.GLq.res` as supplied in the reference material.

## D1. `GlobalTheory.T.harishChandra_frobenius_reciprocity`

For every natural number $g$, with an instance hypothesis that $g$ is prime, and for all natural numbers $a,b,n$ satisfying

$$
n=a+b,
$$

for every function

$$
\chi : \mathrm{Gn}(g,n)\to \mathbb C
$$

and every function

$$
\Phi : \mathrm{Gn}(g,a)\to \mathrm{Gn}(g,b)\to \mathbb C,
$$

if $\chi$ satisfies `GlobalTheory.GLq.IsClass`, then

$$
\operatorname{ip}_{\mathrm{Gn}(g,n)}\bigl(\chi,\ \operatorname{hcT}(a,b,\Phi,n)\bigr)
=
\operatorname{ip}_{\mathrm{Gn}(g,a)\times \mathrm{Gn}(g,b)}
\bigl(\lambda p.\ \operatorname{res}(a,b,\chi)(p_1,p_2),\ \lambda p.\ \Phi(p_1,p_2)\bigr).
$$

Here the first inner product is on the group $\mathrm{Gn}(g,n)$, while the second is on the product group $\mathrm{Gn}(g,a)\times \mathrm{Gn}(g,b)$. The parameters are, in order: the explicit natural number $g$; the instance hypothesis that $g$ is prime; the explicit natural numbers $a,b,n$; the explicit hypothesis $n=a+b$; the explicit function $\chi$; the explicit function $\Phi$; and the explicit hypothesis that $\chi$ is a class function.

The proof uses the earlier theorem `GlobalTheory.GLq.FrobRecHC.hcT_adjoint`. The proof block first tries to close the goal directly by applying that theorem with all arguments explicit; this succeeds because `GlobalTheory.GLq.FrobRecHC.hcT_adjoint` has the same quantified statement. As fallbacks, the proof also tries an unannotated exact application of the same theorem, and then a branch that introduces all quantified variables and assumptions, applies `GlobalTheory.GLq.FrobRecHC.hcT_adjoint`, and discharges the resulting goals using the local assumptions. Since the proof tries these alternatives in order, the first successful direct application is the one actually used. No other earlier results are invoked.
