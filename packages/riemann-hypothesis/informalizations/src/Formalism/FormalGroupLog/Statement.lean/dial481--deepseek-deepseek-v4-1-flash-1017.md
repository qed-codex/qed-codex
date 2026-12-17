---
module: "src/Formalism/FormalGroupLog/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development sets up the formal-group and functional-equation framework underlying Lubin–Tate theory. The central objects are formal group laws, their homomorphisms, and their logarithms. The development records the identity and composition laws for homomorphisms, the equivalence between logarithms and normalized homomorphisms to the additive formal group, uniqueness of logarithms over algebras over the rationals, and commutativity of formal group laws over such algebras. It then introduces the nonarchimedean functional-equation setting, states existence results for integral formal group laws and $p$-adic formal groups, and formulates the Lubin–Tate example. Finally, it defines weighted Gauss norms and records the coefficient estimate and the estimate known as Lemma B. All named assertions below are defined as propositions without proofs in this module.

Throughout, $R$ is a commutative ring. We write $R[[T]]$ for one-variable formal power series and $R[[X_1,\ldots,X_r]]$ for multivariate formal power series. A formal group law $\mathbf F$ over $R$ has underlying bivariate series $F(X,Y)$. The additive formal group law is denoted $\mathbb G_a$, with series $X+Y$. Coefficients are written $[T^n]f$ and $[X^\alpha]H$; constant terms are $[T^0]f$ and $[X^0]H$. For a multiindex $\alpha$, write $|\alpha|=\sum_i \alpha_i$.

<!-- lean: Formalism.G.atX -->
<!-- lean: Formalism.G.atY -->
**Definition 1 (Coordinate substitutions).** For $f(T)\in R[[T]]$, let $f(X)$ be the two-variable series obtained by substituting $T\mapsto X$, and let $f(Y)$ be the series obtained by substituting $T\mapsto Y$. Thus, if $f(T)=\sum a_nT^n$, then

$$
f(X)=\sum a_nX^n,\qquad f(Y)=\sum a_nY^n.
$$

These are the first and second coordinate substitutions.

<!-- lean: Formalism.G.IsHom -->
**Definition 2 (Homomorphism of formal group laws).** Let $\mathbf F,\mathbf G$ be formal group laws over $R$ and let $f\in R[[T]]$. Then $f$ is a homomorphism from $\mathbf F$ to $\mathbf G$ if $f(0)=0$ and

$$
f(F(X,Y))=G(f(X),f(Y)).
$$

Here $f(F(X,Y))$ means that the bivariate series $F(X,Y)$ is substituted for $T$ in $f$.

<!-- lean: Formalism.G.IsLog -->
**Definition 3 (Logarithm).** A series $f\in R[[T]]$ is a logarithm for $\mathbf F$ if $f(0)=0$, $[T^1]f=1$, and

$$
f(F(X,Y))=f(X)+f(Y).
$$

<!-- lean: Formalism.G.HomId -->
**Definition 4 (Identity homomorphism property).** The development records the assertion that for every commutative ring $R$ and every formal group law $\mathbf F$ over $R$, the identity series $T$ is a homomorphism from $\mathbf F$ to itself. Equivalently, $T(0)=0$ and

$$
T(F(X,Y))=F(T(X),T(Y)).
$$

<!-- lean: Formalism.G.HomComp -->
**Definition 5 (Composition property).** The development records the assertion that if $f:\mathbf F\to\mathbf G$ and $g:\mathbf G\to\mathbf H$ are homomorphisms of formal group laws over $R$, then the substitution $g(f(T))$, applying $f$ first and then $g$, is a homomorphism from $\mathbf F$ to $\mathbf H$.

<!-- lean: Formalism.G.LogIffHomGa -->
**Definition 6 (Logarithms as normalized homomorphisms to $\mathbb G_a$).** The development records the assertion that for any formal group law $\mathbf F$ over $R$ and any $f\in R[[T]]$, the series $f$ is a logarithm for $\mathbf F$ if and only if $f$ is a homomorphism from $\mathbf F$ to the additive formal group law $\mathbb G_a$ and $[T^1]f=1$.

<!-- lean: Formalism.G.LogDeterminesLaw -->
**Definition 7 (A logarithm determines the law).** The development records the assertion that if a one-variable series $f$ is a logarithm for two formal group laws $\mathbf F$ and $\mathbf G$ over $R$, then $\mathbf F=\mathbf G$.

<!-- lean: Formalism.G.LogExistsUnique -->
**Definition 8 (Existence and uniqueness over $\mathbb Q$-algebras).** The development records the assertion that if $R$ is a commutative algebra over $\mathbb Q$, then every formal group law over $R$ has a unique logarithm.

<!-- lean: Formalism.G.IsCommOfRat -->
**Definition 9 (Commutativity over $\mathbb Q$-algebras).** The development records the assertion that if $R$ is a commutative algebra over $\mathbb Q$, then every formal group law over $R$ is commutative, that is, its bivariate series satisfies

$$
F(X,Y)=F(Y,X).
$$

For a natural number $p$ and a field $K$, we write $\pi$ for the image of $p$ in $K$ when it is regarded as a field element.

<!-- lean: Formalism.G.IntegralPS -->
**Definition 10 (Integral one-variable series).** Let $K$ be a normed field. A series $f\in K[[T]]$ is integral if every coefficient has norm at most $1$:

$$
\lVert [T^n]f\rVert\le 1\qquad\text{for all }n\ge0.
$$

<!-- lean: Formalism.G.IntegralMv -->
**Definition 11 (Integral multivariate series).** For an index set $\iota$, a multivariate series $H\in K[[X_i:i\in\iota]]$ is integral if every coefficient has norm at most $1$:

$$
\lVert [X^\alpha]H\rVert\le 1
$$

for every finitely supported multiindex $\alpha$.

<!-- lean: Formalism.G.DivBy -->
**Definition 12 (Coefficientwise divisibility bound).** For $\lambda\in K$ and $f\in K[[T]]$, the development records the condition that $\lambda$ divides $f$ in the coefficientwise norm sense if

$$
\lVert [T^n]f\rVert\le \lVert \lambda\rVert\qquad\text{for all }n\ge0.
$$

We denote this relation by $\lambda \mid_{\mathrm{coef}} f$.

<!-- lean: Formalism.G.IsFrobLift -->
**Definition 13 (Approximate Frobenius lift).** Let $p,q$ be natural numbers and let $\sigma:K\to K$ be a ring endomorphism. Then $\sigma$ is a $q$-Frobenius lift modulo $p$ if for every $a\in K$ with $\lVert a\rVert\le1$,

$$
\lVert \sigma(a)-a^q\rVert\le \lVert \pi\rVert,
$$

where $\pi$ is the image of $p$ in $K$.

<!-- lean: Formalism.G.IsFunEqType -->
**Definition 14 (One-variable functional-equation type).** Let $\sigma_*$ denote coefficientwise application of $\sigma$ to a power series. A series $f\in K[[T]]$ is of $(p,q,\sigma)$-functional-equation type if

$$
f(T)-\pi^{-1}(\sigma_*f)(T^q)
$$

is integral. Here $\pi^{-1}$ is the inverse in $K$ of the image of $p$.

<!-- lean: Formalism.G.IsFunEqTypeMv -->
**Definition 15 (Multivariate functional-equation type).** Let $\iota$ be an index set and let $q\ne0$. For a multivariate series $\phi\in K[[X_i:i\in\iota]]$, let $\phi(X_i^q)$ denote the series obtained by replacing each variable $X_i$ by $X_i^q$. Then $\phi$ is of multivariate $(p,q,\sigma)$-functional-equation type if

$$
\phi(X)-\pi^{-1}\sigma_*(\phi)(X_i^q)
$$

is integral.

<!-- lean: Formalism.G.unitBall -->
**Definition 16 (Closed unit ball).** If $K$ is a normed field whose norm satisfies the ultrametric inequality, then the closed unit ball

$$
\mathcal O_K=\{a\in K:\lVert a\rVert\le1\}
$$

is a subring of $K$. It is closed under addition because $\lVert a+b\rVert\le\max(\lVert a\rVert,\lVert b\rVert)$, and under multiplication because the norm is multiplicative.

<!-- lean: Formalism.G.FunctionalEquationSetting -->
**Definition 17 (Functional-equation setting).** For a normed field $K$, natural numbers $p,q$, and a ring endomorphism $\sigma:K\to K$, the functional-equation setting holds if:

1. $p$ is prime;
2. $q=p^h$ for some positive integer $h$;
3. $\lVert \pi\rVert<1$, where $\pi$ is the image of $p$ in $K$;
4. $\sigma$ is a $q$-Frobenius lift modulo $p$.

<!-- lean: Formalism.G.FunEqGroup -->
**Definition 18 (Construction of an integral group law from a functional equation).** Let $K$ be a normed field with ultrametric norm and characteristic zero. Let $p,q,\sigma$ satisfy the functional-equation setting. Let $f\in K[[T]]$ satisfy $f(0)=0$, $[T^1]f=1$, and the one-variable $(p,q,\sigma)$-functional-equation condition. The development records the assertion that there exists a two-variable series $F\in K[[X,Y]]$ with zero constant term and all coefficients of norm at most $1$ such that

$$
f(F(X,Y))=f(X)+f(Y).
$$

<!-- lean: Formalism.G.FunEqFormalGroup -->
**Definition 19 (Integral formal group law with prescribed logarithm).** Under the same hypotheses as Definition 18, the development records the assertion that there exists a formal group law $\mathbf F$ over the closed unit ball $\mathcal O_K$ such that, after base change along the inclusion $\mathcal O_K\hookrightarrow K$, the series $f$ is a logarithm of the resulting formal group law over $K$.

<!-- lean: Formalism.G.FunEqHom -->
**Definition 20 (Solving $f(h)=g$).** Under the same hypotheses, let $f,g\in K[[T]]$ satisfy:

- $f(0)=0$, $[T^1]f=1$, and $f$ is of $(p,q,\sigma)$-functional-equation type;
- $g(0)=0$ and $g$ is of $(p,q,\sigma)$-functional-equation type.

Then the development records the assertion that there exists $h\in K[[T]]$ with $h(0)=0$ and integral coefficients such that

$$
f(h(T))=g(T).
$$

<!-- lean: Formalism.G.FunEqSubst -->
**Definition 21 (Substitution preserves the multivariate functional equation).** Let $K$ be a normed field with ultrametric norm and characteristic zero. Let $p,q,\sigma$ satisfy the functional-equation setting, with $q\ne0$. Let $f\in K[[T]]$ satisfy $f(0)=0$ and the one-variable $(p,q,\sigma)$-functional-equation condition. For any index set $\iota$ and any integral multivariate series $\phi\in K[[X_i:i\in\iota]]$ with zero constant term, the development records the assertion that the substituted series $f(\phi)$ is of multivariate $(p,q,\sigma)$-functional-equation type.

<!-- lean: Formalism.G.SubstInjective -->
**Definition 22 (Injectivity of substitution).** Let $R$ be a commutative ring, let $\iota$ be an index set, and let $f\in R[[T]]$ satisfy $f(0)=0$ and $[T^1]f=1$. If $U,V\in R[[X_i:i\in\iota]]$ have zero constant term and $f(U)=f(V)$, then $U=V$. The development records this assertion.

<!-- lean: Formalism.G.FunEqCongr -->
**Definition 23 (Congruence preservation).** Let $K$ be a normed field with ultrametric norm and characteristic zero. Let $p,q,\sigma$ satisfy the functional-equation setting. Let $f\in K[[T]]$ satisfy $f(0)=0$, $[T^1]f=1$, and the one-variable $(p,q,\sigma)$-functional-equation condition. Let $h_1,h_2\in K[[T]]$ have zero constant term and integral coefficients. For every integer $r\ge1$, the development records the equivalence

$$
\pi^r \mid_{\mathrm{coef}} (h_1-h_2)
\quad\Longleftrightarrow\quad
\pi^r \mid_{\mathrm{coef}} (f(h_1)-f(h_2)),
$$

where $\pi$ is the image of $p$ in $K$.

<!-- lean: Formalism.G.FrobLiftPadic -->
**Definition 24 (The $p$-adic functional-equation setting).** The development records the assertion that for every prime $p$, the functional-equation setting holds for $K=\mathbb Q_p$, the same $p$ as the prime, $q=p$, and $\sigma$ the identity endomorphism of $\mathbb Q_p$. Explicitly, $\lVert \pi\rVert_p<1$, and for every $a\in\mathbb Z_p$,

$$
\lVert a-a^p\rVert_p\le \lVert \pi\rVert_p,
$$

where $\pi$ is the image of $p$ in $\mathbb Q_p$ and $\mathbb Z_p$ is the closed unit ball of $\mathbb Q_p$.

<!-- lean: Formalism.G.FunEqPadic -->
**Definition 25 ($p$-adic formal group law).** The development records the assertion that for every prime $p$ and every $f\in\mathbb Q_p[[T]]$ with $f(0)=0$, $[T^1]f=1$, and the one-variable $(p,p,\mathrm{id})$-functional-equation condition, there exists a formal group law $\mathbf F$ over $\mathbb Z_p$ such that, after base change along the coefficient inclusion $\mathbb Z_p\hookrightarrow\mathbb Q_p$, the series $f$ is a logarithm of $\mathbf F$.

<!-- lean: Formalism.G.ltLog -->
**Definition 26 (The Lubin–Tate logarithm series).** For a prime $p$, define $\ell_p\in\mathbb Q_p[[T]]$ by

$$
\ell_p(T)=\sum_{k\ge0}\frac{1}{p^k}T^{p^k}.
$$

Equivalently, its coefficient of $T^n$ is $1/n$ when $n$ is a nonnegative power of $p$, including $p^0=1$, and is $0$ otherwise.

<!-- lean: Formalism.G.LubinTateExample -->
**Definition 27 (Lubin–Tate example).** The development records the assertion that for every prime $p$ there exists a formal group law $\mathbf F$ over $\mathbb Z_p$ such that:

1. the series $\ell_p$ is a logarithm of $\mathbf F$ after base change to $\mathbb Q_p$;
2. there is an endomorphism $e$ of $\mathbf F$ over $\mathbb Z_p$ with $[T^1]e$ equal to the image of $p$ in $\mathbb Z_p$;
3. for every $n\ge0$, the coefficient of $T^n$ in $e(T)-T^p$ is divisible by $p$ in $\mathbb Z_p$.

<!-- lean: Formalism.G.gauss -->
**Definition 28 (Gauss norm).** Let $K$ be a normed field, let $\iota$ be an index set, and let $c\in\mathbb R$. For a multivariate series $H\in K[[X_i:i\in\iota]]$, define the weighted Gauss norm

$$
\operatorname{gauss}_c(H)
=
\sup_{\alpha}\lVert [X^\alpha]H\rVert\, c^{|\alpha|},
$$

where $\alpha$ runs over finitely supported multiindices and $|\alpha|=\sum_i\alpha_i$. In the intended applications $c\ge0$.

<!-- lean: Formalism.G.HasGauss -->
**Definition 29 (Finite Gauss norm).** A multivariate series $H$ is said to have finite $c$-Gauss norm if the weighted coefficient family

$$
\lVert [X^\alpha]H\rVert\, c^{|\alpha|}
$$

is bounded above. We write $\mathcal G_c(H)$ for this condition. In the applications below $c\ge0$.

<!-- lean: Formalism.G.LemmaBGauss -->
**Definition 30 (Lemma B for Gauss norms).** This proposition asserts that for every normed field $K$ with ultrametric norm, index set $\iota$, natural number $n$, real numbers $c,P\in\mathbb R$ with $0\le c$ and $1\le P$, multivariate series $u$, $S_J$ (for finite subsets $J\subseteq\{1,\ldots,n\}$), and $A_j$ (for $j\in\{1,\ldots,n\}$) over $K$, and finite subset $J_f\subseteq\{1,\ldots,n\}$ of cardinality $|J_f|$, if

- $\mathcal G_c(u)$ and $\operatorname{gauss}_c(u)\le1$;
- for every finite $J$, $\mathcal G_c(S_J)$ and $\operatorname{gauss}_c(S_J)\le1$;
- for every $j$, $\mathcal G_c(A_j)$;
- $\operatorname{gauss}_c(A_j)\le1$ for $j\notin J_f$, and $\operatorname{gauss}_c(A_j)\le P$ for $j\in J_f$,

then

$$
\mathcal G_c\!\left(
u\sum_{J\subseteq\{1,\ldots,n\}} S_J\prod_{j\in J}A_j
\right)
$$

and

$$
\operatorname{gauss}_c\!\left(
u\sum_{J\subseteq\{1,\ldots,n\}} S_J\prod_{j\in J}A_j
\right)
\le P^{|J_f|}.
$$

<!-- lean: Formalism.G.CauchyCoeff -->
**Definition 31 (Cauchy coefficient estimate).** This proposition asserts that for every normed field $K$, index set $\iota$, real $c\ge0$, and $H\in K[[X_i:i\in\iota]]$, if $\mathcal G_c(H)$, then for every finitely supported multiindex $\alpha$,

$$
\lVert [X^\alpha]H\rVert\, c^{|\alpha|}
\le
\operatorname{gauss}_c(H).
$$

<!-- lean: Formalism.G.iterPderiv -->
**Definition 32 (Iterated partial derivative).** Let $K$ be a commutative ring, let $r\ge0$, and let $\alpha=(\alpha_1,\ldots,\alpha_r)\in\mathbb N^r$. On $K[[X_1,\ldots,X_r]]$ define the endomorphism

$$
\partial^\alpha
=
\partial_{X_1}^{\alpha_1}\cdots \partial_{X_r}^{\alpha_r}.
$$

The development uses the product of the corresponding powers of the partial derivative operators; since these operators commute, the order of the product is immaterial.

<!-- lean: Formalism.G.IterPderivConst -->
**Definition 33 (Constant term of an iterated derivative).** This proposition asserts that for every commutative ring $K$, $r\ge0$, $\alpha\in\mathbb N^r$, and $F\in K[[X_1,\ldots,X_r]]$,

$$
[X^0](\partial^\alpha F)
=
\left(\prod_{i=1}^r \alpha_i!\right)[X^\alpha]F,
$$

where the factorial product is viewed as an element of $K$.

<!-- lean: Formalism.G.LemmaB -->
**Definition 34 (Lemma B).** This proposition asserts that for every normed field $K$ with ultrametric norm, natural numbers $r,n$, real numbers $c_0,P\in\mathbb R$ with $c_0>0$ and $1\le P$, multivariate series $u$, $S_J$ (for finite subsets $J\subseteq\{1,\ldots,n\}$), and $A_j$ (for $j\in\{1,\ldots,n\}$) in $r$ variables over $K$, and finite subset $J_f\subseteq\{1,\ldots,n\}$ of cardinality $|J_f|$, if

- $\mathcal G_{c_0}(u)$ and $\operatorname{gauss}_{c_0}(u)\le1$;
- for every finite $J$, $\mathcal G_{c_0}(S_J)$ and $\operatorname{gauss}_{c_0}(S_J)\le1$;
- for every $j$, $\mathcal G_{c_0}(A_j)$;
- $\operatorname{gauss}_{c_0}(A_j)\le1$ for $j\notin J_f$, and $\operatorname{gauss}_{c_0}(A_j)\le P$ for $j\in J_f$,

then for every $\alpha\in\mathbb N^r$,

$$
\left\lVert
[X^0]\left(
\partial^\alpha\left(
u\sum_{J\subseteq\{1,\ldots,n\}} S_J\prod_{j\in J}A_j
\right)
\right)
\right\rVert
c_0^{|\alpha|}
\le
\left\lVert
\left(\prod_{i=1}^r \alpha_i!\right)
\right\rVert
P^{|J_f|}.
$$

Here $|\alpha|=\sum_{i=1}^r\alpha_i$.
