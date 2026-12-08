---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/MajDual.lean"
declarations: ["Formalism.HermitianLatticesTheory.majDual_trace", "Formalism.HermitianLatticesTheory.majDual_mat", "Formalism.HermitianLatticesTheory.majDual_realize_apply", "Formalism.HermitianLatticesTheory.majDual_star_int", "Formalism.HermitianLatticesTheory.majDual_tdual", "Formalism.HermitianLatticesTheory.majDual_unimod", "Formalism.HermitianLatticesTheory.majDual_realize_qsmul", "Formalism.HermitianLatticesTheory.majDualJ", "Formalism.HermitianLatticesTheory.majDual"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "eae6904cf5e21fff93fc71f59d10e52777962ac61c6c47117f2f1c2218db5aaf", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 11, "verified": 9, "wrong": 1}
---

# Setting

Everything below lies in the namespace `Formalism.HermitianLatticesTheory` and in a `noncomputable` section. The module opens `NumberField` and the `nonZeroDivisors` scope, so the notation `⁰` refers to the nonzero-divisor submonoid. For a number field $K$, `RingOfIntegers K` denotes its ring of integers, `InfinitePlace K` its infinite places, and for $v:\text{InfinitePlace }K$, $v.\text{embedding}$ is the associated complex embedding. The notation `starRingEnd ℂ` is complex conjugation. `EuclideanSpace ℝ I` is the real $L^2$-space on the finite index type $I$. `Matrix.conjTranspose` is conjugate transpose, `dotProduct` is the finite coordinatewise product sum, and `Matrix.mulVec` is matrix-vector multiplication. The symbols `zmap`, `zdual`, `IsZLattice`, `IsFrame`, `tdual`, `dualI`, `invDiff`, `invDiffSub`, `idealSmul`, `IsUnimodular`, and `MajDual` have the meanings given in the reference material.

All types written as `Type` in the module are in universe $0$. The only universe-polymorphic types are the parameters $R,W$ in D15, written as `Type*`.

---

## D1. `Formalism.HermitianLatticesTheory.majDual_trace`

Let $K$ be a type in `Type` with `Field K`, `NumberField K`, and `IsTotallyComplex K`. For every $a:K$,

$$
\bigl((\operatorname{Algebra.trace}_{\mathbb Q}^K a:\mathbb Q):\mathbb R\bigr)
=
2\sum_{v:\operatorname{InfinitePlace}K} (v.\operatorname{embedding}(a))_{\mathbb R}.
$$

Here $(\cdot)_{\mathbb R}$ denotes real part.

Proof: first use `trace_eq_sum_embeddings` over $\mathbb C$ to express the complexification of the rational trace as the sum over all complex embeddings $\varphi:K\to\mathbb C$ of $\varphi(a)$. Taking real parts gives the same equality with real parts. Regroup the embeddings by their infinite place using `Finset.sum_fiberwise` and `InfinitePlace.mk`. Since $K$ is totally complex, each place is complex, so the fiber over a place has cardinal $2$, and the two conjugate embeddings have the same real part. Thus the contribution of each fiber is $2(v.\text{embedding}(a))_{\mathbb R}$, giving the stated formula.

---

## D2. `Formalism.HermitianLatticesTheory.majDual_herm`

Let $K$ be a field with a star-ring structure, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type. Thus the ambient assumptions are `Field K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`. No `NumberField K` or `DecidableEq ι` is needed.

Let

$$
h:V\to_{\star[K]} V\to_{[K]} K
$$

be a map that is star-linear in the first variable and $K$-linear in the second. Let $b$ be a $K$-basis of $V$ indexed by $\iota$, let $v:\operatorname{InfinitePlace}K$, let

$$
hst:\quad \forall \varphi:K\to^*\mathbb C,\ \forall a:K,\quad
\varphi(\operatorname{star} a)=\overline{\varphi(a)},
$$

and let $x,y:V$. Then

$$
v.\operatorname{embedding}(h(x,y))
=
\operatorname{dotProduct}\bigl(\operatorname{star}(\operatorname{vecAt}(b,v,x))\bigr)
\left(\operatorname{gramAt}(h,b,v)\cdot \operatorname{vecAt}(b,v,y)\right).
$$

Here $\operatorname{vecAt}(b,v,x)$ is the coordinate vector of $x$ mapped through $v.\text{embedding}$, and $\operatorname{gramAt}(h,b,v)$ is the matrix with entries $v.\text{embedding}(h(b_i,b_j))$.

Proof: expand $x$ and $y$ in the basis $b$. Use additivity and semilinearity of $h$, linearity of $v.\text{embedding}$, and the hypothesis $hst$ to move the star from scalars to complex conjugation. The two sides reduce to the same double sum over basis indices, followed by ring simplification.

---

## D3. `Formalism.HermitianLatticesTheory.majDual_mat`

Let $\iota$ be a type in `Type` with `Fintype ι` and `DecidableEq ι`. Let $G,X$ be matrices indexed by $\iota$ with entries in $\mathbb C$, let $hX:\operatorname{IsUnit}(X.\det)$, and let $a,c:\iota\to\mathbb C$. Then

$$
\operatorname{dotProduct}
\bigl(\operatorname{star}(X^{-1}\cdot a)\bigr)
\left((X^{\mathsf H} G X)\cdot (X^{-1}\cdot c)\right)
=
\operatorname{dotProduct}\bigl(\operatorname{star}(a)\bigr)(G\cdot c),
$$

where $X^{\mathsf H}=X.\operatorname{conjTranspose}$, $X^{-1}$ is the matrix inverse, and $\cdot$ denotes `Matrix.mulVec`.

Proof: from $X X^{-1}=1$, compute

$$
(X^{\mathsf H}G X)(X^{-1}c)=X^{\mathsf H}(Gc).
$$

Then use the identities for `dotProduct` with matrix multiplication and star of a matrix-vector product, together with $X X^{-1}=1$, to cancel the inverses.

---

## D4. `Formalism.HermitianLatticesTheory.majDual_realize_apply`

Let $K$ be a number field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type with decidable equality. Thus the ambient assumptions are `Field K`, `NumberField K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`.

Let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to \operatorname{Matrix}\,\iota\,\iota\,\mathbb C$, let $x:V$, and let

$$
p:\operatorname{InfinitePlace}K\times \iota\times \operatorname{Fin}2.
$$

Then

$$
\operatorname{realize}(b,X,x)(p)
=
\begin{cases}
\operatorname{Re}\bigl(\operatorname{fcoord}(b,X,p_1,x)(p_{2,1})\bigr),&
\text{if }p_{2,2}=0,\\
\operatorname{Im}\bigl(\operatorname{fcoord}(b,X,p_1,x)(p_{2,1})\bigr),&
\text{otherwise}.
\end{cases}
$$

Here $p_1$ is the infinite-place coordinate, $p_{2,1}$ the $\iota$-coordinate, and $p_{2,2}:\operatorname{Fin}2$ distinguishes real and imaginary parts.

Proof: this is definitional equality, proved by reflexivity.

---

## D5. `Formalism.HermitianLatticesTheory.majDual_jW_apply`

Let $K$ be a field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type. Thus the ambient assumptions are `Field K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`. No `NumberField K` and no `DecidableEq ι` are needed.

Let $h:V\to_{\star[K]}V\to_{[K]}K$, let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to\operatorname{Matrix}\,\iota\,\iota\,\mathbb C$, let

$$
w:\operatorname{EuclideanSpace}\,\mathbb R\,(\operatorname{InfinitePlace}K\times\iota\times\operatorname{Fin}2),
$$

and let $p$ be an index of the same product type. Then

$$
\operatorname{jW}(h,b,X,w)(p)
=
\operatorname{sgnAt}(h,b,X,p_1,p_{2,1})\cdot w(p).
$$

Proof: this is definitional equality, proved by reflexivity.

---

## D6. `Formalism.HermitianLatticesTheory.majDual_sgn`

Let $K$ be a field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type with decidable equality. Thus the ambient assumptions are `Field K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`. No `NumberField K` is needed.

Let $h:V\to_{\star[K]}V\to_{[K]}K$, let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to\operatorname{Matrix}\,\iota\,\iota\,\mathbb C$, assume

$$
hX:\quad \forall v,\ \operatorname{IsFrame}(h,b,v,X(v)),
$$

and let $v:\operatorname{InfinitePlace}K$. Then

$$
(X(v))^{\mathsf H}\operatorname{gramAt}(h,b,v)X(v)
=
\operatorname{Matrix.diagonal}\Bigl(i\mapsto \bigl(\operatorname{sgnAt}(h,b,X,v,i):\mathbb C\bigr)\Bigr),
$$

and

$$
\forall i:\iota,\quad
\operatorname{sgnAt}(h,b,X,v,i)=1
\ \text{or}\
\operatorname{sgnAt}(h,b,X,v,i)=-1.
$$

Here the real number $\operatorname{sgnAt}(h,b,X,v,i)$ is coerced to $\mathbb C$ in the diagonal matrix.

Proof: from `IsFrame` obtain a vector $\varepsilon:\iota\to\mathbb C$ with $\varepsilon(i)=1$ or $-1$ for every $i$, and such that

$$
X(v)^{\mathsf H}\operatorname{gramAt}(h,b,v)X(v)=\operatorname{diag}(\varepsilon).
$$

The value $\operatorname{sgnAt}(h,b,X,v,i)$ is by definition the real part of the $i$-th diagonal entry of $X(v)^{\mathsf H}\operatorname{gramAt}(h,b,v)X(v)$. Hence it equals the real part of $\varepsilon(i)$. Since $\varepsilon(i)=\pm1$, the diagonal matrix has the stated real-cast diagonal, and the sign is $\pm1$.

---

## D7. `Formalism.HermitianLatticesTheory.majDual_re`

Let $K$ be a field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type with decidable equality. Thus the ambient assumptions are `Field K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`. No `NumberField K` is needed.

Let $h:V\to_{\star[K]}V\to_{[K]}K$, let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to\operatorname{Matrix}\,\iota\,\iota\,\mathbb C$, let

$$
hst:\quad \forall \varphi:K\to^*\mathbb C,\ \forall a:K,\quad
\varphi(\operatorname{star} a)=\overline{\varphi(a)},
$$

assume

$$
hX:\quad \forall v,\ \operatorname{IsFrame}(h,b,v,X(v)),
$$

let $v:\operatorname{InfinitePlace}K$, and let $x,y:V$. Then

$$
\begin{aligned}
&\bigl(v.\operatorname{embedding}(h(x,y))\bigr)_{\mathbb R}\\
&=
\sum_{i:\iota}
\operatorname{sgnAt}(h,b,X,v,i)\cdot
\Bigl(
\operatorname{Re}(\operatorname{fcoord}(b,X,v,x,i))
\operatorname{Re}(\operatorname{fcoord}(b,X,v,y,i))
\\
&\hspace{4.5em}
+
\operatorname{Im}(\operatorname{fcoord}(b,X,v,x,i))
\operatorname{Im}(\operatorname{fcoord}(b,X,v,y,i))
\Bigr).
\end{aligned}
$$

Proof: apply `majDual_herm` to express $v.\text{embedding}(h(x,y))$ using `vecAt` and `gramAt`. Then use `majDual_mat` with $G=\operatorname{gramAt}(h,b,v)$ and the invertible matrix $X(v)$, whose determinant is a unit by the frame hypothesis. Replace $X(v)^{\mathsf H}G X(v)$ by the diagonal sign matrix from `majDual_sgn`. Expanding `fcoord` as $X(v)^{-1}$ applied to `vecAt` and taking real parts yields the displayed sum; the final identity is ring simplification of real and imaginary parts.

---

## D8. `Formalism.HermitianLatticesTheory.majDual_inner`

Let $K$ be a number field with `IsTotallyComplex K` and `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type with decidable equality. Thus the ambient assumptions are `Field K`, `NumberField K`, `IsTotallyComplex K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`.

Let $h:V\to_{\star[K]}V\to_{[K]}K$, let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to\operatorname{Matrix}\,\iota\,\iota\,\mathbb C$, let

$$
hst:\quad \forall \varphi:K\to^*\mathbb C,\ \forall a:K,\quad
\varphi(\operatorname{star} a)=\overline{\varphi(a)},
$$

assume

$$
hX:\quad \forall v,\ \operatorname{IsFrame}(h,b,v,X(v)),
$$

and let $x,y:V$. Then

$$
\left\langle \operatorname{realize}(b,X,x),\ 
\operatorname{jW}\bigl(h,b,X,\operatorname{realize}(b,X,y)\bigr)
\right\rangle_{\mathbb R}
=
\frac{\bigl((\operatorname{Algebra.trace}_{\mathbb Q}^K(h(x,y)):\mathbb Q):\mathbb R\bigr)}{2}.
$$

Here $\langle\cdot,\cdot\rangle_{\mathbb R}$ is the real inner product on the Euclidean space.

Proof: use `majDual_trace` to rewrite the right-hand side as a sum over infinite places of the real part of $h(x,y)$, after cancelling the factor $2$. Then use `majDual_re` to express each real part by the finite sum involving `fcoord` and `sgnAt`. Expand the real inner product on the product index space $\operatorname{InfinitePlace}K\times\iota\times\operatorname{Fin}2$, split the `Fin 2` coordinate into real and imaginary parts, and substitute the definitional identities `majDual_jW_apply` and `majDual_realize_apply`. The two finite sums match after ring simplification.

---

## D9. `Formalism.HermitianLatticesTheory.majDual_star_int`

Let $K$ be a type in `Type` with `Field K`, `NumberField K`, and `StarRing K`. For every $r:\operatorname{RingOfIntegers}K$,

$$
\operatorname{IsIntegral}_{\mathbb Z}\bigl(\operatorname{star}(r:K)\bigr).
$$

Proof: `NumberField.RingOfIntegers.isIntegral_coe r` says that the image of $r$ in $K$ is integral over $\mathbb Z$. Applying the integer-algebra homomorphism induced by `starRingEnd K` preserves integrality, giving that the star of this element is integral over $\mathbb Z$.

---

## D10. `Formalism.HermitianLatticesTheory.majDual_tdual`

Let $K$ be a number field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and assume also that $V$ is a module over $\operatorname{RingOfIntegers}K$ and that the $K$-module structure is compatible via
`IsScalarTower (RingOfIntegers K) K V`. Thus the ambient assumptions are `Field K`, `NumberField K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Module (RingOfIntegers K) V`, `IsScalarTower (RingOfIntegers K) K V`.

Let $h:V\to_{\star[K]}V\to_{[K]}K$, let $L$ be a submodule of $V$ over $\operatorname{RingOfIntegers}K$, and let $y:V$. Then

$$
y\in \operatorname{tdual}(h,L)
\iff
y\in \operatorname{dualI}(h,L,\operatorname{invDiff}K).
$$

Proof: unfold `tdual`, `dualI`, and `invDiff`. For the forward direction, let $x\in L$ and $r\in\operatorname{RingOfIntegers}K$. By D9, $\operatorname{star}(r:K)$ is integral, so it corresponds to an element $r'$ of $\operatorname{RingOfIntegers}K$. Apply the hypothesis $y\in\operatorname{tdual}(h,L)$ to $r'\cdot x$. Using the semilinearity of $h$ in the first variable, $h(\operatorname{star}(r)\cdot x,y)=r\cdot h(x,y)$, and the integrality condition for $r$ follows. For the backward direction, apply the hypothesis $y\in\operatorname{dualI}(h,L,\operatorname{invDiff}K)$ with $r=1$; the condition becomes the required existence of an integer for each $x\in L$.

---

## D11. `Formalism.HermitianLatticesTheory.majDualI`

This is an abbreviation. The parameter $K$ is explicit, and the typeclass parameters `Field K` and `NumberField K` are implicit. It defines

$$
\operatorname{majDualI}(K)
:
\operatorname{FractionalIdeal}(\operatorname{RingOfIntegers}K)^0 K
$$

by

$$
\operatorname{majDualI}(K)
=
\operatorname{FractionalIdeal.dual}_{\mathbb Z}^{\mathbb Q}
\bigl(1:\operatorname{FractionalIdeal}(\operatorname{RingOfIntegers}K)^0 K\bigr).
$$

Here the superscript $0$ denotes the nonzero-divisor submonoid.

---

## D12. `Formalism.HermitianLatticesTheory.majDual_memI`

Let $K$ be a type in `Type` with `Field K` and `NumberField K`. For every $a:K$,

$$
a\in \operatorname{majDualI}(K)
\iff
a\in \operatorname{invDiff}K.
$$

Proof: let $I$ be the unit fractional ideal. It is nonzero. Rewrite membership in `majDualI K` using `FractionalIdeal.mem_dual`. In the forward direction, apply the dual condition to an arbitrary element $r\in\operatorname{RingOfIntegers}K$ viewed inside the unit fractional ideal; this gives that the trace of $a r$ is an integer, which is precisely the defining condition for $a\in\operatorname{invDiff}K$. In the backward direction, every element of the unit fractional ideal is of the form $r$ for some $r\in\operatorname{RingOfIntegers}K$; the `invDiff` condition gives the required integer trace.

---

## D13. `Formalism.HermitianLatticesTheory.majDual_invDiffSub`

Let $K$ be a type in `Type` with `Field K` and `NumberField K`. Then

$$
\operatorname{invDiffSub}K
=
(\operatorname{majDualI}K:\operatorname{Submodule}(\operatorname{RingOfIntegers}K)\,K).
$$

Proof: by D12, the underlying set of the fractional ideal `majDualI K` is exactly `invDiff K`. Therefore `invDiffSub K`, defined as the $\operatorname{RingOfIntegers}K$-span of `invDiff K`, is the span of the underlying set of `majDualI K`. Since `majDualI K` is already a submodule, its span is itself.

---

## D14. `Formalism.HermitianLatticesTheory.majDual_unimod`

Let $K$ be a number field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, a module structure over $\operatorname{RingOfIntegers}K$, and the compatibility `IsScalarTower (RingOfIntegers K) K V`. Thus the ambient assumptions are `Field K`, `NumberField K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Module (RingOfIntegers K) V`, `IsScalarTower (RingOfIntegers K) K V`.

Let $h:V\to_{\star[K]}V\to_{[K]}K$, let $L$ be an $\operatorname{RingOfIntegers}K$-submodule of $V$, assume $hU:\operatorname{IsUnimodular}(h,L)$, and let $y:V$. Then

$$
y\in \operatorname{dualI}(h,L,\operatorname{invDiff}K)
\iff
y\in \operatorname{idealSmul}(\operatorname{invDiffSub}K,L).
$$

Proof: set $I=\operatorname{majDualI}K$, which is nonzero. From $hU$, i.e. `dual h L = L`, obtain the characterization

$$
x\in L \iff \forall z\in L,\ h(z,x)\in (1:\operatorname{Submodule}(\operatorname{RingOfIntegers}K)\,K).
$$

Using D12, $y\in\operatorname{dualI}(h,L,\operatorname{invDiff}K)$ is equivalent to

$$
\forall z\in L,\ h(z,y)\in I.
$$

Then use D13 to replace `invDiffSub K` by $I$.

For the forward direction, show that for every $d\in I^{-1}$, one has $d\cdot y\in L$. Indeed, for $z\in L$, $h(z,y)\in I$, so $h(z,y)d\in I I^{-1}=1$, hence is integral. Since $1\in I I^{-1}$, the general property applied to $t=1$ gives $y\in \operatorname{idealSmul}(I,L)$. For the backward direction, use span induction on `idealSmul I L`. On a generator $a\cdot x$ with $a\in I$ and $x\in L$, the unimodularity hypothesis gives $h(w,x)\in \operatorname{RingOfIntegers}K$ for every $w\in L$, so $h(w,a x)=a h(w,x)\in I$. The zero, addition, and scalar multiplication cases follow from linearity.

---

## D15. `Formalism.HermitianLatticesTheory.majDual_mem_zmap`

Let $V$ be a type in `Type` with `AddCommGroup V`. Let $R$ and $W$ be types in `Type*` (universe-polymorphic). Assume `Ring R`, `Module R V`, and `AddCommGroup W`. Let $f:V\to^+ W$ be an additive homomorphism, let $M$ be a submodule of $V$ over $R$, and let $w:W$. Then

$$
w\in \operatorname{zmap}(f,M)
\iff
\exists y\in M,\ f(y)=w.
$$

Proof: this is definitional equality, proved by reflexivity.

---

## D16. `Formalism.HermitianLatticesTheory.majDual_realize_qsmul`

Let $K$ be a number field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type with decidable equality. Thus the ambient assumptions are `Field K`, `NumberField K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`.

Let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to\operatorname{Matrix}\,\iota\,\iota\,\mathbb C$, let $q:\mathbb Q$, and let $x:V$. Then

$$
\operatorname{realize}\bigl(b,X,\operatorname{algebraMap}_{\mathbb Q}^K(q)\cdot x\bigr)
=
(q:\mathbb R)\cdot \operatorname{realize}(b,X,x).
$$

Proof: for each infinite place $v$, show that

$$
\operatorname{fcoord}(b,X,v,\operatorname{algebraMap}_{\mathbb Q}^K(q)\cdot x)
=
(q:\mathbb C)\cdot \operatorname{fcoord}(b,X,v,x).
$$

This follows from the corresponding scaling of `vecAt`, which comes from the basis coordinates and `map_ratCast`, and from linearity of matrix-vector multiplication. Then use the definitional formula `majDual_realize_apply` on both sides, split the `Fin 2` coordinate into real and imaginary parts, and simplify.

---

## D17. `Formalism.HermitianLatticesTheory.majDualJ`

Let $K$ be a field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type. Thus the ambient assumptions are `Field K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`. No `NumberField K` and no `DecidableEq ι` are needed.

For

$$
h:V\to_{\star[K]}V\to_{[K]}K,\quad
b:\text{a }K\text{-basis of }V,\quad
X:\operatorname{InfinitePlace}K\to\operatorname{Matrix}\,\iota\,\iota\,\mathbb C,
$$

the definition produces a real-linear map

$$
\operatorname{majDualJ}(h,b,X):
\operatorname{EuclideanSpace}\,\mathbb R\,(\operatorname{InfinitePlace}K\times\iota\times\operatorname{Fin}2)
\to_{\mathbb R}
\operatorname{EuclideanSpace}\,\mathbb R\,(\operatorname{InfinitePlace}K\times\iota\times\operatorname{Fin}2)
$$

whose underlying function is exactly $\operatorname{jW}(h,b,X)$. The parameters $h,b,X$ are explicit; $K,V,\iota$ and the typeclass assumptions are implicit. Additivity and $\mathbb R$-homogeneity are proved pointwise: on the coordinate indexed by $p$, the map multiplies by the real scalar $\operatorname{sgnAt}(h,b,X,p_1,p_{2,1})$.

---

## D18. `Formalism.HermitianLatticesTheory.majDualJ_apply`

Under the same assumptions as D17, let $h,b,X$ be as there and let

$$
u:\operatorname{EuclideanSpace}\,\mathbb R\,(\operatorname{InfinitePlace}K\times\iota\times\operatorname{Fin}2).
$$

Then

$$
\operatorname{majDualJ}(h,b,X)(u)=\operatorname{jW}(h,b,X,u).
$$

Proof: this is definitional equality, proved by reflexivity.

---

## D19. `Formalism.HermitianLatticesTheory.majDual_jW_jW`

Let $K$ be a field with `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, and let $\iota$ be a finite type with decidable equality. Thus the ambient assumptions are `Field K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`. No `NumberField K` is needed.

Let $h:V\to_{\star[K]}V\to_{[K]}K$, let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to\operatorname{Matrix}\,\iota\,\iota\,\mathbb C$, assume

$$
hX:\quad \forall v,\ \operatorname{IsFrame}(h,b,v,X(v)),
$$

and let

$$
u:\operatorname{EuclideanSpace}\,\mathbb R\,(\operatorname{InfinitePlace}K\times\iota\times\operatorname{Fin}2).
$$

Then

$$
\operatorname{jW}\bigl(h,b,X,\operatorname{jW}(h,b,X,u)\bigr)=u.
$$

Proof: apply extensionality on the product index. Using `majDual_jW_apply` twice, the left side at a coordinate $p$ is

$$
\operatorname{sgnAt}(h,b,X,p_1,p_{2,1})^2\cdot u(p).
$$

By the second part of `majDual_sgn`, each `sgnAt` is $1$ or $-1$, so its square is $1$. Cases on the sign and simplify.

---

## D20. `Formalism.HermitianLatticesTheory.majDual_zdual`

Let $K$ be a number field with `IsTotallyComplex K` and `StarRing K`, let $V$ be an additive commutative group with a $K$-module structure, a module structure over $\operatorname{RingOfIntegers}K$, and the compatibility `IsScalarTower (RingOfIntegers K) K V`. Let $\iota$ be a finite type with decidable equality. Thus the ambient assumptions are `Field K`, `NumberField K`, `IsTotallyComplex K`, `StarRing K`, `AddCommGroup V`, `Module K V`, `Fintype ι`, `DecidableEq ι`, `Module (RingOfIntegers K) V`, `IsScalarTower (RingOfIntegers K) K V`.

Let $h:V\to_{\star[K]}V\to_{[K]}K$, let $b$ be a $K$-basis of $V$, let $X:\operatorname{InfinitePlace}K\to\operatorname{Matrix}\,\iota\,\iota\,\mathbb C$, let

$$
hst:\quad \forall \varphi:K\to^*\mathbb C,\ \forall a:K,\quad
\varphi(\operatorname{star} a)=\overline{\varphi(a)},
$$

assume

$$
hX:\quad \forall v,\ \operatorname{IsFrame}(h,b,v,X(v)),
$$

let $L$ be an $\operatorname{RingOfIntegers}K$-submodule of $V$, assume

$$
[\operatorname{DiscreteTopology}(\operatorname{zmap}(\operatorname{realize}(b,X),L))]
$$

and

$$
[\operatorname{IsZLattice}_{\mathbb R}(\operatorname{zmap}(\operatorname{realize}(b,X),L))],
$$

and let

$$
w:\operatorname{EuclideanSpace}\,\mathbb R\,(\operatorname{InfinitePlace}K\times\iota\times\operatorname{Fin}2).
$$

Then

$$
\begin{aligned}
&w\in \operatorname{zdual}\bigl(\operatorname{zmap}(\operatorname{realize}(b,X),L)\bigr)\\
&\iff
\exists y:V,\quad
\Bigl(\forall x\in L,\ \exists z:\mathbb Z,\ 
\operatorname{Algebra.trace}_{\mathbb Q}^K(h(x,y))=2z\Bigr)
\ \wedge\
w=\operatorname{jW}(h,b,X,\operatorname{realize}(b,X,y)).
\end{aligned}
$$

Proof: use D8 throughout: for all $x,y:V$,

$$
\left\langle \operatorname{realize}(x),\operatorname{jW}(\operatorname{realize}(y))\right\rangle
=
\frac{\operatorname{trace}(h(x,y))}{2}.
$$

For the backward direction, suppose $y$ satisfies the divisibility condition and $w=\operatorname{jW}(\operatorname{realize}(y))$. Take any element $\operatorname{realize}(x)$ of the lattice with $x\in L$, using D15 to identify lattice elements with images of elements of $L$. By D8 its inner product with $w$ is $\operatorname{trace}(h(x,y))/2$, which is an integer by the hypothesis. Hence $w\in\operatorname{zdual}$.

For the forward direction, suppose $w\in\operatorname{zdual}$. Choose a $\mathbb Z$-basis of the lattice $\Lambda=\operatorname{zmap}(\operatorname{realize}(L))$, convert it to a real basis `bb` using the `IsZLattice` structure, and let $n_i$ be the integer $\langle bb_i,w\rangle$. For each $i$, use D15 to choose $m_i\in L$ with $\operatorname{realize}(m_i)=bb_i$. Define the rational Gram matrix

$$
G_{ik}=\frac{\operatorname{trace}(h(m_i,m_k))}{2}.
$$

One shows $G$ has nonzero determinant: if it were singular, a nonzero rational vector $v$ would give a nonzero real combination $u=\sum v_k bb_k$ with $\operatorname{jW}(u)=0$ by D8; D19 would then give $u=0$, contradicting linear independence. Hence $G$ is invertible over $\mathbb Q$.

Let $q=G^{-1}n$ in $\mathbb Q^\iota$, and set

$$
y=\sum_k \operatorname{algebraMap}_{\mathbb Q}^K(q_k)\cdot m_k.
$$

Using linearity of the trace, one gets

$$
\frac{\operatorname{trace}(h(m_i,y))}{2}=n_i
$$

for every $i$. Therefore $w$ and $\operatorname{jW}(\operatorname{realize}(y))$ have the same inner product with every basis element $bb_i$. Since `bb` is a real basis, they are equal. Thus $w=\operatorname{jW}(\operatorname{realize}(y))$. Finally, for any $x\in L$, the assumption $w\in\operatorname{zdual}$ gives that $\langle \operatorname{realize}(x),w\rangle$ is an integer. Rewriting $w$ and using D8 gives $\operatorname{trace}(h(x,y))/2\in\mathbb Z$, i.e. $\operatorname{trace}(h(x,y))=2z$ for some $z\in\mathbb Z$.

---

## D21. `Formalism.HermitianLatticesTheory.majDual`

The theorem has no explicit parameters. It asserts

$$
\operatorname{MajDual}.
$$

Proof: start with arbitrary data satisfying the hypotheses of `MajDual`: $K,V,\iota$, the relevant field, number field, totally complex, star, module, finiteness, decidability, ring-of-integers module, and scalar-tower assumptions; let $h,b,X$, the symmetry hypothesis, the star-embedding hypothesis $hst$, and the frame hypothesis $hX$. The symmetry hypothesis is not used in the proof.

The first conjunct of `MajDual`, the inner-product identity for all $x,y:V$, is exactly D8, `majDual_inner`, applied with $hst$ and $hX$.

For the second conjunct, let $L$ be an $\operatorname{RingOfIntegers}K$-submodule of $V$ with `Submodule.IsLattice K L`. Use the reference theorem `Formalism.HermitianLatticesTheory.majLattice` with the basis $b$, the matrices $X$, the determinant-unit hypothesis obtained from the frame hypothesis, and the lattice hypothesis for $L$. It supplies both `DiscreteTopology (zmap (realize b X) L)` and the spanning condition

$$
\operatorname{Submodule.span}_{\mathbb R}(\operatorname{zmap}(\operatorname{realize}(b,X),L))=\top.
$$

The spanning condition gives `IsZLattice ℝ (zmap (realize b X) L)`. Package these together as the required existence of a discrete-topology instance and an `IsZLattice` instance.

For any $w$, the equivalence between membership in the real `zdual` of the lattice and the existence of $y:V$ with trace divisibility by $2$ and $w=\operatorname{jW}(\operatorname{realize}(y))$ is D20, `majDual_zdual`.

For any $y:V$, the equivalence between $y\in\operatorname{tdual}(h,L)$ and $y\in\operatorname{dualI}(h,L,\operatorname{invDiff}K)$ is D10, `majDual_tdual`.

Finally, if $h$ is unimodular on $L$, the equivalence

$$
y\in\operatorname{dualI}(h,L,\operatorname{invDiff}K)
\iff
y\in\operatorname{idealSmul}(\operatorname{invDiffSub}K,L)
$$

is D14, `majDual_unimod`.

These components together prove `MajDual`.
