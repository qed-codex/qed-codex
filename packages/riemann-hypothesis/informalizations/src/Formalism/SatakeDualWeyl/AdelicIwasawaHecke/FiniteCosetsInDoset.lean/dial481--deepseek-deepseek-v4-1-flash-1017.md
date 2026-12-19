---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FiniteCosetsInDoset.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** Let \(G\) be a group and let \(K\le G\). The central point of this module is that commensuration of \(K\) forces strong finiteness properties on the left cosets of \(K\). More precisely, if \(K\) is commensurated, then for every \(s\in G\) the subgroup \(K\cap sKs^{-1}\) has finite index in \(K\), so \(K/(K\cap sKs^{-1})\) is finite. Using an explicit representative identity for this quotient, one shows that only finitely many left cosets of \(K\) have their chosen representative inside a fixed double coset \(K s K\). Consequently, any function on \(G\) with zero whose nonzero values are supported in \(K S K\) for a finite set \(S\subseteq G\) is nonzero on the chosen representatives of only finitely many left cosets of \(K\).

Let \(G\) be a group and \(K\le G\). Write \(G/K\) for the set of left cosets \(gK\), even when \(K\) is not normal. For \(x\in G/K\), let \(r(x)\in G\) denote its chosen representative, so \(x=r(x)K\). For \(w\in G\), write \(wKw^{-1}=\{wkw^{-1}:k\in K\}\). The subgroup \(K\) is called commensurated if, for every \(w\in G\), the subgroup \(K\cap wKw^{-1}\) has finite index in \(K\).

For a set \(A\) with a distinguished element \(0\), a function \(f:G\to A\) is said to have finite double-coset support with respect to \(K\) if there exists a finite set \(S\subseteq G\) such that whenever \(f(g)\ne 0\), there exist \(t\in S\) and \(u,v\in K\) with \(g=u t v\). Equivalently, every nonzero value of \(f\) occurs on an element of \(K t K=\{u t v:u,v\in K\}\) for some \(t\in S\).

<!-- lean: Formalism.UG.P.conjInter -->
**Definition 1 (Intersection with a conjugate).** For \(s\in G\), define
\[
K_s=K\cap sKs^{-1}=\{k\in K:s^{-1}ks\in K\}.
\]
This is a subgroup of \(K\).

<!-- lean: Formalism.UG.P.finite_quot_conjInter -->
**Theorem 2 (Finiteness of the quotient by a conjugate intersection).** If \(K\) is commensurated, then for every \(s\in G\) the subgroup \(K_s\) has finite index in \(K\), and the quotient \(K/K_s\) of left cosets is finite.

*Proof.* By the definition of commensuration, the subgroup \(K\cap sKs^{-1}=K_s\) has finite index in \(K\). Finite index means exactly that the set of left cosets \(K/K_s\) is finite. This is the only use of commensuration. \(\square\)

<!-- lean: Formalism.UG.P.mul_eq_out_mul -->
**Lemma 3 (Representative identity).** Let \(s\in G\) and \(k\in K\). Write \(\bar k\) for the left coset of \(k\) in \(K/K_s\), and let \(r_s(\bar k)\in K\) be its chosen representative. Then there exists \(k'\in K\) such that
\[
k s = r_s(\bar k)\,s\,k'
\]
in \(G\).

*Proof.* Since \(r_s(\bar k)\) and \(k\) lie in the same left coset modulo \(K_s\), there is \(h\in K_s\) with \(r_s(\bar k)=k h\). Because \(h\in K_s\subseteq sKs^{-1}\), write \(h=s m s^{-1}\) for some \(m\in K\). Set \(k'=m^{-1}\in K\). Then
\[
r_s(\bar k)s k'=k h s m^{-1}=k(s m s^{-1})s m^{-1}=k s.
\]
No commensuration of \(K\) is used in this lemma. \(\square\)

<!-- lean: Formalism.UG.P.finite_cosets_in_doset -->
**Theorem 4 (Finitely many chosen representatives in a double coset).** If \(K\) is commensurated, then for every \(s\in G\) the set
\[
C_s=\{x\in G/K:r(x)\in K s K\}
\]
is finite. Equivalently,
\[
\{x\in G/K:\exists a,b\in K,\ r(x)=a s b\}
\]
is finite.

*Proof.* By Theorem 2, the quotient \(K/K_s\) is finite. For each left coset \(y\in K/K_s\), let \(r_s(y)\in K\) be its chosen representative, and define
\[
\Phi_s(y)=(r_s(y)s)K\in G/K.
\]
The image of \(\Phi_s\) is finite because its domain \(K/K_s\) is finite.

Now let \(x\in C_s\), so \(r(x)=a s b\) with \(a,b\in K\). Apply Lemma 3 to \(k=a\). There exists \(k'\in K\) such that
\[
a s=r_s(\bar a)s k'.
\]
Hence
\[
r(x)=a s b=r_s(\bar a)s (k'b).
\]
Since \(k'b\in K\), the elements \(r_s(\bar a)s\) and \(r(x)\) represent the same left coset of \(K\). Therefore
\[
x=(r_s(\bar a)s)K=\Phi_s(\bar a).
\]
Thus \(C_s\subseteq \Phi_s(K/K_s)\), which is finite. Commensuration is used here through Theorem 2. \(\square\)

<!-- lean: Formalism.UG.P.finite_support_cosets -->
**Theorem 5 (Finiteness of the support on left cosets).** Let \(K\) be commensurated, let \(A\) be a set with a distinguished zero, and let \(f:G\to A\). Assume \(f\) has finite double-coset support with respect to \(K\): there is a finite set \(S\subseteq G\) such that whenever \(f(g)\ne0\), there exist \(t\in S\) and \(u,v\in K\) with \(g=u t v\). Then
\[
\{x\in G/K:f(r(x))\ne0\}
\]
is finite.

*Proof.* For each \(t\in S\), let
\[
D_t=\{x\in G/K:r(x)\in K t K\}.
\]
By Theorem 4, each \(D_t\) is finite. If \(f(r(x))\ne0\), the finite double-coset support condition gives \(r(x)\in K t K\) for some \(t\in S\), hence \(x\in D_t\). Therefore the support set is contained in \(\bigcup_{t\in S}D_t\). Since \(S\) is finite and each \(D_t\) is finite, this union is finite, and hence the support set is finite. Commensuration is used only to make each \(D_t\) finite via Theorem 4; the distinguished zero is used to define the support. \(\square\)
