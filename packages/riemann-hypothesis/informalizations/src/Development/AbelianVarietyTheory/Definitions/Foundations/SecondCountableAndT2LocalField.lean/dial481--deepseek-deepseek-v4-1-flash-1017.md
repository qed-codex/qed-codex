---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/SecondCountableAndT2LocalField.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module collects foundational facts about a nonarchimedean local field \(k\) that are used in the split Weil model. The central objects are the valuation ring \(\mathcal{O}\), the normalized absolute value \(N_k\) on \(k^\times\), additive Haar measure normalized on \(\mathcal{O}\), the space of complex-valued locally constant compactly supported functions on \(k\) and on matrix spaces, additive characters and their conductors, and the congruence subgroups of general linear groups over \(k\). The main results are: every nonarchimedean local field is second countable and Hausdorff; its valuation ring is compact and open; there is a unit-volume additive Haar measure and a scaling formula for \(N_k\); there exists an additive character of conductor \(1\), while the trivial character has no conductor; the natural matrix action preserves the Schwartz–Bruhat space; and the trivial additive character is never self-dual. The module also verifies the analogous valuation-topology and local-field facts for the \(p\)-adic fields \(\mathbb{Q}_p\).

Throughout, \(k\) denotes a nonarchimedean local field with a fixed multiplicative valuation \(v\), normalized so that \(v(0)=0\) and \(v(x)>0\) for \(x\neq 0\). Thus the valuation ring is
\[
\mathcal{O}=\{x\in k: v(x)\le 1\},
\]
its unit group is \(\{x: v(x)=1\}\), and its maximal ideal is \(\{x: v(x)<1\}\). Let \(\kappa=\mathcal{O}/\mathfrak{p}\) be the residue field, where \(\mathfrak{p}=\{x:v(x)<1\}\). For \(x\in k^\times\), let \(N_k(x)\) denote the normalized absolute value used in the module; it is the positive real-valued multiplicative character determined by the modulus of additive Haar measure. Let \(S^1=\mathbb{R}/\mathbb{Z}\) be the circle group.

## 1. The \(p\)-adic examples

**Lemma 1.1** (Comparison of valuation and \(p\)-adic norm).: Let \(p\) be a prime, and let \(v_p\) be the multiplicative valuation on \(\mathbb{Q}_p\). For \(x,y\in\mathbb{Q}_p\),
\[
v_p(x)<v_p(y)
\quad\Longleftrightarrow\quad
\lVert x\rVert_p<\lVert y\rVert_p,
\]
where \(\lVert\cdot\rVert_p\) is the usual \(p\)-adic norm.

*Proof.* The valuation \(v_p\) is equivalent to the standard multiplicative \(p\)-adic valuation. For \(x=0\) or \(y=0\), both inequalities reduce immediately using \(v_p(0)=0\) and \(\lVert0\rVert_p=0\). For nonzero \(x\), write \(x=p^a u\) with \(a\in\mathbb{Z}\) and \(u\in\mathbb{Z}_p^\times\). Then the standard multiplicative valuation and the usual \(p\)-adic norm both equal \(p^{-a}\). The same holds for \(y\). Hence, in the nonzero case, the two strict inequalities are literally the same inequality between powers of \(p\), so they are equivalent. ∎

**Lemma 1.2** (Valuation topology on \(\mathbb{Q}_p\)).: For every prime \(p\), the valuation on \(\mathbb{Q}_p\) defines its topology.

*Proof.* A basis of neighborhoods of \(0\) for the valuation topology is given by sets \(\{x:v_p(x)<\gamma\}\). By Lemma 1.1, these coincide with norm balls \(\{x:\lVert x\rVert_p<\varepsilon\}\). Hence the valuation topology and the \(p\)-adic norm topology agree. ∎

**Theorem 1.3** (\(\mathbb{Q}_p\) is a nonarchimedean local field).: For every prime \(p\), the field \(\mathbb{Q}_p\) is a nonarchimedean local field.

*Proof.* This is the standard fact that \(\mathbb{Q}_p\) is complete with respect to a discrete nonarchimedean valuation, has finite residue field, and is locally compact. The preceding valuation-topology result supplies the required compatibility between valuation and topology. ∎

## 2. Topology of a nonarchimedean local field

**Theorem 2.1** (Second countability and Hausdorffness).: Let \(k\) be a nonarchimedean local field. Then \(k\) is second countable and Hausdorff.

*Proof.* The valuation gives \(k\) the structure of a proper metric space. Every proper metric space is both second countable and Hausdorff. ∎

**Lemma 2.2** (The valuation ring is open).: Let \(k\) be a nonarchimedean local field. The valuation ring \(\mathcal{O}\) is open in \(k\).

*Proof.* This is a standard property of the valuation topology: the valuation ring is a neighborhood of \(0\), and translation makes it open everywhere. ∎

**Lemma 2.3** (The valuation ring is compact).: Let \(k\) be a nonarchimedean local field. The valuation ring \(\mathcal{O}\) is compact.

*Proof.* In a nonarchimedean local field the closed unit ball \(\mathcal{O}\) is compact. This is the usual compactness of the ring of integers of a local field. ∎

**Lemma 2.4** (Noncompactness).: Let \(k\) be a nonarchimedean local field. Then \(k\) is not compact.

*Proof.* The field \(k\) is a nontrivial normed vector space over itself. Its norm is unbounded, so it cannot be compact. ∎

## 3. Normalized absolute value and Haar measure

**Lemma 3.1** (Positivity).: For every unit \(u\in k^\times\), one has \(N_k(u)>0\).

*Proof.* The normalized absolute value is positive on \(k^\times\) by construction as the modulus character of the additive Haar measure. ∎

**Lemma 3.2** (Multiplicativity).: For all \(u,w\in k^\times\),
\[
N_k(uw)=N_k(u)N_k(w).
\]

*Proof.* The modulus of a Haar measure multiplies under composition of scaling maps. ∎

**Lemma 3.3** (Normalization at the identity).: One has \(N_k(1)=1\).

*Proof.* Scaling by the identity does not change an additive Haar measure. ∎

A measure \(\nu\) on \(k\) is called a unit-volume Haar measure if it is an additive Haar measure and \(\nu(\mathcal{O})=1\).

**Theorem 3.5** (Existence of a unit-volume Haar measure).: Let \(k\) be a nonarchimedean local field. There exists an additive Haar measure \(\nu\) on \(k\) with \(\nu(\mathcal{O})=1\).

*Proof.* By Lemma 2.3, \(\mathcal{O}\) is compact, and by Lemma 2.2 it is open. Hence it is a compact open set with nonempty interior. Starting from any additive Haar measure and normalizing by the finite positive measure of \(\mathcal{O}\) gives a unit-volume Haar measure. ∎

**Theorem 3.6** (Scaling of the valuation ring).: Let \(\nu\) be a unit-volume Haar measure on \(k\), and let \(u\in k^\times\). Then
\[
\nu(u\mathcal{O})=N_k(u),
\]
where the positive real number \(N_k(u)\) is identified with its image in the extended nonnegative reals.

*Proof.* By definition, \(N_k(u)\) is the factor by which the additive Haar measure \(\nu\) scales under multiplication by \(u\). Thus \(\nu(u\mathcal{O})=N_k(u)\nu(\mathcal{O})\). Since \(\nu(\mathcal{O})=1\), the claim follows. ∎

**Lemma 3.7** (Contraction on the valuation ring).: If \(u\in k^\times\) and \(v(u)\le 1\), then \(N_k(u)\le 1\).

*Proof.* The condition \(v(u)\le 1\) means \(u\in\mathcal{O}\). Hence \(u\mathcal{O}\subseteq\mathcal{O}\). By monotonicity of the measure,
\[
\nu(u\mathcal{O})\le \nu(\mathcal{O})=1.
\]
Using Theorem 3.6, we get \(N_k(u)\le 1\). ∎

For finite sets \(m,n\), let \(\nu_{m,n}\) be the product measure on the matrix space \(k^{m\times n}\) obtained from a measure \(\nu\) on \(k\).

**Theorem 3.8** (Measure of integral matrices).: Let \(\nu\) be a unit-volume Haar measure on \(k\). For finite sets \(m,n\),
\[
\nu_{m,n}\bigl(\{X\in k^{m\times n}:\ X_{ij}\in\mathcal{O}\text{ for all }i,j\}\bigr)=1.
\]

*Proof.* The set of matrices with all entries in \(\mathcal{O}\) is the product of the copies of \(\mathcal{O}\) over the finite index set \(m\times n\). By definition of the product measure, its measure is the product of the measures \(\nu(\mathcal{O})\), each equal to \(1\). ∎

## 4. Schwartz–Bruhat functions and the matrix action

For a topological space \(X\), let \(\mathcal{S}(X)\) be the complex vector space of locally constant functions \(X\to\mathbb{C}\) with compact support. For matrix spaces \(k^{J\times I}\), we use the product topology.

**Lemma 4.1** (Indicator of the valuation ring).: The function \(1_{\mathcal{O}}:k\to\mathbb{C}\) that equals \(1\) on \(\mathcal{O}\) and \(0\) outside \(\mathcal{O}\) belongs to \(\mathcal{S}(k)\).

*Proof.* By Lemmas 2.2 and 2.3 and Theorem 2.1, \(\mathcal{O}\) is open and compact in the Hausdorff space \(k\), hence clopen and compact. The indicator of a clopen set is locally constant, and its support is \(\mathcal{O}\), which is compact. Hence it lies in \(\mathcal{S}(k)\). ∎

Let \(I,J\) be finite sets. For a multiplicative character \(\mu:k^\times\to\mathbb{C}^\times\), elements \(g\in GL_I(k)\), \(h\in GL_J(k)\), and a function \(\Phi:k^{J\times I}\to\mathbb{C}\), define the operator \(T_\mu(g,h)\) by
\[
(T_\mu(g,h)\Phi)(X)
=
\mu(\det g)\,\mu(\det h)^{-1}\,
N_k(\det g)^{|J|/2}\,
N_k(\det h)^{-|I|/2}\,
\Phi(h^{-1}Xg).
\]
Here the values of \(\mu\) and the positive real powers of \(N_k\) are embedded in \(\mathbb{C}\) in the evident way.

**Lemma 4.2** (Identity).: For every \(\Phi:k^{J\times I}\to\mathbb{C}\),
\[
T_\mu(1,1)\Phi=\Phi.
\]

*Proof.* The determinants of the identity matrices are \(1\), and \(N_k(1)=1\) by Lemma 3.3. Also \(1^{-1}X1=X\). ∎

**Lemma 4.3** (Composition law).: For \(g,g'\in GL_I(k)\), \(h,h'\in GL_J(k)\), and every \(\Phi\),
\[
T_\mu(gg',hh')\Phi
=
T_\mu(g,h)\bigl(T_\mu(g',h')\Phi\bigr).
\]
In words, as operators on functions, applying first the operator for \((g',h')\) and then the operator for \((g,h)\) gives the operator for \((gg',hh')\).

*Proof.* The determinant and normalized absolute value are multiplicative, so the scalar factors multiply with exponents adding. For the matrix argument,
\[
(hh')^{-1}X(gg')=h'^{-1}h^{-1}Xgg'.
\]
This is obtained as a map on the argument \(X\) by first applying
\[
X\mapsto h^{-1}Xg
\]
and then applying
\[
Y\mapsto h'^{-1}Yg'
\]
to the output \(Y=h^{-1}Xg\). The resulting argument is exactly
\[
h'^{-1}h^{-1}Xgg'=(hh')^{-1}X(gg'),
\]
which is the matrix argument occurring in \(T_\mu(gg',hh')\Phi\). ∎

**Lemma 4.4** (Preservation of the Schwartz–Bruhat space).: If \(\Phi\in\mathcal{S}(k^{J\times I})\), then
\[
T_\mu(g,h)\Phi\in\mathcal{S}(k^{J\times I}).
\]

*Proof.* The map \(X\mapsto h^{-1}Xg\) is a homeomorphism of \(k^{J\times I}\) with inverse \(X\mapsto hXg^{-1}\). Composition with a locally constant compactly supported function preserves local constancy and compact support. Multiplication by a nonzero scalar also preserves these properties. ∎

## 5. Additive characters and conductors

An additive character is a group homomorphism \(\psi:(k,+)\to S^1\) (where \(S^1=\{z\in\mathbb{C}:|z|=1\}\cong\mathbb{R}/\mathbb{Z}\)). For \(c\in k^\times\), say that \(\psi\) has conductor \(c\) if for every \(x\in k\),
\[
\bigl(\forall y\in k,\ v(y)\le v(x)\Rightarrow \psi(y)=1\bigr)
\quad\Longleftrightarrow\quad
v(x)\le v(c).
\]
In particular, conductor \(1\) means that the largest ideal on which \(\psi\) is trivial is exactly \(\mathcal{O}\).

**Lemma 5.1** (Rational circle map).: The natural map
\[
\iota:\mathbb{Q}/\mathbb{Z}\longrightarrow\mathbb{R}/\mathbb{Z}
\]
induced by the inclusion \(\mathbb{Q}\subset\mathbb{R}\) is injective.

*Proof.* If \(q+\mathbb{Z}\in\mathbb{Q}/\mathbb{Z}\) maps to \(0\) in \(\mathbb{R}/\mathbb{Z}\), then \(q\in\mathbb{Z}\), so \(q+\mathbb{Z}=0\). ∎

**Lemma 5.2** (The trivial character has no conductor).: Let \(c\in k^\times\). The trivial additive character \(1:k\to S^1\) does not have conductor \(c\).

*Proof.* Since the valuation is nontrivial, choose \(r\in k^\times\) with \(0<v(r)<1\). Suppose the trivial character had conductor \(c\). Taking \(x=c/r\), the condition \(\forall y,\ v(y)\le v(x)\Rightarrow 1(y)=1\) is automatic, so the conductor condition would give \(v(c/r)\le v(c)\). But
\[
v(c/r)=v(c)v(r)^{-1}>v(c),
\]
because \(v(r)<1\) and \(v(c)>0\). Contradiction. ∎

**Theorem 5.3** (Existence of a conductor-one character).: There exists an additive character \(\psi:k\to S^1\) with conductor \(1\).

*Proof.* Choose an element \(t\) whose valuation is the smallest value greater than \(1\); equivalently, take \(t\) to be the inverse of a uniformizer. Then \(t\notin\mathcal{O}\), so its class in \(k/\mathcal{O}\) is nonzero. Choose a \(\mathbb{Q}/\mathbb{Z}\)-valued additive character of the quotient \(k/\mathcal{O}\) that is nontrivial on this class, compose it with the injective rational circle map \(\iota:\mathbb{Q}/\mathbb{Z}\to\mathbb{R}/\mathbb{Z}\) of Lemma 5.1, and identify \(\mathbb{R}/\mathbb{Z}\) with \(S^1\). This gives an additive character \(\psi\) of \(k\) which is trivial on \(\mathcal{O}\) and nontrivial at \(t\) (by injectivity of \(\iota\) and of \(\mathbb{R}/\mathbb{Z}\to S^1\)). If \(v(x)\le 1\), then every \(y\) with \(v(y)\le v(x)\) lies in \(\mathcal{O}\), so \(\psi(y)=1\). If \(v(x)>1\), then \(v(t)\le v(x)\) and \(\psi(t)\ne1\), so the left-hand condition fails. Thus the conductor condition holds with \(c=1\). ∎

## 6. Congruence subgroups and ramification

Let \(I\) be a finite set. Let \(K^0_I\) be the image of \(GL_I(\mathcal{O})\) in \(GL_I(k)\) under the natural inclusion. Let \(K^1_I\) be the image of the kernel of the reduction map
\[
GL_I(\mathcal{O})\longrightarrow GL_I(\kappa)
\]
under the same inclusion. Thus \(K^0_I\) is the maximal compact congruence subgroup of integral matrices, and \(K^1_I\) is the principal congruence subgroup of level \(1\).

**Lemma 6.1** (Principal congruence subgroup containment).: For every finite set \(I\),
\[
K^1_I\le K^0_I.
\]

*Proof.* The kernel of the reduction map is contained in \(GL_I(\mathcal{O})\). Taking images under the inclusion \(GL_I(\mathcal{O})\hookrightarrow GL_I(k)\) gives \(K^1_I\le K^0_I\). ∎

Let \(\mu:k^\times\to\mathbb{C}^\times\) be a multiplicative character. It is unramified if \(\mu(u)=1\) for every unit \(u\) with \(v(u)=1\). It is tame if \(\mu(u)=1\) for every \(u\) with \(v(u-1)<1\).

**Lemma 6.2** (Unramified implies tame).: Every unramified multiplicative character is tame.

*Proof.* Suppose \(v(u-1)<1\). Since \(v(1)=1\), the ultrametric property gives \(v(u)=1\). Unramifiedness then yields \(\mu(u)=1\). ∎

## 7. Measurable embedding of the general linear group

Assume \(k\) carries a measurable space compatible with its Borel structure. For a finite set \(I\), the general linear group \(GL_I(k)\) is the group of invertible \(I\times I\) matrices over \(k\).

**Theorem 7.1** (Measurable embedding).: The map
\[
GL_I(k)\longrightarrow k^{I\times I},\qquad g\mapsto g,
\]
sending an invertible matrix to its underlying matrix, is a measurable embedding.

*Proof.* The map is injective. Its image is the set of matrices with nonzero determinant, which is open in \(k^{I\times I}\). By Theorem 2.1, the topology is second countable and Hausdorff, so the Borel structure on the matrix space is the product Borel structure. Hence the map is a Borel isomorphism onto its open range, and therefore a measurable embedding. ∎

## 8. Non-self-duality of the trivial character

Let \(\psi:k\to S^1\) be an additive character. A measure \(\nu\) on \(k\) is self-dual for \(\psi\) if \(\nu\) is an additive Haar measure and for every \(f\in\mathcal{S}(k)\),
\[
\int_k\int_k f(x)\psi(xy)\,d\nu(x)\,d\nu(y)=f(0).
\]

**Theorem 8.1** (The trivial character is not self-dual).: For any measure \(\nu\) on \(k\), the trivial additive character is not self-dual for \(\nu\).

*Proof.* If \(\nu\) is not an additive Haar measure, the claim is immediate from the definition. Suppose \(\nu\) is an additive Haar measure and the trivial character is self-dual. Take \(f=1_{\mathcal{O}}\), which lies in \(\mathcal{S}(k)\) by Lemma 4.1. For the trivial character, the inner integral
\[
\int_k 1_{\mathcal{O}}(x)\,d\nu(x)
\]
is a constant independent of \(y\). Since \(k\) is noncompact by Lemma 2.4, an additive Haar measure on \(k\) has infinite total mass, \(\nu(k)=\infty\). Under the complex-valued Bochner integral convention, the integral of a constant function over a space of infinite measure is \(0\), so the outer integral over \(k\) evaluates to \(0\), while the right-hand side is \(f(0)=1\), a contradiction. ∎
