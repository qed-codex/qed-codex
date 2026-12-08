---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/CardExtendedGaloisGroup.lean"
declarations: ["Formalism.FrobeniusOrbits.Misc2.units_ne_one_iff", "Formalism.FrobeniusOrbits.hostRamified_of", "Formalism.FrobeniusOrbits.hostPartner", "Formalism.FrobeniusOrbits.Misc2.conjHom", "Formalism.FrobeniusOrbits.Misc2.chC_apply", "Formalism.FrobeniusOrbits.Misc2.conjHom_eq_one_iff", "Formalism.FrobeniusOrbits.Misc2.int_units_sq_C", "Formalism.FrobeniusOrbits.Misc2.chC_ne_one", "Formalism.FrobeniusOrbits.Misc2.card_extended_galois_group", "Formalism.FrobeniusOrbits.hostCharSum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "53f1a721fc47118c06a20f25961b1037ce451d812fd9647236d56b1b72720c5f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 4, "verified": 10, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.FrobeniusOrbits`, with a subnamespace `Misc2`. It opens `NumberField`, `IntermediateField`, `Ideal`, and `Formalism.TwoAdicCyclotomicDecomposition`. Declarations D1–D3 and D6–D13 live in `Formalism.FrobeniusOrbits.Misc2`; D4, D5 and D14 live in the outer namespace `Formalism.FrobeniusOrbits`. After D3 the module opens `Misc2`, so later declarations may use its names unqualified.

Notation and ambient objects:
- `ℕ`, `ℤ`, `ℂ` are the natural numbers, integers and complex numbers. `ℂˣ` and `ℤˣ` are the unit groups of `ℂ` and `ℤ`.
- A monoid homomorphism is written $G\to^*H$. The target `ℂ` is always regarded as a multiplicative monoid unless stated otherwise.
- Complex conjugation is the map $z\mapsto \overline z$.
- For $e:\mathbb N$, `GG e` is the group $G_0\times \operatorname{HGrp}(e)$, where $G_0=\mathbb Z^\times\times \mathbb Z^\times$. Its elements are therefore pairs $((u,v),h)$ with $u,v\in\mathbb Z^\times$ and $h\in\operatorname{HGrp}(e)$.
- The element `cc e` is $(c_0,1)$ where $c_0=(-1,-1)$; the element `sg e` is $((-1,1),1)$.
- The propositions `HypOdd`, `IsLayer`, `HostInertia`, `HostRamified`, `HostPartner`, `HostCharSum`, `HostGroup`, etc., and the maps `hostE`, `galE`, `chC`, `chD`, `chQ`, `Psi`, `hcl`, `u5`, are those from the reference material.
- In D1 and D2, the field $L$ lies in Lean’s `Type`, not in an arbitrary universe. In D6 and D9, the group $G$ is universe-polymorphic, written `Type*`.
- All definitions are in a noncomputable section. D14 additionally uses classical logic.

## D1. `Formalism.FrobeniusOrbits.Misc2.galE_one`

Let $e,q,d:\mathbb N$, let $h_{qd}$ be a proof of `HypOdd q d`, let $L$ be a field in `Type` with a `NumberField L` structure, let $\zeta,a,b:L$, and let $h$ be a proof of `IsLayer (e+2) q d ζ a b`. Then

$$
\operatorname{galE}(e,\zeta,a,b)\bigl(\mathrm{id}_{\operatorname{hostE}(\zeta,a,b)}\bigr)=1,
$$

where the identity on the left is the identity $\mathbb Q$-algebra automorphism of the intermediate field `hostE ζ a b`, and the $1$ on the right is the identity element of the group `GG e`.

Proof: apply the multiplicativity component of `hostGalois` to the pair $(\mathrm{id},\mathrm{id})$. Since $\mathrm{id}\cdot\mathrm{id}=\mathrm{id}$, this gives $x=x\cdot x$, where $x=\operatorname{galE}(\mathrm{id})$. Cancelling $x$ on the left gives $x=1$.

## D2. `Formalism.FrobeniusOrbits.Misc2.ne_one_of_galE`

With the same hypotheses as D1, let

$$
\sigma:\operatorname{hostE}(\zeta,a,b)\simeq_{\mathbb Q}\operatorname{hostE}(\zeta,a,b)
$$

be a $\mathbb Q$-algebra automorphism, and assume

$$
\operatorname{galE}(e,\zeta,a,b)(\sigma)\ne 1
$$

in `GG e`. Then $\sigma\ne 1$.

Proof: if $\sigma=1$, then D1 gives $\operatorname{galE}(\sigma)=1$, contradicting the hypothesis.

## D3. `Formalism.FrobeniusOrbits.Misc2.units_ne_one_iff`

For every unit $x\in\mathbb Z^\times$,

$$
x\ne 1 \quad\Longleftrightarrow\quad x=-1.
$$

Equivalently, the only units of $\mathbb Z$ are $1$ and $-1$. The proof splits using `Int.units_eq_one_or` into the two cases $x=1$ and $x=-1$, both immediate.

## D4. `Formalism.FrobeniusOrbits.hostRamified_of`

If `HostInertia` holds, then `HostRamified` holds. Thus the theorem has one explicit hypothesis, a proof $h_I:\texttt{HostInertia}$, and conclusion `HostRamified`.

Proof outline. To prove `HostRamified`, introduce $e,q,d:\mathbb N$, a proof $1\le e$, a proof of `HostHyp q d`, a number field $L$, $\zeta,a,b:L$, a proof of `IsLayer (e+2) q d ζ a b`, a prime $p$, and a prime ideal $P$ of $\mathcal O_{\operatorname{hostE}(\zeta,a,b)}$ lying over $p$. The goal is the equivalence

$$
\bigl(\exists \sigma\ne 1,\ \sigma \text{ fixes }P\bigr)
\Longleftrightarrow
p=2\ \text{or}\ p=q\ \text{or}\ p=d,
$$

where “fixes $P$” means $\sigma\cdot x-x\in P$ for every algebraic integer $x$ in the ring of integers.

- For the forward implication, suppose $\sigma\ne1$ fixes $P$. If $p\ne2,q,d$, then `hostFrob_of` applied to `hostGalois` and `hostGalSpec` gives `HostFrob` at this prime. The last component of `HostFrob` says that the only automorphism fixing $P$ is the identity, contradiction.
- Conversely, if $p=2$, use bijectivity of `galE` from `hostGalois` to choose $\sigma$ with
  

$$
\operatorname{galE}(\sigma)=((1,1),\operatorname{hcl}(e,u_5(e+2))).
$$

  This element is nontrivial: otherwise its second component would be $1$, but `HostGroup` gives $\operatorname{orderOf}(\operatorname{hcl}(e,u_5(e+2)))=2^e$, and $1\le e$ makes this order at least $2$. Hence D2 gives $\sigma\ne1$. The first clause of `HostInertia` for primes over $2$ then shows that $\sigma$ fixes $P$.
- If $p=q$, choose $\sigma$ with $\operatorname{galE}(\sigma)=\operatorname{sg} e=((-1,1),1)$. This is not the identity, so D2 gives $\sigma\ne1$. The second clause of `HostInertia`, for primes over $q$, shows that $\sigma$ fixes $P$.
- If $p=d$, choose $\sigma$ with $\operatorname{galE}(\sigma)=((1,-1),1)$. Again $\sigma\ne1$, and the third clause of `HostInertia`, for primes over $d$, shows that $\sigma$ fixes $P$.

## D5. `Formalism.FrobeniusOrbits.hostPartner`

The theorem asserts `HostPartner` with no additional hypotheses. Concretely, for every $e:\mathbb N$ and every $\tau\in\Psi(e)$, the map

$$
g\longmapsto \operatorname{cc}(e)\,g\,\tau
$$

is a bijection from the complement of $\Psi(e)$ in `GG e` onto $\Psi(e)$.

Proof: fix $e$ and $\tau\in\Psi(e)$. By `mem_Psi_iff`, the second $G_0$-coordinate of $\tau$ is $1$. If $g\notin\Psi(e)$, then its second $G_0$-coordinate is not $1$, hence by D3 it is $-1$. Since `cc e` has second $G_0$-coordinate $-1$, the product $\operatorname{cc}(e)g\tau$ has second coordinate $(-1)(-1)(1)=1$, so lies in $\Psi(e)$. Injectivity follows because left multiplication by $\operatorname{cc}(e)$ and right multiplication by $\tau$ are bijective. For surjectivity, given $t\in\Psi(e)$, the element

$$
g=\operatorname{cc}(e)^{-1}\,t\,\tau^{-1}
$$

has second $G_0$-coordinate $(-1)(1)(1)=-1$, so $g\notin\Psi(e)$, and $\operatorname{cc}(e)g\tau=t$ by group cancellation.

## D6. `Formalism.FrobeniusOrbits.Misc2.conjHom`

For a universe-polymorphic group $G$ with a group structure, and an explicit monoid homomorphism

$$
\chi:G\to^*\mathbb C^\times,
$$

`conjHom χ` is the monoid homomorphism

$$
G\to^*\mathbb C
$$

defined by

$$
(\operatorname{conjHom}\chi)(g)=\overline{\chi(g)},
$$

where $\chi(g)\in\mathbb C^\times$ is viewed as a complex number. Formally it is the composite of $\chi$, the inclusion $\mathbb C^\times\hookrightarrow\mathbb C$, and complex conjugation.

## D7. `Formalism.FrobeniusOrbits.Misc2.twHom`

For $e:\mathbb N$ and an explicit monoid homomorphism $\chi:\texttt{GG e}\to^*\mathbb C^\times$, `twHom e χ` is the monoid homomorphism

$$
\texttt{GG e}\to^*\mathbb C
$$

defined by

$$
(\operatorname{twHom}e\,\chi)(g)
=
(\operatorname{chC}(e)(g):\mathbb C)\cdot
\overline{(\chi(g):\mathbb C)}.
$$

Equivalently, it is the pointwise product of the complex-valued homomorphism obtained from `chC e` with `conjHom χ`.

## D8. `Formalism.FrobeniusOrbits.Misc2.chC_apply`

For every $e:\mathbb N$ and every $g:\texttt{GG e}$,

$$
\bigl(\operatorname{chC}(e)(g):\mathbb C\bigr)
=
\bigl((g.1.2:\mathbb Z^\times):\mathbb Z\bigr):\mathbb C.
$$

Here $g.1\in G_0=\mathbb Z^\times\times\mathbb Z^\times$, so $g.1.2$ is its second $\mathbb Z^\times$-coordinate. The equality holds by definition of `chC`, so the proof is reflexivity.

## D9. `Formalism.FrobeniusOrbits.Misc2.conjHom_eq_one_iff`

Let $G$ be a universe-polymorphic group and $\chi:G\to^*\mathbb C^\times$. Then

$$
\operatorname{conjHom}\chi=1
\quad\Longleftrightarrow\quad
\chi=1,
$$

where the first $1$ is the trivial monoid homomorphism $G\to^*\mathbb C$, and the second $1$ is the trivial character $G\to^*\mathbb C^\times$.

Proof: if $\operatorname{conjHom}\chi=1$, evaluate at an arbitrary $g$ to get $\overline{\chi(g)}=1$. Applying complex conjugation again gives $\chi(g)=1$. Since this holds for all $g$, $\chi=1$. Conversely, if $\chi=1$, then $\operatorname{conjHom}\chi(g)=\overline 1=1$ for all $g$, so $\operatorname{conjHom}\chi=1$.

## D10. `Formalism.FrobeniusOrbits.Misc2.int_units_sq_C`

For every $x\in\mathbb Z^\times$,

$$
\bigl((x:\mathbb Z):\mathbb C\bigr)\cdot
\bigl((x:\mathbb Z):\mathbb C\bigr)=1.
$$

The proof uses `Int.units_eq_one_or` to split into $x=1$ and $x=-1$, and simplifies both cases.

## D11. `Formalism.FrobeniusOrbits.Misc2.twHom_eq_one_iff`

For every $e:\mathbb N$ and every character $\chi:\texttt{GG e}\to^*\mathbb C^\times$,

$$
\operatorname{twHom}(e,\chi)=1
\quad\Longleftrightarrow\quad
\chi=\operatorname{chC}(e).
$$

Proof: suppose first that $\operatorname{twHom}(e,\chi)=1$. Evaluating at $g:\texttt{GG e}$, and writing

$$
a=\bigl((g.1.2:\mathbb Z^\times):\mathbb Z\bigr):\mathbb C,
$$

D8 says the first factor of $\operatorname{twHom}(e,\chi)(g)$ is $a$. Thus

$$
a\,\overline{\chi(g)}=1.
$$

Multiplying by $a$ and using D10, $a^2=1$, gives $\overline{\chi(g)}=a$. Applying complex conjugation gives $\chi(g)=a$, hence $\chi(g)=\operatorname{chC}(e)(g)$. Therefore $\chi=\operatorname{chC}(e)$. Conversely, if $\chi=\operatorname{chC}(e)$, then for each $g$,

$$
\operatorname{twHom}(e,\chi)(g)=a\overline a=a^2=1
$$

by D10, so $\operatorname{twHom}(e,\chi)=1$.

## D12. `Formalism.FrobeniusOrbits.Misc2.chC_ne_one`

For every $e:\mathbb N$,

$$
\operatorname{chC}(e)\ne 1
$$

as monoid homomorphisms $\texttt{GG e}\to^*\mathbb C^\times$.

Proof: evaluate at $\operatorname{cc}(e)$. Its first component is $c_0=(-1,-1)$, so its second $G_0$-coordinate is $-1$. By D8, if `chC e` were trivial, then the complex number corresponding to $-1$ would equal $1$, a contradiction.

## D13. `Formalism.FrobeniusOrbits.Misc2.card_extended_galois_group`

Let $e:\mathbb N$ and assume a `Fintype` instance for `GG e`. Then

$$
(\operatorname{Fintype.card}(\texttt{GG e}):\mathbb C)=2^{e+2}.
$$

Proof: rewrite `Fintype.card` as `Nat.card` using `Nat.card_eq_fintype_card`, then use the first conjunct of `hostGroup e`, which states

$$
\operatorname{Nat.card}(\texttt{GG e})=2^{e+2}.
$$

Finally push the natural-number cast through the power.

## D14. `Formalism.FrobeniusOrbits.hostCharSum`

The theorem asserts `HostCharSum` with no hypotheses. Its proof is classical and has two parts.

For the first part, fix $e:\mathbb N$ and a character $\chi:\texttt{GG e}\to^*\mathbb C^\times$. The proof establishes the pointwise identity

$$
2\cdot \mathbf 1_{g\notin\Psi(e)}\,
\overline{\chi(g)}
=
(\operatorname{conjHom}\chi)(g)
-
(\operatorname{twHom}(e,\chi))(g)
$$

for every $g:\texttt{GG e}$, where the left side is $2\overline{\chi(g)}$ when $g\notin\Psi(e)$ and $0$ otherwise. Summing over all $g$ gives

$$
2\sum_{g\notin\Psi(e)}\overline{\chi(g)}
=
\sum_g(\operatorname{conjHom}\chi)(g)
-
\sum_g(\operatorname{twHom}(e,\chi))(g).
$$

By character orthogonality (`sum_hom_units`), a sum of values of a complex-valued character over the finite group is the group cardinality if the character is trivial and $0$ otherwise. D9 identifies triviality of `conjHom χ` with $\chi=1$, and D11 identifies triviality of `twHom(e,χ)` with $\chi=\operatorname{chC}(e)$. D13 gives the group cardinality $2^{e+2}$, and D12 shows the two triviality conditions cannot both hold. Dividing by $2$ yields

$$
\sum_{g\notin\Psi(e)}\overline{\chi(g)}
=
\begin{cases}
2^{e+1}, & \chi=1,\\
-2^{e+1}, & \chi=\operatorname{chC}(e),\\
0, & \text{otherwise}.
\end{cases}
$$

For the second part, fix $g:\texttt{GG e}$. The two coordinates of $g.1\in\mathbb Z^\times\times\mathbb Z^\times$ are each $\pm1$. A case split on these two signs, using the definitions of `chD` and `chQ` (namely `chD` is the second coordinate and `chQ` is the first coordinate), verifies the integer identity

$$
4\cdot \mathbf 1_{g.1=(1,-1)}
=
\bigl(1-\operatorname{chD}(e)(g)\bigr)
\bigl(1+\operatorname{chQ}(e)(g)\bigr).
$$

The left side is $4$ exactly in the case $(1,-1)$, and $0$ in the other three sign cases; the right side has the same values.
