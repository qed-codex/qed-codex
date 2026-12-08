---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/NontrivialOfIrreducible.lean"
declarations: ["GlobalTheory.SmGL.jhMult_congr_right", "GlobalTheory.SmGL.nontrivial_of_irreducible", "GlobalTheory.SmGL.IsSubquotient.nonempty_equiv", "GlobalTheory.SmGL.jhMult_self", "GlobalTheory.SmGL.isIrreducible_subQuot", "GlobalTheory.SmGL.HasFiniteLength.of_equiv", "GlobalTheory.SmGL.IrrRep"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "410cded5652ae103ffe2461cd1101d262a4bb923513106c20037f93277d11c80", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 30, "undecided": 16, "verified": 7, "wrong": 7}
---

# Setting

This is a noncomputable module in the namespace `GlobalTheory.SmGL`, with the namespaces `GlobalTheory.PRep` and `GlobalTheory.JHMult` opened.

In the “General” part, the ambient data are: a field $F$, a group $G$, and additive commutative groups $V,W,U$ equipped with $F$-module structures. All of $F,G,V,W,U$ are fixed in the universe `Type`; they are not universe-polymorphic. Representations are $F$-linear representations of $G$. The notation $\sigma \simeq \tau$ denotes an equivalence of representations, and $S/T$ denotes the subquotient representation `subQuot S T` when $T\le S$.

In the “Groth” part, $G$ is a type in `Type` equipped with a group structure and a topological-space structure. Later, for the quotient constructions, $G$ becomes an implicit parameter. The complex vector spaces $V,W,U$ are also in `Type`. The structures `IrrRep`, `IrrCl`, and `Groth` are explicitly in `Type 1`.

## D1. `GlobalTheory.SmGL.jhMult_congr_left`

Let $F$ be a field, $G$ a group, $V,W,U$ $F$-vector spaces, and let $\sigma:G\to \mathrm{GL}_F(W)$, $\tau:G\to \mathrm{GL}_F(U)$, $\rho:G\to \mathrm{GL}_F(V)$ be representations. Given an equivalence of representations $\varphi:\sigma\simeq \tau$, one has

$$
\operatorname{jhMult}(\sigma,\rho)=\operatorname{jhMult}(\tau,\rho).
$$

The proof shows that for every natural number $r$, the relation $\operatorname{OccursTimes}(\sigma,\rho,r)$ is equivalent to $\operatorname{OccursTimes}(\tau,\rho,r)$: the same pair of filtrations $S,T$ is used, and each equivalence between the subquotient and $\sigma$ is composed with $\varphi$ or $\varphi^{-1}$. Then the definition of `jhMult` as the supremum over all $r$ with `OccursTimes` gives the equality.

## D2. `GlobalTheory.SmGL.jhMult_congr_right`

Let $F,G,V,W,U$ be as above, let $\sigma:G\to \mathrm{GL}_F(W)$ and let $\rho:G\to \mathrm{GL}_F(V)$, $\tau:G\to \mathrm{GL}_F(U)$ be representations. Given an equivalence of representations $\varphi:\rho\simeq \tau$, one has

$$
\operatorname{jhMult}(\sigma,\rho)=\operatorname{jhMult}(\sigma,\tau).
$$

The proof uses the intertwining map underlying $\varphi$ to push subrepresentations of $\rho$ to subrepresentations of $\tau$ via `subMap`, with monotonicity supplied by `subMap_mono`. For each $r$, an occurrence of $\sigma$ in $\rho$ is transported to an occurrence in $\tau$ using `step_iff` and `step_map`; the reverse direction uses $\varphi^{-1}$. Finally the supremum definition of `jhMult` is used.

## D3. `GlobalTheory.SmGL.nontrivial_of_irreducible`

Let $\sigma$ be a representation of $G$ on $W$. If $\sigma$ is irreducible, then the underlying additive group $W$ is nontrivial:

$$
\sigma \text{ irreducible} \implies \operatorname{Nontrivial}(W).
$$

The proof argues by contradiction: if $W$ were a subsingleton, then all subrepresentations of $\sigma$ would have the same underlying submodule, so the bottom and top subrepresentations would be equal. This contradicts the standard fact that the bottom and top subrepresentations are distinct.

## D4. `GlobalTheory.SmGL.IsSubquotient.nonempty_equiv`

Let $\sigma$ be a representation on $W$ and $\rho$ a representation on $V$. Assume:
1. $\sigma$ is a subquotient of $\rho$;
2. $\sigma$ is irreducible;
3. $\rho$ is irreducible.
Then there exists an equivalence of representations $\rho\simeq \sigma$:

$$
\operatorname{IsSubquotient}(\sigma,\rho)\to
\sigma \text{ irreducible}\to
\rho \text{ irreducible}\to
\operatorname{Nonempty}(\rho\simeq \sigma).
$$

The proof takes a subrepresentation $S\le \rho$ and a surjective intertwining map $f:S\to \sigma$. Since $\sigma$ is irreducible, $W$ is nontrivial; choose a nonzero $w\in W$ and $v\in S$ with $f(v)=w$. Irreducibility of $\rho$ forces $S$ to be either bottom or top. It cannot be bottom, because then $v=0$ and $f(v)=0$, contradicting $w\ne 0$. Thus $S=\top$. Composing $f$ with the canonical equivalence $\rho\simeq \top$ gives a surjective intertwining map $\rho\to\sigma$. Its kernel is a subrepresentation of the irreducible $\rho$, hence is bottom or top. It cannot be top because some nonzero vector maps to $w\ne0$, so it is bottom. Hence the map is bijective, and the induced linear equivalence is an equivalence of representations.

## D5. `GlobalTheory.SmGL.jhMult_self`

Let $\sigma$ be an irreducible representation. Then

$$
\operatorname{jhMult}(\sigma,\sigma)=1.
$$

For the upper bound, one shows that no occurrence with multiplicity at least $2$ is possible. If $r\ge 2$ and $\operatorname{OccursTimes}(\sigma,\sigma,r)$ holds, then the defining filtrations give steps from $S_0$ to $T_0$ and from $S_1$ to $T_1$. By `Step.not_le`, neither $S_0\le T_0$ nor $S_1\le T_1$ can hold. But the filtrations also satisfy $S_0\le T_1$. Since $\sigma$ is irreducible, $S_0$ is either bottom or top. If $S_0$ is bottom, then $S_0\le T_0$, contradiction. If $S_0$ is top, then $T_1$ is top, hence $S_1\le T_1$, contradiction. Thus $r\le 1$. The lower bound $\operatorname{jhMult}(\sigma,\sigma)\ne0$ follows from `jhMult_ne_zero_iff` and reflexivity of the subquotient relation.

## D6. `GlobalTheory.SmGL.isIrreducible_subQuot`

Let $\rho$ be a representation, and let $T\le S$ be subrepresentations of $\rho$. Assume $T$ is covered by $S$, written $T\lessdot S$. Then the subquotient representation

$$
S/T
$$

is irreducible:

$$
T\lessdot S \implies (S/T)\text{ is irreducible}.
$$

The proof uses the inclusion $\iota:S\to \rho$ and the quotient map $p:S\to S/T$. First, nontriviality of $S/T$ follows: if $S/T$ were trivial, then $T=S$, contradicting the strict cover. For an arbitrary subrepresentation $R\le S/T$, one forms the subrepresentation `subMap ι (subComap p R)` of $\rho$. It lies between $T$ and $S$. Since $T\lessdot S$, it must equal $T$ or $S$. These two cases imply respectively that $R$ is bottom or top in $S/T$. Hence $S/T$ is irreducible.

## D7. `GlobalTheory.SmGL.jhMult_of_le`

Let $\sigma$ be an irreducible representation, let $\rho$ be a representation, and let $T\le S$ be subrepresentations of $\rho$. Then

$$
\operatorname{jhMult}(\sigma,S)
=
\operatorname{jhMult}(\sigma,T)
+
\operatorname{jhMult}(\sigma,S/T),
$$

where $S$ and $T$ are regarded as representations via their subrepresentation structures. The proof applies the exactness theorem `JHMult.jhMult_exact` to the short exact sequence

$$
0\to T\to S\to S/T\to 0.
$$

The inclusion $T\to S$ is injective, the quotient map $S\to S/T$ is surjective, the composite is zero, and the kernel of the quotient map is exactly $T$.

## D8. `GlobalTheory.SmGL.topEquiv`

For any representation $\rho$ of $G$ on $V$, `topEquiv ρ` is the canonical equivalence of representations

$$
(\top\le \rho)\simeq \rho,
$$

where $\top$ is the top subrepresentation of $\rho$. The underlying linear equivalence is the canonical isomorphism from the top submodule to $V$. The intertwining condition is immediate. The parameters $F,G,V$ are implicit; $\rho$ is explicit.

## D9. `GlobalTheory.SmGL.jhMult_of_subsingleton`

Assume $V$ is a subsingleton, let $\sigma$ be an irreducible representation on $W$, and let $\rho$ be any representation on $V$. Then

$$
\operatorname{jhMult}(\sigma,\rho)=0.
$$

The proof argues by contradiction. If the multiplicity were nonzero, `jhMult_ne_zero_iff` would give a subquotient of $\rho$ surjecting onto $\sigma$. Since $V$ is a subsingleton, that subquotient is also a subsingleton, so its image under the surjection would make $W$ a subsingleton. This contradicts `nontrivial_of_irreducible` applied to $\sigma$.

## D10. `GlobalTheory.SmGL.jhMult_filtration`

Let $\sigma$ be an irreducible representation, let $\rho$ be a representation, and let

$$
S_0\le S_1\le \cdots \le S_N
$$

be a monotone filtration of subrepresentations of $\rho$, with $S_0=\bot$ and $S_N=\top$. Then

$$
\operatorname{jhMult}(\sigma,\rho)
=
\sum_{i=0}^{N-1}
\operatorname{jhMult}(\sigma,S_{i+1}/S_i).
$$

The proof establishes by induction on $N$ a more general statement: if a monotone filtration starts at bottom, then the multiplicity of $\sigma$ in the last term equals the sum of multiplicities in the successive quotients. The base case $N=0$ uses `jhMult_of_subsingleton`. The inductive step uses `jhMult_of_le` for the last inclusion and the induction hypothesis for the truncated filtration. Finally the hypothesis $S_N=\top$ and `topEquiv` together with `jhMult_congr_right` identify the last term with $\rho$.

## D11. `GlobalTheory.SmGL.HasFiniteLength.of_equiv`

Let $\rho$ and $\tau$ be representations. If $\rho$ has finite length and $\varphi:\rho\simeq \tau$ is an equivalence, then $\tau$ has finite length:

$$
\operatorname{HasFiniteLength}(\rho)\to
(\rho\simeq \tau)\to
\operatorname{HasFiniteLength}(\tau).
$$

The proof applies `IsFiniteLength.of_surjective` to the module map induced by the intertwining equivalence $\varphi$. This map is surjective, so finite length transfers from $\rho$ to $\tau$.

## D12. `GlobalTheory.SmGL.IrrRep`

For a type $G$ with a group structure and a topological-space structure, `IrrRep G` is the structure of a smooth irreducible complex representation of $G$. It lies in `Type 1`. The parameter $G$ is explicit; the group and topological-space structures are instance arguments. The fields, in order, are:

1. `V : Type`: the underlying type of the representation space.
2. `acg : AddCommGroup V`: an instance field giving the additive commutative group structure on $V$.
3. `mod : Module ℂ V`: an instance field giving the complex module structure on $V$.
4. `ρ : Representation ℂ G V`: the complex representation.
5. `smooth : IsSmooth ρ`: a proof that the representation is smooth.
6. `irr : ρ.IsIrreducible`: a proof that the representation is irreducible.

The two fields `acg` and `mod` are marked as instance fields.

## D13. `GlobalTheory.SmGL.IrrRep.ofChar`

Let $G$ be a topological group, let $\chi:G\to \mathbb C^\times$ be a multiplicative character, and let $h$ be a proof that $\chi$ is a smooth character, meaning its kernel is open. Then `IrrRep.ofChar χ h` is the irreducible representation object whose underlying space is $\mathbb C$, whose representation is the one-dimensional representation `ofChar χ`, whose smoothness proof comes from `isSmooth_ofChar_iff` applied to $h$, and whose irreducibility proof is `isIrreducible_ofChar χ`. The parameter $G$ is implicit; $\chi$ and $h$ are explicit.

## D14. `GlobalTheory.SmGL.IrrRep.setoid`

For a fixed $G$ with group and topological-space structures, there is a setoid instance on `IrrRep G` whose relation is

$$
\sigma \sim \tau
\quad\Longleftrightarrow\quad
\text{there exists an equivalence of representations } \sigma.\rho \simeq \tau.\rho.
$$

The equivalence-relation proof uses reflexivity, symmetry, and transitivity of representation equivalence. This instance is named `IrrRep.setoid`.

## D15. `GlobalTheory.SmGL.IrrCl`

For a type $G$ with group and topological-space structures, `IrrCl G` is the quotient type

$$
\operatorname{IrrCl}(G)
=
\operatorname{IrrRep}(G)/\sim,
$$

where $\sim$ is the setoid of D14, i.e. equivalence of underlying representations. It lies in `Type 1`. The parameter $G$ is explicit.

## D16. `GlobalTheory.SmGL.Groth`

For $G$ as above, `Groth G` is the type of finitely supported functions

$$
\operatorname{IrrCl}(G)\to \mathbb Z.
$$

Equivalently, it is the free abelian group on the irreducible representation classes. It is an abbreviation and lies in `Type 1`. The parameter $G$ is explicit.

## D17. `GlobalTheory.SmGL.IrrRep.cl`

For an irreducible representation object $\sigma:\operatorname{IrrRep}(G)$, `IrrRep.cl σ` is its equivalence class in `IrrCl G`, i.e. the image of $\sigma$ under the quotient map. Here $G$ is implicit and $\sigma$ is explicit.

## D18. `GlobalTheory.SmGL.IrrRep.cl_eq_iff`

For $\sigma,\tau:\operatorname{IrrRep}(G)$,

$$
\sigma.\mathrm{cl}=\tau.\mathrm{cl}
\quad\Longleftrightarrow\quad
\text{there exists an equivalence of representations }
\sigma.\rho\simeq \tau.\rho.
$$

This is exactly the quotient-equality criterion for the setoid of D14.

## D19. `GlobalTheory.SmGL.IrrCl.rep`

For a class $c:\operatorname{IrrCl}(G)$, `IrrCl.rep c` is a chosen representative irreducible representation object in that class, obtained from the quotient representative `Quotient.out`. It is noncomputable. Here $G$ is implicit and $c$ is explicit.

## D20. `GlobalTheory.SmGL.IrrCl.cl_rep`

For every class $c:\operatorname{IrrCl}(G)$,

$$
c.\mathrm{rep}.\mathrm{cl}=c.
$$

Thus the chosen representative of $c$ lies in the class $c$. This is a simp theorem, proved by `Quotient.out_eq`.

## D21. `GlobalTheory.SmGL.IrrRep.nonempty_equiv_rep`

For every irreducible representation object $\sigma:\operatorname{IrrRep}(G)$, there exists an equivalence of representations

$$
\sigma.\mathrm{cl}.\mathrm{rep}.\rho \simeq \sigma.\rho.
$$

The proof applies D18 to the equality from D20, with $c=\sigma.\mathrm{cl}$.

## D22. `GlobalTheory.SmGL.IrrRep.cl_ofChar_inj`

Assume $G$ is a topological group. Let $\chi,\psi:G\to \mathbb C^\times$ be multiplicative characters, and let $h_\chi,h_\psi$ be proofs that they are smooth characters. Then

$$
(\operatorname{IrrRep.ofChar}\chi h_\chi).\mathrm{cl}
=
(\operatorname{IrrRep.ofChar}\psi h_\psi).\mathrm{cl}
\quad\Longleftrightarrow\quad
\chi=\psi.
$$

The forward direction is proved by contradiction. If $\chi\ne\psi$, then `Model.jhMult_ofChar_ne` gives

$$
\operatorname{jhMult}(\operatorname{ofChar}\chi,\operatorname{ofChar}\psi)=0.
$$

On the other hand, equality of classes gives an equivalence between the two one-dimensional representations. Using `jhMult_congr_left` and `jhMult_self` for the irreducible representation `ofChar ψ`, the same multiplicity is $1$. This contradicts $0=1$. The reverse direction is immediate by reflexivity.

## D23. `GlobalTheory.SmGL.finite_constituents`

Let $\pi$ be a complex representation of $G$ on $V$, and assume $\pi$ has finite length. Then the set of irreducible classes whose chosen representative occurs in $\pi$ with nonzero multiplicity is finite:

$$
\{c:\operatorname{IrrCl}(G)\mid
\operatorname{jhMult}(c.\mathrm{rep}.\rho,\pi)\ne 0\}
$$

is finite.

The proof uses the order isomorphism between subrepresentations of $\pi$ and submodules over the monoid algebra. Finite length gives both Noetherian and Artinian conditions, hence well-foundedness of the subrepresentation order. One proves by well-founded induction on a subrepresentation $S\le \pi$ that

$$
\{c\mid \operatorname{jhMult}(c.\mathrm{rep}.\rho,S)\ne 0\}
$$

is finite. If $S=\bot$, all multiplicities vanish by `jhMult_of_subsingleton`. If $S\ne\bot$, choose $T\lessdot S$. By D6, $S/T$ is irreducible. The set of classes occurring in $S/T$ is a subsingleton: any two such classes are equivalent to the irreducible $S/T$, hence to each other. The set for $T$ is finite by induction. The exact relation from D7,

$$
\operatorname{jhMult}(c.\mathrm{rep}.\rho,S)
=
\operatorname{jhMult}(c.\mathrm{rep}.\rho,T)
+
\operatorname{jhMult}(c.\mathrm{rep}.\rho,S/T),
$$

shows that any nonzero occurrence in $S$ must occur in either $T$ or $S/T$. Thus the set for $S$ is contained in a finite union. Finally, applying this to the top subrepresentation and using D2 with `topEquiv` gives the result for $\pi$.

## D24. `GlobalTheory.SmGL.cls`

Let $\pi$ be a complex representation of $G$ on $V$, and let $h$ be a proof that $\pi$ has finite length. Then `cls π h` is the element of `Groth G` defined by the finitely supported integer-valued function

$$
c\longmapsto
\bigl(\operatorname{jhMult}(c.\mathrm{rep}.\rho,\pi)\bigr).\mathrm{toNat}
\quad\in \mathbb Z.
$$

The finite-support condition is supplied by D23: if the value is nonzero, then the multiplicity is nonzero, so the class belongs to the finite set `finite_constituents h`. Here $G$ is implicit; $\pi$ and $h$ are explicit.

## D25. `GlobalTheory.SmGL.cls_apply`

For a finite-length representation $\pi$, a proof $h$ of finite length, and a class $c:\operatorname{IrrCl}(G)$,

$$
\operatorname{cls}(\pi,h)(c)
=
\bigl(\operatorname{jhMult}(c.\mathrm{rep}.\rho,\pi)\bigr).\mathrm{toNat}
\quad\text{as an integer}.
$$

This is true by definition.

## D26. `GlobalTheory.SmGL.cls_apply_cl`

For a finite-length representation $\pi$, a proof $h$ of finite length, and an irreducible representation object $\sigma:\operatorname{IrrRep}(G)$, there exists a natural number $r$ such that

$$
\operatorname{jhMult}(\sigma.\rho,\pi)=r
$$

in extended naturals, and

$$
\operatorname{cls}(\pi,h)(\sigma.\mathrm{cl})=r
$$

in integers. The proof uses D21 to replace $\sigma$ by the chosen representative of its class, D25 to evaluate `cls`, and the fact that the multiplicity is finite (not top) because $\sigma$ is irreducible and $\pi$ has finite length, via `jhMult_ne_top`.

## D27. `GlobalTheory.SmGL.cls_congr`

Let $\pi$ and $\tau$ be finite-length complex representations, and let $\varphi:\pi\simeq \tau$ be an equivalence. Then

$$
\operatorname{cls}(\pi,h)=\operatorname{cls}(\tau,h')
$$

for any proofs $h,h'$ of finite length. The proof extends by class $c$, evaluates both sides with D25, and uses D2 with the equivalence $\varphi$ to identify the multiplicities.

## D28. `GlobalTheory.SmGL.cls_exact`

Let

$$
\pi_1,\pi,\pi_2
$$

be complex representations, and suppose there are intertwining maps

$$
\iota:\pi_1\to \pi,
\qquad
p:\pi\to \pi_2.
$$

Assume:
1. $\iota$ is injective;
2. $p$ is surjective;
3. the pair $(\iota,p)$ is exact at $\pi$, i.e. the composite $p\circ \iota$ is zero and the kernel of $p$ is the image of $\iota$;
4. $\pi,\pi_1,\pi_2$ all have finite length.
Then

$$
\operatorname{cls}(\pi,h)
=
\operatorname{cls}(\pi_1,h_1)
+
\operatorname{cls}(\pi_2,h_2).
$$

The proof extends by a class $c$, applies `JHMult.jhMult_exact` to the exact sequence for the irreducible representation $c.\mathrm{rep}.\rho$, and uses additivity of `toNat` for finite extended naturals, supplied by `jhMult_ne_top` for $\pi_1$ and $\pi_2$. Finally it uses additivity in the finitely supported functions.

## D29. `GlobalTheory.SmGL.cls_irr`

Let $\sigma:\operatorname{IrrRep}(G)$ be an irreducible representation object, and let $h$ be a proof that its underlying representation has finite length. Then

$$
\operatorname{cls}(\sigma.\rho,h)
=
\operatorname{Finsupp.single}(\sigma.\mathrm{cl},1).
$$

In other words, the class of an irreducible representation is the basis element at its equivalence class with coefficient $1$.

The proof extends by a class $c$. If $c=\sigma.\mathrm{cl}$, D21 gives an equivalence between the chosen representative of $c$ and $\sigma$, and D5 gives multiplicity $1$. If $c\ne\sigma.\mathrm{cl}$, one shows that the multiplicity of $c.\mathrm{rep}$ in $\sigma$ is zero. Otherwise D4 and irreducibility would give an equivalence between $c.\mathrm{rep}$ and $\sigma$, hence equality of their classes by D18, contradicting $c\ne\sigma.\mathrm{cl}$. Thus the coefficient is zero.

## D30. `GlobalTheory.SmGL.IrrRep.hasFiniteLength`

Every irreducible representation object $\sigma:\operatorname{IrrRep}(G)$ has finite length:

$$
\operatorname{HasFiniteLength}(\sigma.\rho).
$$

The proof uses the order isomorphism between subrepresentations of $\sigma.\rho$ and submodules over the monoid algebra. Irreducibility gives that the order of subrepresentations is a simple order, hence finite. Therefore the corresponding module has only finitely many submodules, which implies both the Noetherian and Artinian conditions. The finite-length criterion then gives `HasFiniteLength σ.ρ`.
