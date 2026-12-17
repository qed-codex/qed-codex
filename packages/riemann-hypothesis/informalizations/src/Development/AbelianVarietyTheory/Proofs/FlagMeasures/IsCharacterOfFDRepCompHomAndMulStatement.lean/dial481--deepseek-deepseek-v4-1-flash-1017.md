---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/IsCharacterOfFDRepCompHomAndMulStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a closure theorem for characters of finite-dimensional complex representations of groups. It has two parts: characters pull back along group homomorphisms, and the pointwise product of two characters is again a character. The central idea is that pulling back a representation along a homomorphism realizes the first operation, while taking the tensor product of two representations realizes the second.

For a group $G$, a finite-dimensional complex representation is a group homomorphism from $G$ to the general linear group of a finite-dimensional complex vector space. Its character is the complex-valued function obtained by taking the trace of the representing linear map. A function on $G$ is called a trace character if it is the character of some finite-dimensional complex representation of $G$.

<!-- lean: GlobalTheory.T.isCharacterOfFDRep_comp_hom_and_mul -->
The theorem states:

1. Let $G$ and $M$ be groups, let $\pi:G\to M$ be a group homomorphism, and let $\chi:M\to\mathbb C$ be a trace character of $M$. Then the function
   

$$
g\longmapsto \chi(\pi(g))
$$

   is a trace character of $G$.

2. Let $H$ be a group, and let $\alpha,\beta:H\to\mathbb C$ be trace characters of $H$. Then the pointwise product
   

$$
h\longmapsto \alpha(h)\beta(h)
$$

   is a trace character of $H$.

For the first part, choose a finite-dimensional complex representation $\lambda:M\to \operatorname{GL}(E)$ whose character is $\chi$. Then $\lambda\circ\pi:G\to\operatorname{GL}(E)$ is a representation of $G$: the homomorphism property of $\pi$ gives

$$
(\lambda\circ\pi)(g_1g_2)
=\lambda(\pi(g_1g_2))
=\lambda(\pi(g_1)\pi(g_2))
=\lambda(\pi(g_1))\lambda(\pi(g_2)),
$$

and similarly the identity of $G$ maps to the identity. Its character at $g\in G$ is

$$
\operatorname{tr}\bigl((\lambda\circ\pi)(g)\bigr)
=\operatorname{tr}\bigl(\lambda(\pi(g))\bigr)
=\chi(\pi(g)).
$$

Thus the composed function is a trace character of $G$.

For the second part, choose finite-dimensional complex representations $\mu:H\to\operatorname{GL}(U)$ and $\nu:H\to\operatorname{GL}(W)$ whose characters are $\alpha$ and $\beta$, respectively. On the tensor product $U\otimes W$, define the representation $\theta:H\to\operatorname{GL}(U\otimes W)$ by linear extension of

$$
\theta(h)(u\otimes w)=\mu(h)u\otimes \nu(h)w.
$$

This is a representation because $\mu$ and $\nu$ are representations, and each $\theta(h)$ is invertible since it is the tensor product of the invertible linear maps $\mu(h)$ and $\nu(h)$. The space $U\otimes W$ is finite-dimensional because $U$ and $W$ are finite-dimensional. For every $h\in H$, the trace formula for tensor products of linear maps gives

$$
\operatorname{tr}\bigl(\theta(h)\bigr)
=\operatorname{tr}\bigl(\mu(h)\bigr)\,
 \operatorname{tr}\bigl(\nu(h)\bigr)
=\alpha(h)\beta(h).
$$

Hence the pointwise product $\alpha\beta$ is the character of the finite-dimensional complex representation $\theta$, so it is a trace character of $H$.
