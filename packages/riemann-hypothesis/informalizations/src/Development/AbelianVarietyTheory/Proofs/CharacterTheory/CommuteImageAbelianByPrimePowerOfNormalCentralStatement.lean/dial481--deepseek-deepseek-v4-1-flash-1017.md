---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CommuteImageAbelianByPrimePowerOfNormalCentralStatement.lean"
declarations: ["GlobalTheory.T.commute_image_abelianByPrimePower_of_normal_central"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4ca3feea5009d825f7541485695839183b54a14e4d8d9c516db34d811c113470", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains only one declaration, a theorem whose full name is `GlobalTheory.T.commute_image_abelianByPrimePower_of_normal_central`. The module opens the namespace `GlobalTheory.BI`, so names from that namespace can be used unqualified, but it introduces no local notation. There are no module-level variables or assumptions; all data and hypotheses are quantified inside the theorem.

The two type parameters $G$ and $M$ are required to lie in `Type` (that is, `Type 0`), not in arbitrary universes. The structures `Group G`, `Finite G`, and `Monoid M` are typeclass arguments. The declaration is a theorem, not a definition, and it is not marked noncomputable.

## D1. `GlobalTheory.T.commute_image_abelianByPrimePower_of_normal_central`

This is a theorem. Its parameters, in order, are:

- an explicit type $G : \text{Type}$;
- an implicit instance making $G$ a group;
- an implicit instance making $G$ finite;
- an explicit type $M : \text{Type}$;
- an implicit instance making $M$ a monoid;
- an explicit monoid homomorphism $\varphi : G \to M$;
- an explicit hypothesis `GlobalTheory.BI.AbByP G`;
- an explicit hypothesis saying: for every subgroup $B$ of $G$, if $B$ is normal and $\varphi$ is commutative on $B$, meaning
  

$$
\forall a,b \in B,\quad \varphi(a)\varphi(b)=\varphi(b)\varphi(a),
$$

  then every element of $B$ is sent by $\varphi$ into the centralizer of the image of $G$, i.e.
  

$$
\forall b \in B,\ \forall g \in G,\quad \varphi(b)\varphi(g)=\varphi(g)\varphi(b).
$$

The conclusion is that the image of $\varphi$ is abelian:

$$
\forall a,b \in G,\quad \varphi(a)\varphi(b)=\varphi(b)\varphi(a).
$$

The proof is a direct application of the earlier theorem `GlobalTheory.BI.commute_all`. The argument matches exactly the same quantified data: the group $G$, the monoid $M$, the homomorphism $\varphi$, the hypothesis `GlobalTheory.BI.AbByP G`, and the normal-central hypothesis. The proof either applies `GlobalTheory.BI.commute_all` directly or introduces the hypotheses and applies the same theorem, discharging the resulting assumptions by hypothesis. No other earlier result is used.
