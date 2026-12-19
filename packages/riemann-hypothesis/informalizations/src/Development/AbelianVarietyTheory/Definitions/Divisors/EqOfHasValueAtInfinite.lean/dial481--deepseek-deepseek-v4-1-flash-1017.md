---
module: "src/Development/AbelianVarietyTheory/Definitions/Divisors/EqOfHasValueAtInfinite.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the rational-function and analytic formalism used for Godement–Jacquet zeta integrals over nonarchimedean local fields. The central objects are a value relation for rational functions, functions that are eventually represented by rational functions along the exponential curve $z\mapsto b^{-z}$, and the zeta integral of a matrix function and a function on the general linear group. The main uniqueness results say that a zeta integral determines at most one representing rational function and at most one continuous value at a point. The central idea is that two rational functions agreeing on an infinite set are equal, while the exponential curve $b^{-t}$ with $b>1$ supplies an infinite set on which eventual agreement can be tested. The module also establishes the explicit formula for the normalized absolute value on a nonarchimedean local field in terms of the residue cardinal and the normalized order, and proves that certain coset indicators are locally constant and compactly supported.

## 1. Rational functions and value at a point

<!-- lean: GlobalTheory.LGrp.HasValueAt -->
Let $\mathbb{C}(T)$ be the field of rational functions over $\mathbb{C}$, and let $\mathbb{C}[T]$ be the polynomial ring. For $R\in\mathbb{C}(T)$ and $\alpha,w\in\mathbb{C}$, we say that $R$ has value $w$ at $\alpha$ if, writing $R=P/Q$ in lowest terms with monic denominator $Q$ (coprime to $P$), one has $Q(\alpha)\neq 0$ and $w=R(\alpha)$. Equivalently, the reduced denominator of $R$ does not vanish at $\alpha$ and $w$ is the evaluation of $R$ at $\alpha$.

<!-- lean: GlobalTheory.LGrp.HasValueAt.unique -->
**Lemma (uniqueness of value).** If $R$ has value $w$ at $\alpha$ and also value $w'$ at $\alpha$, then $w=w'$. This is immediate from the definition.

<!-- lean: GlobalTheory.LGrp.hasValueAt_iff -->
**Lemma (characterization by two polynomials).** The rational function $R$ has value $w$ at $\alpha$ if and only if there exist polynomials $P,Q\in\mathbb{C}[T]$ such that $Q(\alpha)\neq 0$, $R=P/Q$ in $\mathbb{C}(T)$, and

$$
w\,Q(\alpha)=P(\alpha).
$$

Indeed, one direction uses the numerator and denominator of $R$ and clears denominators; the other direction writes $R=P/Q$ and uses the nonvanishing of $Q(\alpha)$ to identify the evaluation.

**Basic values.**

<!-- lean: GlobalTheory.LGrp.hasValueAt_algebraMap -->
- For every polynomial $P\in\mathbb{C}[T]$, its image in $\mathbb{C}(T)$ has value $P(\alpha)$ at $\alpha$.

<!-- lean: GlobalTheory.LGrp.hasValueAt_C -->
- In particular, the constant rational function $\lambda$ has value $\lambda$ at every $\alpha$.

<!-- lean: GlobalTheory.LGrp.hasValueAt_one -->
- The constant function $1$ has value $1$.

<!-- lean: GlobalTheory.LGrp.hasValueAt_X -->
- The indeterminate $T$ has value $\alpha$.

<!-- lean: GlobalTheory.LGrp.HasValueAt.add -->
<!-- lean: GlobalTheory.LGrp.HasValueAt.mul -->
**Lemma (closure under addition and multiplication).** If $R$ has value $w_1$ at $\alpha$ and $R'$ has value $w_2$ at $\alpha$, then $R+R'$ has value $w_1+w_2$ at $\alpha$, and $RR'$ has value $w_1w_2$ at $\alpha$. The proof uses the polynomial characterization and clears denominators; the hypothesis that the denominators do not vanish at $\alpha$ ensures that the resulting denominator is nonzero.

<!-- lean: GlobalTheory.LGrp.HasValueAt.inv -->
**Lemma (inverse).** If $R$ has value $w$ at $\alpha$ and $w\neq 0$, then $R^{-1}$ has value $w^{-1}$ at $\alpha$. The condition $w\neq 0$ is used to ensure that the reciprocal value is defined.

<!-- lean: GlobalTheory.LGrp.HasValueAt.neg -->
**Lemma (negation and subtraction).** If $R$ has value $w$ at $\alpha$, then $-R$ has value $-w$ at $\alpha$.

<!-- lean: GlobalTheory.LGrp.HasValueAt.sub -->
If $R$ has value $w_1$ and $R'$ has value $w_2$ at $\alpha$, then $R-R'$ has value $w_1-w_2$ at $\alpha$.

<!-- lean: GlobalTheory.LGrp.HasValueAt.pow -->
**Lemma (powers).** If $R$ has value $w$ at $\alpha$, then for every $j\in\mathbb{N}$, $R^j$ has value $w^j$ at $\alpha$.

<!-- lean: GlobalTheory.LGrp.HasValueAt.zpow -->
If moreover $w\neq 0$, then for every $m\in\mathbb{Z}$, $R^m$ has value $w^m$ at $\alpha$. The nonzero condition is used exactly to pass from nonnegative powers to negative powers via the inverse lemma.

<!-- lean: GlobalTheory.LGrp.HasValueAt.multiset_prod -->
**Lemma (multiset products).** Let $\mathcal{M}$ be a finite multiset of indices, and for each index $i$ let $R_i$ be a rational function and $w_i\in\mathbb{C}$. If $R_i$ has value $w_i$ at $\alpha$ for every $i\in\mathcal{M}$, then the product $\prod_{i\in\mathcal{M}}R_i$ has value $\prod_{i\in\mathcal{M}}w_i$ at $\alpha$.

<!-- lean: GlobalTheory.LGrp.eq_of_hasValueAt_infinite -->
**Helper fact (equality from infinitely many common values).** Let $E\subseteq\mathbb{C}$ be an infinite set. Suppose that for every $\alpha\in E$ there is a complex number $w_\alpha$ such that both $R$ and $R'$ have value $w_\alpha$ at $\alpha$. Then $R=R'$. Indeed, for each $\alpha\in E$, the difference $R-R'$ has value $0$ at $\alpha$, meaning its denominator does not vanish at $\alpha$ while its evaluation is $0$, so its numerator vanishes at $\alpha$. Thus the numerator of $R-R'$ has infinitely many roots, hence is the zero polynomial, and therefore $R-R'=0$.

## 2. Eventual rational representation along an exponential curve

<!-- lean: GlobalTheory.LGrp.IsRatIn -->
Let $b$ be a natural number, $F:\mathbb{C}\to\mathbb{C}$ a function, and $R\in\mathbb{C}(T)$ a rational function. We say that $F$ is eventually represented by $R$ along $b^{-z}$ if there exists a real number $r$ such that for every $z\in\mathbb{C}$ with $\operatorname{Re}(z)>r$, the rational function $R$ has value $F(z)$ at $b^{-z}$. Here $b^{-z}$ denotes the complex power of the natural number $b$ (with the convention $0^{-z}=0$ for $z\neq 0$ and $0^0=1$).

<!-- lean: GlobalTheory.LGrp.IsRatIn.unique -->
**Lemma (uniqueness of eventual rational representation).** Suppose $b\ge 2$. If $F$ is eventually represented by both $R$ and $R'$, then $R=R'$. For real $t$ sufficiently large, the map $t\mapsto b^{-t}$ is injective because $b>1$, and its image is infinite. At those points $R$ and $R'$ have the common value $F(t)$, so the previous infinite-common-values lemma gives $R=R'$. The hypothesis $b\ge 2$ is used precisely to ensure $b>1$ and hence injectivity and infiniteness.

<!-- lean: GlobalTheory.LGrp.IsRatIn.add -->
**Lemma (addition).** If $F$ is eventually represented by $R$ and $H$ is eventually represented by $R'$, then $F+H$ is eventually represented by $R+R'$. The threshold is the maximum of the two thresholds.

<!-- lean: GlobalTheory.LGrp.IsRatIn.mul -->
**Lemma (multiplication).** If $F$ is eventually represented by $R$ and $H$ is eventually represented by $R'$, then $FH$ is eventually represented by $RR'$. Again the threshold is the maximum of the two thresholds.

<!-- lean: GlobalTheory.LGrp.HasContValue -->
Let $b$ be a natural number, $F:\mathbb{C}\to\mathbb{C}$ a function, and $z_0,w\in\mathbb{C}$. We say that $F$ has continuous value $w$ at $z_0$ along $b^{-z}$ if there exists a rational function $R$ such that $F$ is eventually represented by $R$ along $b^{-z}$ and $R$ has value $w$ at $b^{-z_0}$.

<!-- lean: GlobalTheory.LGrp.HasContValue.unique -->
**Theorem (uniqueness of continuous value).** Suppose $b\ge 2$. If $F$ has continuous value $w$ at $z_0$ and also continuous value $w'$ at $z_0$, then $w=w'$. Indeed, let $R$ and $R'$ be the eventual rational representatives. The hypothesis $b\ge 2$ gives $R=R'$ by uniqueness of eventual rational representation. Then $R$ has two values at the same point $b^{-z_0}$, so the value is unique.

<!-- lean: GlobalTheory.LGrp.IsLaurentPoly -->
A rational function $R\in\mathbb{C}(T)$ is called a Laurent polynomial if there exist $m\in\mathbb{N}$ and $P\in\mathbb{C}[T]$ such that $R\,T^m=P$ in $\mathbb{C}(T)$. Equivalently, $R=P/T^m$ for some polynomial $P$ and some nonnegative integer $m$.

## 3. Substitution, scaling, and reflection

<!-- lean: GlobalTheory.LGrp.substRat -->
Let $a\in\mathbb{C}(T)$ be transcendental over $\mathbb{C}$. There is a unique $\mathbb{C}$-algebra endomorphism $\phi_a:\mathbb{C}(T)\to\mathbb{C}(T)$ sending $T$ to $a$. It is induced by the polynomial evaluation $P\mapsto P(a)$ on $\mathbb{C}[T]$, and it is well defined because transcendence of $a$ ensures that a nonzero polynomial cannot map to zero.

**Properties of substitution.**

<!-- lean: GlobalTheory.LGrp.substRat_X -->
- $\phi_a(T)=a$.

<!-- lean: GlobalTheory.LGrp.substRat_C -->
- $\phi_a(\lambda)=\lambda$ for every constant $\lambda\in\mathbb{C}$.

<!-- lean: GlobalTheory.LGrp.HasValueAt.substRat -->
- If $a$ has value $\beta$ at $\alpha$ and $R$ has value $w$ at $\beta$, then $\phi_a(R)$ has value $w$ at $\alpha$. This is the composition rule for values of rational functions: first evaluate $a$ at $\alpha$, then evaluate $R$ at the resulting value. The transcendence hypothesis on $a$ is used to make $\phi_a$ well defined.

<!-- lean: GlobalTheory.LGrp.transcendental_C_mul_X -->
**Theorem (linear functions are transcendental).** For every unit $u\in\mathbb{C}^\times$, the rational function $uT$ is transcendental over $\mathbb{C}$. To prove this, it suffices to show that $uT$ is not a constant rational function. If $uT=\lambda$ for some $\lambda\in\mathbb{C}$, then evaluating the common value at $0$ gives $0=\lambda$, and evaluating at $1$ gives $u=\lambda$, contradicting $u\neq 0$.

<!-- lean: GlobalTheory.LGrp.scaleRat -->
For $u\in\mathbb{C}^\times$, define the scaling substitution $\sigma_u=\phi_{uT}$, so that $\sigma_u(T)=uT$.

<!-- lean: GlobalTheory.LGrp.reflectRat -->
Define the reflection substitution $\rho_u=\phi_{(uT)^{-1}}$, so that $\rho_u(T)=(uT)^{-1}$. The second is well defined because the inverse of a transcendental element is transcendental.

**Properties of scaling and reflection.**

<!-- lean: GlobalTheory.LGrp.scaleRat_X -->
- $\sigma_u(T)=uT$.

<!-- lean: GlobalTheory.LGrp.reflectRat_X -->
- $\rho_u(T)=(uT)^{-1}$.

<!-- lean: GlobalTheory.LGrp.scaleRat_C -->
<!-- lean: GlobalTheory.LGrp.reflectRat_C -->
- Both $\sigma_u$ and $\rho_u$ fix every constant $\lambda\in\mathbb{C}$.

<!-- lean: GlobalTheory.LGrp.natUnit -->
For a natural number $q\neq 0$, let $\epsilon_q\in\mathbb{C}^\times$ be the unit whose underlying complex number is $q$.

<!-- lean: GlobalTheory.LGrp.natUnit_val -->
Thus the underlying value of $\epsilon_q$ is $q$.

<!-- lean: GlobalTheory.LGrp.negPowUnit -->
For a natural number $q\neq 0$ and $s\in\mathbb{C}$, let $\eta_{q,s}\in\mathbb{C}^\times$ be the unit whose underlying complex number is $q^{-s}$.

<!-- lean: GlobalTheory.LGrp.negPowUnit_val -->
Thus the underlying value of $\eta_{q,s}$ is $q^{-s}$.

<!-- lean: GlobalTheory.LGrp.HasValueAt.scaleRat -->
**Lemma (scaling of values).** Suppose $q\neq 0$. If $R$ has value $w$ at $q^{-(z+s)}$, then $\sigma_{\eta_{q,s}}(R)$ has value $w$ at $q^{-z}$. Indeed, $\eta_{q,s}q^{-z}=q^{-s}q^{-z}=q^{-(z+s)}$, and the substitution rule for values applies. The hypothesis $q\neq 0$ is used to make $q^{-s}$ and $q^{-z}$ meaningful as powers of a nonzero base.

<!-- lean: GlobalTheory.LGrp.HasValueAt.reflectRat -->
**Lemma (reflection of values).** Suppose $q\neq 0$. If $R$ has value $w$ at $q^{-(1-z)}$, then $\rho_{\epsilon_q}(R)$ has value $w$ at $q^{-z}$. Indeed,

$$
q^{-(1-z)}=\bigl(q\,q^{-z}\bigr)^{-1},
$$

so the substitution $T\mapsto(qT)^{-1}$ sends the evaluation point $q^{-z}$ to $q^{-(1-z)}$. The hypothesis $q\neq 0$ is used to invert $q$.

<!-- lean: GlobalTheory.LGrp.IsRatIn.shift -->
**Lemma (shifting the argument).** Suppose $q\neq 0$. If $F$ is eventually represented by $R$ along $q^{-z}$, then for every $s\in\mathbb{C}$ the function $z\mapsto F(z+s)$ is eventually represented by $\sigma_{\eta_{q,s}}(R)$ along $q^{-z}$. The threshold is shifted by $-\operatorname{Re}(s)$ (from $r$ to $r-\operatorname{Re}(s)$), and the value computation is exactly the scaling lemma above.

## 4. Local factors

<!-- lean: GlobalTheory.LGrp.lFactor -->
For a finite multiset $\mathcal{S}$ of units in $\mathbb{C}^\times$, define

$$
L(\mathcal{S})=\prod_{u\in\mathcal{S}}(1-uT)^{-1}\in\mathbb{C}(T).
$$

<!-- lean: GlobalTheory.LGrp.lFactor_zero -->
Thus $L(\varnothing)=1$.

<!-- lean: GlobalTheory.LGrp.lFactor_singleton -->
For a singleton $\{u\}$,

$$
L(\{u\})=(1-uT)^{-1}.
$$

<!-- lean: GlobalTheory.LGrp.gammaFactor -->
For a unit $u\in\mathbb{C}^\times$ and a finite multiset $\mathcal{S}$ of units, define the gamma factor

$$
\Gamma(u,\mathcal{S})=\frac{\rho_u\bigl(L(\mathcal{S}^{-1})\bigr)}{L(\mathcal{S})},
$$

where $\mathcal{S}^{-1}$ is the multiset obtained by inverting each unit in $\mathcal{S}$, and $\rho_u$ is the reflection substitution $T\mapsto(uT)^{-1}$.

## 5. Inversion of a function on a group

<!-- lean: GlobalTheory.LGrp.checkFun -->
Let $G$ be a group and $\chi:G\to\mathbb{C}$ a function. Define $\check\chi:G\to\mathbb{C}$ by $\check\chi(g)=\chi(g^{-1})$.

<!-- lean: GlobalTheory.LGrp.checkFun_apply -->
Then $\check\chi(g)=\chi(g^{-1})$ by definition.

<!-- lean: GlobalTheory.LGrp.checkFun_checkFun -->
Applying the operation twice gives back $\chi$: $\check{\check\chi}=\chi$.

## 6. Matrix Fourier transform and Godement–Jacquet zeta integrals

Let $k$ be a nonarchimedean local field, let $n$ be a finite set, and write $n_0$ for the cardinality of $n$. Let $\mathrm{Mat}_n(k)$ be the algebra of $n\times n$ matrices over $k$, and let $\mathrm{GL}_n(k)$ be its group of invertible matrices. Let $\iota:\mathrm{GL}_n(k)\to\mathrm{Mat}_n(k)$ be the inclusion of a matrix group into the full matrix algebra.

<!-- lean: GlobalTheory.LGrp.matFT -->
Let $\psi:k\to S^1$ be an additive character, where $S^1=\{z\in\mathbb{C}:|z|=1\}$ is the unit circle. Let $\nu$ be a measure on $k$, and let $\Xi:\mathrm{Mat}_n(k)\to\mathbb{C}$. The matrix Fourier transform of $\Xi$ with respect to $\psi$ and $\nu$ is the function $\widehat\Xi:\mathrm{Mat}_n(k)\to\mathbb{C}$ defined by

$$
\widehat\Xi(Y)=\int_{\mathrm{Mat}_n(k)}\Xi(M)\,\psi\bigl(\operatorname{tr}(MY)\bigr)\,d\nu^{\otimes n^2}(M),
$$

where $\psi(\operatorname{tr}(MY))\in S^1\subseteq\mathbb{C}$ is regarded as a complex number, and $\nu^{\otimes n^2}$ is the entrywise product measure on $n\times n$ matrices induced by $\nu$.

<!-- lean: GlobalTheory.LGrp.gjIntegrand -->
Let $\lvert\cdot\rvert_k$ denote the normalized absolute value on $k^\times$. For a matrix function $\Xi:\mathrm{Mat}_n(k)\to\mathbb{C}$, a function $c:\mathrm{GL}_n(k)\to\mathbb{C}$, a complex number $z$, and $g\in\mathrm{GL}_n(k)$, define the Godement–Jacquet integrand by

$$
I(\Xi,c,z,g)=\Xi(\iota(g))\,c(g)\,\lvert\det g\rvert_k^{\,z+(n_0-1)/2}.
$$

Here the real number $\lvert\det g\rvert_k$ is regarded as a complex number before taking the complex power.

<!-- lean: GlobalTheory.LGrp.gjZeta -->
For a measure $\mu$ on $\mathrm{GL}_n(k)$, the Godement–Jacquet zeta integral is

$$
\zeta_\mu(\Xi,c,z)=\int_{\mathrm{GL}_n(k)} I(\Xi,c,z,g)\,d\mu(g).
$$

<!-- lean: GlobalTheory.LGrp.GJConverges -->
We say that the zeta integral converges in a right half-plane if there exists a real number $r$ such that for every $z\in\mathbb{C}$ with $\operatorname{Re}(z)>r$, the function $g\mapsto I(\Xi,c,z,g)$ is integrable with respect to $\mu$.

<!-- lean: GlobalTheory.LGrp.HasGJ -->
Let $q_k$ be the cardinality of the residue field of $k$. A rational function $R\in\mathbb{C}(T)$ represents the zeta integral $\zeta_\mu(\Xi,c)$ if the zeta integral converges in a right half-plane and the function $z\mapsto\zeta_\mu(\Xi,c,z)$ is eventually represented by $R$ along $q_k^{-z}$. In that case we say that $R$ is a Godement–Jacquet rational representative.

<!-- lean: GlobalTheory.LGrp.HasGJValue -->
A complex number $w$ is a Godement–Jacquet value at $z_0$ if the zeta integral converges in a right half-plane and the function $z\mapsto\zeta_\mu(\Xi,c,z)$ has continuous value $w$ at $z_0$ along $q_k^{-z}$.

<!-- lean: GlobalTheory.LGrp.HasGJ.unique -->
**Theorem (uniqueness of the rational representative).** If $R$ and $R'$ both represent the same zeta integral in the above sense, then $R=R'$. Indeed, for a nonarchimedean local field the residue cardinal satisfies $q_k\ge 2$, so uniqueness of eventual rational representation applies to the common zeta function.

<!-- lean: GlobalTheory.LGrp.HasGJValue.unique -->
**Theorem (uniqueness of the value at a point).** If $w$ and $w'$ are both Godement–Jacquet values at $z_0$ for the same zeta integral, then $w=w'$. This follows from uniqueness of continuous values, again using $q_k\ge 2$.

## 7. Normalized absolute value and order on a local field

Let $k$ be a nonarchimedean local field with ring of integers $\mathcal{O}_k$ and residue field $\kappa_k$. Let $q_k=\#\kappa_k$. Let $\lvert\cdot\rvert_k$ be the normalized absolute value on $k^\times$, and let $\operatorname{ord}_k:k^\times\to\mathbb{Z}$ be the normalized additive order, so that a uniformizer has order $1$.

Let $\mathcal{K}_n\subseteq\mathrm{GL}_n(k)$ be the compact open subgroup obtained as the image of $\mathrm{GL}_n(\mathcal{O}_k)$ under the natural inclusion. Equivalently, a matrix belongs to $\mathcal{K}_n$ precisely when both it and its inverse have all entries in $\mathcal{O}_k$.

<!-- lean: GlobalTheory.LGrp.nabs_det_of_mem_KO -->
**Theorem (determinant absolute value on the compact open subgroup).** If $g\in\mathcal{K}_n$, then

$$
\lvert\det g\rvert_k=1.
$$

Indeed, let $\operatorname{val}$ denote the multiplicative valuation on $k$ satisfying $\mathcal{O}_k=\{a\in k:\operatorname{val}(a)\le 1\}$. Since $g$ and $g^{-1}$ have entries in $\mathcal{O}_k$, both $\operatorname{val}(\det g)$ and $\operatorname{val}(\det(g^{-1}))$ are at most $1$. Because $\det(g^{-1})=(\det g)^{-1}$ and $\det g\neq 0$, multiplicativity of $\operatorname{val}$ gives $\operatorname{val}(\det g)^{-1}\le 1$, hence (as $\operatorname{val}(\det g)>0$) $\operatorname{val}(\det g)\ge 1$. Combined with $\operatorname{val}(\det g)\le 1$, this yields $\operatorname{val}(\det g)=1$, and therefore the normalized absolute value of $\det g$ is $1$.

<!-- lean: GlobalTheory.LGrp.nabs_eq_zpow -->
**Theorem (absolute value in terms of order and residue cardinal).** For every $x\in k^\times$,

$$
\lvert x\rvert_k=q_k^{-\operatorname{ord}_k(x)}.
$$

The proof chooses a uniformizer $\varpi$ with $\operatorname{ord}_k(\varpi)=1$ and $\lvert\varpi\rvert_k=q_k^{-1}$. Every $x\in k^\times$ decomposes as $x=u\varpi^m$ with $u\in\mathcal{O}_k^\times$ a unit of the ring of integers and $m=\operatorname{ord}_k(x)$. Units of $\mathcal{O}_k$ have order $0$ and absolute value $1$, and multiplicativity gives the formula. The inequality $q_k>1$ is used to make the powers well behaved.

## 8. Coset indicators and the space of locally constant compactly supported functions

Let $SB(\mathrm{Mat}_n(k))$ be the complex vector space of functions $\mathrm{Mat}_n(k)\to\mathbb{C}$ that are locally constant and have compact support.

<!-- lean: GlobalTheory.LGrp.cosetInd -->
For $g\in\mathrm{GL}_n(k)$, define the coset indicator $I_g:\mathrm{Mat}_n(k)\to\mathbb{C}$ to be the characteristic function of the image under $\iota$ of the coset

$$
\{x\in\mathrm{GL}_n(k):g^{-1}x\in\mathcal{K}_n\}.
$$

Thus $I_g$ equals $1$ on the matrices lying in that coset and $0$ elsewhere.

<!-- lean: GlobalTheory.LGrp.cosetInd_mem_SB -->
**Theorem (coset indicators are locally constant and compactly supported).** For every $g\in\mathrm{GL}_n(k)$, the function $I_g$ belongs to $SB(\mathrm{Mat}_n(k))$. Indeed, $\mathcal{K}_n$ is compact and open in $\mathrm{GL}_n(k)$. Left multiplication by $g^{-1}$ is a homeomorphism, so the coset $\{x:g^{-1}x\in\mathcal{K}_n\}$ is compact and open. Its image under the continuous inclusion $\iota$ is compact. The inclusion $\mathrm{GL}_n(k)\to\mathrm{Mat}_n(k)$ is a topological embedding whose image $\{A\in\mathrm{Mat}_n(k):\det A\neq 0\}$ is open (by continuity of the determinant and Hausdorffness of $k$), so it is an open embedding. Hence the image of the coset is both compact (hence closed in the Hausdorff space $\mathrm{Mat}_n(k)$) and open in $\mathrm{Mat}_n(k)$, so its characteristic function is locally constant and compactly supported. The nonarchimedean local field hypotheses supply the second-countable and Hausdorff topology used in this argument, and the compactness of $\mathcal{K}_n$ supplies compact support.
