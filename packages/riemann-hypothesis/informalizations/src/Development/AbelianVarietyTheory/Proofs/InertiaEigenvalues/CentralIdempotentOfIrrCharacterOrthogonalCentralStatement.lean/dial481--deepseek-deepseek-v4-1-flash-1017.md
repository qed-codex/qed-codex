---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CentralIdempotentOfIrrCharacterOrthogonalCentralStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the classical orthogonality theorem for the central idempotents $z_\chi$ of irreducible complex characters $\chi$ of a finite group. For a finite group $G$, each irreducible character $\chi$ determines an element $z_\chi$ of the complex group algebra by the normalized inverse-character sum. The theorem states that these elements are central, that they are orthogonal idempotents, and that the corresponding normalized character pairing is orthonormal.

Let $G$ be a finite group, let $n=|G|$, and let $1_G$ be its identity. Let $\mathbb C[G]$ be the complex group algebra with basis $e_g$ indexed by $g\in G$, whose multiplication is determined by

$$
e_g e_h=e_{gh}.
$$

A finite-dimensional complex representation of $G$ is simple if it is nonzero and has no nonzero proper invariant subspace. Its character is the trace function $g\mapsto \operatorname{tr}(\rho(g))$. An irreducible character is a character arising from such a simple representation.

For complex-valued functions $\alpha,\beta$ on $G$, define

$$
\langle \alpha,\beta\rangle
=
\frac1n\sum_{g\in G}\alpha(g)\beta(g^{-1}).
$$

For an irreducible character $\chi$, define

$$
z_\chi
=
\sum_{g\in G}
\frac{\chi(1_G)}{n}\chi(g^{-1})\,e_g
\in \mathbb C[G].
$$

Here $\chi(1_G)$ is the degree of $\chi$, a positive integer.

_Lemma (character orthogonality)._ If $\chi$ and $\psi$ are irreducible complex characters of $G$, then

$$
\langle \chi,\psi\rangle=\delta_{\chi,\psi},
$$

where $\delta_{\chi,\psi}=1$ if $\chi=\psi$ and $0$ otherwise. Moreover, for every $g\in G$,

$$
\sum_{x\in G}\chi(x^{-1})\psi(g^{-1}x)
=
\delta_{\chi,\psi}\,\frac{n}{\chi(1_G)}\,\chi(g^{-1}),
$$

which follows from Schur's lemma (or Schur orthogonality for matrix entries) and specializes at $g=1_G$ to $\langle \chi,\psi\rangle=\delta_{\chi,\psi}$.

These are the usual orthogonality relations for finite-group characters, expressed respectively in normalized inner-product form and in convolution form.

<!-- lean: GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central -->
**Theorem.** Let $\chi$ and $\psi$ be irreducible complex characters of $G$. Then

$$
z_\chi z_\psi=\delta_{\chi,\psi}z_\chi,
$$

the element $z_\chi$ commutes with every element of $\mathbb C[G]$, and

$$
\langle \chi,\psi\rangle=\delta_{\chi,\psi}.
$$

In particular, $z_\chi^2=z_\chi$, distinct $z_\chi$ and $z_\psi$ annihilate one another, and each $z_\chi$ is a central idempotent of $\mathbb C[G]$.

**Proof.** First, every character is a class function: for all $g,h\in G$,

$$
\chi(hgh^{-1})=\chi(g).
$$

Hence the coefficient of $e_g$ in $z_\chi$, namely $\frac{\chi(1_G)}{n}\chi(g^{-1})$, is constant on conjugacy classes. For any $h\in G$,

$$
e_h z_\chi e_h^{-1}
=
\sum_{g\in G}
\frac{\chi(1_G)}{n}\chi(g^{-1})\,e_{hgh^{-1}}.
$$

Reindexing by $g'=hgh^{-1}$ and using that $\chi(g^{-1})=\chi(g'^{-1})$ shows that this sum is again $z_\chi$. Thus $e_h z_\chi=z_\chi e_h$ for every $h\in G$. Since the basis elements $e_h$ generate $\mathbb C[G]$ as an algebra, $z_\chi$ commutes with every element of $\mathbb C[G]$.

Now write $d=\chi(1_G)$ and $d'=\psi(1_G)$. The coefficient of $e_g$ in $z_\chi z_\psi$ is

$$
\sum_{x\in G}
\frac{d}{n}\chi(x^{-1})
\frac{d'}{n}\psi\bigl((x^{-1}g)^{-1}\bigr)
=
\frac{dd'}{n^2}
\sum_{x\in G}\chi(x^{-1})\psi(g^{-1}x).
$$

By the convolution form of character orthogonality, this becomes

$$
\frac{dd'}{n^2}\,
\delta_{\chi,\psi}\,
\frac{n}{d}\,
\chi(g^{-1})
=
\delta_{\chi,\psi}\,
\frac{d'}{n}\,
\chi(g^{-1}).
$$

When $\chi=\psi$, we have $d'=d$; when $\chi\ne\psi$, the right-hand side is zero. Therefore the coefficient equals the coefficient of $e_g$ in $\delta_{\chi,\psi}z_\chi$, proving

$$
z_\chi z_\psi=\delta_{\chi,\psi}z_\chi.
$$

Finally, the normalized character pairing satisfies $\langle\chi,\psi\rangle=\delta_{\chi,\psi}$ by the first orthogonality relation. This completes the proof.
