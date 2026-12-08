---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionRestrictionIsClassFunctionStatement.lean"
declarations: ["GlobalTheory.T.harishChandra_induction_restriction_isClassFunction"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a8d8f5ab55daf0e613dc4db9ecbef09a9f4306b9e9182550657dcf3bc43ad2c6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module introduces no module-level variables, definitions, structures, or instances. The single declaration is a theorem placed in the root namespace with full name `GlobalTheory.T.harishChandra_induction_restriction_isClassFunction`.

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and uses `open scoped Classical`. No new notation is introduced. The theorem is a proposition and is not marked noncomputable.

Throughout, $\mathbb N$ denotes the natural numbers and $\mathbb C$ the complex numbers. For natural numbers $g,k$, the type `GlobalTheory.GLq.Gn g k` is an ordinary type in `Type`; the theorem applies `IsClass` only to functions defined on such types. The declarations `GlobalTheory.GLq.Gn`, `GlobalTheory.GLq.IsClass`, `GlobalTheory.GLq.hcT`, and `GlobalTheory.GLq.res` are used as in the reference material.

## D1. `GlobalTheory.T.harishChandra_induction_restriction_isClassFunction`

The theorem states the following.

For every natural number $g$, with an instance asserting that $g$ is prime, and for all natural numbers $a,b,n$, if $n=a+b$, then the following conjunction holds.

1. For every function
   

$$
\Phi : \operatorname{Gn}(g,a) \to \operatorname{Gn}(g,b) \to \mathbb C,
$$

   the function on $\operatorname{Gn}(g,n)$ defined by
   

$$
x \mapsto \operatorname{hcT}(a,b,\Phi,n)(x)
$$

   is a class function, i.e.
   

$$
\operatorname{IsClass}\bigl(\operatorname{hcT}(a,b,\Phi,n)\bigr)
$$

   holds.

2. For every function
   

$$
\chi : \operatorname{Gn}(g,n) \to \mathbb C
$$

   satisfying $\operatorname{IsClass}(\chi)$, both of the following hold:
   - For every $h \in \operatorname{Gn}(g,a)$, the function
     

$$
\operatorname{Gn}(g,b) \to \mathbb C,\qquad y \mapsto \operatorname{res}(a,b,\chi,h)(y)
$$

     is a class function, i.e.
     

$$
\operatorname{IsClass}\bigl(\operatorname{res}(a,b,\chi,h)\bigr)
$$

     holds.
   - For every $h \in \operatorname{Gn}(g,b)$, the function
     

$$
\operatorname{Gn}(g,a) \to \mathbb C,\qquad x \mapsto \operatorname{res}(a,b,\chi,x)(h)
$$

     is a class function, i.e.
     

$$
\operatorname{IsClass}\bigl(x \mapsto \operatorname{res}(a,b,\chi,x)(h)\bigr)
$$

     holds.

The proof is a direct application of the earlier theorem
`GlobalTheory.GLq.HcClass.hc_class`, using the same parameters $g,a,b,n$ and the same hypothesis $n=a+b$. No further mathematical results are used: after introducing the quantified variables and the equality hypothesis as needed, the goal is exactly the conclusion of `GlobalTheory.GLq.HcClass.hc_class`.
