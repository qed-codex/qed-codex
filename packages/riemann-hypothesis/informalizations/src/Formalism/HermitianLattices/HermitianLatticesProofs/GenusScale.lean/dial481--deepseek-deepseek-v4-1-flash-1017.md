---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/GenusScale.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a uniform integrality statement for Hermitian forms on lattices in a number field. The main result, Theorem 3, says that for a number field \(K\), a finite-dimensional \(K\)-vector space \(V\), a symmetric \(K\)-semilinear Hermitian form \(h\), and an \(\mathcal O_K\)-lattice \(L\subset V\), there is a positive integer \(d\) such that for every \(\mathcal O_K\)-lattice \(M\) in the genus of \(L\), the scaled form \(d h\) takes values in \(\mathcal O_K\) on \(M\). The central idea is threefold: integrality on a spanning set propagates to the whole span by semilinearity and star-stability of the coefficient ring; integrality transfers across the genus because local isometries preserve the form and the localization denominators; and a finite generating set of \(L\) yields a common denominator.

Throughout, \(R\) is a commutative ring, \(K\) is a field with involution \(z\mapsto z^*\), and \(R\to K\) is an injective algebra map. We identify \(R\) with its image in \(K\), and write \(z\in R\) to mean that \(z\) lies in this image. The unit \(R\)-submodule of \(K\) is this image. A form \(h:V\times V\to K\) is \(*\)-semilinear in the first variable and linear in the second if
\[
h(a u,v)=a^*h(u,v),\qquad h(u,a v)=a h(u,v)
\]
for \(a\in K\), and if it is additive in each variable. When the image of \(R\) is stable under the involution, the involution transports to a unique involution \(\sigma\) on \(R\) characterized by \(\mathrm{alg}(\sigma(r))=\mathrm{alg}(r)^*\).

<!-- lean: Formalism.HermitianLatticesTheory.genusScale_span -->
**Theorem 1 (Span reduction).** Let \(R\) be a commutative ring, \(K\) a field with involution, and \(V\) a module over both \(R\) and \(K\) compatibly. Assume \(R\to K\) is injective and its image is stable under the involution, and let \(\sigma\) be the transported involution on \(R\). Let \(h\) be a form on \(V\) that is \(*\)-semilinear in the first variable and linear in the second. Let \(c\in K\) and \(S\subseteq V\). If
\[
c\,h(a,b)\in R
\]
for all \(a,b\in S\), then
\[
c\,h(x,y)\in R
\]
for all \(x,y\) in the \(R\)-linear span of \(S\).

**Proof.** We first prove that for fixed \(a\in S\) and every \(y\) in the \(R\)-span of \(S\), one has \(c h(a,y)\in R\). Induct on the span. If \(y\in S\), this is the hypothesis. The zero case follows from linearity of \(h\) in the second variable. If \(y=u+w\), then \(h(a,u+w)=h(a,u)+h(a,w)\), so \(c h(a,u+w)=c h(a,u)+c h(a,w)\), and the unit \(R\)-submodule is closed under addition. If \(y=r u\) with \(r\in R\), then
\[
h(a,r u)=r\,h(a,u),
\]
so
\[
c h(a,r u)=r\,(c h(a,u)).
\]
Since the unit \(R\)-submodule is an \(R\)-submodule, it is closed under multiplication by \(r\). This proves the first claim.

Now prove the full statement by induction on \(x\) in the \(R\)-span of \(S\). If \(x=a\in S\), use the first claim. The zero and sum cases are handled by additivity in the first variable and closure under addition. If \(x=r u\) with \(r\in R\), then
\[
h(r u,y)=\sigma(r)\,h(u,y),
\]
so
\[
c h(r u,y)=\sigma(r)\,(c h(u,y)).
\]
Here the star-stability hypothesis is used to regard \(\sigma(r)\) as an element of \(R\), and injectivity of \(R\to K\) makes this transported scalar unique. The induction hypothesis gives \(c h(u,y)\in R\), and the unit \(R\)-submodule is closed under multiplication by \(\sigma(r)\in R\). Hence \(c h(r u,y)\in R\). This completes the induction and proves the theorem. \(\square\)

We now define the genus notion used in the transfer theorem. Let \(\mathfrak p\) be a maximal ideal of \(R\). In the presence of the transported involution \(\sigma\), the Hermitian complement of \(\mathfrak p\) is the multiplicative set
\[
\{r\in R: r\notin\mathfrak p \text{ and } \sigma(r)\notin\mathfrak p\}.
\]
For an \(R\)-submodule \(N\subseteq V\), its Hermitian \(\mathfrak p\)-localization \(N_{\mathfrak p}\) is
\[
N_{\mathfrak p}=\{v\in V:\exists r\in R \text{ with } r\notin\mathfrak p,\ \sigma(r)\notin\mathfrak p,\ r v\in N\}.
\]
An isometry of \(h\) is a \(K\)-linear automorphism \(g\) of \(V\) such that
\[
h(g u,g v)=h(u,v)
\]
for all \(u,v\in V\). Two \(R\)-submodules \(L,M\subseteq V\) are in the same genus if for every maximal ideal \(\mathfrak p\) of \(R\) there exists an isometry \(g\) of \(h\) such that
\[
g(L_{\mathfrak p})=M_{\mathfrak p}.
\]

<!-- lean: Formalism.HermitianLatticesTheory.genusScale_transfer -->
**Theorem 2 (Transfer across the genus).** Let \(R\) be a commutative ring, \(K\) a field with involution, and \(V\) a module over both \(R\) and \(K\) compatibly. Assume \(R\to K\) is injective and its image is stable under the involution, and let \(\sigma\) be the transported involution on \(R\). Let \(h\) be a form on \(V\) that is \(*\)-semilinear in the first variable and linear in the second. Let \(c\in K\) and let \(L,M\subseteq V\) be \(R\)-submodules in the same genus. If
\[
c\,h(x,y)\in R
\]
for all \(x,y\in L\), then
\[
c\,h(x,y)\in R
\]
for all \(x,y\in M\).

**Proof.** Let \(x,y\in M\). We use the local-global criterion for the unit \(R\)-submodule: an element \(z\in K\) lies in \(R\) if and only if for every maximal ideal \(\mathfrak p\) there exists \(q\in R\) with \(q\notin\mathfrak p\), \(\sigma(q)\notin\mathfrak p\), and \(q z\in R\). Thus it suffices to fix a maximal ideal \(\mathfrak p\) and produce such a \(q\) for \(z=c h(x,y)\).

By the same-genus hypothesis, choose an isometry \(g\) with \(g(L_{\mathfrak p})=M_{\mathfrak p}\). Since \(x\in M\subseteq M_{\mathfrak p}\), we have \(g^{-1}x\in L_{\mathfrak p}\). Hence there exists \(s\in R\) with \(s\notin\mathfrak p\), \(\sigma(s)\notin\mathfrak p\), and \(s g^{-1}x\in L\). Similarly, there exists \(t\in R\) with \(t\notin\mathfrak p\), \(\sigma(t)\notin\mathfrak p\), and \(t g^{-1}y\in L\).

The hypothesis on \(L\) gives
\[
c\,h(s g^{-1}x,\ t g^{-1}y)\in R.
\]
Using semilinearity in the first variable and linearity in the second,
\[
h(s g^{-1}x,\ t g^{-1}y)
=\sigma(s)\,t\,h(g^{-1}x,\ g^{-1}y).
\]
Because \(g\) is an isometry and is bijective,
\[
h(g^{-1}x,\ g^{-1}y)=h(x,y).
\]
Therefore
\[
c\,\sigma(s)\,t\,h(x,y)\in R.
\]
Set \(q=\sigma(s)t\). Since \(s\) and \(t\) lie in the Hermitian complement of \(\mathfrak p\), we have \(\sigma(s)\notin\mathfrak p\) and \(t\notin\mathfrak p\). Maximality of \(\mathfrak p\) implies it is prime, so \(q\notin\mathfrak p\). Also
\[
\sigma(q)=\sigma(\sigma(s)t)=s\,\sigma(t),
\]
and \(s\notin\mathfrak p\), \(\sigma(t)\notin\mathfrak p\), so \(\sigma(q)\notin\mathfrak p\). Thus \(q\) is a valid denominator in the Hermitian complement of \(\mathfrak p\), and
\[
q\,c\,h(x,y)\in R.
\]
Since \(\mathfrak p\) was arbitrary, the local-global criterion gives \(c h(x,y)\in R\). This proves the theorem. \(\square\)

Now let \(K\) be a number field with ring of integers \(\mathcal O_K\), and let \(V\) be a finite-dimensional \(K\)-vector space equipped with a compatible \(\mathcal O_K\)-module structure. Let \(h\) be a symmetric \(K\)-semilinear Hermitian form on \(V\), meaning \(h(x,y)=h(y,x)^*\). An \(\mathcal O_K\)-lattice in \(V\) is an \(\mathcal O_K\)-submodule \(L\subseteq V\) that is finitely generated and spans \(V\) over \(K\), i.e.
\[
\operatorname{span}_K(L)=V,
\]
where \(\operatorname{span}_K(L)\) denotes the \(K\)-linear span of the underlying set of \(L\) in \(V\). The genus of an \(\mathcal O_K\)-lattice \(L\) is the set of \(\mathcal O_K\)-lattices \(M\subseteq V\) that are in the same genus as \(L\).

<!-- lean: Formalism.HermitianLatticesTheory.genusScale -->
**Theorem 3 (Genus scale).** Let \(K\) be a number field, \(V\) a finite-dimensional \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, and \(h\) a symmetric \(K\)-semilinear Hermitian form on \(V\). Let \(L\subseteq V\) be an \(\mathcal O_K\)-lattice. Then there exists a positive integer \(d\) such that for every \(\mathcal O_K\)-lattice \(M\) in the genus of \(L\), and for every \(x,y\in M\),
\[
d\,h(x,y)\in\mathcal O_K.
\]

**Proof.** First note that every \(z\in K\) has a positive integer multiple in \(\mathcal O_K\). Indeed, \(z\) is algebraic over \(\mathbb Q\), so there is a nonzero integer \(m\) such that \(mz\) is integral over \(\mathbb Z\); then \(mz\in\mathcal O_K\). Replacing \(m\) by its absolute value if necessary gives a positive integer \(n\) with \(nz\in\mathcal O_K\).

The map \(\mathcal O_K\to K\) is injective. Also \(\mathcal O_K\) is stable under the involution: if \(r\in\mathcal O_K\), then \(r\) is integral over \(\mathbb Z\), so its star \(r^*\) is integral over \(\mathbb Z\), and since \(\mathcal O_K\) is the integral closure of \(\mathbb Z\) in \(K\), we have \(r^*\in\mathcal O_K\).

Since \(L\) is an \(\mathcal O_K\)-lattice, it is finitely generated. Choose a finite generating set \(S\subseteq L\). For each pair \((a,b)\in S\times S\), choose a positive integer \(n_{a,b}\) such that
\[
n_{a,b}\,h(a,b)\in\mathcal O_K.
\]
Define
\[
d=\prod_{(a,b)\in S\times S} n_{a,b}.
\]
This is a positive integer. For each \(a,b\in S\), the integer \(n_{a,b}\) divides \(d\), so \(d\,h(a,b)\) is an integer multiple of \(n_{a,b}h(a,b)\), hence lies in \(\mathcal O_K\). Thus the spanning-set hypothesis of Theorem 1 holds with \(c=d\) and the set \(S\). Since \(S\) generates \(L\) over \(\mathcal O_K\), Theorem 1 gives
\[
d\,h(x,y)\in\mathcal O_K
\]
for all \(x,y\in L\).

Now let \(M\) be any \(\mathcal O_K\)-lattice in the genus of \(L\). Then \(L\) and \(M\) are in the same genus, and Theorem 2 applies with \(c=d\). The injectivity and star-stability of \(\mathcal O_K\) have already been checked, and the hypothesis on \(L\) is exactly the integrality just proved. Therefore
\[
d\,h(x,y)\in\mathcal O_K
\]
for all \(x,y\in M\). Since \(M\) was arbitrary in the genus of \(L\), the integer \(d\) satisfies the required conclusion. \(\square\)
