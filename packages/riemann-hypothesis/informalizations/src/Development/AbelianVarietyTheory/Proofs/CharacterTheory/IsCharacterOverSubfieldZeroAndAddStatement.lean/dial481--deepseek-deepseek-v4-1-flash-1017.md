---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldZeroAndAddStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that, for fields $K$ and $L$ with $L$ a $K$-algebra, characters of finite-dimensional $K$-linear representations of a group $G$ are closed under the zero function and pointwise addition. The key idea is that the zero character comes from the zero-dimensional representation, while the sum of two characters comes from the block-diagonal direct sum of their representations; the trace of a block-diagonal operator is the sum of the traces.

Let $\iota:K\to L$ be the algebra structure map. For a group $G$, a function $\chi:G\to L$ is called a character over $K$ if there exist $n\in\mathbb N$ and a representation $\rho:G\to\operatorname{GL}_n(K)$ such that $\chi(g)=\iota(\operatorname{tr}\rho(g))$ for every $g\in G$. Here $n$ may be $0$, and $\operatorname{tr}$ is the trace of the linear operator $\rho(g)$ on $K^n$.

*Lemma (Direct sums of characters of representations).* Let $\rho:G\to\operatorname{GL}_m(K)$ and $\sigma:G\to\operatorname{GL}_n(K)$ be finite-dimensional $K$-linear representations. Define the block-diagonal representation $\rho\oplus\sigma$ on $K^m\oplus K^n$, identified with $K^{m+n}$, by $(\rho\oplus\sigma)(g)(x,y)=(\rho(g)x,\sigma(g)y)$. Then its character satisfies $\operatorname{tr}((\rho\oplus\sigma)(g))=\operatorname{tr}(\rho(g))+\operatorname{tr}(\sigma(g))$ for every $g\in G$.

Proof. In bases of the two summands, the matrix of $(\rho\oplus\sigma)(g)$ is block diagonal with blocks the matrices of $\rho(g)$ and $\sigma(g)$. The trace of a block-diagonal matrix is the sum of the traces of its blocks. The construction is a representation because block multiplication respects the group action on each summand. $\square$

<!-- lean: GlobalTheory.T.isCharacterOverSubfield_zero_and_add -->
**Theorem (Zero and addition for characters over a subfield).** Let $K$ and $L$ be fields, let $L$ be a $K$-algebra, and let $G$ be any group. The zero function $G\to L$ is a character over $K$. Moreover, if $\chi:G\to L$ and $\psi:G\to L$ are characters over $K$, then their pointwise sum $\chi+\psi$ is a character over $K$.

Proof. For the zero function, take the zero-dimensional representation $n=0$. Its character is the constant function $0_K$, because the trace on the zero-dimensional space is $0_K$. Since $\iota$ preserves zero, $\iota(0_K)=0_L$, so the zero function $z(g)=0_L$ is a character over $K$.

Now let $\chi$ and $\psi$ be characters over $K$. Choose representations $\rho$ on $K^m$ and $\sigma$ on $K^n$ such that $\chi(g)=\iota(\operatorname{tr}\rho(g))$ and $\psi(g)=\iota(\operatorname{tr}\sigma(g))$ for all $g\in G$. Let $\tau=\rho\oplus\sigma$ be the block-diagonal representation on $K^{m+n}$, as in the lemma. Then $(\chi+\psi)(g)=\chi(g)+\psi(g)=\iota(\operatorname{tr}\rho(g))+\iota(\operatorname{tr}\sigma(g))=\iota(\operatorname{tr}\rho(g)+\operatorname{tr}\sigma(g))=\iota(\operatorname{tr}\tau(g))$, where the middle equality uses that $\iota$ is a ring homomorphism and the last equality uses the lemma. Hence $\chi+\psi$ is a character over $K$ with witness $\tau$. $\square$
