---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/IdxRules.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.idxRules_alg_ne", "Formalism.EigenvalueLevelCeiling.index_monotone", "Formalism.EigenvalueLevelCeiling.index_scale_inclusion", "Formalism.EigenvalueLevelCeiling.index_truncation_le", "Formalism.EigenvalueLevelCeiling.index_transport", "Formalism.EigenvalueLevelCeiling.lattice_intersection"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "31ab42267c947736044b62892d8b7aacf9584e2bb1d25adbe9e26264bcd80621", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 19, "verified": 6, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.EigenvalueLevelCeiling`. It opens `Module`, `NumberField`, `IsDedekindDomain`, the scoped notation for nonzero divisors, and the namespaces `Formalism.DivisionValues` and `Formalism.HermitianLatticesTheory`.

For D1–D20, the ambient data are universe-polymorphic types $R,K,V,V'$. $R$ is a commutative ring and a Dedekind domain. $K$ is a field with an $R$-algebra structure and satisfies `IsFractionRing R K`. $V$ and $V'$ are additive commutative groups, each a $K$-module and an $R$-module, with scalar towers $R \to K \to V$ and $R \to K \to V'$. Write $R^{0}$ for `nonZeroDivisors R`. For a height-one spectrum $v$, write $v.\mathrm{asIdeal}$ for its prime ideal. The operations `locS`, `localization₂`, `locLen`, `lidx`, `lix`, `sc`, and `vw` are those of the reference material. The module defines `scG` in D12. All declarations are noncomputable.

D21–D25 are closed theorems in the same namespace; each proves the corresponding proposition named in the reference material.

---

### D1. `Formalism.EigenvalueLevelCeiling.idxRules_alg_ne`

Let $s\in R$ be an implicit parameter, and let the explicit hypothesis be $s\neq 0$. Then the image of $s$ under the algebra map $R\to K$ is nonzero:

$$
\operatorname{algebraMap}_R^K(s)\neq 0.
$$

The proof uses `map_ne_zero_iff` together with injectivity of the algebra map supplied by `IsFractionRing.injective R K`.

---

### D2. `Formalism.EigenvalueLevelCeiling.idxRules_denom`

Let $B$ be an explicit $R$-submodule of $V$, let $x\in V$ be implicit, and assume explicitly that $x$ lies in the $K$-span of $B$:

$$
x\in \operatorname{span}_K(B).
$$

Then

$$
x\in \operatorname{locS}_{R^{0}}(B).
$$

The proof is by induction on the $K$-span. Membership in $B$ is handled by `locBasic_le_locS`. Zero and addition are immediate. For the scalar step, suppose $k\in K$, $x$ is in the localized submodule, and $d\in R^{0}$ with $d\cdot x\in B$. Write $k=a/b$ using `IsFractionRing.div_surjective`, with $b\in R^{0}$. D1 ensures the image of $b$ in $K$ is nonzero. The element $(b d)\cdot(k x)$ equals $a\cdot(d x)$, hence lies in $B$, so the localized membership follows.

---

### D3. `Formalism.EigenvalueLevelCeiling.idxRules_fin`

Let $p$ be an explicit prime ideal of $R$. Let $X,Y$ be explicit $R$-submodules of $V$. Assume explicitly that $X$ is finitely generated and that

$$
X\le \operatorname{locS}_{R^{0}}(Y).
$$

Then

$$
\operatorname{Module.length}_R\!\left(
\frac{\operatorname{localization}_{2,p}(X)}
{\operatorname{localization}_{2,p}(Y)\text{ pulled back along the inclusion}}
\right)\neq \top.
$$

Equivalently, this quotient has finite length. The proof first applies `indexBasic_denom` with $R^{0}$, $X$, $Y$, finite generation of $X$, and the localization hypothesis, obtaining $d\in R^{0}$ with $d\cdot X\subseteq Y$. Then `indexBasic_finLen` gives finite length, and `Module.length_ne_top_iff` converts this to the stated nontriviality of the length.

---

### D4. `Formalism.EigenvalueLevelCeiling.idxRules_le_locS`

Let $W$ be an implicit $K$-submodule of $V$, and let $X,Y$ be implicit $R$-submodules of $V$. Assume explicitly that

$$
\operatorname{span}_K(X)=W,\qquad \operatorname{span}_K(Y)=W.
$$

Then

$$
X\le \operatorname{locS}_{R^{0}}(Y).
$$

For $x\in X$, the first equality and the hypothesis give $x\in W=\operatorname{span}_K(Y)$. D2 then yields $x\in \operatorname{locS}_{R^{0}}(Y)$.

---

### D5. `Formalism.EigenvalueLevelCeiling.idxRules_add`

Let $p$ be an explicit prime ideal of $R$. Let $W$ be an explicit $K$-submodule of $V$, and let $A,B,C$ be explicit $R$-submodules of $V$. Assume explicitly:

$$
A\text{ is finitely generated and }\operatorname{span}_K(A)=W,
$$

$$
B\text{ is finitely generated and }\operatorname{span}_K(B)=W,
$$

$$
C\text{ is finitely generated and }\operatorname{span}_K(C)=W.
$$

Then

$$
\operatorname{lidx}_p(A,C)=\operatorname{lidx}_p(A,B)+\operatorname{lidx}_p(B,C).
$$

The proof sets $D=A\cap B\cap C$. D4 shows that each of $A,B,C$ is contained in $\operatorname{locS}_{R^{0}}(D)$. Hence D3 gives finiteness of the relevant localized quotient lengths for the pairs $(A,D)$, $(B,D)$, and $(C,D)$. The reference result `indexBasic_lidx_via` is then applied to the triples $(A,C,D)$, $(A,B,D)$, and $(B,C,D)$, and the resulting integer identity is finished by ring arithmetic.

---

### D6. `Formalism.EigenvalueLevelCeiling.idxRules_lidx_of_le`

Let $p$ be an explicit prime ideal of $R$. Let $A,B$ be implicit $R$-submodules of $V$, and assume explicitly $B\le A$. Then

$$
\operatorname{lidx}_p(A,B)=\operatorname{locLen}_p(A,B).
$$

The proof unfolds `lidx`, uses $A\cap B=B$, and applies `indexBasic_locLen_self`.

---

### D7. `Formalism.EigenvalueLevelCeiling.idxRules_lidx_self`

Let $p$ be an explicit prime ideal of $R$, and let $A$ be an explicit $R$-submodule of $V$. Then

$$
\operatorname{lidx}_p(A,A)=0.
$$

The proof unfolds `lidx` and uses the identity $A-A=0$.

---

### D8. `Formalism.EigenvalueLevelCeiling.localization_map₄`

Let $p$ be an explicit prime ideal of $R$. Let $\varphi:V\to V'$ be an explicit $K$-linear map, and let $A$ be an explicit $R$-submodule of $V$. Then

$$
\operatorname{localization}_{2,p}\bigl(A.\operatorname{map}(\varphi|_R)\bigr)
=
\bigl(\operatorname{localization}_{2,p}(A)\bigr).\operatorname{map}(\varphi|_R),
$$

where $\varphi|_R$ is $\varphi$ viewed as an $R$-linear map. The proof proves equality of submodules of $V'$ by two inclusions. For one direction, if $x$ is in the localization of the image, then for some $s\notin p$, $s x=\varphi(y)$ with $y\in A$. D1 ensures the image of $s$ in $K$ is nonzero, so $x=\varphi(s^{-1}y)$, and $s^{-1}y$ lies in the localization of $A$. The other direction is immediate: if $s y\in A$, then $s\varphi(y)=\varphi(s y)$ lies in the image of $A$.

---

### D9. `Formalism.EigenvalueLevelCeiling.idxRules_len_map`

Let $f:V\to V'$ be an explicit $R$-linear map, assume explicitly that $f$ is injective, and let $X,Y$ be explicit $R$-submodules of $V$. Then the length over $R$ of the quotient of $X.\operatorname{map}(f)$ by the pullback of $Y.\operatorname{map}(f)$ along the inclusion of $X.\operatorname{map}(f)$ equals the length over $R$ of the quotient of $X$ by the pullback of $Y$ along the inclusion of $X$:

$$
\operatorname{Module.length}_R\!\left(
\frac{X.\operatorname{map}(f)}
{(Y.\operatorname{map}(f))\text{ pulled back}}
\right)
=
\operatorname{Module.length}_R\!\left(
\frac{X}{Y\text{ pulled back}}
\right).
$$

The proof constructs a quotient equivalence from `Submodule.equivMapOfInjective f hf X`, checks that the induced submodules correspond by antisymmetry, and applies `LinearEquiv.length_eq`.

---

### D10. `Formalism.EigenvalueLevelCeiling.idxRules_lidx_map`

Let $p$ be an explicit prime ideal of $R$. Let $\varphi:V\to V'$ be an explicit $K$-linear map, assume explicitly that $\varphi$ is injective, and let $A,B$ be explicit $R$-submodules of $V$. Then

$$
\operatorname{lidx}_p(A.\operatorname{map}(\varphi|_R),\,B.\operatorname{map}(\varphi|_R))
=
\operatorname{lidx}_p(A,B).
$$

The proof uses injectivity to obtain

$$
A.\operatorname{map}(\varphi|_R)\cap B.\operatorname{map}(\varphi|_R)
=
(A\cap B).\operatorname{map}(\varphi|_R).
$$

After unfolding `lidx` and `locLen`, it applies D8 three times to commute localization with the images, and then applies D9 twice to identify the quotient lengths.

---

### D11. `Formalism.EigenvalueLevelCeiling.idxRules_span_map`

Let $\varphi:V\to V'$ be an explicit $K$-linear map, and let $A$ be an explicit $R$-submodule of $V$. Then

$$
\operatorname{span}_K\bigl(A.\operatorname{map}(\varphi|_R)\bigr)
=
\bigl(\operatorname{span}_K(A)\bigr).\operatorname{map}(\varphi).
$$

The proof uses `Submodule.map_span` and reflexivity.

---

### D12. `Formalism.EigenvalueLevelCeiling.scG`

This is a definition with explicit parameters $a\in K$ and an $R$-submodule $A$ of $V$. It defines

$$
\operatorname{scG}(a,A)
=
A.\operatorname{map}\bigl((a\cdot \mathrm{id}_V)|_R\bigr),
$$

the image of $A$ under the $R$-linear endomorphism of $V$ given by multiplication by $a$. The result is an $R$-submodule of $V$.

---

### D13. `Formalism.EigenvalueLevelCeiling.idxRules_scG_lat`

Let $a\in K$ be implicit, assume explicitly $a\neq 0$. Let $W$ be an implicit $K$-submodule of $V$, let $A$ be an implicit $R$-submodule of $V$, and assume explicitly that

$$
A\text{ is finitely generated and }\operatorname{span}_K(A)=W.
$$

Then

$$
\operatorname{scG}(a,A)\text{ is finitely generated and }
\operatorname{span}_K(\operatorname{scG}(a,A))=W.
$$

Finite generation follows by mapping the finite generating set of $A$. The span computation uses D11, the equality $\operatorname{span}_K(A)=W$, and the fact that multiplication by nonzero $a$ does not change the $K$-span.

---

### D14. `Formalism.EigenvalueLevelCeiling.idxRules_smul_inj`

Let $a\in K$ be implicit, and assume explicitly $a\neq 0$. Then the map

$$
V\to V,\qquad x\mapsto a\cdot x
$$

is injective. The proof is `smul_right_injective V ha`.

---

### D15. `Formalism.EigenvalueLevelCeiling.idxRules_scG_map`

Let $a\in K$, let $\varphi:V\to V'$ be an explicit $K$-linear map, and let $A$ be an explicit $R$-submodule of $V$. Then

$$
\operatorname{scG}\bigl(a,\,A.\operatorname{map}(\varphi|_R)\bigr)
=
\bigl(\operatorname{scG}(a,A)\bigr).\operatorname{map}(\varphi|_R).
$$

The proof unfolds `scG` and uses associativity of submodule images together with the fact that $\varphi$ commutes with scalar multiplication.

---

### D16. `Formalism.EigenvalueLevelCeiling.idxRules_scale_std`

Let $v$ be an explicit height-one spectrum of $R$, let $n\in\mathbb N$, let $a\in K$ be implicit, and assume explicitly $a\neq 0$. Let

$$
F_0=\operatorname{span}_R(\text{standard basis of }K^n)
$$

inside $K^n$. Then

$$
\operatorname{lidx}_{v.\mathrm{asIdeal}}\bigl(F_0,\operatorname{scG}(a,F_0)\bigr)
=
(n:\mathbb Z)\cdot
\operatorname{count}_{K,v}\bigl(\operatorname{spanSingleton}_{R^{0}}(a)\bigr).
$$

The proof applies the reference result `indexChange_diagonal` with the standard basis and the constant diagonal matrix with entries $a$. It rewrites the resulting index using `idxChange_act_diagonal`, the determinant of a diagonal matrix, the product of a constant over $\mathrm{Fin}\,n$, the cardinality of $\mathrm{Fin}\,n$, `FractionalIdeal.spanSingleton_pow`, and `FractionalIdeal.count_pow`. Finally it identifies the resulting submodule with $\operatorname{scG}(a,F_0)$ using `Submodule.map_span` and composition of the standard basis.

---

### D17. `Formalism.EigenvalueLevelCeiling.idxRules_scale`

Assume $V$ is finite-dimensional over $K$. Let $v$ be an explicit height-one spectrum of $R$, let $W$ be an explicit $K$-submodule of $V$, let $B$ be an explicit $R$-submodule of $V$, and assume explicitly

$$
B\text{ is finitely generated and }\operatorname{span}_K(B)=W.
$$

Let $a\in K$ be implicit, and assume explicitly $a\neq 0$. Then

$$
\operatorname{lidx}_{v.\mathrm{asIdeal}}\bigl(B,\operatorname{scG}(a,B)\bigr)
=
(\dim_K W:\mathbb Z)\cdot
\operatorname{count}_{K,v}\bigl(\operatorname{spanSingleton}_{R^{0}}(a)\bigr).
$$

The proof chooses a $K$-basis of $W$ and an injective $K$-linear map $\varphi:K^n\to V$ whose image is $W$, with $n=\dim_K W$. Let $F_0$ be the standard $R$-lattice in $K^n$ and $F=\varphi(F_0)$. It shows that $F$ is finitely generated and spans $W$. D16 computes the index from $F$ to $\operatorname{scG}(a,F)$. D15 and D10 identify the index from $\operatorname{scG}(a,F)$ to $\operatorname{scG}(a,B)$ with that from $F$ to $B$. D5 is applied three times to the triples involving $B,F,\operatorname{scG}(a,B)$ and their scaled versions, and D7 kills the self-index. The resulting integer identity gives the formula.

---

### D18. `Formalism.EigenvalueLevelCeiling.idxRules_cut_lat`

Let $W,W'$ be implicit $K$-submodules of $V$, assume explicitly $W'\le W$. Let $A$ be an implicit $R$-submodule of $V$, and assume explicitly

$$
A\text{ is finitely generated and }\operatorname{span}_K(A)=W.
$$

Then

$$
A\cap W'|_R\text{ is finitely generated and }
\operatorname{span}_K(A\cap W'|_R)=W',
$$

where $W'|_R$ is $W'$ viewed as an $R$-submodule by restriction of scalars. Finite generation follows from finite generation of $A$ and $A\cap W'|_R\le A$. For the span equality, the inclusion $\operatorname{span}_K(A\cap W'|_R)\le W'$ is immediate. Conversely, for $x\in W'$, since $W'\le W=\operatorname{span}_K(A)$, D2 gives $d\in R^{0}$ with $d\cdot x\in A$. Also $d\cdot x\in W'$, so $d\cdot x\in A\cap W'|_R$. D1 ensures the image of $d$ in $K$ is nonzero, so $x$ is a $K$-scalar multiple of an element of the intersection, hence lies in the $K$-span.

---

### D19. `Formalism.EigenvalueLevelCeiling.idxRules_cut_le`

Let $p$ be an explicit prime ideal of $R$. Let $W'$ be an explicit $K$-submodule of $V$, and let $A,B$ be explicit $R$-submodules of $V$. Assume explicitly that the length over $R$ of the quotient of $\operatorname{localization}_{2,p}(A)$ by the pullback of $\operatorname{localization}_{2,p}(B)$ along the inclusion is not $\top$. Then

$$
\operatorname{locLen}_p(A\cap W'|_R,\,B\cap W'|_R)
\le
\operatorname{locLen}_p(A,B).
$$

The proof unfolds `locLen`. The inclusion $A\cap W'|_R\le A$ gives an inclusion of localizations, and this induces a quotient map from the cut quotient to the $A/B$ quotient. The proof shows this quotient map is injective: if a class becomes zero, then after clearing denominators one finds $s,t\notin p$ such that the represented element lies in $B$ and in $W'$, hence in $B\cap W'|_R$. The hypothesis that the target length is not $\top$ allows `Module.length_le_of_injective` to yield the desired inequality of natural numbers.

---

### D20. `Formalism.EigenvalueLevelCeiling.idxRules_inf_lat`

Let $W$ be an implicit $K$-submodule of $V$, and let $A,B$ be implicit $R$-submodules of $V$. Assume explicitly

$$
A\text{ is finitely generated and }\operatorname{span}_K(A)=W,
$$

$$
B\text{ is finitely generated and }\operatorname{span}_K(B)=W.
$$

Then

$$
A\cap B\text{ is finitely generated and }
\operatorname{span}_K(A\cap B)=W.
$$

Finite generation follows from $A\cap B\le A$. For the span, the inclusion $\operatorname{span}_K(A\cap B)\le W$ follows from $A\cap B\le A$. Conversely, for $x\in W$, D2 applied to $A$ and to $B$ gives membership in $\operatorname{locS}_{R^{0}}(A)$ and $\operatorname{locS}_{R^{0}}(B)$. Using `locBasic_locS_inf`, one obtains $d\in R^{0}$ with $d\cdot x\in A\cap B$. D1 ensures $d$ is nonzero in $K$, so $x$ lies in the $K$-span of $A\cap B$.

---

### D21. `Formalism.EigenvalueLevelCeiling.index_monotone`

Statement: this theorem has no explicit parameters and proves

$$
\texttt{Formalism.EigenvalueLevelCeiling.IdxMono}.
$$

The proof introduces the universally quantified data and hypotheses appearing in the definition of `IdxMono`. Put $p=w.\mathrm{asIdeal}$. D5, applied to the triple $(A,B',B)$, gives

$$
\operatorname{lidx}_p(A,B)
=
\operatorname{lidx}_p(A,B')
+
\operatorname{lidx}_p(B',B).
$$

The hypothesis $B\le B'$ and D6 give

$$
\operatorname{lidx}_p(B',B)=\operatorname{locLen}_p(B',B).
$$

Since `locLen` is a natural number, its integer cast is nonnegative. Therefore

$$
\operatorname{lidx}_p(A,B')\le \operatorname{lidx}_p(A,B).
$$

After unfolding `lix` as `lidx` at $w.\mathrm{asIdeal}$, this is exactly the required monotonicity statement.

---

### D22. `Formalism.EigenvalueLevelCeiling.index_scale_inclusion`

Statement: this theorem has no explicit parameters and proves

$$
\texttt{Formalism.EigenvalueLevelCeiling.IdxScaleIn}.
$$

The proof introduces the data and hypotheses from `IdxScaleIn`. Put $p=w.\mathrm{asIdeal}$. D13, applied to the nonzero scalar $a$ and the lattice $B$, gives that $\operatorname{scG}(a,B)$ is finitely generated and spans the same $K$-subspace $W$. This is the required lattice condition for $\operatorname{sc}(a,B)$ (the definitions `scG` and `sc` agree for $R=\mathcal O_K$). D5, applied to $A,B,\operatorname{scG}(a,B)$, gives

$$
\operatorname{lidx}_p(A,\operatorname{scG}(a,B))
=
\operatorname{lidx}_p(A,B)
+
\operatorname{lidx}_p(B,\operatorname{scG}(a,B)).
$$

D17 computes the second summand as

$$
(\dim_K W)\cdot vw(w,a).
$$

Thus the required equality for `lix` follows.

---

### D23. `Formalism.EigenvalueLevelCeiling.index_truncation_le`

Statement: this theorem has no explicit parameters and proves

$$
\texttt{Formalism.EigenvalueLevelCeiling.IdxCutLe}.
$$

The proof introduces the data and hypotheses from `IdxCutLe`: a prime $p=w.\mathrm{asIdeal}$, $W'\le W$, $B\le A$, and lattices $A,B$ spanning $W$. First, D18 with $W'\le W$ and the lattice property of $A$ shows that

$$
\operatorname{cut}_{W'}(A)=A\cap W'|_R
$$

is again a lattice spanning $W'$. Since $B\le A$, we have

$$
\operatorname{cut}_{W'}(B)\le \operatorname{cut}_{W'}(A).
$$

D6 therefore gives

$$
\operatorname{lix}_w(\operatorname{cut}_{W'}(A),\operatorname{cut}_{W'}(B))
=
\operatorname{locLen}_p(\operatorname{cut}_{W'}(A),\operatorname{cut}_{W'}(B)),
$$

which is nonnegative as an integer. Also D6 gives

$$
\operatorname{lix}_w(A,B)=\operatorname{locLen}_p(A,B).
$$

The finiteness hypothesis needed for D19 is supplied by D3, using finite generation of $A$ and the inclusion $A\le\operatorname{locS}_{R^0}(B)$ from D4. D19 then yields

$$
\operatorname{locLen}_p(\operatorname{cut}_{W'}(A),\operatorname{cut}_{W'}(B))
\le
\operatorname{locLen}_p(A,B).
$$

Combining these facts gives the two inequalities required by `IdxCutLe`.

---

### D24. `Formalism.EigenvalueLevelCeiling.index_transport`

Statement: this theorem has no explicit parameters and proves

$$
\texttt{Formalism.EigenvalueLevelCeiling.IdxTransport}.
$$

The proof introduces the data from `IdxTransport`: $w$, a natural number $d$, an injective $K$-linear map $\varphi:K^d\to Z$, and two $R$-submodules $A,B$ of $K^d$. D10, applied to $p=w.\mathrm{asIdeal}$, to the injective map $\varphi$, and to $A,B$, gives the equality of `lidx` values after mapping by the restriction of scalars. This is exactly the required equality in `IdxTransport` after unfolding `lix` and the notation for the index on $K^d$.

---

### D25. `Formalism.EigenvalueLevelCeiling.lattice_intersection`

Statement: this theorem has no explicit parameters and proves

$$
\texttt{Formalism.EigenvalueLevelCeiling.LatInter}.
$$

The proof introduces the data from `LatInter`: two full lattices $A,B$ in $Z$, and a nonzero scalar $a\in K$. D13, applied to $a\neq 0$ and the lattice property of $B$, shows that $\operatorname{scG}(a,B)$ is again a full lattice in $Z$. D20, applied to $A$ and $\operatorname{scG}(a,B)$, then shows that

$$
A\cap \operatorname{sc}(a,B)
$$

is finitely generated and has $K$-span equal to the whole space. This is precisely the conclusion $\operatorname{IsLatIn}(\top, A\cap \operatorname{sc}(a,B))$ required by `LatInter`.
