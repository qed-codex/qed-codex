---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsGlob.lean"
declarations: ["Formalism.UG.P.csGlob_eq", "Formalism.UG.P.csGlob_lattice", "Formalism.UG.P.csGlobN", "Formalism.UG.P.csGlob_N_fg", "Formalism.UG.P.csGlob_int", "Formalism.UG.P.csGlob_tmul_int", "Formalism.UG.P.global_lattice_one_holds", "Formalism.UG.P.global_lattice_isLattice_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "892b33c4e4f14b9be3ff842f9998df19eb2033455dd2c08bacf5cb4a37b0f59a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 3, "verified": 8, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.UG.P`, with `Formalism.UG` opened. All ambient types mentioned below lie in `Type`, not in a higher universe.

Throughout the main sections, $F$ and $E$ are types with `Field F`, `NumberField F`, `Field E`, `NumberField E`, and `Algebra F E`. When the statement uses a finite index type, $n$ is a type with `Fintype n` and `DecidableEq n`. Write $\mathcal O_F$ and $\mathcal O_E$ for the corresponding rings of integers.

The module uses the local abbreviations

$$
\mathcal A=E\otimes_F \operatorname{FiniteAdeleRing}(\mathcal O_F,F),
$$

$$
\mathcal S=\operatorname{tensInt}\bigl(\operatorname{FiniteAdeleRing}(\mathcal O_F,F)\bigr)(\operatorname{intOE}E)(\operatorname{intAd}F),
$$

so $\mathcal S$ is a subring of $\mathcal A$, and

$$
\iota=\operatorname{inclE}\colon E\to \mathcal A.
$$

These are the local notations `𝒜`, `𝒮`, and `ι` in the source. All definitions in the module are noncomputable.

The variable $n$ occurs only in declarations whose statements mention it; in declarations not using it, it is not an additional parameter.

---

## D1. `Formalism.UG.P.csGlob_eq`

Let $g\in GL_n(\mathcal A)$ and let $\Lambda\le (n\to E)$ be a submodule over $\mathcal O_E$. Then

$$
\operatorname{globLat}(g,\Lambda)
=
\operatorname{adelstabLam}\bigl(F,E,g,\operatorname{latS}_{\mathcal S}(\Lambda)\bigr),
$$

where the left side is `Formalism.UG.CS.globLat`, and the right side uses `Formalism.UG.P.adelstabLam` and `Formalism.UG.latS` with the subring $\mathcal S$. The proof is by definitional equality (`rfl`): the two sides unfold to the same submodule.

---

## D2. `Formalism.UG.P.csGlob_lattice`

Let $\Lambda\le (n\to E)$ be a submodule over $\mathcal O_E$. Assume

$$
\text{Module.Finite (𝓞 E) Λ}
$$

and

$$
\operatorname{span}_E(\Lambda)=\top
$$

as a submodule of $n\to E$. Let $g\in GL_n(\mathcal A)$. Then

$$
\operatorname{Submodule.IsLattice}_E\bigl(\operatorname{globLat}(g,\Lambda)\bigr).
$$

Proof. First apply `Formalism.UG.P.adelstabL_lower` to $\Lambda$ and the spanning hypothesis, obtaining a nonzero $c_1\in\mathcal O_F$ such that for every $v:n\to\mathcal A$ whose coordinates lie in $\mathcal S$, the vector with coordinates $\operatorname{levelafC}_E(c_1)v_i$ lies in $\operatorname{latS}_{\mathcal S}(\Lambda)$. Next apply `Formalism.UG.P.adelstabL_upper` to $\Lambda$ and the finite-generation hypothesis, obtaining a nonzero $c_2\in\mathcal O_F$ such that for every $v\in\operatorname{latS}_{\mathcal S}(\Lambda)$, each coordinate $\operatorname{levelafC}_E(c_2)v_i$ lies in $\mathcal S$. Then use `Formalism.UG.P.levelaf_exists_denom` on $g$, obtaining a nonzero $d\in\mathcal O_F$ and an element $c\in\mathcal S$ with image $\operatorname{levelafC}_E(d)$, such that both $c\cdot g$ and $c\cdot g^{-1}$ have all matrix entries in $\mathcal S$. Applying `Formalism.UG.P.adelstab_entries` to $g$ and to $g^{-1}$ gives entrywise membership in $\mathcal S$ for $\operatorname{levelafC}_E(d)g$ and $\operatorname{levelafC}_E(d)g^{-1}$. Then `Formalism.UG.P.adelstab_finite` proves finiteness of the corresponding `adelstabLam`, and `Formalism.UG.P.adelstab_span` proves that its $E$-span is top. Finally rewrite $\operatorname{globLat}(g,\Lambda)$ as that `adelstabLam` using D1, and combine the finite-generation and spanning properties to obtain the lattice property.

---

## D3. `Formalism.UG.P.csGlobN`

For types $F,E$ with the ambient number-field assumptions and `Algebra F E`, the definition `Formalism.UG.P.csGlobN F E` is the $\mathcal O_F$-submodule of $E$ whose carrier is

$$
\{e\in E\mid \iota(e)\in\mathcal S\}.
$$

Thus an element $e\in E$ belongs to `csGlobN F E` exactly when its image in $E\otimes_F \operatorname{FiniteAdeleRing}(\mathcal O_F,F)$ lies in the subring $\mathcal S$.

The submodule structure is the usual one on $E$: addition and zero are inherited from $E$, and the $\mathcal O_F$-action is through the algebra maps $\mathcal O_F\to F\to E$. Closure under addition and zero is immediate. For scalar closure, if $c\in\mathcal O_F$ and $x\in E$ satisfies $\iota(x)\in\mathcal S$, then

$$
\iota(c\cdot x)
=
\iota(\operatorname{alg}_{\mathcal O_F\to E}(c))\iota(x),
$$

and $\iota(\operatorname{alg}_{\mathcal O_F\to E}(c))\in\mathcal S$ by `Formalism.UG.P.adelstab_incl_int`, so the product lies in $\mathcal S$.

---

## D4. `Formalism.UG.P.csGlob_N_fg`

With the ambient number-field assumptions, the submodule `Formalism.UG.P.csGlobN F E` is finitely generated over $\mathcal O_F$:

$$
(\texttt{csGlobN F E}).\mathrm{FG}.
$$

Proof. Choose a finite $F$-basis $\beta$ of $E$. Applying `Formalism.UG.P.sf_den` to $\beta$ gives a nonzero integer $d_0$ such that $d_0\beta_i$ is integral over $\mathbb Z$ for every basis element $\beta_i$. Let $\beta'$ be the dual basis of $\beta$ with respect to the trace form $\operatorname{TraceForm}_{F,E}$. Define

$$
W=\operatorname{span}_{\mathcal O_F}\{d_0^{-1}\beta'_i\}.
$$

For $e\in\texttt{csGlobN F E}$, the membership $\iota(e)\in\mathcal S$ and `Formalism.UG.P.adelstab_tr_mem` give the trace-integrality hypothesis needed to apply `Formalism.UG.P.adelstab_dual` with the basis $\beta$, the integer $d_0$, and the element $e$. This yields

$$
d_0 e\in \operatorname{span}_{\mathcal O_F}\{\beta'_i\}.
$$

Multiplying by $d_0^{-1}$ shows $e\in W$. Hence `csGlobN F E` is contained in the finitely generated $\mathcal O_F$-module $W$. Since $W$ is Noetherian, the submodule `csGlobN F E` is Noetherian and therefore finitely generated.

---

## D5. `Formalism.UG.P.csGlob_int`

Let $e\in E$. Assume

$$
\iota(e)\in\mathcal S.
$$

Then $e$ is integral over $\mathbb Z$:

$$
\operatorname{IsIntegral}_{\mathbb Z}(e).
$$

Proof. First note that `csGlobN F E` is not the zero submodule: $1\in E$ lies in it because $\iota(1)=1\in\mathcal S$, so if the submodule were zero then $1=0$, impossible. By D4, `csGlobN F E` is finitely generated over $\mathcal O_F$. The hypothesis $\iota(e)\in\mathcal S$ implies that for every $m\in\texttt{csGlobN F E}$, the product $e m$ again lies in `csGlobN F E`, because $\iota(e m)=\iota(e)\iota(m)$ and $\mathcal S$ is a subring. Applying the criterion `isIntegral_of_smul_mem_submodule` to the nonzero finitely generated $\mathcal O_F$-submodule `csGlobN F E` shows that $e$ is integral over $\mathcal O_F$. Since $\mathcal O_F$ is integral over $\mathbb Z$, transitivity of integrality gives that $e$ is integral over $\mathbb Z$.

---

## D6. `Formalism.UG.P.csGlob_tmul_int`

Let $x\in E$ and $\rho\in\mathcal O_F$. Then in $\mathcal A=E\otimes_F \operatorname{FiniteAdeleRing}(\mathcal O_F,F)$,

$$
x\otimes_F \operatorname{alg}_{\mathcal O_F\to \operatorname{FiniteAdeleRing}(\mathcal O_F,F)}(\rho)
=
\iota\bigl(\operatorname{alg}_{\mathcal O_F\to E}(\rho)\cdot x\bigr).
$$

Proof. Rewrite the adelic scalar using the scalar tower $\mathcal O_F\to F\to \operatorname{FiniteAdeleRing}(\mathcal O_F,F)$, and rewrite the element $\operatorname{alg}_{\mathcal O_F\to E}(\rho)\cdot x$ using the scalar tower $\mathcal O_F\to F\to E$. Express the adelic scalar as the scalar multiple of $1$, move the $F$-scalar across the tensor product using the tensor-product scalar identities, and identify the result with the image under $\iota$. The final equality is definitional after these rewrites.

---

## D7. `Formalism.UG.P.csGlob_approx`

Assume `Formalism.UG.CS.IntAdApprox`. Let $D\in\mathcal O_F$ with $D\ne 0$, let $s\in\mathcal A$, and assume $s\in\mathcal S$. Then there exist $b\in\mathcal O_E$ and $t\in\mathcal S$ such that

$$
s
=
\iota\bigl(\operatorname{alg}_{\mathcal O_E\to E}(b)\bigr)
+
\operatorname{levelafC}_E(D)\,t.
$$

Proof. Choose a finite $\mathbb Z$-spanning family $b_0,\dots,b_{m-1}$ of $\mathcal O_E$. Since $s\in\mathcal S$, `Formalism.UG.P.levelaf_decomp` decomposes $s$ as a finite sum

$$
s=\sum_j \operatorname{alg}_{\mathcal O_E\to E}(b_j)\otimes_F r_j,
$$

with each $r_j\in\operatorname{intAd}F$. Apply the hypothesis `IntAdApprox` to each $r_j$ with the same nonzero $D$, obtaining

$$
r_j=\operatorname{alg}_{\mathcal O_F\to \operatorname{FiniteAdeleRing}(\mathcal O_F,F)}(\rho_j)
+
\operatorname{alg}_{\mathcal O_F\to \operatorname{FiniteAdeleRing}(\mathcal O_F,F)}(D)y_j,
$$

where $\rho_j\in\mathcal O_F$ and $y_j\in\operatorname{intAd}F$. Set

$$
b=\sum_j \operatorname{alg}_{\mathcal O_F\to\mathcal O_E}(\rho_j)b_j
$$

and

$$
t=\sum_j \operatorname{alg}_{\mathcal O_E\to E}(b_j)\otimes_F y_j.
$$

Each summand of $t$ lies in $\mathcal S$ by `Formalism.UG.P.levelaf_tmul_mem`, so $t\in\mathcal S$. Substituting the decompositions of the $r_j$ into the expression for $s$, using distributivity, the definition of `levelafC`, and D6 to rewrite the terms involving the $\rho_j$, gives the desired equality.

---

## D8. `Formalism.UG.P.csGlob_single`

Let $\Lambda\le (n\to E)$ be a submodule over $\mathcal O_E$, and assume

$$
\operatorname{span}_E(\Lambda)=\top.
$$

Then there exists a nonzero integer $m$ such that for every $k\in n$, the vector in $n\to E$ whose $k$-th coordinate is $m$ and whose other coordinates are $0$ belongs to $\Lambda$.

Proof. For each $k$, since the $E$-span of $\Lambda$ is top, the standard basis vector with coordinate $1$ at $k$ lies in the $E$-span of $\Lambda$. Hence it can be written as a finite $E$-linear combination of elements of $\Lambda$. Choose such finite data for every $k$, giving coefficients $f_{k,j}\in E$ and vectors $w_{k,j}\in\Lambda$. Apply `Formalism.UG.P.adelstabL_den` to the whole finite family of coefficients $f_{k,j}$. This gives a nonzero integer $m$ such that every product $m f_{k,j}$ is integral over $\mathbb Z$, hence defines an element of $\mathcal O_E$. For each $k$, rewrite the vector with coordinate $m$ at $k$ as the finite sum

$$
\sum_j (m f_{k,j})\cdot w_{k,j}.
$$

Each coefficient $m f_{k,j}$ lies in $\mathcal O_E$, so this is an $\mathcal O_E$-linear combination of elements of $\Lambda$, and therefore belongs to $\Lambda$.

---

## D9. `Formalism.UG.P.csGlob_one`

Assume `Formalism.UG.CS.IntAdApprox`. Let $\Lambda\le (n\to E)$ be a submodule over $\mathcal O_E$. Assume

$$
\text{Module.Finite (𝓞 E) Λ}
$$

and

$$
\operatorname{span}_E(\Lambda)=\top.
$$

Then

$$
\operatorname{globLat}(1,\Lambda)=\Lambda,
$$

where $1$ is the identity element of $GL_n(\mathcal A)$.

Proof. Use D8 to obtain a nonzero integer $m$ such that for every $k\in n$, the vector with $k$-th coordinate $m$ and all other coordinates $0$ lies in $\Lambda$. Use `Formalism.UG.P.adelstabL_upper` on $\Lambda$ and the finite-generation hypothesis to obtain a nonzero $c_2\in\mathcal O_F$ such that for every $v\in\operatorname{latS}_{\mathcal S}(\Lambda)$ and every coordinate $i$, the element $\operatorname{levelafC}_E(c_2)v_i$ lies in $\mathcal S$. Put $c_1=(m)\in\mathcal O_F$, so $c_1\ne 0$ and $\operatorname{alg}_{\mathcal O_F\to E}(c_1)=m$.

First prove an auxiliary approximation statement: for every $u\in\operatorname{latS}_{\mathcal S}(\Lambda)$, there exist $y\in\Lambda$ and $s:n\to\mathcal A$ with every $s_i\in\mathcal S$ such that

$$
u_i=\iota(y_i)+\operatorname{levelafC}_E(c_1)s_i
$$

for all $i$. This is proved by induction on the expression of $u$ as an element of the submodule generated by the images of $\Lambda$. The generator case and zero case are immediate. Addition combines the corresponding $y$'s and $s$'s. For scalar multiplication by an element $a\in\mathcal S$, apply D7 to $a$ with nonzero $D=c_1c_2$, obtaining

$$
a=\iota(\operatorname{alg}_{\mathcal O_E\to E}(b))+\operatorname{levelafC}_E(c_1c_2)t
$$

with $b\in\mathcal O_E$ and $t\in\mathcal S$. Multiplying the induction decomposition for $u$ by $a$, and using that $\operatorname{levelafC}_E(c_2)\iota(y_i)\in\mathcal S$ by the choice of $c_2$, produces the required new decomposition with $b\cdot y\in\Lambda$.

Now prove the equality of submodules by extensionality. If $x\in\operatorname{globLat}(1,\Lambda)$, then because the matrix is the identity, the condition reduces to

$$
(\iota(x_i))_i\in\operatorname{latS}_{\mathcal S}(\Lambda).
$$

Apply the auxiliary statement to this element, obtaining $y\in\Lambda$ and $s_i\in\mathcal S$ with

$$
\iota(x_i)=\iota(y_i)+\operatorname{levelafC}_E(c_1)s_i.
$$

Since $\operatorname{levelafC}_E(c_1)=\iota(m)$, this gives

$$
\iota\bigl((x_i-y_i)/m\bigr)=s_i\in\mathcal S.
$$

By D5, each $(x_i-y_i)/m$ is integral over $\mathbb Z$, hence defines an element $a_i\in\mathcal O_E$. Therefore

$$
x-y=\sum_i a_i\cdot e_i(m),
$$

where $e_i(m)$ is the vector with $m$ in coordinate $i$ and $0$ elsewhere. Each $e_i(m)\in\Lambda$ by the choice of $m$, and $y\in\Lambda$, so $x\in\Lambda$.

Conversely, if $x\in\Lambda$, then the vector $(\iota(x_i))_i$ lies in the submodule generated by the images of $\Lambda$, hence in $\operatorname{latS}_{\mathcal S}(\Lambda)$. Since the matrix is the identity, this means $x\in\operatorname{globLat}(1,\Lambda)$. Thus the two submodules are equal.

---

## D10. `Formalism.UG.P.global_lattice_one_holds`

This theorem has statement

$$
\texttt{Formalism.UG.CS.GlobLatOne}.
$$

It has no explicit parameters; the proposition `GlobLatOne` quantifies over all the relevant number-field data, lattices, and hypotheses.

Proof. Unfold `Formalism.UG.CS.GlobLatOne`, introduce the number fields, the finite index type, the lattice $\Lambda$, and the hypotheses of finite generation and top $E$-span. Then apply D9, `Formalism.UG.P.csGlob_one`, using the global hypothesis `Formalism.UG.P.csGlob_intAdApprox` as the required `IntAdApprox` input.

---

## D11. `Formalism.UG.P.global_lattice_isLattice_holds`

This theorem has statement

$$
\texttt{Formalism.UG.CS.GlobLatLattice}.
$$

Again there are no explicit parameters; the proposition quantifies over all the relevant number-field data, lattices, and elements $g\in GL_n(\mathcal A)$.

Proof. Unfold `Formalism.UG.CS.GlobLatLattice`, introduce the number fields, the finite index type, the lattice $\Lambda$, the finite-generation and spanning hypotheses, and the element $g$. Then apply D2, `Formalism.UG.P.csGlob_lattice`, directly to these data.
