---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/MemFIffReal.lean"
declarations: ["Formalism.L2.Host.realPl", "Formalism.L2.Host.RealPlBij"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f61a849978e7e01725bc43d216e07a3789a6e8575b44da5a3b0a5c056856cb13", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 28, "undecided": 20, "verified": 2, "wrong": 6}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.L2.Host`. It opens `NumberField`, `IsDedekindDomain`, `Formalism.BasicNotions`, and `Formalism.FrobeniusOrbits`.

Throughout, $R$ denotes an element of `Ranks`, $H$ denotes an element of `Host R`, and $D$ denotes an element of `D7`. The types `Host R` and `D7` lie in `Type 1`. The structures `Frame H` and `HostTied D` lie in `Type`. All definitions in the module are noncomputable. No additional ambient assumptions are introduced beyond those in each declaration.

For readability, for a host $H$ write
- $E_H$ for $H.E$,
- $F_H$ for $H.F$,
- $K_H$ for $H.K$,
- $\mathrm{EQ}_H$ for $H.EQ$,
- $\mathrm{FQ}_H$ for $H.FQ$,
- $d_H$ for $H.d$,
- $\mathrm{conj}_H$ for $H.conj$,
- $\mathrm{emb}_H(g,x)$ for $H.emb\,g\,x$,
- $s_H$ for $H.sqrtMinusD$,
- $\mathrm{galE}_H(\sigma)$ for $H.galE\,\sigma$,
- $\mathrm{ActsAs}_H(s,g)$ for $H.ActsAs\,s\,g$.

Let $Qb$ denote `Formalism.L2.Host.Qb`, the algebraic closure of $\mathbb Q$, and let $\mathrm{Fld}$ denote an intermediate field of $Qb$ over $\mathbb Q$. For a frame $T$ over $H$, write $j_T$ for its first field, $\iota_T$ for its second field, $\mathrm{iso}_T$ for its associated equivalence, $\mathrm{carry}_T$ for its carry map, and $sQ_T$ for its action map.

In the `Frame` namespace, $R$ and $H$ are implicit variables and $T$ is explicit. In the `HostTied` namespace, $D$ is implicit and $T$ is explicit.

## D1. `Formalism.L2.Host.Frame`

For an implicit $R$ and an explicit $H$, the structure `Frame H` consists of three fields, in order:

1. $j_T : E_H \to_{\mathbb Q} Qb$, a $\mathbb Q$-algebra homomorphism.
2. $\iota_T : Qb \to \mathbb C$, a ring homomorphism.
3. A proof that for every $x\in E_H$,
   

$$
\iota_T(j_T(x)) = H.\varphi_0(x).
$$

## D2. `Formalism.L2.Host.Frame.range`

For implicit $R$, implicit $H$, and explicit $T$, the field range of $j_T$ equals $\mathrm{EQ}_H$:

$$
\operatorname{fieldRange}(j_T) = \mathrm{EQ}_H .
$$

The proof is exactly `Formalism.HC.HostRaw.range_eq` applied to $j_T$.

## D3. `Formalism.L2.Host.Frame.iso`

For implicit $R$, implicit $H$, and explicit $T$, the definition `T.iso` is a $\mathbb Q$-algebra equivalence

$$
E_H \simeq_{\mathbb Q} \mathrm{EQ}_H,
$$

defined as $H.jOf(j_T)$.

## D4. `Formalism.L2.Host.Frame.iso_coe`

For implicit $R$, implicit $H$, explicit $T$, and $x\in E_H$, the underlying element of $Qb$ represented by $\mathrm{iso}_T(x)$ is

$$
(\mathrm{iso}_T(x) : Qb) = j_T(x).
$$

The proof is by reflexivity.

## D5. `Formalism.L2.Host.Frame.galOf`

For implicit $R$, implicit $H$, and explicit $T$, the fixing subgroup of the field range of $j_T$ equals the fixing subgroup of $\mathrm{EQ}_H$:

$$
\operatorname{fixingSubgroup}\bigl(\operatorname{fieldRange}(j_T)\bigr)
= \operatorname{GalOf}(\mathrm{EQ}_H).
$$

The proof rewrites using D2.

## D6. `Formalism.L2.Host.Frame.mem_F`

For implicit $R$, implicit $H$, explicit $T$, and $x\in E_H$,

$$
x\in F_H \iff j_T(x)\in \mathrm{FQ}_H.
$$

The proof is `Formalism.HC.HostRaw.mem_F_iff` applied to $j_T$ and $x$.

## D7. `Formalism.L2.Host.Frame.mem_K`

For implicit $R$, implicit $H$, explicit $T$, and $x\in E_H$,

$$
x\in K_H \iff j_T(x)\in \mathrm{KQ}(d_H).
$$

The proof is `Formalism.HC.HostRaw.mem_K_iff` applied to $j_T$ and $x$.

## D8. `Formalism.L2.Host.Frame.conj`

For implicit $R$, implicit $H$, explicit $T$, and $x\in E_H$,

$$
\iota_T\bigl(j_T(\mathrm{conj}_H(x))\bigr)
= \overline{\iota_T(j_T(x))},
$$

where the bar denotes complex conjugation. The proof applies `Formalism.HC.HostAx.conjE_apply` to the composite ring homomorphism $\iota_T\circ j_T$.

## D9. `Formalism.L2.Host.Frame.mem_F_iff_real`

For implicit $R$, implicit $H$, explicit $T$, and $x\in E_H$,

$$
x\in F_H
\iff
\overline{\iota_T(j_T(x))} = \iota_T(j_T(x)).
$$

The proof uses D8 and `Formalism.HC.HostAx.conjE_mem_hostF_iff`. The forward implication applies the composite map; the reverse implication uses injectivity of $j_T$ and $\iota_T$.

## D10. `Formalism.L2.Host.Frame.sqrtMinusD`

For implicit $R$, implicit $H$, and explicit $T$,

$$
\iota_T\bigl(j_T(s_H)\bigr)
= \mathrm i \sqrt{d_H},
$$

where $\sqrt{d_H}$ is the real square root cast into $\mathbb C$. The proof rewrites using the frame condition and then applies $H.\varphi_0\in H.cmType$, using that $s_H=H.sqd$.

## D11. `Formalism.L2.Host.Frame.carry`

For implicit $R$, implicit $H$, explicit $T$, and an automorphism $\sigma\in \operatorname{Gal}(E_H/\mathbb Q)$, the definition $\mathrm{carry}_T(\sigma)$ is the $\mathbb Q$-algebra homomorphism

$$
\mathrm{EQ}_H \to_{\mathbb Q} Qb
$$

given by

$$
x \mapsto j_T\bigl(\sigma(\mathrm{iso}_T^{-1}(x))\bigr).
$$

Equivalently, it is obtained by transporting the action of $\sigma$ through $\mathrm{iso}_T$.

## D12. `Formalism.L2.Host.Frame.carry_iso`

For implicit $R$, implicit $H$, explicit $T$, $\sigma\in \operatorname{Gal}(E_H/\mathbb Q)$, and $x\in E_H$,

$$
\mathrm{carry}_T(\sigma)\bigl(\mathrm{iso}_T(x)\bigr)
= j_T(\sigma(x)).
$$

The proof is by simplification of the definition of `carry`.

## D13. `Formalism.L2.Host.Frame.galE_acts`

For implicit $R$, implicit $H$, explicit $T$, and $\sigma\in \operatorname{Gal}(E_H/\mathbb Q)$,

$$
\mathrm{ActsAs}_H\bigl(\mathrm{carry}_T(\sigma),\ \mathrm{galE}_H(\sigma)\bigr).
$$

The proof is exactly `Formalism.HC.HostRaw.actsAs_gal` applied to $j_T$ and $\sigma$.

## D14. `Formalism.L2.Host.Frame.sQ`

For implicit $R$, implicit $H$, explicit $T$, and $g\in R.GG$, the definition $sQ_T(g)$ is the $\mathbb Q$-algebra homomorphism

$$
\mathrm{EQ}_H \to_{\mathbb Q} Qb
$$

defined by

$$
sQ_T(g) = \mathrm{carry}_T\bigl(H.\mathrm{sigmaOf}(g)\bigr).
$$

Since $H.\mathrm{sigmaOf}(g)=H.gal^{-1}(g)$, this is the action corresponding to $g$.

## D15. `Formalism.L2.Host.Frame.sQ_acts`

For implicit $R$, implicit $H$, explicit $T$, and $g\in R.GG$,

$$
\mathrm{ActsAs}_H\bigl(sQ_T(g),\, g\bigr).
$$

The proof applies D13 to $H.\mathrm{sigmaOf}(g)$, then uses that $H.galE(H.\mathrm{sigmaOf}(g))=g$.

## D16. `Formalism.L2.Host.Frame.sQ_injective`

For implicit $R$, implicit $H$, and explicit $T$, the map

$$
sQ_T : R.GG \to \operatorname{Hom}_{\mathbb Q}(\mathrm{EQ}_H,Qb)
$$

is injective. The proof assumes $sQ_T(g)=sQ_T(g')$, uses D15 for both, applies injectivity of $j_T$ to obtain $H.gal^{-1}(g)=H.gal^{-1}(g')$, and then uses injectivity of $H.gal^{-1}$ to conclude $g=g'$.

## D17. `Formalism.L2.Host.Frame.label`

For implicit $R$, implicit $H$, explicit $T$, and any $\mathbb Q$-algebra homomorphism

$$
s:\mathrm{EQ}_H\to_{\mathbb Q}Qb,
$$

there exists a unique $g\in R.GG$ such that

$$
\mathrm{ActsAs}_H(s,g).
$$

The proof forms $f'=s\circ \mathrm{iso}_T$, then uses $H.jOf(f')$ and $\mathrm{iso}_T$ to construct an automorphism $\sigma$ of $E_H$ with $\mathrm{carry}_T(\sigma)=s$. Existence follows from D13 applied to $\sigma$; uniqueness follows from `Formalism.HC.HostRaw.ActsAs.label_unique`.

## D18. `Formalism.L2.Host.Frame.emb_eq`

For implicit $R$, implicit $H$, explicit $T$, $g\in R.GG$, and $x\in E_H$,

$$
\mathrm{emb}_H(g,x)
= \iota_T\bigl(sQ_T(g)(\mathrm{iso}_T(x))\bigr).
$$

The proof unfolds $sQ_T$, uses D12, and then uses the frame condition involving $H.\varphi_0$.

## D19. `Formalism.L2.Host.Frame.emb_eq_of_acts`

For implicit $R$, implicit $H$, explicit $T$, implicit $g\in R.GG$, implicit

$$
s:\mathrm{EQ}_H\to_{\mathbb Q}Qb,
$$

and a hypothesis $hs:\mathrm{ActsAs}_H(s,g)$, for every $x\in E_H$,

$$
\mathrm{emb}_H(g,x)
= \iota_T\bigl(s(\mathrm{iso}_T(x))\bigr).
$$

The proof applies the definition of $\mathrm{ActsAs}_H$ to $j_T$ and $x$, obtaining

$$
s(\mathrm{iso}_T(x)) = j_T(H.gal^{-1}(g)(x)),
$$

and then uses the frame condition.

## D20. `Formalism.L2.Host.Frame.sQ_sqrt_d`

For implicit $R$, implicit $H$, explicit $T$, $g\in R.GG$, $x\in \mathrm{EQ}_H$, and a hypothesis that the underlying element of $x$ in $Qb$ satisfies

$$
x^2 = -d_H,
$$

one has

$$
sQ_T(g)(x)
= \bigl((g_{1,2}:\mathbb Z^\times):\mathbb Qb\bigr)\cdot x,
$$

where $g_{1,2}$ is the second integer-unit component of the first factor of $g$. The proof applies D15 and `Formalism.HC.HostRaw.ActsAs.sqrt_d`.

## D21. `Formalism.L2.Host.Frame.exists`

For implicit $R$ and explicit $H$, there exists a frame over $H$:

$$
\operatorname{Nonempty}(\mathrm{Frame}(H)).
$$

The proof chooses a $\mathbb Q$-algebra embedding $j:E_H\to_{\mathbb Q}Qb$ using `IsAlgClosed.lift`. It then puts the induced $E_H$-algebra structure on $Qb$ and the algebra structure on $\mathbb C$ induced by $H.\varphi_0$. Since $Qb$ is algebraic over $\mathbb Q$, it shows $E_H$ is algebraic over $Qb$, and chooses an $E_H$-algebra homomorphism $\iota:Qb\to\mathbb C$ using `IsAlgClosed.lift`. The required commutation condition follows from the commutativity of $\iota$ with the algebra structure.

## D22. `Formalism.L2.Host.realPl`

For implicit $R$, explicit $H$, and $g\in R.Psi$, the definition `realPl H g` is the infinite place of $F_H$ defined by

$$
\operatorname{InfinitePlace.mk}\bigl(\mathrm{emb}_H(g)\circ \iota_{F_H}\bigr),
$$

where $\iota_{F_H}$ is the inclusion of $F_H$ into $E_H$. In words, it is the place of the real subfield obtained by restricting the embedding $\mathrm{emb}_H(g)$ to $F_H$.

## D23. `Formalism.L2.Host.RealPlBij`

For implicit $R$ and explicit $H$, the definition `RealPlBij H` is the proposition that the map

$$
\mathrm{realPl}_H : R.Psi \to \operatorname{InfinitePlace}(F_H)
$$

is bijective.

## D24. `Formalism.L2.Host.HostTied`

For explicit $D$, the structure `HostTied D` consists of three fields, in order:

1. $fr:\mathrm{Frame}(D.host)$.
2. $jLL : D.what_2.LL \to Qb$, a ring homomorphism.
3. A proof that for every $y\in D.what_2.LL$,
   

$$
fr.\iota(jLL(y)) = D.what_2.embLL(y).
$$

## D25. `Formalism.L2.Host.HostTied.embE`

For implicit $D$, explicit $T$, and $x\in D.host.E$,

$$
T.jLL\bigl(D.embE(x)\bigr) = T.fr.j(x).
$$

The proof applies injectivity of $T.fr.\iota$. Using the third field of `HostTied` at $y=D.embE(x)$, the left side becomes $D.what_2.embLL(D.embE(x))$, which by `D.embE_φ₀` equals $D.host.\varphi_0(x)$. The frame condition for $T.fr$ gives the same value for $T.fr.\iota(T.fr.j(x))$. Injectivity of $T.fr.\iota$ yields the equality.

## D26. `Formalism.L2.Host.HostTied.LLQ`

For implicit $D$ and explicit $T$, the definition `T.LLQ` is the intermediate field of $Qb$ over $\mathbb Q$ given by the field range of the ring homomorphism $jLL$, regarded as a $\mathbb Q$-algebra homomorphism:

$$
T.LLQ = \operatorname{fieldRange}(jLL_{\mathbb Q}).
$$

## D27. `Formalism.L2.Host.HostTied.EQ_le_LLQ`

For implicit $D$ and explicit $T$,

$$
\mathrm{EQ}_{D.host} \le T.LLQ.
$$

The proof takes $y\in \mathrm{EQ}_{D.host}$. By D2 applied to $T.fr$, $y$ lies in the field range of $T.fr.j$, so $y=T.fr.j(x)$ for some $x\in D.host.E$. By D25, $T.fr.j(x)=T.jLL(D.embE(x))$, so $y$ lies in the field range of $jLL$, which is $T.LLQ$.

## D28. `Formalism.L2.Host.HostTied.exists`

For explicit $D$, there exists a `HostTied D`:

$$
\operatorname{Nonempty}(\mathrm{HostTied}(D)).
$$

The proof chooses a $\mathbb Q$-algebra embedding $jLL:D.what_2.LL\to_{\mathbb Q}Qb$ using `IsAlgClosed.lift`, and uses it to put an algebra structure on $Qb$. It puts the algebra structure on $\mathbb C$ induced by $D.what_2.embLL$. Since $Qb$ is algebraic over $\mathbb Q$, it shows $D.what_2.LL$ is algebraic over $Qb$, and chooses an algebra homomorphism $\iota:Qb\to\mathbb C$ over $D.what_2.LL$. It defines

$$
j:D.host.E \to_{\mathbb Q} Qb
$$

as the composite of $jLL$ with $D.embE$, viewed as a $\mathbb Q$-algebra homomorphism. The frame condition follows from `D.embE_φ₀`. The resulting `HostTied` uses this frame, the chosen $jLL$, and the commutation property of $\iota$.
