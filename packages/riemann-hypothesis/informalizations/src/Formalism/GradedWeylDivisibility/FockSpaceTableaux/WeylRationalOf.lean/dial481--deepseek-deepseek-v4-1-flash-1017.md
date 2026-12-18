---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/WeylRationalOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two results about Weyl submodules of polynomial rings. The first is a denominator-clearing lemma: every rational polynomial in the rational Weyl module is a single nonzero integer multiple away from the coefficient extension of an integral polynomial in the integral Weyl module. The second derives the rationality property: if the rational Weyl module and the rational dual Weyl module coincide, then every integral dual-Weyl polynomial has a nonzero integer multiple in the integral Weyl module. The central idea is to clear denominators by induction on the spanning expression, then use the assumed rational equality and injectivity of coefficient extension from integers to rationals.

For a commutative ring \(R\), natural numbers \(r,n\) with \(n\le r\), and a function \(\nu:\{1,\dots,n\}\to\mathbb N\), let \(P_\nu\in R[x_{p,q}:1\le p\le r,\ 1\le q\le n]\) be the distinguished highest-weight polynomial defined as the product of powers of leading principal minors
\[
P_\nu = \prod_{s=1}^{n} \Delta_s^{\max(\nu(s)-\nu(s+1),\,0)},
\qquad
\Delta_s = \det(x_{p,q})_{1\le p,q\le s},
\]
with the convention \(\nu(n+1)=0\). For \(i,j\in\{1,\dots,r\}\) and \(m\in\mathbb N\), the row-division operator \(L_{i,j,m}\) sends a polynomial \(f\) to the coefficient of \(t^m\) in the generating polynomial \(G_{i,j}(f)(t)\in R[x_{p,q}][t]\) obtained from \(f\) by the \(R\)-algebra substitution \(x_{j,q}\mapsto x_{j,q}+t\,x_{i,q}\) for all \(1\le q\le n\) and \(x_{p,q}\mapsto x_{p,q}\) for \(p\ne j\). A word \(w\) is a finite list of triples \((i,j,m)\) with \(i,j\in\{1,\dots,r\}\) and \(m\in\mathbb N\); it encodes the corresponding composition \(T_w^R\) of the operators \(L_{i,j,m}\). The Weyl module \(W_R(r,n,\nu)\) is the \(R\)-submodule spanned by all \(T_w^R P_\nu\). The dual Weyl module \(D_R(r,n,\nu)\) is the \(R\)-submodule of polynomials \(f\) that are weighted homogeneous of column-degree \(\nu\) (each monomial has total degree \(\nu(q)\) in the \(q\)-th column variables \(x_{1,q},\dots,x_{r,q}\)) and satisfy the column-addition relations: for every \(1\le l<j\le n\), introducing an auxiliary indeterminate \(u\), the \(R\)-algebra substitution \(x_{p,j}\mapsto x_{p,j}+u\,x_{p,l}\) for all \(1\le p\le r\) (fixing all other variables \(x_{p,q}\) with \(q\ne j\)) leaves \(f\) unchanged in \(R[x_{p,q},u]\). Let \(\iota:\mathbb Z[x]\to\mathbb Q[x]\) be the injective coefficient-extension map.

<!-- lean: Formalism.GradedWeylDivisibility.lclosedeq_weyl_denom -->
**Theorem 1 (Denominator clearing).** Let \(r,n\) be natural numbers with \(n\le r\), let \(\nu:\{1,\dots,n\}\to\mathbb N\), and let \(F\) be a polynomial with rational coefficients in \(r n\) variables. If \(F\) lies in the rational Weyl module \(W_{\mathbb Q}(r,n,\nu)\), then there exist a nonzero integer \(c\) and a polynomial \(u\) with integer coefficients in the integral Weyl module \(W_{\mathbb Z}(r,n,\nu)\) such that
\[
\iota(u)=cF.
\]

**Proof.** We prove the assertion by induction on the expression of \(F\) as an element of the span \(W_{\mathbb Q}(r,n,\nu)\).

For a generator \(F=T_w^{\mathbb Q}P_\nu^{\mathbb Q}\), take \(c=1\) and \(u=T_w^{\mathbb Z}P_\nu^{\mathbb Z}\). The coefficient-extension map commutes with each row-division operator, because each such operator is a coefficient extraction from a generating polynomial and coefficient extraction commutes with coefficient extension. It also sends \(P_\nu^{\mathbb Z}\) to \(P_\nu^{\mathbb Q}\), because the distinguished polynomial is built from products of powers and determinants of minor matrices, and both products and determinants commute with ring homomorphisms. Hence \(\iota(u)=T_w^{\mathbb Q}P_\nu^{\mathbb Q}=F\).

For zero, take \(c=1\) and \(u=0\). For addition, suppose \(\iota(u)=cF\) and \(\iota(v)=dG\) with \(u,v\in W_{\mathbb Z}(r,n,\nu)\) and nonzero integers \(c,d\). Then \(d u+c v\in W_{\mathbb Z}(r,n,\nu)\) and
\[
\iota(d u+c v)=d\iota(u)+c\iota(v)=dcF+cdG=cd(F+G).
\]
Thus \(cd\) and \(d u+c v\) witness the assertion for \(F+G\).

For scalar multiplication, let \(q=a/b\in\mathbb Q\) in lowest terms with \(b>0\). Suppose \(\iota(u)=cF\). Take \(c'=bc\) and \(u'=a u\). Then \(u'\in W_{\mathbb Z}(r,n,\nu)\), \(c'\ne0\), and
\[
\iota(u')=a\iota(u)=a cF=bc\left(\frac ab F\right)=c'(qF).
\]
These cases close the induction. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.weyl_module_rational -->
**Theorem 2 (Rationality of the Weyl lattice).** Let \(\mathcal E\) be the assertion that for all \(r,n\) with \(n\le r\) and every antitone (nonincreasing) \(\nu:\{1,\dots,n\}\to\mathbb N\), the rational Weyl module \(W_{\mathbb Q}(r,n,\nu)\) equals the rational dual Weyl module \(D_{\mathbb Q}(r,n,\nu)\). Let \(\mathcal R\) be the assertion that for all \(r,n\) with \(n\le r\), every antitone \(\nu:\{1,\dots,n\}\to\mathbb N\), and every integral polynomial \(f\in D_{\mathbb Z}(r,n,\nu)\), there is a nonzero integer \(c\) such that \(c f\in W_{\mathbb Z}(r,n,\nu)\). Then \(\mathcal E\) implies \(\mathcal R\).

**Proof.** Assume \(\mathcal E\). Fix \(r,n\) with \(n\le r\), an antitone \(\nu:\{1,\dots,n\}\to\mathbb N\), and \(f\in D_{\mathbb Z}(r,n,\nu)\). Its image \(\iota(f)\) lies in \(D_{\mathbb Q}(r,n,\nu)\): weighted homogeneity is preserved because if an integral coefficient vanishes, then its rational image vanishes, and the column-addition relations are preserved because column addition commutes with coefficient extension. By the assumed rational equality \(\mathcal E\), applied to the same \(r,n\) and antitone \(\nu\), we have \(\iota(f)\in W_{\mathbb Q}(r,n,\nu)\).

Theorem 1 applied to \(\iota(f)\) gives a nonzero integer \(c\) and \(u\in W_{\mathbb Z}(r,n,\nu)\) with
\[
\iota(u)=c\,\iota(f).
\]
Since \(\iota\) is a ring homomorphism and \(c\) is an integer scalar, \(c\,\iota(f)=\iota(c f)\). The map \(\iota\) is injective because the coefficient map \(\mathbb Z\to\mathbb Q\) is injective. Hence \(u=c f\). Therefore \(c f\in W_{\mathbb Z}(r,n,\nu)\), which proves \(\mathcal R\). \(\square\)
