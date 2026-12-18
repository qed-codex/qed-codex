---
module: "src/ReciprocityTheory/GaloisValuations/ContinuousConstSMulQuotient.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central construction of this module is a family of continuous group-cohomology cup products in bidegrees $(1,1)$, $(0,2)$, and $(2,0)$, obtained from a continuous equivariant bilinear pairing of representations. The main point is that the naive formulas on continuous cocycles are continuous 2-cocycles and that they descend to cohomology because cup products with coboundaries become 2-coboundaries. The module then applies the same cohomological language to define local condition families, Selmer submodules, Sha-type local-vanishing submodules, restriction kernels for a subgroup, and Greenberg Selmer submodules attached to a stable submodule of a coefficient module.

Throughout, $R$ is a commutative ring. Let $G$ be a group equipped with a topology, and let $M$ be a topological $R$-module: an additive abelian group with an $R$-module structure, a topology for which addition is continuous, and continuous multiplication by each constant scalar. A representation $\rho:G\to \operatorname{Aut}_R(M)$ is a homomorphism into the $R$-linear automorphisms of $M$. We say that $\rho$ has continuous action if the map $G\times M\to M$, $(g,m)\mapsto \rho(g)m$, is continuous.

For a representation $\rho$ on $M$, the continuous cochain groups used here are as follows. The continuous 1-cocycles are
$$
Z^1(\rho)=\left\{z:G\to M\ \middle|\ z\text{ continuous and }z(gh)=z(g)+\rho(g)z(h)\ \forall g,h\in G\right\}.
$$
The continuous 2-cocycles are
$$
Z^2(\rho)=\left\{z:G\times G\to M\ \middle|\ z\text{ continuous and }\rho(g)z(h,k)-z(gh,k)+z(g,hk)-z(g,h)=0\ \forall g,h,k\in G\right\}.
$$
The degree-zero cohomology is the invariant submodule
$$
H^0(\rho)=M^\rho=\{m\in M:\rho(g)m=m\ \forall g\in G\}.
$$
The coboundary maps are
$$
d^0_\rho(a)(g)=\rho(g)a-a,
\qquad
d^1_\rho(c)(g,h)=\rho(g)c(h)-c(gh)+c(g),
$$
where $a\in M$ and $c:G\to M$ is continuous. Put $B^1(\rho)=d^0_\rho(M)$ and $B^2(\rho)=d^1_\rho(C(G,M))$, where $C(G,M)$ denotes the continuous maps $G\to M$. The cohomology modules are
$$
H^1(\rho)=Z^1(\rho)/(B^1(\rho)\cap Z^1(\rho)),
\qquad
H^2(\rho)=Z^2(\rho)/(B^2(\rho)\cap Z^2(\rho)).
$$
For a continuous homomorphism $\phi:H\to G$, restriction of cocycles by $\phi$ induces linear maps
$$
\operatorname{res}^1_{\rho,\phi}:H^1(\rho)\to H^1(\rho\circ\phi),
\qquad
\operatorname{res}^2_{\rho,\phi}:H^2(\rho)\to H^2(\rho\circ\phi),
$$
where $(\rho\circ\phi)(h)=\rho(\phi(h))$.

Let $M'$ and $P$ be further topological $R$-modules, with representations $\rho'$ on $M'$ and $\rho_P$ on $P$. Let $b:M\times M'\to P$ be an $R$-bilinear pairing, regarded as a linear map $M\to \operatorname{Lin}_R(M',P)$. Assume the associated map $M\times M'\to P$ is continuous, and assume the equivariance identity
$$
b(\rho(g)x,\rho'(g)y)=\rho_P(g)b(x,y)
$$
for all $g\in G$, $x\in M$, and $y\in M'$.

<!-- lean: ReciprocityTheory.Gal.cupCocycleZ1Z1 -->
**Definition (First cup product on cocycles).** Assume $\rho'$ has continuous action. For $x\in Z^1(\rho)$ and $y\in Z^1(\rho')$, define a 2-cochain $x\smile y:G\times G\to P$ by
$$
(x\smile y)(g,h)=b\bigl(x(g),\rho'(g)y(h)\bigr).
$$
Then $x\smile y$ is a continuous 2-cocycle for $\rho_P$. The construction is $R$-linear in $x$ and in $y$, hence gives a linear map
$$
Z^1(\rho)\to \operatorname{Lin}_R\bigl(Z^1(\rho'),Z^2(\rho_P)\bigr).
$$
Continuity follows from continuity of $x$, $y$, $b$, and the continuous action of $\rho'$. The 2-cocycle identity follows from the 1-cocycle identities for $x$ and $y$, the additivity of $b$, and the equivariance identity for $b$.

<!-- lean: ReciprocityTheory.Gal.cupCocycleZ1Z1_apply -->
**Theorem (Value of the first cup product on cocycles).** Under the hypotheses of the preceding definition, for $x\in Z^1(\rho)$, $y\in Z^1(\rho')$, and $g,h\in G$, one has
$$
(x\smile y)(g,h)=b\bigl(x(g),\rho'(g)y(h)\bigr).
$$

<!-- lean: ReciprocityTheory.Gal.cupProductH1H1 -->
**Definition (Cup product on first cohomology).** Assume $\rho'$ has continuous action. The cup product on cocycles descends to an $R$-bilinear map
$$
H^1(\rho)\times H^1(\rho')\to H^2(\rho_P),
$$
equivalently a linear map
$$
H^1(\rho)\to \operatorname{Lin}_R\bigl(H^1(\rho'),H^2(\rho_P)\bigr).
$$
Indeed, if $x=d^0_\rho(a)$ is a coboundary, then $x\smile y=d^1_{\rho_P}(c)$ with $c(h)=b(a,y(h))$, which is continuous because $y$ and $b$ are continuous. If instead $y=d^0_{\rho'}(a')$ is a coboundary, then $x\smile y=d^1_{\rho_P}(c')$ with
$$
c'(g)=-b\bigl(x(g),\rho'(g)a'\bigr),
$$
whose continuity uses the continuous action of $\rho'$. Hence the pairing is well defined on both quotient cohomology modules.

<!-- lean: ReciprocityTheory.Gal.cupCocycleH0Z2 -->
**Definition (Cup product of an invariant and a 2-cocycle).** For $m\in H^0(\rho)$ and $f\in Z^2(\rho')$, define a 2-cochain $m\smile f:G\times G\to P$ by
$$
(m\smile f)(g,h)=b\bigl(m,f(g,h)\bigr).
$$
Then $m\smile f$ is a continuous 2-cocycle for $\rho_P$, and the construction is $R$-linear in $m$ and in $f$. Continuity follows from continuity of $f$ and $b$. The cocycle identity follows from that of $f$ together with the invariance of $m$ and the equivariance identity for $b$.

<!-- lean: ReciprocityTheory.Gal.cupCocycleH0Z2_apply -->
**Theorem (Value of the invariant-2-cocycle cup product).** For $m\in H^0(\rho)$, $f\in Z^2(\rho')$, and $(g,h)\in G\times G$,
$$
(m\smile f)(g,h)=b\bigl(m,f(g,h)\bigr).
$$

<!-- lean: ReciprocityTheory.Gal.cupProductH0H2 -->
**Definition (Cup product from zeroth to second cohomology).** The preceding construction descends to an $R$-bilinear map
$$
H^0(\rho)\times H^2(\rho')\to H^2(\rho_P).
$$
If $f=d^1_{\rho'}(c)$ is a 2-coboundary, then $m\smile f=d^1_{\rho_P}(c_m)$ with $c_m(g)=b(m,c(g))$. Here continuity of $c_m$ follows from continuity of $c$ and $b$, and the coboundary identity uses the invariance of $m$ together with the equivariance of $b$. Thus the pairing is well defined on the quotient $H^2(\rho')$.

<!-- lean: ReciprocityTheory.Gal.cupCocycleZ2H0 -->
**Definition (Cup product of a 2-cocycle and an invariant).** For $f\in Z^2(\rho)$ and $n\in H^0(\rho')$, define a 2-cochain $f\smile n:G\times G\to P$ by
$$
(f\smile n)(g,h)=b\bigl(f(g,h),n\bigr).
$$
Then $f\smile n$ is a continuous 2-cocycle for $\rho_P$, and the construction is $R$-linear in $f$ and in $n$. Continuity follows from continuity of $f$ and $b$. The cocycle identity follows from that of $f$ together with the invariance of $n$ and the equivariance identity for $b$.

<!-- lean: ReciprocityTheory.Gal.cupCocycleZ2H0_apply -->
**Theorem (Value of the 2-cocycle-invariant cup product).** For $f\in Z^2(\rho)$, $n\in H^0(\rho')$, and $(g,h)\in G\times G$,
$$
(f\smile n)(g,h)=b\bigl(f(g,h),n\bigr).
$$

<!-- lean: ReciprocityTheory.Gal.cupProductH2H0 -->
**Definition (Cup product from second and zeroth cohomology).** The preceding construction descends to an $R$-bilinear map
$$
H^2(\rho)\times H^0(\rho')\to H^2(\rho_P).
$$
If $f=d^1_\rho(c)$ is a 2-coboundary, then $f\smile n=d^1_{\rho_P}(c_n)$ with $c_n(g)=b(c(g),n)$. Continuity of $c_n$ follows from continuity of $c$ and $b$, and the coboundary identity uses the invariance of $n$ together with the equivariance of $b$. Thus the pairing is well defined on the quotient $H^2(\rho)$.

Now let $I$ be an index set, let $\{D_i\}_{i\in I}$ be groups each equipped with a topology, and let $\phi_i:D_i\to G$ be continuous homomorphisms. Write $\rho\circ\phi_i$ for the representation of $D_i$ on $M$ given by $d\mapsto \rho(\phi_i(d))$.

<!-- lean: ReciprocityTheory.Gal.LocCond -->
**Definition (Local condition family).** A local condition family for $\rho$ along the maps $\phi_i$ is a family
$$
L=(L_i)_{i\in I},
\qquad
L_i\le H^1(\rho\circ\phi_i),
$$
where each $L_i$ is an $R$-submodule of the corresponding first cohomology module.

<!-- lean: ReciprocityTheory.Gal.Sel -->
**Definition (Selmer submodule).** Given a local condition family $L=(L_i)_{i\in I}$, the associated Selmer submodule is
$$
\operatorname{Sel}(L)
=
\left\{x\in H^1(\rho):\operatorname{res}^1_{\rho,\phi_i}(x)\in L_i\ \text{for every }i\in I\right\}
=
\bigcap_{i\in I}\left(\operatorname{res}^1_{\rho,\phi_i}\right)^{-1}(L_i).
$$
It is an $R$-submodule of $H^1(\rho)$.

<!-- lean: ReciprocityTheory.Gal.mem_Sel -->
**Theorem (Membership in the Selmer submodule).** For $x\in H^1(\rho)$ and a local condition family $L=(L_i)_{i\in I}$,
$$
x\in \operatorname{Sel}(L)
\quad\Longleftrightarrow\quad
\operatorname{res}^1_{\rho,\phi_i}(x)\in L_i
\ \text{for every }i\in I.
$$

<!-- lean: ReciprocityTheory.Gal.Sha1 -->
**Definition (First Sha submodule).** The first local-vanishing submodule is
$$
\operatorname{Sha}^1
=
\bigcap_{i\in I}\ker\left(\operatorname{res}^1_{\rho,\phi_i}\right)
\le H^1(\rho).
$$
Thus its elements are the first cohomology classes whose restriction along every $\phi_i$ vanishes.

<!-- lean: ReciprocityTheory.Gal.Sha2 -->
**Definition (Second Sha submodule).** The second local-vanishing submodule is
$$
\operatorname{Sha}^2
=
\bigcap_{i\in I}\ker\left(\operatorname{res}^2_{\rho,\phi_i}\right)
\le H^2(\rho).
$$
Thus its elements are the second cohomology classes whose restriction along every $\phi_i$ vanishes.

Next let $K$ be a group equipped with a topology, let $N$ be a topological $R$-module, and let $\rho_K$ be a representation of $K$ on $N$. Let $J\le K$ be a subgroup, and let $\iota_J:J\to K$ be the inclusion.

<!-- lean: ReciprocityTheory.Gal.H1ur -->
**Definition (Unramified first cohomology with respect to a subgroup).** The subgroup-$J$ unramified part of the first cohomology is
$$
H^1_{\mathrm{ur}}(\rho_K,J)
=
\ker\left(\operatorname{res}^1_{\rho_K,\iota_J}\right)
\le H^1(\rho_K).
$$
It consists of the first cohomology classes whose restriction to $J$ vanishes.

<!-- lean: ReciprocityTheory.Gal.continuous_mkQ -->
**Theorem (Continuity of the quotient map).** Let $N_0\le N$ be an $R$-submodule. With the quotient topology on $N/N_0$, the quotient map
$$
q_{N_0}:N\to N/N_0
$$
is continuous.

<!-- lean: ReciprocityTheory.Gal.continuousConstSMul_quotient -->
**Theorem (Continuous constant scalar multiplication on a quotient).** Let $S\le N$ be an $R$-submodule. If $N$ has continuous multiplication by every constant scalar, then the quotient $N/S$, with the quotient topology, also has continuous multiplication by every constant scalar.

<!-- lean: ReciprocityTheory.Gal.toQuotientH1 -->
**Definition (Induced map on first cohomology from a quotient).** Let $N_+\le N$ be an $R$-submodule stable under $\rho_K$, meaning that
$$
\rho_K(k)(N_+)\subseteq N_+
\qquad\text{for every }k\in K.
$$
Let $\bar\rho_K$ be the quotient representation on $N/N_+$, defined by
$$
\bar\rho_K(k)(n+N_+)=\rho_K(k)n+N_+.
$$
The quotient map $q_+:N\to N/N_+$ is continuous and satisfies
$$
q_+\bigl(\rho_K(k)n\bigr)=\bar\rho_K(k)q_+(n).
$$
Hence it induces a linear map
$$
q_{+,*}:H^1(\rho_K)\to H^1(\bar\rho_K),
$$
sending the class of a 1-cocycle $z:K\to N$ to the class of $q_+\circ z$. In words, one first applies $z$ and then the quotient map.

<!-- lean: ReciprocityTheory.Gal.greenbergSelmer -->
**Definition (Greenberg Selmer submodule).** With the same stable submodule $N_+\le N$ and subgroup $J\le K$, the Greenberg Selmer submodule is
$$
H^1_{\mathrm{Gr}}(\rho_K,N_+,J)
=
\ker\left(
\operatorname{res}^1_{\bar\rho_K,\iota_J}
\circ
q_{+,*}
\right)
\le H^1(\rho_K).
$$
Thus a class lies in this submodule exactly when its image in $H^1(\bar\rho_K)$ restricts to zero on $J$. The composition means: first apply $q_{+,*}$, then restrict along $\iota_J$.

<!-- lean: ReciprocityTheory.Gal.strictGreenbergSelmer -->
**Definition (Strict Greenberg Selmer submodule).** With the same data, the strict Greenberg Selmer submodule is
$$
H^1_{\mathrm{Gr},\mathrm{str}}(\rho_K,N_+)
=
\ker\left(q_{+,*}\right)
\le H^1(\rho_K).
$$
It consists of the first cohomology classes of $\rho_K$ whose image in $H^1(\bar\rho_K)$ is zero.
