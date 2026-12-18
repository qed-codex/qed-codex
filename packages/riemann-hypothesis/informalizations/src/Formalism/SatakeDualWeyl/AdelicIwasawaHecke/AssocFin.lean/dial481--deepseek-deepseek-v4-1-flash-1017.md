---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/AssocFin.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results concern a subgroup \(K\) of a group \(G\) acting by left multiplication on the left-coset space \(G/K\). The central idea is that if \(K\) is commensurated, then every \(K\)-orbit of a coset is finite; consequently, functions whose support is contained in finitely many double cosets \(K s K\) have finite support after translation or inversion of the chosen coset representatives.

Throughout, \(G\) is a group and \(K\le G\). The set \(G/K\) denotes the left cosets of \(K\). For each coset \(x\in G/K\), let \(\rho(x)\in G\) be a chosen representative, so that \(x=\rho(x)K\). The subgroup \(K\) acts on \(G/K\) by left multiplication, \(u\cdot xK=(ux)K\). We call \(K\) commensurated if for every \(t\in G\), the subgroup \(K\cap tKt^{-1}\) has finite index in \(K\). For a set \(V\) with a distinguished element \(0_V\), and a function \(f:G\to V\), write \(\operatorname{supp}(f)=\{w\in G: f(w)\neq 0_V\}\). We say that \(f\) has finite double-coset support if there is a finite subset \(S\subseteq G\) such that \(\operatorname{supp}(f)\subseteq\bigcup_{u\in S} K u K\).

<!-- lean: Formalism.UG.P.stabilizer_coset_eq -->
**Lemma 1 (Stabilizer of a left coset).** Let \(s\in G\). Under the left action of \(K\) on \(G/K\), the stabilizer of the coset \(sK\) is the subgroup \(K\cap sKs^{-1}\) of \(K\). Equivalently, an element \(u\in K\) stabilizes \(sK\) if and only if \(s^{-1}us\in K\).

Proof. For \(u\in K\), one has \(u\cdot sK=sK\) exactly when \(usK=sK\), which is equivalent to \(s^{-1}us\in K\). This condition says \(u=s(s^{-1}us)s^{-1}\in sKs^{-1}\), and since \(u\in K\), it is equivalent to \(u\in K\cap sKs^{-1}\). \(\square\)

<!-- lean: Formalism.UG.P.orbit_coset_finite -->
**Theorem 2 (Finiteness of a coset orbit under a commensurated subgroup).** If \(K\) is commensurated, then for every \(r\in G\), the \(K\)-orbit of \(rK\) in \(G/K\) is finite.

Proof. By the orbit-stabilizer theorem, the orbit of \(rK\) is in bijection with \(K/\operatorname{Stab}_K(rK)\), where \(\operatorname{Stab}_K(rK)\) is the stabilizer of \(rK\) in \(K\). By Lemma 1, \(\operatorname{Stab}_K(rK)=K\cap rKr^{-1}\). Since \(K\) is commensurated, the index of \(K\cap rKr^{-1}\) in \(K\) is finite. Hence \(K/\operatorname{Stab}_K(rK)\) is finite, and therefore the orbit of \(rK\) is finite. \(\square\)

<!-- lean: Formalism.UG.P.finite_supp_translate -->
**Theorem 3 (Finiteness of a translated support over cosets).** Let \(K\) be commensurated. Let \(V\) be a set with a distinguished element \(0_V\), and let \(f:G\to V\) have finite double-coset support. For every \(h\in G\), the set
\[
T_h=\{x\in G/K: f(h\rho(x))\neq 0_V\}
\]
is finite.

Proof. Choose a finite subset \(S\subseteq G\) such that \(\operatorname{supp}(f)\subseteq\bigcup_{q\in S} K q K\). For each \(q\in S\), Theorem 2 shows that the \(K\)-orbit of \(qK\) is finite. If \(x\in T_h\), then \(h\rho(x)\in\operatorname{supp}(f)\), so there exist \(q\in S\) and \(a,b\in K\) with \(h\rho(x)=a q b\). Hence
\[
x=\rho(x)K=h^{-1}a q bK=h^{-1}a qK
\]
because \(b\in K\). Thus \(x\) is obtained from \(qK\) by first acting by \(a\in K\), then by \(h^{-1}\). Therefore \(x\) lies in the image of the orbit of \(qK\) under left multiplication by \(h^{-1}\). The set \(T_h\) is contained in the union over the finite set \(S\) of these finite images, so \(T_h\) is finite. \(\square\)

<!-- lean: Formalism.UG.P.finite_supp_inv -->
**Theorem 4 (Finiteness of an inverse-translated support over cosets).** Let \(K\) be commensurated. Let \(W\) be a set with a distinguished element \(0_W\), and let \(\phi:G\to W\) have finite double-coset support. For every \(g\in G\), the set
\[
U_g=\{y\in G/K: \phi(\rho(y)^{-1}g)\neq 0_W\}
\]
is finite.

Proof. Choose a finite subset \(S'\subseteq G\) such that \(\operatorname{supp}(\phi)\subseteq\bigcup_{p\in S'} K p K\). For each \(p\in S'\), Theorem 2 applied to \(p^{-1}\) shows that the \(K\)-orbit of \(p^{-1}K\) is finite. If \(y\in U_g\), then \(\rho(y)^{-1}g\in\operatorname{supp}(\phi)\), so there exist \(p\in S'\) and \(c,d\in K\) with \(\rho(y)^{-1}g=c p d\). Then
\[
\rho(y)=g d^{-1}p^{-1}c^{-1}.
\]
Since \(c^{-1}\in K\),
\[
y=\rho(y)K=g d^{-1}p^{-1}c^{-1}K=g d^{-1}p^{-1}K.
\]
Thus \(y\) is obtained from \(p^{-1}K\) by first acting by \(d^{-1}\in K\), then by \(g\). Therefore \(y\) lies in the image of the orbit of \(p^{-1}K\) under left multiplication by \(g\). The set \(U_g\) is contained in the union over the finite set \(S'\) of these finite images, so \(U_g\) is finite. \(\square\)
