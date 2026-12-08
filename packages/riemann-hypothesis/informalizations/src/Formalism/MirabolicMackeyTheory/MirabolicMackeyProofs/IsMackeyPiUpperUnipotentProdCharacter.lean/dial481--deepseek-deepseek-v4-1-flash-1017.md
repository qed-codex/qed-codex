---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/IsMackeyPiUpperUnipotentProdCharacter.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.isMackey_pi_upper_unipotent_prod_character"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5ad182255e9793911bde59f8044b69b0d8f157689f11ce33c06810a9a28336c8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.EigenvalueLevelCeiling`. It opens `Module`, `NumberField`, and `IsDedekindDomain`; inside the namespace it opens `Formalism.DivisionValues`. These opens supply notation and facts about rings of integers, general linear groups, additive characters, and the predicates used below. There are no module-level ambient variables: all data and hypotheses are parameters of the single theorem. The module contains no new definitions, structures, classes, or instances, and no declaration is marked noncomputable.

Throughout, `K` is a type in `Type` equipped with `Field K` and `NumberField K`, and $\mathfrak O_K$ denotes its ring of integers. The type `ι` is in `Type` and is finite with decidable equality. For each $v:\iota$, the type $k_v$ is in `Type`, is a field, and is finite. The natural number $n$ is fixed.

## D1. `Formalism.EigenvalueLevelCeiling.isMackey_pi_upper_unipotent_prod_character`

The theorem has the following explicit parameters and hypotheses, in order.

1. A type `K` with `Field K` and `NumberField K`.
2. A finite type `ι` with decidable equality.
3. A family of types $k_v$ indexed by $v:\iota$, each with `Field (k v)` and `Finite (k v)`.
4. A natural number `n`.
5. A family of additive characters
   

$$
\chi_v : k_v^+ \longrightarrow (\mathfrak O_K)^+,
$$

   indexed by $v:\iota$.
6. A proof `hχ` that for every $v:\iota$, the additive character $\chi_v$ is not the trivial character.
7. A family of subgroups
   

$$
P_v \le \operatorname{GL}_{n+1}(k_v),
$$

   indexed by $v:\iota$.
8. A family of subgroups $U_v \le P_v$, indexed by $v:\iota$.
9. A proof `hP` that for every $v:\iota$ and every invertible matrix $h\in \operatorname{GL}_{n+1}(k_v)$,
   

$$
h\in P_v \quad \Longleftrightarrow \quad \text{the matrix of }h\text{ satisfies } \texttt{IsMirab}.
$$

10. A proof `hU` that for every $v:\iota$ and every $h\in P_v$,
    

$$
h\in U_v \quad \Longleftrightarrow \quad \text{the underlying invertible matrix of }h\text{ satisfies } \texttt{IsUniU}.
$$

The conclusion concerns the dependent product group

$$
G=\prod_{v:\iota} P_v
$$

and its subgroup

$$
H=\prod_{v:\iota} U_v,
$$

where $H$ consists exactly of those families whose $v$-coordinate lies in $U_v$ for every $v:\iota$. Define a function

$$
\phi:G\longrightarrow \mathfrak O_K
$$

by

$$
\phi(h)=\prod_{v:\iota}\chi_v\!\left(\texttt{supd}\bigl(\text{the matrix of }h_v\bigr)\right),
$$

where $h_v\in P_v$ is the $v$-coordinate of $h$, regarded as an invertible matrix over $k_v$, and `supd` is the earlier function `Formalism.EigenvalueLevelCeiling.supd` from the reference material. The product is finite because $\iota$ is finite, and multiplication takes place in the ring of integers $\mathfrak O_K$.

The theorem states:

$$
\texttt{IsMackey}(H,\phi).
$$

Thus the product subgroup $H$ and the product character $\phi$ form a Mackey pair in the sense of `Formalism.EigenvalueLevelCeiling.IsMackey`.

The proof proceeds in two steps.

First, for each $v:\iota$, the theorem `Formalism.EigenvalueLevelCeiling.mirabolic_is_mackey`, whose statement is `MirabolicIsMackey`, is applied to the local data consisting of the field $k_v$, the ring $\mathfrak O_K$, the integer $n$, the additive character $\chi_v$, the nontriviality proof `hχ v`, the subgroup $P_v$, the subgroup $U_v$, and the two subgroup-identification proofs `hP v` and `hU v`. This produces, for each $v$, the local Mackey statement

$$
\texttt{IsMackey}\left(U_v,\; h\mapsto \chi_v\!\left(\texttt{supd}(\text{the matrix of }h)\right)\right).
$$

Second, the theorem `Formalism.EigenvalueLevelCeiling.mackey_product`, whose statement is `MackeyProd`, is applied to the finite index type $\iota$, the multiplicative monoid underlying $\mathfrak O_K$, the family of groups $P_v$, the family of subgroups $U_v$, the local characters just described, and the local Mackey proofs obtained in the first step. The statement `MackeyProd` says exactly that a finite product of Mackey subgroups with product character is again Mackey. Applying it gives

$$
\texttt{IsMackey}\left(\prod_{v:\iota}U_v,\; h\mapsto \prod_{v:\iota}\chi_v\!\left(\texttt{supd}(\text{the matrix of }h_v)\right)\right),
$$

which is precisely the claimed conclusion.
