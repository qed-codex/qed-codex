---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Ipindep.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves the inner-product independence theorem: the imported pairing `ipAMF` on automorphic forms does not depend on the choice of representatives of double cosets. The central mechanism is a stabilizer-conjugation lemma. Replacing a representative \(g\) by \(\gamma g\kappa\), with \(\gamma\in\Gamma\) and \(\kappa\in K\), conjugates the stabilizer inside \(\Gamma\); this conjugation is a bijection. Together with the transformation law for automorphic forms and the invariance of the bilinear form, it makes each summand in the finite double-coset sum unchanged.

Let \(G\) be a group and \(\Gamma,K\le G\). For \(g\in G\), define the stabilizer set
\[
\operatorname{Stab}_g
=
\{\delta\in\Gamma : g^{-1}\delta g\in K\}.
\]
This is the set called `stabAt Γ K g` in the formal development.

**Lemma 1 (stabilizer membership after left and right multiplication).**  
Let \(g\in G\), \(\gamma\in\Gamma\), \(\kappa\in K\), and \(\delta\in\Gamma\). Then
\[
\delta\in\operatorname{Stab}_{\gamma g\kappa}
\quad\Longleftrightarrow\quad
\gamma^{-1}\delta\gamma\in\operatorname{Stab}_{g}.
\]

Proof. Compute
\[
(\gamma g\kappa)^{-1}\delta(\gamma g\kappa)
=
\kappa^{-1}\bigl(g^{-1}(\gamma^{-1}\delta\gamma)g\bigr)\kappa .
\]
Because \(K\) is a subgroup and \(\kappa\in K\), multiplying an element of \(G\) on the left by \(\kappa^{-1}\) and on the right by \(\kappa\) preserves membership in \(K\). Also \(\gamma^{-1}\delta\gamma\in\Gamma\), since \(\Gamma\) is a subgroup. Hence the displayed expression lies in \(K\) exactly when \(g^{-1}(\gamma^{-1}\delta\gamma)g\in K\), which is precisely the condition \(\gamma^{-1}\delta\gamma\in\operatorname{Stab}_g\). \(\square\)

**Lemma 2 (cardinality invariance).**  
For \(g\in G\), \(\gamma\in\Gamma\), and \(\kappa\in K\),
\[
|\operatorname{Stab}_{\gamma g\kappa}|
=
|\operatorname{Stab}_{g}|.
\]

Proof. By Lemma 1, the map
\[
\delta\mapsto \gamma^{-1}\delta\gamma
\]
sends \(\operatorname{Stab}_{\gamma g\kappa}\) into \(\operatorname{Stab}_g\). Its inverse is \(\eta\mapsto\gamma\eta\gamma^{-1}\), which is again well-defined by Lemma 1. Thus the two stabilizer sets are in bijection and have equal cardinality. \(\square\)

**Main theorem (inner-product independence).**  
Fix a field \(k\) of characteristic zero, a \(k\)-vector space \(W\), and a representation \(\rho\) of \(\Gamma\) on \(W\). Assume that the double-coset class set `ClassSet Γ K` is finite. Let \(B:W\times W\to k\) be a bilinear form invariant under \(\rho\), meaning
\[
B(\rho(\gamma)w,\rho(\gamma)w')=B(w,w')
\]
for all \(\gamma\in\Gamma\) and \(w,w'\in W\). Let \(\sigma,\tau\) be two representative maps from the class set to \(G\): for every class \(c\),
\[
\text{class of }\sigma(c)=c=\text{class of }\tau(c),
\]
equivalently, `DoubleCoset.mk Γ K (σ c) = c` and `DoubleCoset.mk Γ K (τ c) = c`. Assume also that every stabilizer \(\operatorname{Stab}_g\) is finite. Let `AMF k Γ K ρ` be the space of functions \(f:G\to W\) satisfying \(f(\gamma g\kappa)=\rho(\gamma)f(g)\) for all \(\gamma\in\Gamma\), \(g\in G\), \(\kappa\in K\), and define the pairing
\[
\texttt{ipAMF}\,B\,\sigma\,f\,f'
=
\sum_{c\in\texttt{ClassSet}\,\Gamma\,K}
|\operatorname{Stab}_{\sigma(c)}|^{-1}\,
B\bigl(f(\sigma(c)),f'(\sigma(c))\bigr).
\]
Then for all \(f,f'\in\texttt{AMF}\,k\,\Gamma\,K\,\rho\),
\[
\texttt{ipAMF}\,B\,\sigma\,f\,f'
=
\texttt{ipAMF}\,B\,\tau\,f\,f'.
\]
In particular, the pairing does not depend on the choice of double-coset representatives.

Proof. Fix a class \(c\). Since \(\sigma(c)\) and \(\tau(c)\) represent the same double coset, there exist \(\gamma\in\Gamma\) and \(\kappa\in K\) such that
\[
\tau(c)=\gamma\,\sigma(c)\,\kappa .
\]
Membership of \(f\) and \(f'\) in `AMF k Γ K ρ` gives the transformation laws
\[
f(\gamma g\kappa)=\rho(\gamma)f(g),
\qquad
f'(\gamma g\kappa)=\rho(\gamma)f'(g)
\]
for every \(g\in G\). Applying these with \(g=\sigma(c)\) yields
\[
f(\tau(c))=\rho(\gamma)f(\sigma(c)),
\qquad
f'(\tau(c))=\rho(\gamma)f'(\sigma(c)).
\]
By Lemma 2,
\[
|\operatorname{Stab}_{\tau(c)}|
=
|\operatorname{Stab}_{\gamma\sigma(c)\kappa}|
=
|\operatorname{Stab}_{\sigma(c)}|.
\]
Using the invariance of \(B\),
\[
B(f(\tau(c)),f'(\tau(c)))
=
B(\rho(\gamma)f(\sigma(c)),\rho(\gamma)f'(\sigma(c)))
=
B(f(\sigma(c)),f'(\sigma(c))).
\]
Thus the summand of `ipAMF` attached to the class \(c\) is the same for the two representative maps. Since the class set is finite, summing over all classes gives
\[
\texttt{ipAMF}\,B\,\sigma\,f\,f'
=
\texttt{ipAMF}\,B\,\tau\,f\,f'.
\]
\(\square\)
