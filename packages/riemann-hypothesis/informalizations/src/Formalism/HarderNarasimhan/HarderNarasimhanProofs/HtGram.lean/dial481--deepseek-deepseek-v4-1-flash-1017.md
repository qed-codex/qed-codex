---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/HtGram.lean"
declarations: ["Formalism.HN.HeightGram.realif", "Formalism.HN.HeightGram.det_realif", "Formalism.HN.HeightGram.bmat", "Formalism.HN.HeightGram.det_bmat", "Formalism.HN.HeightGram.isEmpty_real", "Formalism.HN.HeightGram.lamK", "Formalism.HN.htGram_of", "Formalism.HN.height_gram_determinant"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "da69d0e4e595c7b5676879a722c72f35a020add32e0af1d747b752cc8da827d1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 12, "verified": 8, "wrong": 6}
---

# Setting

The module is a noncomputable section. It opens `Module`, `NumberField`, and `Matrix`. Declarations D1–D24 live in the namespace `Formalism.HN.HeightGram`; D25–D26 live in the parent namespace `Formalism.HN`.

All type variables written as `Type` in the source lie in `Type` (universe 0). In D19–D20 the extra space $E$ is written `Type*`, so it is universe-polymorphic.

The ambient variables are organized in sections as follows.

- D1–D6: $K$ is a `Type` with `Field K`, `NumberField K`, `StarRing K`; $V,\iota$ are `Type` with `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`.
- D7: $n$ is a `Type` with `Fintype n`, `DecidableEq n`.
- D9–D14: $P,S$ are `Type` with `Fintype` and `DecidableEq`, and $j:\mathbb N$.
- D15–D18: $K$ is a `Type` with `Field K`, `NumberField K`, `IsTotallyComplex K`; here $K$ is an explicit section variable.
- D19–D22: $K$ is a `Type` with `Field K`, `NumberField K`; $V$ is a `Type` with `AddCommGroup V`, `Module K V`, `Module (𝓞 K) V`, and `IsScalarTower (𝓞 K) K V`.
- D24: $K,V,\iota$ are `Type` with `Field K`, `NumberField K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`.
- D25–D26 have no additional section variables beyond the propositions involved.

---

## D1. `Formalism.HN.HeightGram.realize_apply0`

Let $K$ have `Field`, `NumberField`, and `StarRing`; let $V$ be a $K$-module with `AddCommGroup`; let $\iota$ be finite with decidable equality. For a $K$-basis $b:\iota\to V$, a family $X$ of complex square matrices indexed by infinite places of $K$, $x:V$, an infinite place $v$, and $i:\iota$,

$$
(\operatorname{realize}(b,X)(x))(v,i,0)
=
\Re\bigl(\operatorname{fcoord}(b,X,v,x)_i\bigr).
$$

Here $0:\operatorname{Fin}2$. The proof unfolds `realize` as the Euclidean-space inclusion of `realizeRaw`; `realizeRaw` chooses the real part when the `Fin 2` coordinate is $0$.

## D2. `Formalism.HN.HeightGram.realize_apply1`

With the same hypotheses as D1,

$$
(\operatorname{realize}(b,X)(x))(v,i,1)
=
\Im\bigl(\operatorname{fcoord}(b,X,v,x)_i\bigr).
$$

The proof is the same unfolding of `realize` and `realizeRaw`; now the `Fin 2` coordinate is $1$, so the imaginary part is selected.

## D3. `Formalism.HN.HeightGram.realize_injective`

With the same ambient variables as D1, let $b:\iota\to V$ be a $K$-basis, let $X$ be a family of complex square matrices indexed by infinite places, and assume

$$
\forall v,\quad \det(X_v)\ \text{is a unit in }\mathbb C.
$$

Then

$$
\operatorname{realize}(b,X):V\longrightarrow \mathbb R^{\,\operatorname{InfinitePlace}(K)\times \iota\times \operatorname{Fin}2}
$$

is injective.

Proof: one proves that the additive homomorphism has trivial kernel. If $\operatorname{realize}(b,X)(x)=0$, choose an infinite place $v$. By D1 and D2 all real and imaginary parts of all coordinates of $\operatorname{fcoord}(b,X,v,x)$ vanish, so $\operatorname{fcoord}(b,X,v,x)=0$. Since

$$
\operatorname{fcoord}(b,X,v,x)=X_v^{-1}\operatorname{vecAt}(b,v,x),
$$

and $X_v$ is invertible by the unit determinant assumption, we get $\operatorname{vecAt}(b,v,x)=0$. This means every coordinate of $b.\mathrm{repr}(x)$ maps to $0$ under the embedding $v$, hence every coordinate is $0$. Therefore $x=0$, proving injectivity.

## D4. `Formalism.HN.HeightGram.fcoord_smul`

With the ambient variables of D1, let $b$ be a $K$-basis, $X$ a matrix family, $v$ an infinite place, $a:K$, and $x:V$. Then

$$
\operatorname{fcoord}(b,X,v,a\cdot x)
=
v(a)\cdot \operatorname{fcoord}(b,X,v,x),
$$

where $v(a)\in\mathbb C$ is the image of $a$ under the infinite place embedding and the scalar multiplication on the right is complex scalar multiplication.

Proof: first show the analogous identity for `vecAt`, directly from the definition by coordinates. Then apply the definition of `fcoord` and the fact that matrix-vector multiplication is compatible with scalar multiplication.

## D5. `Formalism.HN.HeightGram.inner_realize`

With the ambient variables of D1, for a basis $b$, matrix family $X$, and $x,y:V$,

$$
\bigl\langle \operatorname{realize}(b,X)(x),\operatorname{realize}(b,X)(y)\bigr\rangle_{\mathbb R}
=
\sum_{v:\operatorname{InfinitePlace}(K)}
\Re\bigl(\operatorname{majAt}(b,X,v,x,y)\bigr).
$$

The left inner product is the real inner product on the Euclidean space indexed by $\operatorname{InfinitePlace}(K)\times\iota\times\operatorname{Fin}2$.

Proof: expand the inner product on a product Euclidean space as a sum over all coordinates, split the sum over infinite places, $\iota$, and $\operatorname{Fin}2$. Use D1 and D2 to rewrite the two $\operatorname{Fin}2$ summands as real and imaginary parts. Then use the definition of `majAt` and elementary real-imaginary multiplication identities; the two summands combine to the real part of the complex sum.

## D6. `Formalism.HN.HeightGram.majAt_smul`

With the ambient variables of D1, for a basis $b$, matrix family $X$, infinite place $v$, scalars $a,a':K$, and vectors $x,y:V$,

$$
\operatorname{majAt}(b,X,v,a\cdot x,a'\cdot y)
=
\overline{v(a)}\,v(a')\,\operatorname{majAt}(b,X,v,x,y).
$$

Proof: use D4 on both arguments, pull the scalar factors through the finite sum defining `majAt`, and simplify using $\overline{v(a)}$, the multiplicativity of complex conjugation, and ring identities.

## D7. `Formalism.HN.HeightGram.realif`

Let $n$ be a `Type` with `Fintype n` and `DecidableEq n`. For a complex matrix $G\in M_n(\mathbb C)$, define a real matrix `realif(G)` indexed by $\operatorname{Fin}2\times n$ by the block formula

$$
\operatorname{realif}(G)_{(0,i),(0,j)}=\Re G_{ij},\qquad
\operatorname{realif}(G)_{(0,i),(1,j)}=-\Im G_{ij},
$$

$$
\operatorname{realif}(G)_{(1,i),(0,j)}=\Im G_{ij},\qquad
\operatorname{realif}(G)_{(1,i),(1,j)}=\Re G_{ij}.
$$

Equivalently, it is the block matrix

$$
\begin{pmatrix}
\Re G & -\Im G\\
\Im G & \Re G
\end{pmatrix}.
$$

The parameter $n$ is implicit; the matrix $G$ is explicit.

## D8. `Formalism.HN.HeightGram.det_realif`

For every complex matrix $G\in M_n(\mathbb C)$,

$$
\det(\operatorname{realif}(G))
=
\operatorname{normSq}(\det G),
$$

where $\operatorname{normSq}(z)=z\overline z=(\Re z)^2+(\Im z)^2$.

Proof: reindex $\operatorname{Fin}2\times n$ as $n\oplus n$. Let $G_{\mathrm{re}}$ and $G_{\mathrm{im}}$ be the real and imaginary parts viewed as complex matrices. Under this reindexing, the complexification of `realif(G)` becomes

$$
\begin{pmatrix}
G_{\mathrm{re}} & -G_{\mathrm{im}}\\
G_{\mathrm{im}} & G_{\mathrm{re}}
\end{pmatrix}.
$$

Conjugating by the block matrix

$$
U=
\begin{pmatrix}
1&1\\
-I&I
\end{pmatrix}
$$

shows that this block matrix is similar to

$$
\begin{pmatrix}
G&0\\
0&\overline G
\end{pmatrix}.
$$

The determinant of $U$ is nonzero, so the determinants agree. Hence

$$
\det(\operatorname{realif}(G))
=
\det(G)\det(\overline G)
=
\det(G)\overline{\det(G)}
=
\operatorname{normSq}(\det G).
$$

The equality is transported back from complex numbers to real numbers using injectivity of the real embedding.

## D9. `Formalism.HN.HeightGram.gmat`

Let $P,S$ be finite types with decidable equality, and $j:\mathbb N$. For

$$
\lambda:P\to S\to\mathbb C,
\qquad
G:P\to M_j(\mathbb C),
$$

define a real matrix `gmat(λ,G)` indexed by $S\times\operatorname{Fin}j$, with entries

$$
\operatorname{gmat}(\lambda,G)_{(s,k),(t,l)}
=
\sum_{v\in P}
\Re\!\left(
\overline{\lambda(v,s)}\,\lambda(v,t)\,G(v)_{k,l}
\right).
$$

Here $P,S,j$ are implicit parameters; $\lambda$ and $G$ are explicit.

## D10. `Formalism.HN.HeightGram.amat`

Let $P,S$ be finite types with decidable equality. For

$$
\lambda:P\to S\to\mathbb C,
\qquad
e_S:S\simeq P\times\operatorname{Fin}2,
$$

define a real matrix `amat(λ,e_S)` indexed by $P\times\operatorname{Fin}2$. For a row $x=(p,r)\in P\times\operatorname{Fin}2$ and a column $q\in P\times\operatorname{Fin}2$, put

$$
\operatorname{amat}(\lambda,e_S)_{x,q}
=
\begin{cases}
\Re\bigl(\lambda(p,e_S^{-1}(q))\bigr),& r=0,\\
\Im\bigl(\lambda(p,e_S^{-1}(q))\bigr),& r=1.
\end{cases}
$$

The parameters $P,S$ are implicit; $\lambda$ and $e_S$ are explicit. The integer $j$ from the surrounding section is not a parameter of this definition.

## D11. `Formalism.HN.HeightGram.bmat`

Let $P,S$ be finite types with decidable equality and $j:\mathbb N$. For

$$
G:P\to M_j(\mathbb C),
$$

define a real matrix `bmat(G)` indexed by $(P\times\operatorname{Fin}2)\times\operatorname{Fin}j$. For

$$
x=((p,r),k),\qquad y=((p',r'),l),
$$

set

$$
\operatorname{bmat}(G)_{x,y}
=
\begin{cases}
\operatorname{realif}(G(p))_{(r,k),(r',l)},& p=p',\\
0,& p\ne p'.
\end{cases}
$$

Thus `bmat(G)` is the block-diagonal matrix over $P$ whose $p$-th block is `realif(G(p))`. The parameters $P,S,j$ are implicit; $G$ is explicit.

## D12. `Formalism.HN.HeightGram.det_bmat`

For $G:P\to M_j(\mathbb C)$,

$$
\det(\operatorname{bmat}(G))
=
\prod_{v\in P}\operatorname{normSq}(\det G(v)).
$$

Proof: reindex the matrix indices so that `bmat(G)` becomes the block diagonal matrix

$$
\operatorname{blockDiagonal}_{v\in P}\bigl(\operatorname{realif}(G(v))\bigr).
$$

The determinant of a block diagonal matrix is the product of the block determinants. By D8, each block determinant is $\operatorname{normSq}(\det G(v))$.

## D13. `Formalism.HN.HeightGram.gmat_eq`

Let $P,S$ be finite types with decidable equality and $j:\mathbb N$. For

$$
\lambda:P\to S\to\mathbb C,\qquad
G:P\to M_j(\mathbb C),\qquad
e_S:S\simeq P\times\operatorname{Fin}2,
$$

let

$$
A=\operatorname{amat}(\lambda,e_S)\otimes I_j
$$

be the Kronecker product of `amat(λ,e_S)` with the identity matrix of size $j$. Then, after reindexing the rows and columns of `gmat(λ,G)` by

$$
e_S^{-1}\times \operatorname{id}_{\operatorname{Fin}j}
:
S\times\operatorname{Fin}j
\simeq
(P\times\operatorname{Fin}2)\times\operatorname{Fin}j,
$$

one has

$$
\operatorname{gmat}(\lambda,G)\text{ reindexed}
=
A^{T}\,\operatorname{bmat}(G)\,A.
$$

Proof: compare entries. Expanding the right-hand side gives a sum over $P$ and the two $\operatorname{Fin}2$ coordinates. Using the definitions of `amat`, `bmat`, and `realif`, and the identities

$$
\Re(\overline z w)=\Re z\Re w+\Im z\Im w,
$$

one obtains exactly the defining entry sum for `gmat(λ,G)`.

## D14. `Formalism.HN.HeightGram.det_gmat`

With the hypotheses of D13,

$$
\det(\operatorname{gmat}(\lambda,G))
=
\det(\operatorname{amat}(\lambda,e_S))^{2j}
\prod_{v\in P}\operatorname{normSq}(\det G(v)).
$$

Proof: take determinants in D13. Reindexing does not change the determinant, so

$$
\det(\operatorname{gmat}(\lambda,G))
=
\det(A^T B A)
=
\det(A)^2\det(B),
$$

where $B=\operatorname{bmat}(G)$. The determinant of the Kronecker product $A=\operatorname{amat}\otimes I_j$ is

$$
\det(\operatorname{amat})^j\det(I_j)
=
\det(\operatorname{amat})^j.
$$

Thus $\det(A)^2=\det(\operatorname{amat})^{2j}$. Finally use D12 for $\det(B)$.

## D15. `Formalism.HN.HeightGram.isEmpty_real`

Let $K$ be a `Type` with `Field K`, `NumberField K`, and `IsTotallyComplex K`. Then the subtype of real infinite places,

$$
\{w:\operatorname{InfinitePlace}(K)\mid w.\mathrm{IsReal}\},
$$

is empty.

Proof: if $w$ were a real infinite place, total complexness gives that $w$ is complex, contradicting the realness property. After this theorem the module registers `isEmpty_real` as a local instance; this is used in D16.

## D16. `Formalism.HN.HeightGram.idxE`

Let $K$ be as in D15. Then `idxE` is an equivalence

$$
\operatorname{mixedEmbedding.index}(K)
\simeq
\operatorname{InfinitePlace}(K)\times\operatorname{Fin}2.
$$

It is constructed by first eliminating the real-place summand of the mixed embedding index using the emptiness from D15, then identifying the complex-place summand with all infinite places via the canonical equivalence from complex places to all places, and finally taking the product with $\operatorname{Fin}2$. The parameter $K$ is explicit.

## D17. `Formalism.HN.HeightGram.lamK`

Let $K$ be as in D15. For an infinite place $v$ and an index

$$
m:\operatorname{Free.ChooseBasisIndex}_{\mathbb Z}(\mathcal O_K),
$$

define

$$
\operatorname{lamK}(v,m)
=
v\bigl(\operatorname{integralBasis}_K(m)\bigr)\in\mathbb C.
$$

Here `integralBasis K` is the chosen $\mathbb Z$-basis of the ring of integers. The parameter $K$ is explicit; $v$ and $m$ are explicit.

## D18. `Formalism.HN.HeightGram.abs_det_amat`

Let $K$ be as in D15 and let

$$
e_S:\operatorname{Free.ChooseBasisIndex}_{\mathbb Z}(\mathcal O_K)
\simeq
\operatorname{InfinitePlace}(K)\times\operatorname{Fin}2.
$$

Then

$$
\left|\det\bigl(\operatorname{amat}(\operatorname{lamK}_K,e_S)\bigr)\right|
=
\left(\frac12\right)^{\operatorname{nrComplexPlaces}(K)}
\sqrt{\left|\operatorname{discr}(K)\right|},
$$

where $\operatorname{discr}(K)$ is viewed as a real number.

Proof: put

$$
e'=(\operatorname{idxE}_K)\circ e_S^{-1}
:
\operatorname{mixedEmbedding.index}(K)
\simeq
\operatorname{Free.ChooseBasisIndex}_{\mathbb Z}(\mathcal O_K).
$$

Let $A'$ be the matrix of the mixed-embedding lattice basis reindexed by $e'$, expressed in the standard mixed-embedding basis. The volume of the fundamental domain of the lattice basis equals $\|\det A'\|$. One checks that `amat(lamK_K,e_S)` is the submatrix of $A'$ obtained by reindexing with `idxE`, so their determinants agree up to reindexing. The standard mixed-embedding volume formula for the lattice basis identifies this volume with

$$
\left(\frac12\right)^{\operatorname{nrComplexPlaces}(K)}
\sqrt{\left|\operatorname{discr}(K)\right|}.
$$

Taking real parts of the resulting $\mathbb R_{\ge0}$-valued equality and converting norms, powers, inverse powers, and square roots gives the stated equality.

## D19. `Formalism.HN.HeightGram.zl_span_eq`

Let $K$ be a number field, $V$ a $K$-module and an $\mathcal O_K$-module with scalar tower $\mathcal O_K\to K$, and let $E$ be a real normed additive group with an inner product space structure and finite real dimension. Let $\rho:V\to E$ be an additive homomorphism, let $\iota'$ be finite, and let $e:\iota'\to V$. Then

$$
\operatorname{zl}\bigl(\rho\bigr)
\left(
\operatorname{span}_{\mathcal O_K}\{e_i\mid i\in\iota'\}
\right)
=
\operatorname{span}_{\mathbb Z}
\left\{
\rho\bigl(\operatorname{integralBasis}_K(a)\cdot e_i\bigr)
\;\middle|\;
a\in \operatorname{Free.ChooseBasisIndex}_{\mathbb Z}(\mathcal O_K),\ i\in\iota'
\right\}.
$$

Both sides are $\mathbb Z$-submodules of $E$.

Proof: first identify $\operatorname{integralBasis}_K(a)$ with the corresponding element of the chosen $\mathcal O_K$-basis under the algebra map. Using that the chosen ring-of-integers basis spans $\mathcal O_K$ over $\mathbb Z$, rewrite the $\mathcal O_K$-span of the range of $e$ as the $\mathbb Z$-span of the family $\operatorname{integralBasis}_K(a)\cdot e_i$. Finally, `zl` is the image of the restricted $\mathbb Z$-submodule under $\rho$, and images commute with spans, giving the claim.

## D20. `Formalism.HN.HeightGram.linIndep_int`

Let $K,V,E,\rho$ be as in D19. Assume $\rho:V\to E$ is injective. Let $\iota'$ be finite, let $e:\iota'\to V$, and assume that $e$ is linearly independent over $K$. Then the family

$$
(a,i)\mapsto \rho\bigl(\operatorname{integralBasis}_K(a)\cdot e_i\bigr),
\qquad
(a,i)\in \operatorname{Free.ChooseBasisIndex}_{\mathbb Z}(\mathcal O_K)\times\iota',
$$

is linearly independent over $\mathbb Z$.

Proof: the integral basis of $\mathcal O_K$ is $\mathbb Z$-linearly independent. Since $e$ is $K$-linearly independent, the family $(\operatorname{integralBasis}_K(a)\cdot e_i)$ is $\mathbb Z$-linearly independent by the standard linear-independence statement for scalar multiplication of bases. Because $\rho$ is injective as an additive homomorphism, its associated integer linear map has zero kernel, so applying it preserves linear independence.

## D21. `Formalism.HN.HeightGram.zl_mono`

Let $K,V,E,\rho$ be as in D19. If $N,L$ are $\mathcal O_K$-submodules of $V$ and $N\le L$, then

$$
\operatorname{zl}(\rho)(N)\le \operatorname{zl}(\rho)(L)
$$

as $\mathbb Z$-submodules of $E$.

Proof: by definition, `zl(ρ)(N)` is the image under $\rho$ of the additive subgroup underlying $N$. If $x=\rho(y)$ with $y\in N$, then $y\in L$, so $x\in\operatorname{zl}(\rho)(L)$.

## D22. `Formalism.HN.HeightGram.rkK_span`

Let $K,V$ be as in D19. Let $j:\mathbb N$, let $e:\operatorname{Fin}j\to V$, and assume $e$ is linearly independent over $K$. Then

$$
\operatorname{rkK}\left(\operatorname{span}_{\mathcal O_K}\{e_i\mid i\in\operatorname{Fin}j\}\right)=j.
$$

Here $\operatorname{rkK}(L)$ is the $K$-dimension of the $K$-span of $L$ in $V$.

Proof: unfold `rkK`. The $K$-span of the $\mathcal O_K$-span of the range of $e$ is the same as the $K$-span of the range of $e$, by the scalar-tower compatibility. Since $e$ is $K$-linearly independent, the dimension of that span is the cardinality of its finite index set, namely $j$.

## D23. `Formalism.HN.HeightGram.factor_one`

For natural numbers $f,j$ and a real number $D>0$,

$$
2^{fj}\cdot D^{-j/2}\cdot
\left(\left(\frac12\right)^f\sqrt D\right)^j
=
1.
$$

Proof: write $\sqrt D=D^{1/2}$. Then

$$
(\sqrt D)^j=D^{j/2}.
$$

The product of the two $D$-powers is

$$
D^{-j/2}D^{j/2}=1.
$$

Also the $2$-powers cancel after expanding the $j$-th power and using $(1/2)^f$, so the whole product is $1$.

## D24. `Formalism.HN.HeightGram.norm_det_gramPl`

Let $K$ have `Field`, `NumberField`, and `StarRing`; let $V$ be a $K$-module with `AddCommGroup`; let $\iota$ be finite with decidable equality. Let $b$ be a $K$-basis of $V$, let $X$ be a family of complex square matrices indexed by infinite places, let $v$ be an infinite place, let $j:\mathbb N$, and let $e:\operatorname{Fin}j\to V$. Then

$$
\left\|\det\bigl(\operatorname{gramPl}(b,X,v,e)\bigr)\right\|
=
\Re\left(\det\bigl(\operatorname{gramPl}(b,X,v,e)\bigr)\right).
$$

Here the norm on the left is the complex absolute value.

Proof: define a complex matrix $B$ with rows indexed by $\iota$ and columns by $\operatorname{Fin}j$ by

$$
B_{i,a}=\operatorname{fcoord}(b,X,v,e_a)_i.
$$

The defining formula for `majAt` shows that

$$
\operatorname{gramPl}(b,X,v,e)=B^{H}B,
$$

where $B^H$ is the conjugate transpose. Hence `gramPl` is positive semidefinite. In particular its determinant is a nonnegative real number. Therefore the complex determinant equals its real part, and its complex norm equals that real part.

## D25. `Formalism.HN.htGram_of`

If the proposition `Formalism.HN.PlLat` holds, then the proposition `Formalism.HN.HtGram` holds.

Proof: assume `PlLat`. To prove `HtGram`, introduce the data and hypotheses appearing in its universal quantification: a totally complex number field $K$, a $K$-vector space $V$ with compatible $\mathcal O_K$-module structure, a finite basis $b$, a matrix family $X$ with every $\det X_v$ a unit, a natural number $j$, and a $K$-linearly independent family $e:\operatorname{Fin}j\to V$.

Let

$$
N=\operatorname{span}_{\mathcal O_K}\{e_i\mid i\in\operatorname{Fin}j\}.
$$

This is finitely generated. From `PlLat` applied to $N$, get that $\operatorname{realize}(b,X)$ is a lattice on $N$, that

$$
\operatorname{rk}(\operatorname{realize}(b,X),N)
=
[\mathbb Q:K]\cdot \operatorname{rkK}(N),
$$

and that the height of $N$ is positive. Also `realize(b,X)` is injective by D3. By D22,

$$
\operatorname{rkK}(N)=j.
$$

By D20, the family

$$
(a,i)\mapsto \operatorname{realize}(b,X)\bigl(\operatorname{integralBasis}_K(a)\cdot e_i\bigr)
$$

is $\mathbb Z$-linearly independent. By D19, its $\mathbb Z$-span is exactly

$$
\operatorname{zl}(\operatorname{realize}(b,X))(N).
$$

Thus it gives a $\mathbb Z$-basis of this lattice. The Gram matrix of this basis is computed using D5 and D6; it equals

$$
\operatorname{gmat}\bigl(\operatorname{lamK}_K,\; v\mapsto \operatorname{gramPl}(b,X,v,e)\bigr).
$$

Using the covolume-equals-Gram-determinant formula for lattices, the covolume of this lattice is the square root of the determinant of this Gram matrix.

Choose an equivalence

$$
e_S:\operatorname{Free.ChooseBasisIndex}_{\mathbb Z}(\mathcal O_K)
\simeq
\operatorname{InfinitePlace}(K)\times\operatorname{Fin}2
$$

using the equality of cardinalities from the totally complex rank formula. D14 computes the determinant of the Gram matrix as

$$
\det(\operatorname{amat}(\operatorname{lamK}_K,e_S))^{2j}
\prod_v \operatorname{normSq}\bigl(\det(\operatorname{gramPl}(b,X,v,e))\bigr).
$$

Taking square roots and using D24 to replace the norms of the determinants by their real parts, one obtains the covolume as

$$
\left|\det(\operatorname{amat}(\operatorname{lamK}_K,e_S))\right|^j
\prod_v \Re\bigl(\det(\operatorname{gramPl}(b,X,v,e))\bigr).
$$

Substitute this into the definition of height. Also use D18 for the absolute determinant of `amat`, and use

$$
\operatorname{nPl}(K)=\operatorname{nrComplexPlaces}(K)
$$

in the totally complex case. The numerical identity D23 cancels all discriminant and power-of-two factors, leaving

$$
\operatorname{ht}(b,X,N)
=
\prod_v \Re\bigl(\det(\operatorname{gramPl}(b,X,v,e))\bigr).
$$

This is the first part of `HtGram`.

For the second part, let $L$ be an $\mathcal O_K$-submodule with $L$ finitely generated, $N\le L$, and $\operatorname{rkK}(L)=j$. Apply `PlLat` to $L$ as well, obtaining a discrete lattice structure and the rank formula. Then

$$
\operatorname{zl}(\operatorname{realize}(b,X))(N)
\le
\operatorname{zl}(\operatorname{realize}(b,X))(L)
$$

by D21. The two associated lattices have the same rank, because the rank formula together with $\operatorname{rkK}(N)=\operatorname{rkK}(L)=j$ gives equality of their integer ranks. The covolume relation for a sublattice of equal rank gives

$$
\operatorname{covol}(N)
=
[\operatorname{zl}(N):\operatorname{zl}(L)]\,
\operatorname{covol}(L).
$$

Because $\operatorname{realize}(b,X)$ is injective, the relative index of the images equals the relative index of $N$ and $L$ themselves. Unfolding the definition of height and using the equal ranks yields

$$
\operatorname{ht}(b,X,L)\cdot [N:L]
=
\operatorname{ht}(b,X,N).
$$

This completes the proof of `HtGram`.

## D26. `Formalism.HN.height_gram_determinant`

The proposition `Formalism.HN.HtGram` holds.

Proof: apply D25 to the theorem `Formalism.HN.place_lattice_structure`, which provides `Formalism.HN.PlLat`.
