---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/TypesA.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $G$ be a commutative group, with decidable equality so that finite-set operations are available, and let $c\in G$ satisfy $c^2=1$. For a finite subset $\Phi\subseteq G$, say that $\Phi$ is a CM type for $c$ if, for every $x\in G$,

$$
x\in \Phi \quad\Longleftrightarrow\quad c x\notin \Phi .
$$

The dual of $\Phi$ relative to $c$ is the finite subset

$$
D_c(\Phi)=\{1\}\cup\{\,c x : x\in\Phi,\ x\neq 1\,\}.
$$

The main result is the complement identity for CM types: if $\Phi$ is a CM type for $c$, and if $\sigma\in G$ satisfies $\sigma\neq 1$ and $\sigma\neq c$, then

$$
\sigma\in D_c(\Phi) \quad\Longleftrightarrow\quad \sigma\notin \Phi .
$$

The central idea is that $c$ acts as an involution, so multiplying by $c$ twice returns the original element; the dual set records the image of $\Phi\setminus\{1\}$ under this involution, and the CM-type condition forces membership in the dual to be the complement of membership in $\Phi$ away from the two excluded elements $1$ and $c$.

<!-- lean: Formalism.Q3.cc_mul -->
**Lemma 1 (Involution action).** Assume $c^2=1$. For every $g\in G$,

$$
c(c g)=g.
$$

**Proof.** Using associativity, the hypothesis $c^2=1$, and the identity law,

$$
c(c g)=(c c)g=1\cdot g=g.
$$

Thus left multiplication by $c$ is its own inverse. $\square$

<!-- lean: Formalism.Q3.mem_dualTypeG -->
**Lemma 2 (Membership in the dual).** Assume $c^2=1$. For every finite subset $\Phi\subseteq G$ and every $g\in G$,

$$
g\in D_c(\Phi)
\quad\Longleftrightarrow\quad
g=1 \ \text{or}\ \bigl(c g\in\Phi\ \text{and}\ c g\neq 1\bigr).
$$

**Proof.** By definition,

$$
D_c(\Phi)=\{1\}\cup\{\,c x : x\in\Phi,\ x\neq 1\,\}.
$$

If $g=1$, then $g\in D_c(\Phi)$ directly. If $g\neq 1$ and $g\in D_c(\Phi)$, then $g$ cannot come from the inserted element $1$, so $g=c x$ for some $x\in\Phi$ with $x\neq 1$. Applying $c$ and using the involution identity $c(c x)=x$ from Lemma 1 gives

$$
c g=c(c x)=x.
$$

Hence $c g\in\Phi$ and $c g\neq 1$.

Conversely, if $g=1$, then again $g\in D_c(\Phi)$. If instead $c g\in\Phi$ and $c g\neq 1$, take $x=c g$. Then $x\in\Phi$, $x\neq 1$, and by Lemma 1,

$$
c x=c(c g)=g.
$$

Thus $g$ belongs to the image part of $D_c(\Phi)$. The involution hypothesis $c^2=1$ is used precisely through Lemma 1. $\square$

<!-- lean: Formalism.Q3.mul_ne_one_iff' -->
**Lemma 3 (Nonidentity after multiplication).** Assume $c^2=1$. For every $g\in G$,

$$
c g\neq 1 \quad\Longleftrightarrow\quad g\neq c.
$$

**Proof.** Suppose first that $c g\neq 1$. If $g=c$, then $c g=c^2=1$, a contradiction. Hence $g\neq c$.

Conversely, suppose that $g\neq c$. If $c g=1$, then by Lemma 1,

$$
g=c(c g)=c\cdot 1=c,
$$

contradicting $g\neq c$. Therefore $c g\neq 1$. The hypothesis $c^2=1$ is used through the involution identity in Lemma 1. $\square$

<!-- lean: Formalism.Q3.key_dual -->
**Theorem 4 (Key complement identity).** Assume $c^2=1$. Let $\Phi\subseteq G$ be a finite subset that is a CM type for $c$. Let $\sigma\in G$ satisfy $\sigma\neq 1$ and $\sigma\neq c$. Then

$$
\sigma\in D_c(\Phi) \quad\Longleftrightarrow\quad \sigma\notin \Phi .
$$

**Proof.** By Lemma 2 and the hypothesis $\sigma\neq 1$, membership $\sigma\in D_c(\Phi)$ is equivalent to

$$
c\sigma\in\Phi \quad\text{and}\quad c\sigma\neq 1.
$$

By Lemma 3 and the hypothesis $\sigma\neq c$, the condition $c\sigma\neq 1$ holds. Therefore

$$
\sigma\in D_c(\Phi) \quad\Longleftrightarrow\quad c\sigma\in\Phi.
$$

Now apply the CM-type property of $\Phi$ to the element $\sigma$:

$$
\sigma\in\Phi \quad\Longleftrightarrow\quad c\sigma\notin\Phi.
$$

Equivalently, $c\sigma\in\Phi$ if and only if $\sigma\notin\Phi$. Indeed, if $c\sigma\in\Phi$, then $\sigma\notin\Phi$, since otherwise the CM-type property would force $c\sigma\notin\Phi$. Conversely, if $\sigma\notin\Phi$, then $c\sigma\in\Phi$, since $c\sigma\notin\Phi$ would force $\sigma\in\Phi$. Combining this equivalence with the preceding characterization of membership in the dual gives

$$
\sigma\in D_c(\Phi) \quad\Longleftrightarrow\quad \sigma\notin\Phi.
$$

The proof uses the involution hypothesis $c^2=1$, the CM-type condition for $\Phi$, the exclusion $\sigma\neq 1$, and the exclusion $\sigma\neq c$. $\square$
