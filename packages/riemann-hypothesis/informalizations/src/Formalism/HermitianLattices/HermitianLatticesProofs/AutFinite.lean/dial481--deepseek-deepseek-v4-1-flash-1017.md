---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/AutFinite.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves two finiteness results for a trace-positive Hermitian form on a lattice. The first says that a lattice has only finitely many vectors whose trace-norm is bounded above by any fixed rational number. The second upgrades this to finiteness of the group of lattice-preserving isometries of the form. The central mechanism is theta-kernel decay for the first result, and restriction of an isometry to a finite generating set of the lattice for the second.

Let \(K\) be a number field equipped with an involution, and let \(\mathcal O_K\) be its ring of integers. Let \(V\) be a \(K\)-vector space equipped with a compatible \(\mathcal O_K\)-module structure, meaning that the \(\mathcal O_K\)-action is the restriction of the \(K\)-action. Let
\[
\operatorname{Tr}_{K/\mathbb Q}:K\to \mathbb Q
\]
be the field trace. A star-sesquilinear form is a map \(h:V\times V\to K\) that is \(K\)-linear in the second variable and conjugate-linear in the first variable with respect to the involution on \(K\). The form is trace-positive if
\[
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(v,v)\bigr)>0
\]
for every nonzero \(v\in V\). An \(\mathcal O_K\)-lattice in \(V\) is an \(\mathcal O_K\)-submodule \(L\subseteq V\) that is finitely generated over \(\mathcal O_K\) and spans \(V\) over \(K\).

<!-- lean: Formalism.HermitianLatticesTheory.autFinite_short -->
**Theorem 1 (Bounded trace points in a lattice).** Let \(K\) be a number field with an involution, let \(V\) be a \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, and let \(h\) be a star-sesquilinear form on \(V\). Assume \(h\) is trace-positive. Let \(L\) be an \(\mathcal O_K\)-lattice in \(V\). For every rational number \(\rho\), the set
\[
B(\rho)=\left\{v\in L:\operatorname{Tr}_{K/\mathbb Q}\bigl(h(v,v)\bigr)\le \rho\right\}
\]
is finite.

**Proof.** Consider the complex-valued theta kernel
\[
q(v)=\exp\left(\pi i^{2}\operatorname{Tr}_{K/\mathbb Q}\bigl(h(v,v)\bigr)\right),
\]
where \(i^{2}=-1\). Since \(i^{2}=-1\), this is
\[
q(v)=\exp\left(-\pi \operatorname{Tr}_{K/\mathbb Q}\bigl(h(v,v)\bigr)\right),
\]
and therefore
\[
\lvert q(v)\rvert
=
\exp\left(-\pi \operatorname{Tr}_{K/\mathbb Q}\bigl(h(v,v)\bigr)\right).
\]
The theta-summability result for trace-positive forms on lattices says that for every \(\varepsilon>0\), all but finitely many \(v\in L\) satisfy \(\lvert q(v)\rvert<\varepsilon\). The trace-positivity of \(h\) and the lattice property of \(L\) are used here.

Now take \(\varepsilon=\exp(-\pi \rho)\). If \(v\in L\) and
\[
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(v,v)\bigr)\le \rho,
\]
then, because \(\pi>0\),
\[
\lvert q(v)\rvert
=
\exp\left(-\pi \operatorname{Tr}_{K/\mathbb Q}\bigl(h(v,v)\bigr)\right)
\ge
\exp(-\pi \rho)
=
\varepsilon.
\]
Thus every element of \(B(\rho)\) lies in the finite exceptional set where \(\lvert q(v)\rvert\ge \varepsilon\). Hence \(B(\rho)\) is finite. \(\square\)

We now state the automorphism finiteness property. Let \(\operatorname{Aut}_K(V)\) be the group of \(K\)-linear automorphisms of \(V\). For \(g\in \operatorname{Aut}_K(V)\), write \(g(L)=\{g(\ell):\ell\in L\}\). The form \(h\) is symmetric if \(h(x,y)=\overline{h(y,x)}\) for all \(x,y\in V\), where the bar denotes the involution on \(K\).

The automorphism finiteness property asserts that, when \(V\) is finite-dimensional over \(K\), the set
\[
\mathcal A
=
\left\{
g\in \operatorname{Aut}_K(V):
h(gx,gy)=h(x,y)\ \text{for all }x,y\in V,
\quad g(L)=L
\right\}
\]
is finite for every symmetric trace-positive star-sesquilinear form \(h\) and every \(\mathcal O_K\)-lattice \(L\subseteq V\).

<!-- lean: Formalism.HermitianLatticesTheory.autFinite -->
**Theorem 2 (Finiteness of lattice-preserving isometries).** Let \(K\) be a number field with an involution, let \(V\) be a finite-dimensional \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, let \(h\) be a symmetric trace-positive star-sesquilinear form on \(V\), and let \(L\) be an \(\mathcal O_K\)-lattice in \(V\). Then the set \(\mathcal A\) of \(K\)-linear automorphisms \(g\) of \(V\) satisfying
\[
h(gx,gy)=h(x,y)\quad\text{for all }x,y\in V,
\qquad
g(L)=L
\]
is finite.

**Proof.** Because \(L\) is an \(\mathcal O_K\)-lattice, it is finitely generated over \(\mathcal O_K\). Choose a finite generating set \(S\subseteq L\) for \(L\) over \(\mathcal O_K\). Define
\[
R=\sum_{s\in S}\operatorname{Tr}_{K/\mathbb Q}\bigl(h(s,s)\bigr)\in \mathbb Q.
\]
By trace-positivity, each summand is nonnegative: it is positive for \(s\neq 0\), and it is \(0\) for \(s=0\) because \(h(0,0)=0\). Hence
\[
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(s,s)\bigr)\le R
\]
for every \(s\in S\).

Applying Theorem 1 to the lattice \(L\) and the rational threshold \(R\), the set
\[
B(R)=\left\{v\in L:\operatorname{Tr}_{K/\mathbb Q}\bigl(h(v,v)\bigr)\le R\right\}
\]
is finite.

Define the restriction map
\[
\Phi:\mathcal A\to B(R)^S,
\qquad
\Phi(g)(s)=g(s).
\]
It is well defined: if \(g\in\mathcal A\) and \(s\in S\subseteq L\), then \(g(L)=L\) gives \(g(s)\in L\), and form preservation gives
\[
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(g(s),g(s))\bigr)
=
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(s,s)\bigr)
\le R,
\]
so \(g(s)\in B(R)\). Since \(S\) and \(B(R)\) are finite, the product \(B(R)^S\) is finite, hence the image of \(\Phi\) is finite.

It remains to show that \(\Phi\) is injective. Suppose \(g_1,g_2\in\mathcal A\) have the same values on \(S\). Since \(S\) generates \(L\) over \(\mathcal O_K\), every element of \(L\) is an \(\mathcal O_K\)-linear combination of elements of \(S\), hence also a \(K\)-linear combination. Thus \(L\subseteq \operatorname{span}_K S\). Since \(L\) is a lattice, it spans \(V\) over \(K\), so
\[
V=\operatorname{span}_K L\subseteq \operatorname{span}_K S.
\]
Therefore \(S\) spans \(V\) over \(K\). The two \(K\)-linear maps \(g_1\) and \(g_2\) agree on \(S\), so they agree on all of \(V\). Hence \(g_1=g_2\). Thus \(\Phi\) is injective, and \(\mathcal A\) is finite. \(\square\)
