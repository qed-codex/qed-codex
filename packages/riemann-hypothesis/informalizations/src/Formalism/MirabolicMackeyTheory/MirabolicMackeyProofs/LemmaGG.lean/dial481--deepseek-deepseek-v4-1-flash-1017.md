---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/LemmaGG.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.gg_len_range", "Formalism.EigenvalueLevelCeiling.gg_len_split", "Formalism.EigenvalueLevelCeiling.lemmaGG_of", "Formalism.EigenvalueLevelCeiling.good_index_GG", "Formalism.EigenvalueLevelCeiling.data_trace"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4ef8f67047226d6c9f6f037642f4c9b726c4f33a5cde6ea702e1fd43b6a56adb", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 5, "verified": 5, "wrong": 5}
---

# Setting

All declarations live in the namespace `Formalism.EigenvalueLevelCeiling`. The module opens `Module`, `NumberField`, `IsDedekindDomain`, and `Formalism.DivisionValues`.

For an $R$-module $M$, write $\ell_R(M)$ for `Module.length R M`, valued in $\mathbb N_\infty$. In the abstract part, $R$ is a commutative ring, $Y,Q,Z,\iota$ are universe-polymorphic types, and the relevant additive/commutative-group and module structures are as stated. In the concrete part, $K$ is a field, a number field, and a star ring, all in Lean’s `Type`; $Z$ is an additive commutative group in `Type`, equipped with a $K$-module structure, an $\mathcal O_K$-module structure, and a scalar tower $\mathcal O_K\to K\to Z$. Here $\mathcal O_K$ denotes the ring of integers of $K$. Group types such as $P,U$ used in the concrete declarations are also in `Type`. The only declaration marked noncomputable is `ggE`.

The symbols `eig`, `cut`, `sc`, `lix`, `locLen`, `localization₂`, `IsLatIn`, `IsMackey`, `IdxScaleIn`, `LemmaGG`, and `DataTrace` have the meanings given in the reference material. In particular, `cut W A = A ⊓ W` for the $K$-subspace $W$ regarded as an $\mathcal O_K$-submodule, and `sc a A` is the image of $A$ under multiplication by $a\in K$.

## D1. `Formalism.EigenvalueLevelCeiling.gg_len_range`

Let $R$ be a commutative ring, let $Y,Q$ be $R$-modules, let $\iota$ be a finite type with decidable equality, let $n\in R$, let

$$
s_i:Y\to_R Q,\qquad t_i:Q\to_R Y \quad (i\in\iota)
$$

be $R$-linear maps, and assume

$$
t_i(s_j(y))=
\begin{cases}
n\cdot y,& i=j,\\
0,& i\neq j
\end{cases}
\qquad(i,j\in\iota,\ y\in Y).
$$

Then

$$
|\iota|_{\mathbb N_\infty}\cdot
\ell_R\!\left(\operatorname{im}(n\cdot 1_Y)\right)
\le \ell_R(Q),
$$

where $|\iota|_{\mathbb N_\infty}$ is the cardinality of $\iota$ regarded in $\mathbb N_\infty$, and $\operatorname{im}(n\cdot 1_Y)$ is the range of multiplication by $n$ on $Y$.

Proof. Put $N_Y=\operatorname{im}(n\cdot 1_Y)$. The product length formula gives

$$
\ell_R(\iota\to N_Y)=|\iota|\cdot \ell_R(N_Y).
$$

The map $T=\prod_i t_i:Q\to \prod_i Y$ has range length at most $\ell_R(Q)$, since its restriction to its range is surjective. The coordinatewise inclusion $\prod_i N_Y\to \prod_i Y$ lands in the range of $T$: for $f\in\prod_i N_Y$, choose $y_i$ with $n y_i=f_i$, and then $\sum_j s_j(y_j)$ maps under $T$ to $f$, using the displayed identity. Hence the coordinatewise inclusion is an injection from $\prod_i N_Y$ into the range of $T$. Therefore

$$
|\iota|\cdot \ell_R(N_Y)
\le \ell_R(\operatorname{range}T)
\le \ell_R(Q).
$$

## D2. `Formalism.EigenvalueLevelCeiling.gg_len_split`

Let $R$ be a commutative ring, let $Y$ be an $R$-module, and let $f:Y\to_R Y$ be $R$-linear. Then

$$
\ell_R(Y)=
\ell_R(\operatorname{range} f)+
\ell_R\!\left(Y/\operatorname{range} f\right).
$$

Proof. Apply the length additivity theorem to the short exact sequence

$$
0\to \operatorname{range} f \to Y \to Y/\operatorname{range} f \to 0,
$$

using the inclusion of the range, the quotient map, injectivity of the inclusion, surjectivity of the quotient map, and exactness of this sequence.

## D3. `Formalism.EigenvalueLevelCeiling.gg_core`

Let $R$ be a commutative ring, let $Z$ be an $R$-module, let $\iota$ be finite with decidable equality, let $n\in R$, let $A,A',C,B,B'$ be $R$-submodules of $Z$, and let

$$
s_i,t_i:Z\to_R Z\qquad(i\in\iota).
$$

Assume:
1. $s_i(A)\subseteq B$ for all $i\in\iota$;
2. $s_i(A')\subseteq B'$ for all $i\in\iota$;
3. $t_i(B)\subseteq A$ for all $i\in\iota$;
4. $t_i(B')\subseteq A'$ for all $i\in\iota$;
5. for all $i,j\in\iota$ and $a\in A$,
   

$$
t_i(s_j(a))=
   \begin{cases}
   n\cdot a,& i=j,\\
   0,& i\neq j;
   \end{cases}
$$

6. for every $c\in C$ with $c\in A$, there exists $a\in A$ such that $c=n\cdot a$.

Then

$$
|\iota|_{\mathbb N_\infty}\cdot
\ell_R\!\left(A/(A\cap A')\right)
\le
\ell_R\!\left(B/(B\cap B')\right)
+
|\iota|_{\mathbb N_\infty}\cdot
\ell_R\!\left(A/(A\cap C)\right).
$$

Proof. The assumptions $s_i(A')\subseteq B'$ and $t_i(B')\subseteq A'$ imply that the restrictions $s_i:A\to B$ and $t_i:B\to A$ induce well-defined linear maps

$$
\bar s_i:A/(A\cap A')\to B/(B\cap B'),\qquad
\bar t_i:B/(B\cap B')\to A/(A\cap A').
$$

The composition identity in hypothesis 5 descends to the quotients, so

$$
\bar t_i\circ \bar s_j=
\begin{cases}
n\cdot 1,& i=j,\\
0,& i\neq j.
\end{cases}
$$

Applying D1 to these quotient maps gives

$$
|\iota|\cdot
\ell_R\!\left(\operatorname{im}(n\cdot 1_{A/(A\cap A')})\right)
\le
\ell_R\!\left(B/(B\cap B')\right).
$$

Applying D2 to the endomorphism $n\cdot 1$ on $A/(A\cap A')$ gives

$$
\ell_R(A/(A\cap A'))
=
\ell_R(\operatorname{im}(n\cdot 1))+
\ell_R\!\left((A/(A\cap A'))/\operatorname{im}(n\cdot 1)\right).
$$

Hypothesis 6 shows that the natural map

$$
A/(A\cap C)\longrightarrow
(A/(A\cap A'))/\operatorname{im}(n\cdot 1)
$$

is surjective: if $c\in C\cap A$, then $c=n a$ with $a\in A$, so its class is in the image of multiplication by $n$. Hence

$$
\ell_R\!\left((A/(A\cap A'))/\operatorname{im}(n\cdot 1)\right)
\le
\ell_R(A/(A\cap C)).
$$

Combining the inequalities proves the claimed inequality.

## D4. `Formalism.EigenvalueLevelCeiling.ggE`

This is a noncomputable definition. Let $K$ be a field, number field, and star ring, let $Z$ be a $K$-module and $\mathcal O_K$-module with compatible scalar tower, let $P$ be a group in `Type`, let $\rho:P\to \operatorname{GL}_K(Z)$ be a $K$-linear representation, let $U\le P$ be a subgroup with a finite type structure, and let $\psi:P\to \mathcal O_K$. The parameters $K,Z,P$ are implicit; $\rho$, $U$, and $\psi$ are explicit; the finiteness of $U$ is an instance argument.

The definition produces a $K$-linear endomorphism

$$
\operatorname{ggE}(\rho,U,\psi):Z\to_K Z
$$

given by the finite sum

$$
\operatorname{ggE}(\rho,U,\psi)
=
\sum_{u\in U}
\bigl(\psi(u^{-1})\bigr)_K\,\rho(u),
$$

where $\psi(u^{-1})\in \mathcal O_K$ is coerced to $K$ and $\rho(u)$ acts $K$-linearly on $Z$.

## D5. `Formalism.EigenvalueLevelCeiling.ggE_apply`

With the same data as in D4 and for every $x\in Z$,

$$
\operatorname{ggE}(\rho,U,\psi)(x)
=
\sum_{u\in U}
\bigl(\psi(u^{-1})\bigr)_K\,\rho(u)(x).
$$

Proof. Unfold the definition of `ggE` and use that the sum of linear maps acts pointwise, so the sum of the summands applied to $x$ is the sum of the values.

## D6. `Formalism.EigenvalueLevelCeiling.gg_mem_eig`

Let $K$ and $Z$ be as in the concrete setting, let $P$ be a group in `Type`, let $\rho$ be a $K$-linear representation of $P$ on $Z$, let $U\le P$, let $\psi:P\to\mathcal O_K$, and let $z\in Z$. Then

$$
z\in \operatorname{eig}(\rho,U,\psi)
\iff
\forall u\in U,\quad
\rho(u)(z)=\bigl(\psi(u)\bigr)_K\, z.
$$

Here $\operatorname{eig}(\rho,U,\psi)$ is the intersection over $u\in U$ of the kernels of $\rho(u)-\psi(u)\cdot 1$.

Proof. Unfold `eig` as the infimum of the kernels. Membership in the infimum is equivalent to membership in each kernel. Rewriting membership in a kernel of $\rho(u)-\psi(u)\cdot 1$ gives exactly $\rho(u)z=\psi(u)z$.

## D7. `Formalism.EigenvalueLevelCeiling.ggE_mem_eig`

Let $P$ be a group in `Type`, let $\rho$ be a $K$-linear representation of $P$ on $Z$, let $U\le P$ be finite, let $\psi:P\to\mathcal O_K$, assume `IsMackey U ψ`, and let $x\in Z$. Then

$$
\operatorname{ggE}(\rho,U,\psi)(x)\in \operatorname{eig}(\rho,U,\psi).
$$

Proof. From `IsMackey U ψ` use that $\psi(1)=1$ and that $\psi$ is multiplicative on $U$. By D6 it suffices to show, for every $u_0\in U$,

$$
\rho(u_0)\bigl(\operatorname{ggE}(\rho,U,\psi)x\bigr)
=
\bigl(\psi(u_0)\bigr)_K\,\operatorname{ggE}(\rho,U,\psi)x.
$$

Use D5 to expand the sum. Move $\rho(u_0)$ inside the sum and reindex the sum over $U$ by left multiplication by $u_0$. The multiplicativity of $\psi$ on $U$, together with $\psi(u_0^{-1})\psi(u_0)=1$, makes the reindexed sum equal to the scalar multiple by $\psi(u_0)$.

## D8. `Formalism.EigenvalueLevelCeiling.ggE_eig`

With the same hypotheses as D7, assume additionally that $z\in Z$ lies in $\operatorname{eig}(\rho,U,\psi)$. Then

$$
\operatorname{ggE}(\rho,U,\psi)(z)
=
\bigl(|\!U\!|_{\mathbb N}\bigr)_K\, z,
$$

where $|U|_{\mathbb N}$ is the cardinality of $U$, coerced to $K$.

Proof. Expand $\operatorname{ggE}$ using D5. For each $u\in U$, D6 applied to $z\in\operatorname{eig}$ gives

$$
\rho(u)(z)=\bigl(\psi(u)\bigr)_K\,z.
$$

Then

$$
\bigl(\psi(u^{-1})\bigr)_K\rho(u)(z)
=
\bigl(\psi(u^{-1})\psi(u)\bigr)_K z
=
1\cdot z=z,
$$

using multiplicativity on $U$, $\psi(1)=1$, and $u^{-1}u=1$. Thus every summand equals $z$, and the sum over $U$ is $|U|\cdot z$.

## D9. `Formalism.EigenvalueLevelCeiling.ggE_stable`

Let $P$ be a group in `Type`, let $\rho$ be a $K$-linear representation of $P$ on $Z$, let $U\le P$ be finite, let $\psi:P\to\mathcal O_K$, let $L\le_{\mathcal O_K} Z$ be an $\mathcal O_K$-submodule, and assume

$$
\forall g\in P,\quad
L\cdot \rho(g)\subseteq L
$$

where $\rho(g)$ is restricted to an $\mathcal O_K$-linear endomorphism. If $x\in L$, then

$$
\operatorname{ggE}(\rho,U,\psi)(x)\in L.
$$

Proof. Expand `ggE` by D5. The result is a finite sum of terms $\psi(u^{-1})\cdot \rho(u)x$. Since $x\in L$ and $L$ is stable under $\rho(u)$, we have $\rho(u)x\in L$. Since $L$ is an $\mathcal O_K$-submodule, it is closed under multiplication by $\psi(u^{-1})\in\mathcal O_K$. The sum therefore lies in $L$.

## D10. `Formalism.EigenvalueLevelCeiling.mapsTo_locP`

Let $R$ be a commutative ring, let $W$ be an $R$-module, let $p\le R$ be a prime ideal, let $f:W\to_R W$ be $R$-linear, let $X,Y\le_R W$, and assume

$$
\forall x\in X,\quad f(x)\in Y.
$$

Then

$$
\forall x\in \operatorname{localization}_2(p,X),\quad
f(x)\in \operatorname{localization}_2(p,Y).
$$

Here $\operatorname{localization}_2(p,X)=\{x\mid \exists s\notin p,\ s x\in X\}$.

Proof. If $x\in \operatorname{localization}_2(p,X)$, choose $s\notin p$ with $s x\in X$. By linearity,

$$
s f(x)=f(s x).
$$

Since $s x\in X$, the assumption gives $f(s x)\in Y$. Hence $s f(x)\in Y$, so $f(x)\in \operatorname{localization}_2(p,Y)$.

## D11. `Formalism.EigenvalueLevelCeiling.gg_lix_of_le`

Let $K$ and $Z$ be as in the concrete setting, let $w$ be a height-one prime of $\mathcal O_K$, let $A,B\le_{\mathcal O_K} Z$, and assume $B\le A$. Then

$$
\operatorname{lix}(w,A,B)
=
\bigl(\operatorname{locLen}(w.\mathrm{asIdeal},A,B)\bigr)_{\mathbb Z}.
$$

Here the right-hand side is the natural number `locLen` coerced to an integer.

Proof. Unfold `lix` and `lidx`. Since $B\le A$, one has $A\cap B=B$. The definition of `lidx` is

$$
\operatorname{locLen}(p,A,A\cap B)-\operatorname{locLen}(p,B,A\cap B).
$$

With $A\cap B=B$, this becomes

$$
\operatorname{locLen}(p,A,B)-\operatorname{locLen}(p,B,B).
$$

The localization length of $B$ relative to itself is zero by `indexBasic_locLen_self`. Hence the result.

## D12. `Formalism.EigenvalueLevelCeiling.gg_isLatIn_cut`

Let $K$ and $Z$ be as in the concrete setting, assume $Z$ is finite-dimensional over $K$, let $W\le_K Z$, let $B\le_{\mathcal O_K}Z$, and assume $B$ is an $\mathcal O_K$-lattice in the whole space, i.e.

$$
\operatorname{IsLatIn}(\top,B)
$$

holds: $B$ is finitely generated over $\mathcal O_K$ and the $K$-span of $B$ is all of $Z$. Then

$$
\operatorname{IsLatIn}(W,\operatorname{cut}(W,B)).
$$

Equivalently, $\operatorname{cut}(W,B)=B\cap W$ is finitely generated over $\mathcal O_K$ and its $K$-span is $W$.

Proof. For finite generation, use that $B$ is a finitely generated module over the Noetherian ring $\mathcal O_K$, hence Noetherian. The preimage of $B\cap W$ under the inclusion $B\to Z$ is a submodule of the Noetherian module $B$, hence finitely generated. Its image under the inclusion is $B\cap W=\operatorname{cut}(W,B)$, so `cut W B` is finitely generated.

For the span statement, one inclusion is immediate: every element of $B\cap W$ lies in $W$, so its $K$-span lies in $W$. For the reverse inclusion, let $z\in W$. Since $B$ spans all of $Z$, the reference result `indexBasic_locS_top` gives that $z$ lies in the localization of $B$ by the nonzero divisors of $\mathcal O_K$. Hence there exists a nonzero divisor $d\in\mathcal O_K$ with $d\cdot z\in B$. Since $z\in W$ and $W$ is a $K$-subspace, also $d\cdot z\in W$. Thus $d\cdot z\in B\cap W$. Since $d\neq0$ in $K$, one has

$$
z=d^{-1}\cdot(d\cdot z),
$$

so $z$ lies in the $K$-span of $B\cap W$. Therefore the $K$-span of `cut W B` is exactly $W$.

## D13. `Formalism.EigenvalueLevelCeiling.lemmaGG_of`

This theorem says:

$$
\operatorname{IdxScaleIn}\implies \operatorname{LemmaGG}.
$$

Thus, assuming the property `IdxScaleIn`, the property `LemmaGG` holds. Unpacking `LemmaGG`, the conclusion is the following. For every admissible $K,Z,w$, every finite group $P$, every $K$-linear representation $\rho$ of $P$ on $Z$, every subgroup $U\le P$, every $\psi:P\to\mathcal O_K$ satisfying `IsMackey U ψ`, and every pair of $\mathcal O_K$-lattices $B',B$ in $Z$ with $B'\le B$, if $B$ and $B'$ are stable under all $\rho(g)$ for $g\in P$, then

$$
(U.\mathrm{index})_{\mathbb Z}\cdot
\operatorname{lix}\!\left(w,\operatorname{cut}(\operatorname{eig}(\rho,U,\psi),B),
\operatorname{cut}(\operatorname{eig}(\rho,U,\psi),B')\right)
\le
\operatorname{lix}(w,B,B')
+
(\dim_K Z)_{\mathbb Z}\cdot
vw\!\left(w,(|U|_{\mathbb N})_K\right).
$$

Here $|U|_{\mathbb N}$ is the cardinality of $U$, coerced to $K$.

Proof. The proof is a long argument using D1–D12 and the reference results. Let

$$
W=\operatorname{eig}(\rho,U,\psi),\qquad N=|U|.
$$

Since $P$ is finite, $U$ and $P/U$ are finite. Choose representatives $r_i\in P$ for the cosets $i\in P/U$. One first proves the key identity: for all $i,j\in P/U$ and all $a\in W$,

$$
\operatorname{ggE}(\rho,U,\psi)\bigl(\rho(r_i)^{-1}\rho(r_j)a\bigr)
=
\begin{cases}
N\cdot a,& i=j,\\
0,& i\neq j.
\end{cases}
$$

The $i=j$ case follows from D8. The $i\neq j$ case follows from `orthogonality_of_mackey`: if $r_i^{-1}r_j\in U$, then $i=j$; hence for $i\neq j$, this element is outside $U$, and the orthogonality theorem makes the sum defining `ggE` vanish.

Next, define a $K$-linear map

$$
S:\prod_{i\in P/U} W\longrightarrow Z,\qquad
S(f)=\sum_i \rho(r_i)(f_i).
$$

The key identity implies that $S$ is injective: if $S(f)=0$, apply $\operatorname{ggE}\circ \rho(r_i)^{-1}$ to both sides; the left side becomes $N\cdot f_i$, and $N\neq0$ in $K$. Therefore

$$
|P/U|\cdot \dim_K W\le \dim_K Z.
$$

Since $U.\mathrm{index}=|P/U|$, this is the dimension inequality used at the end.

One then localizes at the prime $w.\mathrm{asIdeal}$. Let

$$
A=\operatorname{localization}_2(w,A_0),\quad
A'=\operatorname{localization}_2(w,A'_0),\quad
C=\operatorname{localization}_2(w,\operatorname{sc}(N,\operatorname{cut}(W,B))),
$$

where $A_0=\operatorname{cut}(W,B)$ and $A'_0=\operatorname{cut}(W,B')$, and let

$$
B_0=\operatorname{localization}_2(w,B),\qquad
B'_0=\operatorname{localization}_2(w,B').
$$

Define $s_i=\rho(r_i)$ restricted to $\mathcal O_K$-linear endomorphisms and

$$
t_i=\operatorname{ggE}(\rho,U,\psi)\circ \rho(r_i)^{-1}
$$

restricted to $\mathcal O_K$-linear endomorphisms. Using `mapsTo_locP`, the stability of $B,B'$ under $\rho(g)$, D7 and D9, one verifies the hypotheses of D3 for these localized submodules. The key identity descends to the localizations after noting that any element of $\operatorname{localization}_2(w,\operatorname{cut}(W,B))$ actually lies in $W$. The divisibility condition in D3 is supplied by the fact that $C$ is the localization of $N\cdot \operatorname{cut}(W,B)$: if $c$ lies in $C$ and in $A$, then after multiplying by some $s\notin w$, one can write $c=N\cdot a$ with $a\in A$.

Thus D3 gives

$$
|P/U|\cdot
\ell_{\mathcal O_K}(A/A')
\le
\ell_{\mathcal O_K}(B_0/B'_0)
+
|P/U|\cdot
\ell_{\mathcal O_K}(A/C).
$$

Using `indexBasic_denom`, `indexBasic_finLen`, and the fact that $N$ is a nonzero divisor, these localized lengths are finite; hence the inequality can be lifted from $\mathbb N_\infty$ to $\mathbb N$.

The hypothesis `IdxScaleIn` is applied with $A=B=\operatorname{cut}(W,B)$ and scalar $N$. It gives

$$
\operatorname{lix}(w,\operatorname{cut}(W,B),\operatorname{sc}(N,\operatorname{cut}(W,B)))
=
\operatorname{lix}(w,\operatorname{cut}(W,B),\operatorname{cut}(W,B))
+
\dim_K W\cdot vw(w,N).
$$

Since $\operatorname{sc}(N,\operatorname{cut}(W,B))\le \operatorname{cut}(W,B)$, D11 rewrites the left side as the corresponding `locLen`. The second term on the right vanishes by `indexBasic_locLen_self`. Hence the third localized length equals $\dim_K W\cdot vw(w,N)$.

Similarly, D11 rewrites the other localized lengths as the corresponding `lix` values. Combining the D3 inequality with the substitution above gives

$$
|P/U|\cdot
\operatorname{lix}\!\left(w,\operatorname{cut}(W,B),\operatorname{cut}(W,B')\right)
\le
\operatorname{lix}(w,B,B')
+
|P/U|\cdot \dim_K W\cdot vw(w,N).
$$

Finally, the dimension inequality $|P/U|\cdot \dim_K W\le \dim_K Z$ and the nonnegativity $0\le vw(w,N)$, obtained from `valuation_basic_properties`, allow one to replace

$$
|P/U|\cdot \dim_K W\cdot vw(w,N)
$$

by

$$
\dim_K Z\cdot vw(w,N)
$$

in the inequality. This yields exactly the conclusion of `LemmaGG`.

## D14. `Formalism.EigenvalueLevelCeiling.good_index_GG`

The theorem asserts

$$
\operatorname{LemmaGG}.
$$

Proof. Apply D13 to the reference theorem `Formalism.EigenvalueLevelCeiling.index_scale_inclusion`, whose statement is exactly `IdxScaleIn`. Thus `LemmaGG` follows from `lemmaGG_of`.

## D15. `Formalism.EigenvalueLevelCeiling.data_trace`

The theorem asserts

$$
\operatorname{DataTrace}.
$$

Explicitly, for every admissible $K,Z$ in `Type`, every finite group $U$ in `Type`, every $K$-linear representation $\rho$ of $U$ on $Z$, every monoid homomorphism $\psi:U\to\mathcal O_K$, every finite type $X$ with decidable equality and a $U$-action, if the action is free in the sense

$$
u\cdot x=x\implies u=1
$$

for all $u\in U$ and $x\in X$, then for every $\mathcal O_K$-linear map

$$
\Theta:(X\to\mathcal O_K)\to_{\mathcal O_K}Z
$$

satisfying the intertwining relation

$$
\rho(u)(\Theta(\varphi))
=
\Theta\bigl(x\mapsto \varphi(u^{-1}\cdot x)\bigr)
$$

for all $u\in U$ and $\varphi:X\to\mathcal O_K$, and for every $z\in\operatorname{range}\Theta$ satisfying

$$
\rho(u)(z)=\bigl(\psi(u)\bigr)_K\, z
\qquad(u\in U),
$$

one has

$$
\bigl(|U|_{\mathbb N}\bigr)_K\, z
\in
\operatorname{span}_{\mathcal O_K}
\left\{
\Theta(f_{x_0})\mid x_0\in X
\right\},
$$

where

$$
f_{x_0}(x)
=
\sum_{u\in U}
\begin{cases}
\psi(u),& x=u^{-1}\cdot x_0,\\
0,& x\neq u^{-1}\cdot x_0.
\end{cases}
$$

Proof. Choose $\varphi:X\to\mathcal O_K$ with $z=\Theta(\varphi)$. Define

$$
\varphi'(x)=\sum_{u\in U}\psi(u)^{-1}\,\varphi(u^{-1}\cdot x).
$$

Using the eigenvector condition for $z$ and the intertwining relation for $\Theta$, one first shows

$$
\bigl(|U|_{\mathbb N}\bigr)_K\,\Theta(\varphi)=\Theta(\varphi').
$$

Indeed, for each $u\in U$,

$$
\Theta(\varphi)
=
\psi(u)^{-1}\cdot
\Theta\bigl(x\mapsto \varphi(u^{-1}\cdot x)\bigr),
$$

and summing over $u\in U$ gives the displayed identity.

Next, the freeness of the action implies the equivariance formula

$$
\varphi'(u_0^{-1}\cdot x)=\psi(u_0)\,\varphi'(x)
\qquad(u_0\in U,\ x\in X).
$$

This follows by reindexing the defining sum and using multiplicativity of $\psi$ and $\psi(u_0)^{-1}\psi(u_0)=1$.

Decompose $X$ into $U$-orbits. Let $\Omega=U\backslash X$, and choose a representative $r_\omega\in X$ for each orbit $\omega\in\Omega$. The freeness of the action implies that for each fixed $x$, there is at most one $u\in U$ with $x=u^{-1}\cdot r_\omega$ for the orbit representative $r_\omega$ of the orbit of $x$. The equivariance formula then gives the pointwise decomposition

$$
\varphi'
=
\sum_{\omega\in\Omega}
\varphi'(r_\omega)\,
f_{r_\omega}.
$$

Applying the $\mathcal O_K$-linear map $\Theta$ gives

$$
\bigl(|U|_{\mathbb N}\bigr)_K\,z
=
\Theta(\varphi')
=
\sum_{\omega\in\Omega}
\varphi'(r_\omega)\,
\Theta(f_{r_\omega}).
$$

Each $\Theta(f_{r_\omega})$ belongs to the displayed spanning set, and the coefficients $\varphi'(r_\omega)$ lie in $\mathcal O_K$. Therefore the left-hand side lies in the $\mathcal O_K$-span of the vectors $\Theta(f_{x_0})$ for $x_0\in X$.
