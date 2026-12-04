---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/DiscreteSpanOfLinIndep.lean"
declarations: ["Formalism.HN.PlaceLattice.sum_embedding_eq_zero", "Formalism.HN.place_lattice_structure"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "34a3cc758b4ea62c51a3415e8339c5497ceeed6ca97620afbb53c53b9e60a071", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 10, "verified": 2, "wrong": 0}
---

# Setting

The module is a `noncomputable section`. It opens `Module` and `NumberField`, so `Basis` means `Module.Basis`, and `InfinitePlace`, `integralBasis`, and the ring of integers $\mathcal O_K$ are available. Write $I_K$ for the chosen $\mathbb Z$-basis index type `Free.ChooseBasisIndex ℤ (𝓞 K)` and $e_k$ for `integralBasis K k`, viewed in $K$ when needed.

The declarations use two ambient variable blocks. For D1–D7, inside namespace `Formalism.HN.PlaceLattice`, the types $K,V,\iota$ lie in `Type` (universe $0$) and carry

$$
[\mathrm{Field}\ K],\ [\mathrm{NumberField}\ K],\ [\mathrm{StarRing}\ K],\
[\mathrm{AddCommGroup}\ V],\ [\mathrm{Module}\ K\ V],\ [\mathrm{Fintype}\ \iota],\ [\mathrm{DecidableEq}\ \iota].
$$

D7 is in this block but its statement uses only its own types $E,\iota'$. For D8–D11, again inside `Formalism.HN.PlaceLattice`, the types $K,V$ lie in `Type` (universe $0$) and carry

$$
[\mathrm{Field}\ K],\ [\mathrm{NumberField}\ K],\
[\mathrm{AddCommGroup}\ V],\ [\mathrm{Module}\ K\ V],\
[\mathrm{Module}\ (\mathcal O_K)\ V],\ [\mathrm{IsScalarTower}\ (\mathcal O_K)\ K\ V].
$$

D8–D10 also have a universe-polymorphic type $E$ with

$$
[\mathrm{NormedAddCommGroup}\ E],\ [\mathrm{InnerProductSpace}\ \mathbb R\ E],\
[\mathrm{FiniteDimensional}\ \mathbb R\ E],
$$

and an additive map $\rho:V\to E$; D8–D11 also have a universe-polymorphic finite index type $\iota'$. D12 is in namespace `Formalism.HN`, has no section variables, and asserts the proposition `Formalism.HN.PlLat`.

In the statements below, parameters in braces are implicit; parameters in parentheses are explicit.

D1. `Formalism.HN.PlaceLattice.realize_apply0`

Let $b$ be a $K$-basis of $V$ indexed by $\iota$, let $X$ assign a complex square matrix $X(v)$ to each infinite place $v$ of $K$, let $x\in V$, let $v$ be an infinite place, and let $i\in\iota$. Then the coordinate of $\operatorname{realize}(b,X)(x)$ at $(v,i,0)$ is the real part of the $i$-th coordinate of $\operatorname{fcoord}(b,X,v,x)$:

$$
(\operatorname{realize}(b,X)(x))_{(v,i,0)}
=
\operatorname{Re}\bigl(\operatorname{fcoord}(b,X,v,x)_i\bigr).
$$

Here $0\in\operatorname{Fin}2$. The explicit parameters are $b,X,x,v,i$. The proof unfolds `realize` and `realizeRaw`; the first branch of `realizeRaw` selects the real part.

D2. `Formalism.HN.PlaceLattice.realize_apply1`

With the same data, the coordinate at $(v,i,1)$ is the imaginary part:

$$
(\operatorname{realize}(b,X)(x))_{(v,i,1)}
=
\operatorname{Im}\bigl(\operatorname{fcoord}(b,X,v,x)_i\bigr).
$$

The explicit parameters are $b,X,x,v,i$. The proof is the same unfolding as D1, using the second branch of `realizeRaw`.

D3. `Formalism.HN.PlaceLattice.realize_injective`

Let $b$ be a $K$-basis of $V$ and let $X$ assign a complex square matrix to each infinite place. Assume that for every infinite place $v$, the determinant of $X(v)$ is a unit of $\mathbb C$, equivalently $X(v)$ is invertible. Then

$$
\operatorname{realize}(b,X):V\to \mathbb R^{\operatorname{InfinitePlace}(K)\times\iota\times\operatorname{Fin}2}
$$

is injective. The explicit parameters are $b,X,hX$, where $hX$ is the determinant-unit hypothesis.

Proof. The map $\operatorname{realize}(b,X)$ is additive, so injectivity is proved by showing its kernel is zero. Suppose $\operatorname{realize}(b,X)(x)=0$. By D1 and D2, both the real and imaginary parts of every coordinate $\operatorname{fcoord}(b,X,v,x)_i$ are zero. Hence for every infinite place $v$,

$$
\operatorname{fcoord}(b,X,v,x)=0.
$$

Since $X(v)$ is invertible, multiplying by $X(v)$ gives

$$
\operatorname{vecAt}(b,v,x)=0.
$$

Choose an infinite place $v$, which exists because $K$ is a number field. The $i$-th coordinate of $\operatorname{vecAt}(b,v,x)$ is the embedding of the $i$-th coordinate of $x$ in the basis $b$. Thus every basis coordinate of $x$ is zero, so $x=0$. Therefore $\operatorname{realize}(b,X)$ is injective.

D4. `Formalism.HN.PlaceLattice.sum_embedding_eq_zero`

Let $t:I_K\to\mathbb R$ be a real-valued function on the chosen $\mathbb Z$-basis index of $\mathcal O_K$. Suppose that for every infinite place $v$ of $K$,

$$
\sum_{k\in I_K} (t_k)_{\mathbb C}\cdot v(\operatorname{integralBasis}_K(k))=0
$$

in $\mathbb C$, where $v$ denotes the embedding $K\to\mathbb C$ associated to the infinite place. Then $t=0$ as a function. The function $t$ is implicit; the hypothesis is explicit.

Proof. First show the same vanishing for every complex embedding $\varphi:K\to\mathbb C$. If $\varphi$ is an infinite-place embedding, this is the hypothesis. Otherwise $\varphi$ is the complex conjugate of an infinite-place embedding, and taking complex conjugates of the corresponding hypothesis gives the same identity. Thus

$$
\sum_{k\in I_K} (t_k)_{\mathbb C}\cdot \varphi(\operatorname{integralBasis}_K(k))=0
$$

for all complex embeddings $\varphi$. The family of all complex embeddings of the integral basis is linearly independent over $\mathbb C$, as expressed by the canonical embedding lattice basis. Applying this linear independence to the complex coefficients $t_k$ yields $t_k=0$ for every $k$. Hence $t=0$.

D5. `Formalism.HN.PlaceLattice.vecAt_smul_basis`

Let $b$ be a $K$-basis of $V$, let $v$ be an infinite place, let $a\in K$, and let $i\in\iota$. Then

$$
\operatorname{vecAt}(b,v,a\cdot b_i)
=
\operatorname{Pi.single}(i, v(a)),
$$

i.e. the coordinate vector on $\iota$ is $v(a)$ at $i$ and $0$ at every other index. The explicit parameters are $b,v,a,i$.

Proof. Unfold `vecAt`. The representation of $a\cdot b_i$ in the basis $b$ is $a$ at $i$ and $0$ elsewhere. Applying the embedding $v$ gives the singleton function with value $v(a)$ at $i$. The final case split on whether the coordinate index equals $i$ finishes the proof.

D6. `Formalism.HN.PlaceLattice.linIndep_real`

Let $b$ be a $K$-basis of $V$, let $X$ assign a complex square matrix to each infinite place, and assume $\det X(v)$ is a unit for every $v$. Let $c\in K$ with $c\neq0$. Then the family

$$
p=(k,i)\in I_K\times\iota
\;\longmapsto\;
\operatorname{realize}(b,X)\bigl(\operatorname{integralBasis}_K(k)\cdot c\cdot b_i\bigr)
$$

is linearly independent over $\mathbb R$. Here the integral basis element is viewed in $K$, and the scalar multiplication is the $K$-action on $V$. The explicit parameters are $b,X,hX,c,hc$.

Proof. Use the finite linear-independence criterion over $\mathbb R$. Take real coefficients $t_p$ with

$$
\sum_{p} t_p\,\operatorname{realize}(b,X)\bigl(e_{p.1}\cdot c\cdot b_{p.2}\bigr)=0.
$$

Taking coordinates at $(v,i,0)$ and $(v,i,1)$, and using D1 and D2, gives for every $v,i$

$$
\sum_q (t_q)_{\mathbb C}\,
\operatorname{fcoord}\bigl(b,X,v,e_{q.1}\cdot c\cdot b_{q.2}\bigr)_i=0.
$$

Multiplying by $X(v)^{-1}$ gives

$$
\sum_q (t_q)_{\mathbb C}\,
\operatorname{vecAt}\bigl(b,v,e_{q.1}\cdot c\cdot b_{q.2}\bigr)=0
$$

for every $v$. Fix a coordinate $j\in\iota$ and use D5 to simplify the vector for $e_{q.1}\cdot c\cdot b_j$. This yields, for every infinite place $v$,

$$
\sum_{k\in I_K} t_{(k,j)}\,v(e_k)\,v(c)=0.
$$

Since $c\neq0$, the embedding $v(c)$ is nonzero, so

$$
\sum_{k\in I_K} t_{(k,j)}\,v(e_k)=0
$$

for every $v$. Applying D4 to the function $k\mapsto t_{(k,j)}$ gives $t_{(k,j)}=0$ for all $k$. Since $j$ was arbitrary, all coefficients vanish.

D7. `Formalism.HN.PlaceLattice.discrete_span_of_linIndep`

Let $E$ be a finite-dimensional real inner product space, let $\iota'$ be any type, and let $f:\iota'\to E$. If $f$ is linearly independent over $\mathbb R$, then the $\mathbb Z$-span

$$
\operatorname{span}_{\mathbb Z}\{f_i : i\in\iota'\}
$$

as a submodule of $E$ has the discrete topology inherited from $E$. The family $f$ is implicit; the linear-independence hypothesis is explicit.

Proof. Since $f$ is $\mathbb R$-linearly independent and $E$ is finite-dimensional, the index type $\iota'$ is finite. Extend the coordinate map on the real span of $f$ to a real linear map $\psi:E\to(\iota'\to\mathbb R)$. This map sends the $\mathbb Z$-span of $f$ into the $\mathbb Z$-span of the standard basis of $\mathbb R^{\iota'}$, which is discrete. The restricted map on the $\mathbb Z$-span is continuous and injective. By the criterion that a continuous injective map into a discrete space makes the domain discrete, the $\mathbb Z$-span of $f$ is discrete.

D8. `Formalism.HN.PlaceLattice.zl_span_eq`

Let $E$ be a finite-dimensional real inner product space, let $\rho:V\to E$ be an additive map, let $\iota'$ be finite, and let $e:\iota'\to V$. Then the $\mathbb Z$-submodule of $E$ obtained by applying $\operatorname{zl}(\rho,-)$ to the $\mathcal O_K$-span of the range of $e$ equals the $\mathbb Z$-span of the family

$$
(k,j)\in I_K\times\iota'
\;\longmapsto\;
\rho\bigl(\operatorname{integralBasis}_K(k)\cdot e_j\bigr),
$$

where the scalar multiplication is the $\mathcal O_K$-action on $V$. The explicit parameters are $\rho,e$; the types $E,\iota'$ are implicit.

Proof. The chosen $\mathbb Z$-basis `RingOfIntegers.basis K` of $\mathcal O_K$ has $\mathbb Z$-span equal to all of $\mathcal O_K$. The lemma on spans under a spanning set rewrites the $\mathcal O_K$-span of the range of $e$ as the $\mathbb Z$-span of the products of the chosen integral basis with the $e_j$. Identifying this product set with the product-indexed family over $I_K\times\iota'$ gives the displayed range. Applying $\operatorname{zl}(\rho,-)$ is taking the image under $\rho$; the image of a span is the span of the images, which yields the claimed equality.

D9. `Formalism.HN.PlaceLattice.linIndep_int`

Let $E$ be a finite-dimensional real inner product space, let $\rho:V\to E$ be an additive map that is injective, let $\iota'$ be finite, and let $e:\iota'\to V$. Assume $e$ is linearly independent over $K$. Then the family

$$
(k,j)\in I_K\times\iota'
\;\longmapsto\;
\rho\bigl(\operatorname{integralBasis}_K(k)\cdot e_j\bigr)
$$

is linearly independent over $\mathbb Z$. The explicit parameters are $\rho,h\rho,e,he$.

Proof. The integral basis `integralBasis K` is $\mathbb Z$-linearly independent. Since $e$ is $K$-linearly independent, the family of products $\operatorname{integralBasis}_K(k)\cdot e_j$ is $\mathbb Z$-linearly independent. Because $\rho$ is injective as an additive map, it is an injective $\mathbb Z$-linear map, and an injective linear map preserves linear independence. This gives the stated $\mathbb Z$-linear independence.

D10. `Formalism.HN.PlaceLattice.rk_span_eq`

Let $E$ be a finite-dimensional real inner product space, let $\rho:V\to E$ be an injective additive map, let $\iota'$ be finite, and let $e:\iota'\to V$ be linearly independent over $K$. Then

$$
\operatorname{rk}\bigl(\rho,\operatorname{span}_{\mathcal O_K}\{e_j:j\in\iota'\}\bigr)
=
[K:\mathbb Q]\cdot |\iota'|.
$$

Here $\operatorname{rk}(\rho,N)$ is $\operatorname{finrank}_{\mathbb Z}(\operatorname{zl}(\rho,N))$. The explicit parameters are $\rho,h\rho,e,he$.

Proof. Unfold $\operatorname{rk}$. By D8, rewrite $\operatorname{zl}(\rho,\operatorname{span}_{\mathcal O_K}\{e_j\})$ as the $\mathbb Z$-span of the family from D9. That family is $\mathbb Z$-linearly independent by D9, so the $\mathbb Z$-finrank of its span equals the cardinality of its index set, namely $|I_K|\cdot|\iota'|$. The chosen integral basis index has cardinality $\operatorname{finrank}_{\mathbb Z}\mathcal O_K$, which equals $[K:\mathbb Q]$. Hence the displayed equality follows.

D11. `Formalism.HN.PlaceLattice.exists_denom`

Let $\iota'$ be finite, let $e:\iota'\to V$, and let $N$ be a finitely generated $\mathcal O_K$-submodule of $V$. Assume every $x\in N$ lies in the $K$-linear span of the range of $e$. Then there exists a nonzero integer $y$ such that

$$
N\subseteq
\operatorname{span}_{\mathcal O_K}\bigl\{ (y^{-1}\cdot e_j): j\in\iota'\bigr\},
$$

where $y^{-1}$ is taken in $K$. The explicit parameters are $e,N,hN,hsub$, where $hN$ is finite generation and $hsub$ is the span hypothesis.

Proof. Choose a finite generating set $S$ of $N$. For each generator $x\in S$, the hypothesis gives coefficients $c_{x,j}\in K$ with

$$
x=\sum_{j\in\iota'} c_{x,j}\,e_j.
$$

Apply the existence of integral multiples to the finite set of all these coefficients. This gives a nonzero integer $y$ such that every $y c_{x,j}$ is integral over $\mathbb Z$, hence lies in $\mathcal O_K$. Then

$$
x=\sum_{j\in\iota'} (y c_{x,j})\cdot (y^{-1} e_j),
$$

with all coefficients $y c_{x,j}\in\mathcal O_K$. Therefore each generator of $N$ lies in the stated $\mathcal O_K$-span, and since the generators span $N$, the whole submodule $N$ is contained in it.

D12. `Formalism.HN.place_lattice_structure`

This theorem has no explicit parameters and asserts the proposition `Formalism.HN.PlLat`.

Proof. Unfold `PlLat`. Fix a number field $K$ in `Type` with the listed structures, a $K$-module $V$ with the listed additive, module, and scalar-tower structures, a finite decidable index type $\iota$, a $K$-basis $b$ of $V$, a family $X$ of complex square matrices at the infinite places with every determinant a unit, and a finitely generated $\mathcal O_K$-submodule $L\subseteq V$. Let $\rho=\operatorname{realize}(b,X)$. The goal has three parts.

First, show that $\rho$ is a lattice on $L$. By D3, $\rho$ is injective, so it is injective on $L$. For discreteness, apply D11 with $e=b$ and $N=L$: since $L$ is finitely generated and every element of $V$ lies in the $K$-span of the basis $b$, there is a nonzero integer $y$ such that

$$
L\subseteq \operatorname{span}_{\mathcal O_K}\{y^{-1}b_i:i\in\iota\}.
$$

Let $M$ be this larger $\mathcal O_K$-span. Since $y^{-1}\neq0$, D6 shows that the family

$$
(k,i)\mapsto \rho(\operatorname{integralBasis}_K(k)\cdot y^{-1}\cdot b_i)
$$

is $\mathbb R$-linearly independent. By D8, $\operatorname{zl}(\rho,M)$ is the $\mathbb Z$-span of this family, and by D7 it is discrete. Because $L\subseteq M$, monotonicity of `zl` gives $\operatorname{zl}(\rho,L)\subseteq\operatorname{zl}(\rho,M)$. The inclusion map is continuous and injective, so $\operatorname{zl}(\rho,L)$ is discrete. Thus $\rho$ is a lattice on $L$.

Second, prove the rank formula. Choose a finite $K$-linearly independent family $t$ in $L$ whose $K$-span is the $K$-span of $L$, so that its cardinality is $\operatorname{rk}_K L$. Let $A$ be the $\mathcal O_K$-span of $t$; since $t\subseteq L$, we have $A\subseteq L$. Apply D11 again, now to the family $t$, to obtain a nonzero integer $z$ with

$$
L\subseteq B:=\operatorname{span}_{\mathcal O_K}\{z^{-1}t_j:j\in J\}.
$$

The family $z^{-1}t$ remains $K$-linearly independent. By D10, both

$$
\operatorname{rk}(\rho,A)
\quad\text{and}\quad
\operatorname{rk}(\rho,B)
$$

equal $[K:\mathbb Q]\cdot |J|$. Since $A\subseteq L\subseteq B$, we have

$$
\operatorname{zl}(\rho,A)\subseteq \operatorname{zl}(\rho,L)\subseteq \operatorname{zl}(\rho,B).
$$

Using the auxiliary monotonicity of `zl` and the auxiliary fact that a $\mathbb Z$-submodule has finrank no larger than a finite $\mathbb Z$-supermodule, and using that $\operatorname{zl}(\rho,B)$ is finite as a $\mathbb Z$-module, we get

$$
\operatorname{finrank}_{\mathbb Z}\operatorname{zl}(\rho,A)
\le
\operatorname{finrank}_{\mathbb Z}\operatorname{zl}(\rho,L)
\le
\operatorname{finrank}_{\mathbb Z}\operatorname{zl}(\rho,B).
$$

The two outer quantities are equal, so $\operatorname{rk}(\rho,L)=[K:\mathbb Q]\cdot\operatorname{rk}_K L$.

Third, prove positivity of `ht`. Unfold the definition of `ht b X L`. It is the product of

$$
2^{\operatorname{nPl}(K)\operatorname{rk}_K L},\qquad
|\operatorname{disc}(K)|^{-\operatorname{rk}_K L/2},\qquad
\operatorname{covol}(\operatorname{zl}(\rho,L)).
$$

The first factor is positive. The discriminant is nonzero, so its absolute value is positive, and a real power of a positive number is positive. The final factor is positive by `Formalism.F.covol_pos`, using the discreteness of $\operatorname{zl}(\rho,L)$ already proved. Hence the product is positive.
