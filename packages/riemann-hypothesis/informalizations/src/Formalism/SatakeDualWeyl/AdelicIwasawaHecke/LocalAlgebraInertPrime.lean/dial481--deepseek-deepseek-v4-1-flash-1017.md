---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/LocalAlgebraInertPrime.lean"
declarations: ["Formalism.UG.P.gLoc_bc_coe", "Formalism.UG.P.gLoc_bc_symm", "Formalism.UG.P.gLoc_bc_inj", "Formalism.UG.P.gLoc_mem_one_iff", "Formalism.UG.P.gLoc_conj_iff", "Formalism.UG.P.gLoc_int_iff", "Formalism.UG.P.gLoc_main", "Formalism.UG.P.local_algebra_inert_prime"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "37e6d3022127e5839fd6b688776530a1788663965f574168b0dc4c85b57b6074", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 6, "verified": 8, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.UG.P`, with `Formalism.UG` opened. It uses the notation of the reference material, in particular `GL n R`, matrices over a ring, `bc`, `cT`, `UJ`, `antiJ`, `GU`, `KU`, `intL`, `intPts`, `levelV`, `UPts`, `tensInt`, `intOE`, `Ov`, `sigR`, and `LocInert`.

The declarations fall into three sections.

- In the sections containing D1–D8, the ambient variables are types $A,L,n$, with $A$ and $L$ commutative rings, $n$ a finite type with decidable equality, and $A,L,n$ all lying in `Type` as written in the source.
- In the section containing D9–D13, the ambient variables are $A,L,m$, with $A$ a commutative ring, $L$ a field carrying a valuation with value monoid $\mathrm{WithZero}(\mathrm{Multiplicative}(\mathbb Z))$, and $m$ a natural number; all type variables lie in `Type`.
- D14 is stated outside those local sections and proves the proposition `Formalism.UG.LocInert`.

I write $\operatorname{bc}_n(e)$ for `Formalism.UG.bc` applied to a ring homomorphism $e$, and $\operatorname{UJ}_\sigma(J)$ for `Formalism.UG.UJ`. Thus $\operatorname{UJ}_\sigma(J)$ is the subgroup of $\operatorname{GL}_n(R)$ consisting of matrices $g$ with

$$
\operatorname{cT}_\sigma(g)\,J\,g=J.
$$

Also $\operatorname{GU}(\sigma,m)=\operatorname{UJ}_\sigma(\operatorname{antiJ}_L(m))$.

---

## D1. `Formalism.UG.P.gLoc_bc_coe`

Let $A,L$ be commutative rings, let $n$ be a finite type with decidable equality, let $e:A\to L$ be a ring homomorphism, and let $g\in \operatorname{GL}_n(A)$. The theorem states that the underlying matrix of $\operatorname{bc}_n(e)(g)\in \operatorname{GL}_n(L)$ is exactly the matrix obtained from the underlying matrix of $g$ by applying $e$ entrywise:

$$
\bigl(\operatorname{bc}_n(e)(g)\bigr)_{ij}=e(g_{ij}).
$$

Equivalently, as matrices,

$$
\operatorname{bc}_n(e)(g)=g.\mathrm{map}(e).
$$

The proof is immediate by definition of `bc`, hence is a definitional equality.

---

## D2. `Formalism.UG.P.gLoc_bc_symm`

Let $A,L$ be commutative rings, let $n$ be finite with decidable equality, let $e:A\simeq L$ be a ring equivalence, and let $g\in \operatorname{GL}_n(L)$. The theorem states

$$
\operatorname{bc}_n(e)\bigl(\operatorname{bc}_n(e^{-1})(g)\bigr)=g.
$$

Here $e$ is viewed as a ring homomorphism $A\to L$ and $e^{-1}$ as a ring homomorphism $L\to A$. The proof compares matrix entries and uses the componentwise action of `bc`; each entry reduces to $e(e^{-1}(g_{ij}))=g_{ij}$.

---

## D3. `Formalism.UG.P.gLoc_bc_inj`

Let $A,L$ be commutative rings, let $n$ be finite with decidable equality, and let $e:A\simeq L$ be a ring equivalence. The theorem states that

$$
\operatorname{bc}_n(e):\operatorname{GL}_n(A)\to \operatorname{GL}_n(L)
$$

is injective. The proof takes two elements $g,h\in \operatorname{GL}_n(A)$ with equal images under $\operatorname{bc}_n(e)$, compares their matrix entries, and uses injectivity of the ring equivalence $e$ to conclude $g=h$.

---

## D4. `Formalism.UG.P.gLoc_mem_one_iff`

Let $A,L$ be commutative rings, let $n$ be finite with decidable equality, let $\sigma_A:A\to A$ and $\sigma_L:L\to L$ be ring homomorphisms, let $e:A\simeq L$ be a ring equivalence, and assume

$$
\forall x\in A,\qquad e(\sigma_A(x))=\sigma_L(e(x)).
$$

Then for every $g\in \operatorname{GL}_n(A)$,

$$
g\in \operatorname{UJ}_{\sigma_A}(1)
\quad\Longleftrightarrow\quad
\operatorname{bc}_n(e)(g)\in \operatorname{UJ}_{\sigma_L}(1),
$$

where $1$ denotes the identity matrix over the respective ring.

The proof sets $f=e$, uses the compatibility hypothesis to show that entrywise application of $f$ commutes with $\operatorname{cT}$:

$$
\operatorname{mapMatrix}(f)\bigl(\operatorname{cT}_{\sigma_A}(g)\bigr)
=
\operatorname{cT}_{\sigma_L}\bigl(\operatorname{mapMatrix}(f)(g)\bigr),
$$

then rewrites the defining equation for membership in $\operatorname{UJ}$. The forward direction applies the map; the reverse direction uses injectivity of the matrix map induced by the injective ring homomorphism $e$.

---

## D5. `Formalism.UG.P.gLoc_conj_iff`

Let $L$ be a commutative ring, let $n$ be finite with decidable equality, let $\sigma_L:L\to L$ be a ring homomorphism, let $J$ be an $n\times n$ matrix over $L$, and let $P\in \operatorname{GL}_n(L)$ satisfy

$$
\operatorname{cT}_{\sigma_L}(P)\,P=J.
$$

Then for every $g\in \operatorname{GL}_n(L)$,

$$
g\in \operatorname{UJ}_{\sigma_L}(1)
\quad\Longleftrightarrow\quad
P^{-1}gP\in \operatorname{UJ}_{\sigma_L}(J).
$$

Here all products are matrix products and $P^{-1}$ is the inverse in $\operatorname{GL}_n(L)$.

The proof writes $p=P$, $q=P^{-1}$, and $G=g$. From $pq=qp=1$ and the identities for `cT` under multiplication and identity, it obtains

$$
\operatorname{cT}_{\sigma_L}(q)\operatorname{cT}_{\sigma_L}(p)=1.
$$

This allows cancellation and gives an identity

$$
\operatorname{cT}_{\sigma_L}(qGp)\,(\operatorname{cT}_{\sigma_L}(p)p)\,(qGp)
=
\operatorname{cT}_{\sigma_L}(p)(\operatorname{cT}_{\sigma_L}(G)G)\operatorname{cT}_{\sigma_L}(p)^{-1}
$$

in the form used in the source. Using $hP:\operatorname{cT}_{\sigma_L}(p)p=J$, the defining equation for $qGp\in \operatorname{UJ}_{\sigma_L}(J)$ becomes equivalent to $\operatorname{cT}_{\sigma_L}(G)G=1$, i.e. $G\in \operatorname{UJ}_{\sigma_L}(1)$.

---

## D6. `Formalism.UG.P.gLoc_range_subtype`

Let $R$ be a commutative ring, let $S$ be a subring of $R$, and let $x\in R$. The theorem states

$$
x\in \operatorname{range}(S\hookrightarrow R)
\quad\Longleftrightarrow\quad
x\in S.
$$

The proof is the usual unpacking of the range of the subtype inclusion: from a witness $y\in S$ with image $x$ one obtains $x\in S$, and from $x\in S$ one takes the element $\langle x,h\rangle\in S$.

---

## D7. `Formalism.UG.P.gLoc_int_iff`

Let $A,L$ be commutative rings, let $n$ be finite with decidable equality, let $e:A\simeq L$ be a ring equivalence, let $T$ be a subring of $A$, and let $O$ be a subring of $L$. Assume

$$
\forall x\in A,\qquad x\in T\Longleftrightarrow e(x)\in O.
$$

Then for every $g\in \operatorname{GL}_n(A)$,

$$
g\in \operatorname{range}\bigl(\operatorname{bc}_n(T\hookrightarrow A)\bigr)
\quad\Longleftrightarrow\quad
\operatorname{bc}_n(e)(g)\in
\operatorname{range}\bigl(\operatorname{bc}_n(O\hookrightarrow L)\bigr).
$$

The left side is the subgroup of $\operatorname{GL}_n(A)$ of matrices coming from $\operatorname{GL}_n(T)$, and the right side is the analogous subgroup of $\operatorname{GL}_n(L)$ coming from $\operatorname{GL}_n(O)$.

The proof first establishes a local characterization: for any commutative ring $B$, subring $S\subseteq B$, and $u\in \operatorname{GL}_n(B)$,

$$
u\in \operatorname{range}\bigl(\operatorname{bc}_n(S\hookrightarrow B)\bigr)
$$

if and only if all entries of $u$ and all entries of $u^{-1}$ lie in $S$. This is proved by lifting the two matrices to matrices over $S$ and checking the inverse identities after applying the injective map from $S$ to $B$. Then the theorem applies this characterization on both sides, uses D1 to identify the entries of $\operatorname{bc}_n(e)(g)$ as $e(g_{ij})$, uses that inverse commutes with `bc`, and finally uses the hypothesis $x\in T\Leftrightarrow e(x)\in O$ entrywise.

---

## D8. `Formalism.UG.P.gLoc_conj_mem`

Let $G$ be a group, let $K\le G$ be a subgroup, let $P\in K$, and let $g\in G$. The theorem states

$$
g\in K \quad\Longleftrightarrow\quad P^{-1}gP\in K.
$$

The forward direction uses closure of $K$ under multiplication and inversion: $P^{-1},g,P\in K$, hence $P^{-1}gP\in K$. The reverse direction multiplies the assumed element $P^{-1}gP\in K$ on the left by $P\in K$ and on the right by $P^{-1}\in K$, and uses associativity to recover $g\in K$.

---

## D9. `Formalism.UG.P.gLoc_hom`

Let $A$ be a commutative ring, let $L$ be a field with valuation in $\mathrm{WithZero}(\mathrm{Multiplicative}(\mathbb Z))$, and let $m$ be a natural number. The definition has the following explicit parameters, in order:

1. $\sigma_A:A\to A$, a ring homomorphism;
2. $\sigma_L:L\to L$, a ring homomorphism;
3. $e:A\simeq L$, a ring equivalence;
4. a proof $h_e:\forall x\in A,\ e(\sigma_A(x))=\sigma_L(e(x))$;
5. $P\in \operatorname{GL}_m(L)$;
6. a proof $h_P:\operatorname{cT}_{\sigma_L}(P)\,P=\operatorname{antiJ}_L(m)$;
7. a subgroup $H\le \operatorname{GL}_m(A)$;
8. a proof $h_H:\forall g\in \operatorname{GL}_m(A),\ g\in H\Longleftrightarrow g\in \operatorname{UJ}_{\sigma_A}(1)$.

The definition returns a monoid homomorphism

$$
\operatorname{gLoc\_hom}(\sigma_A,\sigma_L,e,h_e,P,h_P,H,h_H)
:H\longrightarrow \operatorname{GU}(\sigma_L,m).
$$

On an element $x\in H$, its underlying element of $\operatorname{GL}_m(L)$ is

$$
P^{-1}\,\operatorname{bc}_m(e)(x)\,P.
$$

The proof that this lies in $\operatorname{GU}(\sigma_L,m)=\operatorname{UJ}_{\sigma_L}(\operatorname{antiJ}_L(m))$ uses $h_H$ to view $x$ as an element of $\operatorname{UJ}_{\sigma_A}(1)$, D4 to transport this membership across $e$, and D5 to conjugate it by $P$. The map-one and map-multiplication axioms are checked directly using multiplicativity of `bc` and cancellation of $P$ with $P^{-1}$.

---

## D10. `Formalism.UG.P.gLoc_hom_apply`

With the same parameters as D9, and for $x\in H$, the theorem states

$$
\bigl(\operatorname{gLoc\_hom}(\sigma_A,\sigma_L,e,h_e,P,h_P,H,h_H)(x)
\bigr)_{\operatorname{GL}_m(L)}
=
P^{-1}\,\operatorname{bc}_m(e)(x)\,P.
$$

That is, the underlying $\operatorname{GL}_m(L)$-matrix of the image is exactly the displayed conjugate. The proof is by definition, hence is immediate.

---

## D11. `Formalism.UG.P.gLoc_hom_bij`

With the same parameters as D9, the theorem states that the monoid homomorphism

$$
\operatorname{gLoc\_hom}(\sigma_A,\sigma_L,e,h_e,P,h_P,H,h_H)
:H\to \operatorname{GU}(\sigma_L,m)
$$

is bijective.

For injectivity, suppose two elements $x,y\in H$ have equal images. Conjugating the equality back by $P$ and $P^{-1}$ gives

$$
\operatorname{bc}_m(e)(x)=\operatorname{bc}_m(e)(y).
$$

By D3, $\operatorname{bc}_m(e)$ is injective, so $x=y$.

For surjectivity, let $y\in \operatorname{GU}(\sigma_L,m)$. Consider

$$
z=\operatorname{bc}_m(e^{-1})\bigl(P\,y\,P^{-1}\bigr)
\in \operatorname{GL}_m(A).
$$

Using $h_H$, D4, D2, and D5, one checks $z\in H$. Then D10 gives that the image of $z$ is

$$
P^{-1}\,\operatorname{bc}_m(e)(z)\,P
=
P^{-1}\,P\,y\,P^{-1}\,P
=
y.
$$

Thus the map is surjective.

---

## D12. `Formalism.UG.P.gLoc_level`

Let $A$ be a commutative ring, let $L$ be a field with valuation in $\mathrm{WithZero}(\mathrm{Multiplicative}(\mathbb Z))$, and let $m$ be a natural number. The explicit parameters are:

1. $e:A\simeq L$;
2. a subring $T\subseteq A$;
3. a proof $h_T:\forall x\in A,\ x\in T\Longleftrightarrow e(x)\in \operatorname{intL}(L)$;
4. $P\in \operatorname{GL}_m(L)$;
5. a proof $h_{PO}:P\in \operatorname{range}\bigl(\operatorname{bc}_m(\operatorname{intL}(L)\hookrightarrow L)\bigr)$;
6. a subgroup $H\le \operatorname{GL}_m(A)$;
7. a subgroup $L_v\le \operatorname{GL}_m(A)$;
8. a proof $h_{L_v}:\forall g,\ g\in L_v\Longleftrightarrow g\in H$ and $g\in \operatorname{range}\bigl(\operatorname{bc}_m(T\hookrightarrow A)\bigr)$;
9. a monoid equivalence $f:H\simeq \operatorname{GU}(\sigma_L,m)$, where $\sigma_L:L\to L$ is an implicit parameter;
10. a proof $h_f:\forall x\in H,\ f(x)_{\operatorname{GL}_m(L)}=P^{-1}\operatorname{bc}_m(e)(x)P$.

The conclusion is the equality of subgroups of $\operatorname{GU}(\sigma_L,m)$:

$$
(L_v\cap H)\text{ mapped by }f
=
\operatorname{KU}(\sigma_L,m).
$$

Here $\operatorname{KU}(\sigma_L,m)$ is the subgroup of $\operatorname{GU}(\sigma_L,m)$ consisting of those elements whose underlying $\operatorname{GL}_m(L)$-matrix lies in the range of the map from $\operatorname{GL}_m(\operatorname{intL}(L))$.

The proof compares elements. For the forward inclusion, take $y=f(x)$ with $x\in H$ and $x\in L_v$. By $h_{L_v}$, $x$ lies in the range of $\operatorname{bc}_m(T\hookrightarrow A)$. Using $h_T$, D7, the hypothesis $P\in \operatorname{range}(\operatorname{bc}_m(\operatorname{intL}(L)\hookrightarrow L))$, and D8, one shows that $f(x)=P^{-1}\operatorname{bc}_m(e)(x)P$ lies in the range of $\operatorname{bc}_m(\operatorname{intL}(L)\hookrightarrow L)$, hence in $\operatorname{KU}$. For the reverse inclusion, take $y\in \operatorname{KU}$ and choose $x\in H$ with $f(x)=y$ using surjectivity of $f$. The condition $y\in \operatorname{KU}$, together with $h_f$, D8, and D7 backwards, gives that $x$ lies in the range of $\operatorname{bc}_m(T\hookrightarrow A)$. Together with $x\in H$, the hypothesis $h_{L_v}$ gives $x\in L_v\cap H$, so $y$ is in the image.

---

## D13. `Formalism.UG.P.gLoc_main`

Let $A$ be a commutative ring, let $L$ be a field with valuation in $\mathrm{WithZero}(\mathrm{Multiplicative}(\mathbb Z))$, and let $m$ be a natural number. The explicit parameters are:

1. $\sigma_A:A\to A$;
2. $\sigma_L:L\to L$;
3. $e:A\simeq L$;
4. $h_e:\forall x\in A,\ e(\sigma_A(x))=\sigma_L(e(x))$;
5. a subring $T\subseteq A$;
6. $h_T:\forall x\in A,\ x\in T\Longleftrightarrow e(x)\in \operatorname{intL}(L)$;
7. $P\in \operatorname{GL}_m(L)$;
8. $h_{PO}:P\in \operatorname{range}(\operatorname{bc}_m(\operatorname{intL}(L)\hookrightarrow L))$;
9. $h_P:\operatorname{cT}_{\sigma_L}(P)P=\operatorname{antiJ}_L(m)$;
10. subgroups $H,L_v\le \operatorname{GL}_m(A)$;
11. $h_H:\forall g,\ g\in H\Longleftrightarrow g\in \operatorname{UJ}_{\sigma_A}(1)$;
12. $h_{L_v}:\forall g,\ g\in L_v\Longleftrightarrow g\in H$ and $g\in \operatorname{range}(\operatorname{bc}_m(T\hookrightarrow A))$.

The conclusion is that there exists a monoid equivalence

$$
f:H\simeq \operatorname{GU}(\sigma_L,m)
$$

such that

$$
\forall x\in H,\qquad
f(x)_{\operatorname{GL}_m(L)}
=
P^{-1}\operatorname{bc}_m(e)(x)P,
$$

and such that the image of $L_v\cap H$ under $f$ is exactly $\operatorname{KU}(\sigma_L,m)$:

$$
(L_v\cap H)\text{ mapped by }f=\operatorname{KU}(\sigma_L,m).
$$

The proof constructs $f$ as the bijective monoid homomorphism from D9, using D11 to know it is bijective. The first property is D10. The second property is exactly D12 applied to this $f$, whose formula is the same by D10.

---

## D14. `Formalism.UG.P.local_algebra_inert_prime`

The theorem states `Formalism.UG.LocInert`. After unfolding the reference definition `Formalism.UG.LocInert`, it is the following universal assertion. Let $F$ and $E$ be number fields, let $E$ be an $F$-algebra, let $\sigma:E\to E$ be an $F$-algebra homomorphism, let $n$ be a natural number, let $v$ be a height-one prime of the ring of integers of $F$, let $L$ be a complete valued field with value monoid $\mathrm{WithZero}(\mathrm{Multiplicative}(\mathbb Z))$, let

$$
e:E\otimes_F F_v\simeq L
$$

be a ring equivalence, let $\sigma_w:L\to L$ be a ring homomorphism, and let $P\in \operatorname{GL}_n(L)$. Assume:

1. $e(\operatorname{sigR}_\sigma(x))=\sigma_w(e(x))$ for all $x\in E\otimes_F F_v$;
2. for all $x\in E\otimes_F F_v$,
   

$$
x\in \operatorname{tensInt}(F_v;\operatorname{intOE}(E), \operatorname{Ov}(F,v))
   \Longleftrightarrow e(x)\in \operatorname{intL}(L);
$$

3. $P\in \operatorname{range}\bigl(\operatorname{bc}_n(\operatorname{intL}(L)\hookrightarrow L)\bigr)$;
4. $\operatorname{cT}_{\sigma_w}(P)P=\operatorname{antiJ}_L(n)$.

The conclusion is that there exists a monoid equivalence

$$
f:\operatorname{UPts}_\sigma(1,F_v)\simeq \operatorname{GU}(\sigma_w,n)
$$

such that, for every $x\in \operatorname{UPts}_\sigma(1,F_v)$,

$$
f(x)_{\operatorname{GL}_n(L)}
=
P^{-1}\operatorname{bc}_n(e)(x)P,
$$

and such that the image under $f$ of

$$
\operatorname{levelV}_\sigma(1,v)\cap \operatorname{UPts}_\sigma(1,F_v)
$$

is exactly $\operatorname{KU}(\sigma_w,n)$.

The proof applies D13 with $A=E\otimes_F F_v$, $m=n$, $\sigma_A=\operatorname{sigR}_\sigma$, $\sigma_L=\sigma_w$, $T=\operatorname{tensInt}(\cdots)$, $H=\operatorname{UPts}_\sigma(1,F_v)$, and $L_v=\operatorname{levelV}_\sigma(1,v)$. The hypothesis $h_H$ identifying $H$ with $\operatorname{UJ}_{\sigma_A}(1)$ follows from the definition of `UPts` and the fact that mapping the identity matrix by `inclE` gives the identity matrix. The hypothesis $h_{L_v}$ identifying $L_v$ with the intersection of $H$ and the range of the integral matrix subgroup follows from the definition of `levelV` as an intersection of a `UJ` condition and a stabilizer condition, together with the reference theorem `Formalism.UG.P.stabilizer_standard_lattice`, which identifies the stabilizer of the standard lattice with the range of the relevant integral `bc` map. Then D13 supplies the required monoid equivalence and both required properties.
