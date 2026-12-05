---
module: "src/Formalism/MirabolicMackeyTheory/StatementL.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.IsMirab", "Formalism.EigenvalueLevelCeiling.IsUniU", "Formalism.EigenvalueLevelCeiling.supd", "Formalism.EigenvalueLevelCeiling.LengthRamified"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1af53b426a8fde1a033a673c0af8555416caadd882bc5128d3f2c3d6848294c8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 22, "verified": 4, "wrong": 0}
---

# Setting

This module lies in a noncomputable section and in the namespace `Formalism.EigenvalueLevelCeiling`. It opens `Module`, `NumberField`, `IsDedekindDomain`, and inside the namespace also `Formalism.DivisionValues`. Write $\mathcal O_K$ for `NumberField.RingOfIntegers K`.

All explicit type variables in this module are ordinary Lean types in `Type` (that is, `Type 0`), not arbitrary universe variables. For the first six definitions, the ambient variables are:

- $K : \text{Type}$ with instances making $K$ a field, a number field, and a star ring;
- $Z : \text{Type}$ with instances making $Z$ an additive commutative group, a $K$-module, and an $\mathcal O_K$-module.

For definitions involving `sc` and `cut`, there is also the scalar-tower instance $\mathcal O_K \to K$ on $Z$. In the proposition-valued declarations below I use the following context abbreviations:

- $C_{\mathrm{fin}}(K,Z)$: $K$ is a field, number field, and star ring; $Z$ is an additive commutative group, a $K$-module, an $\mathcal O_K$-module, satisfies the scalar tower $\mathcal O_K \to K$, and is finite-dimensional over $K$.
- $C_{\mathrm{st}}(K,Z)$: the same as $C_{\mathrm{fin}}$ but without finite-dimensionality over $K$.
- $C_0(K,Z)$: $K$ is a field, number field, and star ring; $Z$ is an additive commutative group, a $K$-module, and an $\mathcal O_K$-module, with no scalar-tower or finite-dimensionality assumption.

Notation used below: `lix`, `sc`, `cut`, `IsLatIn`, `eig`, and `IsMackey` are the definitions of this module; `vw`, `idx`, and `lidx` are reference definitions. $\dim_K W$ denotes `finrank K W`; $|U|$ denotes `Nat.card U`; `U.index` is the subgroup index. $\operatorname{HeightOneSpectrum}(\mathcal O_K)$ is the type of height-one prime ideals of $\mathcal O_K$.

## D1. `Formalism.EigenvalueLevelCeiling.lix`

Implicit parameters: $K$ with field, number field, and star-ring structures; $Z$ with additive commutative group, $K$-module, and $\mathcal O_K$-module structures. Explicit parameters: a height-one spectrum $w$ of $\mathcal O_K$, and two $\mathcal O_K$-submodules $A,B$ of $Z$.

The definition returns the integer

$$
\operatorname{lix}_w(A,B)
=
\operatorname{lidx}_{w.\mathrm{asIdeal}}(A,B),
$$

where the right-hand side is `Formalism.HermitianLatticesTheory.lidx` evaluated at the underlying prime ideal of $w$. No scalar-tower or finite-dimensionality assumption is used.

## D2. `Formalism.EigenvalueLevelCeiling.sc`

Implicit parameters: $K$ and $Z$ as above, together with the scalar-tower instance $\mathcal O_K \to K$ on $Z$. Explicit parameters: $a : K$ and an $\mathcal O_K$-submodule $A$ of $Z$.

The definition returns the image of $A$ under the $\mathcal O_K$-linear map obtained by restricting the $K$-linear endomorphism $z \mapsto a z$ of $Z$ to $\mathcal O_K$. Thus `sc a A` is the lattice obtained by scaling $A$ by $a$. There is no assumption that $a\neq 0$.

## D3. `Formalism.EigenvalueLevelCeiling.cut`

Implicit parameters: $K$, $Z$, and the scalar-tower instance as in D2. Explicit parameters: a $K$-submodule $W$ of $Z$ and an $\mathcal O_K$-submodule $A$ of $Z$.

The definition is

$$
\operatorname{cut}(W,A)
=
A \cap W,
$$

where $W$ is first regarded as an $\mathcal O_K$-submodule by restricting scalars from $K$ to $\mathcal O_K$. So it is the intersection of $A$ with the $\mathcal O_K$-lattice points lying in $W$.

## D4. `Formalism.EigenvalueLevelCeiling.IsLatIn`

Implicit parameters: $K$ and $Z$ as above, with no scalar-tower assumption. Explicit parameters: a $K$-submodule $W$ of $Z$ and an $\mathcal O_K$-submodule $A$ of $Z$.

The definition is the proposition:

$$
A \text{ is finitely generated as an } \mathcal O_K\text{-submodule}
\quad\text{and}\quad
\operatorname{span}_K(A) = W.
$$

Here $A$ is viewed as a subset of $Z$ and then spanned over $K$. Thus `IsLatIn W A` says that $A$ is an $\mathcal O_K$-lattice whose $K$-span is exactly $W$.

## D5. `Formalism.EigenvalueLevelCeiling.eig`

Implicit parameters: $K$, $Z$, and an implicit type $P$ with a group structure. Explicit parameters: a representation $\rho : K[P] \to \operatorname{End}_K(Z)$, a subgroup $U\le P$, and a function $\psi : P \to \mathcal O_K$.

The definition is the $K$-submodule

$$
\operatorname{eig}(\rho,U,\psi)
=
\bigcap_{u\in U}
\ker\!\left(\rho(u)-\psi(u)\cdot \mathrm{id}_Z\right),
$$

where $\psi(u)\in \mathcal O_K$ is coerced to $K$. Thus it is the common eigenspace on which every $u\in U$ acts by the scalar $\psi(u)$.

## D6. `Formalism.EigenvalueLevelCeiling.IsMackey`

Implicit parameters: types $P$ and $A$, with $P$ a group and $A$ a monoid. Explicit parameters: a subgroup $U\le P$ and a function $\psi : P \to A$.

The definition is the conjunction:

1. $\psi(1)=1$;
2. for all $u,u'\in U$, $\psi(uu')=\psi(u)\psi(u')$;
3. for every $h\in P$ with $h\notin U$, there exists $u\in U$ such that
   

$$
h^{-1}uh\in U
   \quad\text{and}\quad
   \psi(h^{-1}uh)\neq \psi(u).
$$

## D7. `Formalism.EigenvalueLevelCeiling.IdxMono`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{fin}}(K,Z)$, for every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, every $K$-submodule $W\le Z$, and all $\mathcal O_K$-submodules $A,B,B'$, if

$$
\operatorname{IsLatIn}(W,A),\quad
\operatorname{IsLatIn}(W,B),\quad
\operatorname{IsLatIn}(W,B'),
\quad B\le B',
$$

then

$$
\operatorname{lix}_w(A,B')\le \operatorname{lix}_w(A,B).
$$

## D8. `Formalism.EigenvalueLevelCeiling.IdxScaleIn`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{fin}}(K,Z)$, for every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, every $K$-submodule $W\le Z$, all $\mathcal O_K$-submodules $A,B$, and every $a:K$, if

$$
\operatorname{IsLatIn}(W,A),\qquad
\operatorname{IsLatIn}(W,B),\qquad
a\neq 0,
$$

then

$$
\operatorname{IsLatIn}(W,\operatorname{sc}_a B)
$$

and

$$
\operatorname{lix}_w(A,\operatorname{sc}_a B)
=
\operatorname{lix}_w(A,B)
+
(\dim_K W)\, vw_w(a).
$$

## D9. `Formalism.EigenvalueLevelCeiling.IdxCutLe`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{fin}}(K,Z)$, for every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, all $K$-submodules $W,W'\le Z$, and all $\mathcal O_K$-submodules $A,B$, if

$$
\operatorname{IsLatIn}(W,A),\quad
\operatorname{IsLatIn}(W,B),\quad
B\le A,\quad
W'\le W,
$$

then

$$
\operatorname{IsLatIn}\!\left(W',\operatorname{cut}_{W'}A\right)
$$

and

$$
0\le
\operatorname{lix}_w(\operatorname{cut}_{W'}A,\operatorname{cut}_{W'}B)
\le
\operatorname{lix}_w(A,B).
$$

## D10. `Formalism.EigenvalueLevelCeiling.IdxTransport`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{st}}(K,Z)$ (so with the scalar tower but no finite-dimensionality), for every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, every $d:\mathbb N$, every injective $K$-linear map

$$
\varphi : (K^d) \to Z,
$$

and all $\mathcal O_K$-submodules $A,B\subseteq K^d$,

$$
\operatorname{lix}_w\bigl(\varphi(A),\varphi(B)\bigr)
=
\operatorname{idx}_w(A,B),
$$

where $\varphi$ is restricted to an $\mathcal O_K$-linear map, and `idx` is the reference index.

## D11. `Formalism.EigenvalueLevelCeiling.LatInter`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{fin}}(K,Z)$, for all $\mathcal O_K$-submodules $A,B\subseteq Z$, if

$$
\operatorname{IsLatIn}(\top,A),\qquad
\operatorname{IsLatIn}(\top,B),
$$

then for every nonzero $a:K$,

$$
\operatorname{IsLatIn}\!\left(\top,\; A\cap \operatorname{sc}_a B\right).
$$

Here $\top$ is the whole $K$-module $Z$.

## D12. `Formalism.EigenvalueLevelCeiling.ThreeForms`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{fin}}(K,Z)$, for every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, all $\mathcal O_K$-submodules $A,B\subseteq Z$, and all $a:K$, $E:\mathbb N$, $r:\mathbb R$, if

$$
\operatorname{IsLatIn}(\top,A),\quad
\operatorname{IsLatIn}(\top,B),\quad
B\le A,\quad
a\neq 0,\quad
vw_w(a)=E,
$$

then the following two statements are equivalent:

$$
\forall W\le Z \text{ over }K,\qquad
\operatorname{lix}_w(\operatorname{cut}_W A,\operatorname{cut}_W B)
\le
E\,\dim_K W + r,
$$

and

$$
\operatorname{lix}_w(A,\;A\cap \operatorname{sc}_{a^{-1}}B)
\le r.
$$

All displayed `lix` values are viewed as real numbers where they occur in inequalities against $r$ or $E\dim_K W+r$.

## D13. `Formalism.EigenvalueLevelCeiling.ThreeFormsSum`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{fin}}(K,Z)$, for every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, all $\mathcal O_K$-submodules $A,B\subseteq Z$, and all $a:K$, if

$$
\operatorname{IsLatIn}(\top,A),\quad
\operatorname{IsLatIn}(\top,B),\quad
B\le A,\quad
a\neq 0,\quad
0\le vw_w(a),
$$

then

$$
\operatorname{lix}_w(\operatorname{sc}_a A \vee B,\;B)
=
\operatorname{lix}_w(A,\;A\cap \operatorname{sc}_{a^{-1}}B).
$$

Here $\vee$ is the join (sum) of submodules.

## D14. `Formalism.EigenvalueLevelCeiling.IdxFull`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{fin}}(K,Z)$, for every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$ and all $\mathcal O_K$-submodules $M,T,T_K\subseteq Z$, if

$$
\operatorname{IsLatIn}(\top,M),\quad
\operatorname{IsLatIn}(\top,T),\quad
\operatorname{IsLatIn}(\top,T_K),\quad
T\le M,
$$

then for every nonzero $\sigma:K$ with

$$
T\le \operatorname{sc}_\sigma T_K,
$$

and for all real $E,r$, if

$$
\operatorname{lix}_w(M,T)
\le
(\dim_K Z)\,E + r,
$$

then

$$
\operatorname{lix}_w(M,T_K)
\le
(\dim_K Z)\,(E-vw_w(\sigma)) + r.
$$

The `lix` values are regarded as real numbers.

## D15. `Formalism.EigenvalueLevelCeiling.IdxPsiGood`

This declaration has no external parameters. It defines the following proposition in context $C_{\mathrm{fin}}(K,Z)$.

For every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, all $K$-submodules $Z_\psi,V_0\le Z$, and all $\mathcal O_K$-submodules $M,T,T_K,T_0\subseteq Z$, assume

$$
\operatorname{IsLatIn}(\top,M),\quad
\operatorname{IsLatIn}(\top,T),\quad
\operatorname{IsLatIn}(\top,T_K),\quad
T\le M,
$$

that $T_0$ is finitely generated as an $\mathcal O_K$-module, and that

$$
T_0\le Z_\psi
$$

where $Z_\psi$ is restricted to an $\mathcal O_K$-submodule.

Then for every nonzero $\sigma:K$ with

$$
T\le \operatorname{sc}_\sigma T_K,
$$

for every nonzero $u:\mathbb N$ with

$$
\operatorname{sc}_{u}\!\left(\operatorname{cut}_{Z_\psi}T_K\right)\le T_0,
$$

for every $a:K$, $E:\mathbb N$, and $r:\mathbb R$, if

$$
a\neq 0,\qquad vw_w(a)=E,
$$

and

$$
\operatorname{lix}_w(M,\;M\cap \operatorname{sc}_{a^{-1}}T)\le r
$$

as real numbers, then for every positive $\delta:\mathbb N$, if

$$
\delta\cdot
\operatorname{lix}_w\!\left(
\operatorname{cut}_{Z_\psi}M,\;
\operatorname{cut}_{Z_\psi}\bigl(M\cap \operatorname{sc}_{a^{-1}}T\bigr)
\right)
\le
\operatorname{lix}_w(M,\;M\cap \operatorname{sc}_{a^{-1}}T)
+
(\dim_K Z)\,vw_w(u),
$$

then both:

1. $\operatorname{cut}_{V_0}T_0$ is a lattice in $Z_\psi\cap V_0$:
   

$$
\operatorname{IsLatIn}\!\left(Z_\psi\cap V_0,\;\operatorname{cut}_{V_0}T_0\right);
$$

2. the real inequality

$$
\operatorname{lix}_w\!\left(
\operatorname{cut}_{Z_\psi\cap V_0}M,\;
\operatorname{cut}_{V_0}T_0
\right)
\le
\bigl(E-vw_w(\sigma)+vw_w(u)\bigr)\dim_K(Z_\psi\cap V_0)
+
\frac{r+(\dim_K Z)\,vw_w(u)}{\delta}.
$$

## D16. `Formalism.EigenvalueLevelCeiling.OrthOfMackey`

This declaration has no external parameters. It defines the proposition: in context $C_0(K,Z)$, for every finite group $P$, every representation $\rho:K[P]\to\operatorname{End}_K(Z)$, every finite subgroup $U\le P$, and every $\psi:P\to\mathcal O_K$, if $\operatorname{IsMackey}(U,\psi)$, then for every $h\in P$ with $h\notin U$, and every $z\in \operatorname{eig}(\rho,U,\psi)$,

$$
\sum_{u\in U} \psi(u^{-1})\,\rho(u)\bigl(\rho(h)z\bigr)=0.
$$

Here $\psi(u^{-1})\in\mathcal O_K$ is coerced to $K$, and the sum is finite over $U$.

## D17. `Formalism.EigenvalueLevelCeiling.LemmaGG`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{fin}}(K,Z)$, for every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, every finite group $P$, every representation $\rho:K[P]\to\operatorname{End}_K(Z)$, every subgroup $U\le P$, and every $\psi:P\to\mathcal O_K$, if $\operatorname{IsMackey}(U,\psi)$, then for all $\mathcal O_K$-submodules $B,B'\subseteq Z$, if

$$
\operatorname{IsLatIn}(\top,B),\quad
\operatorname{IsLatIn}(\top,B'),\quad
B'\le B,
$$

and $B$ and $B'$ are each stable under all $\rho(g)$ for $g\in P$, then

$$
(U.index)\cdot
\operatorname{lix}_w\!\left(
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)}B,\;
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)}B'
\right)
\le
\operatorname{lix}_w(B,B')
+
(\dim_K Z)\,vw_w(|U|).
$$

Here $U.index$ is regarded as an integer, and $|U|=\operatorname{Nat.card}U$ is regarded as an element of $K$ inside $vw_w$.

## D18. `Formalism.EigenvalueLevelCeiling.MackeyProd`

This declaration has no external parameters. It defines the proposition: for every finite index type $\iota$ with decidable equality, every commutative monoid $A$, every family of groups $P_v$ indexed by $v:\iota$, every family of subgroups $U_v\le P_v$, and every family of functions $\psi_v:P_v\to A$, if

$$
\forall v,\quad \operatorname{IsMackey}(U_v,\psi_v),
$$

then

$$
\operatorname{IsMackey}\!\left(
\prod_v U_v,\;
h\mapsto \prod_v \psi_v(h_v)
\right),
$$

where $\prod_v U_v$ is the product subgroup of the product group $\prod_v P_v$. The product over $v$ is finite because $\iota$ is finite.

## D19. `Formalism.EigenvalueLevelCeiling.IsMirab`

This declaration has no external parameters beyond its explicit parameters. For a field $k$, a natural number $n$, and a square matrix $h$ indexed by $\operatorname{Fin}(n+1)\times\operatorname{Fin}(n+1)$ over $k$, the definition says that the last row of $h$ is the standard row vector with a $1$ in the last column and $0$ elsewhere:

$$
\forall j:\operatorname{Fin}(n+1),\qquad
h_{\operatorname{last}(n),j}
=
\begin{cases}
1,& j=\operatorname{last}(n),\\
0,& j\neq \operatorname{last}(n).
\end{cases}
$$

## D20. `Formalism.EigenvalueLevelCeiling.IsUniU`

For a field $k$, a natural number $n$, and a square matrix $u$ indexed by $\operatorname{Fin}(n+1)\times\operatorname{Fin}(n+1)$ over $k$, the definition is the conjunction:

1. every diagonal entry is $1$: $u_{i,i}=1$ for all $i$;
2. every entry strictly below the diagonal is $0$: for all $i,j$, if $j<i$, then $u_{i,j}=0$.

Thus `IsUniU` means that $u$ is upper unitriangular.

## D21. `Formalism.EigenvalueLevelCeiling.supd`

For a field $k$, a natural number $n$, and a square matrix $u$ indexed by $\operatorname{Fin}(n+1)\times\operatorname{Fin}(n+1)$ over $k$, the definition is the sum of the first $n$ entries immediately above the diagonal:

$$
\operatorname{supd}(u)
=
\sum_{i=0}^{n-1} u_{i,i+1}.
$$

Equivalently, it sums $u_{i.\mathrm{castSucc},\,i.\mathrm{succ}}$ over $i:\operatorname{Fin} n$. There are no further assumptions on $u$.

## D22. `Formalism.EigenvalueLevelCeiling.MirabolicMackey`

This declaration has no external parameters. It defines the proposition: for every finite field $k$, every commutative monoid $A$, every natural number $n$, and every additive character $\psi:k\to A$ with $\psi\neq 1$, for every $h\in GL(n+1,k)$, if $h$ is mirabolic, i.e. $\operatorname{IsMirab}(h)$, and $h$ is not upper unitriangular, i.e. $\neg\operatorname{IsUniU}(h)$, then there exists $u\in GL(n+1,k)$ such that

$$
\operatorname{IsUniU}(u),
\qquad
\operatorname{IsUniU}(h^{-1}uh),
$$

and

$$
\psi(\operatorname{supd}(h^{-1}uh))
\neq
\psi(\operatorname{supd}(u)).
$$

All elements of $GL(n+1,k)$ are viewed as matrices when `IsMirab`, `IsUniU`, and `supd` are applied.

## D23. `Formalism.EigenvalueLevelCeiling.MirabolicIsMackey`

This declaration has no external parameters. It defines the proposition: for every finite field $k$, every commutative monoid $A$, every natural number $n$, and every additive character $\psi:k\to A$ with $\psi\neq 1$, for every subgroup $P\le GL(n+1,k)$ and every subgroup $U\le P$, if

$$
\forall h:GL(n+1,k),\quad
h\in P \iff \operatorname{IsMirab}(h),
$$

and

$$
\forall h:P,\quad
h\in U \iff \operatorname{IsUniU}(h),
$$

then

$$
\operatorname{IsMackey}\!\left(
U,\;
h\mapsto \psi(\operatorname{supd}(h))
\right),
$$

where $h:P$ is coerced to $GL(n+1,k)$ and then to a matrix.

## D24. `Formalism.EigenvalueLevelCeiling.DataTrace`

This declaration has no external parameters. It defines the proposition: in context $C_{\mathrm{st}}(K,Z)$, for every finite group $U$, every representation $\rho:K[U]\to\operatorname{End}_K(Z)$, every multiplicative character $\psi:U\to\mathcal O_K$, every finite $U$-set $X$ with decidable equality, and every action of $U$ on $X$, assume the action is free:

$$
\forall u\in U,\ \forall x\in X,\quad u\cdot x=x \implies u=1.
$$

Then for every $\mathcal O_K$-linear map

$$
\Theta : (X\to\mathcal O_K)\to Z,
$$

assume $\Theta$ intertwines $\rho$ with the action on functions:

$$
\forall u\in U,\ \forall \varphi:X\to\mathcal O_K,\qquad
\rho(u)(\Theta(\varphi))
=
\Theta\bigl(x\mapsto \varphi(u^{-1}\cdot x)\bigr).
$$

Then for every $z\in \operatorname{range}\Theta$, if $z$ is a $\psi$-eigenvector, i.e.

$$
\forall u\in U,\qquad
\rho(u)z = \psi(u)\,z
$$

with $\psi(u)\in\mathcal O_K$ coerced to $K$, then

$$
|U|\cdot z
\in
\operatorname{span}_{\mathcal O_K}
\left\{
\Theta\left(x\mapsto
\sum_{u\in U}
\begin{cases}
\psi(u),& x=u^{-1}\cdot x_0,\\
0,& x\neq u^{-1}\cdot x_0
\end{cases}
\right)
\;\middle|\;
x_0\in X
\right\}.
$$

The sum is finite over $U$ and takes values in $\mathcal O_K$; $|U|=\operatorname{Nat.card}U$ is regarded as an element of $K$.

## D25. `Formalism.EigenvalueLevelCeiling.LengthRamified`

This declaration has no external parameters. It defines the proposition: for all commutative rings $O,O'$ which are domains and discrete valuation rings, with an $O$-algebra structure on $O'$ and with $O'$ flat as an $O$-module, and for every natural number $e$, if

$$
\operatorname{map}_{O\to O'}(\mathfrak m_O)=\mathfrak m_{O'}^{\,e},
$$

where $\mathfrak m_O$ and $\mathfrak m_{O'}$ are the maximal ideals, then for every additive commutative group $M$ with an $O$-module structure, if the $O$-length of $M$ is finite, i.e.

$$
\operatorname{length}_O(M)\neq \top
\quad\text{in } \mathbb N_\infty,
$$

then

$$
\operatorname{length}_{O'}(O'\otimes_O M)
=
e\cdot \operatorname{length}_O(M)
$$

in $\mathbb N_\infty$, with $e$ coerced to $\mathbb N_\infty$.

## D26. `Formalism.EigenvalueLevelCeiling.OnLocal`

This declaration has no external parameters. It defines the following proposition in context $C_{\mathrm{fin}}(K,Z)$.

For every $w:\operatorname{HeightOneSpectrum}(\mathcal O_K)$, every finite group $P$, every representation $\rho:K[P]\to\operatorname{End}_K(Z)$, every subgroup $U\le P$, and every $\psi:P\to\mathcal O_K$, assume

$$
\operatorname{IsMackey}(U,\psi).
$$

Then for every $K$-submodule $V_0\le Z$ and every $K$-linear endomorphism $e:Z\to Z$, assume

$$
e\circ e=e,\qquad \operatorname{range}(e)=V_0.
$$

For all $\mathcal O_K$-submodules $M,T,T_K,T_0,X_3,X_4\subseteq Z$, assume

$$
\operatorname{IsLatIn}(\top,M),\quad
\operatorname{IsLatIn}(\top,T),\quad
\operatorname{IsLatIn}(\top,T_K),\quad
T\le M,
$$

that $T_0$ is finitely generated, that

$$
T_0\le \operatorname{eig}(\rho,U,\psi)
$$

with $\operatorname{eig}(\rho,U,\psi)$ restricted to an $\mathcal O_K$-submodule, and that $M$ and $T$ are each stable under all $\rho(g)$ for $g\in P$.

Then for every nonzero $\sigma:K$ with

$$
T\le \operatorname{sc}_\sigma T_K,
$$

if

$$
\operatorname{sc}_{|U|}\!\left(
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)}T_K
\right)\le T_0,
$$

then for every $a:K$, $E:\mathbb N$, and $r:\mathbb R$, if

$$
a\neq 0,\qquad vw_w(a)=E,
$$

and

$$
\forall W\le Z \text{ over }K,\qquad
\operatorname{lix}_w(\operatorname{cut}_W M,\operatorname{cut}_W T)
\le
E\,\dim_K W + r,
$$

then assume the three lattice conditions

$$
\operatorname{IsLatIn}\!\left(\operatorname{eig}(\rho,U,\psi)\cap V_0,\;
T_0\text{ mapped by }e\right),
$$

$$
\operatorname{IsLatIn}\!\left(\operatorname{eig}(\rho,U,\psi)\cap V_0,\;X_3\right),
$$

$$
\operatorname{IsLatIn}\!\left(\operatorname{eig}(\rho,U,\psi)\cap V_0,\;X_4\right),
$$

and $X_3\le X_4$. For every real $\varepsilon$, assume

$$
\operatorname{lix}_w\!\left(
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,\;
X_3
\right)
\le
\operatorname{lix}_w\!\left(
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,\;
T_0\text{ mapped by }e
\right)
+\varepsilon.
$$

Then for every $d:\mathbb N$ and every injective $K$-linear map

$$
\varphi:(K^d)\to Z
$$

with

$$
\operatorname{range}(\varphi)=\operatorname{eig}(\rho,U,\psi)\cap V_0,
$$

for all $\mathcal O_K$-submodules $M_j,T_j\subseteq K^d$, if

$$
\varphi(M_j)
=
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0}M,
\qquad
\varphi(T_j)=X_4,
$$

then

$$
\operatorname{idx}_w(M_j,T_j)
\le
\bigl(E-vw_w(\sigma)+vw_w(|U|)\bigr)\,d
+
\frac{r+(\dim_K Z)\,vw_w(|U|)}{U.index}
+\varepsilon.
$$

All maps such as $e$ and $\varphi$ are restricted to $\mathcal O_K$-linear maps when applied to $\mathcal O_K$-submodules. Here $|U|=\operatorname{Nat.card}U$ is regarded as an element of $K$, and $U.index$ is regarded as a real number in the displayed fraction.
