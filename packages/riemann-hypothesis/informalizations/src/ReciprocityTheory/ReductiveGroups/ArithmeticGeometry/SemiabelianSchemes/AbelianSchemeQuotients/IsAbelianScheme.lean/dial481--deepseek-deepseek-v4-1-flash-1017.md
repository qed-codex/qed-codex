---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/AbelianSchemeQuotients/IsAbelianScheme.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This material is definitional. It introduces three notions: abelian schemes over an arbitrary base, torus-extension data for a group scheme over a field, and semi-abelian group schemes over an arbitrary base. The central idea is that a semi-abelian group scheme is a commutative, smooth, separated, quasi-compact, geometrically connected group scheme whose every geometric fibre is an extension of an abelian scheme by a split torus with finite free character group. No theorem is asserted beyond these definitions.

Throughout, a group scheme over a base is a group object in the category of schemes over that base. For a commutative ring $R$ and an abelian group $Y$, let $R[Y]$ denote the group ring of the additive group $Y$ with coefficients in $R$. The split affine torus over $\operatorname{Spec} R$ associated to $Y$ is $\operatorname{Spec}(R[Y])$ with its natural morphism to $\operatorname{Spec} R$. For a scheme $V$, the split torus $\mathbf T_V(Y)$ over $V$ associated to $Y$ is the base change of $\operatorname{Spec}(\mathbb Z[Y])\to \operatorname{Spec}\mathbb Z$ along the unique morphism from $V$ to the terminal copy of $\operatorname{Spec}\mathbb Z$. It carries its standard group-scheme structure. For a field $K$, we write $\mathbf T_K(Y)$ for $\mathbf T_{\operatorname{Spec}K}(Y)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.IsAbelianScheme -->
**Definition 1 (Abelian scheme).** Let $S$ be a scheme and let $A$ be a group scheme over $S$. Then $A$ is an abelian scheme over $S$ if it satisfies the following four conditions: $A$ is commutative as a group scheme; the structure morphism $A\to S$ is smooth; it is proper; and it is geometrically connected.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.TorusExtension -->
**Definition 2 (Torus-extension data over a field).** Let $K$ be a field and let $H$ be a group scheme over $\operatorname{Spec}K$. Torus-extension data for $H$ consist of the following.

First, a finitely generated free abelian group $X$.

Second, an abelian scheme $B$ over $\operatorname{Spec}K$, together with a homomorphism of group schemes $q:H\to B$ whose underlying morphism is flat, surjective, and quasi-compact.

Third, a homomorphism of group schemes $i:\mathbf T_K(X)\to H$ from the split torus over $\operatorname{Spec}K$ associated to $X$ into $H$.

Finally, the requirement that $i$ exhibit $\mathbf T_K(X)$ as the kernel of $q$. Explicitly, let $\mathbf 1$ be the unit object over $\operatorname{Spec}K$, namely $\operatorname{Spec}K$ with its identity morphism, and let $\eta:\mathbf 1\to B$ be the identity section of $B$. Then the square
$$
\begin{array}{ccc}
\mathbf T_K(X) & \xrightarrow{\,i\,} & H\\
\downarrow & & \downarrow{\,q\,}\\
\mathbf 1 & \xrightarrow{\,\eta\,} & B
\end{array}
$$
is a pullback square. Equivalently, the composite of $i$ followed by $q$ agrees with the composite of the canonical structure map $\mathbf T_K(X)\to \mathbf 1$ followed by $\eta$, and the square identifies $\mathbf T_K(X)$ with the fibre of $q$ over the identity section of $B$. Thus the data encode an extension of the abelian scheme $B$ by the split torus $\mathbf T_K(X)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.IsSemiAbelian -->
**Definition 3 (Semi-abelian group scheme).** Let $W$ be a scheme and let $J$ be a group scheme over $W$. Then $J$ is semi-abelian over $W$ if it satisfies the following conditions: $J$ is commutative as a group scheme; the structure morphism $J\to W$ is smooth; it is separated; it is quasi-compact; and it is geometrically connected. In addition, for every algebraically closed field $\Omega$ and every morphism $p:\operatorname{Spec}\Omega\to W$, the base change $p^*J$ over $\operatorname{Spec}\Omega$ admits a torus-extension structure in the sense of Definition 2. That is, every geometric fibre of $J$ is an extension of an abelian scheme by a split torus associated to a finitely generated free abelian group.
