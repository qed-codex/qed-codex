---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/AfsplitC.lean"
declarations: ["Formalism.UG.P.afsplitC", "Formalism.UG.P.afsplitC_apply", "Formalism.UG.P.afsplit_om_eps_IE", "Formalism.UG.P.afsplit_om_idem", "Formalism.UG.P.afsplit_smul_map", "Formalism.UG.P.afsplitC_mul", "Formalism.UG.P.afsplit_one_map", "Formalism.UG.P.afsplitC_one", "Formalism.UG.P.afsplitC_decomp", "Formalism.UG.P.afsplitC_prV", "Formalism.UG.P.afsplitC_prV_ne", "Formalism.UG.P.afsplitC_C", "Formalism.UG.P.afsplitC_J", "Formalism.UG.P.afsplitU", "Formalism.UG.P.afsplitU_coe", "Formalism.UG.P.afsplitU_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4badb3caa757b909d198a9d7b8fb1d59a25fb780a157e30fe20704130b108dc9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 3, "verified": 16, "wrong": 0}
---

# Setting

This is a noncomputable section in the namespace `Formalism.UG.P`, with `Formalism.UG` opened. All type variables lie in `Type` (universe 0).

Throughout, let:

- $F$ be a type with `Field F` and `NumberField F`;
- $E$ be a type with `CommRing E` and `Algebra F E`;
- $n$ be a type with `Fintype n` and `DecidableEq n`;
- $v$ be a height-one spectrum of the ring of integers $\mathcal O_F$ of $F$;
- $F_v$ denote the $v$-adic completion `v.adicCompletion F`;
- $\mathbb A$ denote the finite adele ring `FiniteAdeleRing (𝓞 F) F`;
- $R_v = E \otimes_F F_v$;
- $R = E \otimes_F \mathbb A$;
- $\epsilon_v = \text{afsplitEps } E \ v \in R$;
- $I_v = \text{afsplitIE } v : R_v \to R$;
- $P_v = \text{prV } v : R \to R_v$;
- $\iota_R = \text{inclE } R : E \to E \otimes_F R$;
- for a ring homomorphism $\phi$ on matrix entries, $\operatorname{cT}_\phi$ denotes `Formalism.UG.cT φ`;
- for an $F$-algebra endomorphism $\sigma : E \to_F E$, $\sigma_R = \text{sigR } \sigma \ R$.

The local notation in the source is:

$$
\mathbb A = \text{FiniteAdeleRing}(\mathcal O_F,F),\qquad
R_v = E \otimes_F F_v,\qquad
R = E \otimes_F \mathbb A.
$$

In the signatures below, the type variables $F,E,n$ and all typeclass assumptions are implicit. The parameters $v,M,N,\sigma,J,h,k,\dots$ are explicit. For declarations that do not mention $n$, the variable $n$ and its instances are absent from the signature.

---

## D1. `Formalism.UG.P.afsplitC`

For $M \in M_{n,n}(R_v)$ and $N \in M_{n,n}(R)$, define

$$
\text{afsplitC}_v(M,N)
=
M.\mathrm{map}(I_v) + (1-\epsilon_v)\bullet N
\in M_{n,n}(R).
$$

Here $M.\mathrm{map}(I_v)$ applies $I_v$ entrywise, and $(1-\epsilon_v)\bullet N$ is entrywise scalar multiplication by $1-\epsilon_v \in R$.

Parameters: $F,E,n$ implicit with their assumptions; $v,M,N$ explicit. The definition is noncomputable.

---

## D2. `Formalism.UG.P.afsplitC_apply`

For $M \in M_{n,n}(R_v)$, $N \in M_{n,n}(R)$, and $i,j \in n$,

$$
\text{afsplitC}_v(M,N)_{ij}
=
I_v(M_{ij}) + (1-\epsilon_v)N_{ij}.
$$

The proof is immediate from the definition, entrywise.

---

## D3. `Formalism.UG.P.afsplit_om_eps_IE`

For $x \in R_v$,

$$
(1-\epsilon_v)\, I_v(x) = 0
$$

in $R$.

Proof: expand

$$
(1-\epsilon_v)I_v(x)
=
I_v(x)-\epsilon_v I_v(x).
$$

The reference theorem `Formalism.UG.P.afsplit_eps_mul_IE` gives
$\epsilon_v I_v(x)=I_v(x)$, so the difference is zero.

---

## D4. `Formalism.UG.P.afsplit_om_idem`

In $R$,

$$
(1-\epsilon_v)^2 = 1-\epsilon_v.
$$

Proof: this is a linear combination of the idempotence relation
$\epsilon_v^2=\epsilon_v$, which is the reference theorem
`Formalism.UG.P.afsplit_eps_idem`.

---

## D5. `Formalism.UG.P.afsplit_smul_map`

For $M \in M_{n,n}(R_v)$,

$$
(1-\epsilon_v)\bullet M.\mathrm{map}(I_v) = 0
$$

in $M_{n,n}(R)$.

Proof: compare entries. For each $i,j$, the entry is

$$
(1-\epsilon_v)I_v(M_{ij}),
$$

which is zero by D3.

---

## D6. `Formalism.UG.P.afsplitC_mul`

For $M,M' \in M_{n,n}(R_v)$ and $N,N' \in M_{n,n}(R)$,

$$
\text{afsplitC}_v(M,N)\,\text{afsplitC}_v(M',N')
=
\text{afsplitC}_v(MM',NN').
$$

Proof: expand both sides using the definition of `afsplitC`. The two cross terms vanish using D5 and associativity of scalar multiplication on matrices. The lower-right term is

$$
((1-\epsilon_v)\bullet N)((1-\epsilon_v)\bullet N')
=
(1-\epsilon_v)\bullet (NN'),
$$

using D4. The upper-left term uses that $I_v$ is a ring homomorphism, hence $I_v$ commutes with matrix multiplication entrywise. Combining these gives the stated product formula.

---

## D7. `Formalism.UG.P.afsplit_one_map`

Let $1_{R_v}$ and $1_R$ denote the identity matrices in $M_{n,n}(R_v)$ and $M_{n,n}(R)$, respectively. Then

$$
(1_{R_v}).\mathrm{map}(I_v)
=
\epsilon_v \bullet 1_R.
$$

Proof: first show $I_v(1_{R_v})=\epsilon_v$. The reference theorem
`Formalism.UG.P.afsplit_decomp` applied to the element $1 \in R$ gives

$$
I_v(P_v(1)) = \epsilon_v \cdot 1.
$$

Since $P_v(1)=1$, this gives $I_v(1)=\epsilon_v$. Comparing entries of the identity matrix then gives the result: diagonal entries are $\epsilon_v$, off-diagonal entries are $0$.

---

## D8. `Formalism.UG.P.afsplitC_one`

For the identity matrices $1 \in M_{n,n}(R_v)$ and $1 \in M_{n,n}(R)$,

$$
\text{afsplitC}_v(1,1)=1.
$$

Proof: using D7,

$$
\text{afsplitC}_v(1,1)
=
\epsilon_v\bullet 1 + (1-\epsilon_v)\bullet 1
=
(\epsilon_v + (1-\epsilon_v))\bullet 1
=
1.
$$

---

## D9. `Formalism.UG.P.afsplitC_decomp`

For $N \in M_{n,n}(R)$,

$$
\text{afsplitC}_v\bigl(N.\mathrm{map}(P_v),N\bigr)=N.
$$

Proof: compare entries. For each $i,j$, the reference theorem
`Formalism.UG.P.afsplit_decomp` gives

$$
I_v(P_v(N_{ij})) = \epsilon_v N_{ij}.
$$

Therefore the $(i,j)$-entry of the left side is

$$
\epsilon_v N_{ij} + (1-\epsilon_v)N_{ij} = N_{ij}.
$$

---

## D10. `Formalism.UG.P.afsplitC_prV`

For $M \in M_{n,n}(R_v)$ and $N \in M_{n,n}(R)$,

$$
\bigl(\text{afsplitC}_v(M,N)\bigr).\mathrm{map}(P_v)=M.
$$

Proof: compare entries. The reference theorem
`Formalism.UG.P.afsplit_prV_IE` gives

$$
P_v(I_v(M_{ij}))=M_{ij}.
$$

Also, the reference theorem `Formalism.UG.P.afsplit_prV_eps` gives
$P_v(\epsilon_v)=1$. Hence

$$
P_v((1-\epsilon_v)N_{ij})
=
(1-P_v(\epsilon_v))P_v(N_{ij})
=
0.
$$

Thus the entry reduces to $M_{ij}$.

---

## D11. `Formalism.UG.P.afsplitC_prV_ne`

Let $w$ be another height-one spectrum of $\mathcal O_F$ with $w \ne v$. For $M \in M_{n,n}(R_v)$ and $N \in M_{n,n}(R)$,

$$
\bigl(\text{afsplitC}_v(M,N)\bigr).\mathrm{map}(P_w)
=
N.\mathrm{map}(P_w).
$$

Proof: compare entries. The reference theorem
`Formalism.UG.P.afsplit_prV_IE_ne` gives

$$
P_w(I_v(M_{ij}))=0.
$$

The reference theorem `Formalism.UG.P.afsplit_prV_eps_ne` gives
$P_w(\epsilon_v)=0$. Hence

$$
P_w((1-\epsilon_v)N_{ij})
=
(1-P_w(\epsilon_v))P_w(N_{ij})
=
P_w(N_{ij}).
$$

So the $I_v$-part vanishes and the second part remains.

---

## D12. `Formalism.UG.P.afsplitC_C`

For $M,M' \in M_{n,n}(R_v)$ and $N \in M_{n,n}(R)$,

$$
\text{afsplitC}_v\bigl(M,\text{afsplitC}_v(M',N)\bigr)
=
\text{afsplitC}_v(M,N).
$$

Proof: expand

$$
\text{afsplitC}_v(M',N)
=
M'.\mathrm{map}(I_v) + (1-\epsilon_v)\bullet N.
$$

Applying `afsplitC` again gives

$$
M.\mathrm{map}(I_v)
+
(1-\epsilon_v)\bullet M'.\mathrm{map}(I_v)
+
(1-\epsilon_v)^2\bullet N.
$$

The middle term is zero by D5, and
$(1-\epsilon_v)^2=1-\epsilon_v$ by D4. The result is
$M.\mathrm{map}(I_v)+(1-\epsilon_v)\bullet N$.

---

## D13. `Formalism.UG.P.afsplitC_cT`

Let $\sigma : E \to_F E$ be an $F$-algebra endomorphism. For $M \in M_{n,n}(R_v)$ and $N \in M_{n,n}(R)$,

$$
\operatorname{cT}_{\sigma_R}\bigl(\text{afsplitC}_v(M,N)\bigr)
=
\text{afsplitC}_v\bigl(
\operatorname{cT}_{\sigma_{F_v}}(M),
\operatorname{cT}_{\sigma_R}(N)
\bigr).
$$

Here $\sigma_{F_v}=\text{sigR } \sigma \ F_v$ and
$\sigma_R=\text{sigR } \sigma \ R$.

Proof: compare entries. The reference theorem
`Formalism.UG.P.afsplit_sigR_IE` says that $I_v$ commutes with the corresponding `sigR` maps. The reference theorem `Formalism.UG.P.afsplit_sigR_eps` says that
$\sigma_R(\epsilon_v)=\epsilon_v$. Applying these entrywise gives the displayed identity.

---

## D14. `Formalism.UG.P.afsplitC_J`

For $J \in M_{n,n}(E)$,

$$
J.\mathrm{map}(\iota_R)
=
\text{afsplitC}_v\bigl(
J.\mathrm{map}(\iota_{F_v}),
J.\mathrm{map}(\iota_R)
\bigr).
$$

Here $\iota_{F_v}=\text{inclE } F_v$ and $\iota_R=\text{inclE } R$.

Proof: compare entries. For each entry $a \in E$, the reference theorem
`Formalism.UG.P.afsplit_decomp` applied to $\iota_R(a)$ gives

$$
I_v(P_v(\iota_R(a))) = \epsilon_v \iota_R(a).
$$

The reference theorem `Formalism.UG.P.afsplit_prV_inclE` gives

$$
P_v(\iota_R(a)) = \iota_{F_v}(a).
$$

Hence

$$
I_v(\iota_{F_v}(a)) = \epsilon_v \iota_R(a).
$$

Therefore the right-hand entry is

$$
\epsilon_v \iota_R(a) + (1-\epsilon_v)\iota_R(a)
=
\iota_R(a).
$$

---

## D15. `Formalism.UG.P.afsplitU`

For $h \in GL_n(R_v)$ and $k \in GL_n(R)$, define a unit

$$
\text{afsplitU}_v(h,k) \in GL_n(R)
$$

whose underlying matrix is

$$
\text{afsplitC}_v(h,k).
$$

Its inverse has underlying matrix

$$
\text{afsplitC}_v(h^{-1},k^{-1}).
$$

The unit axioms are verified using D6 and D8:

$$
\text{afsplitC}_v(h,k)\text{afsplitC}_v(h^{-1},k^{-1})
=
\text{afsplitC}_v(hh^{-1},kk^{-1})
=
\text{afsplitC}_v(1,1)
=
1,
$$

and similarly in the reverse order.

Parameters: $F,E,n$ implicit; $v,h,k$ explicit. The definition is noncomputable.

---

## D16. `Formalism.UG.P.afsplitU_coe`

For $h \in GL_n(R_v)$ and $k \in GL_n(R)$,

$$
\bigl(\text{afsplitU}_v(h,k) : M_{n,n}(R)\bigr)
=
\text{afsplitC}_v(h,k).
$$

This holds by definition.

---

## D17. `Formalism.UG.P.afsplitU_inv_coe`

For $h \in GL_n(R_v)$ and $k \in GL_n(R)$,

$$
\bigl((\text{afsplitU}_v(h,k))^{-1} : M_{n,n}(R)\bigr)
=
\text{afsplitC}_v(h^{-1},k^{-1}).
$$

This holds by definition.

---

## D18. `Formalism.UG.P.afsplitU_mul`

For $h,h' \in GL_n(R_v)$ and $k,k' \in GL_n(R)$,

$$
\text{afsplitU}_v(hh',kk')
=
\text{afsplitU}_v(h,k)\,\text{afsplitU}_v(h',k').
$$

Proof: use extensionality of units by comparing underlying matrices. By D16, both sides have underlying matrix given by D6:

$$
\text{afsplitC}_v(hh',kk')
=
\text{afsplitC}_v(h,k)\text{afsplitC}_v(h',k').
$$

---

## D19. `Formalism.UG.P.afsplitU_mem`

Let $\sigma : E \to_F E$ be an $F$-algebra endomorphism and $J \in M_{n,n}(E)$. Let
$h \in GL_n(R_v)$ and $k \in GL_n(R)$. Suppose

$$
h \in \mathrm{UPts}(\sigma,J,F_v),
\qquad
k \in \mathrm{UPts}(\sigma,J,\mathbb A),
$$

where $\mathrm{UPts}$ is the subgroup from the reference material. Then

$$
\text{afsplitU}_v(h,k) \in \mathrm{UPts}(\sigma,J,\mathbb A).
$$

Proof: write $g=\text{afsplitU}_v(h,k)$. Membership in
$\mathrm{UPts}(\sigma,J,\mathbb A)$ reduces to the matrix equation

$$
\operatorname{cT}_{\sigma_R}(g)\; J_R\; g = J_R,
$$

where $J_R=J.\mathrm{map}(\iota_R)$. By D16, $g=\text{afsplitC}_v(h,k)$. By D14,

$$
J_R=\text{afsplitC}_v(J_{F_v},J_R),
$$

where $J_{F_v}=J.\mathrm{map}(\iota_{F_v})$. By D13,

$$
\operatorname{cT}_{\sigma_R}(g)
=
\text{afsplitC}_v\bigl(
\operatorname{cT}_{\sigma_{F_v}}(h),
\operatorname{cT}_{\sigma_R}(k)
\bigr).
$$

Using D6 twice, the left side becomes

$$
\text{afsplitC}_v\bigl(
\operatorname{cT}_{\sigma_{F_v}}(h)J_{F_v}h,
\operatorname{cT}_{\sigma_R}(k)J_R k
\bigr).
$$

The hypotheses on $h$ and $k$ give

$$
\operatorname{cT}_{\sigma_{F_v}}(h)J_{F_v}h=J_{F_v},
\qquad
\operatorname{cT}_{\sigma_R}(k)J_R k=J_R.
$$

Thus the expression is

$$
\text{afsplitC}_v(J_{F_v},J_R),
$$

which equals $J_R$ by D14. Hence $g\in \mathrm{UPts}(\sigma,J,\mathbb A)$.
