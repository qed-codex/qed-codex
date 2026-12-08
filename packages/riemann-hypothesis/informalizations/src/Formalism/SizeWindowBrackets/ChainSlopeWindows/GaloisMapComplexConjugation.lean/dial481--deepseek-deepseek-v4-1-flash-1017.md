---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/GaloisMapComplexConjugation.lean"
declarations: ["Formalism.LFunctionChainParameters.LHost.exists_unit_crt", "Formalism.LFunctionChainParameters.LHost.frobenius_unit_spec", "Formalism.LFunctionChainParameters.LHost.unramified_spec", "Formalism.LFunctionChainParameters.LHost.dirichlet_character_spec", "Formalism.LFunctionChainParameters.LHost.inertia_conductor", "Formalism.LFunctionChainParameters.LHost.primitive_value_ramified", "Formalism.LFunctionChainParameters.LHost.primitive_value_primitive", "Formalism.LFunctionChainParameters.LHost.parts_of_eq", "Formalism.LFunctionChainParameters.LHost.extension_local_parts", "Formalism.LFunctionChainParameters.LHost.sgn2_toAdd_eq_ite", "Formalism.LFunctionChainParameters.LHost.ite_zmod2", "Formalism.LFunctionChainParameters.LHost.reciprocity_kronecker", "Formalism.LFunctionChainParameters.LHost.zmod_two_eq_zero_or_eq_one", "Formalism.LFunctionChainParameters.LHost.recSurjective_valid", "Formalism.LFunctionChainParameters.LHost.mem_host_inertia_iff", "Formalism.LFunctionChainParameters.LHost.extension_local", "Formalism.LFunctionChainParameters.LHost.extension_facts", "Formalism.LFunctionChainParameters.LHost.balance_for_extension", "Formalism.LFunctionChainParameters.LHost.jac_self", "Formalism.LFunctionChainParameters.LHost.character_conductor", "Formalism.LFunctionChainParameters.LHost.dirichlet_character_injective", "Formalism.LFunctionChainParameters.LHost.sign_injective", "Formalism.LFunctionChainParameters.LHost.sgn2_toAdd_surjective", "Formalism.LFunctionChainParameters.LHost.galois_map_mul", "Formalism.LFunctionChainParameters.LHost.galois_map_one", "Formalism.LFunctionChainParameters.LHost.galois_map_injective", "Formalism.LFunctionChainParameters.LHost.galois_map_iso", "Formalism.LFunctionChainParameters.LHost.galois_map_apply", "Formalism.LFunctionChainParameters.LHost.sgn2_toAdd_eq_zero_iff", "Formalism.LFunctionChainParameters.LHost.galois_map_first_eq_zero_iff", "Formalism.LFunctionChainParameters.LHost.galois_map_sign", "Formalism.LFunctionChainParameters.LHost.galois_map_complex_conjugation", "Formalism.LFunctionChainParameters.LHost.extension_data_field"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "52ce5d0c90f04335fba876f70237e62987c65d612d344e81c0549e1a7d24292a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 86, "undecided": 14, "verified": 33, "wrong": 39}
---

# Setting

All declarations live in the namespace
`Formalism.LFunctionChainParameters.LHost`. The module is a `noncomputable`
section, and it opens the namespaces `Finset`, `Formalism`, `Formalism.D5`, and
`Formalism.LFunctionChainParameters.characterSumData`.

Throughout, $H$ is a type in `Type` equipped with an additive commutative
group structure, a finite type structure, and decidable equality. Write
$E_0=\mathbb Z/2\mathbb Z\times \mathbb Z/2\mathbb Z$. Let
$U_N=(\mathbb Z/N\mathbb Z)^\times$, and let $v_N(u)\in\{0,\dots,N-1\}$
be the canonical representative of $u\in \mathbb Z/N\mathbb Z$. Write
$\operatorname{ordProj}_p(N)$ and $\operatorname{ordCompl}_p(N)$ for the
$p$-primary projection and complementary part of $N$. For a unit
$u\in U_N$ and a divisor $c\mid N$, write
$\operatorname{red}_{c\mid N}(u)\in U_c$ for reduction modulo $c$.
Also $\operatorname{unitOfCoprime}(k)$ denotes the unit of
$\mathbb Z/N\mathbb Z$ determined by an integer $k$ coprime to $N$.
The symbol $HA(e)$ denotes the additive group of
$HGrp(e)$, where

$$
HGrp(e)=U_{2^{e+2}}/\langle -1\rangle,
$$

and $\operatorname{hcl}_e:U_{2^{e+2}}\to HGrp(e)$ is the quotient map.
The element $\operatorname{sg}\in E_0\times HA(e)$ is $((0,1),0)$, and
$\operatorname{sgc0}\in E_0\times HA(e)$ is $((1,0),0)$.

In the first part, $H$ carries the assumptions above. In the field-theoretic
part, $L$ is a field and a number field, with elements $\zeta,a,b:L$;
$e,q,d:\mathbb N$, and often $q,d$ are prime. The declarations D84 and D85
omit explicit `Fact q.Prime` and `Fact d.Prime` assumptions, but the
hypothesis `HostHyp q d` still supplies primality of $q$ and $d$.

---

## D1. `Formalism.LFunctionChainParameters.LHost.cast_eq_natCast_iff`

Let $N$ be a natural number with $N\ne0$, let $x\in\mathbb Z/N\mathbb Z$,
and let $c,k:\mathbb N$. Then

$$
(x\text{ reduced modulo }c)=k
 \quad\Longleftrightarrow\quad
 v_N(x)\equiv k\pmod c.
$$

Proof: rewrite the reduction using the canonical representative and then use the
standard criterion for equality of natural-number casts modulo $c$.

## D2. `Formalism.LFunctionChainParameters.LHost.cast_eq_one_iff`

Let $N\ne0$, $x\in\mathbb Z/N\mathbb Z$, and $c:\mathbb N$. Then

$$
(x\text{ reduced modulo }c)=1
 \quad\Longleftrightarrow\quad
 v_N(x)\equiv 1\pmod c.
$$

Proof: specialize D1 to $k=1$.

## D3. `Formalism.LFunctionChainParameters.LHost.unitsMap_eq_one_iff`

Let $N\ne0$, let $c\mid N$, and let $u\in U_N$. Then

$$
\operatorname{red}_{c\mid N}(u)=1
 \quad\Longleftrightarrow\quad
 v_N(u)\equiv 1\pmod c.
$$

Proof: compare underlying residues, use the description of reduction of units,
and apply D2.

## D4. `Formalism.LFunctionChainParameters.LHost.unitsMap_eq_unitOfCoprime_iff`

Let $N\ne0$, let $c\mid N$, let $k$ be coprime to $c$, and let
$u\in U_N$. Then

$$
\operatorname{red}_{c\mid N}(u)=\operatorname{unitOfCoprime}(k)
 \quad\Longleftrightarrow\quad
 v_N(u)\equiv k\pmod c.
$$

Proof: compare underlying residues and apply D1.

## D5. `Formalism.LFunctionChainParameters.LHost.mem_localUnits_iff`

Let $N\ne0$, let $p:\mathbb N$, and let $u\in U_N$. Then

$$
u\in \operatorname{localUnits}(N,p)
 \quad\Longleftrightarrow\quad
 v_N(u)\equiv 1\pmod{\operatorname{ordCompl}_p(N)}.
$$

Proof: unfold `localUnits` as the kernel of reduction modulo
$\operatorname{ordCompl}_p(N)$, then apply D3.

## D6. `Formalism.LFunctionChainParameters.LHost.isFrobUnit_iff`

Let $N\ne0$, let $p:\mathbb N$, and let $w\in U_N$. Then

$$
\operatorname{IsFrobUnit}(N,p,w)
 \quad\Longleftrightarrow\quad
 v_N(w)\equiv p\pmod{\operatorname{ordCompl}_p(N)}
 \ \text{and}\
 v_N(w)\equiv 1\pmod{\operatorname{ordProj}_p(N)}.
$$

Proof: unfold `IsFrobUnit` and apply D1 and D2 to the two cast equalities.

## D7. `Formalism.LFunctionChainParameters.LHost.units_ext_modEq`

Let $N\ne0$ and $u,v\in U_N$. If

$$
v_N(u)\equiv v_N(v)\pmod N,
$$

then $u=v$. Proof: compare underlying residues and use the standard
natural-cast equality criterion modulo $N$.

## D8. `Formalism.LFunctionChainParameters.LHost.exists_unit_crt`

Let $N,a,b:\mathbb N$ with $N=ab$, $\gcd(a,b)=1$, $a\mid N$, and
$b\mid N$. Let $x\in U_a$ and $y\in U_b$. Then there exists $u\in U_N$
such that

$$
\operatorname{red}_{a\mid N}(u)=x,\qquad
 \operatorname{red}_{b\mid N}(u)=y.
$$

Proof: substitute $N=ab$, use the Chinese remainder equivalence
$\mathbb Z/ab\mathbb Z\simeq \mathbb Z/a\mathbb Z\times\mathbb Z/b\mathbb Z$,
and transport the pair $(x,y)$ through the induced equivalence of unit groups.
The two projection formulas follow from the componentwise description of the
Chinese remainder map.

## D9. `Formalism.LFunctionChainParameters.LHost.frobenius_unit_spec`

The proposition `FrobUnitSpec` holds. Explicitly, for every $N\ne0$ and every
prime $p$, the unit $\operatorname{frobUnit}(N,p)$ satisfies
$\operatorname{IsFrobUnit}(N,p,\operatorname{frobUnit}(N,p))$, and it is the
unique unit with this property.

Proof: since $\operatorname{ordProj}_p(N)$ and $\operatorname{ordCompl}_p(N)$
are coprime, D8 produces a unit congruent to $1$ modulo the projection part
and to $p$ modulo the complementary part. D6 identifies it as a Frobenius
unit. Uniqueness follows by comparing two such units with D6, combining the two
congruences using coprimality, and applying D7.

## D10. `Formalism.LFunctionChainParameters.LHost.frobUnit_modEq`

Let $N\ne0$ and let $p$ be prime. Then

$$
v_N(\operatorname{frobUnit}(N,p))
 \equiv p\pmod{\operatorname{ordCompl}_p(N)}
$$

and

$$
v_N(\operatorname{frobUnit}(N,p))
 \equiv 1\pmod{\operatorname{ordProj}_p(N)}.
$$

Proof: apply D9 and translate the `IsFrobUnit` property using D6.

## D11. `Formalism.LFunctionChainParameters.LHost.unramified_spec`

The proposition `UnramSpec` holds. Explicitly, for every $N\ne0$, every prime
$p$, and every proof that $p\nmid N$,

$$
\operatorname{localUnits}(N,p)=\{1\}
$$

and

$$
\operatorname{frobUnit}(N,p)\equiv p\pmod N
$$

as an element of $\mathbb Z/N\mathbb Z$.

Proof: since $p\nmid N$, one has
$\operatorname{ordCompl}_p(N)=N$. The first assertion follows from D5 and D7.
The second follows from D10 with this equality and the standard conversion of a
congruence modulo $N$ to equality in $\mathbb Z/N\mathbb Z$.

## D12. `Formalism.LFunctionChainParameters.LHost.dirichlet_character_spec`

The proposition `DirCharSpec(H)` holds. That is, for every $N$, every
homomorphism

$$
r:U_N\longrightarrow \operatorname{Multiplicative}(E_0\times H),
$$

and every additive character $\psi$ of $E_0\times H$, the Dirichlet
character $\operatorname{dirChar}(r,\psi)$ satisfies

$$
\operatorname{dirChar}(r,\psi)(u)
 =
 \psi(\operatorname{toAdd}(r(u)))
$$

for every $u\in U_N$, and

$$
\operatorname{dirChar}(r,\psi)(x)=0
$$

whenever $x\in\mathbb Z/N\mathbb Z$ is not a unit.

Proof: the unit formula is definitional after unfolding the construction of a
Dirichlet character from a unit homomorphism. The nonunit formula is the
standard `map_nonunit` property of multiplicative characters.

## D13. `Formalism.LFunctionChainParameters.LHost.dirChar_unit`

Let $N$, let $r:U_N\to \operatorname{Multiplicative}(E_0\times H)$, let
$\psi$ be an additive character of $E_0\times H$, and let $u\in U_N$.
Then

$$
\operatorname{dirChar}(r,\psi)(u)
 =
 \psi(\operatorname{toAdd}(r(u))).
$$

Proof: this is the first part of D12.

## D14. `Formalism.LFunctionChainParameters.LHost.mem_inertia_iff`

Let $N,q_1,d:\mathbb N$, let
$r:U_N\to\operatorname{Multiplicative}(E_0\times H)$, let $p:\mathbb N$,
and let $x\in E_0\times H$. Then

$$
x\in \operatorname{inertia}(\operatorname{cftData}(q_1,d,r),p)
 \quad\Longleftrightarrow\quad
 \exists u\in\operatorname{localUnits}(N,p),\quad
 \operatorname{toAdd}(r(u))=x.
$$

Proof: unfold `cftData`; its inertia subgroup is the image of
`localUnits(N,p)` under $r$, transported to an additive subgroup.

## D15. `Formalism.LFunctionChainParameters.LHost.trivial_on_inertia_iff`

Let $N\ne0$, $q_1,d:\mathbb N$, let
$r:U_N\to\operatorname{Multiplicative}(E_0\times H)$, let $\psi$ be an
additive character of $E_0\times H$, and let $p:\mathbb N$. Then

$$
\bigl(\forall x\in\operatorname{inertia}(\operatorname{cftData}(q_1,d,r),p),
 \ \psi(x)=1\bigr)
 \quad\Longleftrightarrow\quad
 \operatorname{conductor}(\operatorname{dirChar}(r,\psi))\mid
 \operatorname{ordCompl}_p(N).
$$

Proof: rewrite the right-hand side using the conductor subgroup of a Dirichlet
character and the kernel of reduction modulo $\operatorname{ordCompl}_p(N)$.
Use D14 and D13 to pass between triviality on the inertia subgroup and the
kernel condition.

## D16. `Formalism.LFunctionChainParameters.LHost.inertia_conductor`

The proposition `InertiaConductor(H)` holds: for $N\ne0$, a prime $p$, and
an additive character $\psi$,

$$
\bigl(\forall x\in\operatorname{inertia}(\operatorname{cftData}(q_1,d,r),p),
 \ \psi(x)=1\bigr)
 \quad\Longleftrightarrow\quad
 p\nmid\operatorname{conductor}(\operatorname{dirChar}(r,\psi)).
$$

Proof: use D15 to replace triviality on inertia by divisibility of the
conductor into $\operatorname{ordCompl}_p(N)$. Then use that
$p\nmid\operatorname{ordCompl}_p(N)$ and that the conductor divides the
level.

## D17. `Formalism.LFunctionChainParameters.LHost.cosetMean_of_trivial`

Let $I$ be an additive subgroup of $E_0\times H$, let $h\in E_0\times H$,
let $\psi$ be an additive character of $E_0\times H$, and suppose
$\psi(x)=1$ for all $x\in I$. Then

$$
\operatorname{cosetMean}(I,h,\psi)=\psi(h).
$$

Proof: unfold the coset mean; the finite set of elements of $I$ is nonempty.
Use additivity of $\psi$, triviality on $I$, and the fact that a constant
sum equals the cardinality times the constant.

## D18. `Formalism.LFunctionChainParameters.LHost.cosetMean_of_nontrivial`

Let $I,h,\psi$ be as in D17, and suppose that $\psi$ is not trivial on
$I$. Then

$$
\operatorname{cosetMean}(I,h,\psi)=0.
$$

Proof: choose $y\in I$ with $\psi(y)\ne1$. Translation by $y$ permutes
$I$, so the sum defining the coset mean is multiplied by $\psi(y)$.
Hence $(1-\psi(y))$ times that sum is zero, and $\psi(y)\ne1$ forces the
sum to vanish.

## D19. `Formalism.LFunctionChainParameters.LHost.primitive_value_ramified`

The proposition `PrimValRamified(H)` holds. Explicitly, for prime $p$ and
$i\ge1$, if $\psi$ is trivial on the inertia subgroup at $p$, then

$$
\operatorname{primVal}(\operatorname{cftData}(q_1,d,r),\psi,p^i)
 =
 \psi(\operatorname{frob}(p))^i,
$$

and if $\psi$ is not trivial on that inertia subgroup, then the same
primitive value is $0$.

Proof: use `characterSumData.primitive_value_pow` to express the primitive
value at $p^i$ as a coset mean at $i\cdot\operatorname{frob}(p)$. Apply
D17 in the trivial case and D18 in the nontrivial case.

## D20. `Formalism.LFunctionChainParameters.LHost.cosetMean_eq_primitive`

Let $N\ne0$, $q_1,d:\mathbb N$, let
$r:U_N\to\operatorname{Multiplicative}(E_0\times H)$, let $\psi$ be an
additive character, let $p$ be prime, and let $i\ne0$. Then

$$
\operatorname{cosetMean}
 \bigl(\operatorname{inertia}(\operatorname{cftData}(q_1,d,r),p),
 i\cdot\operatorname{frob}(p),\psi\bigr)
 =
 \operatorname{primitiveCharacter}(\operatorname{dirChar}(r,\psi))(p)^i.
$$

The argument $p$ on the right is taken in $\mathbb Z/c\mathbb Z$, where
$c$ is the conductor.

Proof: split on whether $\psi$ is trivial on the inertia subgroup at $p$.
In the trivial case use D17, D15, D13, and D10 to compare with the primitive
character modulo the conductor, using the change-of-level formula. In the
nontrivial case use D18; D16 gives $p\mid c$, so $p$ is not a unit modulo
the conductor and the primitive character vanishes at $p$.

## D21. `Formalism.LFunctionChainParameters.LHost.primitive_value_primitive`

The proposition `PrimValPrimitive(H)` holds: for $N\ne0$, $n\ne0$, and an
additive character $\psi$,

$$
\operatorname{primVal}(\operatorname{cftData}(q_1,d,r),\psi,n)
 =
 \operatorname{primitiveCharacter}(\operatorname{dirChar}(r,\psi))(n).
$$

Proof: decompose $n$ into prime factors. For each prime factor $p$, apply
D20 with exponent $v_p(n)$, which is nonzero on the support of the
factorization. Then multiply the resulting equalities.

## D22. `Formalism.LFunctionChainParameters.LHost.hostN_ne_zero`

Let $e,q,d:\mathbb N$ and let $h:\text{HostHyp}(q,d)$. Then

$$
\operatorname{hostN}(e,q,d)=2^{e+2}qd\ne0.
$$

Proof: the power of $2$ is nonzero, and `HostHyp` gives that $q$ and $d$
are prime, hence nonzero.

## D23. `Formalism.LFunctionChainParameters.LHost.parts_of_eq`

Let $N,p,k,m:\mathbb N$, let $p$ be prime, suppose $N=p^k m$, suppose
$p\nmid m$, and suppose $m\ne0$. Then

$$
\operatorname{ordProj}_p(N)=p^k,
 \qquad
 \operatorname{ordCompl}_p(N)=m.
$$

Proof: use the standard formula for the complementary part of $p^k m$ when
$p\nmid m$. The projection part is determined from
$\operatorname{ordProj}_p(N)\operatorname{ordCompl}_p(N)=N$ by cancelling
the nonzero factor $m$.

## D24. `Formalism.LFunctionChainParameters.LHost.HostHyp_ne`

If $\text{HostHyp}(q,d)$, then

$$
q\ne2,\qquad d\ne2,\qquad q\ne d.
$$

Proof: extract the congruence conditions $q\equiv3\pmod8$ and
$d\equiv7\pmod{16}$; these exclude $2$ and also exclude $q=d$.

## D25. `Formalism.LFunctionChainParameters.LHost.extension_local_parts`

The proposition `HostLocalParts` holds. For every $e,q,d$ with
$\text{HostHyp}(q,d)$,

$$
\operatorname{ordProj}_2(\operatorname{hostN})=2^{e+2},
 \quad
 \operatorname{ordCompl}_2(\operatorname{hostN})=qd,
$$

$$
\operatorname{ordProj}_q(\operatorname{hostN})=q,
 \quad
 \operatorname{ordCompl}_q(\operatorname{hostN})=2^{e+2}d,
$$

$$
\operatorname{ordProj}_d(\operatorname{hostN})=d,
 \quad
 \operatorname{ordCompl}_d(\operatorname{hostN})=2^{e+2}q,
$$

where $\operatorname{hostN}=\operatorname{hostN}(e,q,d)$.

Proof: use D24 and the congruence conditions to see that $q$ and $d$ are
odd and distinct from $2$, and that neither divides $2^{e+2}$. Apply D23
three times.

## D26. `Formalism.LFunctionChainParameters.LHost.jac_two_d`

If $\text{HostHyp}(q,d)$, then

$$
\operatorname{jacobiSym}(2,d)=1.
$$

Proof: `HostHyp` gives $d\equiv7\pmod8$, so $d$ is odd. Apply the standard
formula for the Jacobi symbol at $2$ and the value of the mod-$8$ character
at $7$.

## D27. `Formalism.LFunctionChainParameters.LHost.jac_two_q`

If $\text{HostHyp}(q,d)$, then

$$
\operatorname{jacobiSym}(2,q)=-1.
$$

Proof: `HostHyp` gives $q\equiv3\pmod8$; use the standard formula for the
Jacobi symbol at $2$.

## D28. `Formalism.LFunctionChainParameters.LHost.jac_q_d`

If $\text{HostHyp}(q,d)$, then

$$
\operatorname{jacobiSym}(q,d)=1.
$$

Proof: `HostHyp` gives $d\equiv3\pmod4$ and the reciprocity condition
$\operatorname{jacobiSym}(-q,d)=-1$. Rewrite the latter using
$\operatorname{jacobiSym}(-q,d)=\chi_4(d)\operatorname{jacobiSym}(q,d)$
with $\chi_4(d)=-1$.

## D29. `Formalism.LFunctionChainParameters.LHost.jac_d_q`

If $\text{HostHyp}(q,d)$, then

$$
\operatorname{jacobiSym}(d,q)=-1.
$$

Proof: `HostHyp` gives $q\equiv3\pmod4$ and the final conjunct
$\operatorname{jacobiSym}(-d,q)=1$. Rewrite
$\operatorname{jacobiSym}(-d,q)=\chi_4(q)\operatorname{jacobiSym}(d,q)$
with $\chi_4(q)=-1$.

## D30. `Formalism.LFunctionChainParameters.LHost.jac_flip`

Let $l,m:\mathbb N$, suppose $l\equiv3\pmod4$, and suppose $m$ is odd.
Then

$$
\operatorname{jacobiSym}(m,l)
 =
 \operatorname{jacobiSym}(-l,m).
$$

Proof: rewrite the right-hand side using $\chi_4(m)$. Split on
$m\equiv1\pmod4$ or $m\equiv3\pmod4$, then use the appropriate form of
quadratic reciprocity.

## D31. `Formalism.LFunctionChainParameters.LHost.sgn2_toAdd_eq_ite`

For every $s\in\mathbb Z^\times$,

$$
\operatorname{toAdd}(\operatorname{sgn2}(s))
 =
 \begin{cases}
 0,& (s:\mathbb Z)=1,\\
 1,& (s:\mathbb Z)\ne1,
 \end{cases}
$$

where the values lie in $\mathbb Z/2\mathbb Z$. Proof: unfold `sgn2` and use
that $s=1$ iff its underlying integer is $1$.

## D32. `Formalism.LFunctionChainParameters.LHost.legU_of_modEq`

Let $N\ne0$, let $l$ be prime, let $l\mid N$, let $u\in U_N$, let
$k:\mathbb N$, and suppose

$$
v_N(u)\equiv k\pmod l.
$$

Then

$$
\bigl(\operatorname{legU}(N,l,h)(u):\mathbb Z\bigr)
 =
 \operatorname{jacobiSym}(k,l).
$$

Proof: unfold `legU` as the quadratic character composed with reduction modulo
$l$. Use the canonical representative and identify the Legendre symbol with
the Jacobi symbol.

## D33. `Formalism.LFunctionChainParameters.LHost.recMap_of_modEq`

Let $q,d$ be prime, let $N=\operatorname{hostN}(e,q,d)$ be nonzero, let
$u\in U_N$, and let $k_d,k_q,k_2:\mathbb N$ with $k_2$ coprime to
$2^{e+2}$. Suppose

$$
v_N(u)\equiv k_d\pmod d,\quad
 v_N(u)\equiv k_q\pmod q,\quad
 v_N(u)\equiv k_2\pmod{2^{e+2}}.
$$

Then

$$
\operatorname{toAdd}(\operatorname{recMap}(e,q,d,u))
 =
 \Bigl(
 \bigl(\varepsilon(\operatorname{jacobiSym}(k_d,d)),
       \varepsilon(\operatorname{jacobiSym}(k_q,q))\bigr),
 \operatorname{Additive.ofMul}
 \bigl(\operatorname{hcl}_e(\operatorname{unitOfCoprime}(k_2))\bigr)
 \Bigr),
$$

where $\varepsilon(J)=0$ if $J=1$ and $\varepsilon(J)=1$ otherwise.

Proof: unfold the sign components of `recMap` using D31. Apply D32 to the
$d$- and $q$-components. Apply D4 to identify the reduction modulo
$2^{e+2}$ with $\operatorname{unitOfCoprime}(k_2)$.

## D34. `Formalism.LFunctionChainParameters.LHost.unitOfCoprime_modEq`

Let $N\ne0$, let $m$ be coprime to $N$, and let $c\mid N$. Then

$$
v_N(\operatorname{unitOfCoprime}(m))\equiv m\pmod c.
$$

Proof: compute the underlying residue as $m\bmod N$ and reduce modulo $c$.

## D35. `Formalism.LFunctionChainParameters.LHost.ite_zmod2`

Let $J\in\mathbb Z$ with $J=1$ or $J=-1$. Then

$$
\bigl((\text{if }J=1\text{ then }0\text{ else }1)=0\bigr)
 \Longleftrightarrow J=1,
$$

and

$$
\bigl((\text{if }J=1\text{ then }0\text{ else }1)=1\bigr)
 \Longleftrightarrow J=-1,
$$

where the conditional values are in $\mathbb Z/2\mathbb Z$. Proof: split on
the two possibilities for $J$.

## D36. `Formalism.LFunctionChainParameters.LHost.reciprocity_kronecker`

The proposition `RecKronecker` holds. Explicitly, for $e,q,d:\mathbb N$ with
$q,d$ prime and $\text{HostHyp}(q,d)$, for every $m$ coprime to
$\operatorname{hostN}(e,q,d)$ and to $2^{e+2}$, let

$$
y=\operatorname{toAdd}\bigl(\operatorname{recMap}(e,q,d,
 \operatorname{unitOfCoprime}(m))\bigr).
$$

Then

$$
y_{1,1}=0 \Longleftrightarrow \operatorname{jacobiSym}(-d,m)=1,
$$

$$
y_{1,1}=1 \Longleftrightarrow \operatorname{jacobiSym}(-d,m)=-1,
$$

$$
y_{1,2}=0 \Longleftrightarrow \operatorname{jacobiSym}(-q,m)=1,
$$

$$
y_{1,2}=1 \Longleftrightarrow \operatorname{jacobiSym}(-q,m)=-1,
$$

and

$$
y_2=\operatorname{Additive.ofMul}
 \bigl(\operatorname{hcl}_e(\operatorname{unitOfCoprime}(m))\bigr).
$$

Proof: apply D33 with $k_d=k_q=k_2=m$, using D34 for the three
congruences. Rewrite $\operatorname{jacobiSym}(m,d)$ and
$\operatorname{jacobiSym}(m,q)$ using D30. Since the Jacobi symbols are
$\pm1$, D35 converts the two possible coordinate values into the stated
equivalences.

## D37. `Formalism.LFunctionChainParameters.LHost.sQ`

For a prime $l$, define a function

$$
\operatorname{sQ}_l:U_l\to\mathbb Z/2\mathbb Z
$$

by

$$
\operatorname{sQ}_l(x)
 =
 \operatorname{toAdd}\bigl(\operatorname{sgn2}
 (\operatorname{quadraticChar}(\mathbb Z/l\mathbb Z)(x))\bigr).
$$

Thus $\operatorname{sQ}_l(x)$ is the additive $\mathbb Z/2\mathbb Z$-valued
sign of the quadratic character of $x$ modulo $l$.

## D38. `Formalism.LFunctionChainParameters.LHost.sQ_one`

For prime $l$,

$$
\operatorname{sQ}_l(1)=0.
$$

Proof: unfold `sQ` and use that the quadratic character sends $1$ to $1$.

## D39. `Formalism.LFunctionChainParameters.LHost.exists_sQ_eq_one`

Let $l$ be prime and $l\ne2$. Then there exists $x\in U_l$ such that

$$
\operatorname{sQ}_l(x)=1.
$$

Proof: use the existence of a unit whose quadratic character is $-1$, then
compute its additive sign using D31.

## D40. `Formalism.LFunctionChainParameters.LHost.zmod_two_eq_zero_or_eq_one`

Every $a\in\mathbb Z/2\mathbb Z$ satisfies $a=0$ or $a=1$. Proof:
finite enumeration.

## D41. `Formalism.LFunctionChainParameters.LHost.exists_sQ_eq`

Let $l$ be prime and $l\ne2$. For every $a\in\mathbb Z/2\mathbb Z$
there exists $x\in U_l$ such that

$$
\operatorname{sQ}_l(x)=a.
$$

Proof: split $a=0$ or $a=1$ using D40; use D38 for $0$ and D39 for
$1$.

## D42. `Formalism.LFunctionChainParameters.LHost.recMap_apply`

Let $q,d$ be prime and let $u\in U_{\operatorname{hostN}(e,q,d)}$. Then

$$
\operatorname{toAdd}(\operatorname{recMap}(e,q,d,u))
 =
 \Bigl(
 \bigl(
 \operatorname{sQ}_d(\operatorname{red}_{d\mid \operatorname{hostN}}(u)),
 \operatorname{sQ}_q(\operatorname{red}_{q\mid \operatorname{hostN}}(u))
 \bigr),
 \operatorname{Additive.ofMul}
 \bigl(\operatorname{hcl}_e(
 \operatorname{red}_{2^{e+2}\mid \operatorname{hostN}}(u))\bigr)
 \Bigr).
$$

Proof: this is the componentwise definition of `recMap`.

## D43. `Formalism.LFunctionChainParameters.LHost.host_crt`

Let $e,q,d:\mathbb N$, let $\text{HostHyp}(q,d)$, and let
$x_2\in U_{2^{e+2}}$, $x_q\in U_q$, $x_d\in U_d$. Then there exists
$u\in U_{\operatorname{hostN}(e,q,d)}$ such that

$$
\operatorname{red}_{2^{e+2}\mid \operatorname{hostN}}(u)=x_2,\quad
 \operatorname{red}_{q\mid \operatorname{hostN}}(u)=x_q,\quad
 \operatorname{red}_{d\mid \operatorname{hostN}}(u)=x_d.
$$

Proof: use D24 to get pairwise coprimality of the three moduli. Apply D8 first
to combine the $2^{e+2}$- and $q$-parts, then again to combine with the
$d$-part. The projection identities follow by composing reductions.

## D44. `Formalism.LFunctionChainParameters.LHost.exists_hcl`

For every $e:\mathbb N$ and $t\in HA(e)$, there exists
$x_2\in U_{2^{e+2}}$ such that

$$
\operatorname{Additive.ofMul}(\operatorname{hcl}_e(x_2))=t.
$$

Proof: the quotient map defining `hcl` is surjective.

## D45. `Formalism.LFunctionChainParameters.LHost.recSurjective_valid`

The proposition `RecSurjective` holds: for every $e,q,d$ with $q,d$ prime
and $\text{HostHyp}(q,d)$, the map

$$
\operatorname{recMap}(e,q,d)
$$

is surjective.

Proof: given a target element, use D41 to choose the $d$- and
$q$-components of its $E_0$-part, and D44 to choose the
$2^{e+2}$-component of its $HA(e)$-part. D43 produces a unit with the
prescribed reductions, and D42 computes its image.

## D46. `Formalism.LFunctionChainParameters.LHost.mem_host_inertia_iff`

Assume $q,d$ prime, let $p:\mathbb N$, and let $x\in E_0\times HA(e)$.
Then

$$
x\in\operatorname{inertia}(\operatorname{hostData}(e,q,d),p)
 \quad\Longleftrightarrow\quad
 \exists u\in\operatorname{localUnits}(\operatorname{hostN}(e,q,d),p),\quad
 \operatorname{toAdd}(\operatorname{recMap}(e,q,d,u))=x.
$$

Proof: apply D14 to the map `recMap(e,q,d)` and the definition of
`hostData`.

## D47. `Formalism.LFunctionChainParameters.LHost.hcl_one`

For every $e:\mathbb N$,

$$
\operatorname{Additive.ofMul}(\operatorname{hcl}_e(1))=0
 \quad\text{in }HA(e).
$$

Proof: definitional.

## D48. `Formalism.LFunctionChainParameters.LHost.host_unram`

Let $\text{HostHyp}(q,d)$, let $p$ be prime, and suppose $p$ is coprime
to $\operatorname{hostN}(e,q,d)$. Then

$$
\operatorname{inertia}(\operatorname{hostData}(e,q,d),p)=\{0\}
$$

and

$$
\operatorname{frob}(\operatorname{hostData}(e,q,d),p)
 =
 \operatorname{toAdd}\bigl(\operatorname{recMap}(e,q,d,
 \operatorname{unitOfCoprime}(p))\bigr).
$$

Proof: the coprimality gives $p\nmid\operatorname{hostN}$. Apply D11 to the
modulus $\operatorname{hostN}$ to get trivial local units and the equality
of `frobUnit` with the reduction of $p$. Use D46 for the inertia subgroup
and compare units via extensionality for the Frobenius value.

## D49. `Formalism.LFunctionChainParameters.LHost.host_inertia_two`

Let $\text{HostHyp}(q,d)$ and $x\in E_0\times HA(e)$. Then

$$
x\in\operatorname{inertia}(\operatorname{hostData}(e,q,d),2)
 \quad\Longleftrightarrow\quad
 x_1=0,
$$

where $x_1\in E_0$ is the first coordinate of $x$.

Proof: D25 gives $\operatorname{ordCompl}_2(\operatorname{hostN})=qd$. Use
D46. In the forward direction, an element of `localUnits` reduces to $1$
modulo $qd$, hence modulo $q$ and $d$; D42 and D38 give first coordinate
$(0,0)$. In the reverse direction, use D44 and D43 to lift a suitable unit
with first coordinate zero; D25 and D34 verify membership in `localUnits`.

## D50. `Formalism.LFunctionChainParameters.LHost.host_inertia_q`

Let $\text{HostHyp}(q,d)$ and $x\in E_0\times HA(e)$. Then

$$
x\in\operatorname{inertia}(\operatorname{hostData}(e,q,d),q)
 \quad\Longleftrightarrow\quad
 x=0\ \text{or}\ x=\operatorname{sg}.
$$

Proof: D25 gives
$\operatorname{ordCompl}_q(\operatorname{hostN})=2^{e+2}d$. Use D46 and
D42. The $d$-component is $0$, the $HA$-component is zero, and the
$q$-component is $0$ or $1$ by D40. For the reverse inclusion, $0$ is
represented by the unit $1$; for `sg`, use D39 and D43 to lift a unit with
the required $q$-component.

## D51. `Formalism.LFunctionChainParameters.LHost.host_inertia_d`

Let $\text{HostHyp}(q,d)$ and $x\in E_0\times HA(e)$. Then

$$
x\in\operatorname{inertia}(\operatorname{hostData}(e,q,d),d)
 \quad\Longleftrightarrow\quad
 x=0\ \text{or}\ x=\operatorname{sgc0}.
$$

Proof: the same argument as D50, using
$\operatorname{ordCompl}_d(\operatorname{hostN})=2^{e+2}q$, D40, D39, and
D43.

## D52. `Formalism.LFunctionChainParameters.LHost.unitOfCoprime_one`

For every $c:\mathbb N$ and every proof that $1$ is coprime to $c$,

$$
\operatorname{unitOfCoprime}(1)=1.
$$

Proof: compare underlying units.

## D53. `Formalism.LFunctionChainParameters.LHost.host_frob_two`

If $\text{HostHyp}(q,d)$, then

$$
\operatorname{frob}(\operatorname{hostData}(e,q,d),2)=\operatorname{sg}.
$$

Proof: D25 gives the projection and complementary parts at $2$. Apply D10
to `frobUnit(hostN,2)`. Apply D33 with $k_d=k_q=2$ and $k_2=1$; use D26,
D27, D52, and D47. The resulting pair is `sg`.

## D54. `Formalism.LFunctionChainParameters.LHost.host_frob_q`

If $\text{HostHyp}(q,d)$ and $q$ is coprime to $2^{e+2}$, then

$$
\operatorname{frob}(\operatorname{hostData}(e,q,d),q)
 =
 \bigl((0,0),\operatorname{Additive.ofMul}
 (\operatorname{hcl}_e(\operatorname{unitOfCoprime}(q)))\bigr).
$$

Proof: use D25 at $q$, D10, and D33 with $k_d=q$, $k_q=1$, $k_2=q$.
Use D29, the trivial Jacobi symbol at $1$, and D47.

## D55. `Formalism.LFunctionChainParameters.LHost.host_frob_d`

If $\text{HostHyp}(q,d)$ and $d$ is coprime to $2^{e+2}$, then

$$
\operatorname{frob}(\operatorname{hostData}(e,q,d),d)
 =
 \bigl((0,1),\operatorname{Additive.ofMul}
 (\operatorname{hcl}_e(\operatorname{unitOfCoprime}(d)))\bigr).
$$

Proof: use D25 at $d$, D10, and D33 with $k_d=1$, $k_q=d$, $k_2=d$.
Use D28, the trivial Jacobi symbol at $1$, and D47.

## D56. `Formalism.LFunctionChainParameters.LHost.extension_local`

The proposition `HostLocal` holds. Thus, for every $e,q,d$ with $q,d$
prime and $\text{HostHyp}(q,d)$, the local data
$\operatorname{hostData}(e,q,d)$ satisfies the unramified condition, and the
inertia and Frobenius descriptions at $2$, at $q$, and at $d$, exactly as
stated in the reference definition of `HostLocal`.

Proof: combine D48 for unramified primes, D49 and D53 for $2$, D50 and D54
for $q$, and D51 and D55 for $d$.

## D57. `Formalism.LFunctionChainParameters.LHost.coprime_hostN`

Let $\text{HostHyp}(q,d)$, let $p$ be prime, and suppose $p\ne2$,
$p\ne q$, and $p\ne d$. Then

$$
\gcd(p,\operatorname{hostN}(e,q,d))=1.
$$

Proof: $\operatorname{hostN}=2^{e+2}qd$. Since $p$ is a prime different
from $2,q,d$, it is coprime to each factor, hence to the product.

## D58. `Formalism.LFunctionChainParameters.LHost.extension_facts`

The proposition `HostFactsHost` holds: for every $e,q,d$ with $q,d$ prime
and $\text{HostHyp}(q,d)$, the structure `HostFacts` holds for
$\operatorname{hostData}(e,q,d)$.

Proof: use D24 for the inequalities, D48 and D57 for the unramified field,
D49 and D53 for the splitting conditions at $2$, D50 and D54 for the
splitting conditions at $q$, and D51 for the inertia-at-$d$ field.

## D59. `Formalism.LFunctionChainParameters.LHost.balance_for_extension`

The proposition `BalanceHost` holds. Explicitly, for every $e,q,d$ with
$q,d$ prime and $\text{HostHyp}(q,d)$, for every additive character
functional $\ell$, real $a$, $t\in HA(e)$, and weight
$w:E_0\times HA(e)\to\mathbb R$, if $0<a$ and $w(\rho)>0$ for all
$\rho\in\operatorname{InPhi}$, then for every $N$ satisfying
$a/w(\rho)\le N$ for all $\rho\in\operatorname{InPhi}$,

$$
\operatorname{ASK}(\operatorname{hostData}(e,q,d),N,a,t,w)
 -
 \operatorname{MAIN}(\ell,a,w)
 =
 \operatorname{De}(\operatorname{hostData}(e,q,d),\ell,a,t,w).
$$

Proof: apply the reference theorem `characterSumData.colour_balance` to
$\operatorname{hostData}(e,q,d)$, using D58 to supply `HostFacts`.

## D60. `Formalism.LFunctionChainParameters.LHost.chC_val`

For $g\in E_0\times H$,

$$
\operatorname{chC}(g)
 =
 \begin{cases}
 1,& g_{1,1}=0,\\
 -1,& g_{1,1}\ne0.
 \end{cases}
$$

Proof: definitional.

## D61. `Formalism.LFunctionChainParameters.LHost.chC_trivial_two`

If $\text{HostHyp}(q,d)$, then for every $x$ in the inertia subgroup at
$2$,

$$
\operatorname{chC}(x)=1.
$$

Proof: D49 rewrites $x\in\operatorname{inertia}(2)$ as $x_1=0$; then D60
gives $1$.

## D62. `Formalism.LFunctionChainParameters.LHost.chC_trivial_q`

If $\text{HostHyp}(q,d)$, then for every $x$ in the inertia subgroup at
$q$,

$$
\operatorname{chC}(x)=1.
$$

Proof: D50 splits $x=0$ or $x=\operatorname{sg}$; D60 gives $1$ in both
cases.

## D63. `Formalism.LFunctionChainParameters.LHost.chC_nontrivial_d`

If $\text{HostHyp}(q,d)$, then $\operatorname{chC}$ is not trivial on the
inertia subgroup at $d$:

$$
\neg\bigl(\forall x\in\operatorname{inertia}
 (\operatorname{hostData}(e,q,d),d),\ \operatorname{chC}(x)=1\bigr).
$$

Proof: D51 shows $\operatorname{sgc0}$ lies in this inertia subgroup, while
D60 gives $\operatorname{chC}(\operatorname{sgc0})=-1$.

## D64. `Formalism.LFunctionChainParameters.LHost.jac_self`

For $d:\mathbb N$ with $1<d$,

$$
\operatorname{jacobiSym}(d,d)=0.
$$

Proof: reduce the first argument modulo $d$ and use the Jacobi symbol at
zero.

## D65. `Formalism.LFunctionChainParameters.LHost.cosetMean_chC`

Let $\text{HostHyp}(q,d)$, let $p$ be prime, and let $i\ne0$. Then

$$
\operatorname{cosetMean}
 \bigl(\operatorname{inertia}(\operatorname{hostData}(e,q,d),p),
 i\cdot\operatorname{frob}(\operatorname{hostData}(e,q,d),p),
 \operatorname{chC}\bigr)
 =
 \bigl(\operatorname{jacobiSym}(p,d)^i\bigr)_{\mathbb C}.
$$

Proof: split into four cases. If $p=d$, use D63, D64, and zero powers. If
$p=2$, use D61, additivity, D53, D26, and D60. If $p=q$, use D62,
additivity, D54, D29, and D60. Otherwise use D57 and D48 to reduce to the
unramified case, then D17, D33 with $k_d=k_q=k_2=p$, D34, D60, and D35.

## D66. `Formalism.LFunctionChainParameters.LHost.character_conductor`

The proposition `ChConductor` holds: for every $e,q,d$ with $q,d$ prime
and $\text{HostHyp}(q,d)$,

$$
\operatorname{conductor}
 \bigl(\operatorname{dirChar}(\operatorname{recMap}(e,q,d),
 \operatorname{chC})\bigr)=d,
$$

and for every $n\ne0$,

$$
\operatorname{primVal}(\operatorname{hostData}(e,q,d),
 \operatorname{chC},n)
 =
 \bigl(\operatorname{jacobiSym}(n,d)\bigr)_{\mathbb C}.
$$

Proof: for the conductor, apply D16 to $p=2$ and $p=q$ using D61 and D62
to obtain that $2$ and $q$ do not divide the conductor. Use D63 and D16 to
show $d\mid\operatorname{conductor}$. Since the conductor divides
$\operatorname{hostN}=2^{e+2}qd$ and is coprime to $2^{e+2}$ and $q$, it
equals $d$. For primitive values, decompose $n$ into prime factors and
apply D65 to each prime factor.

## D67. `Formalism.LFunctionChainParameters.LHost.dirichlet_character_injective`

The proposition `DirCharInjective` holds: for every $e,q,d$ with $q,d$
prime and $\text{HostHyp}(q,d)$, the map

$$
\psi\longmapsto
 \operatorname{dirChar}(\operatorname{recMap}(e,q,d),\psi)
$$

is injective.

Proof: if two additive characters give the same Dirichlet character, use D45
to write any element as $\operatorname{toAdd}(\operatorname{recMap}(e,q,d,u))$.
Apply D13 to both characters at $u$; equality of the Dirichlet characters
then gives equality of the additive characters at that element.

## D68. `Formalism.LFunctionChainParameters.LHost.sign_injective`

For $s,s'\in\mathbb Z^\times$, if

$$
\operatorname{toAdd}(\operatorname{sgn2}(s))
 =
 \operatorname{toAdd}(\operatorname{sgn2}(s')),
$$

then $s=s'$. Proof: finite enumeration of $\mathbb Z^\times$.

## D69. `Formalism.LFunctionChainParameters.LHost.sgn2_toAdd_surjective`

For every $x\in\mathbb Z/2\mathbb Z$, there exists
$s\in\mathbb Z^\times$ such that

$$
\operatorname{toAdd}(\operatorname{sgn2}(s))=x.
$$

Proof: finite enumeration.

## D70. `Formalism.LFunctionChainParameters.LHost.galois_map_mul`

For every $e$ and $g,g'\in GG(e)$,

$$
\operatorname{galoisToProduct}_e(gg')
 =
 \operatorname{galoisToProduct}_e(g)
 +
 \operatorname{galoisToProduct}_e(g').
$$

Proof: unfold `galoisToProduct`; use componentwise multiplication in the
product group and multiplicativity of `sgn2`.

## D71. `Formalism.LFunctionChainParameters.LHost.galois_map_one`

For every $e$,

$$
\operatorname{galoisToProduct}_e(1)=0.
$$

Proof: unfold `galoisToProduct` and simplify using multiplicativity.

## D72. `Formalism.LFunctionChainParameters.LHost.galois_map_injective`

For every $e$, the map $\operatorname{galoisToProduct}_e$ is injective.

Proof: equality of images gives equality of the two $E_0$-coordinates and the
$HA(e)$-coordinate. Use D68 twice to recover the two $\mathbb Z^\times$
coordinates, and injectivity of `Additive.ofMul` for the $HA(e)$-coordinate.

## D73. `Formalism.LFunctionChainParameters.LHost.galois_map_iso`

The proposition `GaloisToProductIsIso` holds: for every $e$,
$\operatorname{galoisToProduct}_e$ is bijective and satisfies the additivity
formula of D70.

Proof: injectivity is D72 and additivity is D70. For surjectivity, use D69 to
choose preimages of the two $\mathbb Z/2\mathbb Z$-coordinates and
`Additive.toMul` for the $HA(e)$-coordinate.

## D74. `Formalism.LFunctionChainParameters.LHost.galois_map_apply`

For every $e$ and $g\in GG(e)$,

$$
\operatorname{galoisToProduct}_e(g)
 =
 \Bigl(
 \bigl(\varepsilon((g_{1,2}:\mathbb Z)=1),
       \varepsilon((g_{1,1}:\mathbb Z)=1)\bigr),
 \operatorname{Additive.ofMul}(g_2)
 \Bigr),
$$

where $\varepsilon$ is $0$ when the stated condition holds and $1$
otherwise. Proof: unfold `galoisToProduct` and apply D31 twice.

## D75. `Formalism.LFunctionChainParameters.LHost.galE_mul'`

Let $\text{HostHyp}(q,d)$, let $h_L:\text{IsLayer}(e+2,q,d,\zeta,a,b)$,
and let $\sigma,\tau\in\operatorname{Gal}(\operatorname{hostE}(\zeta,a,b)/ \mathbb Q)$. Then

$$
\operatorname{galE}_{e,\zeta,a,b}(\sigma\tau)
 =
 \operatorname{galE}_{e,\zeta,a,b}(\sigma)\,
 \operatorname{galE}_{e,\zeta,a,b}(\tau).
$$

Proof: this is the multiplicativity component of the reference theorem
`hostGalois`, applied to `HostHyp.toHypOdd` and $h_L$.

## D76. `Formalism.LFunctionChainParameters.LHost.galE_one'`

Let $\text{HostHyp}(q,d)$ and
$h_L:\text{IsLayer}(e+2,q,d,\zeta,a,b)$. Then

$$
\operatorname{galE}_{e,\zeta,a,b}(1)=1.
$$

Proof: apply D75 with $\sigma=\tau=1$ and cancel.

## D77. `Formalism.LFunctionChainParameters.LHost.galois_map_mul_inv`

Let $\text{HostHyp}(q,d)$, $h_L:\text{IsLayer}(e+2,q,d,\zeta,a,b)$, and
$\sigma,\tau\in\operatorname{Gal}(\operatorname{hostE}(\zeta,a,b)/ \mathbb Q)$. Then

$$
\operatorname{galoisToProduct}_e
 \bigl(\operatorname{galE}_{e,\zeta,a,b}(\sigma\tau^{-1})\bigr)
 =
 \operatorname{galoisToProduct}_e
 \bigl(\operatorname{galE}_{e,\zeta,a,b}(\sigma)\bigr)
 -
 \operatorname{galoisToProduct}_e
 \bigl(\operatorname{galE}_{e,\zeta,a,b}(\tau)\bigr).
$$

Proof: rewrite as an additive equality, use D70 and D75, and simplify
$\tau\tau^{-1}=1$.

## D78. `Formalism.LFunctionChainParameters.LHost.sgn2_toAdd_eq_zero_iff`

For every $s\in\mathbb Z^\times$,

$$
\operatorname{toAdd}(\operatorname{sgn2}(s))=0
 \quad\Longleftrightarrow\quad
 s=1.
$$

Proof: finite enumeration.

## D79. `Formalism.LFunctionChainParameters.LHost.galois_map_first_eq_zero_iff`

For every $e$ and $g\in GG(e)$,

$$
(\operatorname{galoisToProduct}_e(g))_1=0
 \quad\Longleftrightarrow\quad
 g_1=1.
$$

Here the left zero is in $E_0$, and the right $1$ is in
$\mathbb Z^\times\times\mathbb Z^\times$. Proof: unfold the first coordinate
as a pair, use pair extensionality, and apply D78 twice.

## D80. `Formalism.LFunctionChainParameters.LHost.galois_map_sign`

For every $e$,

$$
\operatorname{galoisToProduct}_e
 (\operatorname{FrobeniusOrbits.sg}(e))
 =
 \operatorname{sg},
$$

where the right-hand `sg` is the element $((0,1),0)$ of
$E_0\times HA(e)$. Proof: apply D74 and simplify.

## D81. `Formalism.LFunctionChainParameters.LHost.galois_map_complex_conjugation`

For every $e$,

$$
\operatorname{galoisToProduct}_e\bigl(((1,-1),1)\bigr)
 =
 \operatorname{sgc0}.
$$

Proof: apply D74 and simplify.

## D82. `Formalism.LFunctionChainParameters.LHost.field_inertia`

Let $\text{HostHyp}(q,d)$, let
$h_L:\text{IsLayer}(e+2,q,d,\zeta,a,b)$, let $p$ be prime, let $P$ be a
prime ideal of the ring of integers of $\operatorname{hostE}(\zeta,a,b)$
lying over $(p)$, and let
$\sigma\in\operatorname{Gal}(\operatorname{hostE}(\zeta,a,b)/\mathbb Q)$.
Then

$$
\bigl(\forall x,\ \sigma x-x\in P\bigr)
 \quad\Longleftrightarrow\quad
 \operatorname{galoisToProduct}_e
 (\operatorname{galE}_{e,\zeta,a,b}(\sigma))
 \in
 \operatorname{inertia}(\operatorname{hostData}(e,q,d),p).
$$

Proof: use the reference theorem `hostInertia` and D72. Split on $p=2$,
$p=q$, $p=d$, and the remaining case. In the special cases use the
corresponding parts of `hostInertia`, D49–D51, D71, D80, D81, and injectivity
of `galoisToProduct`. In the unramified case use `hostFrob_of`, D48, D71,
D76, and injectivity.

## D83. `Formalism.LFunctionChainParameters.LHost.field_frob_of`

Let $\text{HostHyp}(q,d)$, $h_L:\text{IsLayer}(e+2,q,d,\zeta,a,b)$, let
$p$ be prime, let $P$ be a prime ideal over $(p)$, let $\sigma_0$ be an
arithmetic Frobenius at $P$, and suppose

$$
\operatorname{galoisToProduct}_e
 (\operatorname{galE}_{e,\zeta,a,b}(\sigma_0))
 -
 \operatorname{frob}(\operatorname{hostData}(e,q,d),p)
 \in
 \operatorname{inertia}(\operatorname{hostData}(e,q,d),p).
$$

Then for every $\sigma$,

$$
\operatorname{IsArithFrobAt}(\sigma,P)
 \quad\Longleftrightarrow\quad
 \operatorname{galoisToProduct}_e
 (\operatorname{galE}_{e,\zeta,a,b}(\sigma))
 -
 \operatorname{frob}(\operatorname{hostData}(e,q,d),p)
 \in
 \operatorname{inertia}(\operatorname{hostData}(e,q,d),p).
$$

Proof: for the forward direction, $\sigma\sigma_0^{-1}$ lies in the inertia
subgroup; translate via D82 and D77 and add the assumed difference for
$\sigma_0$. For the reverse direction, subtract the assumed difference for
$\sigma_0$, use D77 and D82 to show $\sigma\sigma_0^{-1}$ is inertial,
and apply the reference theorem `FrobeniusOrbits.Frob.frob_mul_inertia`.

## D84. `Formalism.LFunctionChainParameters.LHost.exists_frob_odd`

Let $\text{HostHyp}(q,d)$, let
$h_L:\text{IsLayer}(e+2,q,d,\zeta,a,b)$, let $p$ be prime with
$p\ne2$, and let $P$ be a prime ideal over $(p)$. Then there exists
$\sigma_0\in\operatorname{Gal}(\operatorname{hostE}(\zeta,a,b)/\mathbb Q)$
such that:
- $\sigma_0$ is an arithmetic Frobenius at $P$;
- for every proof that $p$ is coprime to $2^{e+2}$,
  

$$
(\operatorname{galE}_{e,\zeta,a,b}(\sigma_0))_2
   =
   \operatorname{hcl}_e(\operatorname{unitOfCoprime}(p));
$$

- if $p\ne q$, then
  

$$
((\operatorname{galE}_{e,\zeta,a,b}(\sigma_0))_{1,1}:\mathbb Z)
   =
   \operatorname{jacobiSym}(-q,p);
$$

- if $p\ne d$, then
  

$$
((\operatorname{galE}_{e,\zeta,a,b}(\sigma_0))_{1,2}:\mathbb Z)
   =
   \operatorname{jacobiSym}(-d,p).
$$

Proof: choose a prime $Q$ of the ring of integers of $L$ lying over $P$.
Since the residue field is finite, choose an arithmetic Frobenius $\tau$ at
$Q$. Let $\sigma_0$ be the restriction of $\tau$ to
$\operatorname{hostE}(\zeta,a,b)$; it is an arithmetic Frobenius at $P$.
Use the reference theorem `hostGalSpec` to express `galE` of $\sigma_0$ via
`galMap` of $\tau$. The $HA$-component is computed by
`odd_cyc_frob`; the two sign components are computed by `odd_frob_sgn`, using
$a^2=-q$, $b^2=-d$, and the hypotheses $p\ne q$, $p\ne d$.

## D85. `Formalism.LFunctionChainParameters.LHost.exists_frob_two`

Let $\text{HostHyp}(q,d)$, let
$h_L:\text{IsLayer}(e+2,q,d,\zeta,a,b)$, and let $P$ be a prime ideal over
$(2)$. Then there exists
$\sigma_0\in\operatorname{Gal}(\operatorname{hostE}(\zeta,a,b)/\mathbb Q)$
such that $\sigma_0$ is an arithmetic Frobenius at $P$ and

$$
(\operatorname{galE}_{e,\zeta,a,b}(\sigma_0))_1=(-1,1).
$$

Proof: choose an arithmetic Frobenius $\sigma_0$ at $P$. Apply the
reference theorem `hostDecomp` at $p=2$ to the stabilizer of $P$. Since
$\sigma_0$ is a Frobenius, it lies in that stabilizer, so `galE` of
$\sigma_0$ lies in `Psi`. The reference lemma `mem_Psi_iff` gives that the
second coordinate of the $G_0$-part is $1$. If the first coordinate were
$1$, then `galE` of $\sigma_0$ would be $1$, making $\sigma_0$
trivial modulo $P$. Using the integrality of $(1+a_E)/2$ and
`odd_intCast_mem_iff` gives a contradiction with the congruence conditions at
$2$. Hence the first coordinate is $-1$.

## D86. `Formalism.LFunctionChainParameters.LHost.extension_data_field`

The proposition `HostDataField` holds. Explicitly, for every $e,q,d$ with
$q,d$ prime and $\text{HostHyp}(q,d)$, every layer
$(L,\zeta,a,b)$ with $\text{IsLayer}(e+2,q,d,\zeta,a,b)$, every prime
$p$, every prime ideal $P$ over $(p)$, and every
$\sigma\in\operatorname{Gal}(\operatorname{hostE}(\zeta,a,b)/\mathbb Q)$,
one has:

$$
\bigl(\forall x,\ \sigma x-x\in P\bigr)
 \quad\Longleftrightarrow\quad
 \operatorname{galoisToProduct}_e
 (\operatorname{galE}_{e,\zeta,a,b}(\sigma))
 \in
 \operatorname{inertia}(\operatorname{hostData}(e,q,d),p),
$$

and

$$
\operatorname{IsArithFrobAt}(\sigma,P)
 \quad\Longleftrightarrow\quad
 \operatorname{galoisToProduct}_e
 (\operatorname{galE}_{e,\zeta,a,b}(\sigma))
 -
 \operatorname{frob}(\operatorname{hostData}(e,q,d),p)
 \in
 \operatorname{inertia}(\operatorname{hostData}(e,q,d),p).
$$

Proof: the first equivalence is D82. For the second, split on $p=2$. If
$p=2$, use D85 to obtain an arithmetic Frobenius $\sigma_0$ whose image has
first coordinate $(-1,1)$. Then D53, D49, D74, and D80 show that the
difference of the images of $\sigma_0$ and `frob(2)` lies in the inertia
subgroup; apply D83. If $p\ne2$, use D84 to obtain an arithmetic Frobenius
$\sigma_0$ with the stated sign and $HA$-component. Split further on
$p=q$, $p=d$, and the remaining case. In each case use D54 or D55, D50 or
D51, D33, D34, D30, D26–D29, and D35 to verify the required difference lies
in the inertia subgroup, and then apply D83.
