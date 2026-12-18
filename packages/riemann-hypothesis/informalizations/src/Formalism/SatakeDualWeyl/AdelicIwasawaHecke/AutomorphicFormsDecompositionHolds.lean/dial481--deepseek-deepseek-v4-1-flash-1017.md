---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/AutomorphicFormsDecompositionHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(G\) be a group and let \(\Gamma,K\le G\) be subgroups. Write \(\mathcal C=\Gamma\backslash G/K\) for the set of double cosets and, for \(g\in G\), write \([g]=\Gamma g K\). For \(y\in G\), let
\[
\operatorname{Stab}_{\Gamma,K}(y)=\{\gamma\in\Gamma:y^{-1}\gamma y\in K\},
\]
where \(\gamma\) is identified with its image in \(G\). For a commutative ring \(k\), a \(k\)-module \(W\), and a representation \(\rho_K\) of \(K\) on \(W\), let \(\mathcal A_{\Gamma,K,\rho_K}\) be the \(k\)-submodule of all functions \(f:G\to W\) satisfying
\[
f(\gamma g\kappa)=\rho_K(\kappa^{-1})\bigl(f(g)\bigr)
\]
for all \(\gamma\in\Gamma\), \(g\in G\), and \(\kappa\in K\). This is the space of automorphic forms of level \(K\) with values in \(W\), left-invariant under \(\Gamma\) and right-equivariant under \(K\) through \(\rho_K\).

The main result is the finite-generation theorem: if the double-coset set \(\mathcal C\) is finite and \(k\) is Noetherian and \(W\) is a finitely generated \(k\)-module, then \(\mathcal A_{\Gamma,K,\rho_K}\) is a finitely generated \(k\)-module. The central idea is to choose one representative from each double coset and to show that every element of \(\mathcal A_{\Gamma,K,\rho_K}\) is determined by its values on those representatives; the resulting evaluation map is an injection into a finite direct sum of copies of \(W\).

<!-- lean: Formalism.UG.P.mem_AMFK_iff -->
**Lemma 1 (Membership criterion for the automorphic-form space).** Let \(k\) be a commutative ring, let \(W\) be a \(k\)-module, let \(\rho_K\) be a representation of \(K\) on \(W\), and let \(f:G\to W\). Then \(f\in\mathcal A_{\Gamma,K,\rho_K}\) if and only if
\[
f(\gamma g\kappa)=\rho_K(\kappa^{-1})\bigl(f(g)\bigr)
\]
for all \(\gamma\in\Gamma\), \(g\in G\), and \(\kappa\in K\).

This is precisely the defining transformation law of \(\mathcal A_{\Gamma,K,\rho_K}\). The left \(\Gamma\)-action is untwisted, while the right \(K\)-action is twisted by the inverse of \(\rho_K\).

<!-- lean: Formalism.UG.P.exists_rep -->
**Lemma 2 (Decomposition relative to a double-coset section).** Let \(s:\mathcal C\to G\) satisfy \([s(c)]=c\) for every \(c\in\mathcal C\). Then for every \(g\in G\) there exist \(\gamma\in\Gamma\) and \(\kappa\in K\) such that
\[
g=\gamma\, s([g])\,\kappa.
\]

Indeed, the hypothesis gives \([s([g])]=[g]\). By the definition of double cosets, two elements \(x,y\in G\) have the same \(\Gamma\)-\(K\)-double coset exactly when \(y=\gamma x\kappa\) for some \(\gamma\in\Gamma\) and \(\kappa\in K\). Applying this with \(x=s([g])\) and \(y=g\) gives the asserted decomposition.

<!-- lean: Formalism.UG.P.mk_of_eq -->
**Lemma 3 (Double coset of a represented element).** Let \(s:\mathcal C\to G\) satisfy \([s(c)]=c\) for every \(c\in\mathcal C\). Let \(c\in\mathcal C\), \(g\in G\), \(\gamma\in\Gamma\), and \(\kappa\in K\). If
\[
g=\gamma\,s(c)\,\kappa,
\]
then \([g]=c\).

Since \(g\) lies in the double coset \(\Gamma s(c)K\), its double coset is \([s(c)]\), which is \(c\) by the section hypothesis.

<!-- lean: Formalism.UG.P.rho_eq_of_eq -->
**Lemma 4 (Independence of the \(\Gamma\)-factor under a stabilizer condition).** Let \(\sigma\) be a representation of \(\Gamma\) on a \(k\)-module \(W\). Let \(y\in G\) and \(v\in W\). Suppose that
\[
\sigma(\gamma)v=v
\]
for every \(\gamma\in\Gamma\) with \(y^{-1}\gamma y\in K\). If \(\gamma,\gamma'\in\Gamma\), \(\kappa,\kappa'\in K\), and
\[
\gamma y\kappa=\gamma' y\kappa',
\]
then
\[
\sigma(\gamma)v=\sigma(\gamma')v.
\]

From the equality \(\gamma y\kappa=\gamma' y\kappa'\) one obtains
\[
y^{-1}\bigl(\gamma'^{-1}\gamma\bigr)y=\kappa'\kappa^{-1}.
\]
The right-hand side lies in \(K\), so \(\gamma'^{-1}\gamma\in\operatorname{Stab}_{\Gamma,K}(y)\). By hypothesis, \(\sigma(\gamma'^{-1}\gamma)v=v\). Using multiplicativity of \(\sigma\),
\[
\sigma(\gamma)v
=\sigma\bigl(\gamma'(\gamma'^{-1}\gamma)\bigr)v
=\sigma(\gamma')\bigl(\sigma(\gamma'^{-1}\gamma)v\bigr)
=\sigma(\gamma')v.
\]

<!-- lean: Formalism.UG.P.extend -->
**Definition 1 (Extension from double-coset representatives).** Let \(s:\mathcal C\to G\) satisfy \([s(c)]=c\) for every \(c\in\mathcal C\). Let \(\sigma\) be a representation of \(\Gamma\) on \(W\), and let \(w:\mathcal C\to W\). For each \(g\in G\), choose a decomposition
\[
g=\gamma\,s([g])\,\kappa
\]
with \(\gamma\in\Gamma\) and \(\kappa\in K\), as provided by Lemma 2, and define
\[
E_{s,\sigma,w}(g)=\sigma(\gamma)\bigl(w([g])\bigr).
\]
This gives a function \(E_{s,\sigma,w}:G\to W\) depending on the chosen decompositions.

<!-- lean: Formalism.UG.P.extend_eq -->
**Theorem 1 (Evaluation formula for the extension).** Let \(s:\mathcal C\to G\) satisfy \([s(c)]=c\) for every \(c\in\mathcal C\). Let \(\sigma\) be a representation of \(\Gamma\) on \(W\), and let \(w:\mathcal C\to W\). Suppose that for every \(c\in\mathcal C\) and every \(\gamma\in\operatorname{Stab}_{\Gamma,K}(s(c))\),
\[
\sigma(\gamma)\bigl(w(c)\bigr)=w(c).
\]
Then for every \(c\in\mathcal C\), \(g\in G\), \(\gamma\in\Gamma\), and \(\kappa\in K\) with
\[
g=\gamma\,s(c)\,\kappa,
\]
one has
\[
E_{s,\sigma,w}(g)=\sigma(\gamma)\bigl(w(c)\bigr).
\]

By Lemma 3, \([g]=c\). Let the chosen decomposition used in Definition 1 be
\[
g=\alpha\,s([g])\,\beta=\alpha\,s(c)\,\beta
\]
with \(\alpha\in\Gamma\) and \(\beta\in K\). Then
\[
\alpha\,s(c)\,\beta=\gamma\,s(c)\,\kappa.
\]
Lemma 4, applied with \(y=s(c)\) and \(v=w(c)\), uses the stabilizer hypothesis to give
\[
\sigma(\alpha)\bigl(w(c)\bigr)=\sigma(\gamma)\bigl(w(c)\bigr).
\]
Therefore
\[
E_{s,\sigma,w}(g)
=\sigma(\alpha)\bigl(w([g])\bigr)
=\sigma(\alpha)\bigl(w(c)\bigr)
=\sigma(\gamma)\bigl(w(c)\bigr).
\]

<!-- lean: Formalism.UG.P.automorphic_forms_level_finite_holds -->
**Theorem 2 (Finite generation of automorphic forms at finite level).** Let \(G\) be a group, let \(\Gamma,K\le G\) be subgroups, let \(k\) be a commutative Noetherian ring, let \(W\) be a finitely generated \(k\)-module, and let \(\rho_K\) be a representation of \(K\) on \(W\). If the double-coset set \(\mathcal C=\Gamma\backslash G/K\) is finite, then \(\mathcal A_{\Gamma,K,\rho_K}\) is a finitely generated \(k\)-module.

Choose a section \(r:\mathcal C\to G\) with \([r(c)]=c\) for every \(c\in\mathcal C\), and define the evaluation map
\[
L:\mathcal A_{\Gamma,K,\rho_K}\longrightarrow \{\mathcal C\to W\},
\qquad
L(f)(c)=f(r(c)).
\]
This map is \(k\)-linear. It is injective: if \(L(f)=L(g)\), then for any \(x\in G\), Lemma 2 gives \(\gamma\in\Gamma\) and \(\kappa\in K\) with
\[
x=\gamma\,r([x])\,\kappa.
\]
Using the transformation law of Lemma 1,
\[
f(x)=\rho_K(\kappa^{-1})\bigl(f(r([x]))\bigr)
=\rho_K(\kappa^{-1})\bigl(g(r([x]))\bigr)
=g(x).
\]
Hence \(f=g\), so \(L\) is injective.

Since \(\mathcal C\) is finite and \(W\) is a finitely generated \(k\)-module, the module of functions \(\mathcal C\to W\) is a finitely generated \(k\)-module. The Noetherian hypothesis on \(k\) ensures that its submodules are finitely generated as well; equivalently, the image of \(L\), and hence \(\mathcal A_{\Gamma,K,\rho_K}\), is a finitely generated \(k\)-module.
