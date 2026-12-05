---
module: "src/Formalism/SatakeDualWeyl/Statement.lean"
declarations: ["Formalism.UG.cT", "Formalism.UG.IsHerm", "Formalism.UG.hform", "Formalism.UG.cT_mul", "Formalism.UG.cT_one", "Formalism.UG.UJ", "Formalism.UG.bc", "Formalism.UG.intPts", "Formalism.UG.stabGL", "Formalism.UG.level", "Formalism.UG.stdLat", "Formalism.UG.redGL", "Formalism.UG.congPre", "Formalism.UG.princ", "Formalism.UG.sigR", "Formalism.UG.inclE", "Formalism.UG.UPts", "Formalism.UG.Jpq", "Formalism.UG.Upq", "Formalism.UG.blockDiag", "Formalism.UG.splitJ", "Formalism.UG.ClassSet", "Formalism.UG.AMF", "Formalism.UG.AMFK", "Formalism.UG.invSub", "Formalism.UG.stabAt", "Formalism.UG.IsCommensurated", "Formalism.UG.IsBiInv", "Formalism.UG.FinDosetSupp", "Formalism.UG.Hecke", "Formalism.UG.conv", "Formalism.UG.hAct", "Formalism.UG.GLint", "Formalism.UG.diagJ", "Formalism.UG.stdAct", "Formalism.UG.linSubst", "Formalism.UG.polyAct", "Formalism.UG.nabla", "Formalism.UG.weylSub", "Formalism.UG.viaEmb", "Formalism.UG.BCMem", "Formalism.UG.UJUnitary", "Formalism.UG.UpqCompact", "Formalism.UG.UpqNoncompact", "Formalism.UG.KpqSubgroupCompact", "Formalism.UG.StabStd", "Formalism.UG.PrincFiniteIndex", "Formalism.UG.InclInj", "Formalism.UG.AMFDecomp", "Formalism.UG.AMFFinite", "Formalism.UG.AMFKFinite", "Formalism.UG.HeckeBasis", "Formalism.UG.GLintComm", "Formalism.UG.StdActMul", "Formalism.UG.PolyActMul", "Formalism.UG.PolyEval", "Formalism.UG.NablaStable", "Formalism.UG.WeylStable", "Formalism.UG.WeylBetween", "Formalism.UG.WeylEqOfUnit", "Formalism.UG.Nabla1Dual", "Formalism.UG.NablaFree", "Formalism.UG.ipAMF", "Formalism.UG.tensInt", "Formalism.UG.intAd", "Formalism.UG.intOE", "Formalism.UG.levelV", "Formalism.UG.levelAf", "Formalism.UG.stabFun", "Formalism.UG.IsNeat", "Formalism.UG.hActK", "Formalism.UG.LevelVComm", "Formalism.UG.LevelAfComm", "Formalism.UG.NeatDecomp"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bccb579e43ad39d439aa53ba557b33f59243bd855fcb64d22d88d83be335e82a", "reformalizer": "gpt-6.2-sol", "total": 113, "undecided": 36, "verified": 74, "wrong": 3}
---

# Setting

This module is written for Lean 4 (v4.33.1) on top of Mathlib. Everything lives in the namespace `Formalism.UG`, inside a `noncomputable section`, with the namespaces `Matrix` and `TensorProduct` opened (so the notations $\otimes_F$, written `⊗[F]`, and the matrix–vector product `*ᵥ` are available). Every type variable in the file is an ordinary type in the lowest universe (`Type`); nothing is universe-polymorphic.

The file is organised into Lean `section`s that declare auxiliary variables. Following Lean's rules, a section variable is added to a declaration's signature only if the declaration mentions it (and an instance-implicit section variable is added exactly when all the variables it depends on are added). Section variables always come first, in the order in which they were declared, followed by the declaration's own binders. Below I state for each target exactly which arguments it takes, in order, and which are implicit (curly braces), instance-implicit (square brackets) or explicit (round brackets).

Notation used throughout:

* For a type $n$ with `Fintype` and `DecidableEq` instances and a commutative ring $A$, $\mathrm{GL}_n(A)$ is Mathlib's `GL n A`, the group of units of the matrix ring `Matrix n n A`. An element $g$ is silently coerced to its underlying square matrix whenever it is multiplied with matrices or applied to vectors.
* A ring endomorphism $\sigma : A \to A$ is a bundled ring homomorphism (`A →+* A`); an $F$-algebra endomorphism of $E$ is `E →ₐ[F] E` and is coerced to a ring homomorphism when needed.
* $\overline{\phantom{x}}$ on $\mathbb{C}$ is Mathlib's `starRingEnd ℂ` (complex conjugation as a ring homomorphism).
* For a number field $F$, $\mathcal{O}_F$ is its ring of integers (`𝓞 F`, i.e. `NumberField.RingOfIntegers F`), $v$ ranges over `IsDedekindDomain.HeightOneSpectrum (𝓞 F)` (finite places), $F_v$ is `v.adicCompletion F`, $\mathcal{O}_v$ is `v.adicCompletionIntegers F`, and $\mathbb{A}_{F,f}$ is the finite adele ring `FiniteAdeleRing (𝓞 F) F`.
* $G/K$ for a subgroup $K$ of a group $G$ is the type of left cosets `G ⧸ K`; for $x$ in it, $\tilde x$ denotes the representative chosen by `Quotient.out` (written `x.out` in dot notation).
* "finsum" means Mathlib's `finsum` (`∑ᶠ`), which is the honest sum when the support is finite and $0$ otherwise.

Many of the targets below are definitions whose value is a proposition (type `Prop`): they *state* facts (they are not proved in this module). Each such definition is a closed statement whose body is a universal quantification over all the listed types and instances, written with explicit binders in the stated order.

## Section `Group`

Section variables: an implicit type $A$ with `[CommRing A]`, and an implicit type $n$ with `[Fintype n]` and `[DecidableEq n]` (declared in that order: $A$, its ring instance, $n$, its `Fintype`, its `DecidableEq`).

### D1. `Formalism.UG.cT`

Arguments: implicit $A$ with `[CommRing A]`; explicit $\sigma : A \to A$ (ring homomorphism); implicit types $m$ and $p$; explicit $M$, a matrix with rows indexed by $m$, columns by $p$, entries in $A$. The index type $n$ is not used, so it is not an argument.

Value: the $p \times m$ matrix $M^{*_\sigma}$ obtained by first applying $\sigma$ to every entry of $M$ (Mathlib's `Matrix.map`) and then transposing (`Matrix.transpose`, postfix `ᵀ`). Thus $(M^{*_\sigma})_{ij} = \sigma(M_{ji})$. It is the "$\sigma$-conjugate transpose".

### D2. `Formalism.UG.IsHerm`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, explicit $\sigma : A \to A$, explicit square matrix $J$ over $A$ indexed by $n$.

Value: the proposition $J^{*_\sigma} = J$, i.e. `cT` of $\sigma$ and $J$ equals $J$ ($J$ is $\sigma$-Hermitian).

### D3. `Formalism.UG.hform`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, explicit $\sigma$, explicit $J$ (square over $A$ indexed by $n$), explicit vectors $x, y : n \to A$.

Value: the element of $A$
$$\sum_{i}\ \sum_{j}\ \bigl(\sigma(x_i)\cdot J_{ij}\bigr)\cdot y_j ,$$
written as an outer `Finset` sum over all $i$ of an inner sum over all $j$, with the product associated as shown (left to right).

### D4. `Formalism.UG.cT_mul` (theorem)

Arguments: implicit $A$, `[CommRing A]`, explicit $\sigma$, implicit types $m, p, q$, then `[Fintype p]`, then explicit $M$ ($m\times p$) and $N$ ($p \times q$) over $A$.

Statement: $(MN)^{*_\sigma} = N^{*_\sigma} M^{*_\sigma}$, i.e. `cT σ (M * N)` equals the product of `cT σ N` and `cT σ M` in that order.

Proof idea: unfold `cT`; entrywise application of a ring homomorphism commutes with matrix multiplication (`Matrix.map_mul`), and the transpose of a product is the reversed product of transposes (`Matrix.transpose_mul`). A single `simp` with these lemmas closes it.

### D5. `Formalism.UG.cT_one` (theorem)

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, explicit $\sigma$.

Statement: the $\sigma$-conjugate transpose of the identity matrix of size $n$ over $A$ is the identity matrix.

Proof idea: unfold `cT`, rewrite with `Matrix.map_one` (which needs $\sigma(0)=0$ and $\sigma(1)=1$, supplied by `map_zero` and `map_one`) and then `Matrix.transpose_one`.

### D6. `Formalism.UG.UJ`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, explicit $\sigma$, explicit square matrix $J$ over $A$ indexed by $n$.

Value: a `Subgroup` of $\mathrm{GL}_n(A)$ whose carrier is
$$\{\, g \in \mathrm{GL}_n(A) \;:\; (g^{*_\sigma}\, J)\, g = J \,\}$$
(matrix products, left-associated; $g$ is coerced to its matrix). This is the unitary group of the $\sigma$-sesquilinear form with Gram matrix $J$; no Hermitian or invertibility hypothesis on $J$ is imposed.

Subgroup axioms: the identity lies in it by `cT_one`; for products use `cT_mul` and reassociate, $ (ab)^{*}J(ab) = b^{*}(a^{*}Ja)b = b^{*}Jb = J$; for inverses, substitute $J = g^{*}Jg$ inside $(g^{-1})^{*} J g^{-1}$, use `cT_mul` to get $(g g^{-1})^{*} J (g g^{-1})$, and simplify with `Units.mul_inv` and `cT_one`.

### D7. `Formalism.UG.bc`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, implicit type $B$ with `[CommRing B]`, explicit ring homomorphism $\varphi : A \to B$.

Value: the monoid homomorphism $\mathrm{GL}_n(A) \to \mathrm{GL}_n(B)$ ("base change") obtained by applying `Units.map` to the monoid-homomorphism underlying `RingHom.mapMatrix φ` (entrywise application of $\varphi$ to matrices). So the underlying matrix of $\mathrm{bc}_\varphi(g)$ has entries $\varphi(g_{ij})$.

### D8. `Formalism.UG.intPts`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, implicit type $R$ with `[CommRing R]`, explicit ring homomorphism $\iota : R \to A$, explicit subgroup $H$ of $\mathrm{GL}_n(A)$.

Value: the subgroup $H \sqcap \operatorname{range}(\mathrm{bc}_\iota)$, the infimum (intersection) of $H$ with the image of $\mathrm{GL}_n(R)$ under `bc` of $\iota$ (the index type passed to `bc` is $n$).

### D9. `Formalism.UG.stabGL`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, implicit type $R$ with `[CommRing R]` and `[Algebra R A]`, explicit $\Lambda$, an $R$-submodule of the function space $n \to A$.

Value: the subgroup of $\mathrm{GL}_n(A)$ with carrier
$$\{\, g \;:\; \text{for every } x : n\to A,\ \ x \in \Lambda \iff g x \in \Lambda \,\},$$
where $g x$ is the matrix–vector product (`Matrix.mulVec`). This is the setwise stabiliser of $\Lambda$.

Subgroup axioms: the identity acts trivially; for a product $ab$, rewrite $(ab)x = a(bx)$ (`Matrix.mulVec_mulVec`) and chain the two equivalences (that of $b$ at $x$, then that of $a$ at $bx$); for an inverse, apply the hypothesis on $g$ at the vector $g^{-1}x$, simplify $g(g^{-1}x) = x$, and take the symmetric equivalence.

### D10. `Formalism.UG.level`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, implicit $R$ with `[CommRing R]` and `[Algebra R A]`, explicit $\sigma$, explicit $J$ (square over $A$ indexed by $n$), explicit $R$-submodule $\Lambda$ of $n \to A$.

Value: the intersection (infimum) of subgroups `UJ σ J` and `stabGL Λ`.

### D11. `Formalism.UG.stdLat`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, then **explicit** type $R$, `[CommRing R]`, `[Algebra R A]`.

Value: the $R$-submodule of $n \to A$ built as `Submodule.pi` over the whole index set (`Set.univ`) of the constant family whose every member is the range of the linear map `Algebra.linearMap R A`. Concretely, it consists of the vectors all of whose coordinates lie in the image of $R$ in $A$ ("the standard lattice $R^n$").

### D12. `Formalism.UG.redGL`

Arguments: implicit $n$, `[Fintype n]`, `[DecidableEq n]`, implicit $R$ with `[CommRing R]`, explicit ideal $I$ of $R$. (The section variable $A$ is not used and is absent.)

Value: the monoid homomorphism $\mathrm{GL}_n(R) \to \mathrm{GL}_n(R/I)$ given by `bc` applied to the quotient map `Ideal.Quotient.mk I` (reduction modulo $I$).

### D13. `Formalism.UG.congPre`

Arguments: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, implicit $R$ with `[CommRing R]`, explicit ring homomorphism $\iota : R \to A$, explicit ideal $I$ of $R$, explicit subgroup $H$ of $\mathrm{GL}_n(R/I)$.

Value: take the preimage of $H$ under reduction modulo $I$ (`Subgroup.comap` along `redGL I`), a subgroup of $\mathrm{GL}_n(R)$, and push it forward to $\mathrm{GL}_n(A)$ along `bc ι` (`Subgroup.map`).

### D14. `Formalism.UG.princ`

Arguments: as for `congPre` but without $H$: implicit $A$, `[CommRing A]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, implicit $R$, `[CommRing R]`, explicit $\iota$, explicit $I$.

Value: `congPre` of $\iota$, $I$ and the trivial subgroup $\bot$ of $\mathrm{GL}_n(R/I)$: the image in $\mathrm{GL}_n(A)$ of the principal congruence subgroup (kernel of reduction mod $I$).

## Section `Points`

Section variables: implicit types $F$ and $E$ with `[Field F]`, `[CommRing E]`, `[Algebra F E]`, then implicit $n$ with `[Fintype n]`, `[DecidableEq n]` (in this order).

### D15. `Formalism.UG.sigR`

Arguments: implicit $F$, $E$, `[Field F]`, `[CommRing E]`, `[Algebra F E]`; explicit $\sigma : E \to_{F\text{-alg}} E$; explicit type $R$ with `[CommRing R]`, `[Algebra F R]`. ($n$ is absent.)

Value: the ring endomorphism of $E \otimes_F R$ underlying the algebra map $\sigma \otimes \mathrm{id}_R$, built as `Algebra.TensorProduct.map` of $\sigma$ and `AlgHom.id F R`, then converted with `toRingHom`.

### D16. `Formalism.UG.inclE`

Arguments: implicit $F$, $E$ with their three instances; explicit type $R$, `[CommRing R]`, `[Algebra F R]`.

Value: the ring homomorphism $E \to E \otimes_F R$, $e \mapsto e \otimes 1$, i.e. `Algebra.TensorProduct.includeLeftRingHom`.

### D17. `Formalism.UG.UPts`

Arguments: implicit $F$, $E$ with `[Field F]`, `[CommRing E]`, `[Algebra F E]`; implicit $n$ with `[Fintype n]`, `[DecidableEq n]`; explicit $\sigma : E \to_{F} E$; explicit $J$, square over $E$ indexed by $n$; explicit type $R$ with `[CommRing R]`, `[Algebra F R]`.

Value: the subgroup of $\mathrm{GL}_n(E \otimes_F R)$ given by `UJ` for the endomorphism `sigR σ R` and the matrix obtained from $J$ by applying `inclE R` (with $F$ supplied explicitly as the named argument) to every entry (`Matrix.map`). These are the $R$-points of the unitary group.

### D18. `Formalism.UG.ratPts`

Arguments: identical to `UPts` (same order and kinds).

Value: the image (`Subgroup.map`) of the subgroup `UJ` (for $\sigma$ viewed as a ring homomorphism $E \to E$, and $J$ itself) of $\mathrm{GL}_n(E)$ under `bc` of `inclE R`. These are the "rational points" seen inside $\mathrm{GL}_n(E\otimes_F R)$.

### D19. `Formalism.UG.IsTotPosDef`

Arguments: implicit $F$, $E$ with their three instances, implicit $n$ with its two instances, explicit $\sigma : E\to_F E$, explicit $J$ (square over $E$ indexed by $n$).

Value: the proposition: for every ring homomorphism $\iota : F \to \mathbb{R}$ and every nonzero vector $x : n \to E$, there exists $a \in F$ with $\mathrm{algebraMap}_{F\to E}(a) = \mathrm{hform}_\sigma(J,x,x)$ (using `hform` with $\sigma$ as a ring homomorphism) and $0 < \iota(a)$.

### D20. `Formalism.UG.Jpq`

Arguments: explicit natural numbers $p, q$ only.

Value: the complex square matrix indexed by the sum type `Fin p ⊕ Fin q` built with `Matrix.fromBlocks` from the blocks: identity (top-left), zero (top-right), zero (bottom-left), minus identity (bottom-right). That is $J_{p,q} = \operatorname{diag}(I_p, -I_q)$.

### D21. `Formalism.UG.Upq`

Arguments: explicit $p, q : \mathbb{N}$.

Value: the subgroup `UJ` of $\mathrm{GL}$ over $\mathbb{C}$ indexed by `Fin p ⊕ Fin q`, for complex conjugation `starRingEnd ℂ` and the matrix `Jpq p q`. This is $\mathrm{U}(p,q)$.

### D22. `Formalism.UG.blockDiag`

Arguments: explicit $p, q : \mathbb{N}$.

Value: the *set* (not subgroup) of $g$ in $\mathrm{GL}$ over $\mathbb{C}$ indexed by `Fin p ⊕ Fin q` such that for all $i$ in `Fin p` and $j$ in `Fin q`, both the matrix entry of $g$ at row $\mathrm{inl}\,i$, column $\mathrm{inr}\,j$ is zero and the entry at row $\mathrm{inr}\,j$, column $\mathrm{inl}\,i$ is zero (both conditions combined with a conjunction under the two universal quantifiers, $i$ first). These are the block-diagonal elements.

## Section `Split`

Section variables: implicit $R$ with `[CommRing R]`, implicit $n$ with `[Fintype n]`, `[DecidableEq n]`.

### D23. `Formalism.UG.swapR`

Arguments: an **explicit** type $R$ (its own binder, shadowing the section variable, which is therefore unused) and `[CommRing R]`.

Value: the ring endomorphism of $R \times R$ swapping the two coordinates, obtained from the ring equivalence `RingEquiv.prodComm` (at type $R\times R \simeq R \times R$) via `toRingHom`.

### D24. `Formalism.UG.splitJ`

Arguments: implicit $R$, `[CommRing R]`, implicit $n$, `[Fintype n]`, `[DecidableEq n]`, explicit square matrix $J_1$ over $R$ indexed by $n$.

Value: the square matrix over $R \times R$ whose $(i,j)$ entry is the pair $\bigl((J_1)_{ij}, (J_1)_{ji}\bigr)$, written directly as a function of $i$ and $j$.

## Section `Abstract`

Section variables: implicit type $G$ with `[Group G]`.

### D25. `Formalism.UG.ClassSet` (abbreviation)

An `abbrev` taking implicit $G$, `[Group G]`, and explicit subgroups $\Gamma$, $K$ of $G$, returning a `Type`: the double coset space $\Gamma\backslash G/K$, i.e. `DoubleCoset.Quotient` applied to $\Gamma$ and $K$ coerced to sets of $G$.

### D26. `Formalism.UG.AMF`

Arguments: implicit $G$, `[Group G]`; explicit type $k$ with `[CommRing k]`; implicit type $W$ with `[AddCommGroup W]`, `[Module k W]`; explicit subgroups $\Gamma$, $K$; explicit $\rho$, a `Representation k Γ W` (a representation of the subgroup $\Gamma$, as a type, on $W$).

Value: the $k$-submodule of functions $G \to W$ with carrier
$$\{\, f \;:\; \forall \gamma \in \Gamma,\ \forall g \in G,\ \forall \kappa \in K,\ \ f(\gamma g \kappa) = \rho(\gamma)\bigl(f(g)\bigr)\,\}$$
(quantifiers in the order $\gamma$, $g$, $\kappa$; $\gamma$ ranges over the subtype $\Gamma$ and $\kappa$ over the subtype $K$; the product is $(\gamma g)\kappa$ with $\gamma,\kappa$ coerced to $G$). These are "algebraic modular forms". Closure under zero, addition and scalars is by `simp` using the linearity of $\rho(\gamma)$.

### D27. `Formalism.UG.AMFK`

Same arguments as `AMF` except that the last argument is $\rho_K$, a `Representation k K W` (representation of $K$ rather than $\Gamma$).

Value: the $k$-submodule of $G \to W$ with carrier: for all $\gamma\in\Gamma$, $g\in G$, $\kappa\in K$ (in this order), $f(\gamma g \kappa) = \rho_K(\kappa^{-1})\bigl(f(g)\bigr)$, where $\kappa^{-1}$ is the inverse in the subgroup $K$.

### D28. `Formalism.UG.invSub`

Arguments: implicit $G$, `[Group G]`; implicit $k$ with `[CommRing k]`; implicit $W$ with `[AddCommGroup W]`, `[Module k W]`; implicit subgroup $\Gamma$; explicit $\rho$ : `Representation k Γ W`; explicit $S$, a set of elements of the subtype $\Gamma$.

Value: the $k$-submodule of $W$ with carrier $\{\, w : \forall \gamma \in S,\ \rho(\gamma)(w) = w\,\}$, the vectors fixed by all of $S$.

### D29. `Formalism.UG.stabAt`

Arguments: implicit $G$, `[Group G]`, explicit subgroups $\Gamma, K$, explicit $g \in G$.

Value: the set of elements $\gamma$ of the subtype $\Gamma$ such that $(g^{-1}\gamma)\, g \in K$ (with $\gamma$ coerced to $G$).

### D30. `Formalism.UG.IsCommensurated`

Arguments: implicit $G$, `[Group G]`, explicit subgroup $K$.

Value: for every $g \in G$, the relative index of the conjugate subgroup $gKg^{-1}$ in $K$ is nonzero. Precisely: the image of $K$ under the monoid homomorphism underlying the conjugation automorphism `MulAut.conj g` (that is, `Subgroup.map` along `(MulAut.conj g).toMonoidHom`) is a subgroup $H$, and the condition is that `H.relIndex K` is not $0$. (Mathlib's relative index of $H$ in $K$ is the index of $H\cap K$ in $K$, and is $0$ when that index is infinite.)

### D31. `Formalism.UG.IsBiInv`

Arguments: implicit $G$, `[Group G]`, implicit type $k$ (no structure), explicit subgroup $K$, explicit function $f : G \to k$.

Value: for all $a, b$ in the subtype $K$ and all $g \in G$ (in the order $a$, $b$, $g$), $f(a g b) = f(g)$ (product $(ag)b$, with $a,b$ coerced).

### D32. `Formalism.UG.FinDosetSupp`

Arguments: implicit $G$, `[Group G]`, implicit $k$ with `[Zero k]`, explicit $K$, explicit $f : G \to k$.

Value: there exists a finite set $S$ (`Finset G`) such that for every $g$ with $f(g) \neq 0$ there are $s \in S$ and $a, b$ in the subtype $K$ with $g = (a s) b$. (Support contained in finitely many double cosets $KsK$.)

### D33. `Formalism.UG.Hecke`

Declared under `open Classical in`. Arguments: implicit $G$, `[Group G]`, explicit type $k$ with `[CommRing k]`, explicit subgroup $K$.

Value: the $k$-submodule of functions $G \to k$ whose carrier is the set of $f$ satisfying both `IsBiInv K f` and `FinDosetSupp K f` (conjunction in that order). This is the Hecke algebra of $K$-bi-invariant functions supported on finitely many double cosets (only the module structure is defined here).

Closure proofs: zero is bi-invariant and has empty support (witness `∅`); for a sum use the union of the two finite sets (decidable equality on $G$ comes from classical logic), splitting on whether $f(g) = 0$; for a scalar multiple keep the same finite set.

### D34. `Formalism.UG.conv`

Arguments: implicit $G$, `[Group G]`, implicit $k$ with `[CommRing k]`, explicit $K$, explicit $f_1, f_2 : G \to k$, explicit $g \in G$.

Value: the finsum over left cosets $x \in G/K$ of $f_1(\tilde x)\cdot f_2(\tilde x^{-1} g)$, where $\tilde x$ is `x.out`. (Convolution of Hecke functions.)

### D35. `Formalism.UG.hAct`

Arguments: implicit $G$, `[Group G]`, implicit $k$, `[CommRing k]`, implicit $W$, `[AddCommGroup W]`, `[Module k W]`, explicit $K$, explicit $f : G \to k$, explicit $\varphi : G \to W$, explicit $g \in G$.

Value: the finsum over $x \in G/K$ of the scalar multiple $f(\tilde x) \cdot \varphi(g\,\tilde x)$ in $W$.

### D36. `Formalism.UG.dosetInd`

Arguments: implicit $G$, `[Group G]`, explicit $k$ with `[CommRing k]`, explicit $K$, explicit $g \in G$.

Value: the function $G \to k$ that is the indicator (`Set.indicator`) of the double coset $KgK$ (Mathlib's `DoubleCoset.doubleCoset g` with both sets equal to $K$ coerced to a set) with the constant function $1$; i.e. $1$ on $KgK$ and $0$ elsewhere.

## Section `Tj`

Section variable: implicit $L$ with `[Field L]`.

### D37. `Formalism.UG.GLint`

Arguments: implicit $L$, `[Field L]`; explicit type $n$ with `[Fintype n]`, `[DecidableEq n]`; explicit subring $O$ of $L$.

Value: the range of `bc` (at index type $n$) applied to the inclusion ring homomorphism `O.subtype` from $O$ into $L$; i.e. the image of $\mathrm{GL}_n(O)$ in $\mathrm{GL}_n(L)$.

### D38. `Formalism.UG.diagJ`

Arguments: implicit $L$, `[Field L]`, explicit $n : \mathbb{N}$, explicit $\varpi \in L$, explicit $j : \mathbb{N}$.

Value: the diagonal matrix (`Matrix.diagonal`) indexed by `Fin n` whose $i$-th diagonal entry is $\varpi$ if the natural number value of $i$ is less than $j$ and $1$ otherwise; i.e. $\operatorname{diag}(\varpi,\dots,\varpi,1,\dots,1)$ with $\min(j,n)$ copies of $\varpi$.

### D39. `Formalism.UG.Tj`

Arguments: implicit $L$, `[Field L]`; explicit type $k$ with `[CommRing k]`; explicit $n : \mathbb{N}$; explicit subring $O$; explicit $\varpi$; explicit $j : \mathbb{N}$.

Value: the function from $\mathrm{GL}$ over $L$ indexed by `Fin n` to $k$ given as the `Set.indicator` with value $1$ of the set of $g$ for which there exist $a$ in `GLint (Fin n) O` and $b$ in `GLint (Fin n) O` with the matrix identity $g = (a \cdot \mathrm{diagJ}(n,\varpi,j)) \cdot b$ (all coerced to matrices). This is the classical Hecke operator $T_j$.

## Section `Coeff`

Section variables, all **explicit**: a type $O$ with `[CommRing O]`, and a type $n$ with `[Fintype n]`, `[DecidableEq n]`. So every declaration in this section that mentions them begins with the explicit arguments $O$ and then $n$ (with their instances interleaved: $O$, its ring instance, $n$, its two instances).

### D40. `Formalism.UG.stdAct`

Arguments: $O$, `[CommRing O]`, $n$, `[Fintype n]`, `[DecidableEq n]`, explicit $g \in \mathrm{GL}_n(O)$.

Value: the $O$-linear endomorphism of $n \to O$ given by multiplication by the matrix of $g$ (`Matrix.mulVecLin`).

### D41. `Formalism.UG.tensAct`

Arguments: $O$, ring instance, $n$, its instances, explicit $k : \mathbb{N}$, explicit $g$.

Value: the $O$-linear endomorphism of the $k$-th tensor power of $n \to O$ over $O$ (Mathlib's `PiTensorProduct` notation `⨂[O]^k`) given by `PiTensorProduct.map` of the constant family each of whose members is `stdAct O n g`; i.e. $g^{\otimes k}$.

### D42. `Formalism.UG.linSubst`

Arguments: $O$, ring instance, $n$, its instances, explicit square matrix $M$ over $O$ indexed by $n$.

Value: the $O$-algebra endomorphism of the polynomial ring `MvPolynomial n O` given by `MvPolynomial.aeval` of the family sending variable $i$ to $\sum_j C(M_{ij})\, X_j$ (sum over all $j$, with `MvPolynomial.C` and `MvPolynomial.X`). So it performs the linear substitution $X_i \mapsto \sum_j M_{ij} X_j$.

### D43. `Formalism.UG.polyAct`

Arguments: $O$, ring instance, $n$, its instances, explicit $g \in \mathrm{GL}_n(O)$.

Value: `linSubst` (with the explicit arguments $O$ and $n$) applied to the matrix of the inverse $g^{-1}$ (inverse taken in the unit group, then coerced to a matrix).

### D44. `Formalism.UG.nabla`

Arguments: $O$, ring instance, $n$, its instances, explicit $k : \mathbb{N}$.

Value: Mathlib's submodule of homogeneous polynomials of degree $k$, `MvPolynomial.homogeneousSubmodule` with arguments $n$, $O$, $k$.

### D45. `Formalism.UG.weylSub`

Arguments: $O$, ring instance, $n$, its instances, explicit $k$.

Value: the $O$-span (`Submodule.span O`) of the set of polynomials $P$ for which there is an exponent vector $\alpha$ (a finitely supported function $n \to_0 \mathbb{N}$) such that $\alpha$ has total degree $k$ (`Finsupp.degree`, written `α.degree`) and $P$ equals the monomial with exponent $\alpha$ and coefficient the multinomial coefficient of $\alpha$ (`Finsupp.multinomial`, i.e. $(\sum_i \alpha_i)!/\prod_i \alpha_i!$) cast from $\mathbb{N}$ into $O$. The existential is followed by the conjunction "degree condition and equation $P = \ldots$" in that order.

### D46. `Formalism.UG.viaEmb`

Arguments: $O$, `[CommRing O]`, $n$, `[Fintype n]`, `[DecidableEq n]`; then implicit types $A$, $B$ with `[CommRing A]`, `[CommRing B]`; implicit $W$ with `[AddCommGroup W]`, `[Module O W]`; explicit ring homomorphism $\tau : A \to B$; explicit $\mathrm{act}$, a function from $\mathrm{GL}_n(B)$ to $O$-linear endomorphisms of $W$; explicit $g \in \mathrm{GL}_n(A)$.

Value: $\mathrm{act}(\mathrm{bc}_\tau(g))$.

## Statements (definitions of propositions), first group

From here on (until section `More`) there are no section variables. Each target is a definition of type `Prop` with no arguments whose body is a universally quantified statement. For these I list the quantified variables, in order; instance hypotheses written in brackets are instance binders of the quantifier.

### D47. `Formalism.UG.BCMem`

For all types $A$, $B$ with `[CommRing A]`, `[CommRing B]`, every type $n$ with `[Fintype n]`, `[DecidableEq n]`, ring homomorphisms $\sigma : A\to A$, $\sigma' : B \to B$, $\varphi : A \to B$: if $\varphi \circ \sigma = \sigma' \circ \varphi$ (as ring homomorphisms, using `RingHom.comp`), then for every square matrix $J$ over $A$ indexed by $n$ and every $g\in\mathrm{GL}_n(A)$, membership of $g$ in `UJ σ J` implies membership of `bc φ g` in `UJ σ'` of the entrywise image `J.map φ`.

### D48. `Formalism.UG.UJUnitary`

For every type $n$ with `[Fintype n]`, `[DecidableEq n]` and every $g \in \mathrm{GL}_n(\mathbb{C})$: $g$ belongs to `UJ` for complex conjugation and the identity matrix if and only if the matrix of $g$ belongs to Mathlib's `Matrix.unitaryGroup n ℂ`.

### D49. `Formalism.UG.UpqCompact`

For every $p : \mathbb{N}$, the subgroup `Upq p 0`, viewed as a subset of the general linear group over $\mathbb{C}$ indexed by `Fin p ⊕ Fin 0`, is compact (`IsCompact`, with respect to Mathlib's standard topology on the units of the matrix ring).

### D50. `Formalism.UG.UpqNoncompact`

For all $p, q : \mathbb{N}$ with $1 \le p$ and $1 \le q$ (two separate hypotheses, $p$ first), the set underlying `Upq p q` is not compact.

### D51. `Formalism.UG.KpqSubgroupCompact`

For all $p, q : \mathbb{N}$ there exists a subgroup $H$ of the complex general linear group indexed by `Fin p ⊕ Fin q` whose underlying set equals the intersection of the set underlying `Upq p q` with `blockDiag p q`, and (conjunction) whose underlying set is compact.

### D52. `Formalism.UG.StabStd`

For all types $A$ and $R$ with `[CommRing A]`, `[CommRing R]`, `[Algebra R A]` (in this order), every $n$ with `[Fintype n]`, `[DecidableEq n]`: if `algebraMap R A` is injective, then `stabGL` of the standard lattice `stdLat R` (taken with index type $n$ and ambient ring $A$, supplied as named arguments) equals the range of `bc` (index type $n$) of `algebraMap R A`.

### D53. `Formalism.UG.PrincFiniteIndex`

For all types $A$, $R$ with `[CommRing A]`, `[CommRing R]`, every $n$ with its two instances, every ring homomorphism $\iota : R \to A$ and every ideal $I$ of $R$: if the quotient $R/I$ is `Finite`, then the relative index of `princ ι I` (index type $n$) in the range of `bc ι` (index type $n$) is nonzero (`Subgroup.relIndex`).

### D54. `Formalism.UG.RatPtsLe`

For all types $F$, $E$ with `[Field F]`, `[CommRing E]`, `[Algebra F E]`, every $n$ with its two instances, every $\sigma : E \to_F E$, every square $J$ over $E$ indexed by $n$, every type $R$ with `[CommRing R]`, `[Algebra F R]`: `ratPts σ J R` is less than or equal to (contained in) `UPts σ J R`.

### D55. `Formalism.UG.InclInj`

For all $F$, $E$ with their three instances, every $n$ with its two instances, every type $R$ with `[CommRing R]`, `[Algebra F R]`: if $R$ is `Nontrivial`, then `bc` (index type $n$) of `inclE R` (with $F$ and $E$ supplied as named arguments) is an injective function from $\mathrm{GL}_n(E)$ to $\mathrm{GL}_n(E\otimes_F R)$.

### D56. `Formalism.UG.UPtsSelf`

For all $F$, $E$ with their three instances, every $n$ with its two instances, every $\sigma$ and $J$: `ratPts σ J F` equals `UPts σ J F` (taking $R = F$ itself, with the identity algebra structure).

### D57. `Formalism.UG.DefiniteEx`

For every type $n$ with `[Fintype n]`, `[DecidableEq n]`: `IsTotPosDef` holds for $F = E = \mathbb{Q}$ (given as named arguments), $\sigma$ the identity algebra map `AlgHom.id ℚ ℚ` and $J$ the identity matrix over $\mathbb{Q}$ indexed by $n$; and (conjunction) if $n$ is `Nonempty`, then `IsTotPosDef` fails for the same data with $J$ equal to minus the identity matrix.

### D58. `Formalism.UG.SplitIso`

For every type $R$ with `[CommRing R]`, every $n$ with its two instances, and every square matrix $J_1$ over $R$ indexed by $n$: if the determinant of $J_1$ is a unit (`IsUnit`), then there exists a multiplicative group isomorphism $e$ (`MulEquiv`) from the subgroup `UJ (swapR R) (splitJ J₁)` (as a type) to $\mathrm{GL}_n(R)$ such that for every $g$ in that subgroup, $e(g)$ equals `bc` of the first projection `RingHom.fst R R` applied to $g$ (coerced to $\mathrm{GL}_n(R\times R)$).

### D59. `Formalism.UG.AMFDecomp`

For every type $G$ with `[Group G]`, all subgroups $\Gamma$, $K$, every type $k$ with `[CommRing k]`, every type $W$ with `[AddCommGroup W]`, `[Module k W]`, every $\rho$ : `Representation k Γ W`, and every function $s$ from `ClassSet Γ K` to $G$: if $s$ is a section, i.e. for every class $c$ the double coset of $s(c)$ (`DoubleCoset.mk Γ K`) is $c$, then there is a $k$-linear equivalence $e$ from `AMF k Γ K ρ` to the dependent function type assigning to each class $c$ the submodule `invSub` of $\rho$ and of the set `stabAt Γ K` taken at the point $s(c)$ (as a type), such that for all $f$ and $c$, the element $e(f)(c)$ coerced to $W$ equals the value of $f$ (coerced to a function $G \to W$) at $s(c)$.

### D60. `Formalism.UG.AMFFinite`

For every $G$ with `[Group G]`, subgroups $\Gamma$, $K$, type $k$ with `[CommRing k]` and `[IsNoetherianRing k]`, type $W$ with `[AddCommGroup W]`, `[Module k W]`, `[Module.Finite k W]`, and $\rho$ : `Representation k Γ W`: if `ClassSet Γ K` is `Finite`, then `AMF k Γ K ρ` is a finitely generated $k$-module (`Module.Finite`).

### D61. `Formalism.UG.AMFKFinite`

Identical to `AMFFinite`, except the representation is $\rho_K$ : `Representation k K W` and the conclusion is about `AMFK k Γ K ρK`.

### D62. `Formalism.UG.DosetIndMem`

For every $G$ with `[Group G]`, subgroup $K$, type $k$ with `[CommRing k]`, and $g \in G$: `dosetInd k K g` is a member of `Hecke k K`.

### D63. `Formalism.UG.HeckeConvMem`

For every $G$ with `[Group G]`, subgroup $K$, type $k$ with `[CommRing k]`: if $K$ is commensurated (`IsCommensurated K`), then for all $f_1$ in `Hecke k K` and $f_2$ in `Hecke k K`, the function `conv K f₁ f₂` (as a function of the last argument $g$) lies in `Hecke k K`.

### D64. `Formalism.UG.HeckeAssoc`

For every $G$, `[Group G]`, $K$, $k$, `[CommRing k]`: if $K$ is commensurated then for all $f_1, f_2, f_3$ in `Hecke k K` (each with its own membership hypothesis, in order), `conv K (conv K f₁ f₂) f₃` equals `conv K f₁ (conv K f₂ f₃)` as functions $G \to k$.

### D65. `Formalism.UG.HeckeUnit`

For every $G$, `[Group G]`, $K$, $k$, `[CommRing k]` (no commensurability hypothesis) and every $f$ in `Hecke k K`: convolving `dosetInd k K 1` with $f$ gives $f$, and (conjunction) convolving $f$ with `dosetInd k K 1` gives $f$.

### D66. `Formalism.UG.HeckeBasis`

For every $G$, `[Group G]`, $K$, $k$, `[CommRing k]`: there exists a $k$-linear equivalence $e$ from `Hecke k K` (as a type) to the finitely supported functions `ClassSet K K →₀ k` such that for all $f$ and all $g\in G$, $e(f)$ evaluated at the double coset `DoubleCoset.mk K K g` equals the value of $f$ (coerced to $G \to k$) at $g$.

### D67. `Formalism.UG.ConvCount`

For every $G$, `[Group G]`, $K$, $k$, `[CommRing k]`: if $K$ is commensurated, then for all $a, b, g \in G$, the value at $g$ of `conv K` applied to `dosetInd k K a` and `dosetInd k K b` equals the natural number `Nat.card` of the subtype of left cosets $x \in G/K$ such that $\tilde x \in KaK$ and $\tilde x^{-1} g \in KbK$ (both double cosets via `DoubleCoset.doubleCoset` with both sides $K$), cast into $k$.

### D68. `Formalism.UG.HeckeActMem`

For every $G$ with `[Group G]`, subgroups $\Gamma, K$, type $k$ with `[CommRing k]`, type $W$ with `[AddCommGroup W]`, `[Module k W]`, and $\rho$ : `Representation k Γ W`: if $K$ is commensurated, then for every $f$ in `Hecke k K` and every $\varphi$ in `AMF k Γ K ρ`, the function `hAct K f φ` lies in `AMF k Γ K ρ`.

### D69. `Formalism.UG.HeckeActMul`

Same quantifiers as `HeckeActMem` and the same commensurability hypothesis; then for every $f_1$, $f_2$ in `Hecke k K` and every $\varphi$ in `AMF k Γ K ρ`: `hAct K (conv K f₁ f₂) φ` equals `hAct K f₁ (hAct K f₂ φ)`.

### D70. `Formalism.UG.HeckeActOne`

Same quantifiers as `HeckeActMem` (through $\rho$), with **no** commensurability hypothesis: every $\varphi$ in `AMF k Γ K ρ` is fixed by the operator `hAct` taken with subgroup $K$ and Hecke function `dosetInd k K 1`; that is, the resulting function equals $\varphi$.

### D71. `Formalism.UG.TjMem`

For every type $L$ with `[Field L]`, subring $O$ of $L$, element $\varpi\in L$, type $k$ with `[CommRing k]`, and naturals $n$, $j$: if $\varpi \neq 0$ then `Tj k n O ϖ j` belongs to `Hecke k (GLint (Fin n) O)`.

### D72. `Formalism.UG.GLintComm`

For every type $F$ with `[Field F]` and `[NumberField F]`, every finite place $v$ (an element of `IsDedekindDomain.HeightOneSpectrum` of the ring of integers of $F$) and every $n : \mathbb{N}$: the subgroup `GLint (Fin n)` of the subring $\mathcal{O}_v$ of $F_v$ (the subring obtained from `v.adicCompletionIntegers F` via `toSubring`) is commensurated in $\mathrm{GL}_n(F_v)$.

### D73. `Formalism.UG.StdActMul`

For every type $O$ with `[CommRing O]`, every $n$ with its two instances, and all $g, h \in \mathrm{GL}_n(O)$: `stdAct O n (g * h)` equals the composition of linear maps (`LinearMap.comp`, notation `∘ₗ`) of `stdAct O n g` after `stdAct O n h`; and (conjunction) `stdAct O n 1` is the identity linear map `LinearMap.id`.

### D74. `Formalism.UG.TensActMul`

For every $O$ with `[CommRing O]`, every $n$ with its two instances, every $k:\mathbb{N}$, and all $g,h$ (quantified in the order $O$, $n$, $k$, $g$, $h$): `tensAct O n k (g * h)` is the composition of `tensAct O n k g` after `tensAct O n k h`, and `tensAct O n k 1` is `LinearMap.id`.

### D75. `Formalism.UG.PolyActMul`

For every $O$ with `[CommRing O]`, every $n$ with its two instances, all $g, h$: `polyAct O n (g * h)` equals the algebra-map composition `AlgHom.comp` of `polyAct O n g` with `polyAct O n h` (i.e. $g$ applied after $h$); and `polyAct O n 1` equals the identity algebra homomorphism `AlgHom.id O` of the polynomial ring.

### D76. `Formalism.UG.PolyEval`

For every $O$ with `[CommRing O]`, every $n$ with its two instances, every square matrix $M$ over $O$ indexed by $n$, every polynomial $P$ in `MvPolynomial n O`, and every point $x : n \to O$: evaluating `linSubst O n M P` at $x$ (`MvPolynomial.eval x`) equals evaluating $P$ at the vector $Mx$ (matrix–vector product).

### D77. `Formalism.UG.NablaStable`

For every $O$ with `[CommRing O]`, every $n$ with its two instances, every $k:\mathbb{N}$, every $g \in \mathrm{GL}_n(O)$, and every $P$ in `nabla O n k`: `polyAct O n g P` lies in `nabla O n k`.

### D78. `Formalism.UG.WeylStable`

Exactly as `NablaStable`, with `weylSub O n k` in place of `nabla O n k` (both in the hypothesis and the conclusion).

### D79. `Formalism.UG.WeylBetween`

For every $O$ with `[CommRing O]`, every $n$ with its two instances, every $k$: `weylSub O n k` is contained in (≤) `nabla O n k`; and (conjunction) for every $P$ in `nabla O n k`, the scalar multiple of $P$ by $k!$ (the natural number `Nat.factorial k` cast into $O$, acting by `•`) lies in `weylSub O n k`.

### D80. `Formalism.UG.WeylEqOfUnit`

For every $O$ with `[CommRing O]`, every $n$ with its two instances, every $k$: if the image of $k!$ in $O$ (natural-number cast) is a unit, then `weylSub O n k` equals `nabla O n k`.

### D81. `Formalism.UG.Nabla1Dual`

For every $O$ with `[CommRing O]` and every $n$ with its two instances: there is an $O$-linear equivalence $e$ from `nabla O n 1` (as a type) to `Module.Dual O (n → O)` such that for every $P$ and every $x : n\to O$, $e(P)(x)$ equals `MvPolynomial.eval x` of $P$ coerced to a polynomial.

### D82. `Formalism.UG.NablaFree`

For every $O$ with `[CommRing O]` and `[Nontrivial O]`, every $n$ with its two instances, every $k:\mathbb{N}$: `nabla O n k` is a free $O$-module (`Module.Free`), and its rank `Module.finrank O` equals the binomial coefficient `Nat.choose` of the natural number $(|n| + k) - 1$ (truncated subtraction; $|n|$ is `Fintype.card n`) and $k$.

### D83. `Formalism.UG.ipAMF`

A function (not a proposition). Arguments: implicit type $G$ with `[Group G]`; implicit subgroups $\Gamma$, $K$; implicit type $k$ with `[Field k]`; implicit type $W$ with `[AddCommGroup W]`, `[Module k W]`; instance `[Fintype (ClassSet Γ K)]`; explicit $B$, a $k$-bilinear form on $W$ given as a linear map from $W$ to linear maps $W \to k$; explicit $s$ from `ClassSet Γ K` to $G$; explicit $f, f' : G \to W$.

Value: the finite sum over all classes $c$ (`Finset.univ` of the class set) of
$$\bigl(\#\,\mathrm{stabAt}(\Gamma,K,s(c))\bigr)^{-1}\cdot B\bigl(f(s(c))\bigr)\bigl(f'(s(c))\bigr),$$
where $\#$ is `Nat.card` of the set (as a subtype), cast to $k$ and then inverted in the field $k$.

### D84. `Formalism.UG.IpIndep`

For every $G$ with `[Group G]`, subgroups $\Gamma, K$, type $k$ with `[Field k]` and `[CharZero k]`, type $W$ with `[AddCommGroup W]`, `[Module k W]`, representation $\rho$ : `Representation k Γ W`, then an instance `[Fintype (ClassSet Γ K)]`, then a bilinear form $B$ as in `ipAMF`: if $B$ is $\rho$-invariant (for all $\gamma\in\Gamma$ and $w, w' \in W$, $B(\rho(\gamma)w)(\rho(\gamma)w') = B(w)(w')$), then for all functions $s, s'$ from the class set to $G$, if both are sections (for every class $c$, the double coset `DoubleCoset.mk Γ K` of the point $s(c)$ is $c$; and likewise for $s'$; two separate hypotheses), and if every `stabAt Γ K g` is `Finite` (for all $g\in G$), then for all $f$ and $f'$ in `AMF k Γ K ρ`, the value of `ipAMF` at the arguments $B$, $s$, $f$, $f'$ equals its value at $B$, $s'$, $f$, $f'$ (only the section changes).

## Section `More`

Opens the namespaces `NumberField` and `IsDedekindDomain`. Section variables: implicit $F$, $E$ with `[Field F]`, `[CommRing E]`, `[Algebra F E]`; implicit $n$ with `[Fintype n]`, `[DecidableEq n]`.

### D85. `Formalism.UG.IsDefiniteAt`

Arguments: implicit $F$, $E$ with their three instances, implicit $n$ with its two instances, explicit $\sigma : E\to_F E$, explicit $J$ (square over $E$ indexed by $n$), explicit ring homomorphism $\iota : F \to \mathbb{R}$.

Value: a disjunction of two clauses. First: for every nonzero $x : n \to E$ there is $a \in F$ with $\mathrm{algebraMap}(a) = \mathrm{hform}_\sigma(J,x,x)$ and $0 < \iota(a)$. Second: for every nonzero $x$ there is $a\in F$ with $\mathrm{algebraMap}(a) = \mathrm{hform}_\sigma(J,x,x)$ and $\iota(a) < 0$.

### D86. `Formalism.UG.IsTotDef`

Arguments: implicit $F$, $E$ with their three instances, implicit $n$ with its two instances, then `[NumberField F]`, explicit $\sigma$, explicit $J$.

Value: $F$ is totally real (`NumberField.IsTotallyReal F`) and for every ring homomorphism $\iota : F \to \mathbb{R}$, `IsDefiniteAt σ J ι`.

### D87. `Formalism.UG.tensInt`

Arguments: implicit $F$, $E$ with their three instances ($n$ absent), explicit type $R$ with `[CommRing R]`, `[Algebra F R]`, explicit subring $S_1$ of $E$, explicit subring $S_2$ of $R$.

Value: the subring of $E\otimes_F R$ generated (`Subring.closure`) by the union of the range of $x \mapsto x\otimes 1$ for $x$ in $S_1$ and the range of $y \mapsto 1 \otimes y$ for $y$ in $S_2$ (pure tensors `⊗ₜ[F]`, elements coerced from the subrings).

### D88. `Formalism.UG.intAd`

Arguments: **explicit** type $F$ (own binder, shadowing the section variable) with `[Field F]`, `[NumberField F]`.

Value: the subring of the finite adele ring $\mathbb{A}_{F,f}$ whose carrier is the set of adeles $a$ such that for every finite place $v$, the component $a_v$ lies in $\mathcal{O}_v$ (`v.adicCompletionIntegers F`). Closure under multiplication, one, addition, zero and negation holds componentwise from the corresponding closure properties of each $\mathcal{O}_v$.

### D89. `Formalism.UG.intOE`

Arguments: explicit type $E$ (own binder) with `[Field E]`, `[NumberField E]`.

Value: the range of the ring homomorphism `algebraMap (𝓞 E) E`, i.e. $\mathcal{O}_E$ as a subring of $E$.

### D90. `Formalism.UG.levelV`

Arguments: implicit $F$ with `[Field F]` (the section's $E$ and its instances are not used, because the declaration introduces its own $E$), implicit $n$ with its two instances, then `[NumberField F]`, implicit type $E$ with `[Field E]`, `[NumberField E]`, `[Algebra F E]`, explicit $\sigma : E \to_F E$, explicit $J$ (square over $E$ indexed by $n$), explicit finite place $v$ of $F$.

Value: the subgroup of $\mathrm{GL}_n(E\otimes_F F_v)$ given by `level` with
* endomorphism `sigR σ` at $R = F_v$,
* matrix $J$ with `inclE` (at $F_v$, with $F$ named) applied entrywise,
* lattice `stdLat` (index type $n$) for the ring $R$ equal to the subring `tensInt` of $E\otimes_F F_v$ built from $R = F_v$, $S_1 =$ `intOE E` and $S_2 =$ the subring $\mathcal{O}_v$ (`(v.adicCompletionIntegers F).toSubring`), regarded as a type (with its natural algebra structure into $E\otimes_F F_v$).

### D91. `Formalism.UG.levelAf`

Arguments: as for `levelV` but without $v$: implicit $F$, `[Field F]`, implicit $n$ with two instances, `[NumberField F]`, implicit $E$ with `[Field E]`, `[NumberField E]`, `[Algebra F E]`, explicit $\sigma$, explicit $J$.

Value: the subgroup of $\mathrm{GL}_n(E\otimes_F \mathbb{A}_{F,f})$ given by `level` with endomorphism `sigR σ` at $\mathbb{A}_{F,f}$, matrix $J$ mapped entrywise by `inclE` at $\mathbb{A}_{F,f}$, and lattice `stdLat` for the subring `tensInt` of $E\otimes_F\mathbb{A}_{F,f}$ built from $R = \mathbb{A}_{F,f}$, $S_1 =$ `intOE E`, $S_2 =$ `intAd F`.

### D92. `Formalism.UG.stabFun`

Arguments: implicit $n$ with `[Fintype n]`, `[DecidableEq n]` (the section's $F$, $E$ are absent), implicit type $A$ with `[CommRing A]`, implicit $R$ with `[CommRing R]`, `[Algebra R A]`, implicit $M$ with `[AddCommGroup M]`, `[Module R M]`, explicit $R$-submodule $\Lambda$ of $n \to A$, explicit $R$-linear map $f$ from $\Lambda$ (as a type) to $M$.

Value: the subgroup of $\mathrm{GL}_n(A)$ whose carrier consists of those $g$ for which there exists a proof $h_g$ that $g$ belongs to `stabGL Λ` such that for every $x$ in $\Lambda$, $f$ applied to the element $g x$ of $\Lambda$ (its membership witnessed by the forward direction of $h_g$ at the underlying vector of $x$, applied to the membership proof of $x$) equals $f(x)$. In words: $g$ stabilises $\Lambda$ and $f\circ g = f$ on $\Lambda$.

Subgroup axioms: identity — membership from `(stabGL Λ).one_mem`, and the equation by extensionality since $1\cdot x = x$; product — use `mul_mem`, then rewrite with the hypotheses for $a$ (at $bx$) and $b$ (at $x$), using `Matrix.mulVec_mulVec`; inverse — use `inv_mem`, then apply the hypothesis for $g$ at $g^{-1}x$ and simplify.

### D93. `Formalism.UG.IsNeat`

Arguments: implicit $G$ with `[Group G]`, explicit subgroups $\Gamma, K$. (None of the section variables are used.)

Value: for every $g \in G$, `stabAt Γ K g` equals the singleton set containing $1$ (the identity of the subtype $\Gamma$).

### D94. `Formalism.UG.hActK`

Arguments: implicit types $G_1$, $G_2$ with `[Group G₁]`, `[Group G₂]`; implicit $k$ with `[CommRing k]`; implicit $W$ with `[AddCommGroup W]`, `[Module k W]`; explicit subgroup $K_1$ of $G_1$; explicit $f : G_1 \to k$; explicit $\varphi : G_1 \times G_2 \to W$; explicit $g \in G_1 \times G_2$.

Value: the finsum over left cosets $x \in G_1/K_1$ of $f(\tilde x)\cdot \varphi\bigl(g\cdot(\tilde x, 1)\bigr)$, the product taken in the product group $G_1\times G_2$.

### D95. `Formalism.UG.HasSignature`

Arguments: implicit $n$ with `[Fintype n]`, `[DecidableEq n]`, explicit complex square matrix $J$ indexed by $n$, explicit naturals $p$, $q$.

Value: there exist an equivalence of types $e : n \simeq$ `Fin p ⊕ Fin q` and an invertible complex matrix $P$ in the general linear group indexed by `Fin p ⊕ Fin q` such that
$$\bigl(P^{*}\cdot J_e\bigr)\cdot P = J_{p,q},$$
where $P^{*}$ is `cT` with complex conjugation applied to the matrix of $P$, $J_e$ is `J.reindex e e` (reindexing rows and columns along $e$), and $J_{p,q}$ is `Jpq p q`.

## Statements (definitions of propositions), second group

After section `More` the namespaces `NumberField` and `IsDedekindDomain` remain open; again there are no section variables.

### D96. `Formalism.UG.UJTransport`

For all types $A$, $B$ with `[CommRing A]`, `[CommRing B]`, every $n$ with its two instances, ring homomorphisms $\sigma$ on $A$ and $\sigma'$ on $B$, and every ring isomorphism $\varphi : A \simeq B$ (`RingEquiv`): if $\varphi\circ\sigma = \sigma'\circ\varphi$ (both sides as ring homomorphisms, with $\varphi$ coerced to a ring homomorphism), then for every $J$ there is a group isomorphism $e$ from `UJ σ J` to `UJ σ'` of the entrywise image of $J$ under $\varphi$, such that for every $g$, $e(g)$ coerced to $\mathrm{GL}_n(B)$ equals `bc` of $\varphi$ (as a ring homomorphism) applied to $g$.

### D97. `Formalism.UG.SplitPts`

For all $F$, $E$ with `[Field F]`, `[CommRing E]`, `[Algebra F E]`, every $n$ with its two instances, every $\sigma : E \to_F E$, every $J$, every type $R$ with `[CommRing R]`, `[Algebra F R]`, and every ring isomorphism $\varphi : E\otimes_F R \simeq R \times R$: if for every $x$, $\varphi(\mathrm{sigR}(\sigma, R)(x)) = \mathrm{swapR}(R)(\varphi(x))$, then there is a group isomorphism $e$ from `UPts σ J R` to `UJ (swapR R)` of the matrix obtained from $J$ by applying entrywise the composite ring homomorphism ($\varphi$ as a ring homomorphism) after (`inclE R`, with $F$ named), such that for every $g$, $e(g)$ coerced to $\mathrm{GL}_n(R\times R)$ equals `bc` of $\varphi$ (as a ring homomorphism) applied to $g$.

### D98. `Formalism.UG.IsTotDefEx`

For every $n$ with its two instances: `IsTotDef` holds for $F = E = \mathbb{Q}$ (named arguments), $\sigma =$ `AlgHom.id ℚ ℚ` and $J$ the identity matrix over $\mathbb{Q}$ indexed by $n$; and also for the same data with $J$ equal to minus the identity matrix.

### D99. `Formalism.UG.StabFinite`

For all types $F$, $E$ with `[Field F]`, `[NumberField F]`, `[Field E]`, `[NumberField E]`, `[Algebra F E]` (in that order), every $n$ with its two instances, every $\sigma : E \to_F E$ and every $J$ (square over $E$ indexed by $n$), assuming the following four hypotheses in order:
1. $\sigma$ is complex conjugation in every complex embedding: for all ring homomorphisms $\tau : E \to \mathbb{C}$, $\tau\circ\sigma = \overline{\phantom{x}}\circ\tau$ (compositions of ring homomorphisms, $\sigma$ coerced);
2. `IsHerm σ J` (with $\sigma$ coerced to a ring homomorphism);
3. the determinant of $J$ is a unit;
4. `IsTotDef σ J`;

then for every $\mathcal{O}_E$-submodule $\Lambda$ of $n \to E$ that is finitely generated (`Module.Finite (𝓞 E) Λ`) and whose $E$-span (`Submodule.span E` of its underlying set) is the whole space (`⊤`), the subgroup `level σ J Λ` (with $R = \mathcal{O}_E$) is `Finite`.

### D100. `Formalism.UG.AdelicStabFinite`

Same quantifiers and the same four hypotheses as `StabFinite`. Write $U$ for `UPts σ J` at $R = \mathbb{A}_{F,f}$ and regard $U$ as a group. Conclusion: for every $g$ in $U$ (an element of the subtype), the set `stabAt Γ' K' g` is `Finite`, where $\Gamma'$ is `ratPts σ J` at $\mathbb{A}_{F,f}$ viewed as a subgroup of $U$ via `Subgroup.subgroupOf`, and $K'$ is `levelAf σ J` likewise viewed as a subgroup of $U$ via `subgroupOf`.

### D101. `Formalism.UG.ClassSetFinite`

Same quantifiers and the same four hypotheses as `StabFinite`; conclusion: `ClassSet Γ' K'` is `Finite`, with $\Gamma'$, $K'$ the two subgroups of $U$ described in `AdelicStabFinite`.

### D102. `Formalism.UG.LevelVComm`

For all $F$, $E$ with `[Field F]`, `[NumberField F]`, `[Field E]`, `[NumberField E]`, `[Algebra F E]`, every $n$ with its two instances, every $\sigma$, every $J$, and every finite place $v$ of $F$ (no further hypotheses): `levelV σ J v`, viewed via `subgroupOf` as a subgroup of `UPts σ J` at $R = F_v$, is commensurated in that group.

### D103. `Formalism.UG.LevelAfComm`

For all $F$, $E$ with the same five instances, every $n$ with its two instances, every $\sigma$ and $J$: `levelAf σ J`, viewed via `subgroupOf` as a subgroup of `UPts σ J` at $\mathbb{A}_{F,f}$, is commensurated.

### D104. `Formalism.UG.IpIndepK`

As `IpIndep`, but with a representation $\rho_K$ : `Representation k K W` of $K$ in place of $\rho$ (placed at the same position, before the `Fintype` instance on the class set and the form $B$), the invariance hypothesis reading: for all $\kappa\in K$ and $w,w'$, $B(\rho_K(\kappa)w)(\rho_K(\kappa)w') = B(w)(w')$; the remaining hypotheses (two section hypotheses, finiteness of all `stabAt Γ K g`) are unchanged; and the conclusion is: for all $f, f'$ in `AMFK k Γ K ρK`, `ipAMF` evaluated at $B$, $s$, $f$, $f'$ agrees with `ipAMF` evaluated at $B$, $s'$, $f$, $f'$.

### D105. `Formalism.UG.HeckeActKMem`

For all types $G_1$, $G_2$ with `[Group G₁]`, `[Group G₂]`, every subgroup $\Gamma$ of $G_1\times G_2$, subgroup $K_1$ of $G_1$, subgroup $K_2$ of $G_2$, type $k$ with `[CommRing k]`, type $W$ with `[AddCommGroup W]`, `[Module k W]`, and representation $\rho_K$ : `Representation k (K₁.prod K₂) W` (of the product subgroup `Subgroup.prod`): if $\rho_K$ is trivial on elements with trivial second component (for every $\kappa$ in $K_1\times K_2$, if the second component of $\kappa$ coerced to $G_1\times G_2$ is $1$ then $\rho_K(\kappa) = 1$), and if $K_1$ is commensurated, then for every $f$ in `Hecke k K₁` and every $\varphi$ in the space $\mathcal{A} :=$ `AMFK k Γ (K₁.prod K₂) ρK` (with the product subgroup as level), the function `hActK K₁ f φ` again lies in $\mathcal{A}$.

### D106. `Formalism.UG.HeckeActKMul`

Same quantifiers and the same two hypotheses as `HeckeActKMem`; then for all $f_1$, $f_2$ in `Hecke k K₁` and every $\varphi$ in `AMFK k Γ (K₁.prod K₂) ρK`: `hActK K₁ (conv K₁ f₁ f₂) φ` equals `hActK K₁ f₁ (hActK K₁ f₂ φ)`.

### D107. `Formalism.UG.HeckeActKOne`

Same quantifiers as `HeckeActKMem`, with only the first hypothesis (triviality of $\rho_K$ on elements with second component $1$; **no** commensurability hypothesis); then every $\varphi$ in `AMFK k Γ (K₁.prod K₂) ρK` is fixed by `hActK` taken with subgroup $K_1$ and Hecke function `dosetInd k K₁ 1` (the result equals $\varphi$).

### D108. `Formalism.UG.TjEq`

For every type $L$ with `[Field L]`, subring $O$, element $\varpi$, type $k$ with `[CommRing k]`, naturals $n$, $j$, and $d$ in the general linear group over $L$ indexed by `Fin n`: if the matrix of $d$ equals `diagJ n ϖ j`, then `Tj k n O ϖ j` equals (as functions) `dosetInd` with coefficient type $k$, subgroup `GLint (Fin n) O`, and group element $d$.

### D109. `Formalism.UG.TjIndep`

For every type $L$ with `[Field L]`, subring $O$, elements $\varpi$ and $u$ of $L$, type $k$ with `[CommRing k]`, and naturals $n$, $j$: if $u\in O$, $u^{-1} \in O$ and $u \ne 0$ (three hypotheses in this order), then `Tj k n O (u * ϖ) j` equals `Tj k n O ϖ j`.

### D110. `Formalism.UG.SigConj`

For every $n$ with its two instances, every complex square matrix $J$ indexed by $n$, all naturals $p$, $q$, every equivalence $e : n \simeq$ `Fin p ⊕ Fin q`, and every $P$ in the complex general linear group indexed by `Fin p ⊕ Fin q`: if $(P^{*} J_e) P = J_{p,q}$ (exactly the equation of `HasSignature`: `cT` with complex conjugation of the matrix of $P$, times `J.reindex e e`, times the matrix of $P$, equals `Jpq p q`), then for every $g$ in that general linear group, $g$ belongs to `UJ` for complex conjugation and `J.reindex e e` if and only if the group element $(P^{-1} g) P$ belongs to `Upq p q`.

### D111. `Formalism.UG.SigExists`

For every $n$ with its two instances and every complex square matrix $J$ indexed by $n$: if $J$ is Hermitian for complex conjugation (`IsHerm` with `starRingEnd ℂ`) and its determinant is a unit, then there exist naturals $p$, $q$ with `HasSignature J p q`.

### D112. `Formalism.UG.SigUnique`

For every $n$ with its two instances, every complex square $J$ indexed by $n$ and all naturals $p, q, p', q'$ (in that order): if `HasSignature J p q` and `HasSignature J p' q'`, then $p = p'$ and $q = q'$.

### D113. `Formalism.UG.NeatDecomp`

For every type $G$ with `[Group G]`, subgroups $\Gamma$, $K$, type $k$ with `[CommRing k]`, type $W$ with `[AddCommGroup W]`, `[Module k W]`, $\rho$ : `Representation k Γ W`, and function $s$ from `ClassSet Γ K` to $G$: if $s$ is a section (for every class $c$, the double coset `DoubleCoset.mk Γ K` of $s(c)$ is equal to $c$) and if `IsNeat Γ K` holds, then there is a $k$-linear equivalence $e$ from `AMF k Γ K ρ` (as a type) to the plain function space from `ClassSet Γ K` to $W$, such that for all $f$ and $c$, $e(f)(c)$ equals the value of $f$ (coerced to $G \to W$) at $s(c)$.
