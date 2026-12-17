---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/HostEmb.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a transport theorem for CM types. Assume two universal hypotheses about host triples: a conjugation hypothesis, which identifies complex conjugation with the sign-$c$ automorphisms, and a Galois hypothesis, which says the sign map is a bijective homomorphism on a Galois extension. Then for every complex embedding of the number field, composition with that embedding identifies the Galois group with the set of all complex embeddings, intertwines conjugation with left multiplication by a sign-$c$ automorphism, and carries group-side CM types exactly to embedding-side CM types.

Let $q=(q_0,q_1,q_2)$ be a triple of pairwise distinct rational primes with $q_i\equiv 3\pmod 4$ (the admissibility condition), let $E$ be a number field, and let $\alpha=(\alpha_0,\alpha_1,\alpha_2)$ be a triple of elements of $E$ satisfying the host condition for $q$, meaning that $\alpha_i^2=-q_i$ for $i=0,1,2$ and $E=\mathbb{Q}(\alpha_0,\alpha_1,\alpha_2)$. Let $G=\{\pm 1\}^3$ be the finite group with distinguished element $c=(-1,-1,-1)$, and let

$$
s=s_\alpha:\operatorname{Gal}(E/\mathbb{Q})\to G
$$

be the sign map, whose $i$-th coordinate is $s_\alpha(\sigma)_i=1$ if $\sigma(\alpha_i)=\alpha_i$ and $-1$ otherwise. Write $E_{\mathrm{real}}$ for the maximal real subfield of $E$, and write $\operatorname{Emb}(E,\mathbb{C})$ for the set of complex embeddings of $E$. For an embedding $\varphi:E\to\mathbb{C}$, its complex conjugate is the embedding $x\mapsto \overline{\varphi(x)}$. A finite subset $\Phi\subseteq G$ is a group-side CM type (written $\operatorname{IsCMType}_G(c,\Phi)$) if $g\in\Phi\iff cg\notin\Phi$ for all $g\in G$; a finite subset $S\subseteq\operatorname{Emb}(E,\mathbb{C})$ is an embedding-side CM type (written $\operatorname{IsCMType}_{\mathrm{Emb}}(S)$) if $\psi\in S\iff \overline{\psi}\notin S$ for all $\psi\in\operatorname{Emb}(E,\mathbb{C})$.

The two hypotheses are as follows.

The conjugation hypothesis says that for every such $q,E,\alpha$, every complex embedding $\varphi:E\to\mathbb{C}$, and every $\sigma\in\operatorname{Gal}(E/\mathbb{Q})$,

$$
\varphi(\sigma x)=\overline{\varphi(x)}\quad\text{for all }x\in E
\qquad\Longleftrightarrow\qquad
s(\sigma)=c.
$$

It also says that $E$ is a CM field, that its complex conjugation has sign $c$, that $[E_{\mathrm{real}}:\mathbb{Q}]=4$, that $E_{\mathrm{real}}$ is exactly the fixed field of the automorphisms with sign $c$, and that

$$
E_{\mathrm{real}}=\mathbb{Q}(\alpha_0\alpha_1,\alpha_1\alpha_2).
$$

The Galois hypothesis says that for every such $q,E,\alpha$, the extension $E/\mathbb{Q}$ is Galois, that $[E:\mathbb{Q}]=8$, that the sign map $s$ is bijective, and that

$$
s(\sigma\tau)=s(\sigma)s(\tau)
$$

for all $\sigma,\tau\in\operatorname{Gal}(E/\mathbb{Q})$.

<!-- lean: Formalism.Q3.hostEmb_of -->
**Theorem 1.** Assume the conjugation hypothesis and the Galois hypothesis. Then for every admissible $q,E,\alpha$ and every complex embedding $\varphi_0:E\to\mathbb{C}$, the following conclusions hold. Define

$$
F:\operatorname{Gal}(E/\mathbb{Q})\to \operatorname{Emb}(E,\mathbb{C}),
\qquad
F(\sigma)=\varphi_0\circ\sigma,
$$

where the automorphism product is read as composition: $(\tau\sigma)(x)=\tau(\sigma(x))$. Then:

1. The map $F$ is bijective.
2. For all $\sigma,\tau\in\operatorname{Gal}(E/\mathbb{Q})$, if $s(\tau)=c$, then

$$
F(\tau\sigma)=\overline{F(\sigma)}.
$$

3. For every finite subset $\Phi\subseteq G$,

$$
\operatorname{IsCMType}_G(c,\Phi)
\quad\Longleftrightarrow\quad
\operatorname{IsCMType}_{\mathrm{Emb}}(S_\Phi),
$$

where

$$
S_\Phi=\{\,F(\sigma) : \sigma\in\operatorname{Gal}(E/\mathbb{Q}),\ s(\sigma)\in\Phi\,\}.
$$

**Proof.** Fix admissible data $q,E,\alpha$, and fix a complex embedding $\varphi_0:E\to\mathbb{C}$. From the Galois hypothesis we know that $E/\mathbb{Q}$ is Galois, that $s$ is bijective, and that $s$ is multiplicative. From the conjugation hypothesis we have, for every embedding $\varphi$ and every automorphism $\tau$,

$$
\varphi(\tau x)=\overline{\varphi(x)}\ \text{for all }x\in E
\quad\Longleftrightarrow\quad
s(\tau)=c.
$$

First, $F$ is injective. If $F(\sigma)=F(\tau)$, then for every $x\in E$,

$$
\varphi_0(\sigma x)=F(\sigma)(x)=F(\tau)(x)=\varphi_0(\tau x).
$$

Since $\varphi_0$ is injective, $\sigma x=\tau x$ for all $x$, hence $\sigma=\tau$.

Next, $E$ is a number field, so the number of complex embeddings $E\to\mathbb{C}$ equals $[E:\mathbb{Q}]$. Since $E/\mathbb{Q}$ is Galois, the number of $\mathbb{Q}$-automorphisms of $E$ also equals $[E:\mathbb{Q}]$. Thus

$$
\left|\operatorname{Gal}(E/\mathbb{Q})\right|
=
\left|\operatorname{Emb}(E,\mathbb{C})\right|.
$$

Both sets are finite, and an injection between finite sets of equal cardinality is a bijection. Hence $F$ is bijective.

For the conjugation relation, fix $\sigma,\tau$ with $s(\tau)=c$. Applying the conjugation equivalence to $\varphi_0$ and $\tau$ gives

$$
\varphi_0(\tau y)=\overline{\varphi_0(y)}
$$

for all $y\in E$. Taking $y=\sigma x$, we obtain

$$
\varphi_0(\tau(\sigma x))=\overline{\varphi_0(\sigma x)}
$$

for all $x\in E$. This is exactly $F(\tau\sigma)=\overline{F(\sigma)}$.

Finally, let $\Phi\subseteq G$ be finite. Since $s$ is surjective, choose $\tau_c$ with $s(\tau_c)=c$. For any $\sigma$, injectivity of $F$ shows that

$$
F(\sigma)\in S_\Phi \quad\Longleftrightarrow\quad s(\sigma)\in\Phi.
$$

Using the conjugation relation with $\tau_c$,

$$
\overline{F(\sigma)}=F(\tau_c\sigma).
$$

Therefore

$$
\overline{F(\sigma)}\in S_\Phi
\quad\Longleftrightarrow\quad
s(\tau_c\sigma)\in\Phi
\quad\Longleftrightarrow\quad
c\,s(\sigma)\in\Phi,
$$

where the last equivalence uses multiplicativity and $s(\tau_c)=c$. Thus the membership pattern of an embedding and its conjugate in $S_\Phi$ is exactly the membership pattern of a group element and its $c$-multiple in $\Phi$. Since every embedding is $F(\sigma)$ for some $\sigma$ and every group element is $s(\sigma)$ for some $\sigma$, the group-side CM-type condition on $\Phi$ is equivalent to the embedding-side CM-type condition on $S_\Phi$. This completes the proof.
