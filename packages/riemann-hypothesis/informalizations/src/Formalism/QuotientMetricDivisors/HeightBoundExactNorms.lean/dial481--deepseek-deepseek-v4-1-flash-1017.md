---
module: "src/Formalism/QuotientMetricDivisors/HeightBoundExactNorms.lean"
declarations: ["Formalism.DivisionValues.fnorm", "Formalism.DivisionValues.fmaj", "Formalism.DivisionValues.minOver", "Formalism.DivisionValues.QuotMetricRep", "Formalism.DivisionValues.SpecOfNorm", "Formalism.DivisionValues.PairingDefined"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fda2c3c020fb159a6e7b070b178cbf27046fa22cea1273232aad6e770ab13e4c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 11, "verified": 6, "wrong": 5}
---

# Setting

All declarations are in the namespace `Formalism.DivisionValues`. The module is inside a noncomputable section; it opens `Module` and `NumberField`, and scopes `Matrix`, `ComplexOrder`, and `InnerProductSpace`. There are no ambient variables declared once for the whole module: each declaration introduces its own parameters. Every type that the source writes as a type is a universe-0 type, not a type in an arbitrary universe; this applies in particular to $K$, $R$, $Ix$, $J$, $V$, $Q$, $E$, and the families $C$.

For a number field $K$ and infinite place $v$, write $\sigma_v$ for the complex embedding `v.embedding`. For a vector or matrix over $K$, a superscript $\sigma_v$ means applying $\sigma_v$ entrywise. Write $K^N$ for the type of functions $\operatorname{Fin} N \to K$, $e_N$ for the standard basis `Pi.basisFun K (Fin N)`, and $e_N^*$ for its dual basis. Also use the reference declarations `Formalism.HN.opNormAt`, `Formalism.HN.htMap`, `Formalism.HN.dualFrame`, `Formalism.HN.nPl`, `Formalism.DivisionValues.meanLog`, and the reference Hermitian-lattice functions `cnorm`, `normAt`, `majAt`. The conjugate transpose is written $M^*$. “Unit determinant” means the determinant is a unit. The module contains only definitions; some define propositions. There are no theorem or instance declarations.

## D1. `Formalism.DivisionValues.fnorm`

For an implicit natural number $n$, an explicit $n\times n$ complex matrix $Y$, and an explicit vector $x\in \mathbb C^n$, this defines

$$
\operatorname{fnorm}(Y,x)=\operatorname{cnorm}\bigl(Y^{-1}x\bigr),
$$

where `cnorm` is the Euclidean norm from the reference material. Thus it is the Euclidean norm of the vector obtained by applying the inverse matrix $Y^{-1}$ to $x$. The parameter $n$ is implicit; $Y$ and $x$ are explicit.

## D2. `Formalism.DivisionValues.fmaj`

For an implicit natural number $n$, an explicit $n\times n$ complex matrix $Y$, and explicit vectors $x,y\in \mathbb C^n$, this defines

$$
\operatorname{fmaj}(Y,x,y)
=
\sum_{i\in \operatorname{Fin} n}
\overline{(Y^{-1}x)_i}\, (Y^{-1}y)_i.
$$

The parameter $n$ is implicit; $Y,x,y$ are explicit.

## D3. `Formalism.DivisionValues.pairC`

Let $K$ be an implicit universe-0 type with field and number-field structures. Let $a,D$ be implicit natural numbers. Let $v$ be an infinite place of $K$. Let

$$
B:K^a \longrightarrow (K^D)^*
$$

be a $K$-linear map to the dual of $K^D$. For explicit vectors $x\in \mathbb C^a$ and $y\in \mathbb C^D$, the definition is

$$
\operatorname{pairC}(v,B,x,y)
=
\sum_{i\in \operatorname{Fin} a}\sum_{k\in \operatorname{Fin} D}
x_i\, y_k\, \sigma_v\bigl(B(e_i)(e_k)\bigr),
$$

where $e_i$ and $e_k$ are the standard single-coordinate vectors. The parameters $K,a,D$ are implicit; $v,B,x,y$ are explicit.

## D4. `Formalism.DivisionValues.chainFun`

For an implicit natural number $m$, an implicit family of universe-0 types

$$
C:\operatorname{Fin}(m+1)\to \mathrm{Type},
$$

and explicit maps

$$
K_j:C_j\to C_{j+1}\qquad (j\in \operatorname{Fin} m),
$$

this defines a dependent function

$$
F_i:C_0\to C_i\qquad (i\in \operatorname{Fin}(m+1))
$$

by recursion. At $i=0$, $F_0$ is the identity on $C_0$. At a successor index $j+1$, one has

$$
F_{j+1}(\varphi)=K_j\bigl(F_j(\varphi)\bigr)
$$

for every $\varphi\in C_0$. Equivalently, $F_i$ is the composite $K_{i-1}\circ\cdots\circ K_0$ when $i>0$. The parameters $m$ and $C$ are implicit; the maps $K_j$ are explicit.

## D5. `Formalism.DivisionValues.chainMat`

Let $R$ be an implicit universe-0 type with semiring structure. Let $m$ be an implicit natural number, and let

$$
c:\operatorname{Fin}(m+1)\to \mathbb N
$$

be implicit. For explicit matrices

$$
K_j\in M_{c_{j+1}\times c_j}(R)\qquad (j\in \operatorname{Fin} m),
$$

this defines matrices

$$
A_i\in M_{c_i\times c_0}(R)\qquad (i\in \operatorname{Fin}(m+1))
$$

by recursion. At $i=0$, $A_0$ is the identity matrix of size $c_0$. At a successor index $j+1$,

$$
A_{j+1}=K_j A_j.
$$

Thus $A_i=K_{i-1}\cdots K_0$ for $i>0$. The parameters $R,m,c$ are implicit; the matrices $K_j$ are explicit.

## D6. `Formalism.DivisionValues.minOver`

For an implicit universe-0 type $Ix$ with finite and nonempty instances, and an explicit function $f:Ix\to \mathbb R$, this defines

$$
\operatorname{minOver}(f)=\min_{x\in Ix} f(x),
$$

the minimum of the finite nonempty set of real values of $f$. The type $Ix$ is implicit; $f$ is explicit.

## D7. `Formalism.DivisionValues.FnormRat`

This declaration has no parameters; it defines a proposition. It asserts that for every universe-0 type $K$ with field, number-field, and star-ring structures, every natural number $n$, every family of complex $n\times n$ matrices $X_v=X(v)$ indexed by infinite places $v$ of $K$, every infinite place $v$, and every $x,y\in K^n$, the following three statements hold:

$$
\operatorname{fnorm}\bigl(X_v,\sigma_v(x)\bigr)
=
\operatorname{normAt}(e_n,X,v,x),
$$

$$
\operatorname{fmaj}\bigl(X_v,\sigma_v(x),\sigma_v(y)\bigr)
=
\operatorname{majAt}(e_n,X,v,x,y),
$$

and

$$
\bigl(\operatorname{fnorm}(X_v,\sigma_v(x))^2\bigr)_{\mathbb C}
=
\operatorname{fmaj}\bigl(X_v,\sigma_v(x),\sigma_v(x)\bigr),
$$

where the middle expression is the real number $\operatorname{fnorm}(\cdots)^2$ coerced into $\mathbb C$. Here $e_n$ is the standard basis of $K^n$, and $\sigma_v(x)$ means the vector with entries $\sigma_v(x_i)$.

## D8. `Formalism.DivisionValues.PairCRat`

This declaration has no parameters; it defines a proposition. It asserts that for every universe-0 type $K$ with field and number-field structures, every $a,D:\mathbb N$, every infinite place $v$, every $K$-linear map

$$
B:K^a\to (K^D)^*,
$$

every $\varphi\in K^a$, and every $e\in K^D$,

$$
\operatorname{pairC}\bigl(v,B,\sigma_v(\varphi),\sigma_v(e)\bigr)
=
\sigma_v\bigl(B(\varphi)(e)\bigr).
$$

Here $B(\varphi)$ is a linear functional on $K^D$, evaluated at $e$.

## D9. `Formalism.DivisionValues.OpNormDual`

This declaration has no parameters; it defines a proposition. It asserts that for every universe-0 type $K$ with field, number-field, and star-ring structures, every $a,D:\mathbb N$, and every families

$$
XM_v\in M_a(\mathbb C),\qquad XE_v\in M_D(\mathbb C)
$$

indexed by infinite places $v$, if $\det XM_v$ and $\det XE_v$ are units for every $v$, then for every $K$-linear map

$$
B:K^a\to (K^D)^*,
$$

every infinite place $v$, and every real $c\ge 0$, the following are equivalent:

$$
\operatorname{opNormAt}\bigl(e_a,XM,e_D^*, \operatorname{dualFrame}(XE),v,B\bigr)\le c
$$

and

$$
\forall x\in \mathbb C^a,\ \forall y\in \mathbb C^D,\qquad
\| \operatorname{pairC}(v,B,x,y)\|
\le
c\,\operatorname{fnorm}(XM_v,x)\,\operatorname{fnorm}(XE_v,y).
$$

## D10. `Formalism.DivisionValues.DescendNorm`

This declaration has no parameters; it defines a proposition. It asserts the following. Let $V$ and $Q$ be universe-0 complex inner-product spaces, with $V$ finite-dimensional and with normed additive-group structures. Let

$$
\pi:V\to Q
$$

be a surjective complex-linear map which is isometric on $(\ker \pi)^\perp$:

$$
\forall x\in(\ker \pi)^\perp,\qquad \|\pi x\|=\|x\|.
$$

Then for every complex-linear functional $l:V\to\mathbb C$ which vanishes on $\ker \pi$, there exists a complex-linear functional $l':Q\to\mathbb C$ such that:
1. $l'(\pi x)=l(x)$ for every $x\in V$;
2. any complex-linear $l'':Q\to\mathbb C$ satisfying $l''(\pi x)=l(x)$ for all $x$ is equal to $l'$;
3. for every real $p\ge 0$,

$$
(\forall x\in V,\ \|l x\|\le p\|x\|)
\iff
(\forall y\in Q,\ \|l' y\|\le p\|y\|).
$$

## D11. `Formalism.DivisionValues.QuotMetricRep`

This declaration has no parameters; it defines a proposition. It asserts that for every universe-0 type $K$ with field, number-field, and star-ring structures, every $n,D:\mathbb N$, every matrix $H\in M_n(K)$, and every family $X0_v\in M_n(\mathbb C)$, if for every infinite place $v$

$$
\det(X0_v)\text{ is a unit}
\quad\text{and}\quad
((X0_v)^{-1})^* (X0_v)^{-1}=H^{\sigma_v},
$$

then for every matrix $P\in M_{D\times n}(K)$ whose multiplication map $x\mapsto P x$ is surjective, and every family $XQ_v\in M_D(\mathbb C)$ satisfying `IsQuotMetric P H XQ`, the following holds for every infinite place $v$:
1. for every $x\in\mathbb C^n$,

$$
\operatorname{fnorm}\bigl(XQ_v,P^{\sigma_v}x\bigr)
\le
\operatorname{fnorm}(X0_v,x);
$$

2. for every $y\in\mathbb C^D$, there exists $x\in\mathbb C^n$ such that

$$
P^{\sigma_v}x=y,\qquad
\operatorname{fnorm}(X0_v,x)=\operatorname{fnorm}(XQ_v,y),
$$

and for every $u\in\mathbb C^n$ with $P^{\sigma_v}u=0$,

$$
\operatorname{fmaj}(X0_v,x,u)=0.
$$

## D12. `Formalism.DivisionValues.DescendNormAt`

This declaration has no parameters; it defines a proposition. It asserts that for every universe-0 type $K$ with field, number-field, and star-ring structures, every $a,n,D:\mathbb N$, and every family $XM_v\in M_a(\mathbb C)$, if every $\det XM_v$ is a unit, then for every $H\in M_n(K)$ and $X0_v\in M_n(\mathbb C)$ satisfying

$$
\det(X0_v)\text{ is a unit}
\quad\text{and}\quad
((X0_v)^{-1})^* (X0_v)^{-1}=H^{\sigma_v}
$$

for all infinite places $v$, every matrix $P\in M_{D\times n}(K)$ with surjective multiplication map, and every $XQ$ satisfying `IsQuotMetric P H XQ`, the following holds. For every $K$-linear map

$$
A:K^a\to (K^n)^*
$$

which vanishes on the kernel of $P$, i.e. $A(\varphi)(F)=0$ whenever $P F=0$, there exists a $K$-linear map

$$
A':K^a\to (K^D)^*
$$

such that:
1. $A'(\varphi)(P F)=A(\varphi)(F)$ for every $\varphi\in K^a$ and $F\in K^n$;
2. any $A'':K^a\to (K^D)^*$ satisfying the same identity equals $A'$;
3. for every infinite place $v$,

$$
\operatorname{opNormAt}\bigl(e_a,XM,e_D^*, \operatorname{dualFrame}(XQ),v,A'\bigr)
=
\operatorname{opNormAt}\bigl(e_a,XM,e_n^*, \operatorname{dualFrame}(X0),v,A\bigr);
$$

4.

$$
\operatorname{htMap}\bigl(e_a,XM,e_D^*, \operatorname{dualFrame}(XQ),A'\bigr)
=
\operatorname{htMap}\bigl(e_a,XM,e_n^*, \operatorname{dualFrame}(X0),A\bigr).
$$

## D13. `Formalism.DivisionValues.ChainSpec`

This declaration has no parameters; it defines a proposition, namely the conjunction of two universal statements.

First, for every $m:\mathbb N$, every family $C:\operatorname{Fin}(m+1)\to\mathrm{Type}$ of universe-0 types, every maps $K_j:C_j\to C_{j+1}$ for $j\in\operatorname{Fin} m$, and every $\varphi\in C_0$,

$$
\operatorname{chainFun}(K)_0(\varphi)=\varphi
$$

and for every $j\in\operatorname{Fin} m$,

$$
\operatorname{chainFun}(K)_{j+1}(\varphi)
=
K_j\bigl(\operatorname{chainFun}(K)_j(\varphi)\bigr).
$$

Second, for every universe-0 type $R$ with semiring structure, every $m:\mathbb N$, every $c:\operatorname{Fin}(m+1)\to\mathbb N$, and every matrices $K_j\in M_{c_{j+1}\times c_j}(R)$,

$$
\operatorname{chainMat}(K)_0=1
$$

and for every $j\in\operatorname{Fin} m$,

$$
\operatorname{chainMat}(K)_{j+1}
=
K_j\,\operatorname{chainMat}(K)_j.
$$

## D14. `Formalism.DivisionValues.CompNorm`

This declaration has no parameters; it defines a proposition. It asserts that for every $m:\mathbb N$, every family $C:\operatorname{Fin}(m+1)\to\mathrm{Type}$ of universe-0 types with seminormed additive-group structures on each $C_i$, every maps

$$
K_j:C_j\to C_{j+1}\qquad(j\in\operatorname{Fin} m),
$$

and every real numbers $k_j\ge 0$ for $j\in\operatorname{Fin} m$, if

$$
\|K_j x\|\le k_j\|x\|
$$

for every $j$ and every $x\in C_j$, then for every $\varphi\in C_0$,

$$
\left\|\operatorname{chainFun}(K)_{\operatorname{last}(m)}(\varphi)\right\|
\le
\left(\prod_{j\in\operatorname{Fin} m} k_j\right)\|\varphi\|.
$$

## D15. `Formalism.DivisionValues.CompNormAt`

This declaration has no parameters; it defines a proposition. It asserts that for every universe-0 type $K$ with field, number-field, and star-ring structures, every $m:\mathbb N$, every $c:\operatorname{Fin}(m+1)\to\mathbb N$, and every families

$$
Xc_i(v)\in M_{c_i}(\mathbb C)
$$

indexed by $i\in\operatorname{Fin}(m+1)$ and infinite places $v$, if every determinant $\det Xc_i(v)$ is a unit, then for every matrices

$$
K_j\in M_{c_{j+1}\times c_j}(K)\qquad(j\in\operatorname{Fin} m),
$$

the following two statements hold.

First, for every infinite place $v$,

$$
\begin{aligned}
&\operatorname{opNormAt}\bigl(e_{c_0},Xc_0,e_{c_m},Xc_m,v,
  M_{\operatorname{chainMat}(K)_{\operatorname{last}(m)}}\bigr)\\
&\qquad\le
\prod_{j\in\operatorname{Fin} m}
\operatorname{opNormAt}\bigl(e_{c_j},Xc_j,e_{c_{j+1}},Xc_{j+1},v,M_{K_j}\bigr),
\end{aligned}
$$

where $c_m$ means $c_{\operatorname{last}(m)}$, and $M_A$ denotes multiplication by the matrix $A$.

Second, if $\operatorname{chainMat}(K)_{\operatorname{last}(m)}$ is not the zero matrix, then

$$
\begin{aligned}
&\operatorname{htMap}\bigl(e_{c_0},Xc_0,e_{c_m},Xc_m,
  M_{\operatorname{chainMat}(K)_{\operatorname{last}(m)}}\bigr)\\
&\qquad\le
\sum_{j\in\operatorname{Fin} m}
\operatorname{htMap}\bigl(e_{c_j},Xc_j,e_{c_{j+1}},Xc_{j+1},M_{K_j}\bigr).
\end{aligned}
$$

No dual bases occur in these `opNormAt` and `htMap` expressions.

## D16. `Formalism.DivisionValues.SminLog`

This declaration has no parameters; it defines a proposition. It asserts that for universe-0 types $Ix,J$, with $Ix$ finite and nonempty and $J$ finite, for every real $\kappa>0$ and every function

$$
\lambda:J\to Ix\to\mathbb R
$$

with $\lambda_{j,p}>0$ for all $j,p$, the following four statements hold:
1. $0<\kappa\,\min_{p\in Ix}\prod_{j\in J}\lambda_{j,p}$;
2. for every $p\in Ix$,

$$
\kappa\,\min_{p'\in Ix}\prod_{j\in J}\lambda_{j,p'}
\le
\kappa\prod_{j\in J}\lambda_{j,p};
$$

3. there exists $p\in Ix$ for which equality holds:

$$
\kappa\,\min_{p'\in Ix}\prod_{j\in J}\lambda_{j,p'}
=
\kappa\prod_{j\in J}\lambda_{j,p};
$$

4.

$$
\log\left(\kappa\,\min_{p\in Ix}\prod_{j\in J}\lambda_{j,p}\right)
=
\log\kappa
+
\min_{p\in Ix}\sum_{j\in J}\log\lambda_{j,p}.
$$

## D17. `Formalism.DivisionValues.SminLogMean`

This declaration has no parameters; it defines a proposition. It asserts that for every universe-0 type $K$ with field and number-field structures, every universe-0 types $Ix,J$ with $Ix$ finite and nonempty and $J$ finite, every function $\kappa:\operatorname{Pl}(K)\to\mathbb R$ with $\kappa_v>0$ for all $v$, and every function

$$
\lambda:J\to Ix\to \operatorname{Pl}(K)\to\mathbb R
$$

with $\lambda_{j,p,v}>0$ for all $j,p,v$,

$$
\begin{aligned}
&\frac1{\#\operatorname{Pl}(K)}
\sum_{v}\log\left(\kappa_v\min_{p\in Ix}\prod_{j\in J}\lambda_{j,p,v}\right)\\
&=
\operatorname{meanLog}(\kappa)
+
\frac1{\operatorname{nPl}(K)}
\sum_{v}\min_{p\in Ix}\sum_{j\in J}\log(\lambda_{j,p,v}),
\end{aligned}
$$

where all sums are over infinite places $v$ of $K$.

## D18. `Formalism.DivisionValues.SminMono`

This declaration has no parameters; it defines a proposition. It asserts that for universe-0 types $Ix,J$, with $Ix$ finite and nonempty and $J$ finite, and functions

$$
\lambda^L,\lambda:J\to Ix\to\mathbb R,
$$

if $\lambda^L_{j,p}>0$ for all $j,p$ and $\lambda^L_{j,p}\le \lambda_{j,p}$ for all $j,p$, then

$$
\min_{p\in Ix}\sum_{j\in J}\log(\lambda^L_{j,p})
\le
\min_{p\in Ix}\sum_{j\in J}\log(\lambda_{j,p}).
$$

## D19. `Formalism.DivisionValues.SpecOfNorm`

This declaration has no parameters; it defines a proposition. It asserts that for universe-0 complex inner-product spaces $Q,E$, every complex-linear map

$$
\Phi:Q\to E,
$$

every universe-0 type $Ix$ with a finite instance, and every family of complex subspaces $Q_p\subseteq Q$ indexed by $p\in Ix$, if

$$
\bigvee_{p\in Ix} Q_p = \top
$$

and the subspaces are pairwise orthogonal, i.e. for $p\ne q$, $x\in Q_p$, $y\in Q_q$,

$$
\langle x,y\rangle_{\mathbb C}=0,
$$

then for every function $s:Ix\to\mathbb R$, if for every choice of $f_p\in Q_p$,

$$
\left\|\Phi\left(\sum_{p\in Ix} f_p\right)\right\|^2
=
\sum_{p\in Ix} s_p\,\|f_p\|^2,
$$

then for every $p\in Ix$, every $x\in Q_p$, and every $y\in Q$,

$$
\langle \Phi x,\Phi y\rangle_{\mathbb C}
=
(s_p)_{\mathbb C}\,\langle x,y\rangle_{\mathbb C},
$$

where $s_p$ is regarded as a complex scalar.

## D20. `Formalism.DivisionValues.PairingDefined`

This declaration has no parameters; it defines a proposition. It asserts that for every universe-0 type $K$ with field structure, every $a,n,D:\mathbb N$, every matrix $P\in M_{D\times n}(K)$ whose multiplication map is surjective, every $D\times D$ matrix $\iota$ over $K$ with unit determinant, and every $K$-linear map

$$
A:K^a\to (K^n)^*,
$$

the following two statements hold.

First,

$$
\bigl(\forall \varphi,F,\ P F=0\Rightarrow A(\varphi)(F)=0\bigr)
\iff
\exists B:K^a\to (K^D)^*,\ 
\forall \varphi,F,\ 
B(\varphi)(\iota(PF))=A(\varphi)(F).
$$

Second, for any two $K$-linear maps $B,B':K^a\to (K^D)^*$, if both satisfy

$$
B(\varphi)(\iota(PF))=A(\varphi)(F)
\quad\text{and}\quad
B'(\varphi)(\iota(PF))=A(\varphi)(F)
$$

for all $\varphi,F$, then $B=B'$.

## D21. `Formalism.DivisionValues.HeightBoundConstant`

This declaration has no parameters; it defines a proposition. It asserts the following statement.

Let $K$ be a universe-0 type with field, number-field, and star-ring structures. Let $n,D,m:\mathbb N$, let $c:\operatorname{Fin}(m+1)\to\mathbb N$, and let

$$
Xc_i(v)\in M_{c_i}(\mathbb C)
$$

for $i\in\operatorname{Fin}(m+1)$ and infinite places $v$. Assume every determinant $\det Xc_i(v)$ is a unit. Let

$$
K_j\in M_{c_{j+1}\times c_j}(K)\qquad(j\in\operatorname{Fin} m).
$$

Let $H\in M_n(K)$ and $X0_v\in M_n(\mathbb C)$ be such that for every infinite place $v$,

$$
\det(X0_v)\text{ is a unit}
\quad\text{and}\quad
((X0_v)^{-1})^* (X0_v)^{-1}=H^{\sigma_v}.
$$

Let $P\in M_{D\times n}(K)$ have surjective multiplication map. Let $XQ_v\in M_D(\mathbb C)$ satisfy `IsQuotMetric P H XQ`. Let $XE_v\in M_D(\mathbb C)$ have unit determinant for every $v$. Let $\iota\in M_D(K)$ have unit determinant.

Let $Ix,J$ be universe-0 types, with $Ix$ finite and nonempty and $J$ finite. Let $Q_p\subseteq K^D$ be subspaces indexed by $p\in Ix$, and assume

$$
\bigvee_{p\in Ix} Q_p = \top.
$$

Let

$$
\kappa:\operatorname{Pl}(K)\to\mathbb R,
\qquad
\lambda,\lambda^L:J\to Ix\to \operatorname{Pl}(K)\to\mathbb R.
$$

Assume:
- $\kappa_v>0$ for every $v$;
- $\lambda^L_{j,p,v}>0$ for every $j,p,v$;
- $\lambda^L_{j,p,v}\le \lambda_{j,p,v}$ for every $j,p,v$;
- for every $v,p$, every $x\in Q_p$, and every $y\in K^D$,

$$
\operatorname{majAt}(e_D,XE_v,v,\iota x,\iota y)
=
(\kappa_v\prod_{j\in J}\lambda_{j,p,v})_{\mathbb C}\,
\operatorname{majAt}(e_D,XQ_v,v,x,y).
$$

Let

$$
Pt:K^{c_{\operatorname{last}(m)}}\to (K^n)^*,
\qquad
B:K^{c_0}\to (K^D)^*
$$

satisfy

$$
B(\varphi)(\iota(PF))=Pt(A_m\varphi)(F)
$$

for all $\varphi\in K^{c_0}$ and $F\in K^n$, where

$$
A_m=\operatorname{chainMat}(K)_{\operatorname{last}(m)}.
$$

Assume $B\ne 0$.

Let

$$
pU:\operatorname{Pl}(K)\to\mathbb R,
\qquad
kU:\operatorname{Fin} m\to \operatorname{Pl}(K)\to\mathbb R.
$$

Assume:

$$
\operatorname{opNormAt}\bigl(e_{c_{\operatorname{last}(m)}},Xc_{\operatorname{last}(m)},
e_n^*,\operatorname{dualFrame}(X0),v,Pt\bigr)
\le pU_v
$$

for every $v$, and

$$
\operatorname{opNormAt}\bigl(e_{c_j},Xc_j,e_{c_{j+1}},Xc_{j+1},v,M_{K_j}\bigr)
\le kU_{j,v}
$$

for every $j\in\operatorname{Fin} m$ and every $v$.

Then the following conjunction holds. First, for every infinite place $v$,

$$
\begin{aligned}
&\log\left(
\operatorname{opNormAt}\bigl(e_{c_0},Xc_0,e_D^*,
\operatorname{dualFrame}(XE),v,B\bigr)^2
\right)\\
&\qquad\le
\log(pU_v^2)
+
\sum_{j\in\operatorname{Fin} m}\log(kU_{j,v}^2)
-
\log(\kappa_v)
-
\min_{p\in Ix}\sum_{j\in\operatorname{Fin} m}\log(\lambda^L_{j,p,v}).
\end{aligned}
$$

Second,

$$
\begin{aligned}
&\operatorname{htMap}\bigl(e_{c_0},Xc_0,e_D^*,
\operatorname{dualFrame}(XE),B\bigr)\\
&\qquad\le
\frac1{\operatorname{nPl}(K)}
\sum_v\left(
\log(pU_v^2)
+
\sum_{j\in\operatorname{Fin} m}\log(kU_{j,v}^2)
\right)\\
&\qquad\qquad
-
\frac1{\operatorname{nPl}(K)}
\sum_v
\min_{p\in Ix}\sum_{j\in\operatorname{Fin} m}\log(\lambda^L_{j,p,v})
-
\operatorname{meanLog}(\kappa).
\end{aligned}
$$

## D22. `Formalism.DivisionValues.HeightBoundExactNorms`

This declaration has no parameters; it defines a proposition. It asserts the following statement.

Let $K$ be a universe-0 type with field, number-field, and star-ring structures. Let $n,D,m:\mathbb N$, let $c:\operatorname{Fin}(m+1)\to\mathbb N$, and let

$$
Xc_i(v)\in M_{c_i}(\mathbb C)
$$

for $i\in\operatorname{Fin}(m+1)$ and infinite places $v$. Assume every determinant $\det Xc_i(v)$ is a unit. Let

$$
K_j\in M_{c_{j+1}\times c_j}(K)\qquad(j\in\operatorname{Fin} m).
$$

Let $H\in M_n(K)$ and $X0_v\in M_n(\mathbb C)$ be such that for every infinite place $v$,

$$
\det(X0_v)\text{ is a unit}
\quad\text{and}\quad
((X0_v)^{-1})^* (X0_v)^{-1}=H^{\sigma_v}.
$$

Let $P\in M_{D\times n}(K)$ have surjective multiplication map. Let $XQ_v\in M_D(\mathbb C)$ satisfy `IsQuotMetric P H XQ`. Let $XE_v\in M_D(\mathbb C)$ have unit determinant for every $v$. Let $\iota\in M_D(K)$ have unit determinant.

Let $Ix,J$ be universe-0 types, with $Ix$ finite and nonempty and $J$ finite. Let $Q_p\subseteq K^D$ be subspaces indexed by $p\in Ix$, and assume

$$
\bigvee_{p\in Ix} Q_p = \top.
$$

Let

$$
\kappa:\operatorname{Pl}(K)\to\mathbb R,
\qquad
\lambda:J\to Ix\to \operatorname{Pl}(K)\to\mathbb R.
$$

Assume $\kappa_v>0$ for every $v$, and $\lambda_{j,p,v}>0$ for every $j,p,v$. Assume also that for every $v,p$, every $x\in Q_p$, and every $y\in K^D$,

$$
\operatorname{majAt}(e_D,XE_v,v,\iota x,\iota y)
=
(\kappa_v\prod_{j\in J}\lambda_{j,p,v})_{\mathbb C}\,
\operatorname{majAt}(e_D,XQ_v,v,x,y).
$$

Let

$$
Pt:K^{c_{\operatorname{last}(m)}}\to (K^n)^*,
\qquad
B:K^{c_0}\to (K^D)^*
$$

satisfy

$$
B(\varphi)(\iota(PF))=Pt(A_m\varphi)(F)
$$

for all $\varphi\in K^{c_0}$ and $F\in K^n$, where

$$
A_m=\operatorname{chainMat}(K)_{\operatorname{last}(m)}.
$$

Assume $B\ne 0$. Then

$$
\begin{aligned}
&\operatorname{htMap}\bigl(e_{c_0},Xc_0,e_D^*,
\operatorname{dualFrame}(XE),B\bigr)\\
&\qquad\le
\operatorname{htMap}\bigl(e_{c_{\operatorname{last}(m)}},
Xc_{\operatorname{last}(m)},e_n^*,
\operatorname{dualFrame}(X0),Pt\bigr)\\
&\qquad\qquad
+
\sum_{j\in\operatorname{Fin} m}
\operatorname{htMap}\bigl(e_{c_j},Xc_j,e_{c_{j+1}},Xc_{j+1},M_{K_j}\bigr)\\
&\qquad\qquad
-
\frac1{\operatorname{nPl}(K)}
\sum_v
\min_{p\in Ix}\sum_{j\in\operatorname{Fin} m}\log(\lambda_{j,p,v})
-
\operatorname{meanLog}(\kappa).
\end{aligned}
$$
