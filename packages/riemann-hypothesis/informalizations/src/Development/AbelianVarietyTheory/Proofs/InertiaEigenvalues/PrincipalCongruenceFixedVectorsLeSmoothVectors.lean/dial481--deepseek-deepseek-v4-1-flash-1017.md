---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/PrincipalCongruenceFixedVectorsLeSmoothVectors.lean"
declarations: ["GlobalTheory.SerSys.TameGen.IsSC", "GlobalTheory.SerSys.TameGen.liftPoly", "GlobalTheory.SerSys.TameGen.SupportCompat", "GlobalTheory.SerSys.TameGen.DepthZeroCuspidal", "GlobalTheory.SerSys.TameGen.liftPoly_one", "GlobalTheory.SerSys.TameGen.liftPoly_mul", "GlobalTheory.SerSys.TameGen.Has.monic", "GlobalTheory.SerSys.TameGen.isCusp_character", "GlobalTheory.SerSys.TameGen.principalCongruenceFixedVectors_le_smoothVectors", "GlobalTheory.SerSys.TameGen.isSmooth_of_fixK1", "GlobalTheory.SerSys.TameGen.isSC_tameRep"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a5f583875a3c50f3d41425c526a14357ea9c2d9053cdd3b8f7cdfa9df440a946", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 24, "undecided": 11, "verified": 11, "wrong": 2}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.SerSys.TameGen`. It opens the namespaces `Polynomial`, `GlobalTheory.GLq`, `GlobalTheory.GLp`, `GlobalTheory.GLp.Supp`, and `CategoryTheory`, and uses classical logic.

Throughout, unless a declaration explicitly rebinds it, there is an implicit prime $g$ with an implicit instance saying $g$ is prime. Write

$$
F_g=\mathbb Z/g\mathbb Z,\qquad Q_g=\mathbb Q_g,\qquad Z_g=\mathbb Z_g,
$$

and let $\overline F_g$ be the algebraic closure of $F_g$. Also write

$$
G_n=\mathrm{GL}_n(F_g),\qquad M_n=M_n(F_g).
$$

The abbreviation `GLRep g` is the sigma type

$$
\operatorname{GLRep}(g)=\coprod_{n:\mathbb N}\operatorname{Rep}_{\mathbb C}(\mathrm{GL}_n(Q_g)),
$$

and lies in `Type 1`. If $\rho:\operatorname{GLRep}(g)$, then $\rho.1$ is its first component $n$, and $\rho.2.\rho$ is the underlying complex representation of $\mathrm{GL}_n(Q_g)$.

All type variables that are written `Type` in the source—such as $V$, $LP$, $G$, $W$—are required to lie in `Type` itself, not in an arbitrary universe. The imported notions `fixK1`, `red`, `inc`, `lift`, `repK`, `actK`, `tameRep`, `detRep`, `chRep`, `tame`, `InInd`, `Green`, `LabelDatum`, `IsCuspOf`, and `Sys` are used as in the reference material.

## D1. `GlobalTheory.SerSys.TameGen.IsSC`

For an implicit prime $g$, this defines a predicate on $\rho:\operatorname{GLRep}(g)$: $\mathrm{IsSC}(\rho)$ holds exactly when

1. $0<\rho.1$;
2. the underlying representation $\rho.2.\rho$ is irreducible in the `GlobalTheory.GLp.IsIrrRep` sense;
3. $\rho.2.\rho$ is supercuspidal in the `PRep.IsSupercuspidal` sense.

The parameter $\rho$ is explicit.

## D2. `GlobalTheory.SerSys.TameGen.Inflates`

Let $n:\mathbb N$ and $V$ be implicit, with $V$ in `Type`, an additive commutative group, and a complex module. Let

$$
\pi:\operatorname{Rep}_{\mathbb C}(\mathrm{GL}_n(Q_g),V)
$$

and let $\tau$ be a finite-dimensional complex representation of $G_n=\mathrm{GL}_n(F_g)$. The parameters $\pi$ and $\tau$ are explicit.

The predicate $\mathrm{Inflates}(\pi,\tau)$ holds iff there exists a nonzero $\mathbb C$-linear map

$$
\phi:\tau\longrightarrow V
$$

such that for every $k\in \mathrm{GL}_n(Z_g)$ and every $w\in\tau$,

$$
\phi\bigl(\tau.\rho(\operatorname{red}_{g,n}(k))w\bigr)
=
\pi(\operatorname{inc}_{g,n}(k))(\phi(w)).
$$

Here `red` is reduction modulo $g$, and `inc` is the inclusion $\mathrm{GL}_n(Z_g)\to \mathrm{GL}_n(Q_g)$.

## D3. `GlobalTheory.SerSys.TameGen.liftPoly`

Let $\mathrm{teich}:\overline F_g\to\mathbb C$ and let $f\in F_g[X]$. Both are explicit. The polynomial

$$
\operatorname{liftPoly}(\mathrm{teich},f)\in\mathbb C[X]
$$

is defined as the product

$$
\prod_{x\in \operatorname{rootsBar}(f)} \bigl(X-\mathrm{teich}(x)\bigr),
$$

where the product is taken over the multiset of roots of $f$ in $\overline F_g$, with multiplicity. No multiplicativity or other assumption on $\mathrm{teich}$ is required.

## D4. `GlobalTheory.SerSys.TameGen.SupportCompat`

Let $LP$ be an implicit type in `Type`. Let

$$
\mathrm{ine}:LP\to\mathbb C[X],\qquad
\mathrm{rec}:\operatorname{GLRep}(g)\to LP
$$

be explicit. The predicate $\mathrm{SupportCompat}(\mathrm{ine},\mathrm{rec})$ says:

for every $\pi:\operatorname{GLRep}(g)$, if $\pi.2.\rho$ is irreducible and smooth, then there exists a list $L$ of elements of $\operatorname{GLRep}(g)$ such that

1. $\operatorname{InInd}(\pi,L)$;
2. every $\rho\in L$ satisfies $\mathrm{IsSC}(\rho)$;
3. $\mathrm{ine}(\mathrm{rec}(\pi))$ is the product of the polynomials $\mathrm{ine}(\mathrm{rec}(\rho))$ for $\rho\in L$.

## D5. `GlobalTheory.SerSys.TameGen.DepthZeroCuspidal`

Here $g$ is an explicit natural number with an implicit proof that it is prime. The proposition $\mathrm{DepthZeroCuspidal}(g)$ states:

for every $\rho:\operatorname{GLRep}(g)$, if $\mathrm{IsSC}(\rho)$ and

$$
\operatorname{fixK1}(\rho.2.\rho)\neq \bot,
$$

then the representation $\operatorname{repK}(\rho.2.\rho)$ of $G_{\rho.1}$ on the fixed space $\operatorname{fixK1}(\rho.2.\rho)$ is cuspidal in the `FiniteGL.IsCuspidal` sense.

## D6. `GlobalTheory.SerSys.TameGen.Pinned`

Let $S:\mathrm{Sys}(g)$ and $\mathrm{teich}:\overline F_g\to\mathbb C$ be explicit. Let $LP$ be an implicit type in `Type`, and let

$$
\mathrm{ine}:LP\to\mathbb C[X],\qquad
\mathrm{rec}:\operatorname{GLRep}(g)\to LP
$$

be explicit. The predicate $\mathrm{Pinned}(S,\mathrm{teich},\mathrm{ine},\mathrm{rec})$ states:

for every $\rho:\operatorname{GLRep}(g)$ with $\mathrm{IsSC}(\rho)$, for every finite-dimensional complex representation $\tau$ of $G_{\rho.1}$, if $\tau$ is simple, $\tau.\rho$ is cuspidal in the `FiniteGL.IsCuspidal` sense, and $\rho.2.\rho$ inflates $\tau$, then for every $f\in F_g[X]$, if the algebra action of $S.e(\rho.1,f)$ on $\tau$ is the identity,

$$
\operatorname{asAlgebraHom}(\tau.\rho,S.e(\rho.1,f))=1,
$$

one has

$$
\mathrm{ine}(\mathrm{rec}(\rho))=\operatorname{liftPoly}(\mathrm{teich},f).
$$

## D7. `GlobalTheory.SerSys.TameGen.liftPoly_one`

For every $\mathrm{teich}:\overline F_g\to\mathbb C$,

$$
\operatorname{liftPoly}(\mathrm{teich},1)=1\in\mathbb C[X].
$$

The proof unfolds the definition of `liftPoly` and `rootsBar`. The polynomial $1$ has empty root multiset, and the empty product is $1$.

## D8. `GlobalTheory.SerSys.TameGen.liftPoly_mul`

Let $\mathrm{teich}:\overline F_g\to\mathbb C$. For nonzero $f,f'\in F_g[X]$,

$$
\operatorname{liftPoly}(\mathrm{teich},ff')
=
\operatorname{liftPoly}(\mathrm{teich},f)\,
\operatorname{liftPoly}(\mathrm{teich},f').
$$

The proof unfolds `liftPoly` and `rootsBar`. It maps the product $ff'$ to $\overline F_g$, uses the fact that the images of $f,f'$ are nonzero, applies `roots_mul`, rewrites the root multiset of the product as the sum of the root multisets, and uses that the product over a sum of multisets is the product of the two products.

## D9. `GlobalTheory.SerSys.TameGen.Has.monic`

Let $S:\mathrm{Sys}(g)$, let $n:\mathbb N$ and $V$ be implicit with $V$ in `Type`, an additive commutative group, and a complex module. Let

$$
\pi:\operatorname{Rep}_{\mathbb C}(\mathrm{GL}_n(Q_g),V)
$$

and $f\in F_g[X]$ be implicit. If $\operatorname{Has}(S,\pi,f)$ holds, then $f$ is monic.

The proof extracts $v\in\operatorname{fixK1}(\pi)$ such that

$$
\operatorname{actK}(\pi,S.e(n,f))(v)\neq 0.
$$

If $S.e(n,f)=0$, this action would be zero, so $S.e(n,f)\neq0$. By the `label` field of the structure `Sys`, whenever $S.e(n,f)\neq0$, the polynomial $f$ is monic, has degree $n$, and has nonzero constant coefficient. Hence $f$ is monic.

## D10. `GlobalTheory.SerSys.TameGen.exists_simple`

Let $G$ and $W$ be implicit types in `Type`, with $G$ a finite group and $W$ an additive commutative group with a complex module structure. Let

$$
\sigma:\operatorname{Rep}_{\mathbb C}(G,W)
$$

be explicit. Let $e$ be an explicit element of the complex monoid algebra $\mathbb C[G]$, let $w\in W$, and assume explicitly:

$$
e a=a e\quad\text{for all }a\in\mathbb C[G],
$$

$$
w\neq 0,\qquad
\sigma.\operatorname{asAlgebraHom}(e)(w)=w.
$$

Then there exist a finite-dimensional complex representation $\tau$ of $G$ and a $\mathbb C$-linear map

$$
\phi:\tau\to W
$$

such that:

1. $\tau$ is simple;
2. $\phi$ is injective;
3. $\phi(\tau.\rho(x)u)=\sigma(x)(\phi(u))$ for all $x\in G$, $u\in\tau$;
4. $\operatorname{asAlgebraHom}(\tau.\rho,e)=1$.

The proof considers the family of nonzero finite-dimensional $G$-stable submodules of $W$ fixed pointwise by the action of $e$. The span of the orbit of $w$ belongs to this family: it is nonzero because $w\neq0$, finite-dimensional because $G$ is finite, stable under $G$, and fixed by $e$ by centrality and the hypothesis on $w$. Choose one such submodule $U$ of minimal dimension. The restriction $\sigma_U$ of $\sigma$ to $U$ is irreducible: if $T\subseteq U$ is a nonzero $G$-stable submodule, its image under the inclusion satisfies the same minimal family conditions, forcing equality of dimensions and hence $T=U$. One converts the irreducibility of $\sigma_U$ into simplicity of the finite-dimensional representation via `Model.isIrrRep_iff`, `FDRep.simple_iff_char_is_norm_one`, and the character orthonormality relation. Finally, the inclusion $U\hookrightarrow W$ is the required injective intertwining map, and $e$ acts as the identity on $U$ by construction.

## D11. `GlobalTheory.SerSys.TameGen.exists_simple_of_has`

Let $S:\mathrm{Sys}(g)$ be explicit. Let $n:\mathbb N$ and $V$ be implicit with $V$ in `Type`, an additive commutative group, and a complex module. Let

$$
\pi:\operatorname{Rep}_{\mathbb C}(\mathrm{GL}_n(Q_g),V)
$$

and $f\in F_g[X]$ be explicit, and assume $\operatorname{Has}(S,\pi,f)$.

Then there exist a finite-dimensional complex representation $\tau$ of $G_n$ and an injective $\mathbb C$-linear map

$$
\phi:\tau\to \operatorname{fixK1}(\pi)
$$

such that:

1. $\tau$ is simple;
2. $\phi(\tau.\rho(x)u)=\operatorname{repK}(\pi)(x)(\phi(u))$ for all $x\in G_n$, $u\in\tau$;
3. $\operatorname{asAlgebraHom}(\tau.\rho,S.e(n,f))=1$.

The proof uses the witness $v\in\operatorname{fixK1}(\pi)$ with

$$
\operatorname{actK}(\pi,S.e(n,f))(v)\neq 0
$$

given by $\operatorname{Has}$. It applies D10 to the representation $\operatorname{repK}(\pi)$ on $\operatorname{fixK1}(\pi)$, the algebra element $e=S.e(n,f)$, and the vector

$$
w=\operatorname{asAlgebraHom}(\operatorname{repK}(\pi),e)(v).
$$

The vector $w$ is nonzero by the relation between `actK` and the algebra action of `repK`. Centrality of $e$ comes from the `central` field of `Sys`, and the fixed-vector condition comes from the `idem` field: $e^2=e$. This yields the required simple $\tau$ and injective map $\phi$.

## D12. `GlobalTheory.SerSys.TameGen.ine_eq_of_isSC`

Let $S:\mathrm{Sys}(g)$, $\mathrm{teich}:\overline F_g\to\mathbb C$, $LP$ be an implicit type in `Type`, and

$$
\mathrm{ine}:LP\to\mathbb C[X],\qquad
\mathrm{rec}:\operatorname{GLRep}(g)\to LP
$$

be explicit. Assume explicitly:

1. $\mathrm{DepthZeroCuspidal}(g)$;
2. $\mathrm{Pinned}(S,\mathrm{teich},\mathrm{ine},\mathrm{rec})$.

Let $\rho:\operatorname{GLRep}(g)$ be explicit, assume $\mathrm{IsSC}(\rho)$, let $f\in F_g[X]$, and assume $\operatorname{Has}(S,\rho.2.\rho,f)$. Then

$$
\mathrm{ine}(\mathrm{rec}(\rho))=\operatorname{liftPoly}(\mathrm{teich},f).
$$

The proof applies D11 to obtain a simple finite-dimensional $\tau$ of $G_{\rho.1}$, an injective intertwining map

$$
\phi:\tau\to \operatorname{fixK1}(\rho.2.\rho),
$$

and the identity action of $S.e(\rho.1,f)$ on $\tau$. The composite of $\phi$ with the inclusion

$$
\operatorname{fixK1}(\rho.2.\rho)\hookrightarrow \rho.2.\rho
$$

is nonzero and gives an inflation witness from $\tau$ to $\rho.2.\rho$; the intertwining property uses `repK_red`.

The nonzero composite also shows $\operatorname{fixK1}(\rho.2.\rho)\neq\bot$. By `DepthZeroCuspidal(g)` applied to $\rho$, the representation $\operatorname{repK}(\rho.2.\rho)$ is cuspidal. Using the intertwining property, any vector of $\tau$ fixed by a two-block unipotent radical maps to a vector of $\operatorname{fixK1}(\rho.2.\rho)$ fixed by the corresponding unipotent radical; cuspidality forces the image to be zero, and injectivity of $\phi$ forces the original vector to be zero. Hence $\tau.\rho$ is cuspidal. The hypotheses of `Pinned` are now satisfied, and applying it gives the stated equality.

## D13. `GlobalTheory.SerSys.TameGen.ine_eq_of_has`

Here $g$ is an explicit prime with an implicit primality proof. Let $S:\mathrm{Sys}(g)$, $\mathrm{teich}:\overline F_g\to\mathbb C$, $LP$ an explicit type in `Type`, and

$$
\mathrm{ine}:LP\to\mathbb C[X],\qquad
\mathrm{rec}:\operatorname{GLRep}(g)\to LP
$$

be explicit. Assume explicitly:

1. $\mathrm{SupportCompat}(\mathrm{ine},\mathrm{rec})$;
2. $\mathrm{DepthZeroCuspidal}(g)$;
3. $\mathrm{Pinned}(S,\mathrm{teich},\mathrm{ine},\mathrm{rec})$.

Let $\pi:\operatorname{GLRep}(g)$, assume $\pi.2.\rho$ is irreducible and smooth, let $f\in F_g[X]$, and assume $\operatorname{Has}(S,\pi.2.\rho,f)$. Then

$$
\mathrm{ine}(\mathrm{rec}(\pi))
=
\prod_{x\in\operatorname{rootsBar}(f)}
\bigl(X-\mathrm{teich}(x)\bigr).
$$

Equivalently, the right-hand side is $\operatorname{liftPoly}(\mathrm{teich},f)$.

The proof uses `SupportCompat` to choose a list $L$ of `GLRep`s with $\operatorname{InInd}(\pi,L)$, all members $\mathrm{IsSC}$, and

$$
\mathrm{ine}(\mathrm{rec}(\pi))=\prod_{\rho\in L}\mathrm{ine}(\mathrm{rec}(\rho)).
$$

It then applies `GlobalTheory.T.series_eq_prod_of_parabolic_induction_chain` to the induction data $L$ and the hypothesis $\operatorname{Has}(S,\pi.2.\rho,f)$. This gives a list of polynomials $fs$ such that, term by term, $\operatorname{Has}(S,\rho.2.\rho,f_\rho)$ for $\rho\in L$, and $f=\prod fs$.

It remains to prove

$$
\prod_{\rho\in L}\mathrm{ine}(\mathrm{rec}(\rho))
=
\operatorname{liftPoly}(\mathrm{teich},\prod fs).
$$

This is proved by induction on the term-by-term list relation. The empty case is D7. In the cons case, D9 shows the current polynomial is monic, hence nonzero; the inductive hypothesis also gives that the tail product is monic and nonzero. D8 then lets one split `liftPoly` across the product. Finally D12 applied to the current `IsSC` member identifies the corresponding $\mathrm{ine}(\mathrm{rec}(\rho))$ with its `liftPoly`, and the induction hypothesis handles the tail.

## D14. `GlobalTheory.SerSys.TameGen.TameParam`

Let $L$ be an explicit label datum for $g$. Let $LP$ be an implicit type in `Type`, and let

$$
\mathrm{ine}:LP\to\mathbb C[X],\qquad
\mathrm{rec}:\operatorname{GLRep}(g)\to LP
$$

be explicit. The predicate $\mathrm{TameParam}(L,\mathrm{ine},\mathrm{rec})$ states:

for every $\rho:\operatorname{GLRep}(g)$ with $\mathrm{IsSC}(\rho)$, for every finite-dimensional complex representation $\tau$ of $G_{\rho.1}$ and every $P\in F_g[X]$, if

$$
\operatorname{IsCuspOf}(L,P,\tau.\mathrm{character})
$$

and $\rho.2.\rho$ inflates $\tau$, then

$$
\mathrm{ine}(\mathrm{rec}(\rho))=\operatorname{liftPoly}(L.\mathrm{teich},P).
$$

## D15. `GlobalTheory.SerSys.TameGen.LabelsCusp`

Let $S:\mathrm{Sys}(g)$ and $L$ a label datum for $g$, both explicit. The predicate $\mathrm{LabelsCusp}(S,L)$ states:

for every $d:\mathbb N$, every finite-dimensional complex representation $\tau$ of $G_d$, and every $P\in F_g[X]$, if

$$
\operatorname{IsCuspOf}(L,P,\tau.\mathrm{character}),
$$

then

$$
\operatorname{asAlgebraHom}(\tau.\rho,S.e(d,P))\neq 0.
$$

## D16. `GlobalTheory.SerSys.TameGen.mem_unipRadical_iff`

Let $d,a:\mathbb N$ be implicit, assume explicitly $a<d$, and let $x\in G_d$ be explicit. Then $x$ belongs to the unipotent radical

$$
\operatorname{unipRadical}(F_g,\operatorname{twoBlocks}(d,a))
$$

if and only if the following three conditions on the underlying matrix $M=x\in M_d(F_g)$ hold:

1. $\operatorname{InPar}(a,M)$, meaning $M_{ij}=0$ whenever $j<a\le i$;
2. the upper-left $a\times a$ block $\operatorname{tl}_a(M)$ equals the identity matrix of $G_a$;
3. the lower-right $(d-a)\times(d-a)$ block $\operatorname{br}_{a,d-a}(M)$ equals the identity matrix of $G_{d-a}$.

The proof uses `FiniteGL.mem_unipRadical`, which says that $x$ lies in the unipotent radical for a block function $b$ exactly when $(x-1)_{ij}=0$ whenever $b(j)\le b(i)$. For $b=\operatorname{twoBlocks}(d,a)$, the value is $0$ on indices $<a$ and $1$ on indices $\ge a$. Analyzing the four block cases gives precisely the lower-left zero condition, the upper-left identity condition, and the lower-right identity condition. The converse reassembles these block conditions to verify the defining inequalities.

## D17. `GlobalTheory.SerSys.TameGen.isCusp_character`

Let $d:\mathbb N$ be implicit. Let $hd:0<d$, let $\tau$ be a finite-dimensional complex representation of $G_d$, let $hs:\mathrm{Simple}(\tau)$, and let

$$
hc:\operatorname{FiniteGL.IsCuspidal}(\tau.\rho)
$$

be explicit. Then the character of $\tau$ is a cusp:

$$
\operatorname{IsCusp}(\tau.\mathrm{character}).
$$

Thus $0<d$, the character is irreducible, and for every $a$ with $0<a<d$,

$$
\operatorname{res}_{a,d-a}(\tau.\mathrm{character})(1,1)=0.
$$

The proof first obtains the two easy cusp conditions from $hd$ and simplicity of $\tau$. For the vanishing condition, fix $a$ with $0<a<d$ and let $U$ be the unipotent radical for the two-block partition $(a,d-a)$. For each vector $v$, the sum $\sum_{u\in U}\tau.\rho(u)v$ is fixed by every $u\in U$, because left multiplication by $u$ permutes $U$. By `FiniteGL.isCuspidal_iff_twoBlocks` and the cuspidality hypothesis, this vector is zero. Hence

$$
\sum_{u\in U}\tau.\rho(u)=0.
$$

Taking traces gives

$$
\sum_{u\in U}\tau.\mathrm{character}(u)=0.
$$

By D16, $U$ is exactly the set of matrices with zero lower-left block and identity upper-left and lower-right blocks. The definition of $\operatorname{res}_{a,d-a}$ at $(1,1)$ is $g^{-a(d-a)}$ times this sum, so it is zero.

## D18. `GlobalTheory.SerSys.TameGen.pinned_of_green`

Let $S:\mathrm{Sys}(g)$ and $L$ a label datum for $g$ be explicit. Let $LP$ be an implicit type in `Type`, and let

$$
\mathrm{ine}:LP\to\mathbb C[X],\qquad
\mathrm{rec}:\operatorname{GLRep}(g)\to LP
$$

be explicit. Assume explicitly:

1. $\mathrm{Green}$;
2. $\mathrm{TameParam}(L,\mathrm{ine},\mathrm{rec})$;
3. $\mathrm{LabelsCusp}(S,L)$.

Then

$$
\mathrm{Pinned}(S,L.\mathrm{teich},\mathrm{ine},\mathrm{rec}).
$$

The proof takes arbitrary $\rho$ with $\mathrm{IsSC}(\rho)$, a simple cuspidal finite-dimensional $\tau$ of $G_{\rho.1}$, an inflation of $\tau$ to $\rho.2.\rho$, and $f$ with $S.e(\rho.1,f)$ acting as the identity on $\tau$. Since $\tau$ is simple and cuspidal, D17 says its character is a cusp. Applying `Green` to $g,L,\rho.1$ gives a parameter function on prime labels and shows that this cusp character is $\tau_P$ for some prime label $P$ of degree $\rho.1$. Green also gives $\operatorname{IsCuspOf}(L,P,\tau.\mathrm{character})$.

If $f\neq P$, the orthogonality field of `Sys` gives

$$
S.e(\rho.1,f)\,S.e(\rho.1,P)=0.
$$

Applying the algebra action to $\tau$ and using that $S.e(\rho.1,f)$ acts as the identity shows that $S.e(\rho.1,P)$ acts as zero on $\tau$. This contradicts `LabelsCusp(S,L)` applied to $P$ and the cusp property. Hence $f=P$. Finally, `TameParam` applied to this $P$, the cusp property, and the inflation hypothesis gives

$$
\mathrm{ine}(\mathrm{rec}(\rho))=\operatorname{liftPoly}(L.\mathrm{teich},P)
=\operatorname{liftPoly}(L.\mathrm{teich},f).
$$

Thus the defining condition of `Pinned` is verified.

## D19. `GlobalTheory.SerSys.TameGen.ine_eq_of_has_green`

Let $S:\mathrm{Sys}(g)$, $L$ a label datum for $g$, $LP$ an explicit type in `Type`, and

$$
\mathrm{ine}:LP\to\mathbb C[X],\qquad
\mathrm{rec}:\operatorname{GLRep}(g)\to LP
$$

be explicit. Assume explicitly:

1. $\mathrm{SupportCompat}(\mathrm{ine},\mathrm{rec})$;
2. $\mathrm{DepthZeroCuspidal}(g)$;
3. $\mathrm{Green}$;
4. $\mathrm{TameParam}(L,\mathrm{ine},\mathrm{rec})$;
5. $\mathrm{LabelsCusp}(S,L)$.

Let $\pi:\operatorname{GLRep}(g)$, assume $\pi.2.\rho$ is irreducible and smooth, let $f\in F_g[X]$, and assume $\operatorname{Has}(S,\pi.2.\rho,f)$. Then

$$
\mathrm{ine}(\mathrm{rec}(\pi))
=
\prod_{x\in\operatorname{rootsBar}(f)}
\bigl(X-L.\mathrm{teich}(x)\bigr).
$$

The proof applies D18 to obtain

$$
\mathrm{Pinned}(S,L.\mathrm{teich},\mathrm{ine},\mathrm{rec}),
$$

and then applies D13 with $\mathrm{teich}=L.\mathrm{teich}$.

## D20. `GlobalTheory.SerSys.TameGen.principalCongruenceFixedVectors_le_smoothVectors`

Let $n:\mathbb N$ and $V$ be implicit, with $V$ in `Type`, an additive commutative group, and a complex module. Let

$$
\pi:\operatorname{Rep}_{\mathbb C}(\mathrm{GL}_n(Q_g),V)
$$

be explicit. Then

$$
\operatorname{fixK1}(\pi)\le \operatorname{smoothPart}(\pi).
$$

That is, every vector fixed by the principal congruence subgroup $K_1$ is a smooth vector.

The proof fixes $v\in\operatorname{fixK1}(\pi)$ and shows its stabilizer is open. Consider the open neighborhood of the identity consisting of $x\in \mathrm{GL}_n(Q_g)$ whose matrix entries $x_{ij}-\delta_{ij}$ all have $p$-adic norm $<1$. For such $x$, let $N$ be the matrix over $Z_g$ with entries $x_{ij}-\delta_{ij}$. Reducing modulo $g$, one has $N\equiv0$, so $N+1$ reduces to the identity matrix. Hence $\det(N+1)$ is a unit in $Z_g$, and $N+1$ defines an element $k\in \mathrm{GL}_n(Z_g)$. Moreover

$$
\operatorname{red}(k)=1,\qquad \operatorname{inc}(k)=x.
$$

The characterization of `fixK1` via `Model.mem_principalCongruenceFixedVectors_iff` gives $\pi(\operatorname{inc}(k))v=v$, so $x$ fixes $v$. Thus the stabilizer of $v$ is a neighborhood of the identity, hence open, and $v$ is smooth.

## D21. `GlobalTheory.SerSys.TameGen.isSmooth_of_fixK1`

Let $n:\mathbb N$ and $V$ be implicit with $V$ in `Type`, an additive commutative group, and a complex module. Let

$$
\pi:\operatorname{Rep}_{\mathbb C}(\mathrm{GL}_n(Q_g),V)
$$

be implicit. Assume explicitly:

1. $\pi$ is irreducible in the `GlobalTheory.GLp.IsIrrRep` sense;
2. $\operatorname{fixK1}(\pi)\neq\bot$.

Then $\pi$ is smooth.

The proof uses the fact that $\operatorname{smoothPart}(\pi)$ is stable under the group action (`PRep.smoothPart_stable`). By irreducibility, the invariant submodule $\operatorname{smoothPart}(\pi)$ is either $\bot$ or $\top$. If it were $\bot$, then D20 would give

$$
\operatorname{fixK1}(\pi)\le\operatorname{smoothPart}(\pi)=\bot,
$$

contradicting the hypothesis. Therefore $\operatorname{smoothPart}(\pi)=\top$, so every vector is smooth.

## D22. `GlobalTheory.SerSys.TameGen.ine_eq_of_has'`

Let $S:\mathrm{Sys}(g)$, $\mathrm{teich}:\overline F_g\to\mathbb C$, $LP$ an explicit type in `Type`, and

$$
\mathrm{ine}:LP\to\mathbb C[X],\qquad
\mathrm{rec}:\operatorname{GLRep}(g)\to LP
$$

be explicit. Assume explicitly:

1. $\mathrm{SupportCompat}(\mathrm{ine},\mathrm{rec})$;
2. $\mathrm{DepthZeroCuspidal}(g)$;
3. $\mathrm{Pinned}(S,\mathrm{teich},\mathrm{ine},\mathrm{rec})$.

Let $\pi:\operatorname{GLRep}(g)$, assume $\pi.2.\rho$ is irreducible, let $f\in F_g[X]$, and assume $\operatorname{Has}(S,\pi.2.\rho,f)$. Then

$$
\mathrm{ine}(\mathrm{rec}(\pi))
=
\prod_{x\in\operatorname{rootsBar}(f)}
\bigl(X-\mathrm{teich}(x)\bigr).
$$

The proof first shows that $\operatorname{fixK1}(\pi.2.\rho)\neq\bot$. Indeed, $\operatorname{Has}$ gives $v\in\operatorname{fixK1}(\pi.2.\rho)$ with

$$
\operatorname{actK}(\pi.2.\rho,S.e(n,f))(v)\neq0.
$$

If the fixed space were $\bot$, then $v=0$ and the action would be zero, a contradiction. By D21, $\pi.2.\rho$ is smooth. Then D13 applies and gives the desired equality.

## D23. `GlobalTheory.SerSys.TameGen.isSC_tameRep`

Let $\chi:(F_g)^\times\to\mathbb C^\times$ be explicit. Then

$$
\mathrm{IsSC}(\operatorname{tameRep}(\chi))
$$

and

$$
\operatorname{fixK1}((\operatorname{tameRep}(\chi)).2.\rho)\neq\bot.
$$

Here $\operatorname{tameRep}(\chi)$ is the one-dimensional global representation attached to the tame character $\chi$.

The proof verifies the three parts of `IsSC`. The first component of $\operatorname{tameRep}(\chi)$ is $1$, so it is positive. The underlying representation is a character representation `detRep 1 (tame χ)`, and `Model.isIrrRep_chRep` gives irreducibility. The fixed space is nonzero because the vector $1$ lies in $\operatorname{fixK1}$ by `Model.tame_mem_fixK1` and is nonzero. By D21, the representation is smooth. The supercuspidality condition is automatic for $\mathrm{GL}_1(Q_g)$: the group is abelian, so every element is central. For the compact set required in the definition of supercuspidality, one takes the singleton $\{1\}$, and any nonzero matrix coefficient forces the group element to be central, after which one writes it as a central element times $1$. Thus the underlying representation is supercuspidal. The second conjunct is exactly the nonzero fixed-space statement above.

## D24. `GlobalTheory.SerSys.TameGen.inflates_tameRep`

Let $\chi:(F_g)^\times\to\mathbb C^\times$ be explicit. Then the representation

$$
\pi=\operatorname{detRep}_1(\operatorname{tame}\chi)
$$

of $\mathrm{GL}_1(Q_g)$ on $\mathbb C$ inflates the finite-dimensional representation

$$
\tau=\operatorname{FDRep.of}\Bigl(\operatorname{chRep}\bigl(\chi\circ\det\bigr)\Bigr)
$$

of $G_1=\mathrm{GL}_1(F_g)$. Here the determinant in $\chi\circ\det$ is the determinant on $\mathrm{GL}_1(F_g)$.

The proof chooses the identity linear map $\mathbb C\to\mathbb C$ as the intertwining map. It is nonzero because it sends $1$ to $1$. For $k\in \mathrm{GL}_1(Z_g)$ and $w\in\mathbb C$, both sides are scalar multiplications: the finite-level side is multiplication by $\chi(\det(\operatorname{red}(k)))$, while the $p$-adic side is multiplication by $(\operatorname{tame}\chi)(\det(\operatorname{inc}(k)))$. The identity

$$
(\operatorname{tame}\chi)(\det(\operatorname{inc}(k)))
=
\chi(\det(\operatorname{red}(k)))
$$

is precisely `Model.tame_inc`. Therefore the identity map witnesses the required inflation.
