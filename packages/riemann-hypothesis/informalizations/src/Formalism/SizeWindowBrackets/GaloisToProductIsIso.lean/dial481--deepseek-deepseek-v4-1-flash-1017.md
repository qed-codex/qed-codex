---
module: "src/Formalism/SizeWindowBrackets/GaloisToProductIsIso.lean"
declarations: ["Formalism.LFunctionChainParameters.LHost.hostN", "Formalism.LFunctionChainParameters.LHost.HA", "Formalism.LFunctionChainParameters.LHost.instFintypeHA", "Formalism.LFunctionChainParameters.LHost.instDecidableEqHA", "Formalism.LFunctionChainParameters.LHost.d_dvd_hostN", "Formalism.LFunctionChainParameters.LHost.q_dvd_hostN", "Formalism.LFunctionChainParameters.LHost.two_dvd_hostN"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "743ca1ea0a00e7a7ac7701bfc7906b7ec654ad2f3feedec4ce6a66ba39458e63", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 23, "verified": 7, "wrong": 3}
---

# Setting

All declarations are in the namespace `Formalism.LFunctionChainParameters.LHost`, inside a noncomputable section. The module opens `Finset`, `Formalism`, `Formalism.D5`, and `Formalism.LFunctionChainParameters.characterSumData`.

Write $E0$ for `Formalism.D5.E0`, namely $\mathbb Z/2\mathbb Z \times \mathbb Z/2\mathbb Z$. The notation $\operatorname{ordProj}[p]N$ and $\operatorname{ordCompl}[p]N$ denotes the $p$-primary projection of $N$ and its complementary divisor.

Throughout, $H$ denotes a type in `Type`, equipped with an additive commutative group structure and, when indicated, finite type and decidable equality structures. In D4 and D5, the modulus $N:\mathbb N$ and the type $H$ are implicit section variables. In D19–D22, $H$ is an explicit parameter. The type $HA(e)$ defined in D7 lies in `Type`. In D32, the field $L$ also lies in `Type`.

The module uses the structures and definitions `ArithData`, `HostFacts`, `primVal`, `ASK`, `MAIN`, `De`, `chC`, `sg`, `sgc0`, and `InPhi` from `Formalism.LFunctionChainParameters.characterSumData`, and the definitions `FrobeniusOrbits.HostHyp`, `FrobeniusOrbits.HGrp`, `FrobeniusOrbits.hcl`, `FrobeniusOrbits.GG`, `FrobeniusOrbits.galE`, and `FrobeniusOrbits.hostE` from the reference material.

---

## D1. `Formalism.LFunctionChainParameters.LHost.localUnits`

For natural numbers $N$ and $p$, `localUnits N p` is the subgroup of the unit group of $\mathbb Z/N\mathbb Z$ defined as the kernel of the unit reduction map induced by the divisor $\operatorname{ordCompl}[p]N$ of $N$. Thus

$$
\operatorname{localUnits}(N,p)
=
\ker\left(
(\mathbb Z/N\mathbb Z)^\times
\longrightarrow
(\mathbb Z/\operatorname{ordCompl}[p]N\mathbb Z)^\times
\right).
$$

Both $N$ and $p$ are explicit.

---

## D2. `Formalism.LFunctionChainParameters.LHost.IsFrobUnit`

For natural numbers $N,p$ and a unit $w$ of $\mathbb Z/N\mathbb Z$, the proposition `IsFrobUnit N p w` says that:

1. the reduction of $w$ modulo $\operatorname{ordCompl}[p]N$ is equal to $p$ modulo $\operatorname{ordCompl}[p]N$;
2. the reduction of $w$ modulo $\operatorname{ordProj}[p]N$ is equal to $1$ modulo $\operatorname{ordProj}[p]N$.

All three arguments $N,p,w$ are explicit.

---

## D3. `Formalism.LFunctionChainParameters.LHost.frobUnit`

For natural numbers $N$ and $p$, `frobUnit N p` is a unit of $\mathbb Z/N\mathbb Z$ chosen noncomputably as follows. If there exists a unit $w$ satisfying `IsFrobUnit N p w`, then `frobUnit N p` is one such chosen $w$. Otherwise it is the unit $1$. The arguments $N$ and $p$ are explicit.

---

## D4. `Formalism.LFunctionChainParameters.LHost.cftData`

Let $N:\mathbb N$ and the type $H$ be implicit, with $H$ in `Type`, an additive commutative group, a finite type, and decidable equality. For explicit natural numbers $q_1,d$, and an explicit monoid homomorphism

$$
r : (\mathbb Z/N\mathbb Z)^\times
\longrightarrow
\operatorname{Multiplicative}(E0\times H),
$$

the definition `cftData q1 d r` is the element of `ArithData H` with the following fields.

- Its `q1` field is $q_1$.
- Its `d` field is $d$.
- For each natural number $p$, the additive subgroup `inertia p` of $E0\times H$ is the additive subgroup obtained from the image under $r$ of the subgroup `localUnits N p`, converted from a multiplicative subgroup of $E0\times H$ to an additive subgroup.
- For each natural number $p$, the element `frob p` of $E0\times H$ is the additive element corresponding to $r(\operatorname{frobUnit}(N,p))$, i.e. its image under the multiplicative-to-additive conversion.

The parameters $q_1,d,r$ are explicit; $N$ and $H$ are implicit.

---

## D5. `Formalism.LFunctionChainParameters.LHost.dirChar`

Let $N:\mathbb N$ and $H$ be implicit, with the same assumptions as in D4. For an explicit monoid homomorphism

$$
r : (\mathbb Z/N\mathbb Z)^\times
\longrightarrow
\operatorname{Multiplicative}(E0\times H),
$$

and an explicit additive character

$$
\psi : \operatorname{AddChar}(E0\times H,\mathbb C),
$$

the definition `dirChar r ψ` is the Dirichlet character modulo $N$ with values in $\mathbb C$ obtained from the unit-valued homomorphism

$$
u \mapsto \psi(\operatorname{toAdd}(r(u))).
$$

Equivalently, it is produced by applying the Dirichlet-character construction to this unit-valued homomorphism. The parameters $r$ and $\psi$ are explicit; $N$ and $H$ are implicit.

---

## D6. `Formalism.LFunctionChainParameters.LHost.hostN`

For natural numbers $e,q,d$,

$$
\operatorname{hostN}(e,q,d)
=
2^{e+2}\cdot q\cdot d.
$$

All three arguments are explicit.

---

## D7. `Formalism.LFunctionChainParameters.LHost.HA`

For a natural number $e$, the abbreviation `HA e` is the additive group attached to `FrobeniusOrbits.HGrp e`:

$$
HA(e)
=
\operatorname{Additive}(\operatorname{FrobeniusOrbits.HGrp}(e)).
$$

This is a type in `Type`. The argument $e$ is explicit.

---

## D8. `Formalism.LFunctionChainParameters.LHost.instFintypeHA`

For every natural number $e$, there is an instance of `Fintype (HA e)`. It is obtained from the finite type structure on `FrobeniusOrbits.HGrp e` using the standard construction of a `Fintype` from a `Finite` instance.

---

## D9. `Formalism.LFunctionChainParameters.LHost.instDecidableEqHA`

For every natural number $e$, there is an instance of `DecidableEq (HA e)`. It is the classical decidable equality on $HA e$.

---

## D10. `Formalism.LFunctionChainParameters.LHost.sgn2`

The definition `sgn2` is a monoid homomorphism

$$
\operatorname{sgn2}
:
\mathbb Z^\times
\longrightarrow
\operatorname{Multiplicative}(\mathbb Z/2\mathbb Z).
$$

For a unit $s$ of $\mathbb Z$, it sends $s$ to the multiplicative version of the additive residue $0$ if $s=1$, and $1$ otherwise:

$$
\operatorname{sgn2}(s)
=
\begin{cases}
0, & s=1,\\
1, & s\ne 1.
\end{cases}
$$

The monoid-homomorphism laws are checked directly.

---

## D11. `Formalism.LFunctionChainParameters.LHost.legU`

Let $N$ and $\ell$ be natural numbers, let there be an implicit instance saying that $\ell$ is prime, and let $h:\ell\mid N$ be explicit. Then `legU N ℓ h` is the monoid homomorphism

$$
(\mathbb Z/N\mathbb Z)^\times \longrightarrow \mathbb Z^\times
$$

obtained by composing the reduction map

$$
(\mathbb Z/N\mathbb Z)^\times \longrightarrow (\mathbb Z/\ell\mathbb Z)^\times
$$

induced by $h$ with the quadratic character on $\mathbb Z/\ell\mathbb Z$, converted to a unit-valued homomorphism. Its value at a unit $u$ is the Legendre/quadratic symbol of the reduction of $u$ modulo $\ell$.

---

## D12. `Formalism.LFunctionChainParameters.LHost.d_dvd_hostN`

For all natural numbers $e,q,d$,

$$
d \mid \operatorname{hostN}(e,q,d).
$$

The proof is immediate from the definition $\operatorname{hostN}(e,q,d)=(2^{e+2}q)d$, using the library lemma that a number divides a product in which it appears as a factor.

---

## D13. `Formalism.LFunctionChainParameters.LHost.q_dvd_hostN`

For all natural numbers $e,q,d$,

$$
q \mid \operatorname{hostN}(e,q,d).
$$

The proof first observes that $q\mid 2^{e+2}q$, and then multiplies by $d$ using the lemma that divisibility is preserved when the right-hand side is multiplied by a factor.

---

## D14. `Formalism.LFunctionChainParameters.LHost.two_dvd_hostN`

For all natural numbers $e,q,d$,

$$
2^{e+2}\mid \operatorname{hostN}(e,q,d).
$$

The proof first observes that $2^{e+2}\mid 2^{e+2}q$, and then multiplies by $d$ using the lemma that divisibility is preserved when the right-hand side is multiplied by a factor.

---

## D15. `Formalism.LFunctionChainParameters.LHost.recMap`

Let $e,q,d$ be natural numbers, with implicit instances saying that $q$ and $d$ are prime. The definition `recMap e q d` is a monoid homomorphism

$$
(\mathbb Z/\operatorname{hostN}(e,q,d)\mathbb Z)^\times
\longrightarrow
\operatorname{Multiplicative}(E0\times HA(e)).
$$

For a unit $u$ modulo $\operatorname{hostN}(e,q,d)$, write

$$
\alpha_d
=
\operatorname{toAdd}\!\left(
\operatorname{sgn2}\!\left(
\operatorname{legU}(\operatorname{hostN}(e,q,d),d,d\_dvd\_hostN\,e\,q\,d)(u)
\right)
\right),
$$

$$
\alpha_q
=
\operatorname{toAdd}\!\left(
\operatorname{sgn2}\!\left(
\operatorname{legU}(\operatorname{hostN}(e,q,d),q,q\_dvd\_hostN\,e\,q\,d)(u)
\right)
\right),
$$

and let

$$
h
=
\operatorname{FrobeniusOrbits.hcl}
\left(
e,\,
\operatorname{unitsMap}(\operatorname{two\_dvd\_hostN}\,e\,q\,d)(u)
\right)
\in
\operatorname{FrobeniusOrbits.HGrp}(e).
$$

Then

$$
\operatorname{recMap}(e,q,d)(u)
=
\operatorname{Multiplicative.ofAdd}
\left(
((\alpha_d,\alpha_q),\operatorname{Additive.ofMul}(h))
\right).
$$

The monoid-homomorphism laws are immediate from the componentwise multiplication and the corresponding laws for `sgn2`, `legU`, and `hcl`.

---

## D16. `Formalism.LFunctionChainParameters.LHost.hostData`

Let $e,q,d$ be natural numbers, with implicit instances saying that $q$ and $d$ are prime. The definition `hostData e q d` is the element of `ArithData (HA e)` obtained by applying `cftData` with modulus $N=\operatorname{hostN}(e,q,d)$, first parameter $q$, second parameter $d$, and unit homomorphism `recMap e q d`:

$$
\operatorname{hostData}(e,q,d)
=
\operatorname{cftData}(q,d,\operatorname{recMap}(e,q,d)).
$$

Thus its `inertia p` is the additive subgroup coming from the image under `recMap e q d` of `localUnits (hostN e q d) p`, and its `frob p` is the additive element corresponding to `recMap e q d (frobUnit (hostN e q d) p)`.

---

## D17. `Formalism.LFunctionChainParameters.LHost.FrobUnitSpec`

The proposition `FrobUnitSpec` states: for all natural numbers $N,p$, if $N\ne 0$ and $p$ is prime, then

1. `frobUnit N p` satisfies `IsFrobUnit N p`;
2. every unit $w$ satisfying `IsFrobUnit N p w` is equal to `frobUnit N p`.

Equivalently, under those hypotheses `frobUnit N p` is the unique unit satisfying `IsFrobUnit N p`.

---

## D18. `Formalism.LFunctionChainParameters.LHost.UnramSpec`

The proposition `UnramSpec` states: for all natural numbers $N,p$, if $N\ne 0$, $p$ is prime, and $p$ does not divide $N$, then

1. `localUnits N p` is the trivial subgroup;
2. the underlying element of the unit `frobUnit N p` in $\mathbb Z/N\mathbb Z$ is equal to $p$.

---

## D19. `Formalism.LFunctionChainParameters.LHost.DirCharSpec`

Let $H$ be an explicit type in `Type` with an additive commutative group, a finite type, and decidable equality. The proposition `DirCharSpec H` states: for every natural number $N$, every monoid homomorphism

$$
r : (\mathbb Z/N\mathbb Z)^\times
\longrightarrow
\operatorname{Multiplicative}(E0\times H),
$$

and every additive character

$$
\psi : \operatorname{AddChar}(E0\times H,\mathbb C),
$$

the following two assertions hold:

1. for every unit $u$ of $\mathbb Z/N\mathbb Z$, the value of `dirChar r ψ` at $u$ is

$$
\psi(\operatorname{toAdd}(r(u)));
$$

2. for every $x:\mathbb Z/N\mathbb Z$ that is not a unit, the value of `dirChar r ψ` at $x$ is $0$.

---

## D20. `Formalism.LFunctionChainParameters.LHost.InertiaConductor`

Let $H$ be as in D19. The proposition `InertiaConductor H` states: for all natural numbers $N,q_1,d$, all homomorphisms

$$
r : (\mathbb Z/N\mathbb Z)^\times
\longrightarrow
\operatorname{Multiplicative}(E0\times H),
$$

all additive characters $\psi:\operatorname{AddChar}(E0\times H,\mathbb C)$, and all natural numbers $p$, if $N\ne 0$ and $p$ is prime, then the following are equivalent:

1. for every $x$ in the inertia subgroup at $p$ of `cftData q1 d r`, one has $\psi(x)=1$;
2. $p$ does not divide the conductor of the Dirichlet character `dirChar r ψ`.

---

## D21. `Formalism.LFunctionChainParameters.LHost.PrimValRamified`

Let $H$ be as in D19. The proposition `PrimValRamified H` states: for all natural numbers $N,q_1,d$, all homomorphisms

$$
r : (\mathbb Z/N\mathbb Z)^\times
\longrightarrow
\operatorname{Multiplicative}(E0\times H),
$$

all additive characters $\psi:\operatorname{AddChar}(E0\times H,\mathbb C)$, and all natural numbers $p,i$, if $p$ is prime and $1\le i$, then both of the following implications hold:

1. if $\psi$ is trivial on the inertia subgroup at $p$ of `cftData q1 d r`, i.e. $\psi(x)=1$ for every $x$ in that subgroup, then

$$
\operatorname{primVal}(\operatorname{cftData} q_1 d r,\psi,p^i)
=
\psi((\operatorname{cftData} q_1 d r).\mathrm{frob}\,p)^i;
$$

2. if $\psi$ is not trivial on that inertia subgroup, then

$$
\operatorname{primVal}(\operatorname{cftData} q_1 d r,\psi,p^i)=0.
$$

---

## D22. `Formalism.LFunctionChainParameters.LHost.PrimValPrimitive`

Let $H$ be as in D19. The proposition `PrimValPrimitive H` states: for all natural numbers $N,q_1,d$, all homomorphisms

$$
r : (\mathbb Z/N\mathbb Z)^\times
\longrightarrow
\operatorname{Multiplicative}(E0\times H),
$$

all additive characters $\psi:\operatorname{AddChar}(E0\times H,\mathbb C)$, and all natural numbers $n$, if $N\ne 0$ and $n\ne 0$, then

$$
\operatorname{primVal}(\operatorname{cftData} q_1 d r,\psi,n)
=
(\operatorname{dirChar} r \psi)_{\mathrm{primitive}}
\left(
n \bmod \operatorname{conductor}(\operatorname{dirChar} r \psi)
\right),
$$

where the right-hand side is the primitive character associated to `dirChar r ψ`, evaluated at the image of $n$ in $\mathbb Z/\mathbb Z$ modulo its conductor.

---

## D23. `Formalism.LFunctionChainParameters.LHost.HostLocalParts`

The proposition `HostLocalParts` states: for all natural numbers $e,q,d$, if `FrobeniusOrbits.HostHyp q d` holds, then the following three pairs of equalities hold:

1. 

$$
\operatorname{ordProj}[2](\operatorname{hostN}(e,q,d))=2^{e+2},
\qquad
\operatorname{ordCompl}[2](\operatorname{hostN}(e,q,d))=qd;
$$

2.

$$
\operatorname{ordProj}[q](\operatorname{hostN}(e,q,d))=q,
\qquad
\operatorname{ordCompl}[q](\operatorname{hostN}(e,q,d))=2^{e+2}d;
$$

3.

$$
\operatorname{ordProj}[d](\operatorname{hostN}(e,q,d))=d,
\qquad
\operatorname{ordCompl}[d](\operatorname{hostN}(e,q,d))=2^{e+2}q.
$$

---

## D24. `Formalism.LFunctionChainParameters.LHost.RecKronecker`

The proposition `RecKronecker` states: for all natural numbers $e,q,d$, with implicit instances saying that $q$ and $d$ are prime, if `FrobeniusOrbits.HostHyp q d` holds, then for every natural number $m$, every proof $h_m$ that $m$ is coprime to $\operatorname{hostN}(e,q,d)$, and every proof $h_{m,2}$ that $m$ is coprime to $2^{e+2}$, the following five assertions hold.

Let

$$
u=\operatorname{unitOfCoprime}(m,h_m),
\qquad
x=\operatorname{toAdd}(\operatorname{recMap}(e,q,d)(u))\in E0\times HA(e).
$$

Write $x_{1,1}$ and $x_{1,2}$ for the two coordinates of the $E0$-component of $x$, and $x_2$ for its $HA(e)$-component. Then:

1. $x_{1,1}=0$ if and only if $\operatorname{jacobiSym}(-d,m)=1$;
2. $x_{1,1}=1$ if and only if $\operatorname{jacobiSym}(-d,m)=-1$;
3. $x_{1,2}=0$ if and only if $\operatorname{jacobiSym}(-q,m)=1$;
4. $x_{1,2}=1$ if and only if $\operatorname{jacobiSym}(-q,m)=-1$;
5. 

$$
x_2
=
\operatorname{Additive.ofMul}
\left(
\operatorname{FrobeniusOrbits.hcl}
\left(
e,\,
\operatorname{unitOfCoprime}(m,h_{m,2})
\right)
\right).
$$

Here the Jacobi symbols are taken with the first argument regarded as an integer.

---

## D25. `Formalism.LFunctionChainParameters.LHost.RecSurjective`

The proposition `RecSurjective` states: for all natural numbers $e,q,d$, with implicit instances saying that $q$ and $d$ are prime, if `FrobeniusOrbits.HostHyp q d` holds, then the function underlying the monoid homomorphism `recMap e q d` is surjective:

$$
(\mathbb Z/\operatorname{hostN}(e,q,d)\mathbb Z)^\times
\twoheadrightarrow
\operatorname{Multiplicative}(E0\times HA(e)).
$$

---

## D26. `Formalism.LFunctionChainParameters.LHost.HostLocal`

The proposition `HostLocal` states: for all natural numbers $e,q,d$, with implicit instances saying that $q$ and $d$ are prime, if `FrobeniusOrbits.HostHyp q d` holds, then the following four clauses hold.

1. For every natural number $p$ and every proof $h_p$ that $p$ is coprime to $\operatorname{hostN}(e,q,d)$, if $p$ is prime, then

$$
(\operatorname{hostData}(e,q,d)).\mathrm{inertia}\,p=\bot
$$

and

$$
(\operatorname{hostData}(e,q,d)).\mathrm{frob}\,p
=
\operatorname{toAdd}
\left(
\operatorname{recMap}(e,q,d)
\left(
\operatorname{unitOfCoprime}(p,h_p)
\right)
\right).
$$

2. For the prime $2$, one has

$$
\forall x,\quad
x\in (\operatorname{hostData}(e,q,d)).\mathrm{inertia}\,2
\iff
x_1=0,
$$

where $x_1$ is the $E0$-component of $x$, and

$$
(\operatorname{hostData}(e,q,d)).\mathrm{frob}\,2=\mathrm{sg},
$$

where `sg` is the element $((0,1),0)$ from `characterSumData` with $H=HA(e)$.

3. For the prime $q$, one has

$$
\forall x,\quad
x\in (\operatorname{hostData}(e,q,d)).\mathrm{inertia}\,q
\iff
x=0\text{ or }x=\mathrm{sg},
$$

and for every proof $h_q$ that $q$ is coprime to $2^{e+2}$,

$$
(\operatorname{hostData}(e,q,d)).\mathrm{frob}\,q
=
\left(
(0,0),
\operatorname{Additive.ofMul}
\left(
\operatorname{FrobeniusOrbits.hcl}
\left(
e,\,
\operatorname{unitOfCoprime}(q,h_q)
\right)
\right)
\right).
$$

4. For the prime $d$, one has

$$
\forall x,\quad
x\in (\operatorname{hostData}(e,q,d)).\mathrm{inertia}\,d
\iff
x=0\text{ or }x=\mathrm{sgc0},
$$

where `sgc0` is the element $((1,0),0)$ from `characterSumData` with $H=HA(e)$, and for every proof $h_d$ that $d$ is coprime to $2^{e+2}$,

$$
(\operatorname{hostData}(e,q,d)).\mathrm{frob}\,d
=
\left(
(0,1),
\operatorname{Additive.ofMul}
\left(
\operatorname{FrobeniusOrbits.hcl}
\left(
e,\,
\operatorname{unitOfCoprime}(d,h_d)
\right)
\right)
\right).
$$

---

## D27. `Formalism.LFunctionChainParameters.LHost.HostFactsHost`

The proposition `HostFactsHost` states: for all natural numbers $e,q,d$, with implicit instances saying that $q$ and $d$ are prime, if `FrobeniusOrbits.HostHyp q d` holds, then the arithmetic data `hostData e q d` satisfies the structure `HostFacts` from `characterSumData`.

---

## D28. `Formalism.LFunctionChainParameters.LHost.ChConductor`

The proposition `ChConductor` states: for all natural numbers $e,q,d$, with implicit instances saying that $q$ and $d$ are prime, if `FrobeniusOrbits.HostHyp q d` holds, then:

1. the conductor of the Dirichlet character `dirChar (recMap e q d) chC` is equal to $d$;
2. for every natural number $n$ with $n\ne 0$,

$$
\operatorname{primVal}
\left(
\operatorname{hostData}(e,q,d),\,
\mathrm{chC},\,
n
\right)
=
\left(
\operatorname{jacobiSym}(n,d)
\right)_{\mathbb C},
$$

where the Jacobi symbol is regarded as an integer and then as a complex number. Here `chC` is the fixed additive character from `characterSumData`.

---

## D29. `Formalism.LFunctionChainParameters.LHost.BalanceHost`

The proposition `BalanceHost` states: for all natural numbers $e,q,d$, with implicit instances saying that $q$ and $d$ are prime, if `FrobeniusOrbits.HostHyp q d` holds, then for every function

$$
\ell : \operatorname{AddChar}(E0\times HA(e),\mathbb C)\to \mathbb C,
$$

every real number $a$, every $t:HA(e)$, and every function

$$
w : E0\times HA(e)\to \mathbb R,
$$

if $0<a$ and $w(\rho)>0$ for every $\rho$ satisfying `InPhi ρ`, then for every natural number $N$, if

$$
a/w(\rho)\le N
$$

for every $\rho$ satisfying `InPhi ρ`, then

$$
\operatorname{ASK}(\operatorname{hostData}(e,q,d),N,a,t,w)_{\mathbb C}
-
\operatorname{MAIN}(\ell,a,w)
=
\operatorname{De}(\operatorname{hostData}(e,q,d),\ell,a,t,w).
$$

The first term is the complex coercion of the real-valued `ASK`.

---

## D30. `Formalism.LFunctionChainParameters.LHost.galoisToProduct`

For a natural number $e$ and an element

$$
g\in \operatorname{FrobeniusOrbits.GG}(e),
$$

write $g=(g_1,g_2)$ with $g_1=(g_{1,1},g_{1,2})\in \mathbb Z^\times\times\mathbb Z^\times$ and $g_2\in \operatorname{FrobeniusOrbits.HGrp}(e)$. Then `galoisToProduct e g` is the element of $E0\times HA(e)$ given by

$$
\operatorname{galoisToProduct}(e,g)
=
\left(
\left(
\operatorname{toAdd}(\operatorname{sgn2}(g_{1,2})),
\operatorname{toAdd}(\operatorname{sgn2}(g_{1,1}))
\right),
\operatorname{Additive.ofMul}(g_2)
\right).
$$

Thus the two sign coordinates are swapped when passing to the $E0$-component.

---

## D31. `Formalism.LFunctionChainParameters.LHost.GaloisToProductIsIso`

The proposition `GaloisToProductIsIso` states: for every natural number $e$,

1. the function

$$
\operatorname{galoisToProduct}(e)
:
\operatorname{FrobeniusOrbits.GG}(e)
\longrightarrow
E0\times HA(e)
$$

is bijective;
2. for all $g,g'\in \operatorname{FrobeniusOrbits.GG}(e)$,

$$
\operatorname{galoisToProduct}(e)(g g')
=
\operatorname{galoisToProduct}(e)(g)
+
\operatorname{galoisToProduct}(e)(g'),
$$

where the product on the left is the group operation in `GG e`, and the sum on the right is the additive operation in $E0\times HA(e)$.

---

## D32. `Formalism.LFunctionChainParameters.LHost.HostDataField`

The proposition `HostDataField` states the following. For all natural numbers $e,q,d$, with implicit instances saying that $q$ and $d$ are prime, if `FrobeniusOrbits.HostHyp q d` holds, then for every type $L$ in `Type` with field structure and number-field structure, for all $\zeta,a,b:L$, if

$$
\operatorname{TwoAdicCyclotomicDecomposition.IsLayer}(e+2,q,d,\zeta,a,b)
$$

holds, then for every natural number $p$ with an implicit instance saying that $p$ is prime, every prime ideal

$$
P\subset \mathcal O_{\operatorname{FrobeniusOrbits.hostE}(\zeta,a,b)}
$$

lying over the ideal generated by $p$ in $\mathbb Z$, and every $\mathbb Q$-algebra automorphism

$$
\sigma
:
\operatorname{FrobeniusOrbits.hostE}(\zeta,a,b)
\simeq_{\mathbb Q}
\operatorname{FrobeniusOrbits.hostE}(\zeta,a,b),
$$

the following two equivalences hold:

1. for every $x$ in the ring of integers of `hostE ζ a b`,

$$
\sigma\cdot x - x\in P
\iff
\operatorname{galoisToProduct}(e)
(\operatorname{FrobeniusOrbits.galE}(e,\zeta,a,b,\sigma))
\in
(\operatorname{hostData}(e,q,d)).\mathrm{inertia}\,p;
$$

2.

$$
\operatorname{IsArithFrobAt}(\mathbb Z,\sigma,P)
\iff
\operatorname{galoisToProduct}(e)
(\operatorname{FrobeniusOrbits.galE}(e,\zeta,a,b,\sigma))
-
(\operatorname{hostData}(e,q,d)).\mathrm{frob}\,p
\in
(\operatorname{hostData}(e,q,d)).\mathrm{inertia}\,p.
$$

Here $P$ is assumed prime and to lie over the ideal generated by $p$ in $\mathbb Z$.

---

## D33. `Formalism.LFunctionChainParameters.LHost.DirCharInjective`

The proposition `DirCharInjective` states: for all natural numbers $e,q,d$, with implicit instances saying that $q$ and $d$ are prime, if `FrobeniusOrbits.HostHyp q d` holds, then the function

$$
\psi\mapsto \operatorname{dirChar}(\operatorname{recMap}(e,q,d))(\psi)
$$

from

$$
\operatorname{AddChar}(E0\times HA(e),\mathbb C)
$$

to Dirichlet characters modulo $\operatorname{hostN}(e,q,d)$ with values in $\mathbb C$ is injective.
