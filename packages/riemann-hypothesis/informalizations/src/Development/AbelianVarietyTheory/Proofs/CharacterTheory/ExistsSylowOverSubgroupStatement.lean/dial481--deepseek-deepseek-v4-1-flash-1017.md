---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsSylowOverSubgroupStatement.lean"
declarations: ["GlobalTheory.T.exists_subgroup_ge_normalizing_not_dvd_relIndex"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "60cfd48f29d2d1d74af8b7c0873601becc39a43c3876e68f3c32942520e0807a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains a single theorem, with full name `GlobalTheory.T.exists_subgroup_ge_normalizing_not_dvd_relIndex`. There are no ambient variables declared outside the theorem: all data and hypotheses are quantified in its statement.

The quantified type `G` is a type in `Type` (not an arbitrary universe). It is equipped with a group structure and a finiteness assumption, both as typeclass arguments. The remaining parameters are a subgroup `C` of `G`, a natural number `p`, and an explicit hypothesis that `p` is prime. Thus the explicit parameters are `G`, `C`, `p`, and the proof that `p` is prime; the group and finiteness structures are instance arguments.

The declaration is a theorem, so there is no computability condition attached to it. The source also attaches an increased elaboration heartbeat option to the theorem; this has no mathematical content.

## D1. `GlobalTheory.T.exists_subgroup_ge_normalizing_not_dvd_relIndex`

For every type $G$ in `Type`, every group structure on $G$, every finite instance on $G$, every subgroup $C \le G$, every natural number $p$, and every proof that $p$ is prime, there exists a subgroup $H \le G$ such that:

1. $C \le H$.
2. For every $h \in H$ and every $c \in C$,
   

$$
h c h^{-1} \in C.
$$

3. For every $h \in H$, there exists a natural number $k$ such that
   

$$
h^{p^k} \in C.
$$

4. For every subgroup $N \le G$, if for every $g \in G$,
   

$$
g \in N \quad\Longleftrightarrow\quad \forall c \in C,\; g c g^{-1} \in C,
$$

   then $p$ does not divide the relative index of $H$ in $N$. In the source this relative index is denoted by `H.relIndex N`; when $H \le N$, it is the index $[N:H]$.

The proof uses the earlier theorem `GlobalTheory.exists_sylow_over_subgroup` directly, applied to the same group $G$, subgroup $C$, prime $p$, and primality proof. That theorem has exactly the same existential conclusion, so no further mathematical construction is needed. The alternatives in the source proof are all direct applications of this earlier theorem.
