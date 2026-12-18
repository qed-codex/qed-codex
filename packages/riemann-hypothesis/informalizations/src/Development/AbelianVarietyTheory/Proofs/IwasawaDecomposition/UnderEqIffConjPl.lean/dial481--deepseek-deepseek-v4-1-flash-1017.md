---
module: "src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/UnderEqIffConjPl.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $K$ be a number field and write $\mathcal O_K$ for its ring of integers. For a nonzero prime ideal $\mathfrak p$ of $\mathcal O_K$, let $v_{\mathfrak p}$ denote the corresponding normalized discrete valuation on $K$. If $\sigma$ is a ring automorphism of $K$, let $e_\sigma$ be the induced automorphism of $\mathcal O_K$. Define the conjugate-prime relation

$$
\operatorname{Conj}_\sigma(\mathfrak p,\mathfrak q)
\quad\Longleftrightarrow\quad
v_{\mathfrak q}(\sigma x)=v_{\mathfrak p}(x)\ \text{for all }x\in K.
$$

Thus $\mathfrak q$ is the prime obtained from $\mathfrak p$ by transporting the valuation along $\sigma$.

<!-- lean: GlobalTheory.Mem.Chr.conjPl_iff_comap -->
**Lemma 1 (Prime-ideal form).** Let $K$ be a number field, let $\sigma$ be a ring automorphism of $K$, and let $\mathfrak p,\mathfrak q$ be nonzero prime ideals of $\mathcal O_K$. Then $\operatorname{Conj}_\sigma(\mathfrak p,\mathfrak q)$ holds if and only if

$$
\mathfrak p=e_\sigma^{-1}(\mathfrak q),
$$

equivalently, if and only if $e_\sigma(\mathfrak p)=\mathfrak q$.

*Proof.* If $\operatorname{Conj}_\sigma(\mathfrak p,\mathfrak q)$ holds, then for $x\in\mathcal O_K$,

$$
x\in\mathfrak p
\Longleftrightarrow v_{\mathfrak p}(x)>0
\Longleftrightarrow v_{\mathfrak q}(\sigma x)>0
\Longleftrightarrow e_\sigma(x)\in\mathfrak q,
$$

so $\mathfrak p=e_\sigma^{-1}(\mathfrak q)$. Conversely, if $\mathfrak p=e_\sigma^{-1}(\mathfrak q)$, then $e_\sigma(\mathfrak p)=\mathfrak q$. Hence $\sigma$ maps the valuation ring of $v_{\mathfrak p}$ onto the valuation ring of $v_{\mathfrak q}$. Therefore the valuations $x\mapsto v_{\mathfrak q}(\sigma x)$ and $v_{\mathfrak p}$ have the same valuation ring. Both are normalized discrete valuations, so they coincide. Thus $v_{\mathfrak q}(\sigma x)=v_{\mathfrak p}(x)$ for all $x\in K$, which is $\operatorname{Conj}_\sigma(\mathfrak p,\mathfrak q)$. $\square$

<!-- lean: GlobalTheory.Mem.Chr.conjPl_iff_mem -->
**Lemma 2 (Integral-element form).** With the same notation, $\operatorname{Conj}_\sigma(\mathfrak p,\mathfrak q)$ holds if and only if for all $x,y\in\mathcal O_K$ with $y=\sigma(x)$ in $K$, one has

$$
x\in\mathfrak p \Longleftrightarrow y\in\mathfrak q.
$$

*Proof.* By Lemma 1, $\mathfrak p=e_\sigma^{-1}(\mathfrak q)$ means exactly that $x\in\mathfrak p$ is equivalent to $e_\sigma(x)\in\mathfrak q$ for every $x\in\mathcal O_K$. Since $e_\sigma(x)=\sigma(x)$, this is the stated condition. Conversely, taking $y=e_\sigma(x)$ recovers $\mathfrak p=e_\sigma^{-1}(\mathfrak q)$. $\square$

<!-- lean: GlobalTheory.Mem.Chr.existsUnique_conjPl -->
**Theorem 3 (Existence and uniqueness of conjugate primes).** Let $K$ be a number field, let $\sigma$ be a ring automorphism of $K$, and let $\mathfrak p$ be a nonzero prime ideal of $\mathcal O_K$. There exists a unique nonzero prime ideal $\mathfrak q$ of $\mathcal O_K$ such that $\operatorname{Conj}_\sigma(\mathfrak p,\mathfrak q)$ holds.

*Proof.* Set $\mathfrak q=e_\sigma(\mathfrak p)$. Since $e_\sigma$ is an automorphism of $\mathcal O_K$, the image of a nonzero prime ideal is again a nonzero prime ideal. By Lemma 1, $\operatorname{Conj}_\sigma(\mathfrak p,\mathfrak q)$ holds. If $\mathfrak q'$ is another such prime, then Lemma 1 gives $\mathfrak p=e_\sigma^{-1}(\mathfrak q')$; applying the bijection $e_\sigma$ gives $\mathfrak q'=e_\sigma(\mathfrak p)=\mathfrak q$. $\square$

<!-- lean: GlobalTheory.Mem.Chr.under_eq_iff_conjPl -->
**Theorem 4 (Equal contractions in a quadratic extension).** Let $F$ and $E$ be number fields, suppose $E$ is an $F$-algebra with $[E:F]=2$, and let $\tau$ be an $F$-automorphism of $E$ with $\tau\neq \mathrm{id}$. For nonzero prime ideals $\mathfrak w,\mathfrak w'$ of $\mathcal O_E$, write $\operatorname{contr}_F(\mathfrak w)$ for the contraction $\mathfrak w\cap \mathcal O_F$. Then

$$
\operatorname{contr}_F(\mathfrak w')=\operatorname{contr}_F(\mathfrak w)
\quad\Longleftrightarrow\quad
\mathfrak w'=\mathfrak w\ \text{or}\ \operatorname{Conj}_\tau(\mathfrak w,\mathfrak w').
$$

*Proof.* A quadratic extension is normal, and in characteristic $0$ it is separable; hence $E/F$ is Galois. The Galois group has cardinality $[E:F]=2$. Since $\tau\neq\mathrm{id}$, the only $F$-automorphisms of $E$ are $\mathrm{id}$ and $\tau$.

If the two contractions are equal, then, since $\mathcal O_E$ is the integral closure of $\mathcal O_F$ in $E$, the standard Galois prime-extension theorem gives an $F$-automorphism $\sigma$ of $E$ with $\sigma(\mathfrak w)=\mathfrak w'$. Thus $\sigma=\mathrm{id}$ or $\sigma=\tau$. If $\sigma=\mathrm{id}$, then $\mathfrak w'=\mathfrak w$. If $\sigma=\tau$, then $\mathfrak w'=\tau(\mathfrak w)$, and Lemma 1 gives $\operatorname{Conj}_\tau(\mathfrak w,\mathfrak w')$.

Conversely, if $\mathfrak w'=\mathfrak w$, the contractions are clearly equal. If $\operatorname{Conj}_\tau(\mathfrak w,\mathfrak w')$, then Lemma 1 gives $\mathfrak w'=\tau(\mathfrak w)$. For $a\in\mathcal O_F$, we have $a\in\operatorname{contr}_F(\mathfrak w)$ if and only if $a\in\mathfrak w$. Since $\tau$ is bijective and fixes $F$, this is equivalent to $\tau(a)\in\tau(\mathfrak w)=\mathfrak w'$. But $\tau(a)=a$, so it is equivalent to $a\in\mathfrak w'$, and because $a\in\mathcal O_F$, this is equivalent to $a\in\operatorname{contr}_F(\mathfrak w')$. Hence the contractions coincide. $\square$

<!-- lean: GlobalTheory.Mem.Chr.conjPl_main -->
**Theorem 5 (Main theorem).** The following three assertions hold.

(i) For every number field $K$, every ring automorphism $\sigma$ of $K$, and every nonzero prime ideal $\mathfrak p$ of $\mathcal O_K$, there is a unique nonzero prime ideal $\mathfrak q$ of $\mathcal O_K$ satisfying $\operatorname{Conj}_\sigma(\mathfrak p,\mathfrak q)$.

(ii) Let $\mathcal R$ be a rank-parameter datum and let $H$ be a host structure for $\mathcal R$, whose underlying Galois number field is $E/\mathbb Q$ with conjugation automorphism $\kappa_H \in \operatorname{Gal}(E/\mathbb Q)$ (corresponding to complex conjugation under the host Galois identification). For nonzero primes $\mathfrak w,\mathfrak w'$ of $\mathcal O_E$, the host conjugate-place relation

$$
\forall x,y\in\mathcal O_E,\quad y=\kappa_H(x)\Rightarrow (x\in\mathfrak w\Longleftrightarrow y\in\mathfrak w')
$$

is equivalent to $\operatorname{Conj}_{\kappa_H}(\mathfrak w,\mathfrak w')$.

(iii) Let $F$ and $E$ be number fields with $E$ an $F$-algebra, let $\tau$ be an $F$-automorphism of $E$ with $[E:F]=2$ and $\tau\neq\mathrm{id}$, and let $\mathfrak w,\mathfrak w'$ be nonzero primes of $\mathcal O_E$. Then

$$
\operatorname{contr}_F(\mathfrak w')=\operatorname{contr}_F(\mathfrak w)
\quad\Longleftrightarrow\quad
\mathfrak w'=\mathfrak w\ \text{or}\ \operatorname{Conj}_\tau(\mathfrak w,\mathfrak w').
$$

Assertions (i) and (iii) are Theorems 3 and 4, and assertion (ii) is Lemma 2 applied to the automorphism $\kappa_H$.
