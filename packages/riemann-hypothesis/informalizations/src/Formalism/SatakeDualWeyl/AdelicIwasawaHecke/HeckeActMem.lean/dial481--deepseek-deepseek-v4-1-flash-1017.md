---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/HeckeActMem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves that a Hecke algebra attached to a commensurated subgroup \(K\) of a group \(G\) acts on a space of automorphic forms valued in a representation of another subgroup \(\Gamma\). The central results are that the action preserves the automorphic-form space and that convolution of Hecke functions corresponds to composition of the action. The key technical point is that commensuration of \(K\) makes the support of a Hecke function finite on the coset quotient \(G/K\), which allows the sums defining the action and convolution to be treated as finite sums.

Let \(G\) be a group and \(K\le G\) a subgroup. We write \(G/K\) for the set of left cosets \(gK\). For each coset \(C\in G/K\), choose a representative \(r(C)\in G\) with \(C=r(C)K\).

A function \(f:G\to k\), where \(k\) is a commutative ring, is \(K\)-bi-invariant if
\[
f(a g b)=f(g)
\]
for all \(a,b\in K\) and \(g\in G\). It has finite \(K\)-double-coset support if there is a finite set \(S\subseteq G\) such that \(f(g)\ne0\) implies \(g=p s q\) for some \(s\in S\) and \(p,q\in K\). The Hecke space \(\mathcal H_k(K)\) is the \(k\)-submodule of all \(K\)-bi-invariant functions \(G\to k\) with finite \(K\)-double-coset support.

A subgroup \(K\le G\) is commensurated if, for every \(s\in G\), the subgroup \(K\cap sKs^{-1}\) has finite index in \(K\).

Let \(\Gamma\le G\), let \(W\) be a \(k\)-module, and let \(\rho\) be a linear representation of \(\Gamma\) on \(W\). The automorphic-form space \(\mathcal A_k(\Gamma,K,\rho)\) consists of all functions \(\phi:G\to W\) satisfying
\[
\phi(\gamma g\kappa)=\rho(\gamma)\phi(g)
\]
for all \(\gamma\in\Gamma\), \(g\in G\), and \(\kappa\in K\).

For \(f\in\mathcal H_k(K)\) and \(\phi:G\to W\), the Hecke action is
\[
(f\cdot\phi)(g)
=
\sum_{C\in G/K} f(r(C))\,\phi(g\,r(C)),
\]
where the sum is the formal finite sum over \(G/K\). Under the Hecke hypotheses its support is finite by Theorem 3 below. For \(f_1,f_2\in\mathcal H_k(K)\), the convolution is
\[
(f_1 * f_2)(g)
=
\sum_{C\in G/K}
f_1(r(C))\,
f_2(r(C)^{-1}g).
\]

<!-- lean: Formalism.UG.P.out_smul -->
**Theorem 1 (Representative of a left translate).** Let \(K\le G\), \(t\in G\), and \(X\in G/K\). There exists \(\eta\in K\) such that
\[
r(t\cdot X)=t\,r(X)\,\eta.
\]

**Proof.** The cosets \(t\cdot X\) and \(t\,r(X)K\) coincide. Since \(r(t\cdot X)\) represents the former coset, the elements \(t\,r(X)\) and \(r(t\cdot X)\) lie in the same left coset modulo \(K\). Hence there is \(\eta\in K\) with \(r(t\cdot X)=t\,r(X)\eta\). \(\square\)

<!-- lean: Formalism.UG.P.finsum_out_mul -->
**Theorem 2 (Sum over a left translate).** Let \(M\) be an additive commutative monoid, \(K\le G\), \(u\in G\), and \(F:G\to M\). Assume that
\[
F(g\zeta)=F(g)
\]
for all \(g\in G\) and \(\zeta\in K\). Then
\[
\sum_{Y\in G/K} F(u\,r(Y))
=
\sum_{Y\in G/K} F(r(Y)).
\]

**Proof.** For each \(Y\), Theorem 1 gives \(\zeta_Y\in K\) such that
\[
r(u\cdot Y)=u\,r(Y)\zeta_Y.
\]
Thus \(u\,r(Y)=r(u\cdot Y)\zeta_Y^{-1}\), and the right \(K\)-invariance of \(F\) gives
\[
F(u\,r(Y))=F(r(u\cdot Y)).
\]
The map \(Y\mapsto u\cdot Y\) is a permutation of \(G/K\), so reindexing the sum yields the claim. \(\square\)

<!-- lean: Formalism.UG.P.finite_supp -->
**Theorem 3 (Finite representative support).** Let \(K\le G\) be commensurated and let \(f\in\mathcal H_k(K)\). Then the set
\[
\{Z\in G/K: f(r(Z))\ne0\}
\]
is finite.

**Proof.** Since \(f\in\mathcal H_k(K)\), it is \(K\)-bi-invariant and has finite \(K\)-double-coset support. Choose a finite set \(S\subseteq G\) such that \(f(g)\ne0\) implies \(g=p s q\) for some \(s\in S\) and \(p,q\in K\).

Fix \(s\in S\). Consider the map \(K\to G/K\), \(\xi\mapsto \xi sK\). Its image is finite because \(K\) is commensurated: the subgroup \(K\cap sKs^{-1}\) has finite index in \(K\), and \(\xi sK\) depends only on the coset of \(\xi\) modulo \(K\cap sKs^{-1}\). If \(f(r(Z))\ne0\), then \(r(Z)=p s q\), so
\[
Z=r(Z)\,K=p s qK=p sK,
\]
which lies in the image for \(s\). Therefore the support is contained in the finite union over \(s\in S\) of these images. \(\square\)

<!-- lean: Formalism.UG.P.amf_right -->
**Theorem 4 (Right \(K\)-invariance of automorphic forms).** Let \(k\) be a commutative ring, \(W\) a \(k\)-module, \(\rho\) a representation of \(\Gamma\) on \(W\), and \(\phi\in\mathcal A_k(\Gamma,K,\rho)\). Then for all \(g\in G\) and \(\kappa\in K\),
\[
\phi(g\kappa)=\phi(g).
\]

**Proof.** Apply the defining condition of \(\mathcal A_k(\Gamma,K,\rho)\) with \(\gamma=1\in\Gamma\). Since \(\rho(1)\) is the identity on \(W\),
\[
\phi(g\kappa)=\phi(1\cdot g\cdot\kappa)=\rho(1)\phi(g)=\phi(g).
\]
\(\square\)

<!-- lean: Formalism.UG.P.hecke_act_mem -->
**Theorem 5 (The Hecke action preserves automorphic forms).** Let \(K\le G\) be commensurated, let \(k\) be a commutative ring, let \(W\) be a \(k\)-module, let \(\rho\) be a representation of \(\Gamma\) on \(W\), let \(f\in\mathcal H_k(K)\), and let \(\phi\in\mathcal A_k(\Gamma,K,\rho)\). Then
\[
f\cdot\phi\in\mathcal A_k(\Gamma,K,\rho).
\]

**Proof.** We must show that for every \(\gamma\in\Gamma\), \(g\in G\), and \(\kappa\in K\),
\[
(f\cdot\phi)(\gamma g\kappa)
=
\rho(\gamma)\bigl((f\cdot\phi)(g)\bigr).
\]
For \(C\in G/K\), Theorem 1 gives \(\delta_C\in K\) such that
\[
r(\kappa\cdot C)=\kappa\,r(C)\,\delta_C.
\]
Hence \(r(C)=\kappa^{-1}r(\kappa\cdot C)\delta_C^{-1}\). Since \(f\) is \(K\)-bi-invariant,
\[
f(r(C))=f(r(\kappa\cdot C)).
\]
Since \(\phi\in\mathcal A_k(\Gamma,K,\rho)\),
\[
\phi(\gamma g\kappa\,r(C))
=
\phi(\gamma(g\,r(\kappa\cdot C))\delta_C^{-1})
=
\rho(\gamma)\phi(g\,r(\kappa\cdot C)).
\]
Thus each summand equals
\[
\rho(\gamma)\bigl(f(r(\kappa\cdot C))\phi(g\,r(\kappa\cdot C))\bigr).
\]
Reindexing \(C\mapsto \kappa\cdot C\) and using linearity of \(\rho(\gamma)\), the sum becomes \(\rho(\gamma)\) applied to \((f\cdot\phi)(g)\). The sum is finite because \(f\in\mathcal H_k(K)\) and \(K\) is commensurated, so Theorem 3 makes the support of \(f(r(C))\) finite. Therefore \(f\cdot\phi\in\mathcal A_k(\Gamma,K,\rho)\). \(\square\)

<!-- lean: Formalism.UG.P.hecke_act_mul -->
**Theorem 6 (Associativity of the Hecke action with convolution).** Under the hypotheses of Theorem 5, for all \(f_1,f_2\in\mathcal H_k(K)\) and \(\phi\in\mathcal A_k(\Gamma,K,\rho)\),
\[
(f_1 * f_2)\cdot\phi
=
f_1\cdot(f_2\cdot\phi).
\]

**Proof.** Fix \(g\in G\). Expanding the left side gives
\[
\sum_{Y\in G/K}
\left(
\sum_{X\in G/K}
f_1(r(X))\,
f_2(r(X)^{-1}r(Y))
\right)
\phi(g\,r(Y)).
\]
Expanding the right side gives
\[
\sum_{X\in G/K}
f_1(r(X))
\left(
\sum_{Y\in G/K}
f_2(r(Y))\,
\phi(g\,r(X)\,r(Y))
\right).
\]
For fixed \(X\), apply Theorem 2 to \(u=r(X)\) and
\[
F(h)=f_2(r(X)^{-1}h)\phi(gh).
\]
The hypothesis of Theorem 2 holds: \(f_2\) is \(K\)-bi-invariant, and \(\phi\) is right \(K\)-invariant by Theorem 4. Thus
\[
\sum_{Y\in G/K}
f_2(r(Y))\phi(g\,r(X)\,r(Y))
=
\sum_{Y\in G/K}
f_2(r(X)^{-1}r(Y))\phi(g\,r(Y)).
\]
Therefore the right side becomes the same double sum as the left side.

It remains to justify interchanging the two sums. By Theorem 3, \(f_1\) has finite representative support. For each \(X\) in that finite support, the set of \(Y\) with
\[
f_2(r(X)^{-1}r(Y))\ne0
\]
is finite. Indeed, for any \(w\in G\), Theorem 1 gives \(r(w\cdot Y)=w\,r(Y)\,\varepsilon_Y\) with \(\varepsilon_Y\in K\), so \(K\)-bi-invariance of \(f_2\) yields
\[
f_2(w\,r(Y))=f_2(r(w\cdot Y)).
\]
Since \(Y\mapsto w\cdot Y\) is injective on \(G/K\), the finiteness of the representative support of \(f_2\) implies the finiteness of the translated support. Here the commensuration of \(K\) is used through Theorem 3. Hence the double sum is finite, and the order of summation may be exchanged. The two sides are equal. \(\square\)
