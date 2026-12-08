---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Levelvsplit.lean"
declarations: ["Formalism.UG.P.levelvsplit_coe_bc", "Formalism.UG.P.levelvsplit_mem_range_iff", "Formalism.UG.P.levelvsplit_unitary", "Formalism.UG.P.levelvsplit_solve", "Formalism.UG.P.levelvsplit_int_mul", "Formalism.UG.P.level_subgroup_split"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bd311c319699f8043fb69813c77bde9df546afbe029bfa5dc3ab0962ec3c3214", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.UG.P`. It opens the namespaces `Matrix`, `TensorProduct`, `NumberField`, and `IsDedekindDomain`. The module contains only the six theorems listed below; there are no definitions, structures, classes, or instances.

All type variables occurring in the declarations lie in Lean’s `Type` (universe $0$), not in an arbitrary universe. In the first section, the ambient variables are types $A,R$ with commutative-ring structures and a finite decidable index type $n$. In the second section, the ambient variables are types $B,K$ with commutative-ring structures and a finite decidable index type $n$. A type $B$ is declared in the second section, but it is unused by D4 and D5, so it does not occur in their final signatures. The final theorem is outside these sections.

For a commutative ring $R$, $GL_n(R)$ denotes the group of units of the $n\times n$ matrix ring over $R$. The reference declarations `Formalism.UG.bc`, `Formalism.UG.cT`, `Formalism.UG.UJ`, `Formalism.UG.swapR`, `Formalism.UG.LevelVSplit`, and the other reference names are used with their meanings in the reference material.

---

## D1. `Formalism.UG.P.levelvsplit_coe_bc`

**Parameters and statement.** The implicit parameters are commutative rings $A,R$ (types in `Type`), a finite decidable index type $n$, and the relevant `CommRing`, `Fintype`, and `DecidableEq` instances. The explicit parameters are a ring homomorphism $f:R\to A$ and an element $u\in GL_n(R)$.

The conclusion is

$$
\bigl(\operatorname{bc}_f(u)\bigr)_{\mathrm{mat}}
=
(u_{\mathrm{mat}}).\mathrm{map}(f),
$$

where $\operatorname{bc}_f:GL_n(R)\to GL_n(A)$ is the base-change homomorphism from the reference material, the left side is the underlying $n\times n$ matrix over $A$ of the unit $\operatorname{bc}_f(u)$, and the right side is the matrix obtained from the underlying matrix of $u$ by applying $f$ entrywise.

**Proof.** The proof is by reflexivity: `bc` is defined as the map on units induced by the ring homomorphism that maps matrices entrywise, so the equality holds definitionally.

---

## D2. `Formalism.UG.P.levelvsplit_mem_range_iff`

**Parameters and statement.** The implicit parameters are commutative rings $A,R$, a finite decidable index type $n$, and the relevant instances. The explicit parameters are a ring homomorphism $f:R\to A$, a proof $h_f$ that $f$ is injective, and an element $g\in GL_n(A)$.

The theorem states

$$
g\in \operatorname{range}(\operatorname{bc}_f)
\iff
\Bigl(\forall i,j,\ (g_{\mathrm{mat}})_{ij}\in \operatorname{range}(f)\Bigr)
\land
\Bigl(\forall i,j,\ ((g^{-1})_{\mathrm{mat}})_{ij}\in \operatorname{range}(f)\Bigr).
$$

Here $g_{\mathrm{mat}}$ is the underlying matrix of $g$, and $g^{-1}$ is the inverse in $GL_n(A)$.

**Proof.**  
- Forward direction: if $g=\operatorname{bc}_f(u)$, then each entry of $g$ is $f(u_{ij})$. Each entry of $g^{-1}$ is $f((u^{-1})_{ij})$, using that $\operatorname{bc}_f$ is a monoid homomorphism and commutes with inversion.  
- Reverse direction: assume every entry of $g$ and of $g^{-1}$ lies in the range of $f$. Choose matrices $M,N$ over $R$ whose entrywise images under $f$ are $g$ and $g^{-1}$, respectively. Since $f$ is injective, the induced map on matrices is injective. From $g g^{-1}=1$ and $g^{-1}g=1$ one obtains $MN=1$ and $NM=1$, so $M$ is a unit of the matrix ring. Its image under $\operatorname{bc}_f$ has underlying matrix $g$, hence $g$ lies in the range of $\operatorname{bc}_f$.

---

## D3. `Formalism.UG.P.levelvsplit_unitary`

**Parameters and statement.** The implicit parameters are commutative rings $B,K$, a finite decidable index type $n$, and the relevant instances. The explicit parameters are:
- a ring homomorphism $\tau:B\to B$;
- a ring equivalence $\varphi:B\simeq K\times K$;
- a hypothesis $h_\tau:\forall x:B,\ \varphi(\tau(x))=\operatorname{swap}_K(\varphi(x))$, where $\operatorname{swap}_K$ is the coordinate-swapping ring homomorphism on $K\times K$;
- a matrix $J'$ of size $n\times n$ over $B$;
- an element $h\in GL_n(B)$;
- a hypothesis $h_h:h\in UJ(\tau,J')$.

The conclusion is the matrix identity

$$
\bigl(h^{\mathrm{snd}}\bigr)^{T}
\cdot
\bigl(J'^{\mathrm{fst}}\bigr)
\cdot
h^{\mathrm{fst}}
=
J'^{\mathrm{fst}},
$$

where:
- $h^{\mathrm{snd}}$ is the matrix whose $(i,j)$-entry is the second coordinate of $\varphi(h_{ij})$;
- $h^{\mathrm{fst}}$ is the matrix whose $(i,j)$-entry is the first coordinate of $\varphi(h_{ij})$;
- $J'^{\mathrm{fst}}$ is the matrix whose $(i,j)$-entry is the first coordinate of $\varphi(J'_{ij})$;
- the superscript $T$ denotes transpose.

**Proof.** The hypothesis $h\in UJ(\tau,J')$ means

$$
\operatorname{cT}_\tau(h_{\mathrm{mat}})\cdot J'\cdot h_{\mathrm{mat}}=J',
$$

where $\operatorname{cT}_\tau$ applies $\tau$ entrywise and then transposes. Apply the first projection of $\varphi$ entrywise to this identity. The key point is that

$$
\bigl(\operatorname{cT}_\tau(h_{\mathrm{mat}})\bigr)^{\mathrm{fst}}
=
\bigl(h_{\mathrm{mat}}^{\mathrm{snd}}\bigr)^T,
$$

which follows entrywise from $h_\tau$. Since entrywise application of a ring homomorphism preserves matrix multiplication, the displayed identity follows.

---

## D4. `Formalism.UG.P.levelvsplit_solve`

**Parameters and statement.** The implicit parameters are a commutative ring $K$, a finite decidable index type $n$, and the relevant instances. The explicit parameters are five $n\times n$ matrices over $K$:

$$
A,\ A_{\mathrm{inv}},\ P_1,\ P_{1i},\ P_2,
$$

together with hypotheses

$$
h_A:A A_{\mathrm{inv}}=1,\qquad
h_P:P_1 P_{1i}=1,\qquad
h_{\mathrm{rel}}:P_2^T A P_1=A.
$$

The conclusion is

$$
P_2 = \bigl(A P_{1i} A_{\mathrm{inv}}\bigr)^T.
$$

**Proof.** From $P_2^T A P_1=A$ and $P_1P_{1i}=1$, multiply on the right by $P_{1i}$ and use associativity to obtain

$$
P_2^T A = A P_{1i}.
$$

Then multiply on the right by $A_{\mathrm{inv}}$, use $A A_{\mathrm{inv}}=1$, and get

$$
P_2^T = A P_{1i} A_{\mathrm{inv}}.
$$

Transposing both sides and using that the transpose is an involution gives the claimed equality.

---

## D5. `Formalism.UG.P.levelvsplit_int_mul`

**Parameters and statement.** The implicit parameters are a commutative ring $K$, a finite decidable index type $n$, and a type $S$ of subrings of $K$ with `SetLike S K` and `SubringClass S K`. The explicit parameters are:
- an element $O:S$, interpreted as a subring of $K$;
- matrices $M,N$ of size $n\times n$ over $K$;
- hypotheses $h_M:\forall i,j,\ M_{ij}\in O$ and $h_N:\forall i,j,\ N_{ij}\in O$.

The conclusion is

$$
\forall i,j,\ (MN)_{ij}\in O.
$$

**Proof.** For fixed $i,j$, expand the matrix product:

$$
(MN)_{ij}=\sum_{k} M_{ik}N_{kj}.
$$

Each summand lies in $O$ because $O$ is a subring, using $h_M$ and $h_N$. A subring is closed under finite sums, so the whole sum lies in $O$.

---

## D6. `Formalism.UG.P.level_subgroup_split`

**Parameters and statement.** The theorem has no external parameters. It asserts the proposition `Formalism.UG.LevelVSplit`. Explicitly, this proposition says the following.

Let $F$ and $E$ be fields in `Type`, with `NumberField F`, `NumberField E`, and an algebra structure of $F$ on $E$. Let $n$ be a finite decidable type. Let

$$
\sigma:E\to_{\mathbb Q} E
$$

be an $F$-algebra endomorphism of $E$, let $J$ be an $n\times n$ matrix over $E$, and let $v$ be a height-one spectrum of the ring of integers $\mathcal O_F$ of $F$. Let

$$
\varphi:
E\otimes_F F_v
\simeq
F_v\times F_v
$$

be a ring equivalence, where $F_v$ is the $v$-adic completion of $F$. Assume:

1. For every $x$,
   

$$
\varphi\bigl(\operatorname{sigR}_\sigma(F_v)(x)\bigr)
   =
   \operatorname{swap}_{F_v}(\varphi(x)).
$$

2. For every $x$,
   

$$
x\in \operatorname{tensInt}_F(F_v,\mathcal O_E,\mathcal O_{F_v})
   \iff
   (\varphi(x))_1\in \mathcal O_{F_v}
   \ \text{and}\
   (\varphi(x))_2\in \mathcal O_{F_v},
$$

   where $\mathcal O_{F_v}$ is the ring of integers in the $v$-adic completion and $\mathcal O_E$ is the image of the ring of integers of $E$ in $E$.
3. There exists $u\in GL_n(F_v)$ such that
   

$$
u\in \operatorname{GLint}_n(\mathcal O_{F_v})
$$

   and
   

$$
u_{\mathrm{mat},ij}
   =
   \bigl(\varphi(\operatorname{inclE}(J_{ij}))\bigr)_1
   \qquad\text{for all }i,j.
$$

Then for every $g\in \operatorname{UPts}_\sigma(J,F_v)$,

$$
g\in \operatorname{levelV}_\sigma(J,v)
\iff
\operatorname{bc}_{(\operatorname{fst}\circ \varphi)}(g)
\in
\operatorname{GLint}_n(\mathcal O_{F_v}),
$$

where $\operatorname{fst}:F_v\times F_v\to F_v$ is the first projection.

**Proof.** Write $K=F_v$ and $O=\mathcal O_{F_v}$. From the third hypothesis choose $u\in GL_n(K)$ with $u\in \operatorname{GLint}_n(O)$ and with underlying matrix given by the first $\varphi$-coordinates of the entries of $J$ after applying $\operatorname{inclE}$.

First, use the definition of $\operatorname{GLint}$ and D2 with the injective subtype map $O\hookrightarrow K$. Since the range of this subtype map is exactly $O$, the membership $u\in \operatorname{GLint}_n(O)$ is rewritten as: every entry of $u$ and every entry of $u^{-1}$ lies in $O$.

Next, since $g\in \operatorname{UPts}_\sigma(J,K)=UJ(\operatorname{sigR}_\sigma(K),J^{\mathrm{incl}})$, and since $\operatorname{levelV}$ is the intersection of that $UJ$ subgroup with the stabilizer of the standard lattice over the subring $S=\operatorname{tensInt}_F(K,\mathcal O_E,O)$, the condition $g\in \operatorname{levelV}$ is equivalent to $g$ stabilizing that standard lattice. The reference theorem `stabilizer_standard_lattice`, applied with the injective inclusion $S\hookrightarrow E\otimes_F K$, identifies this stabilizer condition with membership in the range of the base-change map from $S$ to the tensor product. Then D2, applied to this inclusion, rewrites that range membership into entrywise range conditions for $g$ and $g^{-1}$. Using that the range of $S\hookrightarrow E\otimes_F K$ is $S$, and using the second hypothesis to translate membership in $S=\operatorname{tensInt}_F(K,\mathcal O_E,O)$ through $\varphi$, the left side becomes the condition that for every entry of $g$ and every entry of $g^{-1}$, both $\varphi$-coordinates lie in $O$.

On the right side, the condition

$$
\operatorname{bc}_{(\operatorname{fst}\circ \varphi)}(g)\in \operatorname{GLint}_n(O)
$$

is also rewritten using D2 with the subtype map $O\hookrightarrow K$. This reduces it to entrywise conditions on $\operatorname{bc}_{(\operatorname{fst}\circ \varphi)}(g)$ and its inverse. Using the identity in D1 for the underlying matrix of a base-change map, and using the fact that base change commutes with inversion, these entries are identified with the first $\varphi$-coordinates of the entries of $g$ and $g^{-1}$.

Thus the whole equivalence reduces to an equivalence between:

- for $g$ and $g^{-1}$, both $\varphi$-coordinates of each entry lie in $O$;
- for $g$ and $g^{-1}$, only the first $\varphi$-coordinate of each entry lies in $O$.

The forward direction is immediate by projection. For the reverse direction, put

$$
g_1=g^{\mathrm{fst}},\qquad g_2=g^{\mathrm{snd}},
$$

and similarly $(g^{-1})_1,(g^{-1})_2$. Let $u$ be as above. The third hypothesis gives

$$
(J^{\mathrm{incl}})^{\mathrm{fst}}=u.
$$

Apply D3 (`levelvsplit_unitary`) to $g$, using $g\in UJ$, and to $g^{-1}$, using that $UJ$ is a subgroup. This yields

$$
g_2^T u g_1=u,
\qquad
((g^{-1})_2)^T u (g^{-1})_1=u.
$$

Also, applying the first projection $\operatorname{fst}\circ\varphi$ to $g g^{-1}=1$ and $g^{-1}g=1$, we get

$$
g_1(g^{-1})_1=1,
\qquad
(g^{-1})_1 g_1=1.
$$

And $u u^{-1}=1$. Now apply D4 (`levelvsplit_solve`) to the first relation with

$$
A=u,\quad A_{\mathrm{inv}}=u^{-1},\quad
P_1=g_1,\quad P_{1i}=(g^{-1})_1,\quad P_2=g_2,
$$

obtaining

$$
g_2=\bigl(u (g^{-1})_1 u^{-1}\bigr)^T.
$$

Apply D4 again to the second relation with

$$
A=u,\quad A_{\mathrm{inv}}=u^{-1},\quad
P_1=(g^{-1})_1,\quad P_{1i}=g_1,\quad P_2=(g^{-1})_2,
$$

obtaining

$$
(g^{-1})_2=\bigl(u g_1 u^{-1}\bigr)^T.
$$

Finally, use D5 (`levelvsplit_int_mul`) twice for each product. Since $u$ and $u^{-1}$ have all entries in $O$, and since $g_1$ and $(g^{-1})_1$ have all entries in $O$ by the assumed first-coordinate conditions, the products

$$
u (g^{-1})_1 u^{-1},
\qquad
u g_1 u^{-1}
$$

have all entries in $O$. The displayed transpose identities then show that $g_2$ and $(g^{-1})_2$ also have all entries in $O$. Hence both coordinates of $g$ and $g^{-1}$ lie in $O$, completing the reverse direction and the proof of the equivalence.
