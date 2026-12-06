---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/HeckeConvolutionMemHolds.lean"
declarations: ["Formalism.UG.P.conv_mul_right", "Formalism.UG.P.conv_mul_left", "Formalism.UG.P.conv_biInv", "Formalism.UG.P.conv_finDosetSupp", "Formalism.UG.P.hecke_convolution_mem_holds", "Formalism.UG.P.convolution_count_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bad91bca79cf21b71f8999325e96d704022af7be0ed8bd62301ac79635eb8b3c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.UG.P`. The module is a noncomputable section and opens the namespace `Formalism.UG`, so names such as `conv`, `IsBiInv`, `FinDosetSupp`, `IsCommensurated`, `Hecke`, `dosetInd`, `HeckeConvMem`, and `ConvCount` refer to the corresponding declarations in `Formalism.UG` listed in the reference material.

There is an ambient implicit type variable $G$ with a group structure. All type parameters occurring below lie in `Type`, not in a higher universe. Thus $G$ is a type with `Group G`, and $k$ is a type with `CommRing k`. For a coset $x\in G/K$, the notation $x.out$ denotes the chosen representative of that coset.

The first four declarations use the ambient implicit $G$. The last two declarations are closed propositions with no explicit parameters; the propositions themselves quantify over all relevant $G,K,k,\dots$.

## D1. `Formalism.UG.P.conv_mul_right`

Let $k$ be a commutative ring, let $K\le G$, and let $f_1,f_2:G\to k$. Assume $f_2$ is bi-$K$-invariant, i.e. `Formalism.UG.IsBiInv K f₂`. For every $g:G$ and every $b:K$,

$$
\operatorname{conv}_K(f_1,f_2)(g\cdot b)
=
\operatorname{conv}_K(f_1,f_2)(g),
$$

where $b$ is coerced from $K$ to $G$.

The parameter order is: $k$ implicit; $K$, $f_1$, $f_2$, the proof of `IsBiInv K f₂`, $g$, and $b$ explicit. The group $G$ and its group structure are implicit ambient parameters.

Proof: unfold the convolution as a finite sum over cosets $x\in G/K$. It is enough to compare the summands for every coset. Apply bi-invariance of $f_2$ with left subgroup element $1_K$, right subgroup element $b$, and argument $x.out^{-1}g$. This gives

$$
f_2\bigl(x.out^{-1}g\, b\bigr)=f_2(x.out^{-1}g).
$$

After reassociation, the left side is the second factor appearing in the summand for $g\cdot b$. The first factor is unchanged, so all summands agree.

## D2. `Formalism.UG.P.conv_mul_left`

Let $k$ be a commutative ring, let $K\le G$, and let $f_1,f_2:G\to k$. Assume both $f_1$ and $f_2$ are bi-$K$-invariant, with proofs of `Formalism.UG.IsBiInv K f₁` and `Formalism.UG.IsBiInv K f₂`. For every $a:K$ and $g:G$,

$$
\operatorname{conv}_K(f_1,f_2)(a\cdot g)
=
\operatorname{conv}_K(f_1,f_2)(g),
$$

where $a$ is coerced from $K$ to $G$.

The parameter order is: $k$ implicit; $K$, $f_1$, $f_2$, the proof of `IsBiInv K f₁`, the proof of `IsBiInv K f₂`, $a$, and $g$ explicit.

Proof: first show that for every coset $y\in G/K$ there exists $c:K$ such that

$$
(a\cdot y).out = a\cdot y.out\cdot c.
$$

This uses the quotient representative relation `QuotientGroup.mk_out_eq_mul` together with the fact that $a\cdot y$ is the coset of $a\cdot y.out$. Then unfold the convolution and reindex the finite sum over all cosets by the permutation of $G/K$ induced by left multiplication by $a$. For a coset $y$, write $(a\cdot y).out=a\cdot y.out\cdot c$. Applying bi-invariance of $f_1$ with subgroup elements $a,c$ gives

$$
f_1(a\cdot y.out\cdot c)=f_1(y.out).
$$

Also,

$$
(a\cdot y.out\cdot c)^{-1}(a\cdot g)
=
c^{-1}(y.out^{-1}g)1,
$$

so applying bi-invariance of $f_2$ with left element $c^{-1}$ and right element $1$ gives

$$
f_2\bigl((a\cdot y.out\cdot c)^{-1}(a\cdot g)\bigr)
=
f_2(y.out^{-1}g).
$$

Thus the reindexed summand equals the original summand at $y$, so the finite sums agree.

## D3. `Formalism.UG.P.conv_biInv`

Let $k$ be a commutative ring, let $K\le G$, and let $f_1,f_2:G\to k$. Assume $f_1$ and $f_2$ are both bi-$K$-invariant, with proofs of `Formalism.UG.IsBiInv K f₁` and `Formalism.UG.IsBiInv K f₂`. Then the convolution $\operatorname{conv}_K(f_1,f_2)$ is itself bi-$K$-invariant:

$$
\text{Formalism.UG.IsBiInv K (Formalism.UG.conv K f₁ f₂)}.
$$

Explicitly, for every $a,b:K$ and every $g:G$,

$$
\operatorname{conv}_K(f_1,f_2)(a\cdot g\cdot b)
=
\operatorname{conv}_K(f_1,f_2)(g).
$$

The parameter order is: $k$ implicit; $K$, $f_1$, $f_2$, the proof of `IsBiInv K f₁`, and the proof of `IsBiInv K f₂` explicit.

Proof: take arbitrary $a,b:K$ and $g:G$. First apply D1 `conv_mul_right` with the bi-invariance proof for $f_2$, to the element $a\cdot g$ and right multiplier $b$. This gives

$$
\operatorname{conv}_K(f_1,f_2)(a\cdot g\cdot b)
=
\operatorname{conv}_K(f_1,f_2)(a\cdot g).
$$

Then apply D2 `conv_mul_left` with the bi-invariance proofs for both $f_1$ and $f_2$, to the element $a$ and argument $g$. This gives

$$
\operatorname{conv}_K(f_1,f_2)(a\cdot g)
=
\operatorname{conv}_K(f_1,f_2)(g).
$$

Combining the two equalities proves the required bi-invariance.

## D4. `Formalism.UG.P.conv_finDosetSupp`

Let $k$ be a commutative ring, let $K\le G$ be a subgroup, and assume $K$ is commensurated, i.e. `Formalism.UG.IsCommensurated K`. Let $f_1,f_2:G\to k$. Assume $f_1$ has finite double-coset support, `Formalism.UG.FinDosetSupp K f₁`, and $f_2$ has finite double-coset support, `Formalism.UG.FinDosetSupp K f₂`. Then their convolution has finite double-coset support:

$$
\text{Formalism.UG.FinDosetSupp K (Formalism.UG.conv K f₁ f₂)}.
$$

The parameter order is: $k$ implicit; $K$ implicit; the commensurability proof $hK$ explicit; $f_1$ and $f_2$ explicit; the finite-support proofs for $f_1$ and $f_2$ explicit. No bi-invariance assumption is made.

Proof: work classically. Let

$$
X=\{x\in G/K : f_1(x.out)\ne 0\}.
$$

By the reference result `finite_support_cosets` applied to $hK$ and the finite-support proof for $f_1$, the set $X$ is finite. From the finite-support proof for $f_2$, choose a finite set $S_2\subseteq G$ such that whenever $f_2(y)\ne 0$, there are $t\in S_2$ and $a,b\in K$ with $y=a t b$.

Define

$$
T=
\bigcup_{t\in S_2}
\bigcup_{x\in X}
\bigcup_{\substack{y\in G/K\\ y.out\in K t K}}
\{x.out\cdot y.out\}.
$$

This set is finite: $S_2$ is finite, $X$ is finite, and for each fixed $t$, the set of cosets $y$ with $y.out\in KtK$ is finite by the reference result `finite_cosets_in_doset` applied to $hK$ and $t$.

We show that $T$ witnesses finite double-coset support for the convolution. Suppose $g:G$ and $\operatorname{conv}_K(f_1,f_2)(g)\ne 0$. Since the convolution is a finite sum over $G/K$, there exists a coset $x\in G/K$ such that

$$
f_1(x.out)\, f_2(x.out^{-1}g)\ne 0.
$$

Thus $f_1(x.out)\ne 0$, so $x\in X$, and $f_2(x.out^{-1}g)\ne 0$. By the choice of $S_2$, there exist $t\in S_2$ and $a,b\in K$ such that

$$
x.out^{-1}g = a t b.
$$

Using the quotient representative relation, choose $c\in K$ with

$$
((a t)K).out = a t c.
$$

Let $s=x.out\cdot ((a t)K).out$. Then $s\in T$, because $t\in S_2$, $x\in X$, and $((a t)K).out=a t c\in KtK$. Finally,

$$
g = x.out\,(x.out^{-1}g)
= x.out\,a t b
= s\,(c^{-1}b),
$$

so $g=1\cdot s\cdot(c^{-1}b)$ with $1\in K$ and $c^{-1}b\in K$. Hence every nonzero value of the convolution is supported in finitely many double cosets, proving `FinDosetSupp K (conv K f₁ f₂)`.

## D5. `Formalism.UG.P.hecke_convolution_mem_holds`

This theorem has no explicit parameters. It asserts the proposition `Formalism.UG.HeckeConvMem`, whose content is:

For every type $G$ with a group structure, every subgroup $K\le G$, every commutative ring $k$, and every proof that $K$ is commensurated (`Formalism.UG.IsCommensurated K`), if $f_1\in$ `Formalism.UG.Hecke k K` and $f_2\in$ `Formalism.UG.Hecke k K`, then

$$
\operatorname{conv}_K(f_1,f_2)\in \text{Formalism.UG.Hecke k K}.
$$

Proof: introduce arbitrary $G,K,k$, the commensurability proof $hK$, and elements $f_1,f_2$ of `Hecke k K`. By the definition of `Hecke`, membership of $f_1$ and $f_2$ means each satisfies both `IsBiInv K` and `FinDosetSupp K`. Split the two membership hypotheses into their two components. Apply D3 `conv_biInv` to the two bi-invariance components to obtain `IsBiInv K (conv K f₁ f₂)`. Apply D4 `conv_finDosetSupp` with $hK$ and the two finite-support components to obtain `FinDosetSupp K (conv K f₁ f₂)`. Combining these two conclusions gives membership of the convolution in `Hecke k K`, which is exactly `HeckeConvMem`.

## D6. `Formalism.UG.P.convolution_count_holds`

This theorem has no explicit parameters. It asserts the proposition `Formalism.UG.ConvCount`, whose content is:

For every type $G$ with a group structure, every subgroup $K\le G$, every commutative ring $k$, and every proof that $K$ is commensurated (`Formalism.UG.IsCommensurated K`), for all $a,b,g:G$,

$$
\operatorname{conv}_K(\operatorname{dosetInd}_{k,K}(a),\operatorname{dosetInd}_{k,K}(b))(g)
=
\left(
\operatorname{Nat.card}
\left\{
x\in G/K
\;\middle|\;
x.out\in K a K
\ \text{and}\
x.out^{-1}g\in K b K
\right\}
\right)\text{ cast to }k.
$$

Here $K a K$ means `DoubleCoset.doubleCoset a (K : Set G) K`, and $K b K$ means `DoubleCoset.doubleCoset b (K : Set G) K`. The right side is the natural-number cardinality of the displayed set of cosets, regarded as an element of $k$ via the natural cast.

Proof: work classically. Fix $hK$, $a,b,g$, and define

$$
S=
\left\{
x\in G/K
\;\middle|\;
x.out\in K a K
\ \text{and}\
x.out^{-1}g\in K b K
\right\}.
$$

First, $S$ is finite. Indeed, its first defining condition puts $S$ inside the finite set of cosets whose representative lies in $K a K$, and that set is finite by the reference result `finite_cosets_in_doset` applied to $hK$ and $a$. More explicitly, `DoubleCoset.mem_doubleCoset` converts the first condition into the form required by `finite_cosets_in_doset`.

Next, for each coset $x\in G/K$, evaluate the summand of the convolution:

$$
\operatorname{dosetInd}_{k,K}(a)(x.out)\,
\operatorname{dosetInd}_{k,K}(b)(x.out^{-1}g).
$$

The first factor is the indicator of the double coset $K a K$ evaluated at $x.out$. The second factor is the indicator of the double coset $K b K$ evaluated at $x.out^{-1}g$. Their product is therefore $1$ exactly when both double-coset conditions hold, i.e. exactly when $x\in S$, and it is $0$ otherwise. Thus the summand equals the indicator function of $S$.

Now rewrite the convolution finite sum using this pointwise equality. Since $S$ is finite, the sum over all cosets reduces to the sum over the finite set $S$, and on each element of $S$ the summand is $1$. Therefore the total sum is the cardinality of $S$, cast into $k$. This proves the stated equality. The final identification of the finite sum with `Nat.card S` uses `Nat.card_coe_set_eq` and `Set.ncard_eq_toFinset_card`, together with the finite set `S.toFinset` obtained from the finiteness proof.
