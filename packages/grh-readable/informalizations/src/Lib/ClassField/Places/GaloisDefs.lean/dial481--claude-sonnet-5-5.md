---
module: "src/Lib/ClassField/Places/GaloisDefs.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4381effb2bdf9f8b3dc209ae99456d993a81b910d8aee3706e91a7c837f4d8ab", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 35, "undecided": 24, "verified": 5, "wrong": 6}
---

# Setting

- The whole module is one noncomputable section.
- The namespaces NumberField, Pointwise, MulAction, Units, MulSemiringAction, ValuationSubring and SetLike are open. All declarations lie in the namespace `New`, which is opened in two separate blocks.
- Notation: $\mathbb Z_l$ is the ring of $l$-adic integers, and $\mathcal O_K$ is the ring of integers of a number field $K$.
- `New.Ω` (D1) is a concrete type, and it lies in `Type`. After D4 a variable named $\Omega$ is introduced, which shadows it. From then on $\Omega$ means an arbitrary field, not the concrete one.
- Variables introduced after D4:
  - $O$ and $\Gamma$ are in `Type*`.
  - $K$ and $\Omega$ are in `Type*`, and $\Omega$ is an output parameter. The same holds for $K$ as declared in the source.
  - $\Gamma$ is a group, $K$ and $\Omega$ are fields, and $\Omega$ is a $K$-algebra.
  - $\Gamma$ acts on $\Omega$ by a multiplicative semiring action, i.e. by ring automorphisms.
  - $l\in\mathbb N$, with an instance recording that $l$ is prime.
  - $O$ is a commutative ring and a $\mathbb Z_l$-algebra.
- Later, $\Omega$ becomes implicit, and $A$ is an explicit valuation subring of $\Omega$. Then $\Gamma$ and $K$ become implicit, and $v$ is a height-one prime of $\mathcal O_K$, used only in D16.
- For a valuation subring $A$ I write $A(x)$ for $A.\mathrm{valuation}(x)$. This is the coercion of D9.

# D1. `New.Ω`

$\Omega$ is defined as the algebraic closure of $\mathbb Q$, as a type in `Type`. The instances Field, IsAlgClosed and CharZero are derived for it.

# D2. `New.instIsAlgebraicRatΩ`

This is an instance stating that $\Omega$ is algebraic over $\mathbb Q$. The proof is the library fact that an algebraic closure of $\mathbb Q$ is algebraic over $\mathbb Q$.

# D3. `New.ClosurePlace`

This is an abbreviation, in `Type`, for the type of valuation subrings of the concrete $\Omega$ of D1.

# D4. `New.IsComplexConj`

- Parameters: a type $\Gamma$ in `Type*` (implicit), a scalar action of $\Gamma$ on the concrete $\Omega$, and an explicit $c\in\Gamma$.
- It is a proposition: there exists a ring homomorphism $j:\Omega\to\mathbb C$ such that $j(c\cdot x)=\overline{j(x)}$ for all $x\in\Omega$.

# D5. `New.DiscreteUnits`

- The parameter is an explicit field $\Omega$.
- It is an abbreviation for the unit group $\Omega^\times$ regarded as an additive group.

# D6. `New.instTopologicalSpaceDiscreteUnits`

This instance gives `DiscreteUnits Ω` the bottom topology, which is the discrete one.

# D7. `New.instDiscreteTopologyDiscreteUnits`

This instance states that `DiscreteUnits Ω` is a discrete space. It holds by reflexivity, since the topology was defined as the bottom one.

# D8. `New.IsProGalois`

- Explicit parameters: $\Gamma$, $K$, $\Omega$.
- Instances: $\Gamma$ a group, $K$ and $\Omega$ fields, $\Omega$ a $K$-algebra, $\Gamma$ acting on $\Omega$ by ring automorphisms, and a topology on $\Gamma$.
- It is a Prop-valued class extending the following:
  - $\Gamma$ is a Galois group of $\Omega$ over $K$ (`IsGaloisGroup`).
  - $\Omega/K$ is Galois.
  - $\Gamma$ is a topological group.
  - $\Gamma$ is compact.
  - $\Gamma$ is totally disconnected.
- One further field, `isOpen_stabilizer`: for every $x\in\Omega$, the stabilizer of $x$ in $\Gamma$ is open.

# D9. `New.instCoeFunValuationSubringForallValueGroup_lib`

This is a scoped instance (scoped to `New`). For a field $\Omega$ it lets a valuation subring $A$ be applied as a function. The function is $x\mapsto A.\mathrm{valuation}(x)$, valued in $A.\mathrm{ValueGroup}$.

# D10. `New.decompGroup`

- Parameters: $\Gamma$ explicit, $\Omega$ implicit, $A$ explicit.
- It is an abbreviation for the stabilizer subgroup of $A$ in $\Gamma$, for the pointwise action of $\Gamma$ on valuation subrings of $\Omega$.

# D11. `New.valuationVia`

- Parameters: $K$ explicit, $\Omega$ implicit, $A$ explicit, and $x\in K$ explicit. The instances are fields $K$, $\Omega$ and a $K$-algebra structure on $\Omega$.
- Its value is $A(\iota(x))$ in $A.\mathrm{ValueGroup}$, where $\iota:K\to\Omega$ is the structure map. It is an abbreviation.

# D12. `New.valRingBelow`

- Parameters: $K$ explicit and $A$ explicit, with $\Omega$ implicit.
- It is an abbreviation for the valuation subring of $K$ of the valuation $x\mapsto A(\iota(x))$ on $K$. This valuation is the pullback of $A.\mathrm{valuation}$ along $\iota$.

# D13. `New.IsLocalGalois`

- Parameters: $\Gamma$ and $K$ explicit and $\Omega$ implicit. $A$ is a valuation subring of $\Omega$, an output parameter, explicit. There is a topology on $\Gamma$ and the standing instances.
- It is a class extending `IsProGalois Γ K Ω`, together with the assertions that $\Omega$ is algebraically closed and of characteristic zero.
- Fields, in order:
  1. `mem_decompGroup`: every $g\in\Gamma$ lies in `decompGroup Γ A`. That is, all of $\Gamma$ stabilizes $A$.
  2. `isDiscreteValuationRing`: the ring `valRingBelow K A` is a discrete valuation ring.
  3. `finite_residue`: the residue field of `valRingBelow K A` is finite.

# D14. `New.unitsRep`

- $\Gamma$ and $\Omega$ are implicit, with the standing instances.
- It is a $\mathbb Z$-linear representation of $\Gamma$ on `DiscreteUnits Ω`, i.e. on $\Omega^\times$ written additively.
- It is built from the action of $\Gamma$ on $\Omega^\times$ by $g\cdot u=g(u)$. This is a multiplicative-distributive action through the action on $\Omega$. The library construction turning such an action into a representation on the additivized group is then applied.

# D15. `New.IsFrob`

- Parameters: $A$ explicit, $q\in\mathbb N$, $\sigma\in\Gamma$. $\Gamma$ and $\Omega$ are implicit.
- It is a proposition, the conjunction of two conditions:
  - $\sigma\in\mathrm{decompGroup}\,\Gamma\,A$.
  - For every $x\in\Omega$ with $A(x)\le1$, $A(\sigma\cdot x-x^q)<1$.

# D16. `New.IsPlaceOver`

- Parameters: $A$ explicit, and $v$ explicit, a height-one prime of $\mathcal O_K$. $K$ and $\Omega$ are implicit, with $\Omega$ a $K$-algebra.
- It is a proposition: for each $x\in\mathcal O_K$, $A(\iota(x))<1$ if and only if $x$ lies in the ideal of $v$.

# Variables for the lemmas

From here on:

- $O$ and $l$ are as before, with their instances.
- $\Gamma$, $K$, $\Omega$ and $A$ are implicit.
- $q\in\mathbb N$, and $\sigma,\tau,g\in\Gamma$.
- A second group $\Gamma'$ acts on a second field $\Omega'$, both in `Type*`.
- $\varphi:\Gamma'\to\Gamma$ is an arbitrary function (not assumed to be a homomorphism).
- $j:\Omega\to\Omega'$ is a ring homomorphism.
- $A'$ is a valuation subring of $\Omega'$.
- $q'\in\mathbb N$.

# D17. `New.IsFrob.mem_decompGroup`

If $\mathrm{IsFrob}(A,q,\sigma)$, then $\sigma\in\mathrm{decompGroup}\,\Gamma\,A$. The proof takes the first component of the conjunction.

# D18. `New.IsFrob.valuation_sub_pow_lt_one`

If $\mathrm{IsFrob}(A,q,\sigma)$ and $x\in\Omega$ with $A(x)\le1$, then $A(\sigma\cdot x-x^q)<1$. The proof applies the second component to $x$.

# D19. `New.mem_decompGroup_iff`

$\sigma\in\mathrm{decompGroup}\,\Gamma\,A$ if and only if for all $x\in\Omega$, $\sigma\cdot x\in A\iff x\in A$. The proof converts equality of subrings into equality of their underlying sets, then applies the criterion for membership in the stabilizer of a set.

# D20. `New.smul_eq_comap`

$g\cdot A$ equals the pullback of $A$ along the ring homomorphism $x\mapsto g^{-1}\cdot x$. The proof checks equality of underlying sets, using the fact that the translate $g\cdot S$ of a set is the preimage of $S$ under $g^{-1}$.

# D21. `New.conj_mem_decompGroup_smul`

If $\sigma\in\mathrm{decompGroup}\,\Gamma\,A$, then $g\sigma g^{-1}\in\mathrm{decompGroup}\,\Gamma\,(g\cdot A)$. The proof unfolds stabilizer membership. It uses compatibility of the action with products and the fact $\sigma\cdot A=A$, so that $(g\sigma g^{-1})\cdot(g\cdot A)=g\cdot A$.

# D22. `New.isEquiv_comap`

The valuation of the valuation subring $A'.\mathrm{comap}\,j$ of $\Omega$ is equivalent to the pullback along $j$ of $A'.\mathrm{valuation}$.

The proof uses the criterion that two valuations are equivalent once each has value $\le1$ exactly where the other does. For each $x$, both conditions reduce to $j(x)\in A'$, by the characterization of $\le1$ as membership in the subring, the definition of the pullback subring, and the definition of the pullback valuation.

# D23. `New.comap_apply_lt_one_iff`

For $x\in\Omega$, $(A'.\mathrm{comap}\,j)(x)<1\iff A'(j(x))<1$. This follows from D22, since equivalent valuations take value $<1$ at the same elements.

# D24. `New.smul_apply_smul_lt_one_iff`

For $g\in\Gamma$ and $x\in\Omega$, $(g\cdot A)(g\cdot x)<1\iff A(x)<1$.

The proof rewrites $g\cdot A$ with D20 and applies D23. This leaves the condition $A(g^{-1}\cdot(g\cdot x))<1$, which simplifies to $A(x)<1$.

# D25. `New.decompGroup.map`

- Hypotheses:
  - Equivariance: $j(\varphi(g)\cdot x)=g\cdot j(x)$ for all $g\in\Gamma'$ and $x\in\Omega$.
  - A valuation subring $A'$ of $\Omega'$, an element $s\in\Gamma'$, and $s\in\mathrm{decompGroup}\,\Gamma'\,A'$.
- Conclusion: $\varphi(s)\in\mathrm{decompGroup}\,\Gamma\,(A'.\mathrm{comap}\,j)$.
- Proof: use D19 for both the hypothesis and the goal. For $x\in\Omega$, membership of $\varphi(s)\cdot x$ in the pullback means $j(\varphi(s)\cdot x)\in A'$. By equivariance this is $s\cdot j(x)\in A'$, which by the hypothesis on $s$ is equivalent to $j(x)\in A'$, i.e. $x\in A'.\mathrm{comap}\,j$.

# D26. `New.IsFrob.map`

- Hypotheses: the same equivariance, a valuation subring $A'$ of $\Omega'$, $s\in\Gamma'$, and $\mathrm{IsFrob}(A',q,s)$.
- Conclusion: $\mathrm{IsFrob}(A'.\mathrm{comap}\,j,\,q,\,\varphi(s))$.
- Proof:
  - The first component is D25 applied to the decomposition-group membership from D17.
  - For the second, let $x\in\Omega$ with $(A'.\mathrm{comap}\,j)(x)\le1$. Then $A'(j(x))\le1$, since both conditions say $j(x)\in A'$.
  - Because $j$ is a ring homomorphism and by equivariance, $j(\varphi(s)\cdot x-x^q)=s\cdot j(x)-j(x)^q$.
  - By D23 the goal becomes $A'(s\cdot j(x)-j(x)^q)<1$, which is D18 for $s$ at the element $j(x)$.

# D27. `New.IsFrob.conj`

If $\mathrm{IsFrob}(A,q,\sigma)$ and $g\in\Gamma$, then $\mathrm{IsFrob}(g\cdot A,\,q,\,g\sigma g^{-1})$.

Proof:

- The first component is D21 applied to D17.
- For $x$ with $(g\cdot A)(x)\le1$, put $y=g^{-1}\cdot x$. Then $y\in A$, so $A(y)\le1$, because $x\in g\cdot A$ iff $g^{-1}\cdot x\in A$.
- Expanding the action and using that $\Gamma$ acts by ring automorphisms gives $(g\sigma g^{-1})\cdot x-x^q=g\cdot(\sigma\cdot y-y^q)$.
- By D18, $A(\sigma\cdot y-y^q)<1$. Then D24 transports this to $(g\cdot A)\bigl(g\cdot(\sigma\cdot y-y^q)\bigr)<1$.

# D28. `New.IsFrob.mul_iff`

Assume $\mathrm{IsFrob}(A,q,\sigma)$. Then $\mathrm{IsFrob}(A,\,qq',\,\sigma\tau)\iff\mathrm{IsFrob}(A,q',\tau)$.

Proof:

- The decomposition-group part: since $\sigma$ lies in the subgroup, $\sigma\tau$ lies in it iff $\tau$ does.
- For the valuation part, fix $x$ with $A(x)\le1$.
- Then $A(x^{q'})\le1$, so D18 applied to $x^{q'}$ gives $A(\sigma\cdot x^{q'}-(x^{q'})^q)<1$. That is, this element is a nonunit of $A$.
- The identity $(\sigma\tau)\cdot x-x^{qq'}=\sigma\cdot(\tau\cdot x-x^{q'})+\bigl(\sigma\cdot x^{q'}-(x^{q'})^q\bigr)$ holds, using $(x^{q'})^q=x^{qq'}$.
- Adding a nonunit does not change whether an element is a nonunit. Hence $A((\sigma\tau)\cdot x-x^{qq'})<1\iff A(\sigma\cdot(\tau\cdot x-x^{q'}))<1$.
- Since $\sigma\cdot A=A$, the right side is equivalent to $(\sigma\cdot A)(\sigma\cdot(\tau\cdot x-x^{q'}))<1$.
- By D24 this is equivalent to $A(\tau\cdot x-x^{q'})<1$.

# D29. `New.isFrob_one_one`

$\mathrm{IsFrob}(A,1,1)$ holds. The identity lies in the decomposition group. For the second part, $1\cdot x-x^1=0$, which has valuation $<1$.

# D30. `New.IsFrob.pow`

If $\mathrm{IsFrob}(A,q,\sigma)$ and $n\in\mathbb N$, then $\mathrm{IsFrob}(A,q^n,\sigma^n)$.

Proof by induction on $n$:

- The case $n=0$ is D29.
- Step: write $q^{n+1}=q^n q$ and $\sigma^{n+1}=\sigma^n\sigma$. The induction hypothesis $\mathrm{IsFrob}(A,q^n,\sigma^n)$ lets D28 be used from right to left, with the hypothesis for $(q,\sigma)$ as its input. This gives $\mathrm{IsFrob}(A,q^nq,\sigma^n\sigma)$.

# D31. `New.inertiaGroup`

- Parameters: $\Gamma$ and $A$, both explicit.
- It is the subgroup of $\Gamma$ whose carrier is $\{\sigma\mid\mathrm{IsFrob}(A,1,\sigma)\}$.
- Closure under products: if $\sigma$ and $\tau$ are in the carrier, D28 for $\sigma$ with $q=q'=1$ gives $\mathrm{IsFrob}(A,1\cdot1,\sigma\tau)$.
- Identity: this is D29, after unfolding the definition of `IsFrob`.
- Inverses: let $\sigma$ be in the carrier. Since $\sigma\sigma^{-1}=1$ satisfies $\mathrm{IsFrob}(A,1,1)$, D28 for $\sigma$, read from left to right, gives $\mathrm{IsFrob}(A,1,\sigma^{-1})$.

# D32. `New.mem_inertiaGroup_iff`

$\sigma\in\mathrm{inertiaGroup}\,\Gamma\,A\iff\mathrm{IsFrob}(A,1,\sigma)$. This holds by definition.

# D33. `New.IsFrob.inv_mul_mem_inertiaGroup`

If $\mathrm{IsFrob}(A,q,\sigma)$ and $\mathrm{IsFrob}(A,q,\tau)$, then $\sigma^{-1}\tau\in\mathrm{inertiaGroup}\,\Gamma\,A$.

Proof: by D32 it suffices to show $\mathrm{IsFrob}(A,1,\sigma^{-1}\tau)$. By D28 for $\sigma$, this is equivalent to $\mathrm{IsFrob}(A,q\cdot1,\sigma\sigma^{-1}\tau)$. Simplifying $q\cdot1=q$ and $\sigma\sigma^{-1}\tau=\tau$ reduces this to $\mathrm{IsFrob}(A,q,\tau)$, which is the second hypothesis.

# D34. `New.cyclotomicChar`

- Parameters: $\Omega$ and $l$ explicit, $\Gamma$ implicit, with the standing instances.
- It is a monoid homomorphism $\Gamma\to\mathbb Z_l^\times$.
- It is the composite of the map $\Gamma\to\mathrm{Aut}(\Omega)$ giving the action of $\Gamma$ by ring automorphisms with the $l$-adic cyclotomic character of the field $\Omega$ (`cyclotomicCharacter Ω l`).

# D35. `New.cyclotomicCharIn`

- Parameters: $O$, $\Omega$ and $l$ explicit, $\Gamma$ implicit. $O$ is a commutative $\mathbb Z_l$-algebra.
- It is an abbreviation for a monoid homomorphism $\Gamma\to O^\times$.
- It is the composite of `cyclotomicChar` (for this $\Gamma$, $\Omega$, $l$) with the map on unit groups $\mathbb Z_l^\times\to O^\times$ induced by the structure map $\mathbb Z_l\to O$, viewed as a monoid homomorphism.
