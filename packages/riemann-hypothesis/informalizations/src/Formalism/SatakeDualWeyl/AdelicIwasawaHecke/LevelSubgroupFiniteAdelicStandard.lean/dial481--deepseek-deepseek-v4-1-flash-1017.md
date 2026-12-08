---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/LevelSubgroupFiniteAdelicStandard.lean"
declarations: ["Formalism.UG.P.easyc_fstAdd", "Formalism.UG.P.easyc_single_mem", "Formalism.UG.P.level_subgroup_finite_adelic_standard", "Formalism.UG.P.level_subgroup_local_standard"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "df8f57be57a62c4dada7b75502678e612e2e05bdc8b4026117f48797fde78794", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 4, "verified": 4, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.UG.P`. It opens `Formalism.UG`, `Matrix`, `TensorProduct`, `NumberField`, and `IsDedekindDomain`. All types explicitly quantified as `Type` lie in Lean’s `Type`, not in an arbitrary universe.

For D4–D6, the following ambient variables are in force. $F$ and $E$ are types in `Type`; $F$ is a field, $E$ is a field and a number field, and $E$ is an $F$-algebra. $n$ is a type in `Type` with a finite type structure and decidable equality. $R$ is a type in `Type` with a commutative ring structure and an $F$-algebra structure. $S_2$ is a subring of $R$. In each declaration only the variables occurring in its statement are relevant.

I write $\mathcal O_E$ for the ring of integers of $E$. I write $\iota_R$ for the referenced map `Formalism.UG.inclE` with parameter $R$, so $\iota_R(e)=e\otimes 1$ in $E\otimes_F R$. I write $\mathcal I_E$ for `Formalism.UG.intOE E`, and $\mathcal T_R(S_1,S_2)$ for `Formalism.UG.tensInt` with parameter $R$. I write $\mathbb A_{F,\mathrm{fin}}$ for the finite adele ring of $F$, namely the referenced `IsDedekindDomain.FiniteAdeleRing` applied to $\mathcal O_F$ and $F$. For a height-one prime $v$ of $\mathcal O_F$, I write $F_v$ for the $v$-adic completion of $F$.

## D1. `Formalism.UG.P.easyc_fstAdd`

This defines an additive homomorphism

$$
L \longrightarrow \mathbb Z/2\mathbb Z,
$$

where $L$ is the underlying additive group of the standard lattice submodule `Formalism.UG.stdLat` with $n=\operatorname{Fin}2$, coefficient ring $\mathbb Z$, and ambient algebra $\mathbb Q$. Thus an element of $L$ is a pair of rational numbers indexed by $\operatorname{Fin}2$ that lies in the standard lattice over $\mathbb Z$.

The map sends $x$ to the reduction modulo $2$ of the numerator of the first coordinate $x(0)$. Since $x$ lies in the standard lattice, $x(0)$ is an integer rational; its numerator is that integer.

The zero law is immediate. For additivity, given $x,y\in L$, use the referenced theorem `Formalism.UG.P.mem_stdLat_iff'` at coordinate $0$ to obtain integers $a,b$ with $x(0)=a$ and $y(0)=b$. Then $(x+y)(0)=a+b$. The proof rewrites the integer casts, applies additivity of integer casts, and uses the standard facts that the numerator of an integer rational is that integer. The relevant cited results are `Formalism.UG.P.mem_stdLat_iff'`, `algebraMap_int_eq`, `eq_intCast`, `Int.cast_add`, and `Rat.num_intCast`.

## D2. `Formalism.UG.P.easyc_fst`

This defines the $\mathbb Z$-linear map

$$
L \longrightarrow \mathbb Z/2\mathbb Z
$$

obtained from the additive homomorphism of D1 by converting it to a linear map over $\mathbb Z$. Its underlying function is the same as D1: it sends $x$ to the reduction modulo $2$ of the numerator of $x(0)$. The domain $L$ is regarded as a $\mathbb Z$-module, and $\mathbb Z/2\mathbb Z$ has its canonical $\mathbb Z$-module structure.

## D3. `Formalism.UG.P.easyc_swap`

This defines an element of the general linear group $GL_2(\mathbb Q)$, represented by the matrix

$$
\begin{pmatrix}0&1\\1&0\end{pmatrix}.
$$

Its inverse is itself, so it is the permutation matrix swapping the two standard basis vectors of $\mathbb Q^2$. The proof checks the two unit equations by expanding the $2\times2$ matrix product and checking the four entries; it uses `Matrix.mul_apply` and `Fin.sum_univ_two`.

## D4. `Formalism.UG.P.easyc_inclE_mem`

The parameters are $F,E,R,S_2$ as in the Setting, together with an element $e:E$ and a proof $h_e:e\in\mathcal I_E$. The implicit arguments are $F,E$ and their field, algebra, and number-field structures; the explicit arguments are $R$, $S_2$, $e$, and $h_e$. The type $n$ does not occur in this declaration.

The conclusion is

$$
\iota_R(e)\in \mathcal T_R(\mathcal I_E,S_2).
$$

Proof: by definition `Formalism.UG.tensInt` is a subring closure of a union of two ranges. One applies `Subring.subset_closure` and shows that $\iota_R(e)$ lies in the first range, with witness the subtype element of $\mathcal I_E$ represented by $e$ and $h_e$.

## D5. `Formalism.UG.P.easyc_single_mem`

The parameters are a field and number field $E$, a finite type $n$ with decidable equality, and an index $i:n$. The implicit arguments are $E$ and $n$ with their structures; $i$ is explicit. The parameters $F,R,S_2$ do not occur.

Let $\delta_i:n\to E$ be the function with $\delta_i(i)=1$ and $\delta_i(k)=0$ for $k\ne i$. The theorem states

$$
\delta_i\in \operatorname{stdLat}_{\mathcal O_E}(E^n),
$$

where $\operatorname{stdLat}_{\mathcal O_E}(E^n)$ is the standard lattice over $\mathcal O_E$ inside $E^n$.

Proof: rewrite membership using `Formalism.UG.P.mem_stdLat_iff'`. For each coordinate $k$, distinguish whether $k=i$. If $k=i$, the value is $1$, the image of $1\in\mathcal O_E$ under the algebra map. If $k\ne i$, the value is $0$, the image of $0\in\mathcal O_E$.

## D6. `Formalism.UG.P.easyc_latS_std`

The parameters are $F,E,n,R,S_2$ as in the Setting. The implicit arguments are $F,E,n$ and their structures; $R$ and $S_2$ are explicit.

Put $\mathcal T=\mathcal T_R(\mathcal I_E,S_2)$. The theorem states

$$
\operatorname{latS}_{R,\mathcal T}\bigl(\operatorname{stdLat}_{\mathcal O_E}(E^n)\bigr)
=
\operatorname{stdLat}_{\mathcal T}\bigl((E\otimes_F R)^n\bigr).
$$

Here the left side applies the referenced `Formalism.UG.latS` with subring $\mathcal T$ of $E\otimes_F R$, coefficient ring $\mathcal O_E$, and lattice $\operatorname{stdLat}_{\mathcal O_E}(E^n)$. The right side is the standard lattice over $\mathcal T$ inside $(E\otimes_F R)^n$.

Proof: prove the two inclusions.

For the left-to-right inclusion, use that the left side is a span, so it suffices to check the generators coming from $x\in \operatorname{stdLat}_{\mathcal O_E}(E^n)$. For each coordinate $i$, the entry $x_i$ lies in $\mathcal I_E$. By D4, $\iota_R(x_i)\in\mathcal T$. Hence the coordinatewise image of $x$ lies in the standard lattice over $\mathcal T$, using `Formalism.UG.P.mem_stdLat_iff'`.

For the right-to-left inclusion, take $x$ in the standard lattice over $\mathcal T$. For each $i$, choose $s_i\in\mathcal T$ whose image is $x_i$. Express $x$ as the finite sum over $i$ of $s_i$ times the coordinatewise image of the single-one vector $\delta_i$. By D5, $\delta_i\in\operatorname{stdLat}_{\mathcal O_E}(E^n)$. Therefore each summand lies in the span, and so does $x$. The proof uses `Formalism.UG.P.mem_stdLat_iff'`, D4, D5, `Finset.sum_eq_single`, and `Finset.mem_univ`.

## D7. `Formalism.UG.P.level_subgroup_finite_adelic_standard`

This theorem proves the proposition `Formalism.UG.LevelAfLStd`. Unfolded, it states: for all types $F,E$ in `Type` with $F$ a field and a number field, $E$ a field and a number field, and $E$ an $F$-algebra, for all finite types $n$ with decidable equality, for all $F$-algebra endomorphisms $\sigma:E\to_F E$, and for all $n\times n$ matrices $J$ over $E$, one has

$$
\operatorname{levelAfL}_{\sigma,J}\bigl(\operatorname{stdLat}_{\mathcal O_E}(E^n)\bigr)
=
\operatorname{levelAf}_{\sigma,J}.
$$

Both sides are subgroups of

$$
GL_n\bigl(E\otimes_F \mathbb A_{F,\mathrm{fin}}\bigr).
$$

The left side uses the lattice obtained by applying `Formalism.UG.latS` to the standard lattice over $\mathcal O_E$ inside the subring

$$
\mathcal T_{\mathbb A_{F,\mathrm{fin}}}(\mathcal I_E,\operatorname{intAd}(F)),
$$

while the right side uses the standard lattice over that same `Formalism.UG.tensInt` subring.

Proof: introduce the arbitrary data and unfold `levelAfL` and `levelAf`. Both are defined by applying `Formalism.UG.level` to the same $\sigma$, the same $J$, and the same ring $R=\mathbb A_{F,\mathrm{fin}}$. It remains to identify the lattice arguments. This is exactly D6 with $R=\mathbb A_{F,\mathrm{fin}}$ and $S_2=\operatorname{intAd}(F)$. Rewriting by D6 proves the equality.

## D8. `Formalism.UG.P.level_subgroup_local_standard`

This theorem proves the proposition `Formalism.UG.LevelVLStd`. Unfolded, it states: for all types $F,E$ in `Type` with $F$ a field and a number field, $E$ a field and a number field, and $E$ an $F$-algebra, for all finite types $n$ with decidable equality, for all $F$-algebra endomorphisms $\sigma:E\to_F E$, for all $n\times n$ matrices $J$ over $E$, and for every height-one prime $v$ of $\mathcal O_F$, one has

$$
\operatorname{levelVL}_{\sigma,J,v}\bigl(\operatorname{stdLat}_{\mathcal O_E}(E^n)\bigr)
=
\operatorname{levelV}_{\sigma,J,v}.
$$

Both sides are subgroups of

$$
GL_n\bigl(E\otimes_F F_v\bigr).
$$

The left side uses the lattice obtained by applying `Formalism.UG.latS` to the standard lattice over $\mathcal O_E$ inside the subring

$$
\mathcal T_{F_v}\bigl(\mathcal I_E,
(v.\mathrm{adicCompletionIntegers}(F)).\mathrm{toSubring}\bigr),
$$

while the right side uses the standard lattice over that same `Formalism.UG.tensInt` subring.

Proof: introduce the arbitrary data and unfold `levelVL` and `levelV`. Both are defined by applying `Formalism.UG.level` to the same $\sigma$, the same $J$, and the same completion ring $R=F_v$. It remains to identify the lattice arguments. This is exactly D6 with $R=F_v$ and $S_2=(v.\mathrm{adicCompletionIntegers}(F)).\mathrm{toSubring}$. Rewriting by D6 proves the equality.
