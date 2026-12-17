---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/FiniteGroupFunctionPairingCharacterEqFinrankInteStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $G$ be a finite group. The module establishes a character-theoretic dimension formula for finite-dimensional representations over fields of characteristic zero, together with an extension of scalars. Let $K$ and $L$ be fields of characteristic zero, and suppose $L$ is a $K$-algebra, so there is a fixed ring homomorphism $K\to L$. Let $V$ and $W$ be finite-dimensional $K$-vector spaces, and let $\rho:G\to \operatorname{GL}_K(V)$ and $\sigma:G\to \operatorname{GL}_K(W)$ be representations. For a finite-dimensional representation $\tau$ over a field $F$, write $\chi_\tau(g)=\operatorname{tr}(\tau(g))$ for its character. Let $\tilde\chi_\rho$ and $\tilde\chi_\sigma$ be the $L$-valued characters obtained by applying the structure map $K\to L$ to the traces.

For any field $F$ and functions $a,b:G\to F$, define the normalized group pairing

$$
\langle a,b\rangle_G=\frac{1}{|G|}\sum_{g\in G}a(g)b(g^{-1}).
$$

For representations $\alpha:G\to \operatorname{GL}_F(U)$ and $\beta:G\to \operatorname{GL}_F(X)$, define the intertwining space

$$
\operatorname{Int}_G(\alpha,\beta)
=\left\{\,T\in \operatorname{Hom}_F(U,X):\beta(g)\circ T=T\circ\alpha(g)\ \text{for all }g\in G\,\right\}.
$$

This is the space of $G$-equivariant $F$-linear maps from $U$ to $X$.

<!-- lean: GlobalTheory.T.finiteGroupFunctionPairing_character_eq_finrank_intertwining -->
The main theorem is

$$
\langle \tilde\chi_\sigma,\tilde\chi_\rho\rangle_G
=(\dim_K \operatorname{Int}_G(\rho,\sigma))\,1_L.
$$

Thus the normalized pairing of the extended characters of $\sigma$ and $\rho$ equals the $K$-dimension of the space of $G$-equivariant $K$-linear maps from $V$ to $W$, regarded as an element of $L$.

The proof uses the following averaging lemma.

*Lemma (averaging formula).* Let $F$ be a field of characteristic zero, let $G$ be a finite group, let $U$ and $X$ be finite-dimensional $F$-vector spaces, and let $\alpha:G\to \operatorname{GL}_F(U)$ and $\beta:G\to \operatorname{GL}_F(X)$ be representations. Then

$$
\langle \chi_\beta,\chi_\alpha\rangle_G
=\dim_F\operatorname{Int}_G(\alpha,\beta).
$$

*Proof.* On the finite-dimensional vector space $\operatorname{Hom}_F(U,X)$, define

$$
P(T)=\frac{1}{|G|}\sum_{g\in G}\beta(g)\circ T\circ\alpha(g)^{-1}.
$$

The characteristic-zero hypothesis makes $|G|$ nonzero in $F$, so this average is well-defined. For $h\in G$, conjugating $P(T)$ by $\beta(h)$ on the left and $\alpha(h)^{-1}$ on the right merely permutes the summation index, so $P(T)$ is fixed by the action $T\mapsto\beta(h)\circ T\circ\alpha(h)^{-1}$. Conversely, if $T$ is fixed by this action, then every summand equals $T$, hence $P(T)=T$. Therefore the image of $P$ is exactly the fixed subspace, which is $\operatorname{Int}_G(\alpha,\beta)$. Since $P$ fixes its image, it is a projection, and its trace equals the dimension of its image.

It remains to compute the trace of $P$. For each $g$, the endomorphism $T\mapsto\beta(g)\circ T\circ\alpha(g)^{-1}$ of $\operatorname{Hom}_F(U,X)$ has trace $\operatorname{tr}(\beta(g))\operatorname{tr}(\alpha(g)^{-1})$; this follows by choosing bases and viewing the map as $Y\mapsto B_g Y A_g^{-1}$ on matrices. Since trace is linear,

$$
\operatorname{tr}(P)
=\frac{1}{|G|}\sum_{g\in G}\chi_\beta(g)\chi_\alpha(g^{-1})
=\langle \chi_\beta,\chi_\alpha\rangle_G.
$$

Thus the character pairing equals $\dim_F\operatorname{Int}_G(\alpha,\beta)$, proving the lemma. $\square$

Now apply the lemma over the field $K$ to the representations $\rho$ and $\sigma$, with $\alpha=\rho$ and $\beta=\sigma$. It gives

$$
\langle \chi_\sigma,\chi_\rho\rangle_G
=\dim_K\operatorname{Int}_G(\rho,\sigma)
$$

inside $K$. The algebra structure gives a ring homomorphism $K\to L$. It sends sums to sums, and because both $K$ and $L$ have characteristic zero, it sends the inverse of $|G|$ in $K$ to the inverse of $|G|$ in $L$. Hence applying it to the displayed equality yields

$$
\langle \tilde\chi_\sigma,\tilde\chi_\rho\rangle_G
=(\dim_K\operatorname{Int}_G(\rho,\sigma))\,1_L.
$$

This is the desired formula.
