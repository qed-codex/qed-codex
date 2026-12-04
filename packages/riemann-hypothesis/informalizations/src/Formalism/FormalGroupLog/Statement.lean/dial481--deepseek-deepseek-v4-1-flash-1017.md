---
module: "src/Formalism/FormalGroupLog/Statement.lean"
declarations: ["Formalism.G.IntegralPS", "Formalism.G.IntegralMv", "Formalism.G.DivBy", "Formalism.G.IsFrobLift", "Formalism.G.unitBall", "Formalism.G.FunctionalEquationSetting"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "390760d05abed463b9b052bd4892d6800ade5b0628215c12438a7065aa15e27f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 35, "undecided": 29, "verified": 6, "wrong": 0}
---

# Setting

The module is a `noncomputable` section, so all definitions and abbreviations below are noncomputable. It opens the `PowerSeries` namespace, declares universe levels $u$ and $v$, and all declarations live in the namespace `Formalism.G`. There are no theorem or instance declarations listed; the items are definitions or abbreviations, some of which define propositions.

Notation used throughout: $R[[X]]$ is `PowerSeries R`; $K[[X_i : i\in \iota]]$ is `MvPowerSeries ι K`; $R[[X_0,X_1]]$ is `MvPowerSeries (Fin 2) R`. For a formal group $F$, write $F(X,Y)$ for its underlying two-variable formal power series `F.toPowerSeries`. For a univariate series $f$ and a multivariate series $G$, $f(G)$ denotes substitution of $G$ into $f$. For a ring homomorphism $\sigma$, $\sigma(f)$ denotes coefficientwise application. When a natural number $p$ appears as an element of $K$, $\mathbb Q_p$, or $\mathbb Z_p$, it is the canonical cast. The norm $\|\cdot\|$ is the norm of the relevant normed field.

The ambient type variables are universe-polymorphic: $R,K:\mathrm{Type}_u$ and $\iota:\mathrm{Type}_v$. Concrete types such as $\mathbb R$, $\mathbb N$, $\mathbb Q_p$, and $\mathbb Z_p$ lie in `Type` (universe $0$). In the Hom section, $R$ and its commutative-ring instance are implicit. In the FunEq section, $K$ and its normed-field instance are implicit.

## D1. `Formalism.G.atX`

The ambient parameter is an implicit commutative ring $R:\mathrm{Type}_u$, with implicit commutative-ring instance. The explicit parameter is $f\in R[[X]]$.

`atX f` is the bivariate series in $R[[X_0,X_1]]$ obtained by substituting $X_0$ for the variable $X$ in $f$. If $f=\sum_{n\ge0} a_n X^n$, then

$$
\mathrm{atX}(f)=\sum_{n\ge0} a_n X_0^n.
$$

It is an abbreviation and is noncomputable.

## D2. `Formalism.G.atY`

The ambient parameter is an implicit commutative ring $R:\mathrm{Type}_u$, with implicit commutative-ring instance. The explicit parameter is $f\in R[[X]]$.

`atY f` is the bivariate series in $R[[X_0,X_1]]$ obtained by substituting $X_1$ for the variable $X$ in $f$. If $f=\sum_{n\ge0} a_n X^n$, then

$$
\mathrm{atY}(f)=\sum_{n\ge0} a_n X_1^n.
$$

It is an abbreviation and is noncomputable.

## D3. `Formalism.G.IsHom`

The ambient parameter is an implicit commutative ring $R:\mathrm{Type}_u$, with implicit commutative-ring instance. The explicit parameters are formal groups $F,G$ over $R$ and $f\in R[[X]]$.

`IsHom F G f` is the proposition consisting of two conditions:
1. $\operatorname{constantCoeff}(f)=0$;
2. in $R[[X_0,X_1]]$,

$$
f(F(X_0,X_1))=G(f(X_0),f(X_1)).
$$

Equivalently, the right side is obtained by substituting $\mathrm{atX}(f)$ and $\mathrm{atY}(f)$ for the two variables of $G$.

## D4. `Formalism.G.IsLog`

The ambient parameter is an implicit commutative ring $R:\mathrm{Type}_u$, with implicit commutative-ring instance. The explicit parameters are a formal group $F$ over $R$ and $f\in R[[X]]$.

`IsLog F f` is the proposition consisting of three conditions:
1. $\operatorname{constantCoeff}(f)=0$;
2. $\operatorname{coeff}_1(f)=1$;
3. in $R[[X_0,X_1]]$,

$$
f(F(X_0,X_1))=f(X_0)+f(X_1).
$$

The last equality is between $\mathrm{atX}(f)+\mathrm{atY}(f)$ and $f$ substituted into $F$.

## D5. `Formalism.G.HomId`

This declaration has no parameters. It is the proposition: for every commutative ring $R:\mathrm{Type}_u$ and every formal group $F$ over $R$,

$$
\operatorname{IsHom}(F,F,X)
$$

holds, where $X$ is the identity univariate power series `PowerSeries.X`.

## D6. `Formalism.G.HomComp`

This declaration has no parameters. It is the proposition: for every commutative ring $R:\mathrm{Type}_u$, all formal groups $F,G,H$ over $R$, and all $f,g\in R[[X]]$, if

$$
\operatorname{IsHom}(F,G,f)
\quad\text{and}\quad
\operatorname{IsHom}(G,H,g),
$$

then

$$
\operatorname{IsHom}(F,H,g(f)),
$$

where $g(f)$ is the univariate substitution `g.subst f`.

## D7. `Formalism.G.LogIffHomGa`

This declaration has no parameters. It is the proposition: for every commutative ring $R:\mathrm{Type}_u$, every formal group $F$ over $R$, and every $f\in R[[X]]$,

$$
\operatorname{IsLog}(F,f)
\iff
\bigl(\operatorname{IsHom}(F,\mathbb G_a,f)\ \text{and}\ \operatorname{coeff}_1(f)=1\bigr),
$$

where $\mathbb G_a$ is the additive formal group over $R$.

## D8. `Formalism.G.LogDeterminesLaw`

This declaration has no parameters. It is the proposition: for every commutative ring $R:\mathrm{Type}_u$, all formal groups $F,G$ over $R$, and every $f\in R[[X]]$, if

$$
\operatorname{IsLog}(F,f)
\quad\text{and}\quad
\operatorname{IsLog}(G,f),
$$

then $F=G$.

## D9. `Formalism.G.LogExistsUnique`

This declaration has no parameters. It is the proposition: for every commutative ring $R:\mathrm{Type}_u$ equipped with an algebra structure over $\mathbb Q$, and every formal group $F$ over $R$, there exists a unique $f\in R[[X]]$ such that

$$
\operatorname{IsLog}(F,f).
$$

## D10. `Formalism.G.IsCommOfRat`

This declaration has no parameters. It is the proposition: for every commutative ring $R:\mathrm{Type}_u$ equipped with an algebra structure over $\mathbb Q$, and every formal group $F$ over $R$, the commutativity predicate $F.\mathrm{IsComm}$ holds.

## D11. `Formalism.G.IntegralPS`

The ambient parameter is an implicit normed field $K:\mathrm{Type}_u$, with implicit normed-field instance. The explicit parameter is $f\in K[[X]]$.

`IntegralPS f` is the proposition

$$
\forall n\in\mathbb N,\qquad \|\operatorname{coeff}_n(f)\|\le 1.
$$

## D12. `Formalism.G.IntegralMv`

The ambient parameter is an implicit normed field $K:\mathrm{Type}_u$, with implicit normed-field instance. The index type $\iota:\mathrm{Type}_v$ is implicit. The explicit parameter is $F\in K[[X_i:i\in\iota]]$.

`IntegralMv F` is the proposition

$$
\forall d:\iota\to_{\mathrm{fin}}\mathbb N,\qquad
\|\operatorname{coeff}_d(F)\|\le 1.
$$

Here $d$ ranges over finitely supported functions $\iota\to\mathbb N$.

## D13. `Formalism.G.DivBy`

The ambient parameter is an implicit normed field $K:\mathrm{Type}_u$, with implicit normed-field instance. The explicit parameters are $x\in K$ and $f\in K[[X]]$.

`DivBy x f` is the proposition

$$
\forall n\in\mathbb N,\qquad \|\operatorname{coeff}_n(f)\|\le \|x\|.
$$

## D14. `Formalism.G.IsFrobLift`

The ambient parameter is an implicit normed field $K:\mathrm{Type}_u$, with implicit normed-field instance. The explicit parameters are $p,q\in\mathbb N$ and a ring endomorphism $\sigma:K\to K$.

`IsFrobLift p q σ` is the proposition

$$
\forall a\in K,\qquad \|a\|\le 1\implies
\|\sigma(a)-a^q\|\le \|(p:K)\|.
$$

## D15. `Formalism.G.IsFunEqType`

The ambient parameter is an implicit normed field $K:\mathrm{Type}_u$, with implicit normed-field instance. The explicit parameters are $p,q\in\mathbb N$, a ring endomorphism $\sigma:K\to K$, and $f\in K[[X]]$.

`IsFunEqType p q σ f` is the proposition

$$
\operatorname{IntegralPS}\!\left(
f-(p:K)^{-1}\cdot \sigma(f)(X^q)
\right).
$$

More explicitly, the series obtained from $f$ by subtracting $(p:K)^{-1}$ times the coefficientwise $\sigma$-image of $f$ substituted at $X^q$ has all coefficients of norm at most $1$.

## D16. `Formalism.G.IsFunEqTypeMv`

The ambient parameter is an implicit normed field $K:\mathrm{Type}_u$, with implicit normed-field instance. The index type $\iota:\mathrm{Type}_v$ is implicit. The explicit parameters are $p,q\in\mathbb N$, a proof $hq:q\ne0$, a ring endomorphism $\sigma:K\to K$, and $\varphi\in K[[X_i:i\in\iota]]$.

`IsFunEqTypeMv p q hq σ φ` is the proposition

$$
\operatorname{IntegralMv}\!\left(
\varphi-(p:K)^{-1}\cdot \operatorname{expand}_q(\sigma(\varphi))
\right),
$$

where `MvPowerSeries.expand q hq` is the multivariate substitution replacing every variable by its $q$-th power, and $\sigma(\varphi)$ is the coefficientwise $\sigma$-image of $\varphi$.

## D17. `Formalism.G.unitBall`

The explicit parameter is $K:\mathrm{Type}_u$. The assumptions are an implicit normed-field instance on $K$ and an implicit ultrametric-distance instance on $K$.

`unitBall K` is the subring of $K$ defined by invoking `Bl.FirstLemmaM.goal1 K` under these instances. By the reference material, its carrier is

$$
\{x\in K\mid \|x\|\le 1\},
$$

with the ring operations inherited from $K$. The definition is noncomputable.

## D18. `Formalism.G.FunctionalEquationSetting`

The explicit parameter is $K:\mathrm{Type}_u$; the normed-field instance on $K$ is implicit. The explicit parameters are $p,q\in\mathbb N$ and a ring endomorphism $\sigma:K\to K$.

`FunctionalEquationSetting K p q σ` is the proposition consisting of:
1. $p$ is prime;
2. there exists $h\in\mathbb N$ with $0<h$ and $q=p^h$;
3. $\|(p:K)\|<1$;
4. $\operatorname{IsFrobLift}(p,q,\sigma)$.

## D19. `Formalism.G.FunEqGroup`

This declaration has no parameters. It is the proposition: for every $K:\mathrm{Type}_u$ with normed-field, ultrametric-distance, and characteristic-zero instances, for all $p,q\in\mathbb N$ and $\sigma:K\to K$, if

$$
\operatorname{FunctionalEquationSetting}(K,p,q,\sigma),
$$

then for every $f\in K[[X]]$ satisfying

$$
\operatorname{constantCoeff}(f)=0,\qquad
\operatorname{coeff}_1(f)=1,\qquad
\operatorname{IsFunEqType}(p,q,\sigma,f),
$$

there exists $F\in K[[X_0,X_1]]$ such that

$$
\operatorname{constantCoeff}(F)=0,\qquad
\operatorname{IntegralMv}(F),\qquad
f(F)=f(X_0)+f(X_1).
$$

The last equality is $f$ substituted into $F$ equals $\mathrm{atX}(f)+\mathrm{atY}(f)$.

## D20. `Formalism.G.FunEqFormalGroup`

This declaration has no parameters. It is the proposition: for every $K:\mathrm{Type}_u$ with normed-field, ultrametric-distance, and characteristic-zero instances, for all $p,q\in\mathbb N$ and $\sigma:K\to K$, if

$$
\operatorname{FunctionalEquationSetting}(K,p,q,\sigma),
$$

then for every $f\in K[[X]]$ satisfying

$$
\operatorname{constantCoeff}(f)=0,\qquad
\operatorname{coeff}_1(f)=1,\qquad
\operatorname{IsFunEqType}(p,q,\sigma,f),
$$

there exists a formal group $F$ over the unit-ball subring $\operatorname{unitBall}(K)$ such that, after mapping $F$ along the inclusion $\operatorname{unitBall}(K)\hookrightarrow K$,

$$
\operatorname{IsLog}(F,f)
$$

holds over $K$.

## D21. `Formalism.G.FunEqHom`

This declaration has no parameters. It is the proposition: for every $K:\mathrm{Type}_u$ with normed-field, ultrametric-distance, and characteristic-zero instances, for all $p,q\in\mathbb N$ and $\sigma:K\to K$, if

$$
\operatorname{FunctionalEquationSetting}(K,p,q,\sigma),
$$

then for all $f,g\in K[[X]]$ such that

$$
\operatorname{constantCoeff}(f)=0,\quad
\operatorname{coeff}_1(f)=1,\quad
\operatorname{IsFunEqType}(p,q,\sigma,f),
$$

and

$$
\operatorname{constantCoeff}(g)=0,\quad
\operatorname{IsFunEqType}(p,q,\sigma,g),
$$

there exists $h\in K[[X]]$ with

$$
\operatorname{constantCoeff}(h)=0,\qquad
\operatorname{IntegralPS}(h),\qquad
f(h)=g.
$$

## D22. `Formalism.G.FunEqSubst`

This declaration has no parameters. It is the proposition: for every $K:\mathrm{Type}_u$ with normed-field, ultrametric-distance, and characteristic-zero instances, for all $p,q\in\mathbb N$, a proof $hq:q\ne0$, and $\sigma:K\to K$, if

$$
\operatorname{FunctionalEquationSetting}(K,p,q,\sigma),
$$

then for every $f\in K[[X]]$ with

$$
\operatorname{constantCoeff}(f)=0,\qquad
\operatorname{IsFunEqType}(p,q,\sigma,f),
$$

for every index type $\iota:\mathrm{Type}_v$ and every $\alpha\in K[[X_i:i\in\iota]]$ satisfying

$$
\operatorname{constantCoeff}(\alpha)=0,\qquad
\operatorname{IntegralMv}(\alpha),
$$

the substituted series $f(\alpha)$ satisfies

$$
\operatorname{IsFunEqTypeMv}(p,q,hq,\sigma,f(\alpha)).
$$

## D23. `Formalism.G.SubstInjective`

This declaration has no parameters. It is the proposition: for every commutative ring $R:\mathrm{Type}_u$, every index type $\iota:\mathrm{Type}_v$, every $f\in R[[X]]$, and every $a,b\in R[[X_i:i\in\iota]]$, if

$$
\operatorname{constantCoeff}(f)=0,\qquad
\operatorname{coeff}_1(f)=1,\qquad
\operatorname{constantCoeff}(a)=0,\qquad
\operatorname{constantCoeff}(b)=0,
$$

and

$$
f(a)=f(b),
$$

then $a=b$.

## D24. `Formalism.G.FunEqCongr`

This declaration has no parameters. It is the proposition: for every $K:\mathrm{Type}_u$ with normed-field, ultrametric-distance, and characteristic-zero instances, for all $p,q\in\mathbb N$ and $\sigma:K\to K$, if

$$
\operatorname{FunctionalEquationSetting}(K,p,q,\sigma),
$$

then for every $f\in K[[X]]$ satisfying

$$
\operatorname{constantCoeff}(f)=0,\qquad
\operatorname{coeff}_1(f)=1,\qquad
\operatorname{IsFunEqType}(p,q,\sigma,f),
$$

for all $\alpha,\beta\in K[[X]]$ satisfying

$$
\operatorname{constantCoeff}(\alpha)=0,\qquad
\operatorname{constantCoeff}(\beta)=0,\qquad
\operatorname{IntegralPS}(\alpha),\qquad
\operatorname{IntegralPS}(\beta),
$$

and for every $r\in\mathbb N$ with $1\le r$,

$$
\operatorname{DivBy}((p:K)^r,\alpha-\beta)
\iff
\operatorname{DivBy}((p:K)^r,f(\alpha)-f(\beta)).
$$

## D25. `Formalism.G.FrobLiftPadic`

This declaration has no parameters. It is the proposition: for every $p\in\mathbb N$ with an instance of $p$ prime,

$$
\operatorname{FunctionalEquationSetting}(\mathbb Q_p,p,p,\operatorname{id}_{\mathbb Q_p})
$$

holds.

## D26. `Formalism.G.FunEqPadic`

This declaration has no parameters. It is the proposition: for every $p\in\mathbb N$ with an instance of $p$ prime, and every $f\in\mathbb Q_p[[X]]$, if

$$
\operatorname{constantCoeff}(f)=0,\qquad
\operatorname{coeff}_1(f)=1,\qquad
\operatorname{IsFunEqType}(p,p,\operatorname{id}_{\mathbb Q_p},f),
$$

then there exists a formal group $F$ over $\mathbb Z_p$ such that, after mapping $F$ along the canonical coefficient ring homomorphism $\mathbb Z_p\to\mathbb Q_p$,

$$
\operatorname{IsLog}(F,f)
$$

holds over $\mathbb Q_p$.

## D27. `Formalism.G.ltLog`

The explicit parameter is $p\in\mathbb N$, with an implicit instance of $p$ prime.

`ltLog p` is the univariate power series over $\mathbb Q_p$ whose $n$-th coefficient is

$$
\begin{cases}
(n:\mathbb Q_p)^{-1}, & \text{if there exists }k\in\mathbb N\text{ with }p^k=n,\\
0, & \text{otherwise}.
\end{cases}
$$

The exponent $k$ is allowed to be $0$. The definition is noncomputable.

## D28. `Formalism.G.LubinTateExample`

This declaration has no parameters. It is the proposition: for every $p\in\mathbb N$ with an instance of $p$ prime, there exists a formal group $F$ over $\mathbb Z_p$ such that

$$
\operatorname{IsLog}(F,\operatorname{ltLog} p)
$$

holds after mapping $F$ along the canonical coefficient homomorphism $\mathbb Z_p\to\mathbb Q_p$, and there exists $e\in\mathbb Z_p[[X]]$ such that

$$
\operatorname{IsHom}(F,F,e),\qquad
\operatorname{coeff}_1(e)=(p:\mathbb Z_p),
$$

and for every $n\in\mathbb N$,

$$
(p:\mathbb Z_p)\mid \operatorname{coeff}_n(e-X^p),
$$

where divisibility is in the ring $\mathbb Z_p$.

## D29. `Formalism.G.gauss`

The ambient parameters are an implicit normed field $K:\mathrm{Type}_u$ and an implicit index type $\iota:\mathrm{Type}_v$. The explicit parameters are $c\in\mathbb R$ and $F\in K[[X_i:i\in\iota]]$.

`gauss c F` is the real number defined by the Mathlib Gauss norm

$$
\operatorname{gaussNorm}(|\cdot|,(i\mapsto c),F),
$$

where $|\cdot|$ is the norm on $K$ and every variable is given the same weight $c$. It is an abbreviation and is noncomputable.

## D30. `Formalism.G.HasGauss`

The ambient parameters are an implicit normed field $K:\mathrm{Type}_u$ and an implicit index type $\iota:\mathrm{Type}_v$. The explicit parameters are $c\in\mathbb R$ and $F\in K[[X_i:i\in\iota]]$.

`HasGauss c F` is the proposition defined by the Mathlib predicate

$$
\operatorname{HasGaussNorm}(|\cdot|,(i\mapsto c),F),
$$

with the same norm on $K$ and constant weight $c$ on all variables. It is an abbreviation.

## D31. `Formalism.G.LemmaBGauss`

This declaration has no parameters. It is the proposition: for every $K:\mathrm{Type}_u$ with normed-field and ultrametric-distance instances, every $\iota:\mathrm{Type}_v$, every $n\in\mathbb N$, and every $c,P\in\mathbb R$, if

$$
0\le c,\qquad 1\le P,
$$

then for every

$$
u\in K[[X_i:i\in\iota]],\quad
S:\operatorname{Finset}(\operatorname{Fin} n)\to K[[X_i:i\in\iota]],\quad
A:\operatorname{Fin} n\to K[[X_i:i\in\iota]],\quad
Jf:\operatorname{Finset}(\operatorname{Fin} n),
$$

if

$$
\operatorname{HasGauss}(c,u),\qquad \operatorname{gauss}(c,u)\le1,
$$

$$
\forall J,\quad
\operatorname{HasGauss}(c,S(J))\ \text{and}\ \operatorname{gauss}(c,S(J))\le1,
$$

$$
\forall j,\quad \operatorname{HasGauss}(c,A(j)),
$$

$$
\forall j,\ j\notin Jf\implies \operatorname{gauss}(c,A(j))\le1,
$$

$$
\forall j,\ j\in Jf\implies \operatorname{gauss}(c,A(j))\le P,
$$

then, writing

$$
T=u\cdot \sum_{J:\operatorname{Finset}(\operatorname{Fin} n)} S(J)\prod_{j\in J} A(j),
$$

one has

$$
\operatorname{HasGauss}(c,T)
$$

and

$$
\operatorname{gauss}(c,T)\le P^{|Jf|}.
$$

Here $|Jf|$ is the cardinality of $Jf$, and the sum and products are taken in the multivariate power-series ring.

## D32. `Formalism.G.CauchyCoeff`

This declaration has no parameters. It is the proposition: for every $K:\mathrm{Type}_u$ with a normed-field instance, every $\iota:\mathrm{Type}_v$, every $c\in\mathbb R$, every $F\in K[[X_i:i\in\iota]]$, and every finitely supported multi-index $\alpha:\iota\to_{\mathrm{fin}}\mathbb N$, if

$$
0\le c
\quad\text{and}\quad
\operatorname{HasGauss}(c,F),
$$

then

$$
\|\operatorname{coeff}_\alpha(F)\|\, c^{\deg\alpha}
\le \operatorname{gauss}(c,F),
$$

where $\deg\alpha$ is the total degree of the multi-index $\alpha$.

## D33. `Formalism.G.iterPderiv`

The ambient parameters are an implicit commutative ring $K:\mathrm{Type}_u$ with implicit commutative-ring instance, and an implicit $r\in\mathbb N$. The explicit parameter is $\alpha:\operatorname{Fin} r\to\mathbb N$.

`iterPderiv α` is the $K$-linear endomorphism of $K[[X_0,\dots,X_{r-1}]]$ given by the product, in the monoid of $K$-linear endomorphisms, over $i=0,\dots,r-1$ of the $\alpha(i)$-fold iterate of the partial derivative with respect to the $i$-th variable:

$$
\partial_0^{\alpha(0)}\circ\cdots\circ\partial_{r-1}^{\alpha(r-1)}.
$$

The product is the list product over `finRange r`; since partial derivatives commute, this is mathematically the iterated partial derivative.

## D34. `Formalism.G.IterPderivConst`

This declaration has no parameters. It is the proposition: for every commutative ring $K:\mathrm{Type}_u$, every $r\in\mathbb N$, every $\alpha:\operatorname{Fin} r\to\mathbb N$, and every $F\in K[[X_0,\dots,X_{r-1}]]$,

$$
\operatorname{constantCoeff}(\operatorname{iterPderiv}_\alpha(F))
=
\left(\prod_{i=0}^{r-1} \alpha(i)! : K\right)
\cdot
\operatorname{coeff}_{\alpha}(F),
$$

where the coefficient on the right is taken at the finitely supported multi-index corresponding to the function $\alpha$, and the factorial product is first computed in $\mathbb N$ and then cast to $K$.

## D35. `Formalism.G.LemmaB`

This declaration has no parameters. It is the proposition: for every $K:\mathrm{Type}_u$ with normed-field and ultrametric-distance instances, every $r,n\in\mathbb N$, and every $c_0,P\in\mathbb R$, if

$$
0<c_0,\qquad 1\le P,
$$

then for every

$$
u\in K[[X_0,\dots,X_{r-1}]],\quad
S:\operatorname{Finset}(\operatorname{Fin} n)\to K[[X_0,\dots,X_{r-1}]],\quad
A:\operatorname{Fin} n\to K[[X_0,\dots,X_{r-1}]],\quad
Jf:\operatorname{Finset}(\operatorname{Fin} n),
$$

if

$$
\operatorname{HasGauss}(c_0,u),\qquad \operatorname{gauss}(c_0,u)\le1,
$$

$$
\forall J,\quad
\operatorname{HasGauss}(c_0,S(J))\ \text{and}\ \operatorname{gauss}(c_0,S(J))\le1,
$$

$$
\forall j,\quad \operatorname{HasGauss}(c_0,A(j)),
$$

$$
\forall j,\ j\notin Jf\implies \operatorname{gauss}(c_0,A(j))\le1,
$$

$$
\forall j,\ j\in Jf\implies \operatorname{gauss}(c_0,A(j))\le P,
$$

then for every $\alpha:\operatorname{Fin} r\to\mathbb N$, writing

$$
T=u\cdot \sum_{J:\operatorname{Finset}(\operatorname{Fin} n)} S(J)\prod_{j\in J} A(j),
$$

one has

$$
\left\|\operatorname{constantCoeff}\bigl(\operatorname{iterPderiv}_\alpha(T)\bigr)\right\|
\, c_0^{\sum_{i=0}^{r-1}\alpha(i)}
\le
\left\|\left(\prod_{i=0}^{r-1}\alpha(i)! : K\right)\right\|
\, P^{|Jf|}.
$$

Here $|Jf|$ is the cardinality of $Jf$, and the sum and products are taken in the multivariate power-series ring.
