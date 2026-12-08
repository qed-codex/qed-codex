---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Afsplit.lean"
declarations: ["Formalism.UG.P.afsplit_stab_iff", "Formalism.UG.P.afsplit_one_mem", "Formalism.UG.P.finite_adele_split_off_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "613feb0341b334bb81ed7497b387febfe887db72e0a1a2de97133495e1333e1b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 20, "verified": 3, "wrong": 0}
---

# Setting

The whole module is in a noncomputable section. It works in the namespace `Formalism.UG.P` and opens `Matrix`, `TensorProduct`, `NumberField`, `IsDedekindDomain`, and `Formalism.UG`. All types appearing below lie in Lean’s `Type` (universe 0).

For a number field $F$, write $\mathcal O_F$ for its ring of integers and $\mathbb A_F$ for the finite adele ring `FiniteAdeleRing (𝓞 F) F`. For a height-one prime $v$ of $\mathcal O_F$, write

$$
K_v=\operatorname{adicCompletion}(F,v),\qquad
O_v=\operatorname{adicCompletionIntegers}(F,v).
$$

The symbol $\otimes$ denotes tensor product over $F$ when $F$ is in context. The map $\operatorname{prV}_v$ is the projection

$$
E\otimes_F \mathbb A_F \longrightarrow E\otimes_F K_v.
$$

For a ring homomorphism $\varphi$, the map $\operatorname{bc}\varphi$ is the induced homomorphism on matrix groups $\mathrm{GL}_n$.

The module uses the reference definitions `stdLat`, `stabGL`, `level`, `UPts`, `levelAf`, `levelV`, `tensInt`, `intOE`, `intAd`, `afsplitIE`, `afsplitEps`, `afsplitC`, `afsplitU`, `sigR`, and `cT`.

The first four declarations use a commutative ring $A$ and an index type $n$, with finiteness and decidable equality assumed when matrices or $\mathrm{GL}_n$ are used. The later declarations use number fields $F,E$, with $E$ an $F$-algebra, a finite decidable index type $n$ when matrices are present, a map $\sigma:E\to_F E$, a matrix $J\in M_n(E)$, and a height-one prime $v$ of $\mathcal O_F$.

---

## D1. `Formalism.UG.P.afsplit_mem_stdLat`

Let $A$ be a commutative ring, let $n$ be a type, let $S$ be a subring of $A$, and let $x:n\to A$. Regard $S$ as a ring and $A$ as an $S$-algebra via the inclusion $S\hookrightarrow A$. Then

$$
x\in \operatorname{stdLat}_{S}(n\to A)
\iff
\forall i:n,\ x_i\in S.
$$

Here $\operatorname{stdLat}_S(n\to A)$ is the $S$-submodule of $n\to A$ whose coordinates all lie in the image of $S$ in $A$.

Proof: If $x$ lies in the standard lattice, applying the coordinate projection and the description of $\operatorname{stdLat}$ as a product of ranges gives, for each $i$, an element of $S$ mapping to $x_i$. Conversely, if every $x_i$ lies in $S$, each coordinate is in the range of the inclusion $S\to A$, hence $x$ lies in the product of those ranges.

---

## D2. `Formalism.UG.P.afsplit_mulVec_mem`

Let $A$ be a commutative ring, let $n$ be a finite index type, let $S$ be a subring of $A$, let $M$ be an $n\times n$ matrix over $A$, let $x:n\to A$, and let $i:n$. Assume

$$
\forall i,j,\ M_{ij}\in S
\qquad\text{and}\qquad
\forall j,\ x_j\in S.
$$

Then the $i$-th coordinate of the matrix-vector product $Mx$ lies in $S$:

$$
(Mx)_i=\sum_{j} M_{ij}x_j\in S.
$$

Proof: Expand $(Mx)_i$ as the finite sum $\sum_j M_{ij}x_j$. Each summand lies in $S$ by closure of a subring under multiplication, and the sum lies in $S$ by closure under finite sums.

---

## D3. `Formalism.UG.P.afsplit_stab_iff`

Let $A$ be a commutative ring, let $n$ be a finite decidable index type, let $S$ be a subring of $A$, and let $g\in \mathrm{GL}_n(A)$. Then

$$
g\in \operatorname{stabGL}\bigl(\operatorname{stdLat}_S(n\to A)\bigr)
$$

if and only if both of the following hold:

$$
\forall i,j,\quad (g)_{ij}\in S,
$$

$$
\forall i,j,\quad (g^{-1})_{ij}\in S.
$$

Here $\operatorname{stabGL}(\Lambda)$ is the subgroup of $\mathrm{GL}_n(A)$ consisting of matrices $g$ such that $x\in\Lambda$ iff the matrix-vector product $g x$ lies in $\Lambda$.

Proof: For the forward direction, evaluate the stabilization condition on the standard basis vectors $e_j$ to see that each column of $g$ lies in the standard lattice, hence every entry of $g$ lies in $S$. Applying the same argument to $g^{-1}$ gives the entries of $g^{-1}$ in $S$. For the reverse direction, assume all entries of $g$ and $g^{-1}$ lie in $S$. Using D1, the condition $x\in\operatorname{stdLat}_S$ is equivalent to all coordinates of $x$ lying in $S$. Then D2 shows that multiplying by $g$ preserves this condition, and applying D2 to $g^{-1}$ gives the converse implication.

---

## D4. `Formalism.UG.P.afsplit_one_mem`

Let $A$ be a commutative ring, let $n$ be a finite decidable index type, let $S$ be a subring of $A$, and let $i,j:n$. Then the $(i,j)$-entry of the identity matrix lies in $S$:

$$
(1_n)_{ij}\in S.
$$

Proof: By the formula for the identity matrix, $(1_n)_{ij}=1$ if $i=j$ and $0$ otherwise. The result follows from the subring axioms $1\in S$ and $0\in S$.

---

## D5. `Formalism.UG.P.afsplit_prV_int`

Let $F$ and $E$ be number fields, with $E$ an $F$-algebra, and let $v$ be a height-one prime of $\mathcal O_F$. Let

$$
x\in E\otimes_F \mathbb A_F.
$$

Assume

$$
x\in \operatorname{tensInt}\bigl(\mathbb A_F;\operatorname{intOE}(E),\operatorname{intAd}(F)\bigr).
$$

Then

$$
\operatorname{prV}_v(x)
\in
\operatorname{tensInt}\bigl(K_v;\operatorname{intOE}(E),O_v\bigr).
$$

Proof: Unfold the definition of `tensInt` as the subring generated by two kinds of elements: $a\otimes 1$ for $a\in\operatorname{intOE}(E)$, and $1\otimes b$ for $b\in\operatorname{intAd}(F)$. Induct on the subring closure. For a generator $a\otimes 1$, projection gives $a\otimes 1$, which is again a generator of the target `tensInt`. For a generator $1\otimes b$, projection gives $1\otimes b(v)$; since $b\in\operatorname{intAd}(F)$, its $v$-component lies in $O_v$, so this is a target generator. The operations $0,1,+,-,\cdot$ are preserved because $\operatorname{prV}_v$ is a ring homomorphism. The auxiliary calculation used is

$$
\operatorname{prV}_v(a\otimes y)=a\otimes y(v).
$$

---

## D6. `Formalism.UG.P.afsplit_IE_int`

Let $F$ and $E$ be number fields, with $E$ an $F$-algebra, and let $v$ be a height-one prime of $\mathcal O_F$. Let

$$
x\in E\otimes_F K_v.
$$

Assume

$$
x\in \operatorname{tensInt}\bigl(K_v;\operatorname{intOE}(E),O_v\bigr).
$$

Then

$$
\operatorname{afsplitIE}_v(x)
\in
\operatorname{tensInt}\bigl(\mathbb A_F;\operatorname{intOE}(E),\operatorname{intAd}(F)\bigr).
$$

Proof: Again induct on the subring closure defining `tensInt`. For a generator $a\otimes 1$, the map `afsplitIE` sends it to

$$
a\otimes \operatorname{afsplitF}_v(1)
=
(a\otimes 1)\,(1\otimes \operatorname{afsplitF}_v(1)).
$$

Both factors lie in the target `tensInt`; for the second factor one uses the auxiliary fact that $\operatorname{afsplitF}_v(1)\in\operatorname{intAd}(F)$. For a generator $1\otimes b$ with $b\in O_v$, the map sends it to $1\otimes \operatorname{afsplitF}_v(b)$, and the auxiliary fact that $\operatorname{afsplitF}_v(b)\in\operatorname{intAd}(F)$ whenever $b\in O_v$ shows it lies in the target. The cases $0,1,+,-,\cdot$ follow because `afsplitIE` is a ring homomorphism. In the case $1$, one uses $\operatorname{afsplitEps}(E,v)=\operatorname{afsplitIE}_v(1)$.

---

## D7. `Formalism.UG.P.afsplit_eps_int`

Let $F$ and $E$ be number fields, with $E$ an $F$-algebra, and let $v$ be a height-one prime of $\mathcal O_F$. Then

$$
\operatorname{afsplitEps}(E,v)
\in
\operatorname{tensInt}\bigl(\mathbb A_F;\operatorname{intOE}(E),\operatorname{intAd}(F)\bigr).
$$

Proof: By definition,

$$
\operatorname{afsplitEps}(E,v)=\operatorname{afsplitIE}_v(1).
$$

Equivalently, it is

$$
1\otimes \operatorname{afsplitF}_v(1).
$$

The element $\operatorname{afsplitF}_v(1)$ lies in $\operatorname{intAd}(F)$, so this element is one of the generators of the target `tensInt`. Hence it lies in that subring.

---

## D8. `Formalism.UG.P.afsplitC_int`

Let $F$ and $E$ be number fields, with $E$ an $F$-algebra, let $n$ be a finite decidable index type, and let $v$ be a height-one prime of $\mathcal O_F$. Let

$$
M\in M_n(E\otimes_F K_v),\qquad
N\in M_n(E\otimes_F \mathbb A_F).
$$

Assume

$$
\forall i,j,\quad M_{ij}\in \operatorname{tensInt}\bigl(K_v;\operatorname{intOE}(E),O_v\bigr),
$$

$$
\forall i,j,\quad N_{ij}\in \operatorname{tensInt}\bigl(\mathbb A_F;\operatorname{intOE}(E),\operatorname{intAd}(F)\bigr).
$$

Then for all $i,j$,

$$
\operatorname{afsplitC}_v(M,N)_{ij}
\in
\operatorname{tensInt}\bigl(\mathbb A_F;\operatorname{intOE}(E),\operatorname{intAd}(F)\bigr).
$$

Recall that

$$
\operatorname{afsplitC}_v(M,N)
=
M.\mathrm{map}(\operatorname{afsplitIE}_v)
+
(1-\operatorname{afsplitEps}(E,v))\,N.
$$

Thus at entry $(i,j)$,

$$
\operatorname{afsplitC}_v(M,N)_{ij}
=
\operatorname{afsplitIE}_v(M_{ij})
+
(1-\operatorname{afsplitEps}(E,v))N_{ij}.
$$

Proof: The first summand lies in the target `tensInt` by D6. The second summand is a product of $1-\operatorname{afsplitEps}(E,v)$ and $N_{ij}$. The element $\operatorname{afsplitEps}(E,v)$ lies in the target by D7, so $1-\operatorname{afsplitEps}(E,v)$ does as well; $N_{ij}$ lies there by hypothesis. Closure under multiplication and addition gives the result.

---

## D9. `Formalism.UG.P.afsplitKer`

For fixed $F,E,n,\sigma,J,v$, define

$$
\operatorname{afsplitKer}(\sigma,J,v)
\le
\mathrm{GL}_n(E\otimes_F \mathbb A_F)
$$

by

$$
\operatorname{afsplitKer}(\sigma,J,v)
=
\operatorname{UPts}(\sigma,J,\mathbb A_F)
\cap
\ker\bigl(\operatorname{bc}(\operatorname{prV}_v)\bigr).
$$

Equivalently, an element $g\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$ lies in this subgroup iff both:
1. $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$;
2. $\operatorname{bc}(\operatorname{prV}_v)(g)=1$.

---

## D10. `Formalism.UG.P.afsplit_bc_mem`

Let $g\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$. If

$$
g\in \operatorname{UPts}(\sigma,J,\mathbb A_F),
$$

then

$$
\operatorname{bc}(\operatorname{prV}_v)(g)
\in
\operatorname{UPts}(\sigma,J,K_v).
$$

Proof: Membership in $\operatorname{UPts}$ means

$$
\operatorname{cT}(\operatorname{sigR}\sigma)(g)
\cdot
J.\mathrm{map}(\operatorname{inclE})
\cdot
g
=
J.\mathrm{map}(\operatorname{inclE}).
$$

Apply the map induced by $\operatorname{prV}_v$ to this matrix equation. One uses the compatibility of $\operatorname{prV}_v$ with $\operatorname{sigR}\sigma$, namely that projecting after applying $\operatorname{sigR}\sigma$ equals applying $\operatorname{sigR}\sigma$ after projecting. One also uses that projecting the matrix $J.\mathrm{map}(\operatorname{inclE})$ from $E\otimes_F\mathbb A_F$ to $E\otimes_F K_v$ gives $J.\mathrm{map}(\operatorname{inclE})$ over $K_v$. The resulting equation is exactly the defining equation for membership in $\operatorname{UPts}(\sigma,J,K_v)$.

---

## D11. `Formalism.UG.P.afsplit_coe_bc_prV`

Let $g\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$ and let $w$ be a height-one prime of $\mathcal O_F$. The underlying matrix of

$$
\operatorname{bc}(\operatorname{prV}_w)(g)
\in
\mathrm{GL}_n(E\otimes_F K_w)
$$

is equal to the matrix obtained by applying $\operatorname{prV}_w$ entrywise to the underlying matrix of $g$:

$$
\bigl(\operatorname{bc}(\operatorname{prV}_w)(g)\bigr)_{ij}
=
\operatorname{prV}_w(g_{ij}).
$$

This is the definition of the map $\operatorname{bc}$ on matrix groups.

---

## D12. `Formalism.UG.P.afsplit_ker_mem`

Let $g\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$. If

$$
g\in \operatorname{UPts}(\sigma,J,\mathbb A_F),
$$

then

$$
\operatorname{afsplitU}_v(1,g)
\in
\operatorname{afsplitKer}(\sigma,J,v).
$$

Proof: There are two conditions to check. First, $\operatorname{afsplitU}_v(1,g)$ lies in $\operatorname{UPts}(\sigma,J,\mathbb A_F)$ by the reference theorem `afsplitU_mem`, applied with the identity element $1\in \operatorname{UPts}(\sigma,J,K_v)$ and $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$. Second, its image under $\operatorname{bc}(\operatorname{prV}_v)$ is the identity. By D11, this image has underlying matrix

$$
(\operatorname{afsplitC}_v(1,g)).\mathrm{map}(\operatorname{prV}_v).
$$

The auxiliary projection identity for `afsplitC` gives

$$
(\operatorname{afsplitC}_v(M,N)).\mathrm{map}(\operatorname{prV}_v)=M.
$$

Taking $M=1$ and $N=g$, this is the identity matrix. Hence the element lies in the kernel and therefore in the intersection.

---

## D13. `Formalism.UG.P.afsplit_ker_map`

Let $k\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$. If

$$
k\in \operatorname{afsplitKer}(\sigma,J,v),
$$

then

$$
(k_{ij}).\mathrm{map}(\operatorname{prV}_v)=1.
$$

In other words, applying $\operatorname{prV}_v$ entrywise to the underlying matrix of $k$ gives the identity matrix.

Proof: From membership in the intersection, $k$ lies in the kernel of $\operatorname{bc}(\operatorname{prV}_v)$, so $\operatorname{bc}(\operatorname{prV}_v)(k)=1$. By D11, the underlying matrix of this image is exactly $(k_{ij}).\mathrm{map}(\operatorname{prV}_v)$. Hence the latter is the identity matrix.

---

## D14. `Formalism.UG.P.afsplit_left`

Let $g\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$. Then

$$
\operatorname{afsplitU}_v
\bigl(
\operatorname{bc}(\operatorname{prV}_v)(g),
\operatorname{afsplitU}_v(1,g)
\bigr)
=
g.
$$

Proof: Apply the unit extensionality principle, so it suffices to compare underlying matrices. The left-hand side has underlying matrix

$$
\operatorname{afsplitC}_v
\bigl(
g.\mathrm{map}(\operatorname{prV}_v),
\operatorname{afsplitC}_v(1,g)
\bigr).
$$

Using the entry formula for `afsplitC`, the projection identity

$$
\operatorname{afsplitIE}_v(\operatorname{prV}_v(x))
=
\operatorname{afsplitEps}(E,v)\,x,
$$

the identity

$$
\operatorname{afsplitIE}_v(x)
=
\operatorname{afsplitEps}(E,v)\,\operatorname{afsplitIE}_v(x),
$$

and the idempotence

$$
\operatorname{afsplitEps}(E,v)^2
=
\operatorname{afsplitEps}(E,v),
$$

the two summands combine to the original matrix $g$.

---

## D15. `Formalism.UG.P.afsplit_right1`

Let $h\in \mathrm{GL}_n(E\otimes_F K_v)$ and $k\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$. Then

$$
\operatorname{bc}(\operatorname{prV}_v)
\bigl(
\operatorname{afsplitU}_v(h,k)
\bigr)
=
h.
$$

Proof: Compare underlying matrices. By D11, the left side is

$$
(\operatorname{afsplitC}_v(h,k)).\mathrm{map}(\operatorname{prV}_v).
$$

The auxiliary projection identity for `afsplitC` gives

$$
(\operatorname{afsplitC}_v(h,k)).\mathrm{map}(\operatorname{prV}_v)=h.
$$

Hence the desired equality holds.

---

## D16. `Formalism.UG.P.afsplit_right2`

Let $h\in \mathrm{GL}_n(E\otimes_F K_v)$ and $k\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$. Assume

$$
k\in \operatorname{afsplitKer}(\sigma,J,v).
$$

Then

$$
\operatorname{afsplitU}_v
\bigl(
1,
\operatorname{afsplitU}_v(h,k)
\bigr)
=
k.
$$

Proof: By D13, applying $\operatorname{prV}_v$ entrywise to the matrix of $k$ gives the identity matrix. Reduce the desired equality to underlying matrices. For each entry, replace the identity entry $1$ by $\operatorname{prV}_v(k_{ij})$. Then use the projection identity

$$
\operatorname{afsplitIE}_v(\operatorname{prV}_v(x))
=
\operatorname{afsplitEps}(E,v)\,x
$$

and the idempotence of $\operatorname{afsplitEps}(E,v)$ to simplify

$$
\operatorname{afsplitC}_v\bigl(1,\operatorname{afsplitC}_v(h,k)\bigr)
$$

to $k$.

---

## D17. `Formalism.UG.P.afsplitE`

For fixed $F,E,n,\sigma,J,v$, define a group isomorphism

$$
\operatorname{afsplitE}(\sigma,J,v):
\operatorname{UPts}(\sigma,J,\mathbb A_F)
\simeq
\operatorname{UPts}(\sigma,J,K_v)
\times
\operatorname{afsplitKer}(\sigma,J,v).
$$

On $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$, the forward map is

$$
g\longmapsto
\Bigl(
\operatorname{bc}(\operatorname{prV}_v)(g),
\;
\operatorname{afsplitU}_v(1,g)
\Bigr).
$$

The first component lies in $\operatorname{UPts}(\sigma,J,K_v)$ by D10; the second lies in $\operatorname{afsplitKer}(\sigma,J,v)$ by D12.

The inverse map sends a pair

$$
(p,q)\in
\operatorname{UPts}(\sigma,J,K_v)\times \operatorname{afsplitKer}(\sigma,J,v)
$$

to

$$
\operatorname{afsplitU}_v(p,q)\in \operatorname{UPts}(\sigma,J,\mathbb A_F).
$$

The latter membership uses the reference theorem `afsplitU_mem` and the fact that $q$ already lies in $\operatorname{UPts}(\sigma,J,\mathbb A_F)$, because $q\in\operatorname{afsplitKer}$.

The left inverse is D14. The right inverse has first component given by D15 and second component given by D16. Multiplicativity follows from the multiplicativity of $\operatorname{bc}$, the reference theorem `afsplitU_mul`, and the identity $1\cdot 1=1$.

---

## D18. `Formalism.UG.P.afsplitE_fst`

Let $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$. The first component of $\operatorname{afsplitE}(\sigma,J,v)(g)$, coerced to $\mathrm{GL}_n(E\otimes_F K_v)$, is

$$
\operatorname{bc}(\operatorname{prV}_v)(g).
$$

This is true by the definition of the forward map in D17.

---

## D19. `Formalism.UG.P.afsplitE_snd`

Let $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$. The second component of $\operatorname{afsplitE}(\sigma,J,v)(g)$, coerced to $\mathrm{GL}_n(E\otimes_F\mathbb A_F)$, is

$$
\operatorname{afsplitU}_v(1,g).
$$

This is true by the definition of the forward map in D17.

---

## D20. `Formalism.UG.P.afsplitE_symm`

Let

$$
p\in
\operatorname{UPts}(\sigma,J,K_v)\times\operatorname{afsplitKer}(\sigma,J,v).
$$

Then the inverse isomorphism sends $p$ to an element whose underlying matrix in $\mathrm{GL}_n(E\otimes_F\mathbb A_F)$ is

$$
\operatorname{afsplitU}_v(p_1,p_2),
$$

where $p_1$ and $p_2$ are the two components of $p$, coerced to the relevant matrix groups. This is true by the definition of the inverse map in D17.

---

## D21. `Formalism.UG.P.afsplitE_snd_eq_one`

Let $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$. Then

$$
(\operatorname{afsplitE}(\sigma,J,v)(g))_2=1
$$

if and only if

$$
\forall w \text{ height-one prime of } \mathcal O_F,\quad
w\ne v
\implies
\operatorname{bc}(\operatorname{prV}_w)(g)=1.
$$

Proof: By D19, the left side is equivalent to

$$
\operatorname{afsplitU}_v(1,g)=1.
$$

For the forward direction, assume $\operatorname{afsplitU}_v(1,g)=1$. If $w\ne v$, the auxiliary calculation for `afsplitC` gives

$$
(\operatorname{afsplitC}_v(M,N)).\mathrm{map}(\operatorname{prV}_w)
=
N.\mathrm{map}(\operatorname{prV}_w).
$$

Applying this to $M=1$, $N=g$, and using $\operatorname{afsplitU}_v(1,g)=1$, one obtains $\operatorname{bc}(\operatorname{prV}_w)(g)=1$.

For the reverse direction, assume all away-from-$v$ projections of $g$ are $1$. Put $z=g-1$. Then for every $w\ne v$,

$$
\operatorname{prV}_w(z)=0.
$$

An auxiliary vanishing lemma says that if all away-from-$v$ projections of an element $z$ vanish, then

$$
(1-\operatorname{afsplitEps}(E,v))z=0.
$$

Also,

$$
\operatorname{afsplitIE}_v(1)=\operatorname{afsplitEps}(E,v).
$$

Using the entry formula for `afsplitC`, these two facts simplify

$$
\operatorname{afsplitC}_v(1,g)
$$

to the identity matrix. Hence $\operatorname{afsplitU}_v(1,g)=1$, which is equivalent to the second component of $\operatorname{afsplitE}(\sigma,J,v)(g)$ being $1$.

---

## D22. `Formalism.UG.P.afsplitE_level`

Let

$$
P=\operatorname{UPts}(\sigma,J,\mathbb A_F),\qquad
P_v=\operatorname{UPts}(\sigma,J,K_v),
$$

and let

$$
K=\operatorname{afsplitKer}(\sigma,J,v).
$$

Then the isomorphism $\operatorname{afsplitE}(\sigma,J,v)$ identifies the level subgroup in $P$ with the product of the corresponding level subgroup in $P_v$ and the level subgroup inside $K$:

$$
\operatorname{afsplitE}(\sigma,J,v)
\Bigl(
(\operatorname{levelAf}(\sigma,J))\cap P
\Bigr)
=
\bigl((\operatorname{levelV}(\sigma,J,v))\cap P_v\bigr)
\times
\bigl((\operatorname{levelAf}(\sigma,J))\cap K\bigr).
$$

Equivalently, in subgroup notation,

$$
\bigl((\operatorname{levelAf}(\sigma,J)).\mathrm{subgroupOf}(P)\bigr)
.\mathrm{map}\bigl(\operatorname{afsplitE}(\sigma,J,v)\bigr)
=
\bigl((\operatorname{levelV}(\sigma,J,v)).\mathrm{subgroupOf}(P_v)\bigr)
.\mathrm{prod}
\bigl((\operatorname{levelAf}(\sigma,J)).\mathrm{subgroupOf}(K)\bigr).
$$

Proof: Use the characterization of membership in `levelAf` and `levelV`. Since `level` is the intersection of the unitary group `UJ` with the stabilizer of the standard lattice, an element $x\in \mathrm{GL}_n(E\otimes_F\mathbb A_F)$ lies in $\operatorname{levelAf}(\sigma,J)$ if and only if:
1. $x\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$;
2. every entry of $x$ and every entry of $x^{-1}$ lies in $\operatorname{tensInt}(\mathbb A_F;\operatorname{intOE}(E),\operatorname{intAd}(F))$.

The analogous statement holds for $\operatorname{levelV}(\sigma,J,v)$, with $K_v$ and $O_v$ in place of $\mathbb A_F$ and $\operatorname{intAd}(F)$. The equivalence between these entry conditions and the lattice-stabilizer condition is exactly D3.

Now take an element $p=(h,k)$ of

$$
P_v\times K.
$$

Its preimage under $\operatorname{afsplitE}$ is $g=\operatorname{afsplitU}_v(h,k)$. The goal is to show that $g$ lies in $\operatorname{levelAf}$ if and only if $h\in\operatorname{levelV}$ and $k\in\operatorname{levelAf}$.

If $g\in\operatorname{levelAf}$, then:
- The entries of $h=\operatorname{bc}(\operatorname{prV}_v)(g)$ are obtained by applying $\operatorname{prV}_v$ to the entries of $g$. By D5, $\operatorname{prV}_v$ sends the integral tensor subring over $\mathbb A_F$ into the integral tensor subring over $K_v$. Hence the entries of $h$ and $h^{-1}$ satisfy the required integrality conditions, so $h\in\operatorname{levelV}$.
- Since $k\in K$, D16 gives $k=\operatorname{afsplitU}_v(1,g)$. Its entries are computed by $\operatorname{afsplitC}_v(1,g)$. The identity matrix has integral entries by D4, and $g$ has integral entries by the assumption $g\in\operatorname{levelAf}$. Thus D8 shows that the entries of $k$ and $k^{-1}$ lie in the required integral tensor subring. Hence $k\in\operatorname{levelAf}$.

Conversely, suppose $h\in\operatorname{levelV}$ and $k\in\operatorname{levelAf}$. Then $g=\operatorname{afsplitU}_v(h,k)$ has underlying matrix

$$
\operatorname{afsplitC}_v(h,k).
$$

The entries of $h$ and $k$ are integral in their respective tensor subrings. The first summand of `afsplitC` is $\operatorname{afsplitIE}_v(h_{ij})$, which is integral over $\mathbb A_F$ by D6. The second summand involves $\operatorname{afsplitEps}(E,v)$, integral by D7, and $k_{ij}$, integral by hypothesis. Thus D8 gives integrality of the entries of $g$. The same argument applies to $g^{-1}$, using $h^{-1}$ and $k^{-1}$. The `UPts` part is handled by the reference theorem `afsplitU_mem`. Hence $g\in\operatorname{levelAf}$. This proves the subgroup equality.

---

## D23. `Formalism.UG.P.finite_adele_split_off_holds`

The theorem proves the proposition `Formalism.UG.AfSplitOff`. This proposition states the following.

For all number fields $F$ and $E$ with $E$ an $F$-algebra, for every finite decidable index type $n$, every $\sigma:E\to_F E$, every $J\in M_n(E)$, and every height-one prime $v$ of $\mathcal O_F$, there exist:
1. a type $G_2$ with a group structure;
2. a subgroup $K_2\le G_2$;
3. a group isomorphism

$$
e:
\operatorname{UPts}(\sigma,J,\mathbb A_F)
\simeq
\operatorname{UPts}(\sigma,J,K_v)\times G_2
$$

such that:
- For every $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$,

$$
\bigl(e(g)_1\bigr)_{ij}
=
\operatorname{bc}(\operatorname{prV}_v)(g)_{ij}.
$$

That is, the underlying $\mathrm{GL}_n(E\otimes_F K_v)$-element of the first component is the projection of $g$.
- For every $g\in \operatorname{UPts}(\sigma,J,\mathbb A_F)$,

$$
e(g)_2=1
\iff
\forall w\ne v,\quad
\operatorname{bc}(\operatorname{prV}_w)(g)=1.
$$

- Under $e$, the level subgroup in $\operatorname{UPts}(\sigma,J,\mathbb A_F)$ maps onto the product of the level subgroup in $\operatorname{UPts}(\sigma,J,K_v)$ and $K_2$:

$$
e\bigl(\operatorname{levelAf}(\sigma,J)\cap \operatorname{UPts}(\sigma,J,\mathbb A_F)\bigr)
=
\bigl(\operatorname{levelV}(\sigma,J,v)\cap \operatorname{UPts}(\sigma,J,K_v)\bigr)\times K_2.
$$

Proof: Unfold the definition of `AfSplitOff` and fix the data $F,E,n,\sigma,J,v$. Choose

$$
G_2=\operatorname{afsplitKer}(\sigma,J,v),
$$

with its subgroup structure inherited from $\mathrm{GL}_n(E\otimes_F\mathbb A_F)$. Choose

$$
K_2
=
\operatorname{levelAf}(\sigma,J)\cap \operatorname{afsplitKer}(\sigma,J,v),
$$

viewed as a subgroup of $G_2$. Choose

$$
e=\operatorname{afsplitE}(\sigma,J,v).
$$

Then the three required conditions are exactly D18, D21, and D22. Hence the existential statement `AfSplitOff` holds.
