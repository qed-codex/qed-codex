---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/NonemptyEquivOfRangeEq.lean"
declarations: ["GlobalTheory.LocGL.small_irrCl", "GlobalTheory.LocGL.cl_eq_iff_rep", "GlobalTheory.LocGL.irrCl_eq_iff", "GlobalTheory.LocGL.irrTwist", "GlobalTheory.LocGL.clTwist", "GlobalTheory.LocGL.clTwist_cl", "GlobalTheory.LocGL.clTwist_clTwist", "GlobalTheory.LocGL.clTwist_one"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1e5736fb664ad146b90fd2c829de3a639bd024469a473203d18e4a8b65b26691", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 57, "undecided": 36, "verified": 8, "wrong": 13}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.LocGL`. It opens `GlobalTheory.PRep` and `GlobalTheory.SmGL`, and also opens `GlobalTheory.Parabolic` for `Embeds`, `isIrreducible_of_equiv`, and `mem_fixed`. Thus names such as `fixed`, `twKer`, `twist`, `ofChar`, `IsSmoothChar`, `IrrRep`, `IrrCl`, `Embeds`, and `IsSubquotient` refer to the corresponding global declarations.

There are three ambient variable contexts.

1. In the `General` section, the implicit variables are a group $G$, a group $H$, a group $M$, and complex vector spaces $V,W,X$. All these types lie in `Type` (Lean’s `Type 0`), not in an arbitrary universe. The representations are complex linear representations. The standard notation is: `ρ.IntertwiningMap σ` for $G$-equivariant complex linear maps from $ρ$ to $σ$, and `ρ.Equiv σ` for equivariant linear equivalences. All section variables and typeclass assumptions are implicit unless an argument is explicitly listed below.

2. In the `Idem` section, the implicit variables are a group $G$ with a topology and the structure of a topological group, and complex vector spaces $V,W$, again in `Type`. Here `fixed π H` means `GlobalTheory.PRep.fixed π H`, and `twKer π H 1` means the twisted kernel for the trivial character of $H$. For the first two declarations in this section, the topology assumptions are omitted because they are not part of the statement.

3. In the `Classes` section, $G$ is a group with a topology; all types involved in `IrrRep G` and `IrrCl G` are as in the reference material. In particular, `IrrRep G` and `IrrCl G` lie in `Type 1`. From D52 onward there is the additional assumption that $G$ is a topological group. The declaration D48 asserts that `IrrCl G` is small in universe $0$.

Every declaration below is noncomputable.

---

## D1. `GlobalTheory.LocGL.descend`

With implicit parameters $G,M,V$ as in the `General` section, let $ρ$ be a representation of $G$ on $V$, let $q:G\to M$ be a group homomorphism, let $q$ be surjective, and suppose that for every $g\in G$, if $q(g)=1$, then $ρ(g)$ is the identity endomorphism of $V$. The explicit arguments are $ρ$, $q$, the surjectivity proof, and this kernel condition.

The definition returns a representation of $M$ on $V$, obtained by factoring $ρ$ through the surjection $q$. Equivalently, it is the unique representation $\tilde ρ$ of $M$ on $V$ such that $\tilde ρ(q(g))=ρ(g)$ for all $g\in G$. The construction uses the lift of a homomorphism from $G$ to the unit group of endomorphisms through the surjection $q$, using the kernel hypothesis to ensure well-definedness, and then forgets the unit structure.

## D2. `GlobalTheory.LocGL.descend_apply`

With the same implicit $G,M,V$ and explicit data $ρ,q,h_q,h$, and for every explicit $g:G$,

$$
\operatorname{descend}(ρ,q,h_q,h)(q(g)) = ρ(g).
$$

The proof is immediate from the definition of `descend`.

## D3. `GlobalTheory.LocGL.equivOfBijective`

With implicit representations $ρ$ of $G$ on $V$ and $σ$ of $G$ on $W$, let $f:ρ\to σ$ be an intertwining map, and assume $f$ is bijective as a function. The explicit arguments are $f$ and the bijectivity proof.

The definition returns an equivalence of representations $ρ \simeq σ$. Its underlying linear equivalence is the linear equivalence associated to the bijective linear map underlying $f$, and its intertwining property is the given intertwining property of $f$.

## D4. `GlobalTheory.LocGL.twistEquiv`

With implicit $G,V,W,ρ,σ$, let $e:ρ\simeq σ$ be an equivalence of representations and let $χ:G\to \mathbb C^\times$ be a multiplicative character. The explicit arguments are $e$ and $χ$.

The definition returns an equivalence

$$
\operatorname{twist}(ρ,χ) \simeq \operatorname{twist}(σ,χ).
$$

It is obtained by applying `equivOfBijective` to the twisted intertwining map associated to the underlying intertwining map of $e$, using that the underlying linear map of $e$ is bijective.

## D5. `GlobalTheory.LocGL.compEquiv`

With implicit $G,H,V,W,ρ,σ$, let $e:ρ\simeq σ$ be an equivalence of representations and let $s:H\to G$ be a group homomorphism. The explicit arguments are $e$ and $s$.

The definition returns an equivalence

$$
ρ\circ s \simeq σ\circ s.
$$

It is obtained by applying `equivOfBijective` to the pullback intertwining map `compMap` of $e$ along $s$, using the bijectivity of the underlying linear equivalence of $e$.

## D6. `GlobalTheory.LocGL.piTensorEquiv`

Let $\alpha$ be a type in `Type`. For each $a:\alpha$, let $\Gamma_a$ be a group, and let $Y_a,Z_a$ be complex vector spaces, all in `Type`. Let $ρ_a$ be a representation of $\Gamma_a$ on $Y_a$, and let $σ_a$ be a representation of $\Gamma_a$ on $Z_a$. Suppose that for every $a$ there is an equivalence $e_a:ρ_a\simeq σ_a$. The explicit argument is the family $e=(e_a)$.

The definition returns an equivalence of representations

$$
\operatorname{piTensor}(ρ) \simeq \operatorname{piTensor}(σ),
$$

where `piTensor` is the representation of the product group $\prod_a \Gamma_a$ on the iterated tensor product $\bigotimes_a Y_a$ (respectively $\bigotimes_a Z_a$). The underlying linear equivalence is the tensor-product congruence induced by the family of linear equivalences $e_a$. The intertwining property is checked on pure tensors using `piTensor_tprod`.

## D7. `GlobalTheory.LocGL.subrepIso`

With implicit $G,V,W,ρ,σ$, let $e:ρ\simeq σ$ be an equivalence of representations. The explicit argument is $e$.

The definition returns an order isomorphism

$$
\operatorname{Subrepresentation}(ρ) \simeq_o \operatorname{Subrepresentation}(σ).
$$

For a subrepresentation $S$ of $ρ$, its image is the subrepresentation of $σ$ whose underlying submodule is the preimage of $S$ under the linear equivalence $e^{-1}$. This is stable under $σ$ because $e$ intertwines the actions. The inverse map sends a subrepresentation $T$ of $σ$ to the subrepresentation of $ρ$ whose underlying submodule is the preimage of $T$ under $e$. The two maps are inverse by the identities $e(e^{-1}v)=v$ and $e^{-1}(e v)=v$, and the order relation is preserved and reflected because it is just inclusion of the corresponding preimages.

## D8. `GlobalTheory.LocGL.mem_subrepIso`

With implicit $G,V,W,ρ,σ$, let $e:ρ\simeq σ$, let $S$ be a subrepresentation of $ρ$, and let $w\in W$. The explicit arguments are $e,S,w$. Then

$$
w \in \operatorname{subrepIso}(e)(S)
\iff
e^{-1}(w) \in S.
$$

The proof is by definition.

## D9. `GlobalTheory.LocGL.subrepTwist`

With implicit $G,V$, let $ρ$ be a representation of $G$ on $V$, and let $χ:G\to\mathbb C^\times$. The explicit arguments are $ρ$ and $χ$.

The definition returns an order isomorphism

$$
\operatorname{Subrepresentation}(\operatorname{twist}(ρ,χ))
\simeq_o
\operatorname{Subrepresentation}(ρ).
$$

In both directions the underlying submodule is unchanged. The forward direction sends a subrepresentation of the twist to the same submodule viewed as a subrepresentation of $ρ$; stability under $ρ$ is obtained from stability under the twist by multiplying by $(χ(g))^{-1}$. The inverse direction sends a subrepresentation of $ρ$ to the same submodule viewed as a subrepresentation of the twist; stability under the twist is obtained by multiplying by $χ(g)$. The two maps are mutually inverse by definition, and the order relation is exactly inclusion of the same underlying submodules.

## D10. `GlobalTheory.LocGL.isIrreducible_twist`

With implicit $G,V$, let $ρ$ be an irreducible representation of $G$ on $V$, and let $χ:G\to\mathbb C^\times$. The explicit arguments are the irreducibility hypothesis and $χ$. Then

$$
\operatorname{twist}(ρ,χ)
$$

is irreducible.

The proof uses D9: the order isomorphism between subrepresentations of the twist and subrepresentations of $ρ$ preserves and reflects the simple-order property. Hence irreducibility of $ρ$ implies irreducibility of the twist.

## D11. `GlobalTheory.LocGL.IsSocle`

With implicit $G,V,W$, let $σ$ be a representation of $G$ on $W$, and let $π$ be a representation of $G$ on $V$. The explicit arguments are $σ$ and $π$.

The proposition `IsSocle σ π` means that $σ$ is irreducible and there exists an injective intertwining map $f:σ\to π$ such that every atom of the lattice of subrepresentations of $π$ is equal to the range of $f$. In symbols:

$$
σ.IsIrreducible
\land
\exists f:σ\to π,\ 
\operatorname{Injective}(f)
\land
\forall S\le π,\ 
\operatorname{IsAtom}(S)\to S=f.\operatorname{range}.
$$

## D12. `GlobalTheory.LocGL.IsCosocle`

With implicit $G,V,W$, let $σ$ be a representation of $G$ on $W$, and let $π$ be a representation of $G$ on $V$. The explicit arguments are $σ$ and $π$.

The proposition `IsCosocle σ π` means that $σ$ is irreducible and there exists a surjective intertwining map $f:π\to σ$ such that every coatom of the lattice of subrepresentations of $π$ is equal to the kernel of $f$. In symbols:

$$
σ.IsIrreducible
\land
\exists f:π\to σ,\ 
\operatorname{Surjective}(f)
\land
\forall S\le π,\ 
\operatorname{IsCoatom}(S)\to S=f.\operatorname{ker}.
$$

## D13. `GlobalTheory.LocGL.IsSocle.embeds`

With implicit $G,V,W$, let $σ$ and $π$ be representations and suppose $h:\operatorname{IsSocle}(σ,π)$. The explicit argument is $h$. Then

$$
\operatorname{Embeds}(σ,π).
$$

The proof destructs $h$ to obtain an injective intertwining map $σ\to π$, and packages it as an embedding in the sense of `GlobalTheory.Parabolic.Embeds`.

## D14. `GlobalTheory.LocGL.IsSocle.isSubquotient`

With implicit $G,V,W$, let $h:\operatorname{IsSocle}(σ,π)$. The explicit argument is $h$. Then

$$
\operatorname{IsSubquotient}(σ,π)
$$

in the sense of `GlobalTheory.SmGL.IsSubquotient`.

The proof extracts the injective intertwining map from $h$ and applies `GlobalTheory.SmGL.IsSubquotient.of_injective`.

## D15. `GlobalTheory.LocGL.IsCosocle.isSubquotient`

With implicit $G,V,W$, let $h:\operatorname{IsCosocle}(σ,π)$. The explicit argument is $h$. Then

$$
\operatorname{IsSubquotient}(σ,π).
$$

The proof extracts the surjective intertwining map from $h$ and applies `GlobalTheory.SmGL.IsSubquotient.of_surjective`.

## D16. `GlobalTheory.LocGL.IsSocle.of_equiv`

With implicit $G,V,W,X$, let $Y$ be an additional complex vector space in `Type`. Let $σ:G\to W$, $π:G\to V$, $σ':G\to X$, and $π':G\to Y$ be representations. Let $h:\operatorname{IsSocle}(σ,π)$, let $a:σ\simeq σ'$, and let $b:π\simeq π'$. The explicit arguments are $h,a,b$. Then

$$
\operatorname{IsSocle}(σ',π').
$$

The proof destructs $h$ to obtain irreducibility of $σ$ and an injective map $f:σ\to π$ whose range is the unique atom of $π$. Irreducibility of $σ'$ follows from `isIrreducible_of_equiv` applied to $a$. The new injective map is $b\circ f\circ a^{-1}$, which is injective as a composition of injective maps. For the atom condition, a subrepresentation $S$ of $π'$ is pulled back along the order isomorphism `subrepIso b` to an atom of $π$; by $h$, that atom is the range of $f$. One then checks that the image under $b$ of this range is exactly the range of $b\circ f\circ a^{-1}$.

## D17. `GlobalTheory.LocGL.IsCosocle.of_equiv`

With implicit $G,V,W,X$, let $Y$ be an additional complex vector space in `Type`. Let $σ:G\to W$, $π:G\to V$, $σ':G\to X$, and $π':G\to Y$ be representations. Let $h:\operatorname{IsCosocle}(σ,π)$, let $a:σ\simeq σ'$, and let $b:π\simeq π'$. The explicit arguments are $h,a,b$. Then

$$
\operatorname{IsCosocle}(σ',π').
$$

The proof destructs $h$ to obtain irreducibility of $σ$ and a surjective map $f:π\to σ$ whose kernel is the unique coatom of $π$. Irreducibility of $σ'$ follows from `isIrreducible_of_equiv` applied to $a$. The new surjective map is $a\circ f\circ b^{-1}$, which is surjective as a composition of surjective maps. For the coatom condition, a subrepresentation $S$ of $π'$ is pulled back along `subrepIso b` to a coatom of $π$; by $h$, that coatom is the kernel of $f$. One then checks that the image under $b$ of this kernel is exactly the kernel of $a\circ f\circ b^{-1}$, using injectivity of $a$.

## D18. `GlobalTheory.LocGL.isSocle_self`

With implicit $G,V$, let $π$ be a representation of $G$ on $V$, and assume $π$ is irreducible. The explicit argument is this irreducibility hypothesis. Then

$$
\operatorname{IsSocle}(π,π).
$$

The proof uses the identity intertwining map $π\to π$, which is injective. For any atom $S$ of the subrepresentation lattice of $π$, irreducibility implies $S=\bot$ or $S=\top$; since $S$ is an atom, $S\neq\bot$, hence $S=\top$. The range of the identity map is $\top$, so $S$ equals that range.

## D19. `GlobalTheory.LocGL.isCosocle_self`

With implicit $G,V$, let $π$ be an irreducible representation of $G$ on $V$. The explicit argument is the irreducibility hypothesis. Then

$$
\operatorname{IsCosocle}(π,π).
$$

The proof uses the identity intertwining map $π\to π$, which is surjective. For any coatom $S$, irreducibility gives $S=\bot$ or $S=\top$; since $S$ is a coatom, $S\neq\top$, hence $S=\bot$. The kernel of the identity map is $\bot$, so $S$ equals that kernel.

## D20. `GlobalTheory.LocGL.isAtom_range`

With implicit $G,V,W$, let $σ$ be a representation of $G$ on $W$, let $π$ be a representation of $G$ on $V$, suppose $σ$ is irreducible, let $f:σ\to π$ be an intertwining map, and suppose $f$ is injective. The explicit arguments are the irreducibility hypothesis, $f$, and injectivity. Then

$$
\operatorname{IsAtom}(f.\operatorname{range}),
$$

where the range is taken in the lattice of subrepresentations of $π$.

The proof first uses `nontrivial_of_isIrreducible` to choose a nonzero $w\in W$; injectivity shows $f(w)\neq 0$, so the range is nonzero. If $S<f.\operatorname{range}$, one forms the preimage $T$ of $S$ under $f$, a subrepresentation of $σ$. Since $σ$ is irreducible, $T=\bot$ or $T=\top$. If $T=\bot$, then every element of $S$ is $f(0)=0$, so $S=\bot$. If $T=\top$, then $S$ contains the whole range, contradicting $S<f.\operatorname{range}$. Hence $S=\bot$.

## D21. `GlobalTheory.LocGL.isCoatom_ker`

With implicit $G,V,W$, let $σ$ be an irreducible representation of $G$ on $W$, let $π$ be a representation of $G$ on $V$, let $f:π\to σ$ be an intertwining map, and suppose $f$ is surjective. The explicit arguments are the irreducibility hypothesis, $f$, and surjectivity. Then

$$
\operatorname{IsCoatom}(f.\operatorname{ker}),
$$

where the kernel is taken in the lattice of subrepresentations of $π$.

The proof chooses a nonzero $w\in W$ using `nontrivial_of_isIrreducible`. Surjectivity gives $v$ with $f(v)=w$, so $v\notin\ker f$; hence the kernel is not $\top$. If $S>f.\operatorname{ker}$, one forms the image $T$ of $S$ under $f$, a subrepresentation of $σ$. Since $σ$ is irreducible, $T=\bot$ or $T=\top$. If $T=\bot$, then $S\le\ker f$, contradicting $S>f.\operatorname{ker}$. If $T=\top$, then for every $v\in V$ there is $x\in S$ with $f(x)=f(v)$; hence $v-x\in\ker f\le S$, so $v\in S$. Thus $S=\top$, proving the coatom condition.

## D22. `GlobalTheory.LocGL.nonempty_equiv_of_range_eq`

With implicit $G,V,W,X$, let $σ:G\to W$, $τ:G\to X$, and $π:G\to V$ be representations. Let $f:σ\to π$ and $g:τ\to π$ be injective intertwining maps, and suppose $f.\operatorname{range}=g.\operatorname{range}$. The explicit arguments are $f$, its injectivity, $g$, its injectivity, and the range equality. Then

$$
\operatorname{Nonempty}(σ\simeq τ).
$$

The proof constructs a linear equivalence $W\simeq X$ as the composite of the linear equivalence $W\simeq f.\operatorname{range}$, the identification of $f.\operatorname{range}$ with $g.\operatorname{range}$, and the inverse of the linear equivalence $X\simeq g.\operatorname{range}$. It verifies that this equivalence intertwines the actions by using the identity $g(e(w))=f(w)$ on ranges and the intertwining properties of $f$ and $g$.

## D23. `GlobalTheory.LocGL.nonempty_equiv_of_ker_eq`

With implicit $G,V,W,X$, let $σ:G\to W$, $τ:G\to X$, and $π:G\to V$ be representations. Let $f:π\to σ$ and $g:π\to τ$ be surjective intertwining maps, and suppose $f.\operatorname{ker}=g.\operatorname{ker}$. The explicit arguments are $f$, its surjectivity, $g$, its surjectivity, and the kernel equality. Then

$$
\operatorname{Nonempty}(σ\simeq τ).
$$

The proof constructs a linear equivalence $W\simeq X$ by identifying $W$ with $V/\ker f$, identifying $V/\ker f$ with $V/\ker g$, and identifying $V/\ker g$ with $X$ using the quotient equivalences induced by the surjections. It verifies the intertwining property on representatives $f(v)$ using the identity $e(f(v))=g(v)$.

## D24. `GlobalTheory.LocGL.IsSocle.equiv_of_embeds`

With implicit $G,V,W,X$, let $σ:G\to W$, $τ:G\to X$, and $π:G\to V$ be representations. Let $h:\operatorname{IsSocle}(σ,π)$, suppose $τ$ is irreducible, and suppose there is an embedding $τ\hookrightarrow π$. The explicit arguments are $h$, the irreducibility of $τ$, and the embedding. Then

$$
\operatorname{Nonempty}(τ\simeq σ).
$$

The proof extracts from $h$ an injective map $f:σ\to π$ whose range is the unique atom of $π$. The embedding of $τ$ into $π$ gives an injective map $g:τ\to π$. Since $τ$ is irreducible, D20 shows that $g.\operatorname{range}$ is an atom. By the defining property of $h$, this atom equals $f.\operatorname{range}$. D22 then gives an equivalence $τ\simeq σ$.

## D25. `GlobalTheory.LocGL.IsCosocle.equiv_of_surjective`

With implicit $G,V,W,X$, let $σ:G\to W$, $τ:G\to X$, and $π:G\to V$ be representations. Let $h:\operatorname{IsCosocle}(σ,π)$, suppose $τ$ is irreducible, and let $g:π\to τ$ be a surjective intertwining map. The explicit arguments are $h$, the irreducibility of $τ$, $g$, and its surjectivity. Then

$$
\operatorname{Nonempty}(τ\simeq σ).
$$

The proof extracts from $h$ a surjective map $f:π\to σ$ whose kernel is the unique coatom of $π$. Since $τ$ is irreducible and $g$ is surjective, D21 shows that $g.\operatorname{ker}$ is a coatom. By the defining property of $h$, this coatom equals $f.\operatorname{ker}$. D23 then gives an equivalence $τ\simeq σ$.

## D26. `GlobalTheory.LocGL.IsSocle.unique`

With implicit $G,V,W,X$, let $σ:G\to W$, $τ:G\to X$, and $π:G\to V$ be representations. Suppose $h:\operatorname{IsSocle}(σ,π)$ and $h':\operatorname{IsSocle}(τ,π)$. The explicit arguments are $h$ and $h'$. Then

$$
\operatorname{Nonempty}(τ\simeq σ).
$$

The proof applies D24 to $h$, using the irreducibility component of $h'$ and the embedding of $τ$ into $π$ supplied by `h'.embeds`.

## D27. `GlobalTheory.LocGL.IsCosocle.unique`

With implicit $G,V,W,X$, let $σ:G\to W$, $τ:G\to X$, and $π:G\to V$ be representations. Suppose $h:\operatorname{IsCosocle}(σ,π)$ and $h':\operatorname{IsCosocle}(τ,π)$. The explicit arguments are $h$ and $h'$. Then

$$
\operatorname{Nonempty}(τ\simeq σ).
$$

The proof destructs $h'$ to obtain the irreducibility of $τ$ and a surjective intertwining map $π\to τ$, and then applies D25 to $h$.

## D28. `GlobalTheory.LocGL.isotypic`

With implicit $G,V,W$, let $σ$ be a representation of $G$ on $V$, and let $τ$ be a representation of $G$ on $W$. The explicit arguments are $σ$ and $τ$.

The definition returns a subrepresentation of $σ$, denoted `isotypic σ τ`. Its underlying submodule is the supremum, over all intertwining maps $f:τ\to σ$, of the linear range of $f$:

$$
\bigvee_{f:τ\to σ} \operatorname{range}(f).
$$

It is a subrepresentation because, for $v$ in this supremum, $σ(g)v$ is again in the supremum: on each generating piece $f(w)$, one has $σ(g)(f(w))=f(τ(g)w)$, which lies in the range of the same $f$.

## D29. `GlobalTheory.LocGL.apply_mem_isotypic`

With implicit $G,V,W,σ,τ$, let $f:τ\to σ$ be an intertwining map and let $w\in W$. The explicit arguments are $f$ and $w$. Then

$$
f(w)\in \operatorname{isotypic}(σ,τ).
$$

The proof uses that `isotypic σ τ` is the supremum of the ranges of all such $f$, so the value $f(w)$ lies in the range of $f$, hence in the supremum.

## D30. `GlobalTheory.LocGL.isotypic_ne_bot_iff`

With implicit $G,V,W,σ,τ$,

$$
\operatorname{isotypic}(σ,τ)\neq \bot
\iff
\exists f:τ\to σ,\ f\neq 0.
$$

The proof proceeds by contrapositive. If every intertwining map $τ\to σ$ is zero, then every range is zero, so the supremum is zero. Conversely, if some nonzero $f$ exists, then some $f(w)\neq 0$ lies in the isotypic subrepresentation by D29, so the subrepresentation is nonzero.

## D31. `GlobalTheory.LocGL.isotypic_ne_bot_iff_embeds`

With implicit $G,V,W,σ,τ$, suppose $τ$ is irreducible. The explicit argument is this irreducibility hypothesis. Then

$$
\operatorname{isotypic}(σ,τ)\neq \bot
\iff
\operatorname{Embeds}(τ,σ).
$$

The proof starts from D30. If there is a nonzero intertwining map $f:τ\to σ$, then since $τ$ is irreducible, the kernel of $f$ is either $\bot$ or $\top$. Nonzero $f$ excludes kernel $\top$, so the kernel is $\bot$, and $f$ is injective; this gives an embedding. Conversely, if $f:τ\to σ$ is injective, irreducibility gives a nonzero vector in $τ$, and injectivity makes its image nonzero, so $f\neq 0$, and D30 gives nontrivial isotypic part.

## D32. `GlobalTheory.LocGL.map_mem_isotypic`

With implicit $G,V,W,X$, let $σ:G\to V$, $σ':G\to X$, and $τ:G\to W$ be representations. Let $φ:σ\to σ'$ be an intertwining map, and suppose $v\in\operatorname{isotypic}(σ,τ)$. The explicit arguments are $φ$, $τ$, and the membership proof for $v$ (with $v$ implicit). Then

$$
φ(v)\in \operatorname{isotypic}(σ',τ).
$$

The proof uses induction over the supremum defining the isotypic submodule. On a generator $f(w)$, one has $φ(f(w))=(φ\circ f)(w)$, which lies in the isotypic part of $σ'$ by D29 applied to $φ\circ f$. The zero, addition, and scalar multiplication cases follow from linearity.

## D33. `GlobalTheory.LocGL.isotypicMap`

With implicit $G,V,W,X$, let $σ:G\to V$, $σ':G\to X$, and $τ:G\to W$ be representations. Let $φ:σ\to σ'$ be an intertwining map. The explicit arguments are $φ$ and $τ$.

The definition returns an intertwining map

$$
(\operatorname{isotypic}(σ,τ)).\text{toRepresentation}
\longrightarrow
(\operatorname{isotypic}(σ',τ)).\text{toRepresentation}.
$$

Its underlying linear map is the restriction of the linear map underlying $φ$ to the submodules `isotypic σ τ` and `isotypic σ' τ`. The restriction lands in the target by D32. The intertwining property is inherited from $φ$.

## D34. `GlobalTheory.LocGL.isotypicMap_apply`

With implicit $G,V,W,X,σ,σ',τ$, let $φ:σ\to σ'$, let $v$ be an element of the submodule underlying `isotypic σ τ`. The explicit arguments are $φ$, $τ$, and $v$. Then, after coercing the result to $X$,

$$
(\operatorname{isotypicMap}(φ,τ))(v) = φ(v).
$$

The proof is by definition.

## D35. `GlobalTheory.LocGL.charIdem`

In the `General` section, additionally assume $G$ is finite and $W$ is finite-dimensional over $\mathbb C$. Let $σ$ be a representation of $G$ on $V$, and let $τ$ be a representation of $G$ on $W$. The explicit arguments are $σ$ and $τ$.

The definition returns a complex linear endomorphism $V\to V$:

$$
\operatorname{charIdem}(σ,τ)
=
\frac{\dim_{\mathbb C} W}{|G|}
\sum_{g\in G}
\operatorname{trace}_W(τ(g^{-1}))\cdot σ(g).
$$

Here $\operatorname{trace}_W(τ(g^{-1}))$ is regarded as a complex scalar, and $|G|$ is the cardinality of $G$. This is the usual character idempotent associated to the representation $τ$.

---

## D36. `GlobalTheory.LocGL.cosetSum`

Let $G$ be a group, let $V$ be a complex vector space, let $π$ be a representation of $G$ on $V$, let $H$ be a subgroup of $G$, and let $U$ be a subgroup of $H$. Assume the left-coset quotient $H/U$ is finite. The explicit arguments are $π$ and $U$; $H$ is implicit, and the finiteness of $H/U$ is an implicit instance. No topology is part of this statement.

The definition returns the linear endomorphism

$$
\sum_{q\in H/U} π(q.\mathrm{out}),
$$

where $q.\mathrm{out}\in H$ is a chosen representative of the coset $q$, coerced to $G$.

## D37. `GlobalTheory.LocGL.out_apply`

Let $G$ be a group, $V$ a complex vector space, $π$ a representation of $G$ on $V$, $H\le G$, $U\le H$, and $v\in V$. Suppose $v$ is fixed by $U$: for every $u\in U$, $π(u)v=v$. Let $h\in H$. The explicit arguments are the fixedness proof and $h$; $v$ is implicit. Then

$$
π\bigl((h:H/U).\mathrm{out}\bigr)v = π(h)v,
$$

where $(h:H/U).\mathrm{out}$ is the chosen representative in $H$ of the coset of $h$, coerced to $G$.

The proof writes the representative of the coset of $h$ as $u h$ for some $u\in U$, using the standard representative identity for quotient cosets. Then $π(u h)v=π(u)(π(h)v)$, and since $u\in U$ fixes $v$, this equals $π(h)v$.

## D38. `GlobalTheory.LocGL.exists_normal_fix`

Let $G$ be a topological group, $V$ a complex vector space, $π$ a representation of $G$ on $V$, and assume $π$ is smooth. Let $H\le G$ be compact as a subset of $G$, and let $v\in V$. The explicit arguments are the smoothness hypothesis, the compactness of $H$, and $v$; $H$ is implicit. Then there exists a subgroup $U\le H$ such that:

- $U$ is normal in $H$;
- $U$ has finite index in $H$;
- for every $u\in U$, $π(u)v=v$.

The proof forms the subgroup $S\le H$ of all elements fixing $v$. Smoothness makes $S$ open in $H$. Since $H$ is compact, the quotient $H/S$ is finite, so $S$ has finite index. Taking the normal core $U$ of $S$ in $H$ gives a normal finite-index subgroup contained in $S$, hence every element of $U$ fixes $v$.

## D39. `GlobalTheory.LocGL.isCompl_fixed_twKer`

Let $G$ be a topological group, $V$ a complex vector space, $π$ a smooth representation of $G$ on $V$, and let $H\le G$ be compact. The explicit arguments are the smoothness hypothesis and the compactness of $H$. Then

$$
\operatorname{fixed}(π,H)
\quad\text{and}\quad
\operatorname{twKer}(π,H,1)
$$

are complementary submodules of $V$:

$$
\operatorname{fixed}(π,H)\sqcap \operatorname{twKer}(π,H,1)=\bot,
\qquad
\operatorname{fixed}(π,H)\vee \operatorname{twKer}(π,H,1)=\top.
$$

For disjointness, take $v$ in the twisted kernel. Using the span description of the twisted kernel and D38, one finds a finite-index subgroup $U\le H$ fixing a generating vector, and a finite sum over $H/U$ shows that if $v$ were also fixed by $H$, then $|H/U|v=0$, so $v=0$. For codisjointness, D38 gives a finite-index subgroup $U\le H$ fixing $v$. The average `cosetSum π U v` is fixed by $H$, and the difference between this average and $|H/U|v$ lies in the twisted kernel. Dividing by the nonzero scalar $|H/U|$ expresses $v$ as a sum of a fixed vector and an element of the twisted kernel.

## D40. `GlobalTheory.LocGL.idem`

Let $G$ be a topological group, $V$ a complex vector space, $π$ a smooth representation of $G$ on $V$, and $H\le G$ compact. The explicit arguments are the smoothness hypothesis and the compactness of $H$. The definition returns the linear endomorphism

$$
V\to V
$$

which is the projection onto $\operatorname{fixed}(π,H)$ along $\operatorname{twKer}(π,H,1)$, using the complement from D39. More explicitly, it is the inclusion of the fixed subspace composed with the linear projection of $V$ onto that subspace with kernel the twisted kernel.

## D41. `GlobalTheory.LocGL.idem_mem`

With the same data as D40 and for every $v\in V$,

$$
\operatorname{idem}(v)\in \operatorname{fixed}(π,H).
$$

The proof is the defining property of the projection: its values lie in the fixed subspace.

## D42. `GlobalTheory.LocGL.idem_of_mem`

With the same data as D40, if $v\in\operatorname{fixed}(π,H)$, then

$$
\operatorname{idem}(v)=v.
$$

The proof uses that the linear projection onto a direct summand is the identity on that summand.

## D43. `GlobalTheory.LocGL.idem_eq_zero_iff`

With the same data as D40, for every $v\in V$,

$$
\operatorname{idem}(v)=0
\iff
v\in\operatorname{twKer}(π,H,1).
$$

The proof uses that the kernel of the projection along the complementary subspace is exactly the twisted kernel.

## D44. `GlobalTheory.LocGL.idem_apply_mem`

With the same data as D40, if $h\in H$ and $v\in V$, then

$$
\operatorname{idem}(π(h)v)=\operatorname{idem}(v).
$$

The proof observes that $π(h)v-v$ lies in the twisted kernel, because the twisted kernel contains all vectors of the form $π(n)v-v$ for $n\in H$. By D43 the idempotent kills this difference, and linearity gives the equality.

## D45. `GlobalTheory.LocGL.idem_eq_cosetSum`

With the same data as D40, let $U\le H$ have finite quotient $H/U$, and suppose $v\in V$ is fixed by $U$. The explicit arguments are $U$ and the fixedness proof; $v$ is implicit. Then

$$
\operatorname{idem}(v)
=
\frac{1}{|H/U|}
\sum_{q\in H/U} π(q.\mathrm{out})v.
$$

The proof first shows that the sum $S=\sum_{q\in H/U}π(q.\mathrm{out})v$ is fixed by $H$. It then applies the idempotent to $S$. By D42, the idempotent fixes $S$. By D44, applying the idempotent to each summand gives the same value $\operatorname{idem}(v)$. Hence $\operatorname{idem}(S)=|H/U|\operatorname{idem}(v)$, and since $\operatorname{idem}(S)=S$, solving gives the displayed formula.

---

## D46. `GlobalTheory.LocGL.orbitMap`

Let $G$ be a group, $V$ a complex vector space, $ρ$ a representation of $G$ on $V$, and $v\in V$. The explicit arguments are $ρ$ and $v$. No topology is part of this statement.

The definition returns an intertwining map from the left regular representation of $G$ on the group algebra $\mathbb C[G]$ to $ρ$. Its underlying linear map sends a group-algebra element $a$ to the result of acting on $v$ via the algebra representation associated to $ρ$, namely $a\cdot v$. Equivalently, it is the map $\mathbb C[G]\to V$ induced by the orbit of $v$ under $ρ$. The intertwining property is checked from the associativity of the action.

## D47. `GlobalTheory.LocGL.orbitMap_surjective`

Let $G$ be a group, $V$ a complex vector space, $ρ$ an irreducible representation of $G$ on $V$, and $v\in V$ with $v\neq 0$. The explicit arguments are the irreducibility hypothesis and the nonzero vector proof. Then

$$
\operatorname{orbitMap}(ρ,v)
$$

is surjective.

The proof observes that the range of `orbitMap ρ v` is a subrepresentation of $ρ$ and contains $v$, since the basis element at the identity in $\mathbb C[G]$ maps to $v$. Since $v\neq 0$, the range is nonzero. Irreducibility forces the range to be either $\bot$ or $\top$, so it is $\top$, which is exactly surjectivity.

## D48. `GlobalTheory.LocGL.small_irrCl`

Let $G$ be a group with a topology. There is an instance

$$
\operatorname{Small}_{\{0\}}(\operatorname{IrrCl}G).
$$

Thus the type of irreducible representation classes `IrrCl G` is essentially small in universe $0$, even though it is formally a `Type 1`.

The proof chooses, for each class $c$, a nonzero vector $v_c$ in the representative representation $c.\mathrm{rep}$. Such a vector exists because irreducible representations are nontrivial. It maps each class $c$ to the kernel of the orbit map `orbitMap c.rep.ρ (v_c)`, a submodule of the group algebra $\mathbb C[G]$. If two classes have the same kernel, D47 says the corresponding orbit maps are surjective; D23 then gives an equivalence between the representatives, so the two classes are equal. Hence the map from `IrrCl G` to submodules of $\mathbb C[G]$ is injective. Since submodules of a fixed `Type 0` module form a `Type 0` type, this proves smallness.

## D49. `GlobalTheory.LocGL.cl_eq_iff_rep`

Let $G$ be a group with topology, let $σ$ be an irreducible representation object, and let $c$ be an irreducible representation class. The implicit arguments are $σ$ and $c$. Then

$$
σ.\mathrm{cl}=c
\iff
\operatorname{Nonempty}(σ.ρ\simeq c.\mathrm{rep}.ρ).
$$

The proof rewrites $c$ as the class of its representative using `IrrCl.cl_rep`, and then applies the defining equivalence relation for `IrrRep.cl`.

## D50. `GlobalTheory.LocGL.irrCl_eq_iff`

Let $G$ be a group with topology, and let $c,d$ be irreducible representation classes. The implicit arguments are $c,d$. Then

$$
c=d
\iff
\operatorname{Nonempty}(c.\mathrm{rep}.ρ\simeq d.\mathrm{rep}.ρ).
$$

The proof applies D49 with $σ=c.\mathrm{rep}$, using `IrrCl.cl_rep`.

## D51. `GlobalTheory.LocGL.equivRep`

Let $G$ be a group with topology, and let $σ$ be an irreducible representation object. The explicit argument is $σ$. The definition returns a chosen equivalence

$$
σ.ρ\simeq σ.\mathrm{cl}.\mathrm{rep}.ρ.
$$

It is chosen from the nonempty equivalence supplied by D49 applied to the reflexivity equality $σ.\mathrm{cl}=σ.\mathrm{cl}$.

---

From D52 onward, $G$ is additionally assumed to be a topological group.

## D52. `GlobalTheory.LocGL.irrTwist`

Let $G$ be a topological group, let $σ$ be an irreducible representation object, let $χ:G\to\mathbb C^\times$ be a multiplicative character, and suppose $χ$ is smooth. The explicit arguments are $σ$, $χ$, and the smoothness proof.

The definition returns an irreducible representation object with the same underlying complex vector space $σ.V$, the same additive group and complex module structure, and representation

$$
\operatorname{twist}(σ.ρ,χ).
$$

Its smoothness field is obtained from smoothness of $σ.ρ$ and smoothness of $χ$ via `isSmooth_twist`. Its irreducibility field is obtained from irreducibility of $σ.ρ$ via D10.

## D53. `GlobalTheory.LocGL.clTwist`

Let $G$ be a topological group, let $c$ be an irreducible representation class, let $χ:G\to\mathbb C^\times$ be a multiplicative character, and suppose $χ$ is smooth. The explicit arguments are $c$, $χ$, and the smoothness proof. The definition returns the class

$$
(\operatorname{irrTwist}(c.\mathrm{rep},χ)) .\mathrm{cl}.
$$

## D54. `GlobalTheory.LocGL.clTwist_cl`

Let $G$ be a topological group, let $σ$ be an irreducible representation object, let $χ:G\to\mathbb C^\times$, and suppose $χ$ is smooth. The explicit arguments are $σ$, $χ$, and the smoothness proof. Then

$$
\operatorname{clTwist}(σ.\mathrm{cl},χ)
=
(\operatorname{irrTwist}(σ,χ)).\mathrm{cl}.
$$

The proof uses the equivalence criterion for classes: it suffices to produce an equivalence between the corresponding representations. The required equivalence is obtained by twisting the inverse of the chosen equivalence `equivRep σ` by $χ$, using D4.

## D55. `GlobalTheory.LocGL.clTwist_clTwist`

Let $G$ be a topological group, let $c$ be an irreducible representation class, let $χ,ψ:G\to\mathbb C^\times$, and suppose $χ$ and $ψ$ are smooth. The explicit arguments are $c,χ,ψ$ and the two smoothness proofs. Then

$$
\operatorname{clTwist}(\operatorname{clTwist}(c,χ),ψ)
=
\operatorname{clTwist}(c,χψ).
$$

Here $χψ$ is the pointwise product of characters, and its smoothness is given by `hχ.mul hψ`.

The proof unfolds the left side using D54 and then uses the equivalence criterion for classes. It reduces to showing that twisting first by $χ$ and then by $ψ$ is equivalent to twisting by $ψχ$. The identity `twist_twist` gives that the iterated twist is the twist by $ψχ$; multiplying characters by commutativity gives $χψ$, and the reflexive equivalence completes the proof.

## D56. `GlobalTheory.LocGL.clTwist_one`

Let $G$ be a topological group, let $c$ be an irreducible representation class, and suppose the trivial character $1:G\to\mathbb C^\times$ is smooth. The explicit arguments are $c$ and the smoothness proof. Then

$$
\operatorname{clTwist}(c,1)=c.
$$

The proof uses the class equivalence criterion. It reduces to the equivalence between the twist by the trivial character and the original representation, which is immediate from `twist_one` and reflexivity of representation equivalence.

## D57. `GlobalTheory.LocGL.clTwist_ofChar`

Let $G$ be a topological group, let $χ,ψ:G\to\mathbb C^\times$, and suppose both $χ$ and $ψ$ are smooth. The explicit arguments are $χ,ψ$ and the two smoothness proofs. Then

$$
\operatorname{clTwist}((\operatorname{ofChar}χ).\mathrm{cl},ψ)
=
(\operatorname{ofChar}(χψ)).\mathrm{cl}.
$$

The proof unfolds `clTwist` using D54 and applies the class equivalence criterion. It reduces to showing that twisting the one-dimensional character representation `ofChar χ` by $ψ$ is equivalent to `ofChar (χψ)`. Unfolding `ofChar` and using `twist_twist` reduces the iterated twist to the twist by $ψχ$; commutativity gives $χψ$, and the reflexive equivalence completes the proof.
