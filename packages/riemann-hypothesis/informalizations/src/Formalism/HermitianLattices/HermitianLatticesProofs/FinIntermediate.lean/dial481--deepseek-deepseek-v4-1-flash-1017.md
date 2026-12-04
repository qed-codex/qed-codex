---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/FinIntermediate.lean"
declarations: ["Formalism.HermitianLatticesTheory.finIntermediate"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "66118f56278de196cb3ec88d4b08c95266548d9aa90b436fe0a2a1dd9a33db22", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works inside the namespace `Formalism.HermitianLatticesTheory`. It introduces no section variables, no local notation, and no new definitions, structures, classes, or instances. The only declaration is a theorem. The theorem uses the pre-existing proposition `Formalism.HermitianLatticesTheory.FinIntermediate` from the reference material. The type $W$ appearing in that proposition is required to lie in `Type` (universe $0$), not in a higher universe. The theorem itself is not marked noncomputable.

## D1. `Formalism.HermitianLatticesTheory.finIntermediate`

This is a theorem with no explicit arguments. Its statement is exactly the proposition `Formalism.HermitianLatticesTheory.FinIntermediate`.

Unfolding that proposition, the theorem says the following. Let $W$ be a type in `Type` equipped with an additive commutative group structure. Let $P$ and $Q$ be additive subgroups of $W$. Suppose:

1. $P \le Q$;
2. the additive quotient group $Q/P$ is finite, where $P$ is regarded as a subgroup of $Q$ via the inclusion $P \le Q$.

Then the set

$$
\{M \mid M \text{ is an additive subgroup of } W,\ P \le M \le Q\}
$$

is finite as a set of additive subgroups of $W$.

In the proof, one first fixes $W$, its additive commutative group structure, subgroups $P,Q$, the inequality $P\le Q$, and the finiteness of $Q/P$. Define a map $f$ from additive subgroups of $W$ to additive subgroups of $Q/P$ by sending a subgroup $M$ to the image in $Q/P$ of $M\cap Q$ under the quotient map $Q \to Q/P$. Since $Q/P$ is finite, the type of all additive subgroups of $Q/P$ is finite: the coercion from a subgroup to its underlying set is injective into the finite power set of $Q/P$, so `Finite.of_injective` applies.

The image under $f$ of the set of all subgroups of $W$ is therefore finite. To conclude that the subset

$$
S=\{M \mid P\le M\le Q\}
$$

is finite, it suffices to show that $f$ is injective on $S$. For any $M$ with $P\le M\le Q$, the preimage under the quotient map $Q\to Q/P$ of $f(M)$ is $M\cap Q$ together with the kernel $P$, hence is $(M\cap Q)+P$. Since $P\le M$, this sum is just $M\cap Q$. Since also $M\le Q$, we have $M\cap Q=M$. Thus the preimage of $f(M)$ recovers $M$ exactly.

Now if $M,N\in S$ and $f(M)=f(N)$, their preimages are equal, so $M=N$. Hence $f$ is injective on $S$. Because the image of $S$ under $f$ is finite and $f$ is injective on $S$, the set $S$ is finite. This is precisely the conclusion of `Formalism.HermitianLatticesTheory.finIntermediate`.
