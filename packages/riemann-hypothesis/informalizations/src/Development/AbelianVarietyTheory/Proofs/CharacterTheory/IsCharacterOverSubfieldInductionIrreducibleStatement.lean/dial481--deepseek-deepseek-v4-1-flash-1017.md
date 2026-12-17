---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldInductionIrreducibleStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This note establishes an induction principle for characters of finite groups over a subfield. The central idea is that, in characteristic zero, every finite-dimensional representation of a finite group decomposes into irreducible constituents, so a property that is preserved when adding one irreducible character at a time propagates from the zero character to every character.

Let $K$ and $L$ be fields of characteristic zero, and suppose $L$ is equipped with a $K$-algebra structure; write $\iota:K\to L$ for the algebra map. Let $G$ be a finite group. A function $f:G\to L$ is called a $K$-character with values in $L$ if there exist an integer $n\ge 0$ and a finite-dimensional $K$-linear representation $\rho$ of $G$ on $K^n$ such that
$$f(g)=\iota\bigl(\operatorname{tr}\rho(g)\bigr)$$
for every $g\in G$. It is called an irreducible $K$-character if the representation $\rho$ can be chosen irreducible. The zero function is a $K$-character, coming from the zero-dimensional representation.

<!-- lean: GlobalTheory.T.isCharacterOverSubfield_induction_irreducible -->
The theorem states the following. Let $Q$ be a property of functions $G\to L$. Suppose:

1. $Q(\mathbf{0})$ holds, where $\mathbf{0}:G\to L$ is the identically zero function.
2. For every irreducible $K$-character $\eta:G\to L$ and every $K$-character $c:G\to L$, if $Q(c)$ holds, then $Q(\eta+c)$ holds.

Then $Q(a)$ holds for every $K$-character $a:G\to L$.

Proof. Let $a$ be a $K$-character, realized by a finite-dimensional $K$-linear representation $\rho$ of $G$ on a vector space $V\cong K^n$. Since $G$ is finite and $K$ has characteristic zero, the order of $G$ is invertible in $K$. By Maschke’s theorem, a finite-dimensional representation of a finite group over a field whose characteristic does not divide the group order is completely reducible. Hence $V$ decomposes as a direct sum of irreducible $K[G]$-submodules $V_1,\dots,V_m$. For each $i$, let $\varphi_i$ be the $L$-valued character of the subrepresentation on $V_i$. Then each $\varphi_i$ is an irreducible $K$-character and
$$a=\varphi_1+\cdots+\varphi_m.$$
If $m=0$, then $a=\mathbf{0}$ and the claim follows from the first hypothesis.

Otherwise, set $s_j=\varphi_1+\cdots+\varphi_j$ for $0\le j\le m$, with $s_0=\mathbf{0}$. We prove by induction on $j$ that $Q(s_j)$ holds. The case $j=0$ is the first hypothesis. For $j\ge 1$, the function $s_{j-1}$ is a $K$-character, since it is the character of the direct sum $V_1\oplus\cdots\oplus V_{j-1}$ (or of the zero representation when $j=1$). The function $\varphi_j$ is an irreducible $K$-character. By the induction hypothesis $Q(s_{j-1})$ holds, so the closure hypothesis gives $Q(\varphi_j+s_{j-1})=Q(s_j)$. Taking $j=m$ yields $Q(s_m)=Q(a)$, as required.
