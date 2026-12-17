---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsCharacterQuotientOfInjectiveIntertwining.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a character-decomposition theorem for finite-dimensional representations of a group over a field. If one finite-dimensional representation embeds equivariantly and injectively into another, then the difference of their characters, after extending scalars to a larger field, is itself the character over that larger field of some finite-dimensional representation. The central idea is to identify the domain representation with an invariant subspace of the target representation and then use the quotient representation together with trace additivity along the resulting short exact sequence.

Let $K$ and $L$ be fields, with $L$ equipped with a $K$-algebra structure, and let $\iota:K\to L$ be the structure map. Let $G$ be a group. For a finite-dimensional $K$-vector space $X$ and a $K$-linear representation $\rho$ of $G$ on $X$, write

$$
\chi_\rho(g)=\operatorname{tr}(\rho(g))
$$

for its character. Call a function $d:G\to L$ an $L$-character if there are a nonnegative integer $m$ and a finite-dimensional $K$-representation $\eta$ of $G$ on $K^m$ such that

$$
d(g)=\iota\bigl(\operatorname{tr}(\eta(g))\bigr)
$$

for every $g\in G$.

*Lemma (Quotient character decomposition).* Let $V$ and $W$ be finite-dimensional $K$-vector spaces, let $\rho$ and $\sigma$ be $K$-linear representations of $G$ on $V$ and $W$, and let $f:W\to V$ be an injective $K$-linear map satisfying

$$
f(\sigma(g)w)=\rho(g)(f(w))
$$

for all $g\in G$ and $w\in W$. Put $U=f(W)$ and $Q=V/U$. Then $U$ is invariant under every $\rho(g)$, so $Q$ carries a well-defined representation $\theta$ given by

$$
\theta(g)(v+U)=\rho(g)v+U.
$$

Moreover $Q$ is finite-dimensional and, for every $g\in G$,

$$
\chi_\rho(g)=\chi_\sigma(g)+\chi_\theta(g).
$$

*Proof.* For $u=f(w)\in U$, the equivariance of $f$ gives

$$
\rho(g)u=\rho(g)(f(w))=f(\sigma(g)w)\in U.
$$

Thus $U$ is invariant under each $\rho(g)$. This invariance makes $\theta$ well-defined on the quotient $Q=V/U$. Since $V$ is finite-dimensional, its quotient $Q$ is finite-dimensional. For each $g$, the endomorphism $\rho(g)$ preserves $U$. Its restriction to $U$ is conjugate, via the injective map $f$, to $\sigma(g)$ on $W$; hence the trace of the restriction equals $\chi_\sigma(g)$. The induced endomorphism on $Q$ is $\theta(g)$. By trace additivity for an invariant subspace in finite dimension,

$$
\operatorname{tr}(\rho(g))
=
\operatorname{tr}(\rho(g)|_U)
+
\operatorname{tr}(\theta(g)),
$$

so $\chi_\rho(g)=\chi_\sigma(g)+\chi_\theta(g)$. The finite-dimensionality of $W$ and $V$ is used here for the traces and for the quotient. ∎

<!-- lean: GlobalTheory.BI.exists_isChar_eq_add_of_injective -->
**Theorem (Injective intertwining character decomposition).** Let $K$ and $L$ be fields with $L$ a $K$-algebra, let $G$ be a group, let $V$ and $W$ be finite-dimensional $K$-vector spaces, let $\rho$ and $\sigma$ be $K$-linear representations of $G$ on $V$ and $W$, and let $f:W\to V$ be an injective $K$-linear map satisfying

$$
f(\sigma(g)w)=\rho(g)(f(w))
$$

for all $g\in G$ and $w\in W$. Then there exists a function $c:G\to L$ which is an $L$-character and satisfies

$$
\iota(\chi_\rho(g))=\iota(\chi_\sigma(g))+c(g)
$$

for every $g\in G$.

*Proof.* Let $U=f(W)$, let $Q=V/U$, and let $\theta$ be the quotient representation from the lemma. Define

$$
c(g)=\iota(\chi_\theta(g)).
$$

The lemma gives $\chi_\rho(g)=\chi_\sigma(g)+\chi_\theta(g)$ in $K$. Applying the ring homomorphism $\iota:K\to L$ yields

$$
\iota(\chi_\rho(g))=\iota(\chi_\sigma(g))+c(g).
$$

Since $Q$ is finite-dimensional and $\theta$ is a $K$-linear representation of $G$ on $Q$, choosing a $K$-basis of $Q$ identifies $Q$ with $K^m$ for some $m$, and $c(g)=\iota(\operatorname{tr}(\theta(g)))$ is therefore an $L$-character. The injectivity of $f$ was used to identify $W$ with the invariant subspace $U$, and the finite-dimensionality of $V$ ensures that the quotient representation has finite dimension. ∎
