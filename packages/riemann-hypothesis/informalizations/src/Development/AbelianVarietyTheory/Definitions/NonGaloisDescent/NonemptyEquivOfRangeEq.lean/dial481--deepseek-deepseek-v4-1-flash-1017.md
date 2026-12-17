---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/NonemptyEquivOfRangeEq.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

All representations below are complex representations. For a group $G$ and a complex vector space $V$, a representation assigns to each $g\in G$ a linear automorphism of $V$. An intertwining map between representations $\rho$ and $\sigma$ is a $G$-equivariant linear map, and an equivalence of representations is a bijective intertwining map. A subrepresentation is a $G$-invariant linear subspace, and an irreducible representation is a nonzero representation with no proper nonzero subrepresentation.

## General constructions and transport of equivalences

<!-- lean: GlobalTheory.LocGL.descend -->
Let $q:G\to M$ be a surjective group homomorphism, and let $\rho$ be a representation of $G$ on $V$. If the kernel of $q$ acts trivially, meaning $q(g)=1$ implies $\rho(g)=1$, then $\rho$ descends to a representation of $M$ on $V$ by defining the action of $q(g)$ to be $\rho(g)$. This is well defined because $q$ is surjective and the kernel of $q$ lies in the kernel of $\rho$.

<!-- lean: GlobalTheory.LocGL.descend_apply -->
The descended representation satisfies $\widetilde\rho(q(g))=\rho(g)$ for every $g\in G$.

<!-- lean: GlobalTheory.LocGL.equivOfBijective -->
If $f:\rho\to\sigma$ is an intertwining map whose underlying linear map is bijective, then $f$ is an equivalence of representations. Consequently, equivalences can be transported through standard constructions.

<!-- lean: GlobalTheory.LocGL.twistEquiv -->
For a multiplicative character $\chi:G\to\mathbb C^\times$, the twisted representation $\rho^\chi$ acts by $\rho^\chi(g)=\chi(g)\rho(g)$. Any equivalence $\rho\simeq\sigma$ restricts to an equivalence $\rho^\chi\simeq\sigma^\chi$ with the same underlying linear map.

<!-- lean: GlobalTheory.LocGL.compEquiv -->
Similarly, for a group homomorphism $s:K\to G$, pulling back along $s$ sends an equivalence $\rho\simeq\sigma$ to an equivalence of the composed representations $\rho\circ s\simeq\sigma\circ s$.

<!-- lean: GlobalTheory.LocGL.piTensorEquiv -->
For a family of groups $\Gamma_a$ and representations $\rho_a$ on spaces $Y_a$, the tensor product representation on $\bigotimes_a Y_a$ of the product group $\prod_a\Gamma_a$ acts componentwise on the tensor factors. If for every $a$ there is an equivalence $\rho_a\simeq\sigma_a$, then the tensor product of these equivalences gives an equivalence of the corresponding tensor product representations.

<!-- lean: GlobalTheory.LocGL.subrepIso -->
An equivalence $e:\rho\to\sigma$ induces an order isomorphism between the lattices of subrepresentations of $\rho$ and $\sigma$.

<!-- lean: GlobalTheory.LocGL.mem_subrepIso -->
A subrepresentation $S\subseteq V$ is sent to its image $e(S)\subseteq W$, and a vector $w\in W$ lies in this image exactly when $e^{-1}(w)\in S$.

<!-- lean: GlobalTheory.LocGL.subrepTwist -->
For any character $\chi$, the identity map on the underlying vector space gives an order isomorphism between the subrepresentations of $\rho^\chi$ and those of $\rho$: a subspace is invariant under $\rho^\chi$ exactly when it is invariant under $\rho$, because the two actions differ by a nonzero scalar at each group element.

<!-- lean: GlobalTheory.LocGL.isIrreducible_twist -->
Hence twisting by a character preserves irreducibility.

## Socles, cosocles, and uniqueness

<!-- lean: GlobalTheory.LocGL.IsSocle -->
In the lattice of subrepresentations of a representation $\pi$, an atom is a minimal nonzero subrepresentation, and a coatom is a maximal proper subrepresentation. A representation $\sigma$ is a socle of $\pi$ if $\sigma$ is irreducible and there exists an injective intertwining map $f:\sigma\to\pi$ such that every atom of the subrepresentation lattice of $\pi$ equals the image of $f$. Thus $\pi$ has a unique minimal nonzero subrepresentation, isomorphic to $\sigma$.

<!-- lean: GlobalTheory.LocGL.IsCosocle -->
Dually, $\sigma$ is a cosocle of $\pi$ if $\sigma$ is irreducible and there exists a surjective intertwining map $f:\pi\to\sigma$ such that every coatom of the subrepresentation lattice of $\pi$ equals the kernel of $f$.

<!-- lean: GlobalTheory.LocGL.IsSocle.embeds -->
From the definition, a socle of $\pi$ embeds in $\pi$.

<!-- lean: GlobalTheory.LocGL.IsSocle.isSubquotient -->
It is also a subquotient of $\pi$: its image is a subrepresentation of $\pi$, and the inverse map from that image to $\sigma$ is a surjective intertwining map.

<!-- lean: GlobalTheory.LocGL.IsCosocle.isSubquotient -->
A cosocle of $\pi$ is a quotient of $\pi$, hence also a subquotient.

<!-- lean: GlobalTheory.LocGL.IsSocle.of_equiv -->
The socle and cosocle properties are invariant under equivalence in both variables. If $\sigma$ is a socle of $\pi$, and $a:\sigma\simeq\sigma'$ and $b:\pi\simeq\pi'$ are equivalences, then $\sigma'$ is a socle of $\pi'$, with the transported map $b\circ f\circ a^{-1}$.

<!-- lean: GlobalTheory.LocGL.IsCosocle.of_equiv -->
The cosocle case is analogous, with transported map $a\circ f\circ b^{-1}$.

<!-- lean: GlobalTheory.LocGL.isSocle_self -->
<!-- lean: GlobalTheory.LocGL.isCosocle_self -->
Every irreducible representation is both its own socle and its own cosocle. Indeed, the identity map is injective and surjective, and in an irreducible representation the only subrepresentations are $0$ and the whole space, so the only atom is the whole space and the only coatom is $0$.

<!-- lean: GlobalTheory.LocGL.isAtom_range -->
If $\sigma$ is irreducible and $f:\sigma\to\pi$ is an injective intertwining map, then the image of $f$ is an atom in the subrepresentation lattice of $\pi$. Because $\sigma$ is nonzero (being irreducible) and $f$ is injective, the image of $f$ is nonzero. Moreover, any subrepresentation of $\pi$ contained in the image corresponds, by taking preimages under $f$, to a subrepresentation of $\sigma$; irreducibility of $\sigma$ forces that preimage to be either $0$ or $\sigma$, so the image has no proper nonzero subrepresentation inside it.

<!-- lean: GlobalTheory.LocGL.isCoatom_ker -->
Dually, if $\sigma$ is irreducible and $f:\pi\to\sigma$ is a surjective intertwining map, then the kernel of $f$ is a coatom of $\pi$. Because $\sigma$ is nonzero and $f$ is surjective, the kernel of $f$ is proper. Moreover, any subrepresentation of $\pi$ containing the kernel maps to a subrepresentation of $\sigma$, hence to either $0$ or $\sigma$; these two alternatives give respectively the kernel itself and the whole space.

<!-- lean: GlobalTheory.LocGL.nonempty_equiv_of_range_eq -->
Two injective intertwining maps into the same representation with the same image have equivalent domains: identifying the common image with each domain gives an equivariant linear isomorphism.

<!-- lean: GlobalTheory.LocGL.nonempty_equiv_of_ker_eq -->
Two surjective intertwining maps from the same representation with the same kernel have equivalent codomains: quotienting by the common kernel gives an equivariant linear isomorphism. These two elementary facts are the basis of the uniqueness statements.

<!-- lean: GlobalTheory.LocGL.IsSocle.equiv_of_embeds -->
If $\sigma$ is a socle of $\pi$, $\tau$ is irreducible, and $\tau$ embeds in $\pi$, then $\tau$ is equivalent to $\sigma$. The embedding of $\tau$ has image an atom of $\pi$; the defining property of the socle says every atom equals the image of the socle map, so the two images agree, and equality of images gives an equivalence.

<!-- lean: GlobalTheory.LocGL.IsCosocle.equiv_of_surjective -->
Dually, if $\sigma$ is a cosocle of $\pi$, $\tau$ is irreducible, and $\pi$ surjects onto $\tau$, then $\tau$ is equivalent to $\sigma$: the kernel of the surjection is a coatom, hence equals the kernel of the cosocle map, and equality of kernels gives an equivalence.

<!-- lean: GlobalTheory.LocGL.IsSocle.unique -->
<!-- lean: GlobalTheory.LocGL.IsCosocle.unique -->
Therefore any two socles of the same representation are equivalent, and any two cosocles of the same representation are equivalent.

## Isotypic components and the character-weighted endomorphism

<!-- lean: GlobalTheory.LocGL.isotypic -->
For representations $\sigma$ on $V$ and $\tau$ on $W$, the $\tau$-isotypic subrepresentation of $\sigma$ is

$$
\operatorname{Iso}_\tau(\sigma)
  = \sum_{f:\tau\to\sigma} \operatorname{im}(f) \subseteq V,
$$

where the sum is over all intertwining maps $f:\tau\to\sigma$. Each image is invariant, so the sum is a subrepresentation.

<!-- lean: GlobalTheory.LocGL.apply_mem_isotypic -->
For every intertwining map $f:\tau\to\sigma$ and every $w\in W$, the vector $f(w)$ lies in $\operatorname{Iso}_\tau(\sigma)$.

<!-- lean: GlobalTheory.LocGL.isotypic_ne_bot_iff -->
The isotypic component is nonzero exactly when there exists a nonzero intertwining map $\tau\to\sigma$. If all such maps are zero, the sum is zero; conversely, a nonzero map has nonzero image and therefore contributes a nonzero subspace.

<!-- lean: GlobalTheory.LocGL.isotypic_ne_bot_iff_embeds -->
If $\tau$ is irreducible, then every nonzero intertwining map $\tau\to\sigma$ is injective, because its kernel is a subrepresentation of $\tau$ and cannot be all of $\tau$; conversely, since $\tau$ is nonzero, any injective intertwining map $\tau\to\sigma$ is nonzero. Hence, for irreducible $\tau$, the isotypic component is nonzero exactly when $\tau$ embeds in $\sigma$.

<!-- lean: GlobalTheory.LocGL.map_mem_isotypic -->
If $\varphi:\sigma\to\sigma'$ is an intertwining map and $v\in\operatorname{Iso}_\tau(\sigma)$, then $\varphi(v)\in\operatorname{Iso}_\tau(\sigma')$: composing $\varphi$ with any map $\tau\to\sigma$ gives a map $\tau\to\sigma'$, so images are carried into the corresponding isotypic sum.

<!-- lean: GlobalTheory.LocGL.isotypicMap -->
<!-- lean: GlobalTheory.LocGL.isotypicMap_apply -->
Restricting $\varphi$ therefore gives an intertwining map

$$
\operatorname{Iso}_\tau(\sigma)\longrightarrow \operatorname{Iso}_\tau(\sigma')
$$

between the isotypic subrepresentations, whose underlying value is simply $\varphi(v)$.

<!-- lean: GlobalTheory.LocGL.charIdem -->
For a finite group $G$, a representation $\sigma$ on $V$, and a finite-dimensional representation $\tau$ on $W$, one defines the character-weighted endomorphism

$$
E_{\sigma,\tau}(v)
  = \frac{\dim_{\mathbb C} W}{|G|}
    \sum_{g\in G} \operatorname{tr}_W(\tau(g^{-1}))\,\sigma(g)v,
\qquad v\in V.
$$

This is a complex-linear endomorphism of $V$ associated with the character of $\tau$.

## Smooth fixed vectors and projection onto fixed vectors

<!-- lean: GlobalTheory.LocGL.cosetSum -->
Let $G$ be any group, let $\pi$ be a representation of $G$ on $V$, let $H\subseteq G$ be a subgroup, and let $U\subseteq H$ be a subgroup with finite quotient $H/U$. Choosing a representative $\dot q\in H$ for each coset $q\in H/U$, define the coset sum

$$
C_{\pi,U}(v)=\sum_{q\in H/U}\pi(\dot q)v.
$$

<!-- lean: GlobalTheory.LocGL.out_apply -->
If $v$ is fixed by $U$, then for every $h\in H$ one has $\pi(\dot{hU})v=\pi(h)v$, because the chosen representative differs from $h$ by an element of $U$. Thus on the subspace of $U$-fixed vectors, the coset sum does not depend on the chosen representatives.

Now let $G$ be a topological group and let $\pi$ be a representation on $V$. The representation is smooth if for every $v\in V$, the stabilizer $\{g\in G:\pi(g)v=v\}$ is open in $G$. For a subgroup $H\subseteq G$, the fixed vectors are

$$
\operatorname{Fix}(\pi,H)
  = \{v\in V:\pi(h)v=v\text{ for all }h\in H\}.
$$

The twisted kernel for the trivial character of $H$ is

$$
\operatorname{TwKer}(\pi,H)
  = \operatorname{span}_{\mathbb C}\{\pi(h)v-v:h\in H,\ v\in V\}.
$$

<!-- lean: GlobalTheory.LocGL.exists_normal_fix -->
For smooth $\pi$, compact $H$, and any $v\in V$, there exists a normal subgroup $U\subseteq H$ of finite index such that every $u\in U$ fixes $v$. Indeed, the stabilizer $S=\{h\in H:\pi(h)v=v\}$ is open in $H$ by smoothness, and compactness of $H$ makes the quotient $H/S$ finite. The normal core of $S$ in $H$ is then a normal finite-index subgroup contained in $S$, hence fixes $v$.

<!-- lean: GlobalTheory.LocGL.isCompl_fixed_twKer -->
The central structural result is that the fixed vectors and the twisted kernel are complementary:

$$
V=\operatorname{Fix}(\pi,H)\oplus \operatorname{TwKer}(\pi,H).
$$

For disjointness, if $v$ lies in both spaces, one uses the averaging argument over a sufficiently small normal finite-index subgroup of $H$ to show that a suitable coset sum of $v$ is both zero and a nonzero scalar multiple of $v$, forcing $v=0$. For spanning, given any $v$, choose a normal finite-index subgroup $U\subseteq H$ fixing $v$. The coset sum $C_{\pi,U}(v)$ is fixed by $H$, while $C_{\pi,U}(v)-|H/U|v$ lies in the twisted kernel because each term $\pi(\dot q)v-v$ does. Scaling by $|H/U|^{-1}$ expresses $v$ as a sum of a fixed vector and a twisted-kernel vector. Compactness and smoothness are used here through the existence of the finite-index fixing subgroup.

<!-- lean: GlobalTheory.LocGL.idem -->
Let $P_{\pi,H}:V\to V$ be the projection onto $\operatorname{Fix}(\pi,H)$ along $\operatorname{TwKer}(\pi,H)$. Thus $P_{\pi,H}(v)\in\operatorname{Fix}(\pi,H)$ and $v-P_{\pi,H}(v)\in\operatorname{TwKer}(\pi,H)$. This projection has the following properties:

<!-- lean: GlobalTheory.LocGL.idem_mem -->
- $P_{\pi,H}(v)$ is fixed by $H$ for every $v$.
<!-- lean: GlobalTheory.LocGL.idem_of_mem -->
- If $v$ is fixed by $H$, then $P_{\pi,H}(v)=v$.
<!-- lean: GlobalTheory.LocGL.idem_eq_zero_iff -->
- $P_{\pi,H}(v)=0$ exactly when $v\in\operatorname{TwKer}(\pi,H)$.
<!-- lean: GlobalTheory.LocGL.idem_apply_mem -->
- For every $h\in H$ and $v\in V$, $P_{\pi,H}(\pi(h)v)=P_{\pi,H}(v)$.
<!-- lean: GlobalTheory.LocGL.idem_eq_cosetSum -->
- If $U\subseteq H$ has finite coset set and $v$ is fixed by $U$, then

$$
P_{\pi,H}(v)
  = \frac{1}{|H/U|}\sum_{q\in H/U}\pi(\dot q)v.
$$

The last formula is obtained by observing that the sum is fixed by $H$, while its difference from $|H/U|v$ lies in the twisted kernel; applying the projection gives the stated average.

## Irreducible smooth classes and twisting

Let $G$ be a group equipped with a topology. Consider the collection of smooth irreducible complex representations of $G$, and let $\mathfrak C(G)$ denote the collection of their equivalence classes. An irreducible smooth representation is a smooth representation that is irreducible. The left regular representation of $G$ acts on the complex group algebra $\mathbb C[G]$, the vector space of finite formal linear combinations of elements of $G$, by left multiplication.

<!-- lean: GlobalTheory.LocGL.orbitMap -->
For any representation $\rho$ on $V$ and any $v\in V$, the orbit map

$$
\mathcal O_{\rho,v}:\mathbb C[G]\longrightarrow V,
\qquad
\mathcal O_{\rho,v}(x)=\rho(x)v,
$$

is an intertwining map from the left regular representation to $\rho$.

<!-- lean: GlobalTheory.LocGL.orbitMap_surjective -->
If $\rho$ is irreducible and $v\neq 0$, then $\mathcal O_{\rho,v}$ is surjective: its image is a nonzero invariant subspace, hence must be all of $V$ by irreducibility.

<!-- lean: GlobalTheory.LocGL.small_irrCl -->
For every group $G$ with a topology, the collection $\mathfrak C(G)$ of equivalence classes of smooth irreducible complex representations is small, i.e. it forms a set rather than a proper class. The proof chooses a nonzero vector in a representative of each class and maps the class to the kernel, a subrepresentation of the regular representation, of the corresponding orbit map from the regular representation to that representative. If two classes have the same kernel, the orbit maps are surjective and the equality-of-kernels lemma gives an equivalence of the representatives, so the classes are equal. The map to subrepresentations of the regular representation is therefore injective, and the collection of such subrepresentations is small.

<!-- lean: GlobalTheory.LocGL.cl_eq_iff_rep -->
For an irreducible smooth representation $\sigma$, let $[\sigma]$ denote its class. If $c$ is a class, choose a representative $\omega_c$ of $c$. Then $[\sigma]=c$ exactly when $\sigma$ is equivalent to $\omega_c$.

<!-- lean: GlobalTheory.LocGL.irrCl_eq_iff -->
Consequently, for classes $c$ and $d$, one has $c=d$ exactly when their representatives $\omega_c$ and $\omega_d$ are equivalent.

<!-- lean: GlobalTheory.LocGL.equivRep -->
For every irreducible smooth representation $\sigma$, there is a chosen equivalence $\sigma\simeq \omega_{[\sigma]}$ between $\sigma$ and the representative of its class.

<!-- lean: GlobalTheory.LocGL.irrTwist -->
A smooth character is a multiplicative character $\chi:G\to\mathbb C^\times$ whose kernel is open in $G$. Assume now that $G$ is a topological group. If $\sigma$ is an irreducible smooth representation and $\chi$ is a smooth character, define the twisted representation $\sigma^\chi$ on the same vector space by $\sigma^\chi(g)=\chi(g)\sigma(g)$. It is again smooth, using smoothness of $\sigma$ and openness of the kernel of $\chi$, and it is irreducible because twisting gives an order isomorphism of subrepresentation lattices. Thus $\sigma^\chi$ is again an irreducible smooth representation.

<!-- lean: GlobalTheory.LocGL.clTwist -->
On equivalence classes, twisting is defined by $c^\chi=[\omega_c^\chi]$.

<!-- lean: GlobalTheory.LocGL.clTwist_cl -->
For every irreducible smooth representation $\sigma$, the class of the twist is the twist of the class: $[\sigma]^\chi=[\sigma^\chi]$. This shows that the class twist is independent of the chosen representative, using the equivalence of twisted representations induced by an equivalence of the original representations.

<!-- lean: GlobalTheory.LocGL.clTwist_clTwist -->
Twisting is compatible with multiplication of characters: for smooth characters $\chi$ and $\psi$, one has

$$
(c^\chi)^\psi=c^{\chi\psi}.
$$

Here $\chi\psi$ is again smooth because the product of smooth characters is smooth.

<!-- lean: GlobalTheory.LocGL.clTwist_one -->
The trivial character acts as the identity: $c^1=c$.

<!-- lean: GlobalTheory.LocGL.clTwist_ofChar -->
Finally, for a smooth character $\chi$, let $\omega_\chi$ be the one-dimensional irreducible smooth representation on $\mathbb C$ on which $g$ acts by multiplication by $\chi(g)$. Then for smooth characters $\chi$ and $\psi$,

$$
[\omega_\chi]^\psi=[\omega_{\chi\psi}].
$$

Thus twisting one-dimensional character representations simply multiplies the corresponding characters.
