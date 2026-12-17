---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/IsCharacterOfFDRepCompHomAndMul.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

A finite-dimensional complex representation of a group $G$ is a group homomorphism $\rho:G\to GL(V)$ with $V$ finite-dimensional over $\mathbb{C}$. Its character is the complex-valued function $x\mapsto \operatorname{tr}(\rho(x))$. A function $G\to\mathbb{C}$ is called a character if it coincides with the character of at least one finite-dimensional complex representation of $G$.

The main results of this module show that characters are closed under two basic operations: precomposition with a group homomorphism, and pointwise multiplication. The central idea is representation-theoretic: precomposition corresponds to pulling back a representation along a group homomorphism, while pointwise multiplication corresponds to taking the tensor product of two representations.

<!-- lean: GlobalTheory.GLm.isChar_comp_hom -->
**Proposition (Precomposition by a homomorphism).** Let $G$ and $M$ be groups, let $\pi:G\to M$ be a group homomorphism, and let $\chi:M\to\mathbb{C}$ be a character. Then the function $x\mapsto \chi(\pi(x))$ is a character on $G$.

**Proof.** Since $\chi$ is a character, choose a finite-dimensional complex representation $\rho:M\to GL(V)$ whose character is $\chi$. Then the composition $\rho\circ\pi$, which applies $\pi$ first and then $\rho$, is a representation of $G$ on the same finite-dimensional complex vector space $V$. It is a group homomorphism because both $\pi$ and $\rho$ are group homomorphisms. Its character at $x\in G$ is

$$
\operatorname{tr}(\rho(\pi(x)))=\chi(\pi(x)).
$$

Hence $x\mapsto \chi(\pi(x))$ is the character of a finite-dimensional complex representation of $G$.

<!-- lean: GlobalTheory.GLm.isChar_mul_fun -->
**Proposition (Pointwise multiplication).** Let $G$ be a group and let $\alpha,\beta:G\to\mathbb{C}$ be characters. Then the function $x\mapsto \alpha(x)\beta(x)$ is a character on $G$.

**Proof.** Choose finite-dimensional complex representations $\rho:G\to GL(V)$ and $\sigma:G\to GL(W)$ whose characters are $\alpha$ and $\beta$, respectively. Form the tensor product representation on $V\otimes W$, sending $x\in G$ to $\rho(x)\otimes \sigma(x)$. Since $V$ and $W$ are finite-dimensional over $\mathbb{C}$, so is $V\otimes W$. The trace identity

$$
\operatorname{tr}(A\otimes B)=\operatorname{tr}(A)\operatorname{tr}(B)
$$

for finite-dimensional complex linear operators gives

$$
\operatorname{tr}(\rho(x)\otimes \sigma(x))
=
\operatorname{tr}(\rho(x))\operatorname{tr}(\sigma(x))
=
\alpha(x)\beta(x).
$$

Therefore $x\mapsto \alpha(x)\beta(x)$ is a character of $G$.

<!-- lean: GlobalTheory.GLm.isChar_comp_hom_and_mul -->
**Theorem (Simultaneous closure).** For all groups $G$ and $M$, precomposition by any group homomorphism $\pi:G\to M$ sends characters of $M$ to characters of $G$; and for every group $G$, pointwise multiplication sends any pair of characters of $G$ to a character of $G$. Equivalently, both closure properties hold.

**Proof.** The first assertion is exactly the precomposition proposition. The second assertion is exactly the pointwise multiplication proposition. Therefore their conjunction holds.
