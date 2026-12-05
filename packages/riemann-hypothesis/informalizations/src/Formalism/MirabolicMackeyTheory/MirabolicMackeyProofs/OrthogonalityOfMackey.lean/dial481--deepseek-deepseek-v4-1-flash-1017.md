---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/OrthogonalityOfMackey.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.orthogonality_of_mackey"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4ba2943959d137009cfb5f86d5752b15e8751e3fa8a8868cae5a43d4c2beb906", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module has no ambient variables or hypotheses stated outside its single theorem. It works in the namespace `Formalism.EigenvalueLevelCeiling` and opens the namespaces `Module`, `NumberField`, and `IsDedekindDomain`. The ring of integers of a number field $K$ is written $\mathcal O_K$.

All quantified types in the theorem are ordinary `Type`, not arbitrary higher universes. The theorem concerns:

- a field $K$ with additional assumptions `NumberField K` and `StarRing K`;
- an additive commutative group $Z$ with a $K$-module structure;
- a group $P$ with a finite-type assumption `Fintype P`;
- a subgroup $U \le P$, with a finite-type assumption `Fintype U`;
- a representation $\rho : P \to \operatorname{End}_K(Z)$;
- a function $\psi : P \to \mathcal O_K$.

No finite-dimensionality of $Z$ over $K$ is assumed, and no $\mathcal O_K$-module structure on $Z$ is assumed. There are no local notation declarations and no noncomputable definitions in this module. The single declaration is a theorem.

## D1. `Formalism.EigenvalueLevelCeiling.orthogonality_of_mackey`

The theorem proves the proposition `Formalism.EigenvalueLevelCeiling.OrthOfMackey`.

Explicitly, it states the following. Let $K$ be a field satisfying `NumberField K` and `StarRing K`. Let $Z$ be an additive commutative group with a $K$-module structure. Let $P$ be a group with `Fintype P`. Let $\rho$ be a $K$-linear representation of $P$ on $Z$. Let $U \le P$ be a subgroup with `Fintype U`, and let $\psi : P \to \mathcal O_K$ be a function satisfying `Formalism.EigenvalueLevelCeiling.IsMackey U ψ`.

Then for every $h \in P$ with $h \notin U$, and for every

$$
z \in \operatorname{eig}(\rho,U,\psi),
$$

one has

$$
\sum_{u\in U}
\big((\psi(u^{-1}) : \mathcal O_K) : K\big)
\cdot \rho(u)\big(\rho(h)(z)\big)
=0
$$

in $Z$. Here the sum is finite because $U$ is assumed finite, and the coefficient $\psi(u^{-1})\in \mathcal O_K$ is coerced into $K$ before acting on $Z$. The subspace $\operatorname{eig}(\rho,U,\psi)$ is the intersection, over all $u\in U$, of the kernels of

$$
\rho(u)-\psi(u)\cdot \mathrm{id}_Z.
$$

### Proof description

The proof begins by unfolding `OrthOfMackey` and introducing all parameters and hypotheses. From the hypothesis `IsMackey U ψ`, it extracts the multiplicativity of $\psi$ on $U$ and the separation property: since $h\notin U$, there exists $u_0\in U$ such that

$$
h^{-1}u_0h \in U
\quad\text{and}\quad
\psi(h^{-1}u_0h)\ne \psi(u_0).
$$

The first conjunct of `IsMackey`, namely $\psi(1)=1$, is not used.

Let

$$
S=\sum_{u\in U}
\big((\psi(u^{-1}) : \mathcal O_K) : K\big)
\cdot \rho(u)(\rho(h)(z)).
$$

Because $z\in \operatorname{eig}(\rho,U,\psi)$, membership in the intersection of kernels gives, for every $u\in U$,

$$
\rho(u)(z)=\big((\psi(u) : \mathcal O_K) : K\big)\cdot z.
$$

The proof then establishes two identities for the same auxiliary sum

$$
T=\sum_{u\in U}
\big((\psi(u^{-1}) : \mathcal O_K) : K\big)
\cdot \rho(u)(\rho(u_0)(\rho(h)(z))).
$$

First, reindexing the finite sum over $U$ by right multiplication by $u_0$ and using the multiplicativity of $\psi$ on $U$ gives

$$
T=\big((\psi(u_0) : \mathcal O_K) : K\big)\cdot S.
$$

The key point is that for $v=u u_0$,

$$
\psi(u^{-1})=\psi(u_0)\psi(v^{-1}),
$$

using the multiplicativity of $\psi$ on $U$, and $\rho(u)(\rho(u_0)(\rho(h)(z)))=\rho(v)(\rho(h)(z))$.

Second, using the relation

$$
\rho(u_0)(\rho(h)(z))
=
\rho(h)\big(\rho(h^{-1}u_0h)(z)\big),
$$

the eigenvector relation for $h^{-1}u_0h\in U$, and linearity of $\rho(u)$, one obtains

$$
T=\big((\psi(h^{-1}u_0h) : \mathcal O_K) : K\big)\cdot S.
$$

Subtracting the two identities for $T$ yields

$$
\left(
\big((\psi(u_0) : \mathcal O_K) : K\big)
-
\big((\psi(h^{-1}u_0h) : \mathcal O_K) : K\big)
\right)\cdot S
=0.
$$

The separation property gives $\psi(h^{-1}u_0h)\ne \psi(u_0)$ in $\mathcal O_K$; since the coercion $\mathcal O_K\to K$ is injective, the scalar in parentheses is nonzero in the field $K$. Therefore the scalar multiple of $S$ is zero only if $S=0$. This proves the required orthogonality relation.
