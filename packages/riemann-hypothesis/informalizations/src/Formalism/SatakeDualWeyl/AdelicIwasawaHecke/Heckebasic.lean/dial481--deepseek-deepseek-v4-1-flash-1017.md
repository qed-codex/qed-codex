---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Heckebasic.lean"
declarations: ["Formalism.UG.P.mem_dc_iff", "Formalism.UG.P.mem_dc_one", "Formalism.UG.P.ind_biInv", "Formalism.UG.P.dc_stable", "Formalism.UG.P.mk_out_dc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "59d38f559d784c859cfb8869911864f2677e3b61371f54ecd0eb90abed0e7a8c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 13, "verified": 5, "wrong": 2}
---

# Setting

The module is a noncomputable section. It opens classical choice and the namespace `Formalism.UG`, and all declarations below live in the namespace `Formalism.UG.P`. Every type parameter appearing below is written as Lean `Type`; thus the declarations are universe-polymorphic and are not restricted to a particular universe.

For a group $G$ and subgroup $K\le G$, I write $K g K$ for the double coset of $g$ with respect to $K$ on both sides, $G/K$ for the left quotient, and $r(x)$ for the chosen representative of a quotient class $x\in G/K$. I write $[g]$ for the $K$-$K$ double coset of $g$, and $\mathcal C_K$ for the type `ClassSet K K` of such double cosets. I write $\to_0$ for finitely supported functions, and $\mathbf 1_T$ for the indicator function of a set $T$, equal to $1$ on $T$ and $0$ outside $T$. The symbols `Hecke`, `IsBiInv`, `FinDosetSupp`, `dosetInd`, `conv`, `hAct`, `AMF`, `GLint`, `diagJ`, and `Tj` have their meanings from the reference material.

In the generic section, $G$ is an implicit group variable. In the basis section, $G$ is again an implicit group variable.

---

## D1. `Formalism.UG.P.mem_dc_iff`

For every group $G$, subgroup $K\le G$, and elements $g,x\in G$,

$$
x\in K g K
\quad\Longleftrightarrow\quad
\exists a,b\in K,\ x=a g b.
$$

The proof expands the reference definition of double-coset membership. In the forward direction, the two elements supplied by the double-coset membership are shown to lie in the subgroup $K$. In the reverse direction, elements of the subgroup $K$ are regarded as elements of $G$ lying in $K$.

## D2. `Formalism.UG.P.mem_dc_one`

For every group $G$, subgroup $K\le G$, and $x\in G$,

$$
x\in K 1 K
\quad\Longleftrightarrow\quad
x\in K.
$$

The proof uses D1. If $x=a\cdot 1\cdot b=ab$ with $a,b\in K$, then $x\in K$ because $K$ is closed under multiplication. Conversely, if $x\in K$, take $a=x$ and $b=1$ in D1.

## D3. `Formalism.UG.P.ind_biInv`

Let $G$ be a group, $k$ a commutative ring, $K\le G$, $T\subseteq G$, and assume that for all $a,b\in K$ and all $x\in G$,

$$
x\in T\ \Longrightarrow\ a x b\in T.
$$

Then the indicator function $\mathbf 1_T:G\to k$ is bi-invariant under $K$: for all $a,b\in K$ and all $g\in G$,

$$
\mathbf 1_T(a g b)=\mathbf 1_T(g).
$$

The proof splits on whether $g\in T$. If $g\in T$, the stability hypothesis gives $a g b\in T$, so both indicator values are $1$. If $g\notin T$, then $a g b\notin T$; otherwise applying the stability hypothesis to $a^{-1}$ and $b^{-1}$ would put $g$ back in $T$. Hence both indicator values are $0$.

## D4. `Formalism.UG.P.dc_stable`

For every group $G$, subgroup $K\le G$, $g\in G$, $a,b\in K$, and $x\in G$, if

$$
x\in K g K,
$$

then

$$
a x b\in K g K.
$$

The proof uses D1 to write $x=c g d$ with $c,d\in K$. Then

$$
a x b=(a c)g(d b),
$$

and $a c,d b\in K$ because $K$ is a subgroup.

## D5. `Formalism.UG.P.mem_hecke_iff`

For every group $G$, subgroup $K\le G$, commutative ring $k$, and function $f:G\to k$,

$$
f\in \operatorname{Hecke}(k,K)
\quad\Longleftrightarrow\quad
\operatorname{IsBiInv}(K,f)\ \text{and}\ \operatorname{FinDosetSupp}(K,f).
$$

This is exactly the defining description of the carrier of the reference Hecke submodule; the proof is definitional.

## D6. `Formalism.UG.P.dosetInd_of_mem`

For every group $G$, subgroup $K\le G$, commutative ring $k$, and $g,x\in G$, if

$$
x\in K g K,
$$

then

$$
\operatorname{dosetInd}(k,K,g)(x)=1.
$$

The proof unfolds the reference definition of `dosetInd` as the indicator of $K g K$ and evaluates the indicator at a point known to lie in that set.

## D7. `Formalism.UG.P.dosetInd_of_not_mem`

For every group $G$, subgroup $K\le G$, commutative ring $k$, and $g,x\in G$, if

$$
x\notin K g K,
$$

then

$$
\operatorname{dosetInd}(k,K,g)(x)=0.
$$

The proof unfolds the reference definition of `dosetInd` as the indicator of $K g K$ and evaluates the indicator at a point known not to lie in that set.

## D8. `Formalism.UG.P.out_mem_of_eq_one`

For every group $G$, subgroup $K\le G$, and quotient class $x\in G/K$, if $x$ is the identity coset, i.e.

$$
x=[1],
$$

then the chosen representative satisfies

$$
r(x)\in K.
$$

The proof uses the quotient-representative identity: the class of $r(x)$ is $x$. If $x=[1]$, then $r(x)$ represents the identity coset, which means precisely that $r(x)\in K$.

## D9. `Formalism.UG.P.out_not_mem_of_ne_one`

For every group $G$, subgroup $K\le G$, and quotient class $x\in G/K$, if

$$
x\ne [1],
$$

then

$$
r(x)\notin K.
$$

The proof is by contradiction. If $r(x)\in K$, then the class of $r(x)$ is the identity coset $[1]$. But the class of $r(x)$ is $x$, so $x=[1]$, contradicting the hypothesis.

## D10. `Formalism.UG.P.double_coset_indicator_mem`

This theorem proves the reference proposition `Formalism.UG.DosetIndMem`. It states: for every group $G$, subgroup $K\le G$, commutative ring $k$, and $g\in G$,

$$
\operatorname{dosetInd}(k,K,g)\in \operatorname{Hecke}(k,K).
$$

The proof uses D5 to reduce Hecke membership to bi-invariance and finite double-coset support. Bi-invariance is obtained from D3 with $T=K g K$, using D4 for the required stability of $K g K$ under left and right multiplication by elements of $K$. For finite support, the singleton $\{g\}$ is used as the finite set of double-coset representatives: if $\operatorname{dosetInd}(k,K,g)(x)\ne 0$, then by the contrapositive of D7, $x\in K g K$, and D1 gives $a,b\in K$ with $x=a g b$.

## D11. `Formalism.UG.P.hecke_algebra_unit`

This theorem proves the reference proposition `Formalism.UG.HeckeUnit`. It states: for every group $G$, subgroup $K\le G$, commutative ring $k$, and $f\in \operatorname{Hecke}(k,K)$,

$$
\operatorname{conv}_K(\operatorname{dosetInd}(k,K,1),f)=f
$$

and

$$
\operatorname{conv}_K(f,\operatorname{dosetInd}(k,K,1))=f.
$$

The proof first derives the pointwise description

$$
\operatorname{dosetInd}(k,K,1)(y)=
\begin{cases}
1,&y\in K,\\
0,&y\notin K,
\end{cases}
$$

using D2, D6, and D7. For the first convolution at $g$, the finitely supported sum over $G/K$ is reduced to the identity coset; D9 kills all other terms, and D8 shows that the representative of the identity coset lies in $K$. The remaining term is $f(r([1])^{-1}g)$, and left bi-invariance of $f$, obtained from D5, rewrites this as $f(g)$. For the second convolution at $g$, the sum reduces to the coset of $g$. D8 and D9 identify exactly when $r([g])^{-1}g\in K$, and right bi-invariance of $f$ gives $f(r([g]))=f(g)$.

## D12. `Formalism.UG.P.hecke_action_identity`

This theorem proves the reference proposition `Formalism.UG.HeckeActOne`. It states: for every group $G$, subgroups $\Gamma,K\le G$, commutative ring $k$, $k$-module $W$, representation $\rho$ of $\Gamma$ on $W$, and $\varphi\in \operatorname{AMF}(k,\Gamma,K,\rho)$,

$$
\operatorname{hAct}_K(\operatorname{dosetInd}(k,K,1),\varphi)=\varphi.
$$

The proof again uses the pointwise description of $\operatorname{dosetInd}(k,K,1)$ as the indicator of $K$, obtained from D2, D6, and D7. The sum defining `hAct` is reduced to the identity coset; D9 kills all other terms, and D8 gives that the representative of the identity coset lies in $K$. The `AMF` condition is then applied with $\gamma=1\in\Gamma$ and $\kappa$ equal to that representative in $K$. Since $\rho(1)$ is the identity, the resulting value is $\varphi(g)$.

## D13. `Formalism.UG.P.mk_out_dc`

For every group $G$, subgroup $K\le G$, and $g\in G$, there exist $a,b\in K$ such that

$$
r([g])=a g b,
$$

where $r([g])$ is the chosen representative of the double coset $[g]$. The proof uses the fact that the chosen representative has the same double coset as $g$, and then applies the double-coset equality criterion to obtain the two elements of $K$.

## D14. `Formalism.UG.P.biInv_mk_out`

Let $G$ be a group, $K\le G$, let $k$ be an arbitrary type, let $f:G\to k$, assume that $f$ is bi-invariant under $K$, and let $g\in G$. Then

$$
f(r([g]))=f(g).
$$

The proof uses D13 to write $r([g])=a g b$ with $a,b\in K$. Since $f$ is bi-invariant under $K$, $f(a g b)=f(g)$.

## D15. `Formalism.UG.P.toFs`

The group $G$ is implicit. The explicit parameters are a commutative ring $k$, a subgroup $K\le G$, and an element $f\in\operatorname{Hecke}(k,K)$. The definition produces a finitely supported function

$$
\operatorname{toFs}(k,K,f):\mathcal C_K\to_0 k
$$

by the rule

$$
c\mapsto f(r(c)),
$$

where $r(c)$ is the chosen representative of the double coset $c$.

The finite support is proved from the finite double-coset support of $f$. Choose a finite set $S\subseteq G$ witnessing $\operatorname{FinDosetSupp}(K,f)$. If $f(r(c))\ne 0$, then $r(c)\in K s K$ for some $s\in S$. Hence $c=[r(c)]=[s]$, so the support of $c\mapsto f(r(c))$ is contained in the finite image of $S$ under the double-coset map $g\mapsto [g]$.

## D16. `Formalism.UG.P.toFs_apply`

For every group $G$, commutative ring $k$, subgroup $K\le G$, $f\in\operatorname{Hecke}(k,K)$, and $c\in\mathcal C_K$,

$$
\operatorname{toFs}(k,K,f)(c)=f(r(c)).
$$

This is exactly the defining equation of D15; the proof is definitional.

## D17. `Formalism.UG.P.ofFs`

The group $G$ is implicit. The explicit parameters are a commutative ring $k$, a subgroup $K\le G$, and a finitely supported function

$$
c:\mathcal C_K\to_0 k.
$$

The definition produces an element

$$
\operatorname{ofFs}(k,K,c)\in \operatorname{Hecke}(k,K)
$$

whose underlying function $G\to k$ is

$$
g\mapsto c([g]).
$$

It is bi-invariant under $K$ because for $a,b\in K$, the elements $g$ and $a g b$ have the same $K$-$K$ double coset, so $c([a g b])=c([g])$.

For finite support, take the finite set of representatives $r(d)$ for $d$ in the support of $c$. If $c([g])\ne 0$, then $[g]$ is in the support of $c$, and $s=r([g])$ is one of those finitely many representatives. Since $s$ and $g$ have the same double coset, there exist $a,b\in K$ with $g=a s b$. Thus the support of $g\mapsto c([g])$ is contained in finitely many double cosets $K s K$.

## D18. `Formalism.UG.P.heckeEquiv`

The group $G$ is implicit. The explicit parameters are a subgroup $K\le G$ and a commutative ring $k$. The definition gives a $k$-linear equivalence

$$
\operatorname{heckeEquiv}(K,k):
\operatorname{Hecke}(k,K)\simeq_k(\mathcal C_K\to_0 k).
$$

Its forward map is `toFs`, so

$$
f\mapsto \bigl(c\mapsto f(r(c))\bigr).
$$

Its inverse is `ofFs`, so

$$
c\mapsto \bigl(g\mapsto c([g])\bigr).
$$

The map is $k$-linear because addition and scalar multiplication are computed pointwise on functions and on finitely supported functions.

The left inverse identity is proved by extensionality. For $f\in \operatorname{Hecke}(k,K)$ and $g\in G$,

$$
\operatorname{ofFs}(\operatorname{toFs}(f))(g)
=\operatorname{toFs}(f)([g])
=f(r([g]))
=f(g),
$$

where the last equality is D14. The right inverse identity is also proved by extensionality. For $c:\mathcal C_K\to_0 k$ and $d\in\mathcal C_K$,

$$
\operatorname{toFs}(\operatorname{ofFs}(c))(d)
=\operatorname{ofFs}(c)(r(d))
=c([r(d)])
=c(d),
$$

using that the double-coset class of the chosen representative $r(d)$ is $d$.

## D19. `Formalism.UG.P.hecke_algebra_basis`

This theorem proves the reference proposition `Formalism.UG.HeckeBasis`. It states: for every group $G$, subgroup $K\le G$, and commutative ring $k$, there exists a $k$-linear equivalence

$$
e:\operatorname{Hecke}(k,K)\simeq_k(\mathcal C_K\to_0 k)
$$

such that for every $f\in\operatorname{Hecke}(k,K)$ and every $g\in G$,

$$
e(f)([g])=f(g).
$$

The proof takes $e$ to be `heckeEquiv(K,k)` from D18. Then D16 gives

$$
e(f)([g])=f(r([g])),
$$

and D14 gives $f(r([g]))=f(g)$ because $f\in\operatorname{Hecke}(k,K)$ is bi-invariant under $K$.

## D20. `Formalism.UG.P.Tj_double_coset_mem`

This theorem proves the reference proposition `Formalism.UG.TjMem`. It states: for every field $L$, subring $O\subseteq L$, element $\varpi\in L$, commutative ring $k$, and natural numbers $n,j$, if

$$
\varpi\ne 0,
$$

then

$$
\operatorname{Tj}(k,n,O,\varpi,j)\in
\operatorname{Hecke}\bigl(k,\operatorname{GLint}(\operatorname{Fin} n,O)\bigr).
$$

Here `Tj` is the reference indicator function on $GL_n(L)$, and `GLint` is the reference integral subgroup.

The proof uses D5 to reduce Hecke membership to bi-invariance and finite double-coset support. Let $T$ be the defining set of `Tj`, namely the set of $g$ for which there exist $a,b\in\operatorname{GLint}(\operatorname{Fin} n,O)$ with

$$
g=a\,\Delta\,b,
$$

where $\Delta$ is the reference diagonal matrix `diagJ(n,\varpi,j)`. The set $T$ is stable under left and right multiplication by $\operatorname{GLint}(\operatorname{Fin} n,O)$: if $x=a\Delta b$ and $a',b'\in\operatorname{GLint}(\operatorname{Fin} n,O)$, then

$$
a' x b'=(a'a)\Delta(b b'),
$$

and $a'a,bb'$ again lie in the subgroup. Hence D3 gives that the indicator of $T$, namely `Tj`, is bi-invariant.

For finite support, if `Tj` is zero everywhere, the empty finite set works. Otherwise choose $g_0$ with $\operatorname{Tj}(g_0)\ne 0$. Using the indicator, obtain a representation

$$
g_0=a_0\Delta b_0
$$

with $a_0,b_0\in\operatorname{GLint}(\operatorname{Fin} n,O)$. If $\operatorname{Tj}(x)\ne 0$, similarly write

$$
x=a\Delta b.
$$

Then

$$
x=(a a_0^{-1})\,g_0\,(b_0^{-1}b),
$$

and both $a a_0^{-1}$ and $b_0^{-1}b$ lie in $\operatorname{GLint}(\operatorname{Fin} n,O)$. Therefore every nonzero point of `Tj` lies in the double coset

$$
\operatorname{GLint}(\operatorname{Fin} n,O)\,g_0\,\operatorname{GLint}(\operatorname{Fin} n,O),
$$

so the singleton $\{g_0\}$ witnesses finite double-coset support.
