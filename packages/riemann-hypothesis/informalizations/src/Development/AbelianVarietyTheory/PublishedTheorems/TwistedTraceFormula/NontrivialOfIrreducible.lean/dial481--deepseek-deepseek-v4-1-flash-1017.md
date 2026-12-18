---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/NontrivialOfIrreducible.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the elementary multiplicity calculus for representations of a group over a field, then applies it to smooth irreducible complex representations of a topologized group and to their Grothendieck group. The central object is the multiplicity \(m(\sigma,\rho)\) of a representation \(\sigma\) inside a representation \(\rho\), an extended natural number. Formally it is the supremum of all natural numbers \(r\) for which `OccursTimes` holds for \((\sigma,\rho,r)\), meaning there exist subrepresentations \(T_0\le S_0\le T_1\le S_1\le\dots\le T_{r-1}\le S_{r-1}\) of \(\rho\) such that each subquotient \(S_i/T_i\) is equivalent to \(\sigma\). The main results are that multiplicity is invariant under equivalences of either argument, that an irreducible representation occurs exactly once in itself, that multiplicity is additive along nested subrepresentations and filtrations, that finite-length representations have only finitely many nonzero irreducible constituents, and that the resulting class map to the free abelian group on irreducible classes is additive on short exact sequences. Smooth characters are shown to give distinct irreducible classes.

Throughout the first part, \(F\) is an arbitrary field and \(G\) is a group; all representations are over \(F\). In the later part the field is specialized to \(\mathbb C\), and \(G\) carries a topology.

## Multiplicities and equivalences

For representations \(\sigma\) and \(\rho\), write \(m(\sigma,\rho)\) for the multiplicity described above. If \(\sigma\) and \(\tau\) are equivalent representations and \(\rho\) is arbitrary, then
\[
m(\sigma,\rho)=m(\tau,\rho).
\]
Indeed, composing an equivalence \(\varphi:\sigma\cong\tau\) with each subquotient equivalence \(S_i/T_i\cong\sigma\) produces an equivalence \(S_i/T_i\cong\tau\), and composing with \(\varphi^{-1}\) does the reverse. Thus the occurrence predicate is unchanged for every \(r\). This is the left-invariance of multiplicity; the equivalence hypothesis is used precisely to compose with the subquotient equivalences in both directions.

Similarly, if \(\rho\) and \(\tau\) are equivalent and \(\sigma\) is arbitrary, then
\[
m(\sigma,\rho)=m(\sigma,\tau).
\]
Here the equivalence is used to transport subrepresentations of \(\rho\) to subrepresentations of \(\tau\) along the underlying injective linear map, and the intertwining property ensures that the quotient steps are preserved. This is the right-invariance of multiplicity.

## Irreducibility and subquotients

If a representation \(\sigma\) is irreducible, then its underlying space is nontrivial. Otherwise, on the zero vector space the only subrepresentation would be both the bottom and the top subrepresentation, contradicting irreducibility, which requires a nonzero representation with no proper nonzero invariant subspaces.

If an irreducible representation \(\sigma\) is a subquotient of an irreducible representation \(\rho\), then \(\rho\) is equivalent to \(\sigma\). To see this, write \(\sigma\) as a quotient of a subrepresentation \(S\) of \(\rho\). Since \(\sigma\) is irreducible, it is nonzero; choose a nonzero vector in \(\sigma\) and lift it to a vector in \(S\). If \(S\) were zero, that lift would be zero, a contradiction. Hence \(S\) is nonzero. Irreducibility of \(\rho\) forces \(S=\rho\). The quotient map \(\rho\to\sigma\) is surjective. Its kernel is a subrepresentation of the irreducible \(\rho\); if the kernel were all of \(\rho\), the lifted nonzero vector would map to zero, contradicting its choice. Thus the kernel is zero, the map is bijective and intertwining, and \(\rho\cong\sigma\). This argument uses irreducibility of both \(\sigma\) and \(\rho\), and nontriviality of \(\sigma\).

If \(\sigma\) is irreducible, then
\[
m(\sigma,\sigma)=1.
\]
The lower bound comes from the fact that \(\sigma\) is a subquotient of itself. For the upper bound, an occurrence of \(\sigma\) at least twice inside itself would force a nontrivial proper subrepresentation in a two-step filtration; irreducibility rules out both the possibility that the first step is zero and the possibility that it is the whole space. Thus irreducibility is exactly the hypothesis that prevents multiplicity greater than one.

If \(T\lessdot S\) is a covering relation in the lattice of subrepresentations of a representation \(\rho\), meaning \(T<S\) and there is no subrepresentation strictly between them, then the quotient \(S/T\) is irreducible. The proof pulls an arbitrary subrepresentation of \(S/T\) back to a subrepresentation \(A\) of \(S\) containing \(T\). The covering relation forces \(A=T\) or \(A=S\), so the pulled-back subrepresentation is either zero or the whole quotient. The strictness \(T<S\) ensures \(S/T\) is nonzero. The covering hypothesis is used precisely to exclude intermediate invariant subspaces.

## Additivity and filtrations

Let \(\sigma\) be irreducible, and let \(T\le S\) be nested subrepresentations of a representation \(\rho\). Then
\[
m(\sigma,S)=m(\sigma,T)+m(\sigma,S/T).
\]
The inclusion \(T\to S\) and the quotient map \(S\to S/T\) form a short exact sequence of representations. The imported exactness theorem `jhMult_exact` states that for irreducible \(\sigma\), a short exact sequence of representations \(0\to A\to B\to C\to 0\) gives \(m(\sigma,B)=m(\sigma,A)+m(\sigma,C)\). Applying this to \(0\to T\to S\to S/T\to 0\) gives the formula. The irreducibility of \(\sigma\) is a hypothesis of this exactness theorem.

The top subrepresentation of any representation \(\rho\) is canonically equivalent to \(\rho\). This equivalence is used to replace the top subrepresentation by the ambient representation without changing multiplicity.

If the underlying space of a representation \(\rho\) is the zero vector space and \(\sigma\) is irreducible, then
\[
m(\sigma,\rho)=0.
\]
If the multiplicity were nonzero, \(\sigma\) would be a subquotient of the zero representation; every subquotient of the zero representation is zero, contradicting nontriviality of the irreducible \(\sigma\).

Now let \(N\) be a natural number and let
\[
S_0\subseteq S_1\subseteq\cdots\subseteq S_N
\]
be a monotone filtration of subrepresentations of \(\rho\), with \(S_0=0\) and \(S_N=\rho\). If \(\sigma\) is irreducible, then
\[
m(\sigma,\rho)
=
\sum_{i=0}^{N-1} m(\sigma,S_{i+1}/S_i).
\]
The proof is by induction on \(N\). The base case uses the zero-space vanishing just stated. The induction step applies additivity to the nested pair \(S_{N-1}\subseteq S_N\), then applies the induction hypothesis to the shorter filtration, and finally replaces \(S_N\) by \(\rho\) using the top equivalence. Irreducibility of \(\sigma\) is used for additivity; monotonicity is used so that every quotient \(S_{i+1}/S_i\) is defined.

## Finite length invariance

A representation \(\rho\) has finite length if it has finite length as a module over the group algebra \(F[G]\). If \(\rho\) has finite length and \(\rho\cong\tau\), then \(\tau\) also has finite length. An equivalence of representations gives an isomorphism of \(F[G]\)-modules, and finite length is preserved under surjective module maps, hence under module isomorphisms. The equivalence hypothesis is used to transfer the module structure and the finite-length property.

## Smooth irreducible complex representations

Now let \(G\) be a group with a topology. A smooth irreducible complex representation is packaged as an object consisting of a complex vector space \(X\), a representation \(\rho\) of \(G\) on \(X\), a proof that \(\rho\) is smooth, and a proof that \(\rho\) is irreducible. Smoothness means that for every vector \(v\in X\), the stabilizer
\[
\{g\in G:\rho(g)v=v\}
\]
is open in \(G\). Irreducibility is the usual absence of nontrivial proper invariant subspaces, including nontriviality of the underlying space. The structure carries the additive commutative group and complex module structures on \(X\). We write \(X_\sigma\) for the underlying space of such an object \(\sigma\), and \(\rho_\sigma\) for its representation.

For a topological group \(G\), a character \(\chi:G\to\mathbb C^\times\) is smooth if its kernel is open. Given such a smooth character, twisting the trivial one-dimensional representation by \(\chi\) produces a one-dimensional representation on \(\mathbb C\) given by \(g\cdot z=\chi(g)z\). It is smooth because the kernel of \(\chi\) is open, and it is irreducible by the imported irreducibility result for character representations. We denote this smooth irreducible object by \(\sigma_\chi\).

Two smooth irreducible objects \(\sigma\) and \(\tau\) are declared equivalent when their representations \(\rho_\sigma\) and \(\rho_\tau\) are equivalent. This relation is reflexive, symmetric, and transitive, so it defines a setoid on the type of smooth irreducible objects. The quotient of this setoid is the type of isomorphism classes of smooth irreducible complex representations. The class of \(\sigma\) is denoted \([\sigma]\). By construction,
\[
[\sigma]=[\tau]
\quad\Longleftrightarrow\quad
\rho_\sigma\cong\rho_\tau.
\]
For each class \(c\), one chooses a representative object \(c_{\mathrm{rep}}\). The defining property is that the class of \(c_{\mathrm{rep}}\) is \(c\). Consequently, for every object \(\sigma\), the chosen representative of \([\sigma]\) is equivalent to \(\sigma\).

For a topological group \(G\), distinct smooth characters give distinct irreducible classes. More precisely, if \(\chi\) and \(\psi\) are smooth characters, then
\[
[\sigma_\chi]=[\sigma_\psi]
\quad\Longleftrightarrow\quad
\chi=\psi.
\]
The nontrivial implication is proved as follows. If \(\chi\ne\psi\), the imported comparison `Model.jhMult_ofChar_ne` states that the multiplicity \(m(\sigma_\chi,\sigma_\psi)\) is zero. If the classes were equal, an equivalence \(\sigma_\chi\cong\sigma_\psi\) would give
\[
m(\sigma_\chi,\sigma_\psi)=m(\sigma_\psi,\sigma_\psi)=1
\]
by left-invariance of multiplicity and the self-multiplicity theorem, a contradiction. The open-kernel hypotheses are used to form the smooth irreducible objects; the contradiction uses the imported character comparison, left-invariance, and self-multiplicity.

## The Grothendieck group

The Grothendieck group is the free abelian group on the set of isomorphism classes of smooth irreducible complex representations:
\[
\mathcal K=\bigoplus_{c\in \mathrm{IrrCl}(G)} \mathbb Z.
\]
Equivalently, it is the group of finitely supported integer-valued functions on the set of irreducible classes. Its standard basis element \(e_c\) is the function that is \(1\) at \(c\) and \(0\) elsewhere.

Let \(\pi\) be a finite-length complex representation of \(G\). Then the set of irreducible classes \(c\) for which
\[
m(c_{\mathrm{rep}},\pi)\ne 0
\]
is finite. The proof uses finite length to obtain the Noetherian and Artinian properties of the subrepresentation lattice and then proceeds by well-founded induction on subrepresentations. For the zero subrepresentation, the multiplicity vanishes by the zero-space theorem. For a nonzero subrepresentation \(S\), choose a maximal proper subrepresentation \(T\lessdot S\). Additivity gives
\[
m(c_{\mathrm{rep}},S)
=
m(c_{\mathrm{rep}},T)+m(c_{\mathrm{rep}},S/T).
\]
The induction hypothesis makes the set of nonzero constituents of \(T\) finite. The quotient \(S/T\) is irreducible by the covering theorem, so any irreducible class with nonzero multiplicity in \(S/T\) is equivalent to \(S/T\) by the subquotient equivalence theorem; hence there is at most one such class. Taking the union gives a finite set for \(S\), and replacing the top subrepresentation by the ambient representation gives the result for \(\pi\). Finite length is used for the induction and for the existence of the maximal proper subrepresentation; irreducibility of \(S/T\) and the subquotient equivalence theorem identify the possible constituents.

Using this finiteness, every finite-length representation \(\pi\) has a class
\[
\operatorname{cls}(\pi)\in \mathcal K
\]
whose coefficient at an irreducible class \(c\) is the natural number \(m(c_{\mathrm{rep}},\pi)\) cast to an integer. Since only finitely many coefficients are nonzero, this is a well-defined finitely supported integer-valued function. For every class \(c\),
\[
\operatorname{cls}(\pi)(c)=m(c_{\mathrm{rep}},\pi).
\]
For an irreducible object \(\sigma\) and a finite-length representation \(\pi\), there is a natural number \(r\) such that
\[
m(\sigma,\pi)=r
\qquad\text{and}\qquad
\operatorname{cls}(\pi)([\sigma])=r.
\]
The proof uses the chosen representative of \([\sigma]\), the equivalence invariance of multiplicity, and the fact that finite length forces the multiplicity to be finite.

The class map depends only on the equivalence class of the finite-length representation. If \(\pi\cong\tau\) and both have finite length, then
\[
\operatorname{cls}(\pi)=\operatorname{cls}(\tau).
\]
Indeed, comparing coefficients at an arbitrary irreducible class reduces the statement to the right-invariance of multiplicity under the equivalence \(\pi\cong\tau\).

The class map is additive on short exact sequences. Suppose
\[
0\to \pi_1\to \pi\to \pi_2\to 0
\]
is a short exact sequence of complex representations, with all three having finite length. Then
\[
\operatorname{cls}(\pi)=\operatorname{cls}(\pi_1)+\operatorname{cls}(\pi_2).
\]
For each irreducible class \(c\), the exactness theorem `jhMult_exact` applied to the irreducible representative \(c_{\mathrm{rep}}\) gives
\[
m(c_{\mathrm{rep}},\pi)
=
m(c_{\mathrm{rep}},\pi_1)+m(c_{\mathrm{rep}},\pi_2).
\]
The injectivity and surjectivity of the maps, together with exactness at the middle term, are the hypotheses of this exactness theorem. Finite length is used to ensure that the extended-natural multiplicities are finite, so that they may be converted to natural numbers and added as integers.

If \(\sigma\) is irreducible, then its class is the corresponding basis element:
\[
\operatorname{cls}(\sigma)=e_{[\sigma]}.
\]
For the class \([\sigma]\), the coefficient is \(m(\sigma,\sigma)=1\). For any other irreducible class \(c\), if \(m(c_{\mathrm{rep}},\sigma)\ne 0\), then \(c_{\mathrm{rep}}\) is a subquotient of the irreducible \(\sigma\), so the subquotient equivalence theorem gives \(c_{\mathrm{rep}}\cong\sigma\), hence \(c=[\sigma]\), a contradiction. Thus all other coefficients vanish. Irreducibility is used both for self-multiplicity and for the subquotient equivalence theorem.

Every smooth irreducible complex representation has finite length. Indeed, irreducibility makes the lattice of subrepresentations a simple order with exactly two elements, the zero subrepresentation and the whole representation. Hence the subrepresentation lattice is finite. Finite length is equivalent to the submodule lattice being both Noetherian and Artinian, and a finite lattice has both properties. Thus every smooth irreducible object has a well-defined class in the Grothendieck group.
