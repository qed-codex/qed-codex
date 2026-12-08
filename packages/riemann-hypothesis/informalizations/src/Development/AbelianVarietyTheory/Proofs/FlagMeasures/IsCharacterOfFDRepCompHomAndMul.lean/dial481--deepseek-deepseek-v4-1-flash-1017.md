---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/IsCharacterOfFDRepCompHomAndMul.lean"
declarations: ["GlobalTheory.GLm.isChar_comp_hom", "GlobalTheory.GLm.isChar_mul_fun", "GlobalTheory.GLm.isChar_comp_hom_and_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d16e604fae7f6dd294bd7cd0d9ebb05fa126512493fa9fb16823ec2cd98d239e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is contained in the namespace `GlobalTheory.GLm`. It opens the namespaces `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, and `GlobalTheory.GLm`, and it has `open scoped Classical` in force. The module declares only theorems; it contains no definitions, structures, classes, or instances, and nothing is marked noncomputable.

No ambient variables or hypotheses are fixed once for all. Each theorem introduces its own groups and functions. Whenever a group type occurs in these declarations, it is a type in Lean’s `Type` (that is, `Type 0`), not a type in an arbitrary universe. The predicate `IsChar` is the one from `GlobalTheory.GLq`, used exactly as in the reference material.

## D1. `GlobalTheory.GLm.isChar_comp_hom`

Let $G$ and $M$ be types in `Type` (Type 0), each equipped with a group structure. The group structures are typeclass-implicit parameters. Let $\pi\colon G\to M$ be a group homomorphism, let $\chi\colon M\to\mathbb C$ be a function, and let $h$ be a proof that $\chi$ is a character in the sense of `IsChar`. The parameters $\pi$, $\chi$, and $h$ are explicit; the types $G$ and $M$ are implicit.

The theorem states that if $\chi$ is a character on $M$, then the composite function

$$
x\mapsto \chi(\pi(x))
$$

is a character on $G$. In symbols, from `IsChar χ` it concludes `IsChar (fun x => χ (π x))`.

In the proof, the hypothesis `IsChar χ` is unpacked to obtain a finite-dimensional complex representation $V$ of $M$ whose character is $\chi$. The representation homomorphism of $V$ is then precomposed with $\pi$, producing a representation of $G$ via `FDRep.of`. For each $x\in G$, the character of this new representation at $x$ is the character of $V$ at $\pi(x)$, which equals $\chi(\pi(x))$ by the character identity supplied by the witness for $V$. Thus the composed function is a character.

## D2. `GlobalTheory.GLm.isChar_mul_fun`

Let $G$ be a type in `Type` (Type 0) equipped with a group structure; the group structure is typeclass-implicit, while $G$ itself is implicit. Let $\alpha,\beta\colon G\to\mathbb C$ be functions, and let $h_\alpha$ and $h_\beta$ be proofs that $\alpha$ and $\beta$, respectively, are characters in the sense of `IsChar`. The functions $\alpha,\beta$ and the hypotheses $h_\alpha,h_\beta$ are explicit.

The theorem states that the pointwise product function

$$
x\mapsto \alpha(x)\beta(x)
$$

is again a character. In symbols, from `IsChar α` and `IsChar β` it concludes `IsChar (fun x => α x * β x)`.

In the proof, the two character hypotheses are unpacked to obtain finite-dimensional complex representations $V$ and $W$ of $G$, with characters $\alpha$ and $\beta$, respectively. The proof then takes the tensor product object `tensorObj V W` of these representations. The character formula `FDRep.char_tensor` says that the character of this tensor product at an element $x$ is the product of the characters of $V$ and $W$ at $x$. After applying this formula and the pointwise multiplication rule `Pi.mul_apply`, the proof rewrites the two factors using the character identities for $V$ and $W$, obtaining $\alpha(x)\beta(x)$. Hence the pointwise product is a character.

## D3. `GlobalTheory.GLm.isChar_comp_hom_and_mul`

This theorem has no top-level parameters. Its statement is the conjunction of the two universal statements established in D1 and D2.

The first conjunct states:
For every pair of types $G$ and $M$ in `Type` (Type 0), every group structure on each of them, every group homomorphism $\pi\colon G\to M$, every function $\chi\colon M\to\mathbb C$, and every proof that $\chi$ is a character, the function $x\mapsto \chi(\pi(x))$ is a character. Here the universal binders for $G$ and $M$ are explicit in the proposition, the group structures are typeclass-implicit, and $\pi,\chi$, and the character hypothesis are explicit.

The second conjunct states:
For every type $G$ in `Type` (Type 0), every group structure on $G$, every pair of functions $\alpha,\beta\colon G\to\mathbb C$, and every pair of proofs that $\alpha$ and $\beta$ are characters, the pointwise product $x\mapsto \alpha(x)\beta(x)$ is a character. Here the universal binder for $G$ is explicit in the proposition, the group structure is typeclass-implicit, and $\alpha,\beta$, and the two character hypotheses are explicit.

The proof is the pair consisting of D1 for the first conjunct and D2 for the second conjunct. In order, it applies `isChar_comp_hom` to establish the first universal statement, then applies `isChar_mul_fun` to establish the second universal statement, and combines them into the asserted conjunction.
