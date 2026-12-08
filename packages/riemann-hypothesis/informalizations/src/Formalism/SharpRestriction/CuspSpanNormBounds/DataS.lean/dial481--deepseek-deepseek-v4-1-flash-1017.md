---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/DataS.lean"
declarations: ["Formalism.MainNotions.S.Draft.SData"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "95b8e1632696cdc070ec8a5bbc3ec41dc984ee2da76e9af3e296d560aada4871", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module is a noncomputable section inside the namespace `Formalism.MainNotions.S.Draft`. It opens the namespaces `Formalism.BasicNotions` and `NumberField`. The only declaration is the structure `Formalism.MainNotions.S.Draft.SData`.

All type parameters and type-valued fields mentioned below are in the lowest universe `Type` unless stated otherwise; the structure `SData` itself lies in `Type 1`. The reference structures `Formalism.BasicNotions.Ranks` and `Formalism.BasicNotions.HCParam R` lie in `Type`, while `Formalism.MainNotions.S.Loc.LocAt` lies in `Type 1`.

## D1. `Formalism.MainNotions.S.Draft.SData`

`SData` is a structure in `Type 1`. Its explicit parameters, in order, are:

1. $R$, of type `Formalism.BasicNotions.Ranks`;
2. $F$, a type in `Type`;
3. $E$, a type in `Type`;
4. an $F$-algebra endomorphism $\mathrm{sig}:E\to E$;
5. $\mathrm{Word}$, a type in `Type`;
6. $\mathrm{Tau}$, a type in `Type`;
7. $hc:\mathrm{Word}\to\mathrm{Tau}\to\mathrm{HCParam}(R)$.

Its implicit instance parameters, in the order they occur, are: $F$ is a field; $F$ is a number field; $E$ is a field; $E$ is a number field; and $E$ is an $F$-algebra. The parameters other than these instance assumptions are explicit.

The fields of `SData`, in order, are the following.

- `cdScale`: for every natural number $n$ and every function $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, a nonnegative real number $\mathrm{cdScale}(n,\varepsilon)$.
- `cdScale_pos`: for every $n$ and $\varepsilon$, $\mathrm{cdScale}(n,\varepsilon)>0$ in the nonnegative reals.
- `Del`: a rational number.
- `Del_pos`: $0<\mathrm{Del}$.
- `cloud_gap`: for every word $w$, every $\tau$, every natural $l$, and every proof $h:l+1<R.k-1$, the $l$-th entry of the $v$-family of $hc(w,\tau)$ minus the $(l+1)$-st entry equals $4\mathrm{Del}$. More explicitly,
  

$$
(hc(w,\tau)).v_l-(hc(w,\tau)).v_{l+1}=4\mathrm{Del},
$$

  where $v_l$ is indexed in $\mathrm{Fin}(R.k-1)$ and $v_{l+1}$ is indexed using $h$. The proof that $l<R.k-1$ is supplied from $h$.
- `letter`: a function $\mathrm{Word}\to(\mathrm{Fin}(R.k-2)\to\mathrm{Bool})$.
- `letter_inj`: the function `letter` is injective: if two words give the same Boolean function on $\mathrm{Fin}(R.k-2)$, then the words are equal.
- `u_letter`: for every word $w$, every $\tau$, every natural $l$, and every proof $h:l<R.k-2$, the $(l+1)$-st entry of the $u$-family of $hc(w,\tau)$ equals the $l$-th entry of its $v$-family, minus $1/2$, and then minus $\mathrm{Del}$ if the Boolean value `letter(w,l)` is true, otherwise minus $0$. That is,
  

$$
(hc(w,\tau)).u_{l+1}
  =
  (hc(w,\tau)).v_l-\frac12-
  \begin{cases}
  \mathrm{Del}, & \text{if } \mathrm{letter}(w)(l)=\mathrm{true},\\
  0, & \text{otherwise}.
  \end{cases}
$$

  The indices $l+1$ in $\mathrm{Fin}(R.k)$, $l$ in $\mathrm{Fin}(R.k-1)$, and $l$ in $\mathrm{Fin}(R.k-2)$ are justified by $h$.
- `HH`: a type.
- `hhN`: an instance field giving $HH$ the structure of a normed additive commutative group.
- `hhI`: an instance field giving $HH$ the structure of an inner product space over $\mathbb C$.
- `hhF`: an instance field making $HH$ finite-dimensional over $\mathbb C$.
- `Cu`: a type family assigning to each word $u$ a type $Cu(u)$.
- `cuN`: for each $u$, an instance field giving $Cu(u)$ the structure of a normed additive commutative group.
- `cuI`: for each $u$, an instance field giving $Cu(u)$ the structure of an inner product space over $\mathbb C$.
- `cuF`: for each $u$, an instance field making $Cu(u)$ finite-dimensional over $\mathbb C$.
- `Pu`: for each word $u$, a continuous $\mathbb C$-linear map $Cu(u)\to HH$.
- `volN`: a function $\mathrm{Word}\to\mathbb R$.
- `volH`: a function $\mathrm{Word}\to\mathbb R$.
- `volN_pos`: for every word $u$, $0<\mathrm{volN}(u)$.
- `volH_pos`: for every word $u$, $0<\mathrm{volH}(u)$.
- `Term`: a type family assigning to each ordered pair of words $u,u'$ a type $\mathrm{Term}(u,u')$.
- `aTerm`: for each $u,u'$ and each term $t:\mathrm{Term}(u,u')$, a continuous $\mathbb C$-linear map $Cu(u')\to Cu(u)$.
- `isId`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, a proposition.
- `inS`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, a proposition.
- `relevant`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, a proposition.
- `FeqF`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, a proposition.
- `Gterm`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, an element of $F$.
- `atP`: for each height-one spectrum $p$ of the ring of integers of $F$, an element of `Formalism.MainNotions.S.Loc.LocAt F E sig p`. The parameter $p$ is explicit.
- `PlF`: a type.
- `BBne`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, and each element of `PlF`, a proposition.
- `generic`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, a proposition.
- `Pair`: a type family assigning to each ordered pair of words $u,u'$ a type $\mathrm{Pair}(u,u')$.
- `pfst`: for each pair $P:\mathrm{Pair}(u,u')$, with $u,u'$ implicit, a term of type $\mathrm{Term}(u,u')$.
- `psnd`: for each pair $P:\mathrm{Pair}(u,u')$, with $u,u'$ implicit, a term of type $\mathrm{Term}(u,u')$.
- `s0`: for each pair $P:\mathrm{Pair}(u,u')$, with $u,u'$ implicit, a natural number.
- `scalarPair`: for each pair $P:\mathrm{Pair}(u,u')$, with $u,u'$ implicit, a proposition.
- `pval`: for each pair $P:\mathrm{Pair}(u,u')$, with $u,u'$ implicit, a complex number.
- `ptOf`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, a point of `Formalism.MainNotions.S.Point E (R.rS + 1)`.
- `cTerm`: for each term $t:\mathrm{Term}(u,u')$, with $u,u'$ implicit, a complex number.
- `massPair`: for each pair $P:\mathrm{Pair}(u,u')$, with $u,u'$ implicit, a real number.
- `meanCount`: a function $\mathrm{Word}\to\mathrm{Word}\to \mathrm{Point}(E,R.rS+1)\to\mathbb R$.

After the structure declaration, the fields `hhN`, `hhI`, `hhF`, `cuN`, `cuI`, and `cuF` are registered as instances.
