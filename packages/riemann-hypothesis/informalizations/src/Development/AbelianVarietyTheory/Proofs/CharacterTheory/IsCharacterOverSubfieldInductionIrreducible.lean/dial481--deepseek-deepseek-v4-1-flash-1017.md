---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldInductionIrreducible.lean"
declarations: ["GlobalTheory.BI.isChar_induction"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0c702e50f16742afcdb370c128ce2f7b0741370d0df2277ee06bc83d6a000ec6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens `GlobalTheory.BI` and works inside the namespace `GlobalTheory.BI`. It introduces no local notation and no definitions; its sole declaration is a theorem. The theorem is declared with root-qualified name `_root_.GlobalTheory.BI.isChar_induction`, corresponding to the listed name `GlobalTheory.BI.isChar_induction`.

All type parameters $K,L,G$ are required to lie in `Type`, i.e. the first universe, not in an arbitrary universe. The assumptions are that $K$ and $L$ are fields, $L$ is a $K$-algebra, both $K$ and $L$ have characteristic zero, and $G$ is a finite group. The function space $G \to L$ is used with its pointwise zero and pointwise addition. Natural numbers are cast into $L$ through the algebra structure.

## D1. `GlobalTheory.BI.isChar_induction`

Let $K$ and $L$ be fields in `Type`, let $L$ be a $K$-algebra, and assume $K$ and $L$ both have characteristic zero. Let $G$ be a finite group in `Type`. Let

$$
Q : (G \to L) \to \mathrm{Prop}
$$

be a predicate on functions $G \to L$. Assume:

1. $Q(0)$, where $0$ is the zero function $G \to L$.
2. For all $\varphi,c : G \to L$, if `IsIrrChar K L φ` holds, `IsChar K L c` holds, and $Q(c)$ holds, then $Q(\varphi+c)$ holds. Here $\varphi+c$ is pointwise addition.

Then for every $a : G \to L$, if `IsChar K L a` holds, then $Q(a)$ holds.

In the Lean binder order, the explicit parameters are $K,L,G,Q$, the hypothesis $Q(0)$, the step hypothesis, the final function $a$, and the final character hypothesis. The field structures, algebra structure, characteristic-zero assumptions, group structure, and finiteness assumption are instance-implicit arguments.

### Proof description

The proof first records two auxiliary facts about values at the identity element of $G$.

First, for any `IsChar K L a`, there is a natural number $n$ such that $a(1)=n$, with $n$ viewed in $L$ via the natural cast. This follows by unfolding `IsChar`: $a$ comes from a representation on $\mathrm{Fin}(n) \to K$, whose character at the identity is its dimension $n$. Applying the algebra map $K \to L$ gives the cast of $n$ into $L$.

Second, for any `IsIrrChar K L φ`, there is a positive natural number $m$ such that $\varphi(1)=m$. Again the identity value is the dimension of the underlying representation. Positivity is shown as follows: if the dimension were $0$, the representation space $\mathrm{Fin}(0) \to K$ would be a subsingleton, so the lattice of subrepresentations would also be a subsingleton, contradicting the nontriviality/simple-order condition contained in irreducibility. Hence $m>0$.

The main argument is a strong induction on the natural number $n=a(1)$. The induction statement is: for every natural $n$, every function $a : G \to L$ that is a character and satisfies $a(1)=n$ satisfies $Q(a)$.

For a fixed $n$, take $a$ with `IsChar K L a` and $a(1)=n$. If $a=0$, the conclusion is exactly the hypothesis $Q(0)$. If $a\neq 0$, use `GlobalTheory.BI.exists_irrChar_add` to write

$$
a = \varphi + c,
$$

where `IsIrrChar K L φ` and `IsChar K L c`. From the second auxiliary fact, choose $m>0$ with $\varphi(1)=m$. From the first auxiliary fact, choose $k$ with $c(1)=k$. Since $a(1)=n$ and $a=\varphi+c$, comparing identity values gives $n=m+k$ in $L$, hence $n=m+k$ as natural numbers. Because $m>0$, we have $k<n$. Therefore the strong induction hypothesis applies to $c$, giving $Q(c)$. The step hypothesis applied to $\varphi$ and $c$ then gives $Q(\varphi+c)$, i.e. $Q(a)$.

Finally, for an arbitrary $a$ with `IsChar K L a`, the first auxiliary fact provides $n$ with $a(1)=n$, and the strong induction result gives $Q(a)$.
