---
module: "src/Formalism/SatakeDualWeyl/Statement.lean"
declarations: ["Formalism.UG.cT", "Formalism.UG.hform", "Formalism.UG.cT_one", "Formalism.UG.blockDiag", "Formalism.UG.swapR", "Formalism.UG.stabAt", "Formalism.UG.IsCommensurated", "Formalism.UG.diagJ", "Formalism.UG.IsNeat"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8c9ed27cf74dc7330a30bd63beae8438384e27f686627d803580c64e1b5b49bc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 113, "undecided": 85, "verified": 9, "wrong": 19}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.UG`. All explicitly quantified types are in universe `Type` (type level 0); no higher-universe assumptions occur. Rings are commutative rings, fields are fields, and whenever an index type is finite and decidable, the declaration assumes `Fintype` and `DecidableEq`. The symbol $\mathbb C$ denotes the complex numbers, and complex conjugation is the ring endomorphism of $\mathbb C$. For a number field $F$, $\mathcal O_F$ denotes its ring of integers, $A_f=\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$ denotes the finite adele ring, and $v$ ranges over height-one primes of $\mathcal O_F$, with $F_v$ the $v$-adic completion and $\mathcal O_v$ its valuation ring. Polynomials are multivariate polynomials over the given coefficient ring, tensor powers are over the coefficient ring, and $\operatorname{Dual}_O(V)$ is the $O$-linear dual. The notation $GL_n(R)$ denotes the general linear group of invertible $n\times n$ matrices over $R$. In the sections below, all parameters mentioned as “given” before a colon are implicit context unless stated to be explicit arguments; the explicit arguments are those displayed in the mathematical definition. All definitions are noncomputable.

## D1. `Formalism.UG.cT`

Let $A$ be a commutative ring and $\sigma:A\to A$ a ring endomorphism. For arbitrary types $m,p$ and a matrix $M$ of size $m\times p$ over $A$, $cT(\sigma,M)$ is the $p\times m$ matrix whose $(j,i)$-entry is $\sigma(M_{i,j})$. Thus it is the transpose of the entrywise image of $M$ under $\sigma$. The explicit arguments are $\sigma$ and $M$; $A,m,p$ are implicit context.

## D2. `Formalism.UG.IsHerm`

Let $A$ be a commutative ring, $n$ a finite decidable type, $\sigma:A\to A$ a ring endomorphism, and $J$ an $n\times n$ matrix over $A$. The proposition $\mathrm{IsHerm}(\sigma,J)$ says

$$
cT(\sigma,J)=J.
$$

The explicit arguments are $\sigma$ and $J$.

## D3. `Formalism.UG.hform`

With $A,n,\sigma,J$ as above and vectors $x,y:n\to A$, define

$$
\operatorname{hform}(\sigma,J,x,y)
=
\sum_{i:n}\sum_{j:n}\sigma(x_i)\,J_{i,j}\,y_j.
$$

The explicit arguments are $\sigma,J,x,y$.

## D4. `Formalism.UG.cT_mul`

Let $A$ be a commutative ring, $\sigma:A\to A$ a ring endomorphism, $p$ a finite type, $m,q$ arbitrary types, $M$ an $m\times p$ matrix over $A$, and $N$ a $p\times q$ matrix over $A$. Then

$$
cT(\sigma,MN)=cT(\sigma,N)\,cT(\sigma,M).
$$

The proof unfolds $cT$, uses that entrywise application of a ring homomorphism preserves matrix multiplication, and then uses that transposition reverses the order of a product.

## D5. `Formalism.UG.cT_one`

Let $A$ be a commutative ring, $n$ finite with decidable equality, and $\sigma:A\to A$ a ring endomorphism. Then

$$
cT(\sigma,\mathbf 1_n)=\mathbf 1_n.
$$

The proof unfolds $cT$, uses that entrywise application of $\sigma$ sends the identity matrix to the identity matrix (using preservation of $0$ and $1$), and then uses that transposition fixes the identity matrix.

## D6. `Formalism.UG.UJ`

Let $A$ be a commutative ring, $n$ finite decidable, $\sigma:A\to A$ a ring endomorphism, and $J$ an $n\times n$ matrix over $A$. Then $UJ(\sigma,J)$ is the subgroup of $GL_n(A)$ consisting of those $g$ whose underlying matrix satisfies

$$
cT(\sigma,g)\,J\,g=J.
$$

The explicit arguments are $\sigma,J$. The identity is in the subgroup by $cT(\sigma,\mathbf 1)=\mathbf 1$. Closure under multiplication follows from multiplicativity of $cT$ and associativity of matrix multiplication. Closure under inverses follows by inserting $g g^{-1}$ and $g^{-1}g$ and using $cT(\sigma,\mathbf 1)=\mathbf 1$.

## D7. `Formalism.UG.bc`

Let $A,B$ be commutative rings, $n$ finite decidable, and $\varphi:A\to B$ a ring homomorphism. Then $bc(\varphi)$ is the monoid homomorphism

$$
GL_n(A)\longrightarrow GL_n(B)
$$

which applies $\varphi$ entrywise to the underlying matrix. The explicit argument is $\varphi$.

## D8. `Formalism.UG.intPts`

Let $R$ be a commutative ring, $\iota:R\to A$ a ring homomorphism, and $H\le GL_n(A)$. Then $\mathrm{intPts}(\iota,H)$ is the subgroup

$$
H\cap \operatorname{range}(bc(\iota))
$$

of $GL_n(A)$. The explicit arguments are $\iota,H$.

## D9. `Formalism.UG.stabGL`

Let $R$ be a commutative ring, $A$ an $R$-algebra, and $\Lambda$ an $R$-submodule of $n\to A$. Then $\mathrm{stabGL}(\Lambda)$ is the subgroup of $GL_n(A)$ consisting of those $g$ such that for every $x:n\to A$,

$$
x\in\Lambda \iff g x\in\Lambda,
$$

where $g x$ is matrix–vector multiplication. The explicit argument is $\Lambda$.

## D10. `Formalism.UG.level`

With $R$ a commutative ring, $A$ an $R$-algebra, $\sigma:A\to A$ a ring endomorphism, $J$ an $n\times n$ matrix over $A$, and $\Lambda\le_R (n\to A)$, define

$$
\mathrm{level}(\sigma,J,\Lambda)
=
UJ(\sigma,J)\cap \mathrm{stabGL}(\Lambda).
$$

The explicit arguments are $\sigma,J,\Lambda$.

## D11. `Formalism.UG.stdLat`

Let $R$ be a commutative ring and $A$ an $R$-algebra. Then $\mathrm{stdLat}(R)$ is the $R$-submodule of $n\to A$ whose elements are exactly those vectors all of whose coordinates lie in the image of the algebra map $R\to A$. Equivalently, it is the product over $i:n$ of the range of $R\to A$. The explicit argument is $R$.

## D12. `Formalism.UG.redGL`

Let $R$ be a commutative ring and $I$ an ideal of $R$. Then $\mathrm{redGL}(I)$ is the monoid homomorphism

$$
GL_n(R)\longrightarrow GL_n(R/I)
$$

obtained by applying the quotient map $R\to R/I$ entrywise. The explicit argument is $I$.

## D13. `Formalism.UG.congPre`

Let $\iota:R\to A$ be a ring homomorphism, $I$ an ideal of $R$, and $H\le GL_n(R/I)$. Then $\mathrm{congPre}(\iota,I,H)$ is the subgroup of $GL_n(A)$ obtained by first taking the preimage of $H$ under $\mathrm{redGL}(I)$ in $GL_n(R)$, and then mapping that preimage into $GL_n(A)$ under $bc(\iota)$:

$$
\operatorname{image}_{bc(\iota)}\bigl(\mathrm{redGL}(I)^{-1}(H)\bigr).
$$

The explicit arguments are $\iota,I,H$.

## D14. `Formalism.UG.princ`

With $\iota:R\to A$ and $I$ an ideal of $R$, define

$$
\mathrm{princ}(\iota,I)=\mathrm{congPre}(\iota,I,\{1\}),
$$

where $\{1\}$ is the trivial subgroup of $GL_n(R/I)$. The explicit arguments are $\iota,I$.

## D15. `Formalism.UG.sigR`

Let $F$ be a field, $E$ an $F$-algebra, $R$ an $F$-algebra, and $\sigma:E\to E$ an $F$-algebra endomorphism. Then $\mathrm{sigR}(\sigma,R)$ is the ring endomorphism of $E\otimes_F R$ induced by $\sigma\otimes \mathrm{id}_R$. The explicit arguments are $\sigma,R$.

## D16. `Formalism.UG.inclE`

For $F,E,R$ as above, $\mathrm{inclE}(R)$ is the ring homomorphism

$$
E\longrightarrow E\otimes_F R,\qquad x\longmapsto x\otimes 1.
$$

The explicit argument is $R$.

## D17. `Formalism.UG.UPts`

Let $\sigma:E\to E$ be an $F$-algebra endomorphism, $J$ an $n\times n$ matrix over $E$, and $R$ an $F$-algebra. Then

$$
\mathrm{UPts}(\sigma,J,R)
=
UJ\bigl(\mathrm{sigR}(\sigma,R),\; J^{\mathrm{inclE}(R)}\bigr),
$$

a subgroup of $GL_n(E\otimes_F R)$, where $J^{\mathrm{inclE}(R)}$ is the entrywise image of $J$ under $\mathrm{inclE}(R)$. The explicit arguments are $\sigma,J,R$.

## D18. `Formalism.UG.ratPts`

With $\sigma,J,R$ as above, $\mathrm{ratPts}(\sigma,J,R)$ is the subgroup of $GL_n(E\otimes_F R)$ obtained as the image under $bc(\mathrm{inclE}(R))$ of the subgroup $UJ(\sigma,J)$ of $GL_n(E)$:

$$
\operatorname{image}_{bc(\mathrm{inclE}(R))}\bigl(UJ(\sigma,J)\bigr).
$$

The explicit arguments are $\sigma,J,R$.

## D19. `Formalism.UG.IsTotPosDef`

For an $F$-algebra endomorphism $\sigma:E\to E$ and $J$ an $n\times n$ matrix over $E$, the proposition $\mathrm{IsTotPosDef}(\sigma,J)$ says: for every ring homomorphism $\iota:F\to\mathbb R$ and every nonzero vector $x:n\to E$, there exists $a:F$ such that

$$
\operatorname{algebraMap}(a)=\operatorname{hform}(\sigma,J,x,x)
\quad\text{and}\quad
0<\iota(a).
$$

The explicit arguments are $\sigma,J$.

## D20. `Formalism.UG.Jpq`

For natural numbers $p,q$, $Jpq(p,q)$ is the block matrix over $\mathbb C$ indexed by $\mathrm{Fin}\,p\oplus \mathrm{Fin}\,q$,

$$
Jpq(p,q)=
\begin{pmatrix}
1_p & 0\\
0 & -1_q
\end{pmatrix},
$$

where $1_p$ is the identity matrix and $-1_q$ is the negative identity matrix. The explicit arguments are $p,q$.

## D21. `Formalism.UG.Upq`

For $p,q:\mathbb N$,

$$
\mathrm{Upq}(p,q)=UJ(\text{complex conjugation},\,Jpq(p,q))
$$

as a subgroup of $GL_{\mathrm{Fin}\,p\oplus\mathrm{Fin}\,q}(\mathbb C)$. The explicit arguments are $p,q$.

## D22. `Formalism.UG.blockDiag`

For $p,q:\mathbb N$, $\mathrm{blockDiag}(p,q)$ is the subset of $GL_{\mathrm{Fin}\,p\oplus\mathrm{Fin}\,q}(\mathbb C)$ consisting of matrices $g$ such that for every $i:\mathrm{Fin}\,p$ and $j:\mathrm{Fin}\,q$,

$$
g_{\mathrm{inl}(i),\mathrm{inr}(j)}=0
\quad\text{and}\quad
g_{\mathrm{inr}(j),\mathrm{inl}(i)}=0.
$$

Thus both off-diagonal blocks vanish. The explicit arguments are $p,q$.

## D23. `Formalism.UG.swapR`

For a commutative ring $R$, $\mathrm{swapR}(R)$ is the ring endomorphism of $R\times R$ which interchanges the two coordinates. The explicit argument is $R$.

## D24. `Formalism.UG.splitJ`

For a commutative ring $R$ and an $n\times n$ matrix $J_1$ over $R$, $\mathrm{splitJ}(J_1)$ is the $n\times n$ matrix over $R\times R$ whose $(i,j)$-entry is

$$
\bigl((J_1)_{i,j},\,(J_1)_{j,i}\bigr).
$$

The explicit argument is $J_1$.

## D25. `Formalism.UG.ClassSet`

For a group $G$ and subgroups $\Gamma,K\le G$, $\mathrm{ClassSet}(\Gamma,K)$ is the type of double cosets $\Gamma\backslash G/K$, i.e. the quotient of $G$ by the relation of lying in the same double coset. The explicit arguments are $\Gamma,K$.

## D26. `Formalism.UG.AMF`

Let $G$ be a group, $\Gamma,K\le G$, $k$ a commutative ring, $W$ a $k$-module, and $\rho$ a representation of $\Gamma$ on $W$ over $k$. Then $\mathrm{AMF}(k,\Gamma,K,\rho)$ is the $k$-submodule of the function space $G\to W$ consisting of functions $f$ such that

$$
f(\gamma g\kappa)=\rho(\gamma)(f(g))
$$

for all $\gamma:\Gamma$, $g:G$, and $\kappa:K$. The explicit arguments are $k,\Gamma,K,\rho$; $W$ is implicit.

## D27. `Formalism.UG.AMFK`

With the same data except that $\rho_K$ is a representation of $K$ on $W$, $\mathrm{AMFK}(k,\Gamma,K,\rho_K)$ is the $k$-submodule of $G\to W$ consisting of functions $f$ such that

$$
f(\gamma g\kappa)=\rho_K(\kappa^{-1})(f(g))
$$

for all $\gamma:\Gamma$, $g:G$, and $\kappa:K$. The explicit arguments are $k,\Gamma,K,\rho_K$.

## D28. `Formalism.UG.invSub`

Let $\rho$ be a representation of $\Gamma$ on $W$ over $k$, and let $S$ be a set of elements of $\Gamma$. Then $\mathrm{invSub}(\rho,S)$ is the $k$-submodule of $W$ consisting of vectors fixed by every element of $S$:

$$
\{w\in W\mid \forall \gamma\in S,\ \rho(\gamma)(w)=w\}.
$$

The explicit arguments are $\rho,S$.

## D29. `Formalism.UG.stabAt`

For subgroups $\Gamma,K\le G$ and $g:G$, $\mathrm{stabAt}(\Gamma,K,g)$ is the subset of $\Gamma$

$$
\{\gamma\in\Gamma\mid g^{-1}\gamma g\in K\}.
$$

The explicit arguments are $\Gamma,K,g$.

## D30. `Formalism.UG.IsCommensurated`

For a subgroup $K\le G$, $\mathrm{IsCommensurated}(K)$ is the proposition that for every $g:G$, the relative index

$$
\bigl(K^{\operatorname{conj} g}:K\bigr)
$$

is nonzero, where $K^{\operatorname{conj} g}$ is the image of $K$ under conjugation by $g$. The explicit argument is $K$.

## D31. `Formalism.UG.IsBiInv`

For a subgroup $K\le G$, a type $k$, and a function $f:G\to k$, the proposition $\mathrm{IsBiInv}(K,f)$ says

$$
\forall a,b:K,\ \forall g:G,\quad f(a g b)=f(g).
$$

The explicit arguments are $K,f$.

## D32. `Formalism.UG.FinDosetSupp`

For a subgroup $K\le G$, a type $k$ with a zero, and $f:G\to k$, the proposition $\mathrm{FinDosetSupp}(K,f)$ says there exists a finite set $S\subseteq G$ such that whenever $f(g)\ne 0$, there are $s\in S$ and $a,b\in K$ with

$$
g=a s b.
$$

The explicit arguments are $K,f$.

## D33. `Formalism.UG.Hecke`

Let $k$ be a commutative ring and $K\le G$. Then $\mathrm{Hecke}(k,K)$ is the $k$-submodule of $G\to k$ consisting of functions $f$ which are bi-invariant under $K$ and have finite double-coset support:

$$
f\in \mathrm{Hecke}(k,K)
\iff
\mathrm{IsBiInv}(K,f)\ \text{and}\ \mathrm{FinDosetSupp}(K,f).
$$

The zero function has empty support; sums use the union of finite supports; scalar multiplication preserves the properties. The explicit arguments are $k,K$.

## D34. `Formalism.UG.conv`

For $K\le G$, functions $f_1,f_2:G\to k$, and $g:G$,

$$
\operatorname{conv}(K,f_1,f_2,g)
=
\sum_{x:G/K} f_1(x_{\mathrm{out}})\,f_2(x_{\mathrm{out}}^{-1}g),
$$

a finitary sum over the coset quotient $G/K$, where $x_{\mathrm{out}}$ denotes a chosen representative of the coset $x$. The explicit arguments are $K,f_1,f_2,g$.

## D35. `Formalism.UG.hAct`

For $K\le G$, $f:G\to k$, $\varphi:G\to W$, and $g:G$,

$$
\operatorname{hAct}(K,f,\varphi,g)
=
\sum_{x:G/K} f(x_{\mathrm{out}})\bullet \varphi(g\,x_{\mathrm{out}}),
$$

where the bullet denotes scalar multiplication on $W$. The explicit arguments are $K,f,\varphi,g$.

## D36. `Formalism.UG.dosetInd`

For $K\le G$ and $g:G$, $\mathrm{dosetInd}(k,K,g)$ is the function $G\to k$ which is the indicator function of the double coset $K g K$, with value $1$ on that double coset and $0$ elsewhere. The explicit arguments are $k,K,g$.

## D37. `Formalism.UG.GLint`

Let $L$ be a field, $O$ a subring of $L$, and $n$ finite decidable. Then

$$
\mathrm{GLint}(\mathrm{Fin}\,n,O)
=
\operatorname{range}\bigl(bc(O\hookrightarrow L)\bigr)
\le GL_n(L).
$$

Thus it consists of the $L$-unit matrices obtained from $O$-unit matrices. The explicit argument is $O$.

## D38. `Formalism.UG.diagJ`

For $n:\mathbb N$, $\varpi:L$, and $j:\mathbb N$, $\mathrm{diagJ}(n,\varpi,j)$ is the diagonal $n\times n$ matrix over $L$ whose $i$-th diagonal entry is

$$
\begin{cases}
\varpi,& i<j,\\
1,& i\ge j.
\end{cases}
$$

The explicit arguments are $n,\varpi,j$.

## D39. `Formalism.UG.Tj`

Let $L$ be a field, $O\le L$ a subring, $\varpi:L$, $k$ a commutative ring, and $n,j:\mathbb N$. Then $\mathrm{Tj}(k,n,O,\varpi,j)$ is the function $GL_n(L)\to k$ which is the indicator of the set of matrices $g$ for which there exist $a,b\in\mathrm{GLint}(\mathrm{Fin}\,n,O)$ such that

$$
g=a\cdot \mathrm{diagJ}(n,\varpi,j)\cdot b
$$

as matrices over $L$. It takes value $1$ on that set and $0$ elsewhere. The explicit arguments are $k,n,O,\varpi,j$.

## D40. `Formalism.UG.stdAct`

Let $O$ be a commutative ring, $n$ finite decidable, and $g\in GL_n(O)$. Then $\mathrm{stdAct}(O,n,g)$ is the $O$-linear map

$$
O^n\to O^n,\qquad x\mapsto g x,
$$

given by matrix–vector multiplication by the underlying matrix of $g$. The explicit argument is $g$.

## D41. `Formalism.UG.tensAct`

For $k:\mathbb N$ and $g\in GL_n(O)$, $\mathrm{tensAct}(O,n,k,g)$ is the $O$-linear map on the $k$-fold tensor power of $O^n$ induced by applying $\mathrm{stdAct}(O,n,g)$ to every tensor factor. On elementary tensors,

$$
x_1\otimes\cdots\otimes x_k
\mapsto
(g x_1)\otimes\cdots\otimes (g x_k).
$$

The explicit arguments are $k,g$.

## D42. `Formalism.UG.linSubst`

For an $n\times n$ matrix $M$ over $O$, $\mathrm{linSubst}(O,n,M)$ is the $O$-algebra endomorphism of $\mathrm{MvPolynomial}(n,O)$ sending the variable $X_i$ to

$$
\sum_j C(M_{i,j})\,X_j,
$$

where $C$ denotes the constant-polynomial map. The explicit argument is $M$.

## D43. `Formalism.UG.polyAct`

For $g\in GL_n(O)$, $\mathrm{polyAct}(O,n,g)$ is the $O$-algebra endomorphism of $\mathrm{MvPolynomial}(n,O)$ obtained by applying $\mathrm{linSubst}(O,n,-)$ to the inverse matrix of $g$. The explicit argument is $g$.

## D44. `Formalism.UG.nabla`

For $k:\mathbb N$, $\nabla(O,n,k)$ is the $O$-submodule of $\mathrm{MvPolynomial}(n,O)$ consisting of homogeneous polynomials of total degree $k$. The explicit argument is $k$.

## D45. `Formalism.UG.weylSub`

For $k:\mathbb N$, $\mathrm{weylSub}(O,n,k)$ is the $O$-submodule of $\mathrm{MvPolynomial}(n,O)$ spanned by the polynomials

$$
\operatorname{monomial}_{\alpha}\bigl(\alpha.\mathrm{multinomial}\bigr)
$$

for all finitely supported exponent vectors $\alpha:n\to_0\mathbb N$ of total degree $k$. The explicit argument is $k$.

## D46. `Formalism.UG.viaEmb`

Let $A,B$ be commutative rings, $W$ a module over $O$, $\tau:A\to B$ a ring homomorphism, and

$$
\mathrm{act}:GL_n(B)\to (W\to_{\mathrm{lin}} W).
$$

For $g\in GL_n(A)$, $\mathrm{viaEmb}(\tau,\mathrm{act},g)$ is the $O$-linear map

$$
\mathrm{act}(bc(\tau)(g)):W\to W.
$$

The explicit arguments are $\tau,\mathrm{act},g$.

## D47. `Formalism.UG.BCMem`

The proposition `BCMem` says: for all commutative rings $A,B$, all finite decidable $n$, all ring endomorphisms $\sigma:A\to A$ and $\sigma':B\to B$, and all $\varphi:A\to B$ satisfying

$$
\varphi\circ\sigma=\sigma'\circ\varphi,
$$

one has, for every $J$ an $n\times n$ matrix over $A$ and every $g\in GL_n(A)$,

$$
g\in UJ(\sigma,J)
\implies
bc(\varphi)(g)\in UJ(\sigma',J^{\mathrm{map}\,\varphi}),
$$

where $J^{\mathrm{map}\,\varphi}$ is the entrywise image of $J$ under $\varphi$.

## D48. `Formalism.UG.UJUnitary`

The proposition `UJUnitary` says: for every finite decidable $n$ and every $g\in GL_n(\mathbb C)$,

$$
g\in UJ(\text{complex conjugation},\mathbf 1_n)
\iff
g\in \mathrm{Matrix.unitaryGroup}(n,\mathbb C),
$$

where $g$ is identified with its underlying matrix.

## D49. `Formalism.UG.UpqCompact`

The proposition `UpqCompact` says: for every $p:\mathbb N$, the underlying set of $\mathrm{Upq}(p,0)$ is compact in $GL_{\mathrm{Fin}\,p\oplus\mathrm{Fin}\,0}(\mathbb C)$.

## D50. `Formalism.UG.UpqNoncompact`

The proposition `UpqNoncompact` says: for all $p,q:\mathbb N$, if $1\le p$ and $1\le q$, then the underlying set of $\mathrm{Upq}(p,q)$ is not compact in $GL_{\mathrm{Fin}\,p\oplus\mathrm{Fin}\,q}(\mathbb C)$.

## D51. `Formalism.UG.KpqSubgroupCompact`

The proposition `KpqSubgroupCompact` says: for all $p,q:\mathbb N$, there exists a subgroup $H\le GL_{\mathrm{Fin}\,p\oplus\mathrm{Fin}\,q}(\mathbb C)$ whose underlying set is

$$
(\mathrm{Upq}(p,q))\cap \mathrm{blockDiag}(p,q),
$$

and this set is compact.

## D52. `Formalism.UG.StabStd`

The proposition `StabStd` says: for all commutative rings $A,R$, all $R$-algebra structures on $A$, and all finite decidable $n$, if the algebra map $R\to A$ is injective, then

$$
\mathrm{stabGL}(\mathrm{stdLat}(R))
=
\operatorname{range}\bigl(bc(R\to A)\bigr).
$$

## D53. `Formalism.UG.PrincFiniteIndex`

The proposition `PrincFiniteIndex` says: for all commutative rings $A,R$, all finite decidable $n$, all ring homomorphisms $\iota:R\to A$, and all ideals $I$ of $R$, if $R/I$ is finite, then

$$
(\mathrm{princ}(\iota,I)).\mathrm{relIndex}(\operatorname{range}(bc(\iota)))\ne 0.
$$

## D54. `Formalism.UG.RatPtsLe`

The proposition `RatPtsLe` says: for all fields $F$, commutative $F$-algebras $E,R$, finite decidable $n$, all $F$-algebra endomorphisms $\sigma:E\to E$, and all $n\times n$ matrices $J$ over $E$,

$$
\mathrm{ratPts}(\sigma,J,R)\le \mathrm{UPts}(\sigma,J,R).
$$

## D55. `Formalism.UG.InclInj`

The proposition `InclInj` says: for all fields $F$, commutative $F$-algebras $E,R$, and finite decidable $n$, if $R$ is nontrivial, then the map

$$
bc(\mathrm{inclE}(R)):GL_n(E)\to GL_n(E\otimes_F R)
$$

is injective.

## D56. `Formalism.UG.UPtsSelf`

The proposition `UPtsSelf` says: for all fields $F$, commutative $F$-algebras $E$, finite decidable $n$, all $F$-algebra endomorphisms $\sigma:E\to E$, and all $J$,

$$
\mathrm{ratPts}(\sigma,J,F)=\mathrm{UPts}(\sigma,J,F).
$$

## D57. `Formalism.UG.DefiniteEx`

The proposition `DefiniteEx` says: for every finite decidable $n$,

$$
\mathrm{IsTotPosDef}(\mathrm{id}_{\mathbb Q},\mathbf 1_n)
$$

holds, and if $n$ is nonempty, then

$$
\neg\,\mathrm{IsTotPosDef}(\mathrm{id}_{\mathbb Q},-\mathbf 1_n)
$$

holds. Here $F=E=\mathbb Q$ and $\sigma$ is the identity.

## D58. `Formalism.UG.SplitIso`

The proposition `SplitIso` says: for every commutative ring $R$, finite decidable $n$, and $n\times n$ matrix $J_1$ over $R$, if $\det J_1$ is a unit, then there exists a group isomorphism

$$
e: UJ(\mathrm{swapR}(R),\mathrm{splitJ}(J_1))\;\xrightarrow{\ \sim\ }\; GL_n(R)
$$

such that for every $g$,

$$
e(g)=bc(\operatorname{fst}:R\times R\to R)(g).
$$

## D59. `Formalism.UG.AMFDecomp`

The proposition `AMFDecomp` says: for every group $G$, subgroups $\Gamma,K\le G$, commutative ring $k$, $k$-module $W$, representation $\rho$ of $\Gamma$ on $W$, and function $s:\mathrm{ClassSet}(\Gamma,K)\to G$ satisfying

$$
\forall c,\quad \mathrm{DoubleCoset.mk}_{\Gamma,K}(s(c))=c,
$$

there exists a $k$-linear equivalence

$$
\mathrm{AMF}(k,\Gamma,K,\rho)
\;\simeq_k\;
\prod_{c:\mathrm{ClassSet}(\Gamma,K)}
\mathrm{invSub}(\rho,\mathrm{stabAt}(\Gamma,K,s(c))),
$$

such that for every $f$ and $c$, the $c$-component of $e(f)$ is $f(s(c))$.

## D60. `Formalism.UG.AMFFinite`

The proposition `AMFFinite` says: for every group $G$, subgroups $\Gamma,K\le G$, commutative Noetherian ring $k$, finite $k$-module $W$, and representation $\rho$ of $\Gamma$ on $W$, if $\mathrm{ClassSet}(\Gamma,K)$ is finite, then $\mathrm{AMF}(k,\Gamma,K,\rho)$ is a finite $k$-module.

## D61. `Formalism.UG.AMFKFinite`

The proposition `AMFKFinite` is the same as `AMFFinite`, but with a representation $\rho_K$ of $K$ on $W$ and with $\mathrm{AMFK}(k,\Gamma,K,\rho_K)$ in place of $\mathrm{AMF}(k,\Gamma,K,\rho)$.

## D62. `Formalism.UG.DosetIndMem`

The proposition `DosetIndMem` says: for every group $G$, subgroup $K\le G$, commutative ring $k$, and $g:G$,

$$
\mathrm{dosetInd}(k,K,g)\in \mathrm{Hecke}(k,K).
$$

## D63. `Formalism.UG.HeckeConvMem`

The proposition `HeckeConvMem` says: for every group $G$, subgroup $K\le G$, and commutative ring $k$, if $K$ is commensurated, then for all $f_1,f_2\in \mathrm{Hecke}(k,K)$,

$$
\operatorname{conv}(K,f_1,f_2)\in \mathrm{Hecke}(k,K).
$$

## D64. `Formalism.UG.HeckeAssoc`

The proposition `HeckeAssoc` says: for every group $G$, subgroup $K\le G$, and commutative ring $k$, if $K$ is commensurated, then for all $f_1,f_2,f_3\in \mathrm{Hecke}(k,K)$,

$$
\operatorname{conv}(K,\operatorname{conv}(K,f_1,f_2),f_3)
=
\operatorname{conv}(K,f_1,\operatorname{conv}(K,f_2,f_3)).
$$

## D65. `Formalism.UG.HeckeUnit`

The proposition `HeckeUnit` says: for every group $G$, subgroup $K\le G$, commutative ring $k$, and $f\in \mathrm{Hecke}(k,K)$,

$$
\operatorname{conv}(K,\mathrm{dosetInd}(k,K,1),f)=f
\quad\text{and}\quad
\operatorname{conv}(K,f,\mathrm{dosetInd}(k,K,1))=f.
$$

## D66. `Formalism.UG.HeckeBasis`

The proposition `HeckeBasis` says: for every group $G$, subgroup $K\le G$, and commutative ring $k$, there exists a $k$-linear equivalence

$$
e:\mathrm{Hecke}(k,K)\;\simeq_k\;
(\mathrm{ClassSet}(K,K)\to_0 k)
$$

such that for all $f$ and $g:G$,

$$
e(f)(\mathrm{DoubleCoset.mk}_{K,K}(g))=f(g).
$$

## D67. `Formalism.UG.ConvCount`

The proposition `ConvCount` says: for every group $G$, subgroup $K\le G$, and commutative ring $k$, if $K$ is commensurated, then for all $a,b,g:G$,

$$
\operatorname{conv}(K,\mathrm{dosetInd}(k,K,a),\mathrm{dosetInd}(k,K,b),g)
=
\left|
\left\{
x:G/K \;\middle|\;
x_{\mathrm{out}}\in K a K,\ 
x_{\mathrm{out}}^{-1}g\in K b K
\right\}
\right|_k,
$$

where the cardinality is cast into $k$.

## D68. `Formalism.UG.HeckeActMem`

The proposition `HeckeActMem` says: for every group $G$, subgroups $\Gamma,K\le G$, commutative ring $k$, $k$-module $W$, and representation $\rho$ of $\Gamma$ on $W$, if $K$ is commensurated, then for every $f\in\mathrm{Hecke}(k,K)$ and every $\varphi\in\mathrm{AMF}(k,\Gamma,K,\rho)$,

$$
\operatorname{hAct}(K,f,\varphi)\in\mathrm{AMF}(k,\Gamma,K,\rho).
$$

## D69. `Formalism.UG.HeckeActMul`

The proposition `HeckeActMul` says: under the same hypotheses as `HeckeActMem`, if $K$ is commensurated, then for all $f_1,f_2\in\mathrm{Hecke}(k,K)$ and $\varphi\in\mathrm{AMF}(k,\Gamma,K,\rho)$,

$$
\operatorname{hAct}(K,\operatorname{conv}(K,f_1,f_2),\varphi)
=
\operatorname{hAct}(K,f_1,\operatorname{hAct}(K,f_2,\varphi)).
$$

## D70. `Formalism.UG.HeckeActOne`

The proposition `HeckeActOne` says: for every group $G$, subgroups $\Gamma,K\le G$, commutative ring $k$, $k$-module $W$, representation $\rho$ of $\Gamma$, and every $\varphi\in\mathrm{AMF}(k,\Gamma,K,\rho)$,

$$
\operatorname{hAct}(K,\mathrm{dosetInd}(k,K,1),\varphi)=\varphi.
$$

## D71. `Formalism.UG.TjMem`

The proposition `TjMem` says: for every field $L$, subring $O\le L$, element $\varpi:L$, commutative ring $k$, natural numbers $n,j$, and $\varpi\ne 0$,

$$
\mathrm{Tj}(k,n,O,\varpi,j)\in
\mathrm{Hecke}\bigl(k,\mathrm{GLint}(\mathrm{Fin}\,n,O)\bigr).
$$

## D72. `Formalism.UG.GLintComm`

The proposition `GLintComm` says: for every number field $F$, every height-one prime $v$ of $\mathcal O_F$, and every $n:\mathbb N$, the subgroup

$$
\mathrm{GLint}\bigl(\mathrm{Fin}\,n,(\mathcal O_v)_{\mathrm{subring}}\bigr)
$$

of the general linear group over the $v$-adic completion is commensurated.

## D73. `Formalism.UG.StdActMul`

The proposition `StdActMul` says: for every commutative ring $O$, finite decidable $n$, and $g,h\in GL_n(O)$,

$$
\mathrm{stdAct}(O,n,gh)
=
\mathrm{stdAct}(O,n,g)\circ \mathrm{stdAct}(O,n,h),
$$

and

$$
\mathrm{stdAct}(O,n,1)=\mathrm{id}.
$$

## D74. `Formalism.UG.TensActMul`

The proposition `TensActMul` says: for every commutative ring $O$, finite decidable $n$, $k:\mathbb N$, and $g,h\in GL_n(O)$,

$$
\mathrm{tensAct}(O,n,k,gh)
=
\mathrm{tensAct}(O,n,k,g)\circ \mathrm{tensAct}(O,n,k,h),
$$

and

$$
\mathrm{tensAct}(O,n,k,1)=\mathrm{id}.
$$

## D75. `Formalism.UG.PolyActMul`

The proposition `PolyActMul` says: for every commutative ring $O$, finite decidable $n$, and $g,h\in GL_n(O)$,

$$
\mathrm{polyAct}(O,n,gh)
=
\mathrm{polyAct}(O,n,g)\circ \mathrm{polyAct}(O,n,h),
$$

and

$$
\mathrm{polyAct}(O,n,1)=\mathrm{AlgHom.id}.
$$

## D76. `Formalism.UG.PolyEval`

The proposition `PolyEval` says: for every commutative ring $O$, finite decidable $n$, matrix $M$ over $O$, polynomial $P$ in $\mathrm{MvPolynomial}(n,O)$, and vector $x:n\to O$,

$$
\operatorname{eval}_x(\mathrm{linSubst}(O,n,M)(P))
=
\operatorname{eval}_{M x}(P),
$$

where $M x$ is matrix–vector multiplication.

## D77. `Formalism.UG.NablaStable`

The proposition `NablaStable` says: for every commutative ring $O$, finite decidable $n$, $k:\mathbb N$, $g\in GL_n(O)$, and $P\in\nabla(O,n,k)$,

$$
\mathrm{polyAct}(O,n,g)(P)\in\nabla(O,n,k).
$$

## D78. `Formalism.UG.WeylStable`

The proposition `WeylStable` says: for every commutative ring $O$, finite decidable $n$, $k:\mathbb N$, $g\in GL_n(O)$, and $P\in\mathrm{weylSub}(O,n,k)$,

$$
\mathrm{polyAct}(O,n,g)(P)\in\mathrm{weylSub}(O,n,k).
$$

## D79. `Formalism.UG.WeylBetween`

The proposition `WeylBetween` says: for every commutative ring $O$, finite decidable $n$, and $k:\mathbb N$,

$$
\mathrm{weylSub}(O,n,k)\le \nabla(O,n,k),
$$

and for every $P\in\nabla(O,n,k)$,

$$
(k!)_O\cdot P\in\mathrm{weylSub}(O,n,k),
$$

where $k!_O$ is the natural number $k!$ cast into $O$.

## D80. `Formalism.UG.WeylEqOfUnit`

The proposition `WeylEqOfUnit` says: for every commutative ring $O$, finite decidable $n$, and $k:\mathbb N$, if $k!_O$ is a unit in $O$, then

$$
\mathrm{weylSub}(O,n,k)=\nabla(O,n,k).
$$

## D81. `Formalism.UG.Nabla1Dual`

The proposition `Nabla1Dual` says: for every commutative ring $O$ and finite decidable $n$, there exists an $O$-linear equivalence

$$
e:\nabla(O,n,1)\;\simeq_O\;\operatorname{Dual}_O(O^n)
$$

such that for every $P\in\nabla(O,n,1)$ and $x:n\to O$,

$$
e(P)(x)=\operatorname{eval}_x(P).
$$

## D82. `Formalism.UG.NablaFree`

The proposition `NablaFree` says: for every nontrivial commutative ring $O$, finite decidable $n$, and $k:\mathbb N$, the module $\nabla(O,n,k)$ is free and

$$
\operatorname{finrank}_O(\nabla(O,n,k))
=
\binom{\operatorname{card}(n)+k-1}{k}.
$$

## D83. `Formalism.UG.ipAMF`

Let $G$ be a group, $\Gamma,K\le G$, $k$ a field, $W$ a $k$-module, and assume $\mathrm{ClassSet}(\Gamma,K)$ is finite. Given a bilinear form

$$
B:W\to_{\mathrm{lin}}(W\to_{\mathrm{lin}}k),
$$

a representative map $s:\mathrm{ClassSet}(\Gamma,K)\to G$, and functions $f,f':G\to W$, define

$$
\operatorname{ipAMF}(B,s,f,f')
=
\sum_{c:\mathrm{ClassSet}(\Gamma,K)}
\left|\mathrm{stabAt}(\Gamma,K,s(c))\right|^{-1}
\cdot
B(f(s(c)))(f'(s(c)))
$$

in $k$, where the cardinality is cast to $k$ and then inverted. The explicit arguments are $B,s,f,f'$.

## D84. `Formalism.UG.IpIndep`

The proposition `IpIndep` says: for every group $G$, subgroups $\Gamma,K\le G$, field $k$ of characteristic zero, $k$-module $W$, representation $\rho$ of $\Gamma$ on $W$, finite class set $\mathrm{ClassSet}(\Gamma,K)$, and bilinear form $B:W\to_{\mathrm{lin}}W\to_{\mathrm{lin}}k$, if $B$ is invariant under $\rho$, i.e.

$$
\forall \gamma,w,w',\quad
B(\rho(\gamma)w)(\rho(\gamma)w')=B(w)(w'),
$$

then for any two representative maps $s,s':\mathrm{ClassSet}(\Gamma,K)\to G$ satisfying

$$
\forall c,\quad \mathrm{DoubleCoset.mk}_{\Gamma,K}(s(c))=c
\quad\text{and}\quad
\mathrm{DoubleCoset.mk}_{\Gamma,K}(s'(c))=c,
$$

and if all stabilizers $\mathrm{stabAt}(\Gamma,K,g)$ are finite, then for all $f,f'\in\mathrm{AMF}(k,\Gamma,K,\rho)$,

$$
\operatorname{ipAMF}(B,s,f,f')
=
\operatorname{ipAMF}(B,s',f,f').
$$

## D85. `Formalism.UG.IsDefiniteAt`

For $\sigma:E\to E$ an $F$-algebra endomorphism, $J$ an $n\times n$ matrix over $E$, and a ring homomorphism $\iota:F\to\mathbb R$, the proposition $\mathrm{IsDefiniteAt}(\sigma,J,\iota)$ says that either:

1. for every nonzero $x:n\to E$, there exists $a:F$ such that

$$
\operatorname{algebraMap}(a)=\operatorname{hform}(\sigma,J,x,x)
\quad\text{and}\quad
0<\iota(a),
$$

or

2. for every nonzero $x:n\to E$, there exists $a:F$ such that

$$
\operatorname{algebraMap}(a)=\operatorname{hform}(\sigma,J,x,x)
\quad\text{and}\quad
\iota(a)<0.
$$

Thus the form is positive definite or negative definite at $\iota$. The explicit arguments are $\sigma,J,\iota$.

## D86. `Formalism.UG.IsTotDef`

Assume $F$ is a number field. For $\sigma:E\to E$ an $F$-algebra endomorphism and $J$ an $n\times n$ matrix over $E$, $\mathrm{IsTotDef}(\sigma,J)$ is the proposition that $F$ is totally real and for every ring homomorphism $\iota:F\to\mathbb R$, $\mathrm{IsDefiniteAt}(\sigma,J,\iota)$ holds. The explicit arguments are $\sigma,J$.

## D87. `Formalism.UG.tensInt`

Let $R$ be a commutative $F$-algebra, $S_1$ a subring of $E$, and $S_2$ a subring of $R$. Then $\mathrm{tensInt}(R,S_1,S_2)$ is the subring of $E\otimes_F R$ generated by the union of

$$
\{x\otimes 1\mid x\in S_1\}
\quad\text{and}\quad
\{1\otimes y\mid y\in S_2\}.
$$

Equivalently, it is the subring closure of those two image sets. The explicit arguments are $R,S_1,S_2$.

## D88. `Formalism.UG.intAd`

For a number field $F$, $\mathrm{intAd}(F)$ is the subring of the finite adele ring $A_f$ consisting of adeles $a$ such that for every height-one prime $v$, the component $a_v$ lies in the $v$-adic completion integers. The ring operations are pointwise; closure under $0,1,+,-,*$ is checked componentwise. The explicit argument is $F$.

## D89. `Formalism.UG.intOE`

For a number field $E$, $\mathrm{intOE}(E)$ is the subring of $E$ equal to the range of the algebra map

$$
\mathcal O_E\to E.
$$

Thus it is the image of the ring of integers inside $E$. The explicit argument is $E$.

## D90. `Formalism.UG.levelV`

Let $F,E$ be number fields with $E$ an $F$-algebra, $n$ finite decidable, $\sigma:E\to E$ an $F$-algebra endomorphism, $J$ an $n\times n$ matrix over $E$, and $v$ a height-one prime of $\mathcal O_F$. Put $F_v=v.\mathrm{adicCompletion}(F)$, and let

$$
T=\mathrm{tensInt}\bigl(F_v,\mathrm{intOE}(E),(\mathcal O_v)_{\mathrm{subring}}\bigr)
$$

as a subring of $E\otimes_F F_v$. Then $\mathrm{levelV}(\sigma,J,v)$ is the subgroup of $GL_n(E\otimes_F F_v)$ defined by $\mathrm{level}$ for the ring homomorphism $\mathrm{sigR}(\sigma,F_v)$, the matrix $J$ extended by $\mathrm{inclE}(F_v)$, and the standard lattice $\mathrm{stdLat}$ over the subring $T$. The explicit arguments are $\sigma,J,v$.

## D91. `Formalism.UG.levelAf`

Let $F,E$ be number fields with $E$ an $F$-algebra, $n$ finite decidable, $\sigma:E\to E$ an $F$-algebra endomorphism, and $J$ an $n\times n$ matrix over $E$. Put $A_f=\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$, and let

$$
T=\mathrm{tensInt}\bigl(A_f,\mathrm{intOE}(E),\mathrm{intAd}(F)\bigr)
$$

as a subring of $E\otimes_F A_f$. Then $\mathrm{levelAf}(\sigma,J)$ is the subgroup of $GL_n(E\otimes_F A_f)$ defined by $\mathrm{level}$ for $\mathrm{sigR}(\sigma,A_f)$, the matrix $J$ extended by $\mathrm{inclE}(A_f)$, and the standard lattice $\mathrm{stdLat}$ over the subring $T$. The explicit arguments are $\sigma,J$.

## D92. `Formalism.UG.stabFun`

Let $R$ be a commutative ring, $A$ an $R$-algebra, $M$ an $R$-module, $\Lambda$ an $R$-submodule of $n\to A$, and $f:\Lambda\to_{\mathrm{lin}} M$. Then $\mathrm{stabFun}(\Lambda,f)$ is the subgroup of $GL_n(A)$ consisting of those $g$ for which there exists a proof $h_g:g\in\mathrm{stabGL}(\Lambda)$ and, for every $x\in\Lambda$,

$$
f(g x)=f(x),
$$

where $g x$ is the vector obtained by applying $g$ to the underlying vector of $x$, considered as an element of $\Lambda$ using $h_g$. The explicit arguments are $\Lambda,f$.

## D93. `Formalism.UG.IsNeat`

For subgroups $\Gamma,K\le G$, $\mathrm{IsNeat}(\Gamma,K)$ is the proposition that for every $g:G$,

$$
\mathrm{stabAt}(\Gamma,K,g)=\{1\}
$$

as a subset of $\Gamma$. The explicit arguments are $\Gamma,K$.

## D94. `Formalism.UG.hActK`

Let $G_1,G_2$ be groups, $K_1\le G_1$, $k$ a commutative ring, $W$ a $k$-module, $f:G_1\to k$, $\varphi:G_1\times G_2\to W$, and $g:G_1\times G_2$. Then

$$
\operatorname{hActK}(K_1,f,\varphi,g)
=
\sum_{x:G_1/K_1} f(x_{\mathrm{out}})\bullet
\varphi\bigl(g\,(x_{\mathrm{out}},1)\bigr),
$$

a finitary sum over $G_1/K_1$, where $1$ is the identity of $G_2$. The explicit arguments are $K_1,f,\varphi,g$.

## D95. `Formalism.UG.HasSignature`

For an $n\times n$ matrix $J$ over $\mathbb C$ and $p,q:\mathbb N$, $\mathrm{HasSignature}(J,p,q)$ is the proposition that there exist an equivalence $e:n\simeq \mathrm{Fin}\,p\oplus\mathrm{Fin}\,q$ and $P\in GL_{\mathrm{Fin}\,p\oplus\mathrm{Fin}\,q}(\mathbb C)$ such that

$$
cT(\text{conjugation},P)\,
J.\mathrm{reindex}(e,e)\,
P
=
Jpq(p,q),
$$

where $J.\mathrm{reindex}(e,e)$ is $J$ with rows and columns reindexed by $e$. The explicit arguments are $J,p,q$.

## D96. `Formalism.UG.UJTransport`

The proposition `UJTransport` says: for all commutative rings $A,B$, finite decidable $n$, ring endomorphisms $\sigma:A\to A$ and $\sigma':B\to B$, and ring equivalence $\varphi:A\simeq B$ such that

$$
(\varphi:A\to B)\circ\sigma
=
\sigma'\circ(\varphi:A\to B),
$$

and for every $n\times n$ matrix $J$ over $A$, there exists a group isomorphism

$$
e:UJ(\sigma,J)\;\xrightarrow{\ \sim\ }\;UJ(\sigma',J^{\mathrm{map}\,\varphi})
$$

such that for every $g$,

$$
(e(g):GL_n(B))=bc(\varphi:A\to B)(g).
$$

## D97. `Formalism.UG.SplitPts`

The proposition `SplitPts` says: for all fields $F$, commutative $F$-algebras $E,R$, finite decidable $n$, $F$-algebra endomorphism $\sigma:E\to E$, $n\times n$ matrix $J$ over $E$, and ring equivalence

$$
\varphi:E\otimes_F R\;\simeq\;R\times R
$$

satisfying

$$
\forall x,\quad
\varphi(\mathrm{sigR}(\sigma,R)(x))
=
\mathrm{swapR}(R)(\varphi(x)),
$$

there exists a group isomorphism

$$
e:
\mathrm{UPts}(\sigma,J,R)
\;\xrightarrow{\ \sim\ }\;
UJ\bigl(\mathrm{swapR}(R),\,
J^{\mathrm{map}((\varphi:E\otimes_F R\to R\times R)\circ\mathrm{inclE}(R))}\bigr)
$$

such that for every $g$,

$$
(e(g):GL_n(R\times R))
=
bc(\varphi:E\otimes_F R\to R\times R)(g).
$$

## D98. `Formalism.UG.IsTotDefEx`

The proposition `IsTotDefEx` says: for every finite decidable $n$,

$$
\mathrm{IsTotDef}(\mathrm{id}_{\mathbb Q},\mathbf 1_n)
\quad\text{and}\quad
\mathrm{IsTotDef}(\mathrm{id}_{\mathbb Q},-\mathbf 1_n)
$$

both hold, with $F=E=\mathbb Q$.

## D99. `Formalism.UG.StabFinite`

The proposition `StabFinite` says: for all number fields $F,E$ with $E$ an $F$-algebra, finite decidable $n$, $F$-algebra endomorphism $\sigma:E\to E$, and $n\times n$ matrix $J$ over $E$, if

1. for every ring homomorphism $\tau:E\to\mathbb C$, one has $\tau\circ\sigma=\text{conjugation}\circ\tau$;
2. $\mathrm{IsHerm}(\sigma,J)$;
3. $\det J$ is a unit;
4. $\mathrm{IsTotDef}(\sigma,J)$,

then for every $\mathcal O_E$-submodule $\Lambda$ of $n\to E$ which is finite as an $\mathcal O_E$-module and whose $E$-span is all of $n\to E$, the subgroup

$$
\mathrm{level}(\sigma,J,\Lambda)
$$

of $GL_n(E)$ is finite.

## D100. `Formalism.UG.AdelicStabFinite`

The proposition `AdelicStabFinite` says: under the same four hypotheses on $F,E,\sigma,J$ as in `StabFinite`, for every element

$$
g\in \mathrm{UPts}\bigl(\sigma,J,A_f\bigr),
$$

the stabilizer set

$$
\mathrm{stabAt}\Bigl(
(\mathrm{ratPts}(\sigma,J,A_f))_{\mathrm{subgroupOf}\,\mathrm{UPts}(\sigma,J,A_f)},
(\mathrm{levelAf}(\sigma,J))_{\mathrm{subgroupOf}\,\mathrm{UPts}(\sigma,J,A_f)},
g
\Bigr)
$$

is finite, where $A_f=\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$.

## D101. `Formalism.UG.ClassSetFinite`

The proposition `ClassSetFinite` says: under the same four hypotheses on $F,E,\sigma,J$ as in `StabFinite`, the double-coset set

$$
\mathrm{ClassSet}\Bigl(
(\mathrm{ratPts}(\sigma,J,A_f))_{\mathrm{subgroupOf}\,\mathrm{UPts}(\sigma,J,A_f)},
(\mathrm{levelAf}(\sigma,J))_{\mathrm{subgroupOf}\,\mathrm{UPts}(\sigma,J,A_f)}
\Bigr)
$$

is finite, where $A_f=\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$.

## D102. `Formalism.UG.LevelVComm`

The proposition `LevelVComm` says: for all number fields $F,E$ with $E$ an $F$-algebra, finite decidable $n$, $F$-algebra endomorphism $\sigma:E\to E$, $n\times n$ matrix $J$ over $E$, and height-one prime $v$ of $\mathcal O_F$, the subgroup

$$
(\mathrm{levelV}(\sigma,J,v))_{\mathrm{subgroupOf}\,
\mathrm{UPts}(\sigma,J,F_v)}
$$

is commensurated.

## D103. `Formalism.UG.LevelAfComm`

The proposition `LevelAfComm` says: for all number fields $F,E$ with $E$ an $F$-algebra, finite decidable $n$, $F$-algebra endomorphism $\sigma:E\to E$, and $n\times n$ matrix $J$ over $E$, the subgroup

$$
(\mathrm{levelAf}(\sigma,J))_{\mathrm{subgroupOf}\,
\mathrm{UPts}(\sigma,J,A_f)}
$$

is commensurated, where $A_f=\mathrm{FiniteAdeleRing}(\mathcal O_F,F)$.

## D104. `Formalism.UG.IpIndepK`

The proposition `IpIndepK` says: for every group $G$, subgroups $\Gamma,K\le G$, field $k$ of characteristic zero, $k$-module $W$, representation $\rho_K$ of $K$ on $W$, finite class set $\mathrm{ClassSet}(\Gamma,K)$, and bilinear form $B:W\to_{\mathrm{lin}}W\to_{\mathrm{lin}}k$, if

$$
\forall \kappa,w,w',\quad
B(\rho_K(\kappa)w)(\rho_K(\kappa)w')=B(w)(w'),
$$

then for any two representative maps $s,s':\mathrm{ClassSet}(\Gamma,K)\to G$ satisfying the double-coset representative conditions, and if all stabilizers $\mathrm{stabAt}(\Gamma,K,g)$ are finite, then for all $f,f'\in\mathrm{AMFK}(k,\Gamma,K,\rho_K)$,

$$
\operatorname{ipAMF}(B,s,f,f')
=
\operatorname{ipAMF}(B,s',f,f').
$$

## D105. `Formalism.UG.HeckeActKMem`

The proposition `HeckeActKMem` says: for groups $G_1,G_2$, subgroups $\Gamma\le G_1\times G_2$, $K_1\le G_1$, $K_2\le G_2$, commutative ring $k$, $k$-module $W$, and representation $\rho_K$ of $K_1\times K_2$ on $W$, if $\rho_K$ is trivial on $K_1\times\{1\}$, i.e.

$$
\forall \kappa:K_1\times K_2,\quad
(\kappa:G_1\times G_2)_2=1\implies \rho_K(\kappa)=1,
$$

and if $K_1$ is commensurated, then for every $f\in\mathrm{Hecke}(k,K_1)$ and every $\varphi\in\mathrm{AMFK}(k,\Gamma,K_1\times K_2,\rho_K)$,

$$
\operatorname{hActK}(K_1,f,\varphi)
\in
\mathrm{AMFK}(k,\Gamma,K_1\times K_2,\rho_K).
$$

## D106. `Formalism.UG.HeckeActKMul`

The proposition `HeckeActKMul` says: under the same hypotheses as `HeckeActKMem`, if $K_1$ is commensurated, then for all $f_1,f_2\in\mathrm{Hecke}(k,K_1)$ and $\varphi\in\mathrm{AMFK}(k,\Gamma,K_1\times K_2,\rho_K)$,

$$
\operatorname{hActK}(K_1,\operatorname{conv}(K_1,f_1,f_2),\varphi)
=
\operatorname{hActK}(K_1,f_1,\operatorname{hActK}(K_1,f_2,\varphi)).
$$

## D107. `Formalism.UG.HeckeActKOne`

The proposition `HeckeActKOne` says: under the same triviality condition on $\rho_K$ as in `HeckeActKMem`, for every

$$
\varphi\in\mathrm{AMFK}(k,\Gamma,K_1\times K_2,\rho_K),
$$

one has

$$
\operatorname{hActK}(K_1,\mathrm{dosetInd}(k,K_1,1),\varphi)=\varphi.
$$

## D108. `Formalism.UG.TjEq`

The proposition `TjEq` says: for every field $L$, subring $O\le L$, element $\varpi:L$, commutative ring $k$, natural numbers $n,j$, and $d\in GL_{\mathrm{Fin}\,n}(L)$, if the underlying matrix of $d$ is $\mathrm{diagJ}(n,\varpi,j)$, then

$$
\mathrm{Tj}(k,n,O,\varpi,j)
=
\mathrm{dosetInd}\bigl(k,\mathrm{GLint}(\mathrm{Fin}\,n,O),d\bigr).
$$

## D109. `Formalism.UG.TjIndep`

The proposition `TjIndep` says: for every field $L$, subring $O\le L$, elements $\varpi,u:L$, commutative ring $k$, and natural numbers $n,j$, if

$$
u\in O,\quad u^{-1}\in O,\quad u\ne 0,
$$

then

$$
\mathrm{Tj}(k,n,O,u\varpi,j)
=
\mathrm{Tj}(k,n,O,\varpi,j).
$$

## D110. `Formalism.UG.SigConj`

The proposition `SigConj` says: for every finite decidable $n$, $n\times n$ matrix $J$ over $\mathbb C$, natural numbers $p,q$, equivalence $e:n\simeq \mathrm{Fin}\,p\oplus\mathrm{Fin}\,q$, and $P\in GL_{\mathrm{Fin}\,p\oplus\mathrm{Fin}\,q}(\mathbb C)$, if

$$
cT(\text{conjugation},P)\,
J.\mathrm{reindex}(e,e)\,
P
=
Jpq(p,q),
$$

then for every $g\in GL_{\mathrm{Fin}\,p\oplus\mathrm{Fin}\,q}(\mathbb C)$,

$$
g\in UJ(\text{conjugation},J.\mathrm{reindex}(e,e))
\iff
P^{-1}gP\in \mathrm{Upq}(p,q).
$$

## D111. `Formalism.UG.SigExists`

The proposition `SigExists` says: for every finite decidable $n$ and $n\times n$ matrix $J$ over $\mathbb C$, if $J$ is Hermitian for complex conjugation and $\det J$ is a unit, then there exist $p,q:\mathbb N$ such that $\mathrm{HasSignature}(J,p,q)$ holds.

## D112. `Formalism.UG.SigUnique`

The proposition `SigUnique` says: for every finite decidable $n$, $n\times n$ matrix $J$ over $\mathbb C$, and natural numbers $p,q,p',q'$, if

$$
\mathrm{HasSignature}(J,p,q)
\quad\text{and}\quad
\mathrm{HasSignature}(J,p',q'),
$$

then

$$
p=p' \quad\text{and}\quad q=q'.
$$

## D113. `Formalism.UG.NeatDecomp`

The proposition `NeatDecomp` says: for every group $G$, subgroups $\Gamma,K\le G$, commutative ring $k$, $k$-module $W$, representation $\rho$ of $\Gamma$ on $W$, and function $s:\mathrm{ClassSet}(\Gamma,K)\to G$ satisfying

$$
\forall c,\quad \mathrm{DoubleCoset.mk}_{\Gamma,K}(s(c))=c,
$$

if $\mathrm{IsNeat}(\Gamma,K)$ holds, then there exists a $k$-linear equivalence

$$
e:\mathrm{AMF}(k,\Gamma,K,\rho)\;\simeq_k\;
(\mathrm{ClassSet}(\Gamma,K)\to W)
$$

such that for every $f$ and $c$,

$$
e(f)(c)=f(s(c)).
$$
