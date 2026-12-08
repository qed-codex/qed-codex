---
module: "src/Formalism/WeaklyAdmissibleFiltrations/StatementPC.lean"
declarations: ["Formalism.WeaklyAdmissibleFiltrations.PotCrysData", "Formalism.WeaklyAdmissibleFiltrations.PotCrysData.resH", "Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Dpcris", "Formalism.WeaklyAdmissibleFiltrations.PotCrysData.IsPotCrys", "Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Iner", "Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Eig", "Formalism.WeaklyAdmissibleFiltrations.PotCrysData.IsFrob", "Formalism.WeaklyAdmissibleFiltrations.FrobStable"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6d23460999dd203cc9f6fd18a975b4db60f4fc4d262772c1fa1ea064227c863f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 1, "verified": 8, "wrong": 0}
---

# Setting

The module is in a `noncomputable section`. It is contained in the namespace `Formalism.WeaklyAdmissibleFiltrations`; the declarations D2–D8 are additionally inside the namespace `Formalism.WeaklyAdmissibleFiltrations.PotCrysData`. The module opens `Module` and `TensorProduct`.

All type parameters appearing below are explicitly types in `Type` (that is, in the lowest universe, not arbitrary universe variables).

The common ambient data are:

- a group $G$;
- fields $Q_p,K_0,K,K_0',K'$;
- algebra structures making $K_0$ and $K$ into $Q_p$-algebras, $K$ into a $K_0$-algebra, with scalar tower $Q_p\to K_0\to K$; and similarly $K_0'$ and $K'$ into $Q_p$-algebras, $K'$ into a $K_0'$-algebra, with scalar tower $Q_p\to K_0'\to K'$;
- commutative rings $B$ and $BdR$;
- algebra structures on $B$ over $Q_p$, $K_0$, and $K_0'$, with the corresponding scalar towers $Q_p\to K_0\to B$ and $Q_p\to K_0'\to B$;
- algebra structures on $BdR$ over $Q_p$, $K_0$, $K$, $K_0'$, and $K'$, with scalar towers $Q_p\to K\to BdR$, $K_0\to K\to BdR$, $Q_p\to K_0\to BdR$, $Q_p\to K'\to BdR$, $K_0'\to K'\to BdR$, and $Q_p\to K_0'\to BdR$.

For D2–D4 and D6–D7 one also fixes a field $LL$, an additive commutative group $V$ with an $LL$-module structure and a $Q_p$-module structure, a scalar tower $Q_p\to LL\to V$, and a representation $\rho$ of $G$ on $V$ over $LL$. The notation $V\otimes_{Q_p}B$ denotes the tensor product over $Q_p$. The notation $LL^\times$ denotes the units of $LL$.

For D2–D8 one fixes a `PotCrysData` $PC$, whose parameters are as in D1. In D5 and D8 the unused representation $\rho$ does not occur.

All definitions in the module are noncomputable.

---

## D1. `Formalism.WeaklyAdmissibleFiltrations.PotCrysData`

This is a structure. Its explicit parameters, in order, are:

- $G$, a type with a group structure;
- $Q_p,K_0,K,K_0',K'$, all fields;
- $B,BdR$, both commutative rings.

The implicit assumptions, in order, are:

- $G$ is a group;
- $Q_p,K_0,K,K_0',K'$ are fields;
- $K_0$ and $K$ are $Q_p$-algebras, $K$ is a $K_0$-algebra, and $Q_p\to K_0\to K$ is a scalar tower;
- $K_0'$ and $K'$ are $Q_p$-algebras, $K'$ is a $K_0'$-algebra, and $Q_p\to K_0'\to K'$ is a scalar tower;
- $B$ and $BdR$ are commutative rings;
- $B$ is a $Q_p$-algebra and a $K_0$-algebra, with scalar tower $Q_p\to K_0\to B$;
- $B$ is also a $K_0'$-algebra, with scalar tower $Q_p\to K_0'\to B$;
- $BdR$ is a $Q_p$-algebra, a $K_0$-algebra, and a $K$-algebra, with scalar towers $Q_p\to K\to BdR$, $K_0\to K\to BdR$, and $Q_p\to K_0\to BdR$;
- $BdR$ is also a $K_0'$-algebra and a $K'$-algebra, with scalar towers $Q_p\to K'\to BdR$, $K_0'\to K'\to BdR$, and $Q_p\to K_0'\to BdR$.

The fields, in order, are:

1. $H$: a subgroup of $G$.
2. `normal`: a proof that $H$ is normal in $G$.
3. `finiteIndex`: a proof that $H$ has finite index in $G$.
4. $PD$: a `PeriodData` for $G$ with parameters $Q_p,K_0,K,B,BdR$.
5. $PD'$: a `PeriodData` for the subgroup $H$ with parameters $Q_p,K_0',K',B,BdR$.
6. `actB_eq`: for every $h\in H$ and $b\in B$, the action of $PD'$ at $h$ on $b$ equals the action of $PD$ at the image of $h$ in $G$ on $b$.
7. `actdR_eq`: for every $h\in H$ and $b\in BdR$, the action of $PD'$ at $h$ on $b$ equals the action of $PD$ at the image of $h$ in $G$ on $b$.
8. `φ_eq`: for every $b\in B$, the $\varphi$-map of $PD'$ and the $\varphi$-map of $PD$ agree at $b$.
9. `ι_eq`: for every $b\in B$, the embeddings into $BdR$ from $PD'$ and $PD$ agree at $b$.
10. `Fil_eq`: for every integer $a$, the underlying subset of $BdR$ of the $a$-th filtration submodule of $PD'$ equals that of $PD$.
11. `p_eq`: the primes $p$ of $PD'$ and $PD$ are equal.
12. `t_eq`: the elements $t$ of $PD'$ and $PD$ are equal.
13. `χ_eq`: for every $h\in H$, the character of $PD'$ at $h$ equals the character of $PD$ at the image of $h$ in $G$.
14. `stableK₀'`: for every $g\in G$ and $c\in K_0'$, there exists $c'\in K_0'$ such that
    

$$
PD.\mathrm{actB}(g)\bigl(\operatorname{algebraMap}_{K_0'\to B}(c)\bigr)
      =
      \operatorname{algebraMap}_{K_0'\to B}(c').
$$

    Thus the image of $K_0'$ in $B$ is stable under the $G$-action coming from $PD$.

---

## D2. `Formalism.WeaklyAdmissibleFiltrations.PotCrysData.resH`

Fix $PC$ and a representation $\rho$ of $G$ on $V$ over $LL$, with the common assumptions above. The explicit parameters are $PC$ and $\rho$.

The declaration defines a representation of the subgroup $PC.H$ on $V$ over $LL$, obtained by restricting $\rho$ along the inclusion $PC.H\to G$. It is denoted $PC.\mathrm{resH}(\rho)$.

---

## D3. `Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Dpcris`

Fix $PC$, $LL$, $V$, and a representation $\rho$ as above. The explicit parameters are $PC$ and $\rho$.

The declaration defines an $LL$-submodule of $V\otimes_{Q_p}B$, namely

$$
\operatorname{Dcris}\bigl(PC.PD',\; PC.\mathrm{resH}(\rho)\bigr).
$$

Here `Dcris` is the reference declaration applied to the period datum $PD'$ for the subgroup $H$ and to the restricted representation. The resulting submodule is denoted $PC.\mathrm{Dpcris}(\rho)$.

---

## D4. `Formalism.WeaklyAdmissibleFiltrations.PotCrysData.IsPotCrys`

Fix $PC$, $LL$, $V$, and $\rho$. The explicit parameters are $PC$ and $\rho$.

The declaration defines a proposition:

$$
\mathrm{IsPotCrys}(PC,\rho)
  :=
  \operatorname{IsCrys}\bigl(PC.PD',\; PC.\mathrm{resH}(\rho)\bigr).
$$

Thus it is exactly the reference crystalline condition `IsCrys` for the restricted representation and the period datum $PD'$ attached to $H$.

---

## D5. `Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Iner`

This declaration depends only on $PC$; it does not use $LL$, $V$, or $\rho$. It defines a subgroup of $G$.

Its carrier is the set of all $g\in G$ such that for every $c\in K_0'$,

$$
PC.PD.\mathrm{actB}(g)\bigl(\operatorname{algebraMap}_{K_0'\to B}(c)\bigr)
  =
  \operatorname{algebraMap}_{K_0'\to B}(c).
$$

In other words, $g$ fixes pointwise the image of $K_0'$ in $B$ under the $G$-action coming from $PC.PD$. This is the subgroup denoted $PC.\mathrm{Iner}$.

The subgroup axioms are verified as follows. The identity element fixes everything. If $a$ and $b$ lie in the carrier, then for every $c$, the multiplicativity of the action gives

$$
\mathrm{actB}(ab)(c)=\mathrm{actB}(a)(\mathrm{actB}(b)(c)),
$$

and the defining equalities for $b$ and then $a$ show that $ab$ lies in the carrier. If $a$ lies in the carrier, then for every $c$, applying the defining equality for $a$ and using that the action is by algebra automorphisms shows that $a^{-1}$ also fixes $c$. Thus the carrier is closed under the group operations.

---

## D6. `Formalism.WeaklyAdmissibleFiltrations.PotCrysData.Eig`

Fix $PC$, a representation $\rho$, a subgroup $I$ of $G$, and a multiplicative character

$$
a\colon I\to LL^\times.
$$

The explicit parameters are $PC$, $\rho$, $I$, and $a$, in that order.

The declaration defines an $LL$-submodule of $V\otimes_{Q_p}B$:

$$
PC.\mathrm{Dpcris}(\rho)
  \cap
  \bigcap_{g\in I}
  \ker\!\left(
    \mathrm{actVB}(PC.PD,\rho,g)
    -
    a(g)\cdot \mathrm{id}
  \right).
$$

Here $\mathrm{actVB}(PC.PD,\rho,g)$ is the reference action of $g$ on $V\otimes_{Q_p}B$, and $a(g)\in LL^\times$ is regarded as an element of $LL$. Thus the submodule consists of elements of $PC.\mathrm{Dpcris}(\rho)$ on which every $g\in I$ acts by the scalar $a(g)$. It is denoted $PC.\mathrm{Eig}(\rho,I,a)$.

---

## D7. `Formalism.WeaklyAdmissibleFiltrations.PotCrysData.InertiaThrough`

Fix $PC$, $\rho$, and a finite set

$$
\mathrm{Sig}
$$

of multiplicative characters $PC.\mathrm{Iner}\to LL^\times$. The explicit parameters are $PC$, $\rho$, and $\mathrm{Sig}$, in that order.

The declaration defines a proposition, which is the conjunction of three conditions:

1. For every $a\in \mathrm{Sig}$ and every $g\in PC.\mathrm{Iner}$, if the image of $g$ in $G$ lies in $PC.H$, then $a(g)=1$ in $LL^\times$. Thus every character in $\mathrm{Sig}$ is trivial on $PC.\mathrm{Iner}\cap PC.H$.

2. For every $a\in \mathrm{Sig}$, the order of $a$, regarded as an element of the pointwise monoid of monoid homomorphisms $PC.\mathrm{Iner}\to LL^\times$, is coprime to $PC.PD.p$.

3. The submodule $PC.\mathrm{Dpcris}(\rho)$ equals the supremum of the eigenspaces $PC.\mathrm{Eig}(\rho,PC.\mathrm{Iner},a)$ over all $a\in \mathrm{Sig}$:
   

$$
PC.\mathrm{Dpcris}(\rho)
     =
     \bigvee_{a\in \mathrm{Sig}}
     PC.\mathrm{Eig}(\rho,PC.\mathrm{Iner},a).
$$

---

## D8. `Formalism.WeaklyAdmissibleFiltrations.PotCrysData.IsFrob`

This declaration depends only on $PC$ and on an explicit element $F\in G$. It does not use $LL$, $V$, or $\rho$.

It defines a proposition: for every $c\in K_0'$,

$$
PC.PD.\mathrm{actB}(F)\bigl(\operatorname{algebraMap}_{K_0'\to B}(c)\bigr)
  =
  \operatorname{algebraMap}_{K_0'\to B}\bigl(PC.PD'.\sigma(c)\bigr).
$$

Here $PC.PD'.\sigma$ is the field automorphism of $K_0'$ coming from the period datum $PD'$. There is no additional hypothesis that $F$ lies in $H$ or normalizes $H$.

---

## D9. `Formalism.WeaklyAdmissibleFiltrations.FrobStable`

Let $G$ be a group, let $LL$ be a field, let $I$ be a subgroup of $G$, let $F\in G$, and let $\mathrm{Sig}$ be a finite set of multiplicative characters $I\to LL^\times$. The explicit parameters are $I$, $F$, and $\mathrm{Sig}$, in that order.

The declaration defines a proposition: for every $a\in \mathrm{Sig}$, there exists $b\in \mathrm{Sig}$ such that for all $g,h\in I$,

$$
(h:G)=F^{-1}gF
  \quad\Longrightarrow\quad
  b(g)=a(h).
$$

Equivalently, whenever an element $h\in I$ is obtained from $g\in I$ by conjugation by $F^{-1}$ on the left and $F$ on the right, the value of $b$ at $g$ equals the value of $a$ at $h$. There is no assumption that conjugation by $F$ preserves $I$; the condition only applies to those pairs $(g,h)$ for which the displayed equality holds in $G$.
