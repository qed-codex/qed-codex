---
module: "src/Formalism/GradedWeylDivisibility/StatementD.lean"
declarations: ["Formalism.GradedWeylDivisibility.ssIdx", "Formalism.GradedWeylDivisibility.rowWt", "Formalism.GradedWeylDivisibility.IsWeightBasis", "Formalism.GradedWeylDivisibility.SSIdxFinite", "Formalism.GradedWeylDivisibility.RowActDiagWeight", "Formalism.GradedWeylDivisibility.RowActMul", "Formalism.GradedWeylDivisibility.NablaLKBasis", "Formalism.GradedWeylDivisibility.blockEmb", "Formalism.GradedWeylDivisibility.tensorLat", "Formalism.GradedWeylDivisibility.blockAct", "Formalism.GradedWeylDivisibility.BlockActTensor"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d2b36c15699d2ef63ca3b73f0db09fefb6f7a49144e8e3258c84b60af0ae7dc6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 11, "verified": 11, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.GradedWeylDivisibility`, with `MvPolynomial` opened. For a commutative ring $R$ and natural numbers $k,n$, write

$$
P(R,k,n)
$$

for the polynomial ring over $R$ in variables $\mathrm{Fin}(k)\times \mathrm{Fin}(n)$. Write

$$
E(k,n)
$$

for the type of finitely supported functions $\mathrm{Fin}(k)\times \mathrm{Fin}(n)\to \mathbb N$, i.e. exponent vectors. All declarations are noncomputable. I refer to previously defined objects such as `rowW`, `rowDeg`, `dualWeyl`, `rowAct`, `colLex`, `Interlaced`, `shapeDeg`, and `bideterminant` without redefining them.

Several declarations use universe-polymorphic types, denoted $Type^*$. Some proposition-valued definitions quantify over types written $Type$, meaning Lean’s universe $0$; this is noted explicitly. In each section, I state which parameters are explicit and which are implicit.

---

## D1. `Formalism.GradedWeylDivisibility.ssIdx`

Explicit parameters: natural numbers $k,n$, and a weight function $\nu:\mathrm{Fin}(n)\to\mathbb N$.

The definition `ssIdx k n ν` is the subset of $E(k,n)$ consisting of all exponent vectors $m$ such that:

1. `Interlaced m` holds;
2. for every $t:\mathrm{Fin}(n)$,

$$
\sum_{a:\mathrm{Fin}(k)} m(a,t)=\nu(t).
$$

---

## D2. `Formalism.GradedWeylDivisibility.rowWt`

Implicit parameters: $k,n:\mathbb N$. Explicit parameter: $m:E(k,n)$.

The definition `rowWt m` is the function $\mathrm{Fin}(k)\to\mathbb N$ given by

$$
(\texttt{rowWt }m)(a)=\texttt{rowDeg }m\,a
=\sum_{s:\mathrm{Fin}(n)}m(a,s).
$$

Thus it records the row sums of the exponent vector $m$.

---

## D3. `Formalism.GradedWeylDivisibility.IsWeightBasis`

Explicit parameters: a universe-polymorphic type $R$ with implicit `CommRing R`, natural numbers $k,n$, a weight $\nu:\mathrm{Fin}(n)\to\mathbb N$, a universe-polymorphic index type $\iota$ (implicit), a family

$$
b:\iota\to P(R,k,n),
$$

and a family

$$
\mu:\iota\to(\mathrm{Fin}(k)\to\mathbb N).
$$

Here $R$ and $\iota$ are universe-polymorphic; $k,n,\nu,b,\mu$ are explicit.

The definition `IsWeightBasis R k n ν b μ` is the proposition consisting of:

1. the family $b$ is $R$-linearly independent;
2. the $R$-span of the range of $b$ equals `dualWeyl R k n ν`;
3. for every $i:\iota$, the polynomial $b_i$ is weighted homogeneous for the weight map `rowW k n` with weight $\mu_i$.

---

## D4. `Formalism.GradedWeylDivisibility.nablaL`

Explicit parameters: universe-polymorphic types $R,K$, natural numbers $k,n$, a weight $\nu:\mathrm{Fin}(n)\to\mathbb N$, and a matrix

$$
g:\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),K).
$$

Implicit assumptions: `CommRing R`, `Field K`, and `Algebra R K`.

The definition `nablaL R K k n ν g` is an $R$-submodule of $P(K,k,n)$. A polynomial $F$ over $K$ belongs to it exactly when

$$
\texttt{rowAct}_K(g)(F)
$$

lies in the image, under coefficient extension $R\to K$, of `dualWeyl R k n ν`. No invertibility of $g$ is assumed.

---

## D5. `Formalism.GradedWeylDivisibility.SSBasis`

`SSBasis` is a proposition. For every explicit $R$ in Lean’s `Type` (universe $0$) with implicit `CommRing R` and `IsDomain R`, for every explicit $k,n:\mathbb N$ and $\nu:\mathrm{Fin}(n)\to\mathbb N$, there exists a family

$$
b:\texttt{ssIdx }k\,n\,\nu\to P(R,k,n)
$$

such that:

1. `IsWeightBasis R k n ν b` holds, where the weight attached to an element $m$ of `ssIdx k n ν` is `rowWt` of its underlying exponent vector;
2. for every $m:\texttt{ssIdx }k\,n\,\nu$:
   - the degree of $b_m$ with respect to `colLex k n` equals the underlying exponent vector of $m$;
   - the leading coefficient of $b_m$ with respect to `colLex k n` equals $1$;
   - there exist $K_0:\mathbb N$, a block-size function $sz:\mathrm{Fin}(K_0)\to\mathbb N$, a proof $hsz$ that $sz(i)\le n$ for all $i$, and maps
     

$$
I_i:\mathrm{Fin}(sz(i))\to\mathrm{Fin}(k)
$$

     such that `shapeDeg sz = ν`, each $I_i$ is strictly monotone, and
     

$$
b_m=\texttt{bideterminant }R\,sz\,hsz\,I.
$$

---

## D6. `Formalism.GradedWeylDivisibility.SSIdxFinite`

`SSIdxFinite` is the proposition:

For every $k,n:\mathbb N$ and every $\nu:\mathrm{Fin}(n)\to\mathbb N$, the set `ssIdx k n ν` is finite.

---

## D7. `Formalism.GradedWeylDivisibility.RowActDiagWeight`

`RowActDiagWeight` is the proposition:

For every explicit $R$ in Lean’s `Type` (universe $0$) with implicit `CommRing R`, for every explicit $k,n:\mathbb N$, $t:\mathrm{Fin}(k)\to R$, $\mu:\mathrm{Fin}(k)\to\mathbb N$, and $f\in P(R,k,n)$, if $f$ is weighted homogeneous for `rowW k n` with weight $\mu$, then

$$
\texttt{rowAct}_R(\operatorname{diag}(t))(f)
=
\left(\prod_{a:\mathrm{Fin}(k)}t(a)^{\mu(a)}\right)\cdot f.
$$

---

## D8. `Formalism.GradedWeylDivisibility.RowActMul`

`RowActMul` is the proposition:

For every explicit $R$ in Lean’s `Type` (universe $0$) with implicit `CommRing R`, for every explicit $k,n:\mathbb N$ and matrices

$$
g,h:\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),R),
$$

one has

$$
\texttt{rowAct}_R(g)\circ\texttt{rowAct}_R(h)
=
\texttt{rowAct}_R(h\cdot g).
$$

The composition applies first `rowAct R h`, then `rowAct R g`.

---

## D9. `Formalism.GradedWeylDivisibility.NablaLBasis`

`NablaLBasis` is the proposition:

For every explicit $R,K$ in Lean’s `Type` (universe $0$), with implicit `CommRing R`, `IsDomain R`, `Field K`, and `Algebra R K`, if the algebra map $R\to K$ is injective, then for every explicit $k,n:\mathbb N$, $\nu:\mathrm{Fin}(n)\to\mathbb N$, an implicit index type $\iota$, explicit families

$$
b:\iota\to P(R,k,n),\qquad
\mu:\iota\to(\mathrm{Fin}(k)\to\mathbb N),
$$

and every matrix

$$
g:\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),K)
$$

with $\det(g)$ a unit, if `IsWeightBasis R k n ν b μ` holds, then the family

$$
i\mapsto
\texttt{rowAct}_K(g^{-1})\bigl(\mathrm{map}_{R\to K}(b_i)\bigr)
$$

is $R$-linearly independent, and its $R$-span equals

$$
\texttt{nablaL }R\,K\,k\,n\,\nu\,g.
$$

Here $\mathrm{map}_{R\to K}$ denotes coefficient extension along the algebra map.

---

## D10. `Formalism.GradedWeylDivisibility.NablaLKBasis`

`NablaLKBasis` is the proposition:

Under the same hypotheses as `NablaLBasis`—namely $R,K$ in Lean’s `Type` (universe $0$), implicit `CommRing R`, `IsDomain R`, `Field K`, `Algebra R K`, injectivity of the algebra map $R\to K$, explicit $k,n,\nu$, an implicit index type $\iota$, explicit $b,\mu$, and `IsWeightBasis R k n ν b μ`—for every matrix

$$
g:\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),K)
$$

with $\det(g)$ a unit, the family

$$
i\mapsto
\texttt{rowAct}_K(g^{-1})\bigl(\mathrm{map}_{R\to K}(b_i)\bigr)
$$

is $K$-linearly independent, and its $K$-span equals

$$
\texttt{dualWeyl }K\,k\,n\,\nu.
$$

---

## D11. `Formalism.GradedWeylDivisibility.NablaLDiag`

`NablaLDiag` is the proposition:

For every explicit $R,K$ in Lean’s `Type` (universe $0$), with implicit `CommRing R`, `IsDomain R`, `Field K`, `Algebra R K`, if the algebra map $R\to K$ is injective, then for every explicit $k,n,\nu$, implicit index type $\iota$, explicit $b,\mu$, and `IsWeightBasis R k n ν b μ`, for every matrix

$$
g:\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),K)
$$

and every $t:\mathrm{Fin}(k)\to K$, if $\det(g)$ is a unit and $t(a)\neq0$ for all $a$, then the family

$$
i\mapsto
\left(\prod_{a:\mathrm{Fin}(k)}t(a)^{\mu_i(a)}\right)^{-1}
\cdot
\texttt{rowAct}_K(g^{-1})\bigl(\mathrm{map}_{R\to K}(b_i)\bigr)
$$

is $R$-linearly independent, and its $R$-span equals

$$
\texttt{nablaL }R\,K\,k\,n\,\nu\,
\bigl(g\cdot \operatorname{diag}(t)\bigr).
$$

---

## D12. `Formalism.GradedWeylDivisibility.NablaLTwist`

`NablaLTwist` is the proposition:

For every explicit $R,K$ in Lean’s `Type` (universe $0$), with implicit `CommRing R`, `Field K`, and `Algebra R K`, for every ring equivalences $\varphi:K\simeq K$ and $\psi:R\simeq R$, if

$$
\varphi(\mathrm{algebraMap}(x))=\mathrm{algebraMap}(\psi(x))
$$

for every $x:R$, then for every explicit $k,n:\mathbb N$, $\nu:\mathrm{Fin}(n)\to\mathbb N$, matrix

$$
g:\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),K),
$$

and polynomial $F\in P(K,k,n)$, one has

$$
F\in\texttt{nablaL }R\,K\,k\,n\,\nu\,g
$$

if and only if

$$
\mathrm{map}_{\varphi}(F)\in
\texttt{nablaL }R\,K\,k\,n\,\nu\,\bigl(\varphi(g)\bigr).
$$

Here $\mathrm{map}_{\varphi}$ applies $\varphi$ to coefficients, and $\varphi(g)$ applies $\varphi$ entrywise to $g$.

---

## D13. `Formalism.GradedWeylDivisibility.NablaLLe`

`NablaLLe` is the proposition:

For every explicit $R,K$ in Lean’s `Type` (universe $0$), with implicit `CommRing R`, `Field K`, and `Algebra R K`, for every explicit $k,n:\mathbb N$, $\nu:\mathrm{Fin}(n)\to\mathbb N$, and matrix

$$
g:\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),K),
$$

if $\det(g)$ is a unit, then every $F\in P(K,k,n)$ satisfying

$$
F\in\texttt{nablaL }R\,K\,k\,n\,\nu\,g
$$

also satisfies

$$
F\in\texttt{dualWeyl }K\,k\,n\,\nu.
$$

---

## D14. `Formalism.GradedWeylDivisibility.dualLat`

Explicit parameters: universe-polymorphic types $R,K$, with implicit `CommRing R`, `Field K`, and `Algebra R K`; an implicit universe-polymorphic type $V$ with implicit `AddCommGroup V`, `Module K V`, `Module R V`, and `IsScalarTower R K V`; and an explicit $R$-submodule

$$
M:\mathrm{Submodule}_R(V).
$$

The result `dualLat R K M` is an $R$-submodule of the $K$-linear dual of $V$.

Its carrier consists of all $K$-linear functionals $\varphi:V\to K$ such that for every $v\in M$, the value $\varphi(v)$ lies in the range of the algebra map $R\to K$.

The submodule structure is defined pointwise:

1. Addition: if $\varphi(v)=\mathrm{algebraMap}(a)$ and $\psi(v)=\mathrm{algebraMap}(b)$, then $(\varphi+\psi)(v)=\mathrm{algebraMap}(a+b)$.
2. Zero: the zero functional takes values in the range of the algebra map.
3. Scalar multiplication: if $c:R$ and $\varphi(v)=\mathrm{algebraMap}(a)$, then $(c\cdot\varphi)(v)=c\cdot\varphi(v)=\mathrm{algebraMap}(ca)$.

---

## D15. `Formalism.GradedWeylDivisibility.DualLatBasis`

`DualLatBasis` is the proposition:

For every explicit $R,K$ in Lean’s `Type` (universe $0$), with implicit `CommRing R`, `IsDomain R`, `Field K`, and `Algebra R K`, if the algebra map $R\to K$ is injective, then for every explicit $V$ in Lean’s `Type` (universe $0$) with implicit

$$
\texttt{AddCommGroup }V,\quad
\texttt{Module }K\,V,\quad
\texttt{Module }R\,V,\quad
\texttt{IsScalarTower }R\,K\,V,
$$

for every implicit index type $\iota$ in Lean’s `Type` (universe $0$) with implicit `Fintype ι` and `DecidableEq ι`, and for every explicit $K$-basis

$$
b:\texttt{Module.Basis }\iota\,K\,V,
$$

the family of dual-basis elements $i\mapsto b.\mathrm{dualBasis}(i)$ is $R$-linearly independent, and

$$
\texttt{dualLat }R\,K
\bigl(\operatorname{span}_R(\operatorname{range}b)\bigr)
=
\operatorname{span}_R\bigl(\operatorname{range}(i\mapsto b.\mathrm{dualBasis}(i))\bigr).
$$

---

## D16. `Formalism.GradedWeylDivisibility.blockEmb`

Explicit parameter: a universe-polymorphic commutative ring $K$ with `CommRing K`; implicit universe-polymorphic type $S$; implicit $k,n:\mathbb N$; explicit $s:S$.

The definition `blockEmb K s` is the $K$-algebra homomorphism

$$
P(K,k,n)\longrightarrow P(K,S\times(\mathrm{Fin}(k)\times\mathrm{Fin}(n)))
$$

induced by variable renaming

$$
X_v\mapsto X_{(s,v)}.
$$

Coefficients are unchanged. No finiteness assumption on $S$ is required.

---

## D17. `Formalism.GradedWeylDivisibility.tensorLat`

Explicit parameters: universe-polymorphic commutative rings $R,K$ with implicit `Algebra R K`; an implicit universe-polymorphic type $S$ with implicit `Fintype S`; implicit $k,n:\mathbb N$; and an explicit family

$$
M:S\to \mathrm{Submodule}_R(P(K,k,n)).
$$

The result `tensorLat R K M` is the $R$-submodule of

$$
P(K,S\times(\mathrm{Fin}(k)\times\mathrm{Fin}(n)))
$$

spanned over $R$ by all products

$$
\prod_{s:S}\texttt{blockEmb}_K(s)(F_s),
$$

where $F_s\in M_s$ for every $s:S$. The product is finite because $S$ has a `Fintype` instance.

---

## D18. `Formalism.GradedWeylDivisibility.TensorBasis`

`TensorBasis` is the proposition:

For every explicit $R,K$ in Lean’s `Type` (universe $0$), with implicit `CommRing R`, `IsDomain R`, `Field K`, `Algebra R K`, and `IsFractionRing R K`, for every explicit $S$ in Lean’s `Type` (universe $0$) with implicit `Fintype S` and `DecidableEq S`, for every explicit $k,n:\mathbb N$, every explicit dependent family of index types

$$
\iota:S\to\texttt{Type},
$$

every explicit family

$$
M:S\to\mathrm{Submodule}_R(P(K,k,n)),
$$

and every explicit family

$$
b_s:\iota_s\to P(K,k,n)\qquad(s:S),
$$

if for every $s:S$ the family $b_s$ is $R$-linearly independent and its $R$-span equals $M_s$, then the family indexed by dependent functions $i:\prod_{s:S}\iota_s$, given by

$$
i\mapsto\prod_{s:S}\texttt{blockEmb}_K(s)(b_s(i_s)),
$$

is $R$-linearly independent, and its $R$-span equals

$$
\texttt{tensorLat }R\,K\,M.
$$

---

## D19. `Formalism.GradedWeylDivisibility.blockAct`

Explicit parameter: a universe-polymorphic commutative ring $K$ with `CommRing K`; implicit universe-polymorphic type $S$; implicit $k,n:\mathbb N$; explicit family of matrices

$$
g:S\to\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),K).
$$

The definition `blockAct K g` is the $K$-algebra homomorphism on

$$
P(K,S\times(\mathrm{Fin}(k)\times\mathrm{Fin}(n)))
$$

defined on variables by

$$
X_{(s,(a,t))}
\mapsto
\sum_{b:\mathrm{Fin}(k)}g(s)(a,b)\,X_{(s,(b,t))}.
$$

Coefficients are unchanged.

---

## D20. `Formalism.GradedWeylDivisibility.BlockActTensor`

`BlockActTensor` is the proposition:

For every explicit $R,K$ in Lean’s `Type` (universe $0$), with implicit `CommRing R`, `CommRing K`, and `Algebra R K`, for every explicit $S$ in Lean’s `Type` (universe $0$) with implicit `Fintype S`, for every explicit $k,n:\mathbb N$, and every explicit family of matrices

$$
g:S\to\mathrm{Matrix}(\mathrm{Fin}(k),\mathrm{Fin}(k),K),
$$

the following two statements hold:

1. For every $s:S$ and every $F\in P(K,k,n)$,

$$
\texttt{blockAct}_K(g)(\texttt{blockEmb}_K(s)(F))
=
\texttt{blockEmb}_K(s)\bigl(\texttt{rowAct}_K(g_s)(F)\bigr).
$$

2. For all families of $R$-submodules

$$
M,M':S\to\mathrm{Submodule}_R(P(K,k,n)),
$$

if for every $s:S$ and every $F\in M_s$ one has

$$
\texttt{rowAct}_K(g_s)(F)\in M'_s,
$$

then for every $P\in\texttt{tensorLat }R\,K\,M$,

$$
\texttt{blockAct}_K(g)(P)\in\texttt{tensorLat }R\,K\,M'.
$$

---

## D21. `Formalism.GradedWeylDivisibility.nablaLTw`

Explicit parameters: universe-polymorphic types $R,K$, with implicit `CommRing R`, `Field K`, and `Algebra R K`; explicit $m:\mathbb N$; explicit

$$
\lambda:\mathrm{Fin}(m+1)\to\mathbb Z;
$$

and explicit matrix

$$
g:\mathrm{Matrix}(\mathrm{Fin}(m+1),\mathrm{Fin}(m+1),K).
$$

The definition `nablaLTw R K m λ g` is an $R$-submodule of

$$
P(K,m+1,m+1).
$$

It is the image, under the $R$-linear map obtained by restricting to $R$-scalars the $K$-linear map “multiplication by

$$
\det(g)^{-\lambda(\mathrm{last})}
$$

(an integer power)”, of

$$
\texttt{nablaL }R\,K\,(m+1)\,(m+1)\,
\bigl(t\mapsto(\lambda(t)-\lambda(\mathrm{last})).\mathrm{toNat}\bigr)\,g.
$$

Here $\mathrm{last}=\mathrm{Fin.last}(m)$ is the last element of $\mathrm{Fin}(m+1)$, and integer subtraction followed by `toNat` gives the nonnegative part.

---

## D22. `Formalism.GradedWeylDivisibility.NablaLTwMem`

`NablaLTwMem` is the proposition:

For every explicit $R,K$ in Lean’s `Type` (universe $0$), with implicit `CommRing R`, `Field K`, and `Algebra R K`, for every explicit $m:\mathbb N$, $\lambda:\mathrm{Fin}(m+1)\to\mathbb Z$, and matrix

$$
g:\mathrm{Matrix}(\mathrm{Fin}(m+1),\mathrm{Fin}(m+1),K),
$$

if $\det(g)$ is a unit, then for every $F\in P(K,m+1,m+1)$,

$$
F\in\texttt{nablaLTw }R\,K\,m\,\lambda\,g
$$

if and only if

$$
\det(g)^{\lambda(\mathrm{last})}
\cdot
\texttt{rowAct}_K(g)(F)
$$

belongs to the image, under coefficient extension $R\to K$, of

$$
\texttt{dualWeyl }R\,(m+1)\,(m+1)\,
\bigl(t\mapsto(\lambda(t)-\lambda(\mathrm{last})).\mathrm{toNat}\bigr).
$$

Here $\mathrm{last}=\mathrm{Fin.last}(m)$, and the scalar power is the integer power in $K$.
