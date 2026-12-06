---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/NablaLKBasis.lean"
declarations: ["Formalism.GradedWeylDivisibility.nablaLKBasis_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "97a756d7ef0fe6403ab62068ca6e1ebda86f7e0d7425546809e7f10b7580c935", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 1, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`, with `MvPolynomial` opened, and it is contained in a `noncomputable section`. It introduces no ambient variables, notation, or assumptions beyond those occurring in the two declarations below. The module contains exactly these two theorems, in this order.

In D1, the types $R$, $K$, and $\iota$ are explicitly required to lie in `Type` (universe $0$), not in arbitrary universes. The natural numbers $k,n$ are parameters, and $\nu : \operatorname{Fin} n \to \mathbb N$.

D2 has no explicit type parameters at the theorem level: its hypotheses and conclusion are named propositions. The conclusion `NablaLKBasis` quantifies over $R,K,\iota$ in `Type` (universe $0$).

---

## D1. `Formalism.GradedWeylDivisibility.span_map_weightBasis_eq_dualWeyl`

Let $R$ be a commutative ring in `Type` and an integral domain. Let $K$ be a field in `Type`, equipped with an $R$-algebra structure. Let $k,n \in \mathbb N$, let $\nu : \operatorname{Fin} n \to \mathbb N$, let $\iota$ be a type in `Type`, let

$$
b : \iota \to \operatorname{MvPolynomial}(\operatorname{Fin} k \times \operatorname{Fin} n, R),
$$

and let

$$
\mu : \iota \to (\operatorname{Fin} k \to \mathbb N).
$$

Assume

$$
hb : \operatorname{IsWeightBasis}(R,k,n,\nu,b,\mu).
$$

Then

$$
\operatorname{span}_{K}\left\{\operatorname{map}(\operatorname{algebraMap}_{R,K})(b_i) \mid i \in \iota\right\}
=
\operatorname{dualWeyl}(K,k,n,\nu).
$$

Here the span is taken as a $K$-submodule of

$$
\operatorname{MvPolynomial}(\operatorname{Fin} k \times \operatorname{Fin} n, K),
$$

and `map (algebraMap R K)` is coefficient extension along the algebra map $R \to K$.

### Proof description

The proof proves the two inclusions by antisymmetry.

For the inclusion from left to right, use `Submodule.span_le`. For each generator

$$
\operatorname{map}(\operatorname{algebraMap}_{R,K})(b_i),
$$

the span equality contained in $hb$ shows that $b_i \in \operatorname{dualWeyl}(R,k,n,\nu)$. Then the coefficient-extension property `dualWeylMap` for the ring homomorphism $\operatorname{algebraMap}_{R,K}$ shows

$$
\operatorname{map}(\operatorname{algebraMap}_{R,K})(b_i)
\in \operatorname{dualWeyl}(K,k,n,\nu).
$$

Thus the $K$-span of these generators is contained in $\operatorname{dualWeyl}(K,k,n,\nu)$.

For the reverse inclusion, first use `standardMonomialSpanDomain K k n ν` to rewrite $\operatorname{dualWeyl}(K,k,n,\nu)$ as the $K$-span of standard monomials, namely bideterminants over $K$ whose shape degrees are $\nu$. Take one such bideterminant

$$
\operatorname{bideterminant}(K, sz, hsz, I)
$$

with $\operatorname{shapeDeg}(sz)=\nu$. The theorem `ldlat_map_bidet` identifies it as the coefficient extension along $\operatorname{algebraMap}_{R,K}$ of the corresponding bideterminant over $R$:

$$
\operatorname{bideterminant}(K, sz, hsz, I)
=
\operatorname{map}(\operatorname{algebraMap}_{R,K})
\bigl(\operatorname{bideterminant}(R, sz, hsz, I)\bigr).
$$

The theorem `bidetMem` together with the equality $\operatorname{shapeDeg}(sz)=\nu$ shows that the $R$-bideterminant lies in $\operatorname{dualWeyl}(R,k,n,\nu)$. By the span equality in $hb$, it therefore lies in the $R$-span of the family $b$. Mapping this membership along $\operatorname{algebraMap}_{R,K}$ and using the identification of the image of a span with the span of the images, together with restriction of scalars from $K$ to $R$, gives membership in the desired $K$-span of the mapped $b_i$. Hence

$$
\operatorname{dualWeyl}(K,k,n,\nu)
\subseteq
\operatorname{span}_{K}\left\{\operatorname{map}(\operatorname{algebraMap}_{R,K})(b_i) \mid i \in \iota\right\}.
$$

The two inclusions give the stated equality.

---

## D2. `Formalism.GradedWeylDivisibility.nablaLKBasis_of`

The theorem has two hypotheses, in order:

$$
h_1 : \operatorname{RowActMul},
\qquad
h_2 : \operatorname{SSBasis}.
$$

It concludes

$$
\operatorname{NablaLKBasis}.
$$

The second hypothesis $h_2$ is not used in the proof.

### Proof description

The proof unfolds `NablaLKBasis`. Thus it fixes a commutative ring $R$ which is an integral domain, a field $K$, an $R$-algebra structure on $K$, an injective algebra map $R \to K$, natural numbers $k,n$, a weight $\nu : \operatorname{Fin} n \to \mathbb N$, an index type $\iota$, a family

$$
b : \iota \to \operatorname{MvPolynomial}(\operatorname{Fin} k \times \operatorname{Fin} n, R),
$$

weights $\mu : \iota \to (\operatorname{Fin} k \to \mathbb N)$, a hypothesis

$$
hb : \operatorname{IsWeightBasis}(R,k,n,\nu,b,\mu),
$$

a matrix $g$ over $K$ of size $k \times k$, and a proof that $\det g$ is a unit. It must prove two facts about the family

$$
i \mapsto \operatorname{rowAct}_{K}(g^{-1})\bigl(\operatorname{map}(\operatorname{algebraMap}_{R,K})(b_i)\bigr):
$$

first, that this family is linearly independent over $K$; second, that its $K$-span is $\operatorname{dualWeyl}(K,k,n,\nu)$.

Before proving these two facts, the proof establishes an auxiliary stability statement: for every matrix $A$ over $K$ and every polynomial $P$,

$$
P \in \operatorname{dualWeyl}(K,k,n,\nu)
\implies
\operatorname{rowAct}_{K}(A)(P) \in \operatorname{dualWeyl}(K,k,n,\nu).
$$

This is proved by checking the two defining parts of `dualWeyl`.

For the weighted-homogeneous part, each variable $X_v$ is sent by the row action to

$$
\sum_{b \in \operatorname{Fin} k} A_{v.1,b}\, X_{(b,v.2)}.
$$

All summands have the same `colW`-weight as $X_v$, because `colW` depends only on the column index. Therefore the row action preserves weighted homogeneity; decomposing a polynomial into monomials and using multiplicativity on products gives the required weighted-homogeneous statement.

For the linear equations cutting out `dualWeyl`, the proof introduces an auxiliary algebra endomorphism $A'$ on polynomials in variables

$$
\operatorname{Option}(\operatorname{Fin} k \times \operatorname{Fin} n)
$$

which fixes the `none` variable and acts by $A$ on the `some` variables. It checks that the row action commutes with each `colAddGen K l j` and with the rename map `some`. Hence if $P$ satisfies

$$
(\operatorname{colAddGen} K l j)(P)
=
(\operatorname{rename}\ \operatorname{some})(P),
$$

then the same equation holds after applying the row action to $P$. This proves the auxiliary stability statement.

For linear independence, apply `ldlat_linInd_base` to the injective algebra map $R \to K$ and the linear-independence component of $hb$. This gives linear independence over $K$ of the family

$$
i \mapsto \operatorname{map}(\operatorname{algebraMap}_{R,K})(b_i).
$$

Then apply the $K$-linear map $\operatorname{rowAct}_{K}(g^{-1})$. To see it is injective, suppose two elements have the same image. Applying $\operatorname{rowAct}_{K}(g)$ to both sides and using `ldlat_rowAct_inv_left` with $h_1$ and the unit determinant hypothesis gives equality of the original elements. Therefore the transformed family is linearly independent over $K$.

For the span, let $S$ be the range of the mapped family

$$
i \mapsto \operatorname{map}(\operatorname{algebraMap}_{R,K})(b_i).
$$

The range of the transformed family is the image of $S$ under $\operatorname{rowAct}_{K}(g^{-1})$. Hence its $K$-span is

$$
\operatorname{rowAct}_{K}(g^{-1})
\bigl(\operatorname{span}_{K}(S)\bigr).
$$

By D1, applied to $hb$, one has

$$
\operatorname{span}_{K}(S)=\operatorname{dualWeyl}(K,k,n,\nu).
$$

So it remains to show

$$
\operatorname{rowAct}_{K}(g^{-1})\bigl(\operatorname{dualWeyl}(K,k,n,\nu)\bigr)
=
\operatorname{dualWeyl}(K,k,n,\nu).
$$

The inclusion from left to right follows from the auxiliary stability statement with $A=g^{-1}$. For the reverse inclusion, take $P\in \operatorname{dualWeyl}(K,k,n,\nu)$. The auxiliary stability statement with $A=g$ gives

$$
\operatorname{rowAct}_{K}(g)(P)\in \operatorname{dualWeyl}(K,k,n,\nu).
$$

Then `ldlat_rowAct_inv_right` with $h_1$ and the unit determinant hypothesis gives

$$
\operatorname{rowAct}_{K}(g^{-1})\bigl(\operatorname{rowAct}_{K}(g)(P)\bigr)=P.
$$

Thus $P$ lies in the image. This proves the desired span equality.

Combining the linear independence and span equality gives `NablaLKBasis`.
