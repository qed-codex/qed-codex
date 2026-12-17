---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/LabelUniqueOfIrreducibleStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a uniqueness theorem for labels of irreducible complex representations of $\mathrm{GL}_n(\mathbb{Q}_g)$: under the assumptions $g\ge 5$ and the Green condition, an irreducible representation has at most one label. The proof is a direct specialization of the one-label uniqueness theorem.

A label datum for a prime $g$ consists of a multiplicative homomorphism $\theta$ from the algebraic closure $\overline{\mathbb F}_g$ of $\mathbb F_g$ to $\mathbb{C}$, injective on nonzero elements, together with a sequence $(x_r)_{r\ge1}$ in $\overline{\mathbb F}_g$ such that $x_r$ has multiplicative order $g^r-1$ for every $r>0$, and

$$
x_{rs}^{(g^{rs}-1)/(g^r-1)}=x_r
$$

for all positive integers $r,s$.

For a prime $p$ and $d\ge 0$, write $G_{p,d}=\mathrm{GL}_d(\mathbb F_p)$. A polynomial $P\in\mathbb F_p[X]$ is a prime label at level $d$ if it is monic, irreducible, of degree $d$, with nonzero constant term. A function $\chi:G_{p,d}\to\mathbb C$ is a cusp function (cuspidal) if $d>0$, $\chi$ is an irreducible character, and its proper two-block Harish-Chandra restrictions vanish at the identity pair; it is a cusp of $(M,P)$ if in addition $P$ is a prime label at level $d$ and $\chi$ satisfies Green's character formula determined by $M$ and $P$ on elements with irreducible characteristic polynomial.

The Green condition is the following parameterization hypothesis. For every prime $p$, every label datum $M$ for $p$, and every positive integer $d$, there is a map $\tau$ assigning to each polynomial $Q$ over $\mathbb{Z}/p\mathbb{Z}$ a complex-valued function on $G_{p,d}$ such that:

- for every prime label $P$ at level $d$, the function $\tau(P)$ is a cusp of $(M,P)$ and
  

$$
\tau(P)(1)=\prod_{i=1}^{d-1}(p^i-1);
$$

- if $P$ and $P'$ are prime labels at level $d$ and $\tau(P)=\tau(P')$, then $P=P'$;
- every cusp function $\chi$ on $G_{p,d}$ is equal to $\tau(P)$ for some prime label $P$ at level $d$.

For a representation $\pi$ of $\mathrm{GL}_n(\mathbb{Q}_g)$, let $\pi^{K_1}$ denote the subspace of vectors fixed by the first principal congruence subgroup $K_1$. A polynomial $f\in(\mathbb{Z}/g\mathbb{Z})[X]$ is a label for $\pi$ if there exists $v\in \pi^{K_1}$ such that the Harish-Chandra series central idempotent $E_L^{(n)}(f)\in\mathbb C[\mathrm{GL}_n(\mathbb F_g)]$ associated with $L$, $n$, and $f$ acts nontrivially on $v$ via the lifted finite-group action on $\pi^{K_1}$.

An irreducible representation is one for which $V$ is nontrivial and the only complex subspaces stable under all group elements are $0$ and $V$.

<!-- lean: GlobalTheory.T.label_unique_of_irreducible -->
**Theorem (Label uniqueness).** Let $g$ be a prime with $g\ge5$, let $L$ be a label datum for $g$, and assume the Green condition. Let $n$ be a natural number, let $V$ be a complex vector space, and let $\pi$ be an irreducible representation of $\mathrm{GL}_n(\mathbb{Q}_g)$ on $V$. If $f,f'\in(\mathbb{Z}/g\mathbb{Z})[X]$ are both labels for $\pi$, then $f=f'$.

Proof. The proof is a direct specialization of the one-label uniqueness theorem. The assumptions $g\ge5$, the Green condition, and the irreducibility of $\pi$ supply its hypotheses, while the two label assertions for $f$ and $f'$ supply its two nonvanishing hypotheses. Applying that theorem yields $f=f'$.
