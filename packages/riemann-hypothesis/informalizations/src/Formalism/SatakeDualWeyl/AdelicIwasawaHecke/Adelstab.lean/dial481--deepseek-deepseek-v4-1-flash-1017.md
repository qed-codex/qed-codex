---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Adelstab.lean"
declarations: ["Formalism.UG.P.adelstab_trace_int", "Formalism.UG.P.adelstab_incl_C", "Formalism.UG.P.adelstab_algebraMap_ne_zero", "Formalism.UG.P.adelstab_levelafC_one", "Formalism.UG.P.adelic_stabilizer_finite_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9c1f14ee4c7032bcdd65c727afa4f8da3bd653a4fe4709f21e9554649083c24f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 3, "verified": 5, "wrong": 12}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.UG.P`, with the namespaces `Matrix`, `TensorProduct`, `NumberField`, `IsDedekindDomain`, and `Formalism.UG` opened. All type parameters appearing in the module are declared in `Type`, not in an arbitrary universe: the field types $F,E$, the finite index type $n$, and the auxiliary basis index type $\iota$ are all objects of `Type`.

Throughout, for a number field $F$, let $\mathcal O_F$ denote `NumberField.RingOfIntegers F`, and let

$$
\mathbb A_F=\mathrm{FiniteAdeleRing}(\mathcal O_F,F)
$$

be the finite adele ring. For number fields $F,E$ with an algebra structure $F\to E$, write

$$
\mathcal A=E\otimes_F \mathbb A_F,
\qquad
\mathcal S=\operatorname{tensInt}(\mathbb A_F)(\mathcal O_E)(\operatorname{intAd}F),
$$

where $\operatorname{intAd}F$ is the subring of integral finite adeles and $\operatorname{tensInt}$ is the tensor-product integral subring from the reference material. Also let

$$
\iota:E\longrightarrow \mathcal A
$$

be the left inclusion $e\mapsto e\otimes 1$, i.e. `inclE`, and let

$$
\operatorname{levelafC}(d)=1\otimes \operatorname{alg}(d)
$$

for $d\in\mathcal O_F$, as in `Formalism.UG.P.levelafC`.

The trace section uses ambient variables $F,E$ with `Field F`, `NumberField F`, `Field E`, `NumberField E`, and `Algebra F E`. The later sections additionally use $n:\mathrm{Type}$ with `Fintype n` and `DecidableEq n`.

---

## D1. `Formalism.UG.P.adelstabT`

This is a noncomputable definition. Its explicit parameters are the field types $F$ and $E$. The implicit parameters are the typeclass assumptions `Field F`, `NumberField F`, `Field E`, `NumberField E`, and `Algebra F E`.

It defines an $F$-linear map

$$
\operatorname{adelstabT}_{F,E}:
E\otimes_F \mathbb A_F \longrightarrow \mathbb A_F.
$$

On a pure tensor $e\otimes a$, it is given by

$$
\operatorname{adelstabT}_{F,E}(e\otimes a)
=
\operatorname{alg}_{F\to \mathbb A_F}\bigl(\operatorname{Tr}_{E/F}(e)\bigr)\cdot a.
$$

Equivalently, it is the composition of the trace map $E\to F$ on the first tensor factor with the canonical identification $F\otimes_F \mathbb A_F\cong \mathbb A_F$.

---

## D2. `Formalism.UG.P.adelstabT_tmul`

For $e\in E$ and $a\in \mathbb A_F$,

$$
\operatorname{adelstabT}_{F,E}(e\otimes a)
=
\operatorname{alg}_{F\to \mathbb A_F}\bigl(\operatorname{Tr}_{E/F}(e)\bigr)\cdot a.
$$

The proof unfolds the definition of `adelstabT`, evaluates the right tensor product on the pure tensor $e\otimes a$, uses the left unitor identification $F\otimes_F\mathbb A_F\cong \mathbb A_F$, and rewrites the resulting scalar multiplication as multiplication in the adele ring.

---

## D3. `Formalism.UG.P.adelstab_trace_int`

For every $b\in\mathcal O_E$, there exists $t\in\mathcal O_F$ such that

$$
\operatorname{alg}_{\mathcal O_F\to F}(t)
=
\operatorname{Tr}_{E/F}\bigl(\operatorname{alg}_{\mathcal O_E\to E}(b)\bigr).
$$

Thus the trace of an integral element of $E$ lies in the image of the ring of integers of $F$ inside $F$.

The proof uses the standard integrality of traces of integral elements: applying `Algebra.isIntegral_trace` with base ring $\mathbb Z$ to the integral element $b\in\mathcal O_E$ shows that the trace is integral over $\mathbb Z$. Since the trace lies in $F$, it belongs to $\mathcal O_F$.

---

## D4. `Formalism.UG.P.adelstabT_mem`

Let $s\in \mathcal A$. If $s\in\mathcal S$, then

$$
\operatorname{adelstabT}_{F,E}(s)\in \operatorname{intAd}F.
$$

The parameter $s$ is implicit; the hypothesis $s\in\mathcal S$ is explicit.

The proof writes $s$ using `levelaf_decomp` with respect to a $\mathbb Z$-basis of $\mathcal O_E$, as a finite sum

$$
s=\sum_j \operatorname{alg}_{\mathcal O_E\to E}(b_j)\otimes r_j,
$$

where each $r_j\in\operatorname{intAd}F$. Applying linearity of `adelstabT` reduces to a single summand. By D2, the image of such a summand is

$$
\operatorname{alg}_{F\to\mathbb A_F}\bigl(\operatorname{Tr}_{E/F}(\operatorname{alg}(b_j))\bigr)\,r_j.
$$

Using D3, the trace is replaced by the image of some $t\in\mathcal O_F$, and the product lies in $\operatorname{intAd}F$ by `levelaf_int_mem` and closure under multiplication.

---

## D5. `Formalism.UG.P.adelstab_F_int`

For $k\in F$, if

$$
\operatorname{alg}_{F\to\mathbb A_F}(k)\in \operatorname{intAd}F,
$$

then

$$
k\in \operatorname{range}(\operatorname{alg}_{\mathcal O_F\to F}).
$$

That is, a rational element whose principal finite adele is integral at every finite place is an algebraic integer.

The proof applies `HeightOneSpectrum.mem_integers_of_valuation_le_one` to $k$. For each height-one prime $v$, the hypothesis gives that the component of the adele in the $v$-adic completion is integral. Rewriting this integrality using `HeightOneSpectrum.mem_adicCompletionIntegers` and `levelaf_valued_algebraMap` gives valuation $\le 1$ at every finite place. Hence $k\in\mathcal O_F$.

---

## D6. `Formalism.UG.P.adelstab_incl_int`

For $b\in\mathcal O_E$,

$$
\iota\bigl(\operatorname{alg}_{\mathcal O_E\to E}(b)\bigr)\in\mathcal S.
$$

The proof is the reference result `levelaf_tmul_mem b (one_mem _)`, applied with $y=1\in\operatorname{intAd}F$.

---

## D7. `Formalism.UG.P.adelstab_tr_mem`

Let $e\in E$, and assume

$$
\iota(e)\in\mathcal S.
$$

Then for every $b\in\mathcal O_E$,

$$
\operatorname{Tr}_{E/F}\bigl(e\cdot \operatorname{alg}_{\mathcal O_E\to E}(b)\bigr)
\in
\operatorname{range}(\operatorname{alg}_{\mathcal O_F\to F}).
$$

The proof first uses multiplicativity of $\iota$ and D6 to show

$$
\iota\bigl(e\cdot \operatorname{alg}(b)\bigr)\in\mathcal S.
$$

Applying D4 gives that its `adelstabT` image lies in $\operatorname{intAd}F$. By D2, this image is identified with the principal adele associated to the trace. D5 then implies that the trace itself lies in the image of $\mathcal O_F$ in $F$.

---

## D8. `Formalism.UG.P.adelstab_dual`

Let $\beta$ be an $F$-basis of $E$, indexed by a finite type $\iota$ with decidable equality. Let $d,e\in E$. Assume:

1. For every $i$, the element $d\cdot \beta_i$ is integral over $\mathbb Z$.
2. For every $b\in\mathcal O_E$,

$$
\operatorname{Tr}_{E/F}\bigl(e\cdot \operatorname{alg}_{\mathcal O_E\to E}(b)\bigr)
\in
\operatorname{range}(\operatorname{alg}_{\mathcal O_F\to F}).
$$

Then

$$
d e\in
\operatorname{span}_{\mathcal O_F}
\left(
\left\{
\beta_i'
\right\}_{i\in\iota}
\right),
$$

where $\beta'$ is the dual basis of $\beta$ with respect to the trace form $\operatorname{Tr}_{E/F}(xy)$, constructed using `Algebra.traceForm F E` and `traceForm_nondegenerate F E`.

The proof writes $d e$ in the dual basis. Its coefficient along $\beta_i'$ is the trace of $d e\cdot \beta_i$, equivalently of $e\cdot (d\beta_i)$. Hypothesis 2, applied to the integral element $d\beta_i\in\mathcal O_E$, shows that this coefficient lies in the image of $\mathcal O_F$. Hence $d e$ is an $\mathcal O_F$-linear combination of the dual basis elements.

---

## D9. `Formalism.UG.P.adelstab_incl_C`

For $d\in\mathcal O_F$,

$$
\iota\bigl(\operatorname{alg}_{\mathcal O_F\to E}(d)\bigr)
=
\operatorname{levelafC}(d).
$$

Both sides are elements of $E\otimes_F\mathbb A_F$. The proof unfolds `levelafC` and `inclE`, applies the scalar tower identities for $\mathcal O_F\to F\to E$ and $\mathcal O_F\to F\to \mathbb A_F$, rewrites algebra maps as scalar multiplication by $1$, and uses the tensor identity $(a\cdot 1_E)\otimes 1=1_E\otimes(a\cdot 1_{\mathbb A_F})$.

---

## D10. `Formalism.UG.P.adelstab_algebraMap_ne_zero`

For $d\in\mathcal O_F$, if $d\ne 0$, then

$$
\operatorname{alg}_{\mathcal O_F\to E}(d)\ne 0.
$$

The proof uses injectivity of the composite $\mathcal O_F\to F\to E$: the map $\mathcal O_F\to F$ is injective because $F$ is the fraction field of $\mathcal O_F$, and $F\to E$ is injective because $E$ is an $F$-algebra over a field.

---

## D11. `Formalism.UG.P.adelstabLam`

This is a noncomputable definition. Its explicit parameters are the field types $F,E$, a matrix $G\in \mathrm{GL}_n(\mathcal A)$, and an $\mathcal S$-submodule $L\subseteq \mathcal A^n$. The index type $n$ is implicit, with `Fintype n` and `DecidableEq n`; the field assumptions on $F,E$ and the algebra $F\to E$ are implicit typeclass parameters.

It defines an $\mathcal O_E$-submodule

$$
\operatorname{adelstabLam}(G,L)\subseteq E^n
$$

by

$$
x\in \operatorname{adelstabLam}(G,L)
\iff
(G^{-1}\text{ as an }n\times n\text{ matrix over }\mathcal A)
\cdot
\iota(x)\in L,
$$

where $\iota(x)=(\iota(x_i))_{i\in n}\in\mathcal A^n$.

The module structure over $\mathcal O_E$ is the natural one. For $a\in\mathcal O_E$, one has

$$
\iota(a\cdot x)=\iota(\operatorname{alg}_{\mathcal O_E\to E}(a))\cdot \iota(x),
$$

and $\iota(\operatorname{alg}_{\mathcal O_E\to E}(a))\in\mathcal S$ by D6, so $L$ is closed under the corresponding scalar action.

---

## D12. `Formalism.UG.P.adelstab_mem_iff`

For $G\in\mathrm{GL}_n(\mathcal A)$, an $\mathcal S$-submodule $L\subseteq\mathcal A^n$, and $x\in E^n$,

$$
x\in \operatorname{adelstabLam}(G,L)
\iff
(G^{-1}\text{ as a matrix over }\mathcal A)\cdot \iota(x)\in L.
$$

This is the defining equivalence of D11.

---

## D13. `Formalism.UG.P.adelstab_stab`

Let $G\in\mathrm{GL}_n(\mathcal A)$, let $L\subseteq\mathcal A^n$ be an $\mathcal S$-submodule, and let $\gamma_0\in\mathrm{GL}_n(E)$. Assume

$$
G^{-1}\cdot \operatorname{bc}(\iota)(\gamma_0)\cdot G
\in
\operatorname{stabGL}(L),
$$

where $\operatorname{bc}(\iota)$ applies the ring map $\iota:E\to\mathcal A$ entrywise to matrices. Then

$$
\gamma_0\in \operatorname{stabGL}(\operatorname{adelstabLam}(G,L)).
$$

The proof checks the defining equivalence for the stabilizer: for every $x\in E^n$, using D12, the condition $x\in\operatorname{adelstabLam}(G,L)$ is equivalent to

$$
G^{-1}\iota(x)\in L.
$$

The matrix identity

$$
\iota(\gamma_0\cdot x)
=
\operatorname{bc}(\iota)(\gamma_0)\cdot \iota(x)
$$

and the hypothesis that $G^{-1}\operatorname{bc}(\iota)(\gamma_0)G$ stabilizes $L$ allow cancellation of the outer $G$ factors, giving the required equivalence for $\gamma_0 x$.

---

## D14. `Formalism.UG.P.adelstab_span`

Let $G\in\mathrm{GL}_n(\mathcal A)$, let $L\subseteq\mathcal A^n$ be an $\mathcal S$-submodule, and let $c_1,d\in\mathcal O_F$. Assume:

1. $c_1\ne 0$.
2. $d\ne 0$.
3. For every $v\in\mathcal A^n$, if every component $v_i$ lies in $\mathcal S$, then the vector

$$
(\operatorname{levelafC}(c_1)\cdot v_i)_{i\in n}
$$

lies in $L$.
4. For every $i,j\in n$,

$$
\operatorname{levelafC}(d)\cdot (G^{-1})_{ij}\in\mathcal S.
$$

Then

$$
\operatorname{span}_E\bigl(\operatorname{adelstabLam}(G,L)\bigr)=\top
$$

inside $E^n$.

The proof sets $u=\operatorname{alg}_{\mathcal O_F\to E}(c_1 d)$. By D10, $u\ne 0$. For each standard basis vector $e_k$, it shows $u e_k\in\operatorname{adelstabLam}(G,L)$. Indeed, applying $G^{-1}\iota$ to $u e_k$ gives the column vector whose $i$-th entry is

$$
\operatorname{levelafC}(c_1)\cdot
\bigl(\operatorname{levelafC}(d)\cdot (G^{-1})_{ik}\bigr),
$$

and this lies in $L$ by assumptions 3 and 4. Since $u\ne 0$, each standard basis vector is an $E$-multiple of an element of the lattice, so the $E$-span is all of $E^n$.

---

## D15. `Formalism.UG.P.adelstab_finite`

Let $G\in\mathrm{GL}_n(\mathcal A)$, let $L\subseteq\mathcal A^n$ be an $\mathcal S$-submodule, and let $c_2,d\in\mathcal O_F$. Assume:

1. $c_2\ne 0$.
2. $d\ne 0$.
3. For every $v\in L$ and every $i\in n$,

$$
\operatorname{levelafC}(c_2)\cdot v_i\in\mathcal S.
$$

4. For every $i,j\in n$,

$$
\operatorname{levelafC}(d)\cdot G_{ij}\in\mathcal S.
$$

Then $\operatorname{adelstabLam}(G,L)$ is a finite module over $\mathcal O_E$.

The proof chooses an $F$-basis $\beta$ of $E$. Using `sf_den`, it finds a nonzero $d_0\in E$, integral over $\mathbb Z$, such that all $d_0\beta_i$ are integral over $\mathbb Z$. Let $\beta'$ be the trace-dual basis. Set

$$
u=\operatorname{alg}_{\mathcal O_F\to E}(d c_2),
\qquad
q=(d_0 u)^{-1}.
$$

It defines a finite $\mathcal O_F$-span $W$ generated by the vectors $\operatorname{single}_j(q\beta'_k)$. For any $x\in\operatorname{adelstabLam}(G,L)$, the vector $w=G^{-1}\iota(x)$ lies in $L$. Hypothesis 3 and the matrix-entry hypothesis 4 show that for each $j$,

$$
\iota(u x_j)\in\mathcal S.
$$

Then D7 gives integrality of all traces of $u x_j$ against integral elements of $E$. D8, applied to $d_0$ and $u x_j$, shows that $d_0 u x_j$ lies in the $\mathcal O_F$-span of $\beta'$. Multiplying by $q$ shows $x_j$ lies in the span of the chosen generators, hence $x\in W$. Thus the restriction of scalars of $\operatorname{adelstabLam}(G,L)$ from $\mathcal O_E$ to $\mathcal O_F$ is a submodule of a finite $\mathcal O_F$-module. Since $\mathcal O_F$ is Noetherian, it is finite over $\mathcal O_F$, and therefore finite over $\mathcal O_E$.

---

## D16. `Formalism.UG.P.adelstab_entries`

Let $G\in\mathrm{GL}_n(\mathcal A)$, $d\in\mathcal O_F$, and $c\in\mathcal S$. Assume

$$
(c:\mathcal A)=\operatorname{levelafC}(d),
$$

and that the scalar multiple

$$
(c:\mathcal A)\cdot (G:\operatorname{Mat}_{n\times n}(\mathcal A))
$$

lies in the range of the entrywise map from matrices over $\mathcal S$ to matrices over $\mathcal A$. Then for every $i,j\in n$,

$$
\operatorname{levelafC}(d)\cdot G_{ij}\in\mathcal S.
$$

The proof chooses a matrix $M$ over $\mathcal S$ whose image is $cG$, compares the $(i,j)$-entry, rewrites $c$ as $\operatorname{levelafC}(d)$, and concludes that the left-hand side is exactly the $(i,j)$-entry of $M$, hence lies in $\mathcal S$.

---

## D17. `Formalism.UG.P.adelstab_core`

Let $F,E$ be number fields with $F\hookrightarrow E$, and let $n$ be finite with decidable equality. The parameters are:

- $\sigma:E\to_\mathbb Q E$? More precisely, $\sigma:E\to_F E$ is an $F$-algebra endomorphism of $E$.
- $J$ is an $n\times n$ matrix over $E$.
- Hypotheses:
  1. For every ring homomorphism $\tau:E\to\mathbb C$,
     

$$
\tau\circ\sigma=\overline{\tau},
$$

     where the bar is complex conjugation.
  2. $J$ is Hermitian with respect to $\sigma$: `IsHerm σ J`.
  3. $\det J$ is a unit.
  4. `IsTotDef σ J` holds.
- $L\subseteq\mathcal A^n$ is an $\mathcal S$-submodule.
- $K\le \mathrm{GL}_n(\mathcal A)$ is a subgroup.
- $h_K:K\le \operatorname{stabGL}(L)$.
- $c_1,c_2\in\mathcal O_F$ are nonzero.
- For every $v\in\mathcal A^n$, if all components $v_i\in\mathcal S$, then
  

$$
(\operatorname{levelafC}(c_1)\cdot v_i)_{i\in n}\in L.
$$

- For every $v\in L$ and every $i\in n$,
  

$$
\operatorname{levelafC}(c_2)\cdot v_i\in\mathcal S.
$$

- Finally $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$.

The conclusion is that the stabilizer set

$$
\operatorname{stabAt}\left(
\Gamma_U,\, K_U,\, g
\right)
$$

is finite, where

$$
\Gamma_U
=
\operatorname{ratPts}(\sigma,J,\mathbb A_F)\cap
\operatorname{UPts}(\sigma,J,\mathbb A_F),
\qquad
K_U
=
K\cap \operatorname{UPts}(\sigma,J,\mathbb A_F),
$$

and $\operatorname{stabAt}$ is taken inside $\operatorname{UPts}(\sigma,J,\mathbb A_F)$.

The proof proceeds as follows. Let $G\in\mathrm{GL}_n(\mathcal A)$ be the underlying matrix of $g$. Using `levelaf_exists_denom`, choose $d\ne 0$ and $c\in\mathcal S$ with $c=\operatorname{levelafC}(d)$ such that both $cG$ and $cG^{-1}$ have entries in $\mathcal S$. D16 then gives

$$
\operatorname{levelafC}(d)G_{ij}\in\mathcal S,
\qquad
\operatorname{levelafC}(d)(G^{-1})_{ij}\in\mathcal S.
$$

Apply D15 to $\operatorname{adelstabLam}(G,L)$ to get finiteness over $\mathcal O_E$, and D14 to get that its $E$-span is all of $E^n$. Then `UG_stabilizer_finite` gives finiteness of the level subgroup

$$
\operatorname{level}(\sigma,J,\operatorname{adelstabLam}(G,L)).
$$

Now take any element $\gamma$ in the stabilizer set. Since $\gamma\in\operatorname{ratPts}$, it comes from some $\gamma_0\in \operatorname{UJ}(\sigma,J)$ with $\operatorname{bc}(\iota)(\gamma_0)=\gamma$. Since $\gamma\in K_U$, the element

$$
g^{-1}\gamma g
$$

lies in $K$. By $h_K$, this gives

$$
G^{-1}\operatorname{bc}(\iota)(\gamma_0)G\in\operatorname{stabGL}(L).
$$

D13 then gives $\gamma_0\in\operatorname{stabGL}(\operatorname{adelstabLam}(G,L))$. Thus $\gamma_0\in\operatorname{level}(\sigma,J,\operatorname{adelstabLam}(G,L))$. The map $\gamma\mapsto\gamma_0$ is injective because $\operatorname{bc}(\iota)(\gamma_0)=\gamma$. Therefore the stabilizer set injects into a finite level subgroup and is finite.

---

## D18. `Formalism.UG.P.adelstab_levelafC_one`

For the multiplicative identity $1\in\mathcal O_F$,

$$
\operatorname{levelafC}(1)=1
$$

in $E\otimes_F\mathbb A_F$. The proof unfolds $\operatorname{levelafC}$ and uses the tensor-product identity $1\otimes 1=1$.

---

## D19. `Formalism.UG.P.adelstab_mem_stdLat`

For every vector $v\in\mathcal A^n$,

$$
v\in \operatorname{stdLat}(\mathcal S)
\iff
\forall i\in n,\ v_i\in\mathcal S.
$$

Here `stdLat` is taken with coefficient ring the subring $\mathcal S$ of $\mathcal A$. The proof unfolds `stdLat`: membership in the standard lattice means that each coordinate lies in the image of the algebra map $\mathcal S\to\mathcal A$, which is exactly membership in the subring $\mathcal S$.

---

## D20. `Formalism.UG.P.adelic_stabilizer_finite_holds`

This theorem proves the proposition

$$
\texttt{Formalism.UG.AdelicStabFinite}.
$$

Thus, by the definition in the reference material, for all number fields $F,E$, all finite index types $n$, all $\sigma,J$ satisfying the Hermitian, unit-determinant, total-definiteness, and conjugation hypotheses, and all $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$, the stabilizer of $g$ for the action of

$$
\operatorname{ratPts}(\sigma,J,\mathbb A_F)
$$

on

$$
\operatorname{UPts}(\sigma,J,\mathbb A_F)
$$

with respect to the subgroup $\operatorname{levelAf}(\sigma,J)$ is finite.

The proof fixes arbitrary data $F,E,n,\sigma,J,h_\tau,h_H,h_{\det},h_{\mathrm{def}},g$ and applies D17 with

$$
L=\operatorname{stdLat}(\mathcal S),
\qquad
K=\operatorname{levelAf}(\sigma,J),
\qquad
c_1=c_2=1.
$$

The condition $K\le\operatorname{stabGL}(L)$ holds because $\operatorname{levelAf}(\sigma,J)$ is the intersection of $\operatorname{UJ}(\sigma,J)$ with the stabilizer of the standard lattice. The hypotheses on $L$ are verified using D18 and D19: multiplying by $\operatorname{levelafC}(1)=1$ does nothing, and membership in the standard lattice is equivalent to componentwise membership in $\mathcal S$. The conclusion of D17 is exactly the required finiteness assertion, so `AdelicStabFinite` follows.
