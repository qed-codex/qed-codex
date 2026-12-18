---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SeriesEqProdOfParabolicInductionChain.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module proves a polynomial factorization theorem for chains of irreducible representations connected by parabolic induction. The main result states that if a polynomial \(F\) is detected by the initial representation \(\pi\) of such a chain with factor list \(L\), then \(F\) is a product of polynomials, one for each entry of \(L\), with the \(i\)-th polynomial detected by the \(i\)-th representation in \(L\). The central idea is induction on the chain relation: the empty chain forces the polynomial to be \(1\) via the idempotent labeling property, while each parabolic-induction step splits the polynomial using the parabolic-induction factorization lemma and then reassembles the product using commutativity of the polynomial ring.

Let \(g\) be a prime. Polynomials are taken over \(\mathbb Z/g\mathbb Z\). A system \(S\) assigns to each nonnegative integer \(n\) and polynomial \(f\) an idempotent \(e_n(f)\) in the complex monoid algebra \(\mathbb C[\mathrm{GL}_n(\mathbb Z/g\mathbb Z)]\), subject to centrality, pairwise orthogonality for distinct polynomials, a finite-sum normalization (\(\sum_{f\in T}e_n(f)=1\) for some finite set \(T\)), the labeling property (if \(e_n(f)\neq 0\), then \(f\) is monic, has degree \(n\), and has nonzero constant term), and the block-multiplication axiom: for \(n=a+b\), \(f,f'\in(\mathbb Z/g\mathbb Z)[X]\), any representation \(\rho\) of \(\mathrm{GL}_n(\mathbb Z/g\mathbb Z)\), and any vector \(v\) fixed by the unipotent radical of the standard \((a,b)\)-parabolic and by the embedded idempotents \(\sum_{x\in\mathrm{GL}_a(\mathbb Z/g\mathbb Z)} e_a(f)_x\,\rho(\operatorname{diag}(x,1))\) and \(\sum_{y\in\mathrm{GL}_b(\mathbb Z/g\mathbb Z)} e_b(f')_y\,\rho(\operatorname{diag}(1,y))\), one has \(\rho(e_n(ff'))v=v\).

A representation object is a pair consisting of a nonnegative integer \(d\) and a complex representation of \(\mathrm{GL}_d(\mathbb Q_g)\). Write \(d(\pi)\) for the integer component and \(r(\pi)\) for the underlying representation. Let \(K_1 = \ker(\mathrm{GL}_n(\mathbb Z_g)\to\mathrm{GL}_n(\mathbb Z/g\mathbb Z))\) be the principal congruence subgroup. For a representation \(\Pi\) of \(\mathrm{GL}_n(\mathbb Q_g)\) on a complex vector space \(V\), write `fixK1`(\(\Pi\)) for the subspace of \(K_1\)-fixed vectors in \(V\), and for \(a\in\mathbb C[\mathrm{GL}_n(\mathbb Z/g\mathbb Z)]\) write `actK`(\(\Pi,a\)) for the linear operator \(\sum_{x\in\mathrm{GL}_n(\mathbb Z/g\mathbb Z)} a_x\,\Pi(\tilde x)\) on \(V\), where \(\tilde x\in\mathrm{GL}_n(\mathbb Z_g)\subseteq\mathrm{GL}_n(\mathbb Q_g)\) is a chosen lift of \(x\). The detection predicate \(\operatorname{Has}_S(\Pi,f)\) means that there is a vector \(v\in \mathrm{fixK1}(\Pi)\) such that \(\mathrm{actK}(\Pi, e_n(f))(v)\neq 0\). For a representation object \(\rho\), we write \(\operatorname{Has}_S(\rho,f)\) for \(\operatorname{Has}_S(r(\rho),f)\).

A representation \(\Pi\) on \(V\) is irreducible (`IsIrrRep`) if \(V\) is nontrivial and its only \(\mathrm{GL}_n(\mathbb Q_g)\)-invariant complex subspaces are \(\{0\}\) and \(V\). Given representations \(\Pi,\Sigma,\mathrm{P}\) of \(\mathrm{GL}_n(\mathbb Q_g)\), \(\mathrm{GL}_a(\mathbb Q_g)\), \(\mathrm{GL}_b(\mathbb Q_g)\) on \(V,W,W'\), the parabolic-product relation `MapsToProd`(\(\Pi,\Sigma,\mathrm{P}\)) means that \(n=a+b\) and there exist unramified characters \(\nu_1,\nu_2:\mathbb Q_g^\times\to\mathbb C^\times\) (trivial on \(\mathbb Z_g^\times\)) and a nonzero \(\mathbb C\)-linear map \(\Lambda:V\to W\otimes_{\mathbb C} W'\) that intertwines the action of every block upper-triangular matrix \(p\in\mathrm{GL}_n(\mathbb Q_g)\) with diagonal blocks \(x\in\mathrm{GL}_a(\mathbb Q_g)\) and \(y\in\mathrm{GL}_b(\mathbb Q_g)\) into \(\nu_1(\det x)\nu_2(\det y)\,(\Sigma(x)\otimes \mathrm{P}(y))\).

The chain relation \(\pi\rightsquigarrow L\) is generated as follows. First, \(\pi\rightsquigarrow []\) when \(d(\pi)=0\) and \(r(\pi)\) is irreducible. Second, if \(r(\pi)\) and \(r(\rho)\) are irreducible, if \(\sigma\rightsquigarrow L'\), and if `MapsToProd`\((r(\pi), r(\sigma), r(\rho))\) holds, then \(\pi\rightsquigarrow \rho::L'\). The conclusion of the theorem is a pointwise matching between two lists: a list \(fs\) of polynomials has the same length as \(L\), each corresponding polynomial is detected by the corresponding representation, and the product of \(fs\) is \(F\).

**Lemma (parabolic-induction factorization).** Let \(S\) be a system and let \(\pi,\sigma,\rho\) be representation objects. Assume \(r(\pi)\) is irreducible and `MapsToProd`\((r(\pi), r(\sigma), r(\rho))\) holds. If \(F\) is detected by \(\pi\), then there exist polynomials \(f\) and \(f'\) such that \(f\) is detected by \(\sigma\), \(f'\) is detected by \(\rho\), and \(F=f f'\).

**Theorem.** Let \(g\) be prime, let \(S\) be a system, let \(\pi\) be a representation object, and let \(L\) be a list of representation objects with \(\pi\rightsquigarrow L\). If \(F\) is a polynomial detected by \(\pi\), then there exists a list \(fs\) pointwise matched to \(L\) by the detection predicate and satisfying
\[
F=\prod fs,
\]
where the product is taken in the polynomial ring over \(\mathbb Z/g\mathbb Z\), and the empty product is \(1\).

**Proof.** Induct on the derivation of the chain relation \(\pi\rightsquigarrow L\).

In the empty-chain case, \(L=[]\), \(d(\pi)=0\), and \(r(\pi)\) is irreducible. Suppose \(F\) is detected by \(\pi\). Then some vector in \(\mathrm{fixK1}(r(\pi))\) is sent by \(\mathrm{actK}(r(\pi), e_0(F))\) to a nonzero vector. Hence \(e_0(F)\neq 0\); otherwise the action of \(e_0(F)\) would be zero. By the labeling property of the system, \(F\) is monic and has degree \(0\). A monic polynomial of degree \(0\) is the constant polynomial \(1\). Therefore \(F=1\), which is the empty product.

In the inductive step, write \(L=\rho::L'\). By the chain relation, there is an intermediate representation \(\sigma\) such that \(\sigma\rightsquigarrow L'\), both \(r(\pi)\) and \(r(\rho)\) are irreducible, and `MapsToProd`\((r(\pi), r(\sigma), r(\rho))\) holds. Let \(F\) be detected by \(\pi\). The parabolic-induction factorization lemma, applied to the irreducibility of \(r(\pi)\), the relation `MapsToProd`\((r(\pi), r(\sigma), r(\rho))\), and the detection of \(F\) by \(\pi\), gives polynomials \(f\) and \(f'\) such that \(f\) is detected by \(\sigma\), \(f'\) is detected by \(\rho\), and \(F=f f'\). Apply the induction hypothesis to the shorter chain \(\sigma\rightsquigarrow L'\) and the polynomial \(f\). This produces polynomials \(f_2,\dots,f_m\), one for each entry of \(L'\), each detected by the corresponding representation, with \(f=f_2\cdots f_m\). Then the list \(f',f_2,\dots,f_m\) is pointwise detected by \(\rho,L'\). Its product is
\[
f'(f_2\cdots f_m)=f'f.
\]
Since \(F=f f'\) and the polynomial ring over \(\mathbb Z/g\mathbb Z\) is commutative, \(f'f=f f'=F\). Thus the desired factorization holds for \(L\).
