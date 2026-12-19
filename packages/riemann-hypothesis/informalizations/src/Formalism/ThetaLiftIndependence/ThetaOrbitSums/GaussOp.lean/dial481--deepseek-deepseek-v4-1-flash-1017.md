---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/GaussOp.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the Gauss operator identity: for a finite field, a nontrivial additive character, and a complex-linear representation of the multiplicative group, the Gauss operator and its dual compose to multiplication by the cardinality of the field on the subspace of vectors whose representation sum is zero. The proof reduces each composition to a scalar character sum over the multiplicative group, evaluates that sum using additive-character orthogonality, and then applies the zero-sum hypothesis.

Throughout, let \(\mathbb F\) be a finite field, let \(U=\mathbb F^\times\) be its multiplicative group of nonzero elements, and let \(\iota:U\to\mathbb F\) be the inclusion of a unit as its underlying nonzero field element. Let \(|\mathbb F|\) denote the cardinality of \(\mathbb F\); when it appears as a scalar we use its image in \(\mathbb C\) under the canonical cast. An additive character \(\psi:\mathbb F\to\mathbb C\) is a map satisfying \(\psi(x+y)=\psi(x)\psi(y)\) and \(\psi(0)=1\); it is trivial if it is identically \(1\), and nontrivial if \(\psi\neq 1\).

Let \(V\) be a complex vector space, and let \(\rho:U\to \operatorname{End}_{\mathbb C}(V)\) be a monoid homomorphism from \(U\) to the monoid of complex-linear endomorphisms of \(V\) under composition. Thus for all \(a,b\in U\) and \(w\in V\),
\[
 \rho(a)(\rho(b)w)=\rho(ab)w; 
\]
since \(U\) is a group, \(\rho(c^{-1})\) is the inverse of \(\rho(c)\). For fixed \(\psi\) and \(\rho\), define the Gauss operator and its dual by
\[
 G=\sum_{c\in U}\psi(\iota(c))\,\rho(c),\qquad
 G^*=\sum_{c\in U}\psi(-\iota(c))\,\rho(c^{-1}). 
\]
These are finite sums of complex-linear endomorphisms of \(V\). All sums over \(U\) below are finite.

<!-- lean: Formalism.ThetaLiftIndependence.GaussOperatorLemmas.sum_units_eq_sub -->
**Lemma 1 (Sum over nonzero field elements).** Let \(M\) be an additive abelian group and let \(f:\mathbb F\to M\). Then
\[
 \sum_{u\in U} f(\iota(u))=\sum_{x\in\mathbb F} f(x)-f(0). 
\]

*Proof.* The nonzero elements of \(\mathbb F\) are the complement of \(\{0\}\), and the map \(\iota\) identifies \(U\) with that complement. Therefore the sum over \(U\) is the sum over all field elements except \(0\), which is the full sum minus the value at \(0\). ∎

<!-- lean: Formalism.ThetaLiftIndependence.GaussOperatorLemmas.sum_units_char -->
**Lemma 2 (Unit-sum of an additive character).** Let \(\psi:\mathbb F\to\mathbb C\) be a nontrivial additive character and let \(a\in\mathbb F\). Then
\[
 \sum_{b\in U}\psi(a\,\iota(b))=
\begin{cases}
|\mathbb F|-1, & a=0,\\
-1, & a\neq 0.
\end{cases}
\]
Equivalently, the sum equals \(\bigl(\text{if }a=0\text{ then }|\mathbb F|\text{ else }0\bigr)-1\), with the cardinality regarded as a complex scalar.

*Proof.* Apply Lemma 1 to the function \(x\mapsto \psi(ax)\). Since \(\psi(0)=1\), we obtain
\[
 \sum_{b\in U}\psi(a\,\iota(b))=\sum_{x\in\mathbb F}\psi(ax)-1. 
\]
If \(a=0\), every term \(\psi(0)=1\), so the full-field sum is \(|\mathbb F|\). If \(a\neq0\), multiplication by \(a\) is a bijection of \(\mathbb F\), and the standard orthogonality of a nontrivial additive character on a finite field gives
\[
 \sum_{x\in\mathbb F}\psi(ax)=0. 
\]
Hence the stated formula. ∎

<!-- lean: Formalism.ThetaLiftIndependence.GaussOperatorLemmas.core -->
**Lemma 3 (Core Gauss sum identity).** Let \(\psi:\mathbb F\to\mathbb C\) be a nontrivial additive character, let \(\rho:U\to\operatorname{End}_{\mathbb C}(V)\) be as above, and let \(w\in V\) satisfy
\[
 \sum_{c\in U}\rho(c)w=0. 
\]
Then
\[
 \sum_{e\in U}\left(\sum_{d\in U}\psi((\iota(e)-1)\iota(d))\right)\rho(e)w=|\mathbb F|\,w. 
\]

*Proof.* By Lemma 2 applied to \(a=\iota(e)-1\), the inner sum is \(|\mathbb F|-1\) when \(\iota(e)-1=0\), that is, when \(e=1\), and is \(-1\) when \(e\neq1\). Thus
\[
 \sum_{e\in U}\left(\sum_{d\in U}\psi((\iota(e)-1)\iota(d))\right)\rho(e)w
=(|\mathbb F|-1)\rho(1)w-\sum_{\substack{e\in U\\ e\neq1}}\rho(e)w. 
\]
Since \(\rho(1)w=w\), and the zero-sum hypothesis gives
\[
 \sum_{\substack{e\in U\\ e\neq1}}\rho(e)w=-w, 
\]
the displayed sum equals \((|\mathbb F|-1)w+w=|\mathbb F|\,w\). ∎

<!-- lean: Formalism.ThetaLiftIndependence.gaussOp_eq -->
**Theorem 4 (Gauss operator identity).** Let \(\psi:\mathbb F\to\mathbb C\) be a nontrivial additive character, let \(\rho:U\to\operatorname{End}_{\mathbb C}(V)\) be as above, and let \(v\in V\) satisfy
\[
 \sum_{c\in U}\rho(c)v=0. 
\]
Then
\[
 G(G^*v)=|\mathbb F|\,v,\qquad G^*(Gv)=|\mathbb F|\,v. 
\]

*Proof.* First compute \(G(G^*v)\). Using the definitions, the multiplicativity of \(\rho\) and \(\psi\), and the relation \(\rho(a)(\rho(b)w)=\rho(ab)w\),
\[
 G(G^*v)
=\sum_{c\in U}\sum_{d\in U}\psi(\iota(c))\psi(-\iota(d))\rho(c)(\rho(d^{-1})v)
=\sum_{c\in U}\sum_{d\in U}\psi(\iota(c)-\iota(d))\rho(c d^{-1})v. 
\]
For fixed \(d\in U\), the change of variable \(e=c d^{-1}\), equivalently \(c=e d\), is a bijection of \(U\). Hence
\[
 G(G^*v)
=\sum_{d\in U}\sum_{e\in U}\psi((\iota(e)-1)\iota(d))\rho(e)v
=\sum_{e\in U}\left(\sum_{d\in U}\psi((\iota(e)-1)\iota(d))\right)\rho(e)v. 
\]
Applying Lemma 3 to \(v\) gives \(G(G^*v)=|\mathbb F|\,v\).

Similarly,
\[
 G^*(Gv)
=\sum_{c\in U}\sum_{d\in U}\psi(-\iota(c))\psi(\iota(d))\rho(c^{-1})(\rho(d)v)
=\sum_{c\in U}\sum_{d\in U}\psi(\iota(d)-\iota(c))\rho(c^{-1}d)v. 
\]
For fixed \(c\in U\), the change of variable \(e=c^{-1}d\), equivalently \(d=c e\), is a bijection of \(U\). Thus
\[
 G^*(Gv)
=\sum_{c\in U}\sum_{e\in U}\psi(\iota(c)(\iota(e)-1))\rho(e)v
=\sum_{e\in U}\left(\sum_{c\in U}\psi((\iota(e)-1)\iota(c))\right)\rho(e)v. 
\]
Applying Lemma 3 to \(v\) again gives \(G^*(Gv)=|\mathbb F|\,v\). ∎
