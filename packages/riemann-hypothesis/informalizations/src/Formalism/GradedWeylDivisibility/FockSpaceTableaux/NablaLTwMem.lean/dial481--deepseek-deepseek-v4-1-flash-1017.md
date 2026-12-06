---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/NablaLTwMem.lean"
declarations: ["Formalism.GradedWeylDivisibility.nabla_twist_mem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b4a7d14e14e17696587bd604973695a05b9800aa0ede7f4fd1b6d2f056860923", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the `MvPolynomial` namespace and works in the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or assumptions outside the single declaration. The only declaration is a theorem, so there are no noncomputable definitions in this module.

In the expanded statement of the theorem, the commutative ring $R$ and the field $K$ are both required to lie in `Type` (universe $0$), not in arbitrary universes. The field $K$ is equipped with an `Algebra R K` structure. The polynomial variables are indexed by $\operatorname{Fin}(m+1)\times \operatorname{Fin}(m+1)$.

## D1. `Formalism.GradedWeylDivisibility.nabla_twist_mem`

The theorem is a proof of the proposition `NablaLTwMem`. Spelled out, it states the following.

For every commutative ring $R$ and field $K$ with an $R$-algebra structure, both in `Type`, for every natural number $m$, every integer-valued function

$$
\lambda : \operatorname{Fin}(m+1)\to \mathbb Z,
$$

every matrix

$$
g : \operatorname{Matrix}(\operatorname{Fin}(m+1),\operatorname{Fin}(m+1),K),
$$

if $\det(g)$ is a unit of $K$, then for every polynomial

$$
F\in K[x_{i,j}\mid i,j\in \operatorname{Fin}(m+1)],
$$

the following two statements are equivalent:

1. $F$ belongs to `nablaLTw R K m λ g`.

2. Let $c=\lambda(\operatorname{Fin.last}(m))$, let

$$
\nu(t)=(\lambda(t)-c).\mathrm{toNat}\qquad (t\in \operatorname{Fin}(m+1)),
$$

and let

$$
M=\operatorname{map}(\operatorname{mapAlgHom}(\operatorname{Algebra.ofId} R K))(\texttt{dualWeyl } R\ (m+1)\ (m+1)\ \nu)
$$

be the $R$-submodule of $K[x_{i,j}]$ obtained by base extension from $R$ to $K$ of `dualWeyl R (m+1) (m+1) ν`. Then

$$
\det(g)^{c}\cdot \texttt{rowAct } K\ g\ F \in M.
$$

Equivalently, by the definition of `nablaLTw`, the submodule `nablaLTw R K m λ g` is the image under multiplication by $\det(g)^{-c}$ of `nablaL R K (m+1) (m+1) ν g`, and `nablaL R K (m+1) (m+1) ν g` is the preimage under `rowAct K g` of the base-changed submodule $M$. Thus the theorem asserts precisely the cancellation of the nonzero scalar twist:

$$
F\in \det(g)^{-c}\cdot A^{-1}(M)
\quad\Longleftrightarrow\quad
\det(g)^{c}\cdot A(F)\in M,
$$

where $A=\texttt{rowAct } K\ g$.

### Proof

Introduce arbitrary $R,K$, the algebra structure, $m$, $\lambda$, $g$, the hypothesis that $\det(g)$ is a unit, and $F$. Since $K$ is a field, the unit hypothesis gives

$$
d:=\det(g)\neq 0.
$$

Let $c=\lambda(\operatorname{Fin.last}(m))$ and let $M$ be the base-changed `dualWeyl` submodule as above. Unfolding `nablaLTw` and `nablaL` reduces the goal to the equivalence

$$
F\in d^{-c}\cdot A^{-1}(M)
\quad\Longleftrightarrow\quad
d^{c}\cdot A(F)\in M,
$$

where $A=\texttt{rowAct } K\ g$. The proof proceeds by rewriting membership in the image submodule using `Submodule.mem_map`.

For the forward implication, suppose $F=d^{-c}\cdot G$ for some $G\in A^{-1}(M)$. The latter means $A(G)\in M$. Using $K$-linearity of $A$, one computes

$$
d^{c}\cdot A(F)
=d^{c}\cdot A(d^{-c}\cdot G)
=d^{c}\cdot\bigl(d^{-c}\cdot A(G)\bigr)
=(d^{c}d^{-c})\cdot A(G).
$$

Since $d\neq 0$, the integer-power addition law for `zpow` gives $d^{c}d^{-c}=d^{c-c}=1$, so the expression equals $A(G)$. Hence $d^{c}\cdot A(F)\in M$.

For the reverse implication, suppose $d^{c}\cdot A(F)\in M$. Take the candidate preimage $G=d^{c}\cdot F$. First,

$$
A(G)=A(d^{c}\cdot F)=d^{c}\cdot A(F)\in M,
$$

so $G\in A^{-1}(M)$. Second,

$$
d^{-c}\cdot G
=d^{-c}\cdot(d^{c}\cdot F)
=(d^{-c}d^{c})\cdot F
=F,
$$

again using $d\neq 0$ and the integer-power addition law. Therefore $F\in d^{-c}\cdot A^{-1}(M)$.

The proof uses only basic facts about submodule images and preimages (`Submodule.mem_map`, `Submodule.mem_comap`), the linearity of `rowAct` under scalar multiplication (`map_smul`), associativity of scalar multiplication (`smul_smul`), and cancellation for integer powers of a nonzero element (`zpow_add₀`, `zpow_zero`, `one_smul`). No further substantial earlier theorem is used.
