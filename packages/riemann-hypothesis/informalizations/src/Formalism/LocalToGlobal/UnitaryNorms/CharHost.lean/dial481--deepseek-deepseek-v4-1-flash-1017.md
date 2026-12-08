---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/CharHost.lean"
declarations: ["Formalism.L2.Host.OverP", "Formalism.L2.Host.psiFintype", "Formalism.L2.Host.embPsi", "Formalism.L2.Host.IsClsF", "Formalism.L2.Host.IsEtaT", "Formalism.L2.Host.etaAlg", "Formalism.L2.Host.IsEtaAlg", "Formalism.L2.Host.EtaTExists", "Formalism.L2.Host.IsChiPsi", "Formalism.L2.Host.PiBar", "Formalism.L2.Host.PiBar.Div", "Formalism.L2.Host.Omg", "Formalism.L2.Host.IsMu0", "Formalism.L2.Host.Mu0Exists", "Formalism.L2.Host.IsDelta", "Formalism.L2.Host.DeltaExists", "Formalism.L2.Host.IsPsi"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "197fd3b13cbdb7eb97f49c35dee7d34e01699378e7397c922bcef7cd297cfb4f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 1, "verified": 17, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.L2.Host`. It opens the namespaces `NumberField`, `IsDedekindDomain`, `Neutral.B1`, `ReciprocityTheory.Neutral.Bridge.HCFR`, and inside the main namespace also `Formalism.BasicNotions` and `Formalism.FrobeniusOrbits`.

Throughout, $R$ is a `Formalism.BasicNotions.Ranks`, and $H$ is a `Formalism.BasicNotions.Host R`. Initially $H$ is an explicit section parameter; from D13 onward it is implicit. In D11, $H$ is independently made implicit. For every field $L$, $\mathcal O_L$ denotes its ring of integers and $\operatorname{HeightOneSpectrum}(\mathcal O_L)$ denotes the finite places of $L$. We write $L^\times$ for the units of $L$, and $\mathbb C^\times$ for the nonzero complex numbers. The notation `HChar L` refers to the subtype of continuous characters from the ideles of $L$ to $\mathbb C^\times$ that are trivial on the diagonal units, as defined in the reference material. Also $H.E$ is the number field carried by the host, $H.F$ is the maximal real subfield of $H.E$, and $H.K$ is the intermediate field $\mathbb Q(\sqrt{-d})$ associated to the host. The map $H.g : \mathrm{Fin}\,2 \to \mathbb N$ is the two-element indexing of distinguished primes.

All structures declared with codomain `Prop` are proposition-valued structures. The structures `PiBar` and `Omg` are data-carrying types. The definitions `etaAlg` and `embPsi` return complex numbers and complex embeddings respectively; the remaining declarations listed below return propositions, except the instance in D2 and the structures already noted.

## D1. `Formalism.L2.Host.OverP`

For an implicit `R : Formalism.BasicNotions.Ranks`, an explicit host $H : \mathrm{Host}(R)$, an explicit natural number $p$, and an explicit finite place $v$ of $H.E$, this defines the proposition

$$
\operatorname{OverP}(H,p,v) :\iff (p:\mathcal O_{H.E}) \in v.\mathrm{asIdeal}.
$$

Thus $p$, viewed as an element of the ring of integers of $H.E$, lies in the prime ideal corresponding to $v$.

## D2. `Formalism.L2.Host.psiFintype`

For each explicit frame $\varphi$, this is an instance giving a `Fintype` structure on the subgroup $\varphi.\mathrm{Psi}$ of $\varphi.GG$. The proof is the canonical construction converting an existing finite-type instance for $\varphi.\mathrm{Psi}$ into a `Fintype`; it uses only that finiteness, via the standard `Fintype.ofFinite` construction.

## D3. `Formalism.L2.Host.embPsi`

For implicit $R$, explicit $H$, and an explicit element $g$ of the subgroup $R.\mathrm{Psi}$, this defines a ring homomorphism

$$
\operatorname{embPsi}(H,g): H.E \to \mathbb C.
$$

It is obtained by applying the host embedding $H.\mathrm{emb}$ to $g$, after coercing $g$ from $R.\mathrm{Psi}$ to $R.GG$.

## D4. `Formalism.L2.Host.IsClsF`

This is a proposition-valued structure on an explicit character $\xi : \mathrm{HChar}(H.E)$, for implicit $R$ and explicit $H$. Its fields, in order, are:

1. `unitary`: $\xi$ is unitary.
2. `unr`: for every finite place $v$ of $H.E$, $\xi$ is unramified at $v$.
3. `inf`: for every unit $k\in (H.E)^\times$, the infinite-part character value $\xi.\mathrm{inf}(k)$ is $1\in\mathbb C^\times$.
4. `triv`: $\xi$ is trivial on $H.F$, i.e. $\xi.\mathrm{TrivOn}(H.F)$.

## D5. `Formalism.L2.Host.IsEtaT`

This is a proposition-valued structure on an explicit character $\chi : \mathrm{HChar}(H.E)$, for implicit $R$ and explicit $H$. Its fields, in order, are:

1. `unitary`: $\chi$ is unitary.
2. `unr`: for every finite place $v$ of $H.E$, $\chi$ is unramified at $v$.
3. `res`: $\chi.\mathrm{ResEta}(H.F)$, meaning that its finite and infinite restrictions to $H.F$ agree with the eta character data.
4. `inf`: $\chi.\mathrm{HasInf}(\operatorname{embPsi}(H), 1)$, where the index set is $R.\mathrm{Psi}$ and the integer-valued function is the constant function $1$. Thus the infinite part of $\chi$ is represented by the product over the embeddings $\operatorname{embPsi}(H,g)$, each taken to the first power.

## D6. `Formalism.L2.Host.etaAlg`

For an explicit character $\chi : \mathrm{HChar}(H.E)$ and an explicit finite place $v$ of $H.E$, this defines the complex number

$$
\operatorname{etaAlg}(\chi,v) = \chi.\mathrm{valTw}(1/2,v).
$$

So it is the twisted value of $\chi$ at the finite place $v$, with twisting parameter $1/2$.

## D7. `Formalism.L2.Host.IsEtaAlg`

For an explicit character $\chi_a : \mathrm{HChar}(H.E)$, this is the proposition asserting that there exists a character $\chi : \mathrm{HChar}(H.E)$ such that:

1. $\chi$ satisfies `IsEtaT H`;
2. $\chi$ is a unitary norm of $\chi_a$ with parameter $1/2$, i.e.
   

$$
\chi.\mathrm{IsUnitaryNormOf}(\chi_a,1/2).
$$

   Concretely, this means $\chi$ is unitary and there exists a character $\nu$ satisfying $\nu.\mathrm{IsAbsPow}(1/2)$ and $\chi_a = \chi \nu$.

## D8. `Formalism.L2.Host.EtaTExists`

For explicit $H$, this is the proposition

$$
\exists \chi : \mathrm{HChar}(H.E),\; \mathrm{IsEtaT}(H,\chi).
$$

Thus there exists at least one eta-type character satisfying D5.

## D9. `Formalism.L2.Host.IsChiPsi`

This is a proposition-valued structure on an explicit character $\chi : \mathrm{HChar}(H.E)$, for implicit $R$ and explicit $H$. Its fields, in order, are:

1. `unitary`: $\chi$ is unitary.
2. `unr`: for every finite place $v$ of $H.E$, $\chi$ is unramified at $v$.
3. `triv`: $\chi$ is trivial on $H.F$.
4. `inf`: $\chi.\mathrm{HasInf}(\operatorname{embPsi}(H), 2)$, where the index set is $R.\mathrm{Psi}$ and the integer-valued function is the constant function $2$. Thus the infinite part is the product of the embeddings $\operatorname{embPsi}(H,g)$ each to the second power.

## D10. `Formalism.L2.Host.PiBar`

For implicit $R$ and explicit $H$, this is a data structure in `Type`. It has the following fields, in order:

1. `pb`: a function assigning to each $k:\mathrm{Fin}\,2$ a finite place of $H.K$, i.e.
   

$$
\mathrm{pb} : \mathrm{Fin}\,2 \to \operatorname{HeightOneSpectrum}(\mathcal O_{H.K}).
$$

2. `pb_over`: for every $k:\mathrm{Fin}\,2$, the integer $H.g(k)$, viewed as an element of $\mathcal O_{H.K}$, belongs to the prime ideal $(\mathrm{pb}(k)).\mathrm{asIdeal}$.

## D11. `Formalism.L2.Host.PiBar.Div`

For implicit $R$ and implicit $H$, an explicit `PiBar` element $P$, an explicit index $k:\mathrm{Fin}\,2$, and an explicit finite place $w$ of $H.E$, this defines the proposition

$$
P.\mathrm{Div}(k,w) :\iff w.\mathrm{under}(\mathcal O_{H.K}) = P.\mathrm{pb}(k).
$$

Thus $P.\mathrm{pb}(k)$ is the prime of $\mathcal O_{H.K}$ lying under the prime $w$ of $\mathcal O_{H.E}$.

## D12. `Formalism.L2.Host.Omg`

For implicit $R$ and explicit $H$, this is a data structure in `Type`. Its fields, in order, are:

1. `om`: for every $k:\mathrm{Fin}\,2$, a multiplicative character
   

$$
\mathrm{om}(k) : (\mathbb Z/H.g(k)\mathbb Z)^\times \to \mathbb C^\times.
$$

2. `gen`: for every $k:\mathrm{Fin}\,2$, the map $\mathrm{om}(k)$ is injective.

The field name `gen` does not assert surjectivity; it asserts exactly injectivity of each character $\mathrm{om}(k)$.

## D13. `Formalism.L2.Host.IsMu0`

Now $H$ is implicit. This is a proposition-valued structure with parameters:

- implicit $R$;
- implicit $H:\mathrm{Host}(R)$;
- explicit $P:\mathrm{PiBar}(H)$;
- explicit $W:\mathrm{Omg}(H)$;
- explicit $e:R.\mathrm{Psi}\to\mathbb Q$;
- explicit $j:\mathbb N$;
- explicit $\chi:\mathrm{HChar}(H.E)$.

Its fields, in order, are:

1. `unitary`: $\chi$ is unitary.
2. `triv`: $\chi$ is trivial on $H.F$.
3. `inf`: $\chi.\mathrm{HasInfQ}(\operatorname{embPsi}(H), -e)$, where $-e$ is the rational-valued function $g\mapsto -e(g)$ on $R.\mathrm{Psi}$. Thus the infinite part of $\chi$ is a rational exponent representation with exponents $-e(g)$.
4. `unr`: for every finite place $v$ of $H.E$, if for both $k=0,1$ the prime $H.g(k)$ does not lie over $v$ in the sense of `OverP`, then $\chi$ is unramified at $v$. Equivalently, $\chi$ is unramified away from the two distinguished primes $H.g(0)$ and $H.g(1)$.
5. `tame`: for every finite place $v$, $\chi$ is tame at $v$.
6. `atg`: for every $k:\mathrm{Fin}\,2$, every finite place $w$ of $H.E$, if $P.\mathrm{Div}(k,w)$, then for every natural number $a$ with $a$ coprime to $H.g(k)$, and every unit $x\in (H.E)^\times$, if $x$ equals $a$ as an element of $H.E$, then
   

$$
\chi.\mathrm{locK}(w,x)
   =
   \left(W.\mathrm{om}(k)(\overline a)^{2(j+1)}\right)^{-1},
$$

   where $\overline a$ is the unit of $(\mathbb Z/H.g(k)\mathbb Z)^\times$ represented by $a$.

## D14. `Formalism.L2.Host.Mu0Exists`

For implicit $H$ and explicit $P:\mathrm{PiBar}(H)$, $W:\mathrm{Omg}(H)$, $e:R.\mathrm{Psi}\to\mathbb Q$, and $j:\mathbb N$, this is the proposition

$$
\exists \chi:\mathrm{HChar}(H.E),\; \mathrm{IsMu0}(P,W,e,j,\chi).
$$

Thus there exists a character satisfying D13 with the given data.

## D15. `Formalism.L2.Host.IsDelta`

For implicit $H$, this is a proposition-valued structure on an explicit natural number $p$ and an explicit character $\chi:\mathrm{HChar}(H.E)$. Its fields, in order, are:

1. `fin`: there exists a positive natural number $n$ such that $\chi.\mathrm{OrderDvd}(n)$, i.e. $\chi^n=1$. Thus $\chi$ has finite order.
2. `triv`: $\chi$ is trivial on $H.F$.
3. `tame`: for every finite place $v$, $\chi$ is tame at $v$.
4. `unr`: for every finite place $v$, if $p$ does not lie in $v$ in the sense of `OverP`, then $\chi$ is unramified at $v$.
5. `ine`: for every finite place $v$, if $p$ lies in $v$ in the sense of `OverP`, then for every natural number $n$,
   

$$
\bigl(\forall x\in ((H.E)_v)^\times,\; \mathrm{IsUnitAt}(v,x)\Rightarrow \chi.\mathrm{loc}(v,x)^n=1\bigr)
   \iff 15 \mid n.
$$

   Here $((H.E)_v)^\times$ is the unit group of the $v$-adic completion of $H.E$, and $\mathrm{IsUnitAt}(v,x)$ means that $x$ has valuation $1$.

## D16. `Formalism.L2.Host.DeltaExists`

For implicit $H$ and an explicit natural number $p$, this is the proposition

$$
\exists \chi:\mathrm{HChar}(H.E),\; \mathrm{IsDelta}(H,p,\chi).
$$

Thus there exists a character satisfying D15 for the given prime parameter $p$.

## D17. `Formalism.L2.Host.IsPsi`

For implicit $H$, this is a proposition-valued structure on an explicit natural number $l$, an explicit finite set $Q$ of finite places of $H.E$, and an explicit character $\chi:\mathrm{HChar}(H.E)$. Its fields, in order, are:

1. `ord`: there exists a natural number $a$ such that $\chi.\mathrm{OrderDvd}(l^a)$, i.e. $\chi^{l^a}=1$.
2. `triv`: $\chi$ is trivial on $H.F$.
3. `tame`: for every finite place $v$, $\chi$ is tame at $v$.
4. `ram`: for every finite place $v$, $\chi$ is unramified at $v$ if and only if $v\notin Q$. Thus $Q$ is exactly the ramification set of $\chi$.
5. `atl`: for every finite place $v$, if $l$ lies in $v$ in the sense of `OverP`, then for every unit $x\in ((H.E)_v)^\times$, $\chi.\mathrm{loc}(v,x)=1$.
6. `split`: for every $v\in Q$, the place $v$ is split in the sense of `IsSplitPl(H,v)`.

## D18. `Formalism.L2.Host.SplitsCompletely`

For implicit $H$ and an explicit finite set $Q$ of finite places of $H.E$, this defines the proposition that every place in $Q$ splits completely in the following precise sense. For every $v\in Q$, every prime natural number $p$, and every finite place $v'$ of $H.E$, if $p$ lies in both $v$ and $v'$ in the sense of `OverP`, then:

$$
\mathrm{absNorm}(v'.\mathrm{asIdeal})=p
\quad\text{and}\quad
(p:\mathcal O_{H.E}) \notin (v'.\mathrm{asIdeal})^2.
$$

Thus, for each $v\in Q$, every place $v'$ above the prime $p$ occurring in $v$ has residue degree $1$, and the prime $p$ is unramified at $v'$.
