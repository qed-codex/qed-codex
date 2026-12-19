---
module: "src/Formalism/PadicSubsetSums/StableGradedCounts/IRRCentralIdempotent.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the finite-group Schur and central-idempotent machinery for complex representations. The main results are a scalar form of Schur’s lemma for class-function averages, a convolution identity for characters, a product formula in the complex group algebra, a product relation between central-idempotent candidates, centrality of those candidates, and the theorem that the candidate associated with an irreducible representation is an actual central idempotent. The central idea is to average a class function over a finite group, obtain an intertwining operator, use irreducibility to force it to be scalar, and then extract character and group-algebra identities.

Let \(G\) be a finite group. Let \(\mathbb C[G]\) be the complex group algebra, with basis elements \([g]\) for \(g\in G\), so that \([g][h]=[gh]\). For a representation \(\theta\) of \(G\) on a complex vector space, let \(\chi_\theta(g)=\operatorname{tr}(\theta(g))\) be its character, let \(d_\theta\) be the complex dimension of its underlying space (interpreted as the totalized dimension when the space is infinite-dimensional), and set
$$
e_\theta=\frac{d_\theta}{|G|}\sum_{g\in G}\chi_\theta(g^{-1})[g]\in\mathbb C[G].
$$
A function \(a:G\to\mathbb C\) is a class function if \(a(k g k^{-1})=a(g)\) for all \(g,k\in G\).

<!-- lean: Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.isIrreducible_of -->
**Theorem 1 (Irreducibility criterion).** Let \(V\) be a nonzero finite-dimensional complex vector space and let \(\rho:G\to GL(V)\) be a representation. If every linear subspace \(W\subseteq V\) that is invariant under all operators \(\rho(g)\) satisfies \(W=0\) or \(W=V\), then \(\rho\) is irreducible.

Proof. Irreducibility of \(\rho\) means that the only invariant submodules are \(0\) and \(V\), and that these two are distinct. The hypothesis gives the first property directly. The nontriviality of \(V\) gives \(0\neq V\). \(\square\)

<!-- lean: Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.schur_scalar -->
**Theorem 2 (Schur scalar lemma for class-function averages).** Let \(V\) be a nonzero finite-dimensional complex vector space and let \(\rho:G\to GL(V)\) satisfy the invariant-subspace condition of Theorem 1. For every class function \(a:G\to\mathbb C\), there exists \(\mu\in\mathbb C\) such that
$$
\sum_{g\in G}a(g)\rho(g)=\mu\,\mathrm{id}_V.
$$

Proof. Put \(T=\sum_{g\in G}a(g)\rho(g)\). For every \(k\in G\),
$$
\rho(k)\circ T=\sum_{g\in G}a(g)\rho(kg)
=\sum_{h\in G}a(k^{-1}h)\rho(h)
=\sum_{h\in G}a(hk^{-1})\rho(h)
=T\circ\rho(k),
$$
where the class-function property gives \(a(k^{-1}h)=a(hk^{-1})\). Thus \(T\) commutes with every \(\rho(k)\).

Since \(V\) is nonzero and finite-dimensional over \(\mathbb C\), the endomorphism \(T\) has an eigenvalue \(\mu\). Its eigenspace \(E_\mu\) is nonzero. For \(x\in E_\mu\),
$$
T(\rho(k)x)=\rho(k)T(x)=\rho(k)(\mu x)=\mu\,\rho(k)x,
$$
so \(E_\mu\) is \(\rho(G)\)-invariant. By the invariant-subspace condition, \(E_\mu=0\) or \(E_\mu=V\). It is nonzero, hence \(E_\mu=V\), so \(T=\mu\,\mathrm{id}_V\). \(\square\)

<!-- lean: Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.conv_char -->
**Theorem 3 (Convolution identity for characters).** Let \(V\) be a nonzero finite-dimensional complex vector space and let \(\rho:G\to GL(V)\) satisfy the invariant-subspace condition of Theorem 1. For every class function \(a:G\to\mathbb C\), there exists \(\mu\in\mathbb C\) such that for all \(k\in G\),
$$
\sum_{g\in G}a(g)\chi_\rho(gk)=\mu\,\chi_\rho(k).
$$

Proof. By Theorem 2, \(T=\sum_{g\in G}a(g)\rho(g)=\mu\,\mathrm{id}_V\). Composing with \(\rho(k)\) on the right and taking traces gives
$$
\sum_{g\in G}a(g)\operatorname{tr}(\rho(g)\rho(k))
=\mu\operatorname{tr}(\rho(k)).
$$
Since \(\rho(g)\rho(k)=\rho(gk)\) and \(\chi_\rho(h)=\operatorname{tr}(\rho(h))\), this is the desired identity. \(\square\)

<!-- lean: Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.sum_of_mul_sum_of -->
**Theorem 4 (Multiplication formula in the group algebra).** Let \(A,B:G\to\mathbb C\). In \(\mathbb C[G]\),
$$
\left(\sum_{g\in G}A(g)[g]\right)\left(\sum_{g\in G}B(g)[g]\right)
=\sum_{k\in G}\left(\sum_{g\in G}A(g)B(g^{-1}k)\right)[k].
$$

Proof. Expanding the product gives terms \(A(g)B(h)[g][h]=A(g)B(h)[gh]\). For fixed \(g\), reindex the sum over \(h\) by \(k=gh\), so \(h=g^{-1}k\). The coefficient of \([k]\) is therefore \(\sum_{g}A(g)B(g^{-1}k)\). \(\square\)

<!-- lean: Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.centralIdem_mul -->
**Theorem 5 (Product of central-idempotent candidates).** Let \(U\) and \(W\) be finite-dimensional complex vector spaces, with \(W\) nonzero. Let \(\pi\) be a representation of \(G\) on \(U\) and let \(\sigma\) be a representation of \(G\) on \(W\). Assume every \(\sigma(G)\)-invariant subspace of \(W\) is \(0\) or \(W\). Then there exists \(\mu\in\mathbb C\) such that
$$
\mu\dim W=\sum_{g\in G}\chi_\pi(g^{-1})\chi_\sigma(g)
$$
and
$$
e_\pi e_\sigma=\left(\frac{\dim U}{|G|}\mu\right)e_\sigma.
$$

Proof. The function \(a(g)=\chi_\pi(g^{-1})\) is a class function, because characters are invariant under conjugation. Apply Theorem 3 to the representation \(\sigma\) and the class function \(a\). This gives \(\mu\in\mathbb C\) such that for all \(k\in G\),
$$
\sum_{g\in G}\chi_\pi(g^{-1})\chi_\sigma(gk)=\mu\,\chi_\sigma(k).
$$
Taking \(k=1\) and using \(\chi_\sigma(1)=\dim W\) gives the first displayed identity.

For the second identity, expand \(e_\pi e_\sigma\) using Theorem 4. The coefficient of \([k]\) is
$$
\frac{\dim U}{|G|}\frac{\dim W}{|G|}
\sum_{g\in G}\chi_\pi(g^{-1})\chi_\sigma((g^{-1}k)^{-1})
=
\frac{\dim U}{|G|}\frac{\dim W}{|G|}
\sum_{g\in G}\chi_\pi(g^{-1})\chi_\sigma(k^{-1}g).
$$
Conjugation invariance of \(\chi_\sigma\) gives \(\chi_\sigma(k^{-1}g)=\chi_\sigma(gk^{-1})\). Hence the inner sum is
$$
\sum_{g\in G}\chi_\pi(g^{-1})\chi_\sigma(gk^{-1})
=\mu\,\chi_\sigma(k^{-1})
$$
by the convolution identity applied at \(k^{-1}\). Therefore the coefficient of \([k]\) in \(e_\pi e_\sigma\) is
$$
\frac{\dim U}{|G|}\mu\cdot\frac{\dim W}{|G|}\chi_\sigma(k^{-1}),
$$
which is exactly the coefficient of \([k]\) in \(\left(\frac{\dim U}{|G|}\mu\right)e_\sigma\). \(\square\)

<!-- lean: Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.centralIdem_comm_of -->
**Theorem 6 (Centrality of the idempotent candidate).** Let \(X\) be a complex vector space and let \(\tau\) be a representation of \(G\) on \(X\). For every \(k\in G\),
$$
e_\tau [k]=[k]e_\tau
$$
in \(\mathbb C[G]\).

Proof. Write \(d_\tau\) for the complex dimension used in the definition of \(e_\tau\). The coefficient of \([h]\) in \(e_\tau[k]\) is
$$
\frac{d_\tau}{|G|}\chi_\tau((hk^{-1})^{-1})
=\frac{d_\tau}{|G|}\chi_\tau(kh^{-1}),
$$
while the coefficient of \([h]\) in \([k]e_\tau\) is
$$
\frac{d_\tau}{|G|}\chi_\tau((k^{-1}h)^{-1})
=\frac{d_\tau}{|G|}\chi_\tau(h^{-1}k).
$$
Since \(kh^{-1}=h(h^{-1}k)h^{-1}\), conjugation invariance of the character gives \(\chi_\tau(kh^{-1})=\chi_\tau(h^{-1}k)\). Thus the coefficients agree for every \([h]\). \(\square\)

<!-- lean: Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.central_idempotent_holds -->
**Theorem 7 (The central idempotent property).** Let \(Y\) be a nonzero finite-dimensional complex vector space and let \(\eta:G\to GL(Y)\) satisfy the invariant-subspace condition of Theorem 1. Then \(e_\eta\) is an idempotent and is central in \(\mathbb C[G]\):
$$
e_\eta^2=e_\eta,
\qquad
e_\eta x=x e_\eta\quad\text{for all }x\in\mathbb C[G].
$$

Proof. Apply Theorem 5 with \(\pi=\sigma=\eta\). There is \(\mu\in\mathbb C\) such that
$$
\mu\dim Y=\sum_{g\in G}\chi_\eta(g^{-1})\chi_\eta(g)
$$
and
$$
e_\eta^2=\left(\frac{\dim Y}{|G|}\mu\right)e_\eta.
$$
By Theorem 1, \(\eta\) is irreducible. The orthonormality of irreducible complex characters gives
$$
\frac1{|G|}\sum_{g\in G}\chi_\eta(g^{-1})\chi_\eta(g)=1,
$$
so \(\sum_{g\in G}\chi_\eta(g^{-1})\chi_\eta(g)=|G|\). Hence \(\mu\dim Y=|G|\). Since \(Y\) is nonzero and finite-dimensional, \(\dim Y\neq0\) in \(\mathbb C\), and since \(G\) is finite, \(|G|\neq0\). Thus
$$
\frac{\dim Y}{|G|}\mu=1,
$$
and therefore \(e_\eta^2=e_\eta\).

For centrality, Theorem 6 gives \(e_\eta[k]=[k]e_\eta\) for every basis element \([k]\). These basis elements span \(\mathbb C[G]\), so by linearity \(e_\eta x=x e_\eta\) for every \(x\in\mathbb C[G]\). \(\square\)
