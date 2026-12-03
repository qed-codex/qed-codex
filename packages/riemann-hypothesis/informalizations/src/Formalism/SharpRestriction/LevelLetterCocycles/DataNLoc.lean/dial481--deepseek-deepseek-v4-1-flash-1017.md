---
module: "src/Formalism/SharpRestriction/LevelLetterCocycles/DataNLoc.lean"
declarations: ["Formalism.BasicNotions.LocLat", "Formalism.BasicNotions.LetA", "Formalism.BasicNotions.letE", "Formalism.BasicNotions.letπ"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "adcba2d990749ee5d26af87c4d7210e2980315f52eec5209abe4293e5847c9d6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 139, "undecided": 14, "verified": 4, "wrong": 121}
---

# Setting

This is a noncomputable module in the namespace `Formalism.BasicNotions`. It uses the namespaces `Formalism.WeaklyAdmissibleFiltrations`, `PowerSeries`, `TensorProduct`, and later `Loc` and `NNReal`. All structures and definitions below live in universe zero unless a declaration explicitly says `Type 1`.

The main ambient contexts are:

- A group $G$ with a topology.
- A period datum $PD$ over fields $Qp,K_0,K$ and rings $B,BdR$, with all algebra and scalar-tower assumptions required by `Formalism.WeaklyAdmissibleFiltrations.PeriodData`.
- Coefficient data $LL,O$, where $LL$ is a field, $O$ is a commutative ring, $LL$ is an $O$-algebra and a $Qp$-algebra, and $LL$ has a topology.
- A prime $l$ with a proof that $l$ is prime, and local-field objects built from $\operatorname{PadicAlgCl}(l)$, $\operatorname{PadicComplex}(l)$, and their integer rings.

For a period datum $PD$, the notation $PD.p$ denotes its prime, $PD.\varphi$ its Frobenius-type endomorphism, $PD.\gamma$ is not a field of $PD$ itself but occurs in the base structure below, and $PD.\chi$ is the cyclotomic character. The notation $\operatorname{Dcris}$, $\operatorname{DdR}$, $\operatorname{DcrisL}$, $\operatorname{DdRE}$, $\operatorname{FilV}$, $\operatorname{FildR}$, $\operatorname{IsCrys}$, $\operatorname{IsJumpV}$, $\operatorname{JumpsInV}$, $\operatorname{Lattice}$, $\operatorname{LatHom}$, $\operatorname{LatticeCohomology}$, $\operatorname{H1map}$, etc. refers to the reference material and is not redefined here.

---

## D1. `Formalism.BasicNotions.LocLat`

The structure `LocLat` has explicit parameters $G,Qp,LL,O$, with $G$ a topological group, $Qp$ and $LL$ fields, $LL$ a $Qp$-algebra, $O$ a commutative ring, $LL$ an $O$-algebra, and $LL$ topological. It packages a finite-dimensional continuous representation and a lattice inside it. Its fields, in order, are:

1. `V`: a type.
2. `acg`: an additive commutative group structure on $V$.
3. `modLL`: an $LL$-module structure on $V$.
4. `modQp`: a $Qp$-module structure on $V$.
5. `towQp`: the scalar tower $Qp\to LL\to V$.
6. `modO`: an $O$-module structure on $V$.
7. `towO`: the scalar tower $O\to LL\to V$.
8. `top`: a topology on $V$.
9. `cadd`: continuity of addition on $V$.
10. `csmul`: continuity of scalar multiplication by constants from $LL$.
11. `mtop`: the module topology on $V$ over $LL$.
12. `fdim`: finite-dimensionality of $V$ over $LL$.
13. `ρ`: a representation of $G$ on $V$ over $LL$.
14. `cont`: for each $x\in V$, the orbit map $g\mapsto \rho(g)x$ is continuous.
15. `L`: a lattice in the representation $\rho$ over $O$.

The additive group, $LL$-module, $Qp$-module, scalar tower $Qp\to LL$, topology, continuous addition, continuous scalar multiplication, module topology, and finite-dimensionality fields are registered as instances. The $O$-module and scalar tower $O\to LL$ fields are registered as high-priority instances.

---

## D2. `Formalism.BasicNotions.LocLat.modFun`

For a `LocLat` object $T$ and any type $X$, this is the high-priority instance giving the pointwise $O$-module structure on the function type $X\to T.V$. Addition and scalar multiplication are defined coordinatewise.

---

## D3. `Formalism.BasicNotions.LocLat.modSubFun`

For $T$ a `LocLat` object, $X$ a type, and $S$ an $O$-submodule of $X\to T.V$, this is the high-priority instance giving the inherited $O$-module structure on the subtype underlying $S$.

---

## D4. `Formalism.BasicNotions.LocLat.modT`

For $T$ a `LocLat` object, this is the high-priority instance giving the inherited $O$-module structure on the subtype underlying the lattice $T.L.T$.

---

## D5. `Formalism.BasicNotions.LetA`

For a commutative ring $O$ and a natural number $n$, the abbreviation $\operatorname{LetA}(O,n)$ is the type of functions

$$
\operatorname{ZMod}(n)\to O[[X]].
$$

The parameters $O$ and $n$ are explicit.

---

## D6. `Formalism.BasicNotions.letE`

In the context of a commutative ring $O$ and $n\in\mathbb N$, for $i\in\operatorname{ZMod}(n)$, the element $\operatorname{letE}(i)$ of $\operatorname{LetA}(O,n)$ is the standard basis vector concentrated at $i$: it equals $1$ at coordinate $i$ and $0$ at all other coordinates.

---

## D7. `Formalism.BasicNotions.letπ`

In the same context, $\operatorname{letπ}$ is the constant tuple all of whose coordinates are the formal power series variable $X$.

---

## D8. `Formalism.BasicNotions.letφ`

Given an $O$-algebra endomorphism $\varphi_0$ of $O[[X]]$, the map $\operatorname{letφ}(\varphi_0)$ is the $O$-algebra endomorphism of $\operatorname{LetA}(O,n)$ whose $i$-th coordinate sends a tuple $a$ to

$$
\varphi_0(a_{i-1}),
$$

with indices in $\operatorname{ZMod}(n)$.

---

## D9. `Formalism.BasicNotions.letγ`

Given an $O$-algebra endomorphism $\gamma_0$ of $O[[X]]$, the map $\operatorname{letγ}(\gamma_0)$ is the $O$-algebra endomorphism of $\operatorname{LetA}(O,n)$ whose $i$-th coordinate sends a tuple $a$ to

$$
\gamma_0(a_i).
$$

---

## D10. `Formalism.BasicNotions.resLat`

Let $T$ be a `LocLat` object and $H\le G$ a subgroup. Then $\operatorname{resLat}(T,H)$ is the lattice over $O$ for the restricted representation $\rho|_H$ whose underlying $O$-submodule is exactly $T.L.T$. Its fields are:

- the underlying submodule is $T.L.T$;
- stability holds for $g\in H$ and $x\in T.L.T$ by using stability for $T.L$;
- finite generation, freeness, and spanning are exactly those of $T.L$.

Thus it is the same lattice regarded as stable under $H$.

---

## D11. `Formalism.BasicNotions.latId`

For a `LocLat` object $T$, $\operatorname{latId}(T)$ is the identity morphism of lattices from $T.L$ to $T.L$. Its underlying linear map is the identity, its intertwining property is trivial, its continuity is continuity of the identity, and its lattice-preservation condition is the identity implication.

---

## D12. `Formalism.BasicNotions.latComp`

Given lattice morphisms $g:T'.L\to T''.L$ and $f:T.L\to T'.L$, the composition $\operatorname{latComp}(g,f):T.L\to T''.L$ has underlying linear map $g\circ f$. The intertwining and continuity fields are obtained by composing those of $g$ and $f$, and the lattice-preservation field sends $x\in T.L.T$ first into $T'.L.T$ by $f$, then into $T''.L.T$ by $g$.

---

## D13. `Formalism.BasicNotions.latAdd`

For lattice morphisms $f,g:T.L\to T'.L$, the morphism $\operatorname{latAdd}(f,g)$ has underlying linear map $f+g$. Its intertwining property follows from additivity of the representation, its continuity from continuity of addition, and its lattice preservation from closure of $T'.L.T$ under addition.

---

## D14. `Formalism.BasicNotions.latSmul`

For a `LocLat` object $T$ and $c\in O$, the morphism $\operatorname{latSmul}(T,c):T.L\to T.L$ has underlying linear map

$$
x\mapsto (\operatorname{algebraMap}_{O\to LL} c)x.
$$

It is continuous because scalar multiplication by a constant is continuous, and it preserves $T.L.T$ because $T.L.T$ is an $O$-submodule.

---

## D15. `Formalism.BasicNotions.resHom`

For a lattice morphism $f:T.L\to T'.L$ and a subgroup $H\le G$, $\operatorname{resHom}(f,H)$ is the lattice morphism from $\operatorname{resLat}(T,H)$ to $\operatorname{resLat}(T',H)$. It has the same underlying linear map, continuity, intertwining property, and lattice-preservation condition as $f$.

---

## D16. `Formalism.BasicNotions.resFun`

For a `LocLat` object $T$ and subgroup $H\le G$, the $O$-linear map $\operatorname{resFun}(T,H)$ sends a function $c:G\to T.V$ to its restriction to $H$:

$$
c\mapsto (h\mapsto c(h)).
$$

---

## D17. `Formalism.BasicNotions.resFun_Z1T`

Let $T$ be a `LocLat` object, $H\le G$, and $c:G\to T.V$. If $c$ belongs to the lattice cocycles of $T.L$, then $\operatorname{resFun}(T,H)(c)$ belongs to the lattice cocycles of $\operatorname{resLat}(T,H)$.

Proof: unpack membership into continuity, the cocycle identity, and lattice-valuedness. Continuity of the restriction follows by composing with continuity of the inclusion $H\to G$. The cocycle identity follows because multiplication in $H$ agrees with multiplication in $G$. Lattice-valuedness is inherited directly from the definition of $\operatorname{resLat}$.

---

## D18. `Formalism.BasicNotions.resFun_B1T`

Let $T$ be a `LocLat` object, $H\le G$, and $c:G\to T.V$. If $c$ is a lattice coboundary for $T.L$, then $\operatorname{resFun}(T,H)(c)$ is a lattice coboundary for $\operatorname{resLat}(T,H)$.

Proof: a coboundary is represented as the image of some $x\in T.L.T$ under the coboundary map. The same $x$ witnesses the restricted function as a coboundary, since the defining formula only uses values at elements of $H$.

---

## D19. `Formalism.BasicNotions.resH1`

For $T$ a `LocLat` object and $H\le G$, $\operatorname{resH1}(T,H)$ is the $O$-linear map on lattice cohomology

$$
\operatorname{LatticeCohomology}(T.L)
  \to
  \operatorname{LatticeCohomology}(\operatorname{resLat}(T,H))
$$

induced by restriction of functions. It is constructed using the quotient map associated with submodules; well-definedness on cocycles is D17, and well-definedness on coboundaries is D18.

---

## D20. `Formalism.BasicNotions.herrCocycles`

For a commutative ring $O$, an $O$-module $D$, and $O$-linear endomorphisms $\gamma,\varphi:D\to D$, the submodule $\operatorname{herrCocycles}(\gamma,\varphi)$ of $D\times D$ consists of pairs $(a,b)$ satisfying

$$
\gamma(a)-a=\varphi(b)-b.
$$

Equivalently, it is the kernel of the linear map $(a,b)\mapsto \gamma(a)-a-(\varphi(b)-b)$ from $D\times D$ to $D$.

---

## D21. `Formalism.BasicNotions.herrZ1Δ`

Let $\gamma,\varphi:D\to D$ be $O$-linear, let $S$ be a finite set of indices, and let $\delta_s:D\to D$ be $O$-linear for $s\in S$. Then $\operatorname{herrZ1Δ}(\gamma,\varphi,S,\delta)$ is the $O$-submodule of $D\times D$ obtained by intersecting $\operatorname{herrCocycles}(\gamma,\varphi)$ with the simultaneous fixed-point condition

$$
\delta_s(a)=a,\qquad \delta_s(b)=b
$$

for every $s\in S$. Thus $(a,b)$ lies in it exactly when $(a,b)$ is an $\operatorname{herrCocycles}$ pair and both coordinates are fixed by every $\delta_s$.

---

## D22. `Formalism.BasicNotions.LocWach`

Let $PD$ be a period datum, $LL,O$ coefficient data, $v$ an additive valuation on $LL$ with values in $\mathbb Q\cup\{\infty\}$, and $n\in\mathbb N$. The structure `LocWach` has the following fields, in order.

1. `emb`: a function from $\operatorname{ZMod}(n)$ to the set of $Qp$-algebra homomorphisms $K_0\to LL$.
2. `emb_bij`: this function is bijective.
3. `emb_σ`: for every $i$, the composite $\operatorname{emb}(i+1)\circ PD.\sigma$ equals $\operatorname{emb}(i)$.
4. `n_eq`: $n$ equals the $Qp$-dimension of $K_0$.
5. `v_l`: $v(PD.p)=1$.

6. `s`: a natural number.
7. `s_pos`: $1\le s$.
8. `s_two`: if $PD.p=2$, then $2\le s$.

9. `φ₀`: an $O$-algebra endomorphism of $O[[X]]$.
10. `q₀`: an element of $O[[X]]$.
11. `q₀_def`: $X\cdot q_0=(1+X)^{PD.p}-1$.
12. `φ₀_X`: $\varphi_0(X)=X\cdot q_0$.

13. `Gam`: a type.
14. `gamGrp`: a commutative group structure on `Gam`.
15. `resΓ`: a group homomorphism $G\to \operatorname{Gam}$.
16. `resΓ_onto`: `resΓ` is surjective.
17. `χΓ`: a group homomorphism from `Gam` to the units of $O$.
18. `χΓ_res`: for every $g\in G$,
    

$$
\operatorname{algebraMap}_{O\to LL}(\chi_\Gamma(\operatorname{res}\Gamma(g)))
      =
      \operatorname{algebraMap}_{Qp\to LL}(PD.\chi(g)).
$$

19. `χΓ_inj`: `χΓ` is injective.

20. `γ₀`: a group homomorphism from `Gam` to the group of $O$-algebra endomorphisms of $O[[X]]$.
21. `γ₀_comm`: for all $g,a$, $\varphi_0(\gamma_0(g)(a))=\gamma_0(g)(\varphi_0(a))$.
22. `γ₀_X`: for every $g$, the constant coefficient of $\gamma_0(g)(X)$ is $0$, and its coefficient of $X^1$ is the image of $\chi_\Gamma(g)$ in $O$.

23. `gam`: an element of `Gam`.
24. `gam_gen`: $v(\operatorname{algebraMap}_{O\to LL}(\chi_\Gamma(\operatorname{gam}))-1)=s$.

25. `DelF`: a finite subset of `Gam`.
26. `DelF_def`: for every $g$, $g\in\operatorname{DelF}$ iff some positive power of $g$ is $1$.

27. `gamK`: an element of `Gam`.
28. `gamK_gen`: for every $g\in\operatorname{Gam}$,
    

$$
v\bigl(\operatorname{algebraMap}_{O\to LL}(\chi_\Gamma(\operatorname{gamK})^{\operatorname{card}(\operatorname{DelF})})-1\bigr)
      \le
      v\bigl(\operatorname{algebraMap}_{O\to LL}(\chi_\Gamma(g)^{\operatorname{card}(\operatorname{DelF})})-1\bigr).
$$

29. `gamK_eq`: if the analogous inequality with `gam` in place of `gamK` holds for every $g$, then $\operatorname{gamK}=\operatorname{gam}$.
30. `gamK_eq_one`: if $s=1$ and $PD.p\ne 2$, then $\operatorname{gamK}=\operatorname{gam}$.

31. `GKs`: a subgroup of $G$.
32. `GKs_def`: for every $g\in G$,
    

$$
g\in\operatorname{GKs}
      \iff
      s\le v(\operatorname{algebraMap}_{Qp\to LL}(PD.\chi(g))-1).
$$

33. `EE`: a type.
34. `eeRing`: a commutative ring structure on `EE`.
35. `eeAlgA`: an algebra structure of $\operatorname{LetA}(O,n)$ on `EE`.
36. `eeAlgO`: an algebra structure of $O$ on `EE`.
37. `eeTow`: the scalar tower $O\to \operatorname{LetA}(O,n)\to EE$.
38. `EE_inj`: the algebra map $\operatorname{LetA}(O,n)\to EE$ is injective.
39. `EE_π`: the image of $\operatorname{letπ}$ in `EE` is a unit.
40. `EE_complete`: `EE` is adically complete with respect to the ideal generated by $PD.p$.
41. `EE_dense`: for every $x\in EE$ and $k\in\mathbb N$, there exist $a\in\operatorname{LetA}(O,n)$ and $m\in\mathbb N$ such that
    

$$
x\cdot \operatorname{algebraMap}(\operatorname{letπ}^m)
      -
      \operatorname{algebraMap}(a)
      \in (PD.p)^k.
$$

42. `EE_sat`: if $a\in\operatorname{LetA}(O,n)$ maps into $(PD.p)^k$, then $a$ is divisible by $PD.p^k$ in $\operatorname{LetA}(O,n)$.

43. `φE`: an $O$-algebra endomorphism of `EE`.
44. `φE_ext`: for every $a$, $\varphi_E(\operatorname{algebraMap}(a))=\operatorname{algebraMap}(\operatorname{letφ}(\varphi_0)(a))$.
45. `γE`: a group homomorphism from `Gam` to $O$-algebra endomorphisms of `EE`.
46. `γE_ext`: for every $g,a$, $\gamma_E(g)(\operatorname{algebraMap}(a))=\operatorname{algebraMap}(\operatorname{letγ}(\gamma_0(g))(a))$.

47. `DD`: a function assigning to each `LocLat` object $T$ a type.
48. `ddAcg`: for every $T$, an additive commutative group structure on $DD(T)$.
49. `ddModE`: for every $T$, an `EE`-module structure on $DD(T)$.
50. `ddModA`: for every $T$, a $\operatorname{LetA}(O,n)$-module structure on $DD(T)$.
51. `ddModO`: for every $T$, an $O$-module structure on $DD(T)$.
52. `ddTowA`: for every $T$, the scalar tower $\operatorname{LetA}(O,n)\to EE\to DD(T)$.
53. `ddTowO`: for every $T$, the scalar tower $O\to \operatorname{LetA}(O,n)\to DD(T)$.

54. `φD`: for every $T$, an $O$-linear endomorphism of $DD(T)$.
55. `φD_smul`: for every $T$, $e\in EE$, $x\in DD(T)$,
    

$$
\varphi_{D,T}(e x)=\varphi_E(e)\varphi_{D,T}(x).
$$

56. `γD`: for every $T$, a group homomorphism from `Gam` to $O$-linear endomorphisms of $DD(T)$.
57. `γD_smul`: for every $T,g,e,x$,
    

$$
\gamma_{D,T}(g)(e x)=\gamma_E(g)(e)\,\gamma_{D,T}(g)(x).
$$

58. `γD_one`: for every $T,x$, $\gamma_{D,T}(1)(x)=x$.
59. `γD_mul`: for every $T,g,h,x$, $\gamma_{D,T}(gh)(x)=\gamma_{D,T}(g)(\gamma_{D,T}(h)(x))$.
60. `φγ_comm`: for every $T,g,x$, $\varphi_{D,T}(\gamma_{D,T}(g)(x))=\gamma_{D,T}(g)(\varphi_{D,T}(x))$.

61. `DD_free`: for every $T$, $DD(T)$ is free over `EE`, and its `EE`-rank equals the $O$-rank of $T.L.T$.

62. `N`: for every $T$, a $\operatorname{LetA}(O,n)$-submodule of $DD(T)$.
63. `N_base`: for every $T$, if the representation is crystalline, then $N(T)$ is a base change from `EE`.
64. `N_φ`: for every $T$ and $x\in N(T)$, some power of
    

$$
\bigl(\operatorname{letφ}(\varphi_0)^{s-1}\bigr)(\text{constant tuple }q_0)
$$

    sends $\varphi_{D,T}(x)$ into $N(T)$.
65. `N_φinv`: for every $T$ and $y\in N(T)$, some power of the same element sends $y$ into the $\operatorname{LetA}(O,n)$-span of $\varphi_{D,T}(N(T))$.
66. `N_fg`: for every $T$, $N(T)$ is finitely generated.
67. `N_Γ`: for every $T,g,x\in N(T)$, $\gamma_{D,T}(g)(x)\in N(T)$.
68. `N_π`: for every $T,g,x\in N(T)$, there exists $y\in N(T)$ such that
    

$$
\gamma_{D,T}(g)(x)-x=\operatorname{letπ}\cdot y.
$$

69. `map`: for every lattice morphism $f:T.L\to T'.L$, an `EE`-linear map $DD(T)\to DD(T')$.
70. `map_φ`: $map(f)$ intertwines $\varphi_{D,T}$ and $\varphi_{D,T'}$.
71. `map_γ`: $map(f)$ intertwines $\gamma_{D,T}(g)$ and $\gamma_{D,T'}(g)$ for every $g$.
72. `map_N`: if both representations are crystalline, then $map(f)$ sends $N(T)$ into $N(T')$.
73. `map_id`: $map(\operatorname{latId}(T))$ is the identity.
74. `map_comp`: $map$ is compatible with composition of lattice morphisms.

75. `map_latAdd`: $map(f+g)=map(f)+map(g)$.
76. `map_latSmul`: $map(\operatorname{latSmul}(T,c))=c\cdot(-)$.

77. `cl`: for every $T$, an $O$-linear map
    

$$
\operatorname{herrCocycles}(\gamma_{D,T}(\operatorname{gam}),\varphi_{D,T})
      \to
      \operatorname{LatticeCohomology}(\operatorname{resLat}(T,\operatorname{GKs})).
$$

78. `lev`: a function from $\operatorname{ZMod}(n)\times LL$ to $O$-algebra homomorphisms $\operatorname{LetA}(O,n)\to LL[[X]]$.
79. `lev_letter`: if the $i$-th coordinate of $a$ is zero, then $\operatorname{lev}(i,\zeta)(a)=0$.
80. `lev_π`: if $\zeta$ is a primitive $PD.p^j$-th root for some $j$, then there exists $E\in LL[[X]]$ with constant coefficient $1$, derivative $E'=E$, and
    

$$
1+\operatorname{lev}(i,\zeta)(\operatorname{letπ})
      =
      \zeta\cdot E.
$$

81. `lev_cont`: for every $i,\zeta,a,k,r$, there exists $m_0$ such that for all $m\ge m_0$, the $v$-value of
    

$$
\operatorname{coeff}_k(\operatorname{lev}(i,\zeta)(a))
      -
      \operatorname{coeff}_k(\operatorname{lev}(i,\zeta)(\text{truncation of }a\text{ at }m))
$$

    is at least $r$.

82. `cmp`: for every $T$, an additive map $N(T)\to T.V\otimes_{Qp}B$.
83. `cmp_smul`: `cmp` is $O$-linear for the given $O$-module structures.
84. `cmp_π`: `cmp` sends $\operatorname{letπ}\cdot x$ to zero.
85. `cmp_mem`: `cmp` lands in $\operatorname{Dcris}(PD,T.\rho)$.
86. `cmp_letter`: $\operatorname{cmp}(\operatorname{letE}(i)\cdot x)$ lands in $\operatorname{DcrisL}(PD,T.\rho,\operatorname{emb}(i))$.
87. `cmp_map`: `cmp` is compatible with lattice morphisms after applying the tensor product of the underlying linear map with the identity on $B$, under the crystalline hypotheses.

88. `levN`: for every $T,i,\zeta$, an additive map $N(T)\to(\mathbb Z\to T.V\otimes_{Qp}BdR)$.
89. `levN_supp`: each such function has finite support below some bound.
90. `levN_smul`: `levN` is compatible with multiplication by elements of $\operatorname{LetA}(O,n)$, using the convolution formula with coefficients of $\operatorname{lev}$.
91. `levN_map`: `levN` is compatible with lattice morphisms after tensoring the underlying linear map with the identity on $BdR$.

92. `clK`: for every $T$, an $O$-linear map
    

$$
\operatorname{herrZ1Δ}(\gamma_{D,T}(\operatorname{gamK}),\varphi_{D,T},\operatorname{DelF},\gamma_{D,T})
      \to
      \operatorname{LatticeCohomology}(T.L).
$$

93. `one`: a `LocLat` object.
94. `one_triv`: the representation on `one` is trivial.
95. `one_line`: there exists a nonzero element $e$ of the underlying space such that the lattice of `one` is the $O$-span of $e$.

The commutative group structure on `Gam`, the ring and algebra structures on `EE`, and the additive group, module structures, and scalar towers on each $DD(T)$ are registered as instances.

---

## D23. `Formalism.BasicNotions.LocWach.towOE`

For a `LocWach` object $W$ and a `LocLat` object $T$, this instance proves the scalar tower

$$
O\to W.EE\to W.DD(T).
$$

The proof uses associativity of scalar multiplication, the algebra map $O\to \operatorname{LetA}(O,n)$, the scalar tower $O\to \operatorname{LetA}(O,n)\to EE$, and the fact that the `EE`-action on $DD(T)$ is compatible with the `LetA(O,n)`-action.

---

## D24. `Formalism.BasicNotions.LocWach.φA`

For a `LocWach` object $W$, the map $W.\varphi_A$ is the $O$-algebra endomorphism $\operatorname{letφ}(W.\varphi_0)$ of $\operatorname{LetA}(O,n)$.

---

## D25. `Formalism.BasicNotions.LocWach.γA`

For $g\in W.\operatorname{Gam}$, the map $W.\gamma_A(g)$ is the $O$-algebra endomorphism $\operatorname{letγ}(W.\gamma_0(g))$ of $\operatorname{LetA}(O,n)$.

---

## D26. `Formalism.BasicNotions.LocWach.q`

The element $W.q\in\operatorname{LetA}(O,n)$ is the constant tuple all of whose coordinates are $W.q_0$.

---

## D27. `Formalism.BasicNotions.LocWach.X`

The element $W.X\in\operatorname{LetA}(O,n)$ is

$$
W.X=(W.\varphi_A)^{W.s-1}(\operatorname{letπ}).
$$

---

## D28. `Formalism.BasicNotions.LocWach.Q`

The element $W.Q\in\operatorname{LetA}(O,n)$ is

$$
W.Q=(W.\varphi_A)^{W.s-1}(W.q).
$$

---

## D29. `Formalism.BasicNotions.LocWach.lvl`

For $j\in\mathbb N$, $W.lvl(j)\in\operatorname{LetA}(O,n)$ is

$$
W.lvl(j)=(W.\varphi_A)^j(W.q).
$$

---

## D30. `Formalism.BasicNotions.LocWach.Nl`

For a `LocLat` object $T$ and $i\in\operatorname{ZMod}(n)$, $W.Nl(T,i)$ is the $\operatorname{LetA}(O,n)$-submodule of $W.DD(T)$ obtained as the image of $W.N(T)$ under multiplication by the basis element $\operatorname{letE}(i)$.

---

## D31. `Formalism.BasicNotions.LocWach.φpull`

For a `LocLat` object $T$, $W.\varphi_{\mathrm{pull}}(T)$ is the $\operatorname{LetA}(O,n)$-submodule of $W.DD(T)$ spanned by the image of $W.N(T)$ under $W.\varphi_{D,T}$.

---

## D32. `Formalism.BasicNotions.LocWach.InvN`

For a `LocLat` object $T$, $a\in\operatorname{LetA}(O,n)$, and $x\in W.DD(T)$, the predicate $W.\operatorname{InvN}(T,a,x)$ says that there exists $k\in\mathbb N$ such that $a^k x\in W.N(T)$.

---

## D33. `Formalism.BasicNotions.LocWach.γ`

For a `LocLat` object $T$, $W.\gamma(T)$ is the $O$-linear endomorphism $W.\gamma_{D,T}(W.\operatorname{gam})$ of $W.DD(T)$.

---

## D34. `Formalism.BasicNotions.LocWach.π₀₁`

The power series $W.\pi_{01}\in O[[X]]$ is

$$
1-(PD.p:\mathbb N)+\sum_{\delta\in W.\operatorname{DelF}} W.\gamma_0(\delta)(1+X).
$$

---

## D35. `Formalism.BasicNotions.LocWach.π₀`

The element $W.\pi_0\in\operatorname{LetA}(O,n)$ is the constant tuple all of whose coordinates are $W.\pi_{01}$.

---

## D36. `Formalism.BasicNotions.LocWach.AΔ`

$W.A_\Delta$ is the $O$-subalgebra of $\operatorname{LetA}(O,n)$ consisting of elements $a$ such that

$$
W.\gamma_A(\delta)(a)=a
$$

for every $\delta\in W.\operatorname{DelF}$.

---

## D37. `Formalism.BasicNotions.LocWach.NΔ`

For a `LocLat` object $T$, $W.N_\Delta(T)$ is the $O$-submodule of $W.DD(T)$ consisting of those $x$ such that $x\in W.N(T)$ and

$$
W.\gamma_{D,T}(\delta)(x)=x
$$

for every $\delta\in W.\operatorname{DelF}$.

---

## D38. `Formalism.BasicNotions.LocWach.φA_π`

The theorem states

$$
W.\varphi_A(\operatorname{letπ})
  =
  \operatorname{letπ}\cdot W.q.
$$

Proof: apply coordinatewise function extensionality on $\operatorname{ZMod}(n)$, unfold the definitions of $\varphi_A$, $\operatorname{letφ}$, $\operatorname{letπ}$, and $q$, and use the defining relation $\varphi_0(X)=Xq_0$.

---

## D39. `Formalism.BasicNotions.LocWach.φA_γA`

For every $g\in W.\operatorname{Gam}$ and $a\in\operatorname{LetA}(O,n)$,

$$
W.\varphi_A(W.\gamma_A(g)(a))
  =
  W.\gamma_A(g)(W.\varphi_A(a)).
$$

Proof: use function extensionality and reduce to the coordinatewise commutativity field $W.\gamma_{0,\mathrm{comm}}$.

---

## D40. `Formalism.BasicNotions.LocWach.φA_X`

The theorem states

$$
W.\varphi_A(W.X)=W.X\cdot W.Q.
$$

Proof: first use commutativity of powers of the single endomorphism $W.\varphi_A$ to move one factor of $W.\varphi_A$ past the power $(W.\varphi_A)^{W.s-1}$. Apply the resulting equality of endomorphisms to $\operatorname{letπ}$, rewrite $W.X$ as $(W.\varphi_A)^{W.s-1}(\operatorname{letπ})$, use D38, and distribute $\varphi_A$ over the product to identify the second factor with $W.Q$.

---

## D41. `Formalism.BasicNotions.LocWach.base`

For a `LocWach` object $W$, $W.\mathrm{base}$ is the base object over $O$ and $\operatorname{LetA}(O,n)$ with:

- prime $PD.p$;
- primality proof $PD.hp$;
- $\varphi=W.\varphi_A$;
- $\gamma=W.\gamma_A(W.\operatorname{gam})$;
- $X=W.X$;
- $Q=W.Q$;
- commutativity given by D39 for $W.\operatorname{gam}$;
- the witness for $\varphi(X)=X\cdot v$ given by $v=W.Q$ and D40.

---

## D42. `Formalism.BasicNotions.LocWach.divisibleCocycles`

For a `LocLat` object $T$,

$$
W.\mathrm{divisibleCocycles}(T)
  =
  \operatorname{herrCocycles}(W.\gamma(T),W.\varphi_{D,T})
  \subseteq W.DD(T)\times W.DD(T).
$$

---

## D43. `Formalism.BasicNotions.LocWach.wachCocyclesDelta`

For a `LocLat` object $T$,

$$
W.\mathrm{wachCocyclesDelta}(T)
  =
  \operatorname{herrZ1Δ}
    (W.\gamma_{D,T}(W.\operatorname{gamK}),W.\varphi_{D,T},W.\operatorname{DelF},W.\gamma_{D,T})
  \subseteq W.DD(T)\times W.DD(T).
$$

Thus it consists of $\operatorname{herrCocycles}$ pairs for $\gamma_{D,T}(\operatorname{gamK})$ and $\varphi_{D,T}$ whose both coordinates are fixed by every $\gamma_{D,T}(\delta)$ with $\delta\in\operatorname{DelF}$.

---

## D44. `Formalism.BasicNotions.LocWach.ClNat`

$W.\mathrm{ClNat}$ is the proposition: for every lattice morphism $f:T.L\to T'.L$, every $pr$ in $W.\mathrm{divisibleCocycles}(T)$, and every $pr'$ in $W.\mathrm{divisibleCocycles}(T')$, if the underlying pair of $pr'$ is the image under $W.\mathrm{map}(f)$ of the underlying pair of $pr$, then

$$
\operatorname{H1map}(\operatorname{resHom}(f,W.\operatorname{GKs}))(W.cl_T(pr))
  =
  W.cl_{T'}(pr')
$$

in the lattice cohomology of $\operatorname{resLat}(T',W.\operatorname{GKs})$.

---

## D45. `Formalism.BasicNotions.LocWach.ClKNat`

$W.\mathrm{ClKNat}$ is the analogous naturality proposition for $W.clK$: for every lattice morphism $f:T.L\to T'.L$, every $pr$ in $W.\mathrm{wachCocyclesDelta}(T)$, and every $pr'$ in $W.\mathrm{wachCocyclesDelta}(T')$, if the underlying pair of $pr'$ is the image under $W.\mathrm{map}(f)$ of the underlying pair of $pr$, then

$$
\operatorname{H1map}(f)(W.clK_T(pr))=W.clK_{T'}(pr')
$$

in the lattice cohomology of $T'.L$.

---

## D46. `Formalism.BasicNotions.LocWach.wachOf`

Let $T$ be a `LocLat` object, $M\in\mathbb N$, and suppose:

- $W.X$ acts injectively on $W.DD(T)$;
- multiplication by $W.Q$ on $W.DD(T)$ is bijective;
- $W.Q^M W.\varphi_{D,T}$ sends $W.N(T)$ into itself;
- for $x\in W.N(T)$, there exists $x'\in W.N(T)$ with $W.\gamma(T)(x)-x=W.X\cdot x'$;
- for $y\in W.DD(T)$, if $W.Q^M y\in W.N(T)$, then there exists $y'\in W.DD(T)$ with $W.Q^M y'\in W.N(T)$ and $W.\gamma(T)(y)-y=W.X\cdot y'$.

Then $W.\mathrm{wachOf}(T,M,\dots)$ is a `Formalism.CoboundaryTransfers.WachMod` over $W.\mathrm{base}$ and $M$, with:

- underlying module $W.DD(T)$;
- $N=W.N(T)$;
- $\varphi=W.\varphi_{D,T}$;
- $\gamma=W.\gamma(T)$;
- the semilinearity fields obtained from $W.\varphi_{D,\mathrm{smul}}$ and $W.\gamma_{D,\mathrm{smul}}$ by rewriting scalars through the algebra map $\operatorname{LetA}(O,n)\to W.EE$;
- commutativity from $W.\varphi\gamma_{\mathrm{comm}}$ at $W.\operatorname{gam}$;
- injectivity, bijectivity, and the three lattice conditions from the supplied hypotheses.

---

## D47. `Formalism.BasicNotions.Loc.Om`

For a prime $l$, $\operatorname{Om}(l)$ is the type $\operatorname{PadicAlgCl}(l)$.

---

## D48. `Formalism.BasicNotions.Loc.GQ`

For a prime $l$, $\operatorname{GQ}(l)$ is the group of $\mathbb Q_l$-algebra automorphisms of $\operatorname{Om}(l)$.

---

## D49. `Formalism.BasicNotions.Loc.MaximalUnramifiedExtension`

The maximal unramified extension of $\mathbb Q_l$ inside $\operatorname{Om}(l)$ is the intermediate field generated over $\mathbb Q_l$ by all elements $x$ for which there exists a positive integer $m$ not divisible by $l$ with $x^m=1$.

---

## D50. `Formalism.BasicNotions.Loc.FinExt`

$\operatorname{FinExt}(l)$ is the subtype of intermediate fields $K$ of $\operatorname{Om}(l)$ over $\mathbb Q_l$ that are finite-dimensional over $\mathbb Q_l$.

---

## D51. `Formalism.BasicNotions.Loc.K0`

For $K\in\operatorname{FinExt}(l)$, $K_0(K)$ is the intersection of $K$ with the maximal unramified extension of $\mathbb Q_l$ inside $\operatorname{Om}(l)$.

---

## D52. `Formalism.BasicNotions.Loc.GK`

For $K\in\operatorname{FinExt}(l)$, $\operatorname{GK}(K)$ is the subgroup of $\operatorname{GQ}(l)$ consisting of automorphisms fixing $K$ pointwise.

---

## D53. `Formalism.BasicNotions.Loc.IK`

For $K\in\operatorname{FinExt}(l)$, $\operatorname{IK}(K)$ is the subgroup of $\operatorname{GK}(K)$ generated by those $\sigma$ such that for every $x\in\operatorname{Om}(l)$ with $\|x\|\le 1$, one has

$$
\|\sigma(x)-x\|<1.
$$

---

## D54. `Formalism.BasicNotions.Loc.Ks`

For $K\in\operatorname{FinExt}(l)$ and $s\in\mathbb N$, $K_s(K)$ is the intermediate field

$$
K_0(K)\vee \mathbb Q_l(\text{all } l^s\text{-th roots of unity})
$$

inside $\operatorname{Om}(l)$.

---

## D55. `Formalism.BasicNotions.Loc.OL`

For $LL\in\operatorname{FinExt}(l)$, $\operatorname{OL}(LL)$ is the integral closure of $\mathbb Z_l$ in $LL$, regarded as a $\mathbb Z_l$-subalgebra of $LL$.

---

## D56. `Formalism.BasicNotions.Loc.Good`

For $K,LL\in\operatorname{FinExt}(l)$ and $s\in\mathbb N$, the proposition $\operatorname{Good}(K,s,LL)$ consists of:

1. $1\le s$;
2. if $l=2$, then $2\le s$;
3. $K\le K_s(K)$;
4. for every $\mathbb Q_l$-algebra homomorphism $\tau:K_s(K)\to\operatorname{Om}(l)$ and every $x\in K_s(K)$, the element $\tau(x)$ lies in $LL$.

---

## D57. `Formalism.BasicNotions.Loc.CaseA`

For $K,LL\in\operatorname{FinExt}(l)$, $\operatorname{CaseA}(K,LL)$ is the conjunction:

$$
K\le \text{maximal unramified extension},\qquad l\ne 2,\qquad \operatorname{Good}(K,1,LL).
$$

---

## D58. `Formalism.BasicNotions.Loc.maxUnramifiedAlgebra`

For $K\in\operatorname{FinExt}(l)$, this instance gives an algebra structure of $K_0(K)$ on $K$, using the inclusion $K_0(K)\le K$.

---

## D59. `Formalism.BasicNotions.Loc.maxUnramifiedScalarTower`

For $K\in\operatorname{FinExt}(l)$, this instance proves the scalar tower

$$
\mathbb Q_l\to K_0(K)\to K.
$$

The proof uses the standard criterion for scalar towers and verifies the equality of algebra maps by applying the subtype extensionality principle.

---

## D60. `Formalism.BasicNotions.Loc.zlA`

For $LL\in\operatorname{FinExt}(l)$ and $n\in\mathbb N$, the ring homomorphism

$$
\operatorname{zlA}(LL,n):\mathbb Z_l[[X]]\to \operatorname{LetA}(\operatorname{OL}(LL),n)
$$

sends a power series $f$ to the constant tuple all of whose coordinates are the image of $f$ under the coefficient map $\mathbb Z_l\to \operatorname{OL}(LL)$.

---

## D61. `Formalism.BasicNotions.LocRings`

For a prime $l$, the structure `LocRings` has fields, in order:

1. `B`: a type.
2. `BdR`: a type.
3. `rB`: a commutative ring structure on `B`.
4. `rdR`: a commutative ring structure on `BdR`.
5. `aQB`: an algebra structure of $\mathbb Q_l$ on `B`.
6. `aUB`: an algebra structure of the maximal unramified extension on `B`.
7. `tUB`: the scalar tower $\mathbb Q_l\to$ maximal unramified extension $\to B$.
8. `aOdR`: an algebra structure of $\operatorname{Om}(l)$ on `BdR`.
9. `aQdR`: an algebra structure of $\mathbb Q_l$ on `BdR`.
10. `tQdR`: the scalar tower $\mathbb Q_l\to \operatorname{Om}(l)\to BdR$.

All ten instance fields are registered as instances.

---

## D62. `Formalism.BasicNotions.maxUnramifiedCrisAlgebra`

For $R$ a `LocRings` object and $K\in\operatorname{FinExt}(l)$, this instance gives an algebra structure of $K_0(K)$ on $R.B$. It is obtained by composing the inclusion $K_0(K)\le$ maximal unramified extension with the given algebra map from the maximal unramified extension to $R.B$.

---

## D63. `Formalism.BasicNotions.maxUnramifiedCrisTower`

For $R$ a `LocRings` object and $K\in\operatorname{FinExt}(l)$, this instance proves the scalar tower

$$
\mathbb Q_l\to K_0(K)\to R.B.
$$

The proof uses the scalar-tower field $R.tUB$ and the standard criterion for scalar towers.

---

## D64. `Formalism.BasicNotions.maxUnramifiedDeRhamTower`

For $R$ a `LocRings` object and $K\in\operatorname{FinExt}(l)$, this instance proves the scalar tower

$$
K_0(K)\to K\to R.BdR.
$$

The proof uses the standard criterion and the required equality holds by reflexivity.

---

## D65. `Formalism.BasicNotions.LocPrime`

For a prime $l$, the structure `LocPrime` has the following fields, in order.

1. `R`: a `LocRings` object.
2. `PD`: for every $K\in\operatorname{FinExt}(l)$, a period datum over $\operatorname{GK}(K)$, $\mathbb Q_l$, $K_0(K)$, $K$, $R.B$, and $R.BdR$.
3. `actQ`: a group homomorphism from $\operatorname{GQ}(l)$ to $\mathbb Q_l$-algebra automorphisms of $R.B$.
4. `actQdR`: a group homomorphism from $\operatorname{GQ}(l)$ to $\mathbb Q_l$-algebra automorphisms of $R.BdR$.
5. `φB`: a $\mathbb Q_l$-algebra endomorphism of $R.B$.
6. `ιB`: a $\mathbb Q_l$-algebra homomorphism $R.B\to R.BdR$.
7. `tB`: an element of $R.B$.
8. `χQ`: a group homomorphism from $\operatorname{GQ}(l)$ to the units of $\mathbb Q_l$.
9. `PD_p`: for every $K$, the prime of the period datum $PD(K)$ is $l$.
10. `PD_actB`: for every $K$, $g\in\operatorname{GK}(K)$, and $b\in R.B$, the action of $g$ in $PD(K)$ equals the action of $g$ under `actQ`.
11. `PD_actdR`: the analogous compatibility for `actQdR`.
12. `PD_φ`: for every $K$, the Frobenius of $PD(K)$ equals `φB`.
13. `PD_ι`: for every $K$, the map $ι$ of $PD(K)$ equals `ιB`.
14. `period_datum_t_eq`: for every $K$, the element $t$ of $PD(K)$ equals `tB`.
15. `PD_χ`: for every $K$ and $g\in\operatorname{GK}(K)$, the value of the cyclotomic character of $PD(K)$ at $g$ equals `χQ(g)`.
16. `PD_Fil`: for every $K,K'$ and $a$, the filtration step $a$ of $PD(K)$ and $PD(K')$, viewed as subsets of $R.BdR$, are equal.
17. `actQ_Kur`: for $g\in\operatorname{GQ}(l)$ and $c,c'$ in the maximal unramified extension, if $g(c)=c'$ in $\operatorname{Om}(l)$, then `actQ(g)` sends the image of $c$ to the image of $c'$.
18. `actQdR_Om`: for $g\in\operatorname{GQ}(l)$ and $x\in\operatorname{Om}(l)$, `actQdR(g)` is compatible with the natural map from $\operatorname{Om}(l)$ to $R.BdR$.
19. `PD_σ`: for every $K$ and $x\in K_0(K)$ with $\|x\|\le 1$, one has
    

$$
\|\sigma_{PD(K)}(x)-x^l\|<1.
$$

20. `χQ_cyc`: for $g\in\operatorname{GQ}(l)$, $m\in\mathbb N$, and an $l^m$-th root of unity $\zeta\in\operatorname{Om}(l)$, there exists $a\in\mathbb N$ such that
    

$$
\|\chi_Q(g)-a\|_l\le l^{-m}
      \quad\text{and}\quad
      g(\zeta)=\zeta^a.
$$

21. `ζQ`: a sequence in $\operatorname{Om}(l)$.
22. `ζQ_zero`: $\zeta_Q(0)=1$.
23. `ζQ_succ`: $\zeta_Q(m+1)^l=\zeta_Q(m)$.
24. `ζQ_one`: $\zeta_Q(1)\ne 1$.
25. `v`: for every $LL\in\operatorname{FinExt}(l)$, an additive valuation $LL\to\mathbb Q\cup\{\infty\}$.
26. `v_l`: for every $LL$, $v_{LL}(l)=1$.
27. `v_O`: for every $LL$ and $x\in LL$, $0\le v_{LL}(x)$ iff $x$ lies in $\operatorname{OL}(LL)$.

---

## D66. `Formalism.BasicNotions.LocTheory`

$\operatorname{LocTheory}$ is the type, in universe one, of functions assigning to every prime $l$ a `LocPrime` object.

---

## D67. `Formalism.BasicNotions.LocBridge`

Let $l$ be prime, $E,\Omega$ fields with $E\subseteq \Omega$, $G_w\le \operatorname{Aut}_E(\Omega)$, $O$ a commutative ring with a $\mathbb Z_l$-algebra structure and a topology. The structure `LocBridge` has fields:

1. `Kw`: an object of $\operatorname{FinExt}(l)$.
2. `j`: a ring homomorphism $\Omega\to\operatorname{Om}(l)$.
3. `j_E`: for every $x\in E$, $j(x)\in Kw$.
4. `j_dense`: the image of $E$ under $j$ is dense in $Kw$.
5. `e`: a group isomorphism $G_w\simeq \operatorname{GK}(Kw)$.
6. `e_cont`: `e` is continuous.
7. `e_symm_cont`: the inverse of `e` is continuous.
8. `e_comm`: for $g\in G_w$ and $x\in\Omega$, the action of `e(g)` on $j(x)$ equals $j(g(x))$.
9. `LL`: an object of $\operatorname{FinExt}(l)$.
10. `LL_split`: every $\mathbb Q_l$-embedding of $Kw$ into $\operatorname{Om}(l)$ lands in $LL$.
11. `eO`: a ring isomorphism $O\simeq \operatorname{OL}(LL)$.
12. `eO_alg`: `eO` is compatible with the $\mathbb Z_l$-algebra maps.
13. `eO_cont`: `eO` is continuous.
14. `eO_symm_cont`: the inverse of `eO` is continuous.

---

## D68. `Formalism.BasicNotions.pullPD`

Let $PD$ be a period datum over $G$, let $f:H\to G$ be a surjective group homomorphism. Then $\operatorname{pullPD}(PD,f)$ is a period datum over $H$ with:

- the same prime, fields, $\sigma$, $\varphi$, $\iota$, filtration, $t$, and fundamental element properties as $PD$;
- actions obtained by composing the actions of $PD$ with $f$;
- cyclotomic character obtained by composing $PD.\chi$ with $f$;
- invariance conditions inherited using surjectivity of $f$: if an element is fixed by all $f(h)$, then it is fixed by all $g$, because every $g$ has a preimage.

---

## D69. `Formalism.BasicNotions.GKin`

For $K,K'\in\operatorname{FinExt}(l)$ with $K\le K'$, $\operatorname{GKin}$ is the subgroup of $\operatorname{GK}(K)$ consisting of those elements which lie in $\operatorname{GK}(K')$.

---

## D70. `Formalism.BasicNotions.GKinEquiv`

For $K\le K'$, $\operatorname{GKinEquiv}$ is the group equivalence

$$
\operatorname{GKin}\simeq \operatorname{GK}(K')
$$

sending an element of the subgroup to the corresponding element of $\operatorname{GK}(K')$.

---

## D71. `Formalism.BasicNotions.pc`

Let $P$ be a `LocPrime` object, $K\le K'$, let $\operatorname{GKin}$ be normal and of finite index in $\operatorname{GK}(K)$, and suppose that for every $g\in\operatorname{GK}(K)$ and $c\in K_0(K')$, the action of $g$ on the image of $c$ in $P.R.B$ is again in the image of $K_0(K')$. Then $\operatorname{pc}(P,\dots)$ is a `PotCrysData` over $G=\operatorname{GK}(K)$, with:

- $H=\operatorname{GKin}$;
- the period datum for $K$;
- the period datum for $K'$ pulled back along the surjective homomorphism $\operatorname{GKin}\to \operatorname{GK}(K')$;
- all compatibility fields with the actions, Frobenius, $\iota$, filtration, $p$, $t$, and cyclotomic character inherited from the corresponding fields of $P$;
- the stability condition for $K_0(K')$ given by the hypothesis.

---

## D72. `Formalism.BasicNotions.GK_le`

For $K\le K'$, the theorem states

$$
\operatorname{GK}(K')\le \operatorname{GK}(K).
$$

Proof: an automorphism fixing $K'$ fixes every element of $K$, since $K\subseteq K'$; hence it belongs to $\operatorname{GK}(K)$.

---

## D73. `Formalism.BasicNotions.LocBridge.toLL`

For a `LocBridge` object $B_w$, the ring homomorphism

$$
B_w.\mathrm{toLL}:O\to B_w.LL
$$

is the composite of the isomorphism $O\simeq \operatorname{OL}(B_w.LL)$ with the natural algebra map $\operatorname{OL}(B_w.LL)\to B_w.LL$.

---

## D74. `Formalism.BasicNotions.LocBridge.rep`

For a `LocBridge` object $B_w$ and $m\in\mathbb N$, given a group homomorphism

$$
r:G_w\to \operatorname{GL}_m(O),
$$

the representation $B_w.\mathrm{rep}(r)$ of $\operatorname{GK}(B_w.Kw)$ on $(Fin\,m)\to B_w.LL$ is obtained by:

1. converting an element of $\operatorname{GK}(B_w.Kw)$ to an element of $G_w$ using $B_w.e^{-1}$;
2. applying $r$ to get a matrix over $O$;
3. applying $B_w.\mathrm{toLL}$ entrywise to get a matrix over $B_w.LL$;
4. converting that matrix into a linear equivalence of $(Fin\,m)\to B_w.LL$.

---

## D75. `Formalism.BasicNotions.LocBridge.IsCrysW`

For a `LocBridge` object $B_w$, a `LocPrime` object $P$, $m\in\mathbb N$, and $r:G_w\to \operatorname{GL}_m(O)$, the proposition $B_w.\mathrm{IsCrysW}(P,r)$ states that the representation $B_w.\mathrm{rep}(r)$ is crystalline for $P.PD(B_w.Kw)$.

---

## D76. `Formalism.BasicNotions.LocBridge.IsJumpW`

For $B_w,P,m,r$, a $\mathbb Q_l$-algebra homomorphism

$$
\tau:B_w.Kw\to B_w.LL,
$$

and $a\in\mathbb Z$, the proposition $B_w.\mathrm{IsJumpW}(P,r,\tau,a)$ states that $a$ is a jump for $\tau$ in the filtration associated with $B_w.\mathrm{rep}(r)$.

---

## D77. `Formalism.BasicNotions.LocBridge.IsdRW`

For $B_w,P,m,r$, the proposition $B_w.\mathrm{IsdRW}(P,r)$ states

$$
\dim_{B_w.LL}\operatorname{DdR}(P.PD(B_w.Kw),B_w.\mathrm{rep}(r))
  =
  \dim_{\mathbb Q_l}(B_w.Kw)\cdot m.
$$

---

## D78. `Formalism.BasicNotions.LocBridge.IsPotCrysW`

For $B_w,P,m,r$, the proposition $B_w.\mathrm{IsPotCrysW}(P,r)$ states that there exist $K'\in\operatorname{FinExt}(l)$ with $B_w.Kw\le K'$ such that the representation $B_w.\mathrm{rep}(r)$, restricted along $\operatorname{GK}(K')\le \operatorname{GK}(B_w.Kw)$, is crystalline for $P.PD(K')$.

---

## D79. `Formalism.BasicNotions.Loc.OC_l_not_unit`

For a prime $l$, the theorem states that the natural number $l$, viewed as an element of $\operatorname{PadicComplexInt}(l)$, is not a unit.

Proof: if $l$ were a unit, the valuation criterion for integral elements would give that the image of $l$ in $\operatorname{PadicComplex}(l)$ has valuation $1$. On the other hand, the valuation of the natural number $l$ in $\operatorname{PadicComplex}(l)$ is $1/l$. Since $l\ge 2$, this is strictly less than $1$, a contradiction.

---

## D80. `Formalism.BasicNotions.Loc.factOC`

For a prime $l$, this instance is the fact that the natural number $l$, viewed in $\operatorname{PadicComplexInt}(l)$, is not a unit. Its proof is D79.

---

## D81. `Formalism.BasicNotions.Loc.OC`

For a prime $l$, $\operatorname{OC}(l)$ is the underlying type of $\operatorname{PadicComplexInt}(l)$.

---

## D82. `Formalism.BasicNotions.Loc.OCb`

For a prime $l$, $\operatorname{OCb}(l)$ is the type $\operatorname{PreTilt}(\operatorname{OC}(l),l)$.

---

## D83. `Formalism.BasicNotions.Loc.Ainf`

For a prime $l$, $\operatorname{Ainf}(l)$ is the Witt vector ring $\operatorname{WittVector}(l,\operatorname{OCb}(l))$.

---

## D84. `Formalism.BasicNotions.Loc.domOCb`

For a prime $l$, this instance gives that $\operatorname{OCb}(l)$ is a domain. It is the standard pre-tilt domain instance applied to the valuation and integer ring of the $p$-adic complex numbers.

---

## D85. `Formalism.BasicNotions.Loc.Cb`

For a prime $l$, $\operatorname{Cb}(l)$ is the fraction ring of $\operatorname{OCb}(l)$.

---

## D86. `Formalism.BasicNotions.Loc.charCb`

For a prime $l$, this instance gives that $\operatorname{Cb}(l)$ has characteristic $l$.

---

## D87. `Formalism.BasicNotions.Loc.WCb`

For a prime $l$, $\operatorname{WCb}(l)$ is the Witt vector ring $\operatorname{WittVector}(l,\operatorname{Cb}(l))$.

---

## D88. `Formalism.BasicNotions.Loc.inclW`

For a prime $l$, the ring homomorphism

$$
\operatorname{inclW}(l):\operatorname{Ainf}(l)\to \operatorname{WCb}(l)
$$

is obtained by applying the Witt vector functor to the natural algebra map $\operatorname{OCb}(l)\to \operatorname{Cb}(l)$.

---

## D89. `Formalism.BasicNotions.Loc.autCb`

For a ring equivalence $g$ of $\operatorname{OCb}(l)$, the map $\operatorname{autCb}(l,g)$ is the induced ring equivalence of $\operatorname{Cb}(l)$, obtained by localizing $g$ at the nonzero divisors of $\operatorname{OCb}(l)$.

---

## D90. `Formalism.BasicNotions.LocAinf`

For a prime $l$ and a `LocPrime` object $P$, the structure `LocAinf` has fields, in order:

1. `actC`: a group homomorphism from $\operatorname{GQ}(l)$ to ring automorphisms of $\operatorname{PadicComplex}(l)$.
2. `actC_ext`: `actC(g)` extends the action of $g$ on $\operatorname{Om}(l)$.
3. `actC_norm`: `actC(g)` preserves the norm.
4. `actT`: a group homomorphism from $\operatorname{GQ}(l)$ to ring automorphisms of $\operatorname{OCb}(l)$.
5. `actT_coeff`: `actT(g)` is compatible coefficientwise with `actC(g)`.
6. `ζ`: a sequence in $\operatorname{OC}(l)$.
7. `ζ_zero`: $\zeta(0)=1$.
8. `ζ_succ`: $\zeta(n+1)^l=\zeta(n)$.
9. `ζ_one`: $\zeta(1)\ne 1$.
10. `ε`: an element of $\operatorname{OCb}(l)$.
11. `ε_coeff`: the $n$-th coefficient of $\varepsilon$ is the image of $\zeta(n)$ in $\operatorname{OC}(l)$.
12. `ιA`: a ring homomorphism $\operatorname{Ainf}(l)\to P.R.B$.
13. `ιA_inj`: `ιA` is injective.
14. `ιA_act`: `ιA` intertwines the action `actT` on $\operatorname{Ainf}(l)$ with `P.actQ`.
15. `ιA_φ`: `ιA` intertwines Witt-vector Frobenius with `P.φB`.
16. `ζ_eq`: for every $m$, the image of $\zeta(m)$ in the $p$-adic complex numbers equals the image of $P.\zeta_Q(m)$.
17. `ainf_image_mem_filtration_zero`: for every $K$ and $a\in\operatorname{Ainf}(l)$, $P.\iota_B(\iota_A(a))$ lies in filtration step $0$ of $P.PD(K)$.
18. `ainf_image_mem_filtration_one_iff`: $P.\iota_B(\iota_A(a))$ lies in filtration step $1$ iff $a$ is divisible by the sum $\sum_{i=0}^{l-1}\operatorname{teichmuller}(\varepsilon_1)^i$.
19. `ιA_teich`: a compatibility statement for Teichmüller lifts of unramified elements.

---

## D91. `Formalism.BasicNotions.LocAinf.actW`

For a `LocAinf` object $AI$ and $g\in\operatorname{GQ}(l)$, $AI.\mathrm{actW}(g)$ is the ring homomorphism $\operatorname{Ainf}(l)\to\operatorname{Ainf}(l)$ obtained by applying the Witt vector functor to the ring homomorphism underlying $AI.actT(g)$.

---

## D92. `Formalism.BasicNotions.LocAinf.actWCb`

For $AI$ and $g\in\operatorname{GQ}(l)$, $AI.\mathrm{actWCb}(g)$ is the ring homomorphism $\operatorname{WCb}(l)\to\operatorname{WCb}(l)$ obtained by applying the Witt vector functor to the fraction-field automorphism induced by $AI.actT(g)$.

---

## D93. `Formalism.BasicNotions.LocAinf.εroot`

For $AI$ and $s\in\mathbb N$, $AI.\varepsilon_{\mathrm{root}}(s)$ is the result of applying the inverse Frobenius equivalence on $\operatorname{OCb}(l)$ exactly $s$ times to $AI.\varepsilon$.

---

## D94. `Formalism.BasicNotions.LocAinf.μ`

For $AI$,

$$
AI.\mu=\operatorname{teichmuller}(AI.\varepsilon)-1
$$

in $\operatorname{Ainf}(l)$.

---

## D95. `Formalism.BasicNotions.LocAinf.ε1`

For $AI$,

$$
AI.\varepsilon_1=\operatorname{frobenius}^{-1}(AI.\varepsilon)
$$

in $\operatorname{OCb}(l)$.

---

## D96. `Formalism.BasicNotions.LocAinf.π₁`

For $AI$,

$$
AI.\pi_1=\operatorname{teichmuller}(AI.\varepsilon_1)-1
$$

in $\operatorname{Ainf}(l)$.

---

## D97. `Formalism.BasicNotions.LocAinf.ξ`

For $AI$,

$$
AI.\xi=\sum_{i=0}^{l-1}\operatorname{teichmuller}(AI.\varepsilon_1)^i
$$

in $\operatorname{Ainf}(l)$.

---

## D98. `Formalism.BasicNotions.LocAinf.μ_eq`

The theorem states

$$
AI.\mu=AI.\pi_1\cdot AI.\xi.
$$

Proof: first prove

$$
\operatorname{teichmuller}(AI.\varepsilon_1)^l
  =
  \operatorname{teichmuller}(AI.\varepsilon)
$$

by rewriting powers through the Witt vector functor and using the definition of $\varepsilon_1$ and the identity that the inverse Frobenius raised to the $l$-th power is the original element. Then unfold $\mu,\pi_1,\xi$, use commutativity of multiplication, the geometric-sum identity, and the displayed power identity.

---

## D99. `Formalism.BasicNotions.Loc.zlW`

For a commutative ring $R$ of characteristic $l$, the ring homomorphism

$$
\operatorname{zlW}_R:\mathbb Z_l\to \operatorname{WittVector}(l,R)
$$

is the composite of the inverse of the Witt vector equivalence with the Witt vector functor applied to the reduction map $\operatorname{ZMod}(l)\to R$.

---

## D100. `Formalism.BasicNotions.Loc.algZlWCb`

For a prime $l$, this instance gives an algebra structure of $\mathbb Z_l$ on $\operatorname{WCb}(l)$, obtained from the ring homomorphism $\operatorname{zlW}_{\operatorname{Cb}(l)}$.

---

## D101. `Formalism.BasicNotions.Loc.algZlAinf`

For a prime $l$, this instance gives an algebra structure of $\mathbb Z_l$ on $\operatorname{Ainf}(l)$, obtained from the ring homomorphism $\operatorname{zlW}_{\operatorname{OCb}(l)}$.

---

## D102. `Formalism.BasicNotions.Loc.map_zlW`

Let $R,S$ be commutative rings of characteristic $l$, let $f:R\to S$ be a ring homomorphism, and let $x\in\mathbb Z_l$. Then

$$
\operatorname{WittVector.map}(f)(\operatorname{zlW}_R(x))
  =
  \operatorname{zlW}_S(x).
$$

Proof: apply coefficientwise extensionality for Witt vectors, rewrite the coefficient maps using the compatibility of the Witt vector functor with coefficients, and use the uniqueness of the map from $\operatorname{ZMod}(l)$ to $S$ to identify the two possible composites.

---

## D103. `Formalism.BasicNotions.Loc.inclWA`

For a prime $l$, $\operatorname{inclWA}(l)$ is the $\mathbb Z_l$-algebra homomorphism

$$
\operatorname{Ainf}(l)\to \operatorname{WCb}(l)
$$

whose underlying ring homomorphism is $\operatorname{inclW}(l)$ and whose scalar compatibility is D102 for the algebra map $\operatorname{OCb}(l)\to\operatorname{Cb}(l)$.

---

## D104. `Formalism.BasicNotions.Loc.AinfSub`

For a prime $l$, $\operatorname{AinfSub}(l)$ is the $\mathbb Z_l$-subalgebra of $\operatorname{WCb}(l)$ given by the range of $\operatorname{inclWA}(l)$.

---

## D105. `Formalism.BasicNotions.Loc.mapEquivW`

For a ring equivalence $e:R\simeq S$, the map

$$
\operatorname{mapEquivW}(e):
  \operatorname{WittVector}(l,R)\simeq \operatorname{WittVector}(l,S)
$$

is the ring equivalence induced by applying the Witt vector functor to $e$ and to $e^{-1}$. The inverse identities are checked coefficientwise.

---

## D106. `Formalism.BasicNotions.Loc.mapAlgEquivW`

For rings $R,S$ of characteristic $l$ and a ring equivalence $e:R\simeq S$, $\operatorname{mapAlgEquivW}(e)$ is the $\mathbb Z_l$-algebra equivalence between the Witt vector rings with their $\operatorname{zlW}$-algebra structures, induced by $\operatorname{mapEquivW}(e)$. Its compatibility with scalars is D102.

---

## D107. `Formalism.BasicNotions.Loc.autCb_alg`

For a ring equivalence $g$ of $\operatorname{OCb}(l)$ and $x\in\operatorname{OCb}(l)$,

$$
\operatorname{autCb}(g)(\operatorname{algebraMap}(x))
  =
  \operatorname{algebraMap}(g(x)).
$$

Proof: unfold $\operatorname{autCb}$ and use the standard localization identity for the induced equivalence on fraction rings.

---

## D108. `Formalism.BasicNotions.Loc.autCb_one`

The theorem states

$$
\operatorname{autCb}(1)=1.
$$

Proof: use injectivity of the underlying ring-homomorphism map and the localization extensionality principle. On elements of the form $\operatorname{algebraMap}(x)$, D107 reduces both sides to $\operatorname{algebraMap}(x)$.

---

## D109. `Formalism.BasicNotions.Loc.autCb_mul`

For ring equivalences $g,h$ of $\operatorname{OCb}(l)$,

$$
\operatorname{autCb}(g\circ h)
  =
  \operatorname{autCb}(g)\circ \operatorname{autCb}(h).
$$

Proof: again use injectivity and localization extensionality; on elements $\operatorname{algebraMap}(x)$, apply D107 three times.

---

## D110. `Formalism.BasicNotions.LocAinf.actWHom`

For a `LocAinf` object $AI$, $AI.\mathrm{actWHom}$ is the group homomorphism

$$
\operatorname{GQ}(l)\to
  \operatorname{Aut}_{\mathbb Z_l}(\operatorname{Ainf}(l))
$$

sending $g$ to $\operatorname{mapAlgEquivW}(AI.actT(g))$. The identities for $1$ and multiplication are checked coefficientwise.

---

## D111. `Formalism.BasicNotions.LocAinf.actWCbHom`

For $AI$, $AI.\mathrm{actWCbHom}$ is the group homomorphism

$$
\operatorname{GQ}(l)\to
  \operatorname{Aut}_{\mathbb Z_l}(\operatorname{WCb}(l))
$$

sending $g$ to $\operatorname{mapAlgEquivW}(\operatorname{autCb}(AI.actT(g)))$. The identities use D108 and D109 and are checked coefficientwise.

---

## D112. `Formalism.BasicNotions.LocAinf.ζ2_prim`

For a `LocAinf` object $AI$, the theorem states that $AI.\zeta(2)$ is a primitive $l^2$-th root of unity.

Proof: first show $AI.\zeta(2)^{l}\ne 1$ using the successor relation and $\zeta(1)\ne 1$. Then show $AI.\zeta(2)^{l^2}=1$ by rewriting $l^2=l\cdot l$, applying the power rule, and using the successor and zero relations. The standard order lemma for prime powers then gives that the order of $AI.\zeta(2)$ is $l^2$, which is exactly primitivity.

---

## D113. `Formalism.BasicNotions.LocAinf.ε_ne_one`

For a `LocAinf` object $AI$, the theorem states

$$
AI.\varepsilon\ne 1.
$$

Proof outline: assume $\varepsilon=1$. Using the coefficient relation at $2$, one obtains that $1-\zeta(2)$ is divisible by $l$. On the other hand, using D112, the cyclotomic product formula for primitive $l^2$-th roots evaluated at $1$ factors the product of all $1-\mu$ over primitive roots. Every factor is divisible by $1-\zeta(2)$, and the number of primitive roots is $l(l-1)\ge 2$. Substituting $1-\zeta(2)=-b l$ yields an identity forcing $l$ to be a unit in $\operatorname{OC}(l)$, contradicting D79.

---

## D114. `Formalism.BasicNotions.LocAinf.isUnit_inclW_ξ`

For a `LocAinf` object $AI$, the theorem states that

$$
\operatorname{inclW}(AI.\xi)
$$

is a unit in $\operatorname{WCb}(l)$.

Proof: use the Witt vector unit criterion by showing the constant coefficient of $\operatorname{inclW}(AI.\xi)$ is nonzero. That constant coefficient is the sum $\sum_{i=0}^{l-1}AI.\varepsilon_1^i$. If this sum were zero, multiplying by $AI.\varepsilon_1-1$ would give $AI.\varepsilon_1^l-1=0$. By the definition of $\varepsilon_1$ and the inverse Frobenius power identity, this implies $AI.\varepsilon=1$, contradicting D113.

---

## D115. `Formalism.BasicNotions.LocLat.actT`

For a `LocLat` object $T$ and $g\in G$, $T.\mathrm{actT}(g)$ is the $O$-linear endomorphism of the lattice $T.L.T$ obtained by restricting the $LL$-linear action $\rho(g)$ to $O$-linear maps and then restricting its codomain to the lattice, using the stability field of $T.L$.

---

## D116. `Formalism.BasicNotions.TW`

In the generic context with a commutative $O$-algebra $R$ and a `LocLat` object $T$, the type $\operatorname{TW}(R,T)$ is

$$
R\otimes_O T.L.T.
$$

---

## D117. `Formalism.BasicNotions.TWmap`

For an $O$-algebra endomorphism $f:R\to R$ and a `LocLat` object $T$, $\operatorname{TWmap}(f,T)$ is the $O$-linear endomorphism of $\operatorname{TW}(R,T)$ given by tensoring $f$ on the first factor with the identity on the second factor.

---

## D118. `Formalism.BasicNotions.TWact`

For an $O$-algebra endomorphism $f:R\to R$, a `LocLat` object $T$, and $g\in G$, $\operatorname{TWact}(f,T,g)$ is the $O$-linear endomorphism of $\operatorname{TW}(R,T)$ given by tensoring $f$ on the first factor with $T.\mathrm{actT}(g)$ on the second factor.

---

## D119. `Formalism.BasicNotions.EtTie`

Let $W$ be a `LocWach` object, let $RA,RW$ be commutative $O$-algebras, let

$$
incl_R:RA\to RW,\quad \varphi_R:RW\to RW,\quad g_R:G\to \operatorname{End}_O(RW),
$$

and let $\pi_A\in RA$. The structure `EtTie` has fields:

1. `io`: an $O$-algebra homomorphism $\operatorname{LetA}(O,n)\to RA$.
2. `io_π`: `io` sends $\operatorname{letπ}$ to $\pi_A$.
3. `ioE`: an $O$-algebra homomorphism $W.EE\to RW$.
4. `ioE_ext`: `ioE` is compatible with the algebra map $\operatorname{LetA}(O,n)\to W.EE$ and with $incl_R\circ io$.
5. `jD`: for every $T$, an $O$-linear map $W.DD(T)\to \operatorname{TW}(RW,T)$.
6. `jD_smul`: `jD` is compatible with `W.EE`-scalars via `ioE`.
7. `jD_φ`: `jD` intertwines $W.\varphi_{D,T}$ with $\operatorname{TWmap}(\varphi_R,T)$.
8. `jD_act`: `jD` intertwines $W.\gamma_{D,T}(W.\operatorname{res}\Gamma(g))$ with $\operatorname{TWact}(g_R(g),T,g)$.
9. `jD_inj`: every `jD(T)` is injective.
10. `jD_span`: the range of `jD(T)` spans $\operatorname{TW}(RW,T)$ over $RW$.
11. `jD_map`: `jD` is compatible with lattice morphisms after tensoring the underlying linear map with the identity.
12. `clK_res`: if $W.\operatorname{gamK}=W.\operatorname{gam}$, then the map `clK` followed by restriction to $W.\operatorname{GKs}$ agrees with `cl`.
13. `one_e`: there exist $e\in W.DD(W.\mathrm{one})$ and a nonzero $e_0\in W.\mathrm{one}.L.T$ such that the $O$-span of $e_0$ is the whole lattice, $jD(e)=1\otimes e_0$, and $W.N(W.\mathrm{one})$ is the $\operatorname{LetA}(O,n)$-span of $e$.
14. `cl_def`: a compatibility formula relating `cl` to the values of a cocycle $c$, with explicit expressions for elements whose image under $\operatorname{res}\Gamma$ is $1$ or $W.\operatorname{gam}$.
15. `clK_def`: the analogous compatibility formula for `clK`, with explicit expressions for elements whose image under $\operatorname{res}\Gamma$ lies in `DelF` or equals $W.\operatorname{gamK}$.

---

## D120. `Formalism.BasicNotions.Loc.RW`

For $LL\in\operatorname{FinExt}(l)$,

$$
\operatorname{RW}(LL)=\operatorname{OL}(LL)\otimes_{\mathbb Z_l}\operatorname{WCb}(l).
$$

---

## D121. `Formalism.BasicNotions.Loc.RA`

For $LL\in\operatorname{FinExt}(l)$,

$$
\operatorname{RA}(LL)=\operatorname{OL}(LL)\otimes_{\mathbb Z_l}\operatorname{Ainf}(l).
$$

---

## D122. `Formalism.BasicNotions.Loc.inclR`

For $LL\in\operatorname{FinExt}(l)$, $\operatorname{inclR}(LL)$ is the $\operatorname{OL}(LL)$-algebra homomorphism

$$
\operatorname{RA}(LL)\to \operatorname{RW}(LL)
$$

given by the tensor product of the identity on $\operatorname{OL}(LL)$ with $\operatorname{inclWA}(l)$.

---

## D123. `Formalism.BasicNotions.Loc.frobW`

For a prime $l$, $\operatorname{frobW}(l)$ is the $\mathbb Z_l$-algebra endomorphism of $\operatorname{WCb}(l)$ whose underlying ring homomorphism is the Witt vector functor applied to the Frobenius endomorphism of $\operatorname{Cb}(l)$, with scalar compatibility given by D102.

---

## D124. `Formalism.BasicNotions.Loc.φRW`

For $LL\in\operatorname{FinExt}(l)$, $\varphi_{\operatorname{RW}}(LL)$ is the $\operatorname{OL}(LL)$-algebra endomorphism of $\operatorname{RW}(LL)$ given by the tensor product of the identity on $\operatorname{OL}(LL)$ with $\operatorname{frobW}(l)$.

---

## D125. `Formalism.BasicNotions.Loc.IsTiltOf`

For $x\in\operatorname{Om}(l)$, $m\in\mathbb N$, and $xb\in\operatorname{OCb}(l)$, the predicate $\operatorname{IsTiltOf}(x,m,xb)$ states: for every $k\in\mathbb N$, there exists $y\in\operatorname{OC}(l)$ such that

$$
y^{l^k}=x,\qquad y^m=1,
$$

and the $k$-th coefficient of $xb$ is the image of $y$ in $\operatorname{OC}(l)$.

---

## D126. `Formalism.BasicNotions.LocAinf.gRW`

For a `LocAinf` object $AI$, $LL\in\operatorname{FinExt}(l)$, and $g\in\operatorname{GQ}(l)$, $AI.\mathrm{gRW}(LL,g)$ is the $\operatorname{OL}(LL)$-algebra endomorphism of $\operatorname{RW}(LL)$ given by the tensor product of the identity on $\operatorname{OL}(LL)$ with the algebra homomorphism underlying $AI.\mathrm{actWCb}(g)$.

---

## D127. `Formalism.BasicNotions.EtSit`

Let $P$ be a `LocPrime` object, $AI$ a `LocAinf` object, $K,LL\in\operatorname{FinExt}(l)$, $s\in\mathbb N$, $h$ a proof of $\operatorname{Good}(K,s,LL)$, and $W$ a `LocWach` object over $P.PD(K)$, $LL$, $\operatorname{OL}(LL)$, $P.v(LL)$, and the dimension of $K_0(K)$. The structure `EtSit` has fields:

1. `tie`: an `EtTie` object for $W$, with $RA=\operatorname{RA}(LL)$, $RW=\operatorname{RW}(LL)$, inclusion $\operatorname{inclR}(LL)$, Frobenius $\varphi_{\operatorname{RW}}(LL)$, the action $g\mapsto AI.\mathrm{gRW}(LL,g)$, and the element
   

$$
(1\otimes \operatorname{teichmuller}(AI.\varepsilon_{\mathrm{root}}(s)-1)).
$$

2. `inertia_action_on_roots`: for every $c\in K_0(K)$, $m\in\mathbb N$ with $0<m$ and $l\nmid m$, every $m$-th root of unity condition $c^m=1$, every tilt $xb$ of $c$, every function
   

$$
o:\operatorname{ZMod}(\dim_{\mathbb Q_l}K_0(K))\to \operatorname{OL}(LL)
$$

   whose $i$-th coordinate reduces to $W.\operatorname{emb}(i)(c)$, one has
   

$$
tie.io(\text{constant tuple }o)
     =
     1\otimes \operatorname{teichmuller}(xb).
$$

---

## D128. `Formalism.BasicNotions.mulVR`

For a `LocLat` object $T$ and $b\in BdR$, $\operatorname{mulVR}(T,b)$ is the $LL$-linear endomorphism of $T.V\otimes_{Qp}BdR$ given by tensoring the identity on $T.V$ with left multiplication by $b$ on $BdR$.

---

## D129. `Formalism.BasicNotions.compKer`

For a `LocLat` object $T$ and a $Qp$-algebra homomorphism $\iota:LL\to BdR$, $\operatorname{compKer}(T,\iota)$ is the $LL$-submodule of $T.V\otimes_{Qp}BdR$ spanned by all elements

$$
c\cdot y-\operatorname{mulVR}(T,\iota(c))(y)
$$

with $c\in LL$ and $y\in T.V\otimes_{Qp}BdR$.

---

## D130. `Formalism.BasicNotions.TWincl`

For commutative $O$-algebras $R,R'$, an $O$-algebra homomorphism $f:R\to R'$, and a `LocLat` object $T$, $\operatorname{TWincl}(f,T)$ is the $O$-linear map

$$
\operatorname{TW}(R,T)\to \operatorname{TW}(R',T)
$$

given by tensoring $f$ on the first factor with the identity on the second factor.

---

## D131. `Formalism.BasicNotions.CmpTie`

Let $W$ be a `LocWach` object, let $RW$ be a commutative $O$-algebra, let

$$
incl_R:(O\otimes_{\mathbb Z_l}Ai)\to RW,\quad
  \varphi_R:RW\to RW,\quad
  g_R:G\to \operatorname{End}_O(RW),
$$

let $\pi_A\in O\otimes_{\mathbb Z_l}Ai$, let $E$ be an `EtTie` object for these data, let $\iota_{dR}:Ai\to BdR$ be a ring homomorphism, let $p_1\in Ai$, and let $t_S,z_S\in BdR$. The structure `CmpTie` has fields:

1. `levB`: for every $T$, an additive map
   

$$
\operatorname{ZMod}(n)\times LL\times N(T)\to(\mathbb Z\to T.V\otimes_{Qp}B).
$$

2. `levB_mem`: the values of `levB` lie in $\operatorname{DcrisL}(PD,T.\rho,W.\operatorname{emb}(i))$.
3. `levB_supp`: each `levB(T,i,\zeta,x)` has finite support below some bound.
4. `levN_eq`: `W.levN` is the image of `levB` under $\iota_V$.
5. `cmp_eq`: for crystalline $T$, `W.cmp` of $\operatorname{letE}(i)\cdot x$ equals `levB(T,i,1,x,0)`.
6. `levB_φ`: a compatibility formula for `levB` under $\varphi_D$, involving `lev`, powers of $PD.p$, and $\varphi_{VB}$.
7. `levB_Γ`: a compatibility formula for `levB` under $\gamma_D(g)$, involving the cyclotomic character and rescaling.
8. `lev_Γ`: a compatibility formula for `W.lev` under $\gamma_A(g)$, using power-series rescaling.
9. `lev_φ`: a compatibility formula for `W.lev` under $\varphi_A$, using power-series rescaling.
10. `βdR`: for every $T$, an additive map
    

$$
\operatorname{TW}(O\otimes_{\mathbb Z_l}Ai,T)\to T.V\otimes_{Qp}BdR.
$$

11. `βdR_tmul`: `βdR` sends a pure tensor $(a\otimes w)\otimes t$ to the tensor of $a\cdot t$ with $\iota_{dR}(w)$.
12. `levN_dR`: a compatibility formula expressing a difference of `mulVR`-images as an element of a sum of `compKer` and a filtration step, for sufficiently large $M$.

---

## D132. `Formalism.BasicNotions.CmpSit`

Let $P$ be a `LocPrime` object, $AI$ a `LocAinf` object, $K,LL\in\operatorname{FinExt}(l)$, $s\in\mathbb N$, $h$ a proof of $\operatorname{Good}(K,s,LL)$, $W$ the associated `LocWach` object, and $E$ an `EtSit` object. The structure `CmpSit` has fields:

1. `tie`: a `CmpTie` object for $W$, $E.tie$, the ring homomorphism $P.\iota_B\circ AI.\iota_A$, the element $AI.\pi_1$, the element
   

$$
(l^s)^{-1}\cdot P.\iota_B(P.tB),
$$

   and the element $\operatorname{algebraMap}(P.\zeta_Q(s))$.
2. `tB_ε`: $P.\iota_B(AI.\iota_A(AI.\mu))-P.\iota_B(P.tB)$ lies in filtration step $2$ of $P.PD(K)$.
3. `π₁_inv`: there exists $u$ in filtration step $0$ of $P.PD(K)$ such that
   

$$
P.\iota_B(AI.\iota_A(AI.\pi_1))\cdot u=1.
$$

---

## D133. `Formalism.BasicNotions.LocHW`

For a prime $l$ and a `LocPrime` object $P$, the structure `LocHW` has fields:

1. `W`: for every $K,s,LL$ and every proof $h$ of $\operatorname{Good}(K,s,LL)$, a `LocWach` object over $P.PD(K)$, $LL$, $\operatorname{OL}(LL)$, $P.v(LL)$, and the dimension of $K_0(K)$.
2. `W_s`: for every $K,s,LL,h$, the parameter $s$ of the `LocWach` object $W(K,s,LL,h)$ equals $s$.
3. `W_proj`: for every $K,s,LL,h$ and every `LocLat` object $T$, the module $N(T)$ is projective over $\mathbb Z_l[[X]]$ via the ring homomorphism $\operatorname{zlA}(LL,\dim K_0(K))$.

---

## D134. `Formalism.BasicNotions.LocFon`

For a prime $l$, a `LocPrime` object $P$, a `LocAinf` object $AI$, and a `LocHW` object $H$, the structure `LocFon` has one field:

- `E`: for every $K,s,LL$ and proof $h$ of $\operatorname{Good}(K,s,LL)$, an `EtSit` object for $P$, $AI$, $K$, $s$, $LL$, $h$, and $H.W(K,s,LL,h)$.

---

## D135. `Formalism.BasicNotions.LocCmpT`

For a prime $l$, a `LocPrime` object $P$, a `LocAinf` object $AI$, a `LocHW` object $H$, and a `LocFon` object $F$, the structure `LocCmpT` has one field:

- `C`: for every $K,s,LL$ and proof $h$ of $\operatorname{Good}(K,s,LL)$, a `CmpSit` object for $P$, $AI$, $K$, $s$, $LL$, $h$, and $F.E(K,s,LL,h)$.

---

## D136. `Formalism.BasicNotions.HWOf`

For $L:\operatorname{LocTheory}$, the abbreviation $\operatorname{HWOf}(L)$ is the type, in universe one, of functions assigning to every prime $l$ a `LocHW` object for $L(l)$.

---

## D137. `Formalism.BasicNotions.FonOf`

For $L:\operatorname{LocTheory}$, a choice $A$ of `LocAinf` objects for every prime $l$, and $H:\operatorname{HWOf}(L)$, the abbreviation $\operatorname{FonOf}(L,A,H)$ is the type, in universe one, of functions assigning to every prime $l$ a `LocFon` object for $L(l)$, $A(l)$, and $H(l)$.

---

## D138. `Formalism.BasicNotions.CmpOf`

For $L:\operatorname{LocTheory}$, a choice $A$ of `LocAinf` objects, $H:\operatorname{HWOf}(L)$, and $F:\operatorname{FonOf}(L,A,H)$, the abbreviation $\operatorname{CmpOf}(L,A,H,F)$ is the type, in universe one, of functions assigning to every prime $l$ a `LocCmpT` object for $L(l)$, $A(l)$, $H(l)$, and $F(l)$.

---

## D139. `Formalism.BasicNotions.LocHW.IsPt`

For a `LocPrime` object $P$, a `LocHW` object $H$, $K,LL\in\operatorname{FinExt}(l)$, $s\in\mathbb N$, a proof $h$ of $\operatorname{Good}(K,s,LL)$, an index

$$
i\in \operatorname{ZMod}(\dim_{\mathbb Q_l}K_0(K)),
$$

an element $\zeta\in LL$, and a $\mathbb Q_l$-algebra homomorphism

$$
\tau:K_s(K)\to LL,
$$

the predicate $H.\operatorname{IsPt}(h,i,\zeta,\tau)$ is the conjunction:

1. For every $x\in K_0(K)$ and $y\in K_s(K)$, if $y=x$ in $\operatorname{Om}(l)$, then
   

$$
\tau(y)=H.W(K,s,LL,h).\operatorname{emb}(i)(x).
$$

2. For every $y\in K_s(K)$, if $y=P.\zeta_Q(s)$, then
   

$$
\tau(y)=\zeta.
$$

Thus $\tau$ restricts to the chosen embedding on $K_0(K)$ and sends the chosen root $P.\zeta_Q(s)$ to $\zeta$.
