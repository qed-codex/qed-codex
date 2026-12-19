---
module: "src/Lemmata/HermitianVanishing/KeyZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the existence and uniqueness of the \(H\)-orthogonal projection onto the image of a full-column-rank matrix \(E\), for an \(n\times n\) matrix \(H\) whose image under a complex embedding is positive definite. The central idea is to transfer positive definiteness from the number field to \(\mathbb C\) through the embedding, obtaining nondegeneracy of the form; this yields invertibility of \(H\) and of the Gram matrix \(E^\dagger H E\), after which the projection is given by the usual formula \(P=(E^\dagger H E)^{-1}E^\dagger H\).

Throughout, \(K\) is a number field with involution \(a\mapsto a^*\), and \(v_0\) is an infinite place with associated complex embedding \(\phi:K\to\mathbb C\). The place is assumed to satisfy the conjugation compatibility
\[
\phi(a^*)=\overline{\phi(a)}
\]
for every \(a\in K\). For a matrix \(A\) over \(K\), \(A^\dagger\) denotes the conjugate transpose with respect to the involution, so \((A^\dagger)_{ij}=A_{ji}^*\). For a complex matrix \(B\), \(B^{\mathrm H}\) denotes its usual conjugate transpose. All matrix products are composed in the usual order: the right-hand factor acts first on a column vector.

For an \(n\times n\) matrix \(H=(H_{ij})\) over \(K\), write \(H_\phi=(\phi(H_{ij}))\) for the complex matrix obtained by applying \(\phi\) entrywise. The hypothesis that \(H_\phi\) is positive definite means that \(H_\phi\) is Hermitian and \(w^{\mathrm H}H_\phi w>0\) for every nonzero complex column vector \(w\). The condition that the multiplication map \(x\mapsto E x\) is injective means that the columns of \(E\) are linearly independent over \(K\).

<!-- lean: Bl.HermitianVanishing.goal1 -->
**Theorem 1 (Existence and uniqueness of the \(H\)-orthogonal projection).** Let \(K\) be a number field with involution \(a\mapsto a^*\), let \(v_0\) be an infinite place whose complex embedding \(\phi\) satisfies \(\phi(a^*)=\overline{\phi(a)}\) for all \(a\in K\), let \(n,d\) be natural numbers, let \(H\) be an \(n\times n\) matrix over \(K\) such that \(H_\phi\) is positive definite, and let \(E\) be an \(n\times d\) matrix over \(K\) whose multiplication map \(x\mapsto E x\) is injective. Put
\[
M=E^\dagger H E,\qquad P=M^{-1}E^\dagger H.
\]
Then:

1. \(H^\dagger=H\).
2. \(\det H\) is a unit in \(K\); equivalently, \(H\) is invertible.
3. \(\det M\) is a unit in \(K\); equivalently, \(M\) is invertible.
4. \(P E=I_d\) and \((E^\dagger H)(I_n-E P)=0\).
5. If a \(d\times n\) matrix \(Q\) satisfies \(Q E=I_d\) and \((E^\dagger H)(I_n-E Q)=0\), then \(Q=P\).

**Proof.** We first prove two consequences of positive definiteness.

First, if \(y\in K^n\) and \(y^\dagger H y=0\), then \(y=0\). Indeed, suppose \(y\ne0\). Since \(\phi\) is a field homomorphism, it is injective, so \(\phi(y)\ne0\). Positive definiteness of \(H_\phi\) gives
\[
\phi(y)^{\mathrm H}H_\phi \phi(y)>0.
\]
On the other hand, the compatibility \(\phi(a^*)=\overline{\phi(a)}\) implies
\[
\phi(y^\dagger H y)=\phi(y)^{\mathrm H}H_\phi \phi(y).
\]
Since \(y^\dagger H y=0\), the left-hand side is \(0\), a contradiction. This proves the nondegeneracy assertion.

Second, \(H^\dagger=H\). Since \(H_\phi\) is positive definite, it is Hermitian. For each pair of indices \(i,j\),
\[
\phi\bigl((H^\dagger)_{ij}\bigr)
=\phi(H_{ji}^*)
=\overline{\phi(H_{ji})}
=\phi(H_{ij}),
\]
where the last equality is the Hermitian property of \(H_\phi\). Since \(\phi\) is injective, it follows that \((H^\dagger)_{ij}=H_{ij}\) for all \(i,j\), hence \(H^\dagger=H\).

Now if \(Hx=0\) for some \(x\in K^n\), then \(x^\dagger Hx=0\), so the nondegeneracy assertion gives \(x=0\). Thus multiplication by \(H\) is injective. Since \(H\) is a square matrix over the field \(K\), it is invertible, and \(\det H\) is a unit. This proves parts 1 and 2.

Next consider \(M=E^\dagger H E\). If \(Mz=0\), then \(z^\dagger Mz=0\). By associativity and the definition of conjugate transpose,
\[
z^\dagger E^\dagger H E z=(Ez)^\dagger H(Ez)=0.
\]
The nondegeneracy assertion applied to the vector \(Ez\) gives \(Ez=0\). Since \(x\mapsto Ex\) is injective, it follows that \(z=0\). Hence \(M\) is injective. As \(M\) is a square \(d\times d\) matrix over \(K\), it is invertible, and \(\det M\) is a unit. This proves part 3.

Define \(P=M^{-1}E^\dagger H\). Since \(M\) is invertible,
\[
P E=M^{-1}E^\dagger H E=M^{-1}M=I_d.
\]
Also,
\[
(E^\dagger H)(I_n-E P)
=E^\dagger H-E^\dagger H E M^{-1}E^\dagger H
=E^\dagger H-M M^{-1}E^\dagger H
=0.
\]
Thus \(P\) satisfies the two required projection identities, proving part 4.

Finally, let \(Q\) satisfy the two identities. From the second identity,
\[
0=(E^\dagger H)(I_n-E Q)=E^\dagger H-E^\dagger H E Q,
\]
so \(E^\dagger H=M Q\). Multiplying on the left by \(M^{-1}\) gives
\[
Q=M^{-1}E^\dagger H=P.
\]
Therefore \(P\) is unique, proving part 5 and completing the theorem.
