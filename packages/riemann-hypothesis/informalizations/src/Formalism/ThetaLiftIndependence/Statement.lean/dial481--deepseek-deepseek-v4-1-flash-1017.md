---
module: "src/Formalism/ThetaLiftIndependence/Statement.lean"
declarations: ["Formalism.ThetaLiftIndependence.kerOp", "Formalism.ThetaLiftIndependence.kerMul", "Formalism.ThetaLiftIndependence.wip", "Formalism.ThetaLiftIndependence.kerAdj", "Formalism.ThetaLiftIndependence.KerAdjoint", "Formalism.ThetaLiftIndependence.KerComp", "Formalism.ThetaLiftIndependence.thetaLiftAMF"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b2f640cf25d78578ba3181a7a0a33e642a63bc56c457f4f35b399b6d1388f508", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 43, "undecided": 26, "verified": 7, "wrong": 10}
---

# Setting

The module is in the namespace `Formalism.ThetaLiftIndependence` and is a `noncomputable` section. There are no theorem or instance declarations; every listed declaration is a definition, some of them proposition-valued. I use “universe-polymorphic” for source type parameters written with `Type*`, and explicitly say “in `Type` (universe 0)” when the source quantifies a type as `Type`.

The only ambient section variables are:

- In the `Adelic` section, implicit variables $G$ in `Type` with `[Group G]`, and implicit subgroups $\Gamma,K\le G$. These variables are used only in D13. Here $G,\Gamma,K$ and the later types $k,W,M$ are in `Type` (universe 0).
- In the `Lat` section, implicit universe-polymorphic variables $K,V$, with assumptions: $K$ is a field, a number field, and a star ring; $V$ is an additive commutative group and a $K$-module and a module over the ring of integers $\mathcal O_K$; and the $K$-module structure is compatible with the $\mathcal O_K$-module structure (`IsScalarTower`). These variables are used in D19–D24.

For readability, $\mathcal O_K$ denotes `NumberField.RingOfIntegers K`, and a “submodule” of $V$ over $\mathcal O_K$ means a `Submodule (NumberField.RingOfIntegers K) V`.

---

## D1. `Formalism.ThetaLiftIndependence.kerOp`

Universe-polymorphic types $R,\iota,\kappa$. Assume $R$ is a commutative semiring and $\iota$ is finite. Explicit parameters are a weight function $w:\iota\to R$, a matrix $K:\iota\to\kappa\to R$, and a vector $f:\iota\to R$. The definition is the function $\kappa\to R$

$$
j\longmapsto \sum_{i\in\iota} w_i\, f_i\, K_{i,j}.
$$

There is no finiteness assumption on $\kappa$.

## D2. `Formalism.ThetaLiftIndependence.kerMul`

Universe-polymorphic types $R,\iota,\kappa,\mu$. Assume $R$ is a commutative semiring and $\kappa$ is finite. Explicit parameters are $w:\kappa\to R$, $K_1:\iota\to\kappa\to R$, and $K_2:\kappa\to\mu\to R$. The definition is

$$
(i,k)\longmapsto \sum_{j\in\kappa} (K_1)_{i,j}\, w_j\, (K_2)_{j,k},
$$

an element of $\iota\to\mu\to R$.

## D3. `Formalism.ThetaLiftIndependence.wip`

Universe-polymorphic types $R,\iota$. Assume $R$ is a commutative semiring with a star structure and $\iota$ is finite. Explicit parameters are $w:\iota\to R$ and $f,g:\iota\to R$. The definition is the weighted inner product

$$
\sum_{i\in\iota} w_i\, \star(f_i)\, g_i.
$$

## D4. `Formalism.ThetaLiftIndependence.kerAdj`

Universe-polymorphic types $R,\iota,\kappa$. Assume $R$ is a commutative semiring with a star structure. The explicit parameter is $K:\iota\to\kappa\to R$. The definition is the adjoint matrix

$$
(j,i)\longmapsto \star(K_{i,j}),
$$

an element of $\kappa\to\iota\to R$. There are no finiteness assumptions.

## D5. `Formalism.ThetaLiftIndependence.chainOp`

Universe-polymorphic $R$ and a universe-polymorphic family of types $\iota:\mathbb N\to\text{Type}$, with every $\iota_j$ finite. Assume $R$ is a commutative semiring. Explicit parameters are $w_j:\iota_j\to R$ and $K_j:\iota_j\to\iota_{j+1}\to R$ for all $j$. The definition is a recursively defined family of maps

$$
\operatorname{chainOp}(w,K,m):(\iota_0\to R)\to(\iota_m\to R).
$$

For $m=0$ it is the identity. For $m+1$,

$$
\operatorname{chainOp}(w,K,m+1,f)
=
\operatorname{kerOp}\bigl(w_m,K_m,\operatorname{chainOp}(w,K,m,f)\bigr).
$$

## D6. `Formalism.ThetaLiftIndependence.KerAdjoint`

This is the proposition that, for every commutative semiring $R$ with a star structure, every finite types $\iota,\kappa$ in `Type` (universe 0), every $w:\iota\to R$, $w':\kappa\to R$, $K:\iota\to\kappa\to R$, $f:\iota\to R$, and $g:\kappa\to R$, if $\star(w_i)=w_i$ for all $i$, then

$$
\operatorname{wip}_{w'}\!\bigl(\operatorname{kerOp}(w,K,f),g\bigr)
=
\operatorname{wip}_{w}\!\bigl(f,\operatorname{kerOp}(w',\operatorname{kerAdj} K,g)\bigr).
$$

All quantified types here are in `Type` (universe 0).

## D7. `Formalism.ThetaLiftIndependence.KerComp`

This is the proposition that, for every commutative semiring $R$, every types $\iota,\kappa,\mu$ in `Type` with $\iota$ and $\kappa$ finite, every $w_1:\iota\to R$, $w_2:\kappa\to R$, $K_1:\iota\to\kappa\to R$, $K_2:\kappa\to\mu\to R$, and $f:\iota\to R$,

$$
\operatorname{kerOp}\bigl(w_2,K_2,\operatorname{kerOp}(w_1,K_1,f)\bigr)
=
\operatorname{kerOp}\bigl(w_1,\operatorname{kerMul}(w_2,K_1,K_2),f\bigr).
$$

All quantified types are in `Type` (universe 0).

## D8. `Formalism.ThetaLiftIndependence.ChainInt`

This is the proposition that, for every commutative ring $R$, subring $S\subseteq R$, finite types $\iota_j$ in `Type`, functions $w_j:\iota_j\to R$, $K_j:\iota_j\to\iota_{j+1}\to R$, and $D:\mathbb N\to R$, if

$$
D_j w_{j,i}\in S\quad\text{for all }j,i,
$$

and

$$
K_j(a,b)\in S\quad\text{for all }j,a,b,
$$

then for every $f:\iota_0\to R$ with $f_i\in S$ for all $i$, every $m:\mathbb N$, and every $y:\iota_m$,

$$
\left(\prod_{j=0}^{m-1} D_j\right)\operatorname{chainOp}(w,K,m,f)(y)\in S.
$$

All quantified types are in `Type` (universe 0).

## D9. `Formalism.ThetaLiftIndependence.kerOpM`

Universe-polymorphic types $R,\iota,\kappa,M,N$. Assume $R$ is a commutative semiring, $M,N$ are additive commutative monoids and $R$-modules, and $\iota$ is finite. Explicit parameters are $w:\iota\to R$, $K:\iota\to\kappa\to (M\to_{\text{linear}}N)$, and $f:\iota\to M$. The definition is

$$
j\longmapsto \sum_{i\in\iota} w_i\bullet K_{i,j}(f_i)\in N.
$$

No finiteness of $\kappa$ is assumed.

## D10. `Formalism.ThetaLiftIndependence.chainOpM`

Universe-polymorphic $R$, families $\iota:\mathbb N\to\text{Type}$ and $M:\mathbb N\to\text{Type}$, with each $\iota_j$ finite and each $M_j$ an additive commutative monoid and $R$-module. Assume $R$ is a commutative semiring. Explicit parameters are $w_j:\iota_j\to R$ and $K_j:\iota_j\to\iota_{j+1}\to (M_j\to_{\text{linear}}M_{j+1})$. The definition is a recursively defined family

$$
\operatorname{chainOpM}(w,K,m):(\iota_0\to M_0)\to(\iota_m\to M_m).
$$

For $m=0$ it is the identity. For $m+1$,

$$
\operatorname{chainOpM}(w,K,m+1,f)
=
\operatorname{kerOpM}\bigl(w_m,K_m,\operatorname{chainOpM}(w,K,m,f)\bigr).
$$

## D11. `Formalism.ThetaLiftIndependence.ChainIntM`

This is the proposition that, for every commutative ring $R$, subring $S\subseteq R$, finite types $\iota_j$, additive commutative groups $M_j$ that are $R$-modules, additive subgroups $\Lambda_j\le M_j$, functions $w_j:\iota_j\to R$, linear maps $K_j:\iota_j\to\iota_{j+1}\to(M_j\to_{\text{linear}}M_{j+1})$, and $D:\mathbb N\to R$, if
1. $s\bullet x\in\Lambda_j$ for all $j$, $s\in S$, and $x\in\Lambda_j$;
2. $D_j w_{j,i}\in S$ for all $j,i$;
3. $K_j(a,b)(x)\in\Lambda_{j+1}$ for all $j,a,b$ and $x\in\Lambda_j$;

then for every $f:\iota_0\to M_0$ with $f_i\in\Lambda_0$ for all $i$, every $m:\mathbb N$, and every $y:\iota_m$,

$$
\left(\prod_{j=0}^{m-1} D_j\right)\bullet \operatorname{chainOpM}(w,K,m,f)(y)\in\Lambda_m.
$$

All quantified types are in `Type` (universe 0).

## D12. `Formalism.ThetaLiftIndependence.OrbitSum`

This is the proposition that, for every finite group $H$ acting on a finite type $X$, every field $k$ of characteristic zero, and every $H$-invariant function $F:X\to k$, one has

$$
|H|^{-1}\sum_{x\in X} F(x)
=
\sum_{O\in H\backslash X}
|\operatorname{Stab}_H(x_O)|^{-1}F(x_O),
$$

where $x_O$ is the chosen representative `Quotient.out O` of the orbit $O$, and the cardinalities are coerced to $k$. All quantified types are in `Type` (universe 0).

## D13. `Formalism.ThetaLiftIndependence.thetaLiftAMF`

This uses the `Adelic` section variables: $G$ is a group in `Type`, and $\Gamma,K\le G$. The types $k,W,M$ are in `Type` (universe 0). Assume $k$ is a field, $W$ and $M$ are $k$-modules, and the double-coset quotient $\Gamma\backslash G/K$ is finite. Explicit parameters are $s:\Gamma\backslash G/K\to G$, $\theta:G\to(W\to_{\text{linear}}M)$, and $f:G\to W$. The definition is

$$
\sum_{c\in\Gamma\backslash G/K}
|\operatorname{stabAt}(\Gamma,K,s(c))|^{-1}
\bullet \theta_{s(c)}\bigl(f(s(c))\bigr)\in M.
$$

Here $\operatorname{stabAt}(\Gamma,K,g)$ is the set of $\gamma\in\Gamma$ such that $g^{-1}\gamma g\in K$, and its cardinality is coerced to $k$.

## D14. `Formalism.ThetaLiftIndependence.ClassSumIndep`

This is the proposition that, for every group $G$, subgroups $\Gamma,K\le G$, field $k$, $k$-module $M$, and finite double-coset quotient $\Gamma\backslash G/K$, if $F:G\to M$ satisfies

$$
F(\gamma g\kappa)=F(g)
$$

for all $\gamma\in\Gamma$, $g\in G$, $\kappa\in K$, then for any two representative functions $s,s':\Gamma\backslash G/K\to G$ satisfying

$$
\operatorname{mk}_{\Gamma,K}(s(c))=c,\qquad
\operatorname{mk}_{\Gamma,K}(s'(c))=c
$$

for every double coset $c$, one has

$$
\sum_c |\operatorname{stabAt}(\Gamma,K,s(c))|^{-1}F(s(c))
=
\sum_c |\operatorname{stabAt}(\Gamma,K,s'(c))|^{-1}F(s'(c)).
$$

All quantified types are in `Type` (universe 0).

## D15. `Formalism.ThetaLiftIndependence.ThetaLiftAMFIndep`

This is the proposition that, for every group $G$, subgroups $\Gamma,K\le G$, field $k$, $k$-modules $W,M$, representation $\rho:k[\Gamma]\to\operatorname{End}_k(W)$, and finite double-coset quotient, if

$$
\theta(\gamma g\kappa)(\rho(\gamma)w)=\theta(g)(w)
$$

for all $\gamma\in\Gamma$, $g\in G$, $\kappa\in K$, $w\in W$, then for every $f\in \operatorname{AMF}(k,\Gamma,K,\rho)$, i.e. every $f:G\to W$ satisfying $f(\gamma g\kappa)=\rho(\gamma)(f(g))$, and for any two representative functions $s,s'$ of the double cosets, one has

$$
\operatorname{thetaLiftAMF}(s,\theta,f)
=
\operatorname{thetaLiftAMF}(s',\theta,f).
$$

All quantified types are in `Type` (universe 0).

## D16. `Formalism.ThetaLiftIndependence.ThetaLiftAMFKIndep`

This is the same statement as D15, but with the representation $\rho_K:k[K]\to\operatorname{End}_k(W)$ on the right subgroup $K$. The equivariance hypothesis is

$$
\theta(\gamma g\kappa)(\rho_K(\kappa^{-1})w)=\theta(g)(w)
$$

for all $\gamma\in\Gamma$, $g\in G$, $\kappa\in K$, $w\in W$. The function $f$ is required to lie in $\operatorname{AMFK}(k,\Gamma,K,\rho_K)$, i.e. $f(\gamma g\kappa)=\rho_K(\kappa^{-1})(f(g))$. Then the same independence of the choice of double-coset representatives holds:

$$
\operatorname{thetaLiftAMF}(s,\theta,f)
=
\operatorname{thetaLiftAMF}(s',\theta,f).
$$

All quantified types are in `Type` (universe 0).

## D17. `Formalism.ThetaLiftIndependence.orbLift`

Universe-polymorphic $H$ (explicit type parameter) and $X$ (implicit type parameter). Assume $H$ is a group acting on $X$. Explicit parameters are a finite set $s:\operatorname{Finset}(X)$ and functions $f,\Theta:X\to\mathbb C$. The definition is

$$
\operatorname{orbLift}(H,s,f,\Theta)
=
\sum_{x\in s} |\operatorname{Stab}_H(x)|^{-1} f(x)\Theta(x),
$$

where the stabilizer cardinality is coerced to $\mathbb C$. No finiteness of $X$ is assumed.

## D18. `Formalism.ThetaLiftIndependence.OrbLiftIndep`

This is the proposition that, for every group $H$ acting on a type $X$, every $H$-invariant subset $A\subseteq X$, every $H$-invariant functions $f,\Theta:X\to\mathbb C$, and every finite subsets $s,s'\subseteq A$ such that each $x\in A$ has a unique representative in $s$ up to the $H$-action, and similarly for $s'$, one has

$$
\operatorname{orbLift}(H,s,f,\Theta)
=
\operatorname{orbLift}(H,s',f,\Theta).
$$

Here “unique representative in $s$” means: for every $x\in A$, there is a unique $y\in s$ such that $x=a\bullet y$ for some $a\in H$. All quantified types are in `Type` (universe 0).

## D19. `Formalism.ThetaLiftIndependence.autL`

This uses the `Lat` section variables $K,V$ (universe-polymorphic) with the number-field and module assumptions. Explicit parameters are a sesquilinear form $h:V\to_{\star}\operatorname{Lin}_K(V,K)$ and an $\mathcal O_K$-submodule $L\subseteq V$. The definition is the set of $K$-linear automorphisms

$$
\{g:V\simeq_K V\mid g\in \operatorname{isom}(h)\ \text{and}\ \operatorname{gmap}(g,L)=L\}.
$$

Thus it is a set of automorphisms preserving both the form $h$ and the lattice $L$.

## D20. `Formalism.ThetaLiftIndependence.latWt`

Using the same `Lat` section variables, with $h$ and $L$ as in D19, the definition is

$$
\operatorname{latWt}(h,L)
=
|\operatorname{autL}(h,L)|^{-1}\in\mathbb C,
$$

where the cardinality of the set $\operatorname{autL}(h,L)$ is coerced from $\mathbb N$ to $\mathbb C$.

## D21. `Formalism.ThetaLiftIndependence.IsClassReps`

Using the `Lat` section variables, explicit parameters are $h$, an $\mathcal O_K$-submodule $L\subseteq V$, and a finite set $s$ of $\mathcal O_K$-submodules of $V$. The proposition says:
1. every $M\in s$ lies in the genus $\operatorname{genus}(h,L)$;
2. every $M\in\operatorname{genus}(h,L)$ is equivalent, under some $g\in\operatorname{isom}(h)$, to a unique member $N\in s$, i.e.

$$
\exists!\,N,\quad N\in s\ \text{and}\ \exists g\in\operatorname{isom}(h),\ \operatorname{gmap}(g,N)=M.
$$

Thus $s$ is a set of representatives for the genus of $L$ under the isometry group of $h$.

## D22. `Formalism.ThetaLiftIndependence.latLift`

Using the `Lat` section variables, explicit parameters are $h$, a finite set $s$ of $\mathcal O_K$-submodules, and functions $f,\Theta:\{\mathcal O_K\text{-submodules of }V\}\to\mathbb C$. The definition is

$$
\operatorname{latLift}(h,s,f,\Theta)
=
\sum_{L\in s}\operatorname{latWt}(h,L)\, f(L)\, \Theta(L).
$$

## D23. `Formalism.ThetaLiftIndependence.thetaLift`

Using the `Lat` section variables, explicit parameters are $h$, a finite set $s$ of $\mathcal O_K$-submodules, a function $f$ on such submodules, and $\tau\in\mathbb C$. The definition is

$$
\operatorname{thetaLift}(h,s,f,\tau)
=
\operatorname{latLift}\bigl(h,s,f,L\mapsto \theta_L(h,L,0,\tau)\bigr),
$$

where $\theta_L$ is `Formalism.HermitianLatticesTheory.thetaL`.

## D24. `Formalism.ThetaLiftIndependence.latIp`

Using the `Lat` section variables, explicit parameters are $h$, a finite set $s$ of $\mathcal O_K$-submodules, and functions $f,g$ on such submodules. The definition is the weighted Hermitian pairing

$$
\operatorname{latIp}(h,s,f,g)
=
\sum_{L\in s}\operatorname{latWt}(h,L)\,\overline{f(L)}\,g(L),
$$

where the star is complex conjugation.

## D25. `Formalism.ThetaLiftIndependence.LatLiftIndep`

This is the proposition that, for every number field $K$, every $K$-vector space $V$ with the stated $\mathcal O_K$-module and scalar-tower structure, every sesquilinear form $h$, every $\mathcal O_K$-submodule $L\subseteq V$, and every $f,\Theta$ on submodules, if $f$ and $\Theta$ are invariant under all isometries of $h$,

$$
f(\operatorname{gmap}(g,M))=f(M),\qquad
\Theta(\operatorname{gmap}(g,M))=\Theta(M)
$$

for all $g\in\operatorname{isom}(h)$ and all submodules $M$, then for any two finite sets $s,s'$ satisfying `IsClassReps h L`, one has

$$
\operatorname{latLift}(h,s,f,\Theta)
=
\operatorname{latLift}(h,s',f,\Theta).
$$

All quantified types are in `Type` (universe 0).

## D26. `Formalism.ThetaLiftIndependence.ThetaLiftIndep`

This is the proposition that, under the same number-field and lattice assumptions, for every symmetric sesquilinear form $h$ (i.e. $h.\mathrm{IsSymm}$), every $\mathcal O_K$-submodule $L$, and every $f$ invariant under $\operatorname{isom}(h)$, any two class-representative sets $s,s'$ for the genus of $L$ give, for every $\tau\in\mathbb C$,

$$
\operatorname{thetaLift}(h,s,f,\tau)
=
\operatorname{thetaLift}(h,s',f,\tau).
$$

All quantified types are in `Type` (universe 0).

## D27. `Formalism.ThetaLiftIndependence.ClassRepsDefinite`

This is the proposition that, for every finite-dimensional number-field vector space $V$, every symmetric sesquilinear form $h$ satisfying the positive-definiteness condition

$$
x\ne 0\implies 0<\operatorname{trace}_{\mathbb Q}^K(h(x,x))
$$

(in $\mathbb Q$), and every $\mathcal O_K$-lattice $L\subseteq V$ in the sense of `Submodule.IsLattice K L`, the following hold:
1. there exists a finite set $s$ of class representatives for $\operatorname{genus}(h,L)$;
2. for every $M\in\operatorname{genus}(h,L)$, there is a positive integer $n$ with

$$
\operatorname{latWt}(h,M)=n^{-1}\in\mathbb C;
$$

3. there exists a positive integer $D$ such that for every $M\in\operatorname{genus}(h,L)$, the complex number $D\cdot \operatorname{latWt}(h,M)$ is the image of some integer.

All quantified types are in `Type` (universe 0).

## D28. `Formalism.ThetaLiftIndependence.LatSeeSaw`

This is the proposition that, for two spaces $V,V'$ over the same number field $K$, with the stated $\mathcal O_K$-module structures, forms $h,h'$, finite sets $s,s'$ of lattices in $V,V'$, a function

$$
k:\{\mathcal O_K\text{-submodules of }V\}\to
\{\mathcal O_K\text{-submodules of }V'\}\to\mathbb C,
$$

and functions $f$ on $V$-lattices and $g$ on $V'$-lattices, one has the identity

$$
\operatorname{latIp}\Bigl(h',s', L'\mapsto
\operatorname{latLift}(h,s,f,L\mapsto k(L,L')),\, g\Bigr)
=
\operatorname{latIp}\Bigl(h,s,f, L\mapsto
\operatorname{latLift}(h',s',g,L'\mapsto \overline{k(L,L')})\Bigr).
$$

All quantified types are in `Type` (universe 0).

## D29. `Formalism.ThetaLiftIndependence.gaussOp`

Universe-polymorphic types $\mathbb F,V$. Assume $\mathbb F$ is a finite field with decidable equality, and $V$ is a complex vector space. Explicit parameters are an additive character $\psi:\mathbb F\to\mathbb C$ and a multiplicative representation

$$
\rho:\mathbb F^\times\to\operatorname{End}_{\mathbb C}(V).
$$

The definition is the linear endomorphism

$$
\operatorname{gaussOp}(\psi,\rho)
=
\sum_{c\in\mathbb F^\times} \psi(c)\,\rho(c),
$$

where $\rho(c)$ is scalar-multiplied by $\psi(c)\in\mathbb C$.

## D30. `Formalism.ThetaLiftIndependence.gaussOpDual`

With the same assumptions and explicit parameters as D29, the definition is

$$
\operatorname{gaussOpDual}(\psi,\rho)
=
\sum_{c\in\mathbb F^\times} \psi(-c)\,\rho(c^{-1}).
$$

## D31. `Formalism.ThetaLiftIndependence.GaussOp`

This is the proposition that, for every finite field $\mathbb F$, every complex vector space $V$, every nontrivial additive character $\psi:\mathbb F\to\mathbb C$, and every representation $\rho:\mathbb F^\times\to\operatorname{End}_{\mathbb C}(V)$, if $v\in V$ satisfies

$$
\sum_{c\in\mathbb F^\times}\rho(c)v=0,
$$

then

$$
\operatorname{gaussOp}(\psi,\rho)\bigl(\operatorname{gaussOpDual}(\psi,\rho)v\bigr)
=
|\mathbb F|\,v
$$

and

$$
\operatorname{gaussOpDual}(\psi,\rho)\bigl(\operatorname{gaussOp}(\psi,\rho)v\bigr)
=
|\mathbb F|\,v.
$$

The cardinality $|\mathbb F|$ is regarded as a complex scalar. All quantified types are in `Type` (universe 0).

## D32. `Formalism.ThetaLiftIndependence.FFRamCancel`

This is the proposition that, for every finite field $\mathbb F$, every additive commutative group $U$ that is an $\mathbb F$-module with finite dual $U^*=\operatorname{Hom}_{\mathbb F}(U,\mathbb F)$, and every function $\phi:U^*\to\mathbb C$, if for every $f\in U^*$

$$
\sum_{c\in\mathbb F^\times}\phi(c\cdot f)=0,
$$

then for every $e\in U$,

$$
\sum_{\substack{f\in U^*\\ f(e)=0}}\phi(f)=0.
$$

All quantified types are in `Type` (universe 0).

## D33. `Formalism.ThetaLiftIndependence.FFPlancherel`

This is the proposition that, for every finite field $\mathbb F$, finite additive commutative group $U$ that is an $\mathbb F$-module, nontrivial additive character $\psi:\mathbb F\to\mathbb C$, and functions $\phi,\phi':U^*\to\mathbb C$, one has

$$
\sum_{e\in U}
\overline{\left(\sum_{f\in U^*}\psi(f(e))\phi(f)\right)}
\left(\sum_{f\in U^*}\psi(f(e))\phi'(f)\right)
=
|U|\sum_{f\in U^*}\overline{\phi(f)}\phi'(f),
$$

where the bar is complex conjugation. All quantified types are in `Type` (universe 0).

## D34. `Formalism.ThetaLiftIndependence.downChain`

Universe-polymorphic $\Bbbk$ and family $E:\mathbb N\to\text{Type}$, with each $E_j$ an additive commutative monoid and $\Bbbk$-module. Assume $\Bbbk$ is a commutative semiring. The explicit parameter is a family of linear maps

$$
T_j:E_{j+1}\to E_j.
$$

The definition is a recursively defined family

$$
\operatorname{downChain}(T,m):E_m\to E_0.
$$

For $m=0$ it is the identity map. For $m+1$,

$$
\operatorname{downChain}(T,m+1)
=
\operatorname{downChain}(T,m)\circ T_m.
$$

## D35. `Formalism.ThetaLiftIndependence.RallisHyp`

Universe-polymorphic types $\Bbbk,E,F,P$. Assume $\Bbbk$ is an `RCLike` scalar type, $E,F$ are normed inner-product spaces over $\Bbbk$. Explicit parameters are a linear map $\theta:E\to F$, a submodule $S\le E$, a finite set $P_{\mathrm{set}}\subseteq P$, scalars $c,L\in\Bbbk$, and $Z:P\to\Bbbk$. The definition is the proposition that for all $x,y\in S$,

$$
\langle \theta x,\theta y\rangle_F
=
c\,L\left(\prod_{v\in P_{\mathrm{set}}} Z(v)\right)\langle x,y\rangle_E.
$$

## D36. `Formalism.ThetaLiftIndependence.RallisAdj`

This is the proposition that, for every `RCLike` scalar type $\Bbbk$, finite-dimensional inner-product spaces $E,F$, linear map $\theta:E\to F$, submodule $S\le E$, finite set $P_{\mathrm{set}}\subseteq P$, scalars $c,L\in\Bbbk$, and $Z:P\to\Bbbk$, if `RallisHyp` holds for $\theta,S,P_{\mathrm{set}},c,L,Z$, and if $S$ is invariant under the map $x\mapsto \theta^*(\theta x)$, then for every $x\in S$,

$$
\theta^*(\theta x)
=
\left(c\,L\prod_{v\in P_{\mathrm{set}}} Z(v)\right)x.
$$

Here $\theta^*$ is the inner-product adjoint. All quantified types are in `Type` (universe 0).

## D37. `Formalism.ThetaLiftIndependence.ChainScalar`

This is the proposition that, for every `RCLike` scalar type $\Bbbk$, finite-dimensional inner-product spaces $E_j$ for $j\in\mathbb N$, linear maps $T_j:E_{j+1}\to E_j$, submodules $S_j\le E_j$, and scalars $c_j\in\Bbbk$, if
1. for every $j$ and $x\in S_j$,

$$
T_j(T_j^*x)=c_j x,
$$

2. for every $j$ and $x\in S_j$, $T_j^*x\in S_{j+1}$,

then for every $m\in\mathbb N$ and $x\in S_0$,

$$
\operatorname{downChain}(T,m)\bigl(\operatorname{downChain}(T,m)^*x\bigr)
=
\left(\prod_{j=0}^{m-1} c_j\right)x.
$$

All quantified types are in `Type` (universe 0).

## D38. `Formalism.ThetaLiftIndependence.RowsQuot`

This is the proposition that, for every `RCLike` scalar type $\Bbbk$, finite-dimensional inner-product spaces $E,F$, and linear map $T:E\to F$, if the composite $T\circ T^*:F\to F$ is injective, then

$$
\operatorname{range}(T)=F,
$$

$$
(\ker T)^\perp=\operatorname{range}(T^*),
$$

and

$$
\dim_\Bbbk(E/\ker T)=\dim_\Bbbk F.
$$

All quantified types are in `Type` (universe 0).

## D39. `Formalism.ThetaLiftIndependence.DetBlocks`

This is the proposition that, for every field $\Bbbk$, finite-dimensional $\Bbbk$-vector space $E$, finite index type $\sigma$ with decidable equality, and family $E_s\le E$ of submodules forming an internal direct sum decomposition of $E$, if a linear endomorphism $A:E\to E$ and scalars $c_s\in\Bbbk$ satisfy

$$
A x=c_s x
$$

for every $s\in\sigma$ and $x\in E_s$, then

$$
\det(A)=\prod_{s\in\sigma} c_s^{\dim_\Bbbk(E_s)}.
$$

All quantified types are in `Type` (universe 0).

## D40. `Formalism.ThetaLiftIndependence.DetChain`

This is the proposition that, for every field $\Bbbk$, finite-dimensional vector space $E$, finite index type $\sigma$, natural number $m$, finite-dimensional vector spaces $W_j$ for $j\in\operatorname{Fin} m$, internal direct-sum decompositions $E=\bigoplus_s E_s$ and $W_j=\bigoplus_s W_{j,s}$, with $\dim W_{j,s}=\dim E_s$ for all $j,s$, if $\kappa\in\Bbbk$, $\lambda_{j,s}\in\Bbbk$, $A:E\to E$, and $B_j:W_j\to W_j$ satisfy

$$
A x=\left(\kappa\prod_{j}\lambda_{j,s}\right)x
\quad(x\in E_s)
$$

and

$$
B_j x=\lambda_{j,s}x
\quad(x\in W_{j,s}),
$$

then

$$
\det(A)
=
\kappa^{\dim_\Bbbk E}\prod_{j\in\operatorname{Fin} m}\det(B_j).
$$

All quantified types are in `Type` (universe 0).

## D41. `Formalism.ThetaLiftIndependence.GaussOpAdj`

This is the proposition that, for every finite field $\mathbb F$, finite-dimensional complex inner-product space $V$, additive character $\psi:\mathbb F\to\mathbb C$, and representation $\rho:\mathbb F^\times\to\operatorname{End}_{\mathbb C}(V)$, if every $\rho(c)$ is unitary, i.e.

$$
\langle \rho(c)x,\rho(c)y\rangle=\langle x,y\rangle
$$

for all $c\in\mathbb F^\times$ and $x,y\in V$, then

$$
\operatorname{adjoint}\bigl(\operatorname{gaussOp}(\psi,\rho)\bigr)
=
\operatorname{gaussOpDual}(\psi,\rho).
$$

All quantified types are in `Type` (universe 0).

## D42. `Formalism.ThetaLiftIndependence.DetSwap`

This is the proposition that, for every `RCLike` scalar type $\Bbbk$, finite-dimensional inner-product spaces $E,F$, and linear map $T:E\to F$, if $h_1$ states that $(\ker T)^\perp$ is invariant under $T^*T$, and $h_2$ states that $(\ker T^*)^\perp$ is invariant under $TT^*$, then

$$
\det\left((T^*T)\big|_{(\ker T)^\perp}\right)
=
\det\left((TT^*)\big|_{(\ker T^*)^\perp}\right).
$$

The restrictions are to the indicated invariant subspaces. All quantified types are in `Type` (universe 0).

## D43. `Formalism.ThetaLiftIndependence.EigenSwap`

This is the proposition that, for every field $\Bbbk$, finite-dimensional $\Bbbk$-vector spaces $E,F$, linear maps $A:E\to F$, $B:F\to E$, and nonzero $\mu\in\Bbbk$,

$$
\dim_\Bbbk \operatorname{Eigenspace}(BA,\mu)
=
\dim_\Bbbk \operatorname{Eigenspace}(AB,\mu).
$$

Equivalently, the eigenspaces of $BA$ on $E$ and of $AB$ on $F$ for the same nonzero eigenvalue $\mu$ have equal finite dimension. All quantified types are in `Type` (universe 0).
