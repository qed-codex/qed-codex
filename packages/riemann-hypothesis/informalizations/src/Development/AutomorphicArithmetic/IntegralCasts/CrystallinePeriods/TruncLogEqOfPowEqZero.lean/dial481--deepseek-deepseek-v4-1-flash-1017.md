---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CrystallinePeriods/TruncLogEqOfPowEqZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, fix a prime $p$, a commutative ring $R$ in which $p$ is not a unit, and assume that $R$ is complete for the ideal $(p)$. The module constructs the Fontaine period rings $B_{\mathrm{dR}}^+$, $B_{\mathrm{dR}}$, $A_{\mathrm{cris}}$, $B_{\mathrm{cris}}^+$, $B_{\mathrm{cris}}$, and $B_{\mathrm{st}}$, together with their compatible logarithm maps, Teichmüller periods, the semistable relation, and the monodromy derivation. The central tools are the adic completion, the truncated logarithm, and the universal property of the semistable quotient.

## 1. Adic completions and the truncated logarithm

Let $C$ be a commutative ring and $J$ an ideal of $C$. For each $n\ge 0$, write $\rho_{m,n}\colon C/J^n\to C/J^m$ for the reduction map when $m\le n$.

<!-- lean: Reformulated.AutPerF.adicMk -->
**Definition 1.** An element of the $J$-adic completion $\widehat C_J$ is a compatible sequence $(z_n)$ with $z_n\in C/J^n$ and $\rho_{m,n}(z_n)=z_m$ for all $m\le n$. The map $\operatorname{adicMk}_J$ sends such a sequence to the corresponding element of $\widehat C_J$.

<!-- lean: Reformulated.AutPerF.evalₐ_adicMk -->
**Lemma 2.** For a compatible sequence $(z_n)$ and every $n$, the $n$-th component of $\operatorname{adicMk}_J(z)$ is $z_n$.

*Proof.* This is the defining property of the completion map: the completion is the inverse limit of the quotients $C/J^n$, and the projection to the $n$-th quotient recovers the prescribed component.

<!-- lean: Reformulated.AutPerF.factorPow_evalₐ -->
**Lemma 3.** For $w\in \widehat C_J$ and $m\le n$, the reduction of the $n$-th component of $w$ to $C/J^m$ equals the $m$-th component of $w$.

*Proof.* By definition, an element of the completion is a compatible sequence, so its components satisfy exactly these reduction identities.

<!-- lean: Reformulated.AutPerF.evalₐ_pow_eq_zero -->
**Lemma 4.** Let $w\in \widehat C_J$. If the first component of $w$ in $C/J$ is zero, then for every $n\ge 0$ the $n$-th component of $w$ satisfies $w_n^n=0$ in $C/J^n$.

*Proof.* For $n=0$, the quotient $C/J^0$ is the zero ring, so the assertion is trivial. For $n\ge 1$, write the $n$-th component $w_n$ as the class of some $a\in C$. The first component of $w$ is the reduction of $w_n$ to $C/J$, so $a\in J$. Hence $a^n\in J^n$, and therefore the class of $a^n$ is zero in $C/J^n$. Since $w_n$ is the class of $a$, its $n$-th power is zero.

Now let $D$ be a commutative ring equipped with an algebra structure over $\mathbb Q$.

<!-- lean: Reformulated.AutPerF.truncLog -->
**Definition 5.** For $N\ge 0$ and $y\in D$, the truncated logarithm is

$$
L_N(y)=\sum_{k=0}^{N-1}\frac{(-1)^k}{k+1}\,y^{k+1}.
$$

<!-- lean: Reformulated.AutPerF.map_truncLog -->
**Lemma 6.** Let $f\colon D\to E$ be a ring homomorphism between $\mathbb Q$-algebras. Then for every $N$ and $y$, one has $f(L_N(y))=L_N(f(y))$.

*Proof.* Any ring homomorphism between $\mathbb Q$-algebras is $\mathbb Q$-linear, so $f$ preserves sums, powers, and rational scalar multiples. Applying $f$ term by term gives the identity.

<!-- lean: Reformulated.AutPerF.truncLog_eq_of_pow_eq_zero -->
**Lemma 7.** If $y^m=0$ and $m\le n$, then $L_n(y)=L_m(y)$.

*Proof.* Every term in $L_n(y)$ with index $k\ge m$ contains $y^{k+1}$ with $k+1\ge m$, hence vanishes because $y^m=0$ implies $y^{k+1}=0$. Thus only the first $m$ terms remain.

<!-- lean: Reformulated.AutPerF.adicLog -->
**Definition 8.** Suppose $C$ is a $\mathbb Q$-algebra, $J$ an ideal, and $u\in \widehat C_J$ has first component $1$. The adic logarithm $\operatorname{Log}_J(u)$ is the element of $\widehat C_J$ whose $n$-th component is $L_n(u_n-1)$, where $u_n$ is the $n$-th component of $u$.

The compatibility of these components follows from Lemma 6 and Lemma 3, together with Lemma 7 applied to $u_m-1$: its $m$-th power is zero by Lemma 4, because the first component of $u-1$ is zero.

<!-- lean: Reformulated.AutPerF.evalₐ_adicLog -->
**Lemma 9.** With the hypotheses of Definition 8, the $n$-th component of $\operatorname{Log}_J(u)$ is $L_n(u_n-1)$.

*Proof.* This is immediate from the construction of $\operatorname{Log}_J$ and Lemma 2.

## 2. The de Rham period rings

Let $T$ denote the tilt of $R$, let $A_{\inf}=W(T)$ be its Witt vectors, and let $A_{\inf}[1/p]$ be the localization away from $p$. There is the Fontaine theta map $\theta_A\colon A_{\inf}\to R$, and its localization

$$
\theta_{A[1/p]}\colon A_{\inf}[1/p]\longrightarrow R[1/p].
$$

<!-- lean: Reformulated.AutPerF.AinfInv.kerTheta -->
**Definition 10.** Let $\mathfrak k=\ker(\theta_{A[1/p]})$ be the kernel of the localized theta map.

<!-- lean: Reformulated.AutPerF.BdRPlus -->
**Definition 11.** The ring $B_{\mathrm{dR}}^+$ is the $\mathfrak k$-adic completion of $A_{\inf}[1/p]$:

$$
B_{\mathrm{dR}}^+=\varprojlim_{n\ge0} A_{\inf}[1/p]/\mathfrak k^n.
$$

<!-- lean: Reformulated.AutPerF.BdRPlus.eq_bDeRhamPlus -->
**Lemma 11a.** The ring $B_{\mathrm{dR}}^+$ coincides identically with the standard de Rham period ring $\mathbb B_{\mathrm{dR}}^+(R)$ constructed as the completion of $W(T)[1/p]$ along the kernel of the localized Fontaine theta map.

*Proof.* Both rings are defined as the $\mathfrak k$-adic completion of $A_{\inf}[1/p]=W(T)[1/p]$ with respect to $\mathfrak k=\ker(\theta_{A[1/p]})$, so they are equal by definition.

<!-- lean: Reformulated.AutPerF.BdRPlus.eval -->
**Definition 12.** For each $n\ge0$, let $\operatorname{ev}_n\colon B_{\mathrm{dR}}^+\to A_{\inf}[1/p]/\mathfrak k^n$ be the canonical projection from the completion to the $n$-th quotient.

<!-- lean: Reformulated.AutPerF.BdRPlus.theta -->
**Definition 13.** The theta map $\theta_{B^+}\colon B_{\mathrm{dR}}^+\to R[1/p]$ is the composite of the first projection $B_{\mathrm{dR}}^+\to A_{\inf}[1/p]/\mathfrak k$ with the map $A_{\inf}[1/p]/\mathfrak k\to R[1/p]$ induced by $\theta_{A[1/p]}$.

<!-- lean: Reformulated.AutPerF.BdRPlus.fil -->
**Definition 14.** For $n\ge0$, the filtration on $B_{\mathrm{dR}}^+$ is $\operatorname{Fil}^n_{B^+}=\ker(\theta_{B^+})^n$.

<!-- lean: Reformulated.AutPerF.BdRPlus.ext_eval -->
**Lemma 15.** Two elements of $B_{\mathrm{dR}}^+$ are equal if and only if their images under $\operatorname{ev}_n$ are equal for every $n$.

*Proof.* The completion is the inverse limit of the quotients $A_{\inf}[1/p]/\mathfrak k^n$. The projections $\operatorname{ev}_n$ separate points of the inverse limit, so equality in every quotient implies equality in the limit.

<!-- lean: Reformulated.AutPerF.BdRPlus.eval_algebraMap -->
**Lemma 16.** For $x\in A_{\inf}[1/p]$ and $n\ge0$, the image of $x$ under the natural map $A_{\inf}[1/p]\to B_{\mathrm{dR}}^+$ followed by $\operatorname{ev}_n$ is the class of $x$ in $A_{\inf}[1/p]/\mathfrak k^n$.

*Proof.* The natural map sends $x$ to the compatible sequence whose $n$-th component is the class of $x$ in $A_{\inf}[1/p]/\mathfrak k^n$. Projection to the $n$-th component gives that class.

<!-- lean: Reformulated.AutPerF.BdRPlus.theta_algebraMap -->
**Lemma 17.** For $x\in A_{\inf}[1/p]$, one has $\theta_{B^+}(x)=\theta_{A[1/p]}(x)$.

*Proof.* By definition, $\theta_{B^+}$ is obtained from $\theta_{A[1/p]}$ by passing to the first quotient, and the natural map from $A_{\inf}[1/p]$ to the completion followed by the first projection is the quotient map. Composing with the induced map recovers $\theta_{A[1/p]}$.

<!-- lean: Reformulated.AutPerF.BdRPlus.theta_eq_zero_iff -->
**Lemma 18.** For $x\in B_{\mathrm{dR}}^+$, one has $\theta_{B^+}(x)=0$ if and only if $\operatorname{ev}_1(x)=0$.

*Proof.* The map $\theta_{B^+}$ factors as $\operatorname{ev}_1$ followed by the injective map $A_{\inf}[1/p]/\mathfrak k\to R[1/p]$ induced by $\theta_{A[1/p]}$. This map is injective because its kernel is precisely $\mathfrak k$. Hence $\theta_{B^+}(x)=0$ exactly when the class $\operatorname{ev}_1(x)$ is zero.

<!-- lean: Reformulated.AutPerF.BdRPlus.theta_eq_one_iff -->
**Lemma 19.** For $x\in B_{\mathrm{dR}}^+$, one has $\theta_{B^+}(x)=1$ if and only if $\operatorname{ev}_1(x)=1$.

*Proof.* The same factorization as in Lemma 18 applies, using injectivity of $A_{\inf}[1/p]/\mathfrak k\to R[1/p]$.

<!-- lean: Reformulated.AutPerF.BdRPlus.log -->
**Definition 20.** For $u\in B_{\mathrm{dR}}^+$ with $\theta_{B^+}(u)=1$, define

$$
\log_{B^+}(u)=\operatorname{Log}_{\mathfrak k}(u),
$$

where the first component of $u$ is identified with $1$ using Lemma 19.

<!-- lean: Reformulated.AutPerF.BdRPlus.eval_log -->
**Lemma 21.** For $u\in B_{\mathrm{dR}}^+$ with $\theta_{B^+}(u)=1$ and every $n\ge0$,

$$
\operatorname{ev}_n(\log_{B^+}(u))=L_n\bigl(\operatorname{ev}_n(u-1)\bigr).
$$

*Proof.* This is exactly Lemma 9 applied to the adic logarithm on $B_{\mathrm{dR}}^+$ with ideal $\mathfrak k$.

<!-- lean: Reformulated.AutPerF.BdR -->
**Definition 22.** The ring $B_{\mathrm{dR}}$ is the fraction ring of $B_{\mathrm{dR}}^+$.

<!-- lean: Reformulated.AutPerF.BdR.filNat -->
**Definition 23.** For $n\ge0$, let $\operatorname{Fil}^n_{\mathrm{nat}}B_{\mathrm{dR}}$ be the image of $\operatorname{Fil}^n_{B^+}$ under the localization map $B_{\mathrm{dR}}^+\to B_{\mathrm{dR}}$.

<!-- lean: Reformulated.AutPerF.BdR.fil -->
**Definition 24.** For an integer $i$, let $i^+ = \max(i,0)$ and $i^- = \max(-i,0)$, viewed as natural numbers. The filtered piece $\operatorname{Fil}^i B_{\mathrm{dR}}$ is the $B_{\mathrm{dR}}^+$-submodule of $B_{\mathrm{dR}}$ defined by

$$
\operatorname{Fil}^i B_{\mathrm{dR}}
= \operatorname{Fil}^{i^+}_{\mathrm{nat}} B_{\mathrm{dR}} : \operatorname{Fil}^{i^-}_{\mathrm{nat}} B_{\mathrm{dR}}
= \left\{ x \in B_{\mathrm{dR}} \;\middle|\; x \cdot \operatorname{Fil}^{i^-}_{\mathrm{nat}} B_{\mathrm{dR}} \subseteq \operatorname{Fil}^{i^+}_{\mathrm{nat}} B_{\mathrm{dR}} \right\}.
$$

Here the colon denotes the submodule quotient (or colon submodule) of $\operatorname{Fil}^{i^+}_{\mathrm{nat}} B_{\mathrm{dR}}$ by $\operatorname{Fil}^{i^-}_{\mathrm{nat}} B_{\mathrm{dR}}$.

## 3. The crystalline ring $A_{\mathrm{cris}}$

<!-- lean: Reformulated.AutPerF.AinfInv.gamma -->
**Definition 25.** For $n\ge0$ and $x\in A_{\inf}[1/p]$, set

$$
\gamma_n(x)=\frac{1}{n!}x^n.
$$

<!-- lean: Reformulated.AutPerF.acrisZero -->
**Definition 26.** Let $A_{\mathrm{cris}}^0$ be the $A_{\inf}$-subalgebra of $A_{\inf}[1/p]$ generated by all elements $\gamma_n(x)$ with $n\ge0$ and $x\in A_{\inf}$ satisfying $\theta_A(x)=0$.

<!-- lean: Reformulated.AutPerF.AcrisZero -->
**Definition 27.** The type $A_{\mathrm{cris}}^0$ is the subalgebra just defined.

<!-- lean: Reformulated.AutPerF.AcrisZero.gamma -->
**Definition 28.** For $x\in A_{\inf}$ with $\theta_A(x)=0$, let $\gamma_n(x)$ denote the corresponding element of $A_{\mathrm{cris}}^0$.

<!-- lean: Reformulated.AutPerF.Acris -->
**Definition 29.** The ring $A_{\mathrm{cris}}$ is the $p$-adic completion of $A_{\mathrm{cris}}^0$:

$$
A_{\mathrm{cris}}=\varprojlim_{n\ge0} A_{\mathrm{cris}}^0/(p)^n.
$$

<!-- lean: Reformulated.AutPerF.Acris.eval -->
**Definition 30.** For each $n\ge0$, let $\operatorname{ev}^{\mathrm{cris}}_n\colon A_{\mathrm{cris}}\to A_{\mathrm{cris}}^0/(p)^n$ be the canonical projection.

<!-- lean: Reformulated.AutPerF.Acris.ext_eval -->
**Lemma 31.** Two elements of $A_{\mathrm{cris}}$ are equal if and only if their images under $\operatorname{ev}^{\mathrm{cris}}_n$ are equal for every $n$.

*Proof.* This is the separation property of the inverse limit defining $A_{\mathrm{cris}}$.

<!-- lean: Reformulated.AutPerF.Acris.eval_algebraMap -->
**Lemma 32.** For $x\in A_{\mathrm{cris}}^0$ and $n\ge0$, the image of $x$ under the natural map $A_{\mathrm{cris}}^0\to A_{\mathrm{cris}}$ followed by $\operatorname{ev}^{\mathrm{cris}}_n$ is the class of $x$ modulo $(p)^n$.

*Proof.* The natural map sends $x$ to the compatible sequence whose $n$-th component is the class of $x$ modulo $(p)^n$.

<!-- lean: Reformulated.AutPerF.Acris.logPartial -->
**Definition 33.** For $u\in A_{\inf}$ with $\theta_A(u)=1$ and $N\ge0$, define

$$
\operatorname{LogPartial}_N(u)=\sum_{k=0}^{N-1}(-1)^k k!\,\gamma_{k+1}(u-1)\in A_{\mathrm{cris}}^0.
$$

The element $u-1$ lies in the kernel of $\theta_A$, so each divided power is defined.

<!-- lean: Reformulated.AutPerF.Acris.logPartial_sub_mem -->
**Lemma 34.** If $p^n\le M\le N$, then

$$
\operatorname{LogPartial}_N(u)-\operatorname{LogPartial}_M(u)\in (p)^n A_{\mathrm{cris}}^0.
$$

*Proof.* We argue by induction on $N$ with $M\le N$. The base case $N=M$ is trivial. In the induction step, the new term is

$$
(-1)^N N!\,\gamma_{N+1}(u-1).
$$

Since $p^n\le M\le N$, the prime $p$ is positive and $p^n$ divides $N!$. Therefore $N!$ lies in the ideal $(p)^n$ of $\mathbb Z$, and multiplying by the element $\gamma_{N+1}(u-1)\in A_{\mathrm{cris}}^0$ places the new term in $(p)^n A_{\mathrm{cris}}^0$. The induction hypothesis gives the claim.

<!-- lean: Reformulated.AutPerF.Acris.log -->
**Definition 35.** For $u\in A_{\inf}$ with $\theta_A(u)=1$, define $\log_{A_{\mathrm{cris}}}(u)\in A_{\mathrm{cris}}$ to be the compatible sequence whose $n$-th component is the class of $\operatorname{LogPartial}_{p^n}(u)$ modulo $(p)^n$. Compatibility follows from Lemma 34 with $M=p^m$ and $N=p^n$ for $m\le n$.

<!-- lean: Reformulated.AutPerF.Acris.eval_log -->
**Lemma 36.** If $p^n\le N$, then

$$
\operatorname{ev}^{\mathrm{cris}}_n(\log_{A_{\mathrm{cris}}}(u))
=
\operatorname{LogPartial}_N(u)\pmod{(p)^n}.
$$

*Proof.* By Lemma 2, the $n$-th component of the constructed completion element is the class of $\operatorname{LogPartial}_{p^n}(u)$. Lemma 34 shows that $\operatorname{LogPartial}_N(u)$ and $\operatorname{LogPartial}_{p^n}(u)$ differ by an element of $(p)^n$, so they have the same class modulo $(p)^n$.

## 4. Teichmüller periods and $B_{\mathrm{cris}}$

<!-- lean: Reformulated.AutPerF.tateModule -->
**Definition 37.** Let $\mathcal T$ be the submonoid of the tilt $T$ consisting of all $\eta$ whose untilt is $1$:

$$
\mathcal T=\{\eta\in T:\operatorname{untilt}(\eta)=1\}.
$$

<!-- lean: Reformulated.AutPerF.Acris.logTeich -->
**Definition 38.** For $\eta\in\mathcal T$, the Teichmüller logarithm is

$$
\log_{\mathrm{Teich}}(\eta)=\log_{A_{\mathrm{cris}}}(\operatorname{teich}(\eta))\in A_{\mathrm{cris}},
$$

where $\operatorname{teich}\colon T\to A_{\inf}$ is the Teichmüller map. The condition $\operatorname{untilt}(\eta)=1$ gives $\theta_A(\operatorname{teich}(\eta))=1$, so the logarithm is defined.

<!-- lean: Reformulated.AutPerF.IsPrimitive -->
**Definition 39.** An element $\varepsilon\in\mathcal T$ is primitive if

$$
\operatorname{untilt}\bigl(\operatorname{Frob}^{-1}(\varepsilon)\bigr)\neq 1.
$$

<!-- lean: Reformulated.AutPerF.BcrisPlus -->
**Definition 40.** The ring $B_{\mathrm{cris}}^+$ is the localization of $A_{\mathrm{cris}}$ away from $p$:

$$
B_{\mathrm{cris}}^+=A_{\mathrm{cris}}[1/p].
$$

<!-- lean: Reformulated.AutPerF.BcrisPlus.isUnit_p -->
**Lemma 41.** The image of $p$ in $B_{\mathrm{cris}}^+$ is a unit.

*Proof.* This is the defining property of localization away from $p$: the image of the localized element is inverted.

<!-- lean: Reformulated.AutPerF.BcrisPlus.periods -->
**Definition 42.** Let $\mathcal P_{\mathrm{cris}}$ be the submonoid of $B_{\mathrm{cris}}^+$ generated by the elements $\log_{\mathrm{Teich}}(\varepsilon)$ for primitive $\varepsilon\in\mathcal T$.

<!-- lean: Reformulated.AutPerF.Bcris -->
**Definition 43.** The ring $B_{\mathrm{cris}}$ is the localization of $B_{\mathrm{cris}}^+$ at the submonoid $\mathcal P_{\mathrm{cris}}$:

$$
B_{\mathrm{cris}}=B_{\mathrm{cris}}^+[\mathcal P_{\mathrm{cris}}^{-1}].
$$

<!-- lean: Reformulated.AutPerF.Bcris.logTeich -->
**Definition 44.** For $\eta\in\mathcal T$, let

$$
\log_{\mathrm{Teich}}^{B}(\eta)
$$

be the image of $\log_{\mathrm{Teich}}(\eta)\in A_{\mathrm{cris}}$ in $B_{\mathrm{cris}}$.

## 5. The semistable ring $B_{\mathrm{st}}$

<!-- lean: Reformulated.AutPerF.PFlat -->
**Definition 45.** Let $\mathcal P$ be the set of all $\varpi\in T$ whose untilt is $p$:

$$
\mathcal P=\{\varpi\in T:\operatorname{untilt}(\varpi)=p\}.
$$

<!-- lean: Reformulated.AutPerF.PFlat.twist -->
**Definition 46.** For $\eta\in\mathcal T$ and $\varpi\in\mathcal P$, define the twist

$$
\eta\varpi\in\mathcal P.
$$

It is the product in the tilt. Its untilt is $1\cdot p=p$.

<!-- lean: Reformulated.AutPerF.Bst.relations -->
**Definition 47.** Let

$$
B_{\mathrm{cris}}[\{X_\varpi\}_{\varpi\in\mathcal P}]
$$

be the polynomial ring in variables indexed by $\mathcal P$ over $B_{\mathrm{cris}}$. Let $\mathcal R$ be the ideal generated by all elements

$$
X_{\eta\varpi}-\bigl(\log_{\mathrm{Teich}}^{B}(\eta)+X_\varpi\bigr),
\qquad \eta\in\mathcal T,\ \varpi\in\mathcal P.
$$

<!-- lean: Reformulated.AutPerF.Bst -->
**Definition 48.** The semistable period ring is

$$
B_{\mathrm{st}}=
B_{\mathrm{cris}}[\{X_\varpi\}_{\varpi\in\mathcal P}]/\mathcal R.
$$

<!-- lean: Reformulated.AutPerF.Bst.mk -->
**Definition 49.** Let

$$
\operatorname{mk}\colon B_{\mathrm{cris}}[\{X_\varpi\}_{\varpi\in\mathcal P}]
\longrightarrow B_{\mathrm{st}}
$$

be the quotient map.

<!-- lean: Reformulated.AutPerF.Bst.mk_surjective -->
**Lemma 50.** The quotient map $\operatorname{mk}$ is surjective.

*Proof.* This is the standard surjectivity of a quotient map onto a quotient ring.

<!-- lean: Reformulated.AutPerF.Bst.mk_eq_zero_iff -->
**Lemma 51.** For a polynomial $f$, one has $\operatorname{mk}(f)=0$ if and only if $f\in\mathcal R$.

*Proof.* This is the defining property of the quotient by the ideal $\mathcal R$.

<!-- lean: Reformulated.AutPerF.Bst.logFlat -->
**Definition 52.** For $\varpi\in\mathcal P$, define

$$
\log_{\mathrm{flat}}(\varpi)=\operatorname{mk}(X_\varpi)\in B_{\mathrm{st}}.
$$

<!-- lean: Reformulated.AutPerF.Bst.logFlat_twist -->
**Lemma 53.** For $\eta\in\mathcal T$ and $\varpi\in\mathcal P$,

$$
\log_{\mathrm{flat}}(\eta\varpi)
=
\log_{\mathrm{Teich}}^{B}(\eta)+\log_{\mathrm{flat}}(\varpi).
$$

*Proof.* The defining relation is

$$
X_{\eta\varpi}-\bigl(\log_{\mathrm{Teich}}^{B}(\eta)+X_\varpi\bigr)\in\mathcal R.
$$

Applying the quotient map and using that constants map to their images in $B_{\mathrm{cris}}$ gives the identity.

<!-- lean: Reformulated.AutPerF.Bst.lift -->
**Definition 54.** Let $E$ be a commutative ring, let $f\colon B_{\mathrm{cris}}\to E$ be a ring homomorphism, and let $l\colon\mathcal P\to E$ satisfy

$$
l(\eta\varpi)=f(\log_{\mathrm{Teich}}^{B}(\eta))+l(\varpi)
$$

for all $\eta\in\mathcal T$ and $\varpi\in\mathcal P$. Define

$$
\operatorname{lift}(f,l)\colon B_{\mathrm{st}}\to E
$$

by sending each variable $X_\varpi$ to $l(\varpi)$ and each constant $x\in B_{\mathrm{cris}}$ to $f(x)$. This is well defined because the defining relations map to zero by the assumed identity.

<!-- lean: Reformulated.AutPerF.Bst.lift_algebraMap -->
**Lemma 55.** For $x\in B_{\mathrm{cris}}$,

$$
\operatorname{lift}(f,l)(x)=f(x).
$$

*Proof.* The map $\operatorname{lift}(f,l)$ is defined by polynomial evaluation, and on constants it is exactly $f$.

<!-- lean: Reformulated.AutPerF.Bst.lift_logFlat -->
**Lemma 56.** For $\varpi\in\mathcal P$,

$$
\operatorname{lift}(f,l)(\log_{\mathrm{flat}}(\varpi))=l(\varpi).
$$

*Proof.* The element $\log_{\mathrm{flat}}(\varpi)$ is the class of the variable $X_\varpi$, and the lift sends $X_\varpi$ to $l(\varpi)$.

<!-- lean: Reformulated.AutPerF.Bst.hom_ext -->
**Lemma 57.** Let $f,g\colon B_{\mathrm{st}}\to E$ be ring homomorphisms. If they agree on the image of $B_{\mathrm{cris}}$ and on every $\log_{\mathrm{flat}}(\varpi)$, then $f=g$.

*Proof.* The polynomial ring is generated over $B_{\mathrm{cris}}$ by the variables $X_\varpi$. Since $B_{\mathrm{st}}$ is its quotient, two ring homomorphisms out of it are equal if they agree on constants and on the images of all variables. These are precisely the image of $B_{\mathrm{cris}}$ and the elements $\log_{\mathrm{flat}}(\varpi)$.

<!-- lean: Reformulated.AutPerF.Bst.monodromyDerivation -->
**Definition 58.** Let $N$ be the $B_{\mathrm{cris}}$-linear derivation of the polynomial ring

$$
B_{\mathrm{cris}}[\{X_\varpi\}_{\varpi\in\mathcal P}]
$$

defined by $N(X_\varpi)=-1$ for every $\varpi\in\mathcal P$.

<!-- lean: Reformulated.AutPerF.Bst.monodromyDerivation_mem -->
**Lemma 59.** The ideal $\mathcal R$ is stable under $N$.

*Proof.* On a generator $X_{\eta\varpi}-(\log_{\mathrm{Teich}}^{B}(\eta)+X_\varpi)$, the derivation gives

$$
N(X_{\eta\varpi})-N(\log_{\mathrm{Teich}}^{B}(\eta))-N(X_\varpi)
=(-1)-0-(-1)=0.
$$

Here $N$ kills constants in $B_{\mathrm{cris}}$ because it is a $B_{\mathrm{cris}}$-linear derivation (so $N(1)=0$ and hence $N(c)=c\cdot N(1)=0$). Since $\mathcal R$ is generated by these elements and $N$ is a derivation, it maps the ideal into itself.

<!-- lean: Reformulated.AutPerF.Bst.monodromyLin -->
**Definition 60.** Let

$$
N_{\mathrm{lin}}\colon B_{\mathrm{st}}\to B_{\mathrm{st}}
$$

be the $B_{\mathrm{cris}}$-linear map induced by $N$ on the quotient.

<!-- lean: Reformulated.AutPerF.Bst.monodromyLin_mk -->
**Lemma 61.** For every polynomial $f$,

$$
N_{\mathrm{lin}}(\operatorname{mk}(f))=\operatorname{mk}(N(f)).
$$

*Proof.* This is the definition of the induced map on the quotient.

<!-- lean: Reformulated.AutPerF.Bst.monodromy -->
**Definition 62.** The monodromy operator is the derivation

$$
N_{\mathrm{st}}\colon B_{\mathrm{st}}\to B_{\mathrm{st}}
$$

induced by $N_{\mathrm{lin}}$. Its Leibniz rule follows from the Leibniz rule of $N$ on the polynomial ring.

<!-- lean: Reformulated.AutPerF.Bst.monodromy_logFlat -->
**Lemma 63.** For every $\varpi\in\mathcal P$,

$$
N_{\mathrm{st}}(\log_{\mathrm{flat}}(\varpi))=-1.
$$

*Proof.* We have $\log_{\mathrm{flat}}(\varpi)=\operatorname{mk}(X_\varpi)$. By Lemma 61,

$$
N_{\mathrm{st}}(\log_{\mathrm{flat}}(\varpi))
=
\operatorname{mk}(N(X_\varpi))
=
\operatorname{mk}(-1)
=
-1.
$$

## 6. Ring structures, localizations, and scalar towers

The constructions above carry the following algebraic structures.

<!-- lean: Reformulated.AutPerF.BdRPlus.instCommRing -->
**Instance.** $B_{\mathrm{dR}}^+$ is a commutative ring.

<!-- lean: Reformulated.AutPerF.BdRPlus.instAlgebraAinfInv -->
**Instance.** $B_{\mathrm{dR}}^+$ is an algebra over $A_{\inf}[1/p]$.

<!-- lean: Reformulated.AutPerF.BdRPlus.instAlgebraAinf -->
**Instance.** $B_{\mathrm{dR}}^+$ is an algebra over $A_{\inf}$.

<!-- lean: Reformulated.AutPerF.BdRPlus.instAlgebraPadic -->
**Instance.** $B_{\mathrm{dR}}^+$ is an algebra over $\mathbb Q_p$.

<!-- lean: Reformulated.AutPerF.BdRPlus.instAlgebraRat -->
**Instance.** $B_{\mathrm{dR}}^+$ is an algebra over $\mathbb Q$.

<!-- lean: Reformulated.AutPerF.BdRPlus.instIsScalarTowerPadicAinfInv -->
**Instance.** The maps $\mathbb Q_p\to A_{\inf}[1/p]\to B_{\mathrm{dR}}^+$ form a scalar tower.

*Proof.* The algebra maps are obtained by composing the displayed maps, so the scalar-tower identity holds on the nose.

<!-- lean: Reformulated.AutPerF.BdRPlus.instIsScalarTowerAinfAinfInv -->
**Instance.** The maps $A_{\inf}\to A_{\inf}[1/p]\to B_{\mathrm{dR}}^+$ form a scalar tower.

*Proof.* Again the algebra maps are defined by composition, so the scalar-tower identity is immediate.

<!-- lean: Reformulated.AutPerF.BdR.instCommRing -->
**Instance.** $B_{\mathrm{dR}}$ is a commutative ring.

<!-- lean: Reformulated.AutPerF.BdR.instIsFractionRingBdRPlus -->
**Instance.** $B_{\mathrm{dR}}$ is the fraction ring of $B_{\mathrm{dR}}^+$.

*Proof.* This is the definition of $B_{\mathrm{dR}}$ as the fraction ring.

<!-- lean: Reformulated.AutPerF.BdR.instAlgebraBdRPlus -->
**Instance.** $B_{\mathrm{dR}}$ is an algebra over $B_{\mathrm{dR}}^+$.

<!-- lean: Reformulated.AutPerF.BdR.instAlgebraPadic -->
**Instance.** $B_{\mathrm{dR}}$ is an algebra over $\mathbb Q_p$.

<!-- lean: Reformulated.AutPerF.BdR.instIsScalarTowerPadicBdRPlus -->
**Instance.** The maps $\mathbb Q_p\to B_{\mathrm{dR}}^+\to B_{\mathrm{dR}}$ form a scalar tower.

*Proof.* The $\mathbb Q_p$-algebra map into $B_{\mathrm{dR}}$ is defined as the composite of $\mathbb Q_p\to B_{\mathrm{dR}}^+$ with the localization map $B_{\mathrm{dR}}^+\to B_{\mathrm{dR}}$, so the scalar-tower identity holds by definition.

<!-- lean: Reformulated.AutPerF.Acris.instCommRing -->
**Instance.** $A_{\mathrm{cris}}$ is a commutative ring.

<!-- lean: Reformulated.AutPerF.Acris.instAlgebraAcrisZero -->
**Instance.** $A_{\mathrm{cris}}$ is an algebra over $A_{\mathrm{cris}}^0$.

<!-- lean: Reformulated.AutPerF.Acris.instAlgebraAinf -->
**Instance.** $A_{\mathrm{cris}}$ is an algebra over $A_{\inf}$.

<!-- lean: Reformulated.AutPerF.Acris.instAlgebraPadicInt -->
**Instance.** $A_{\mathrm{cris}}$ is an algebra over $\mathbb Z_p$.

<!-- lean: Reformulated.AutPerF.Acris.instIsScalarTowerAinfAcrisZero -->
**Instance.** The maps $A_{\inf}\to A_{\mathrm{cris}}^0\to A_{\mathrm{cris}}$ form a scalar tower.

*Proof.* The algebra maps are defined by composing the natural maps, so the scalar-tower identity holds directly.

<!-- lean: Reformulated.AutPerF.Acris.instIsScalarTowerPadicIntAinf -->
**Instance.** The maps $\mathbb Z_p\to A_{\inf}\to A_{\mathrm{cris}}$ form a scalar tower.

*Proof.* This follows from the previous scalar tower and the definition of the algebra maps.

<!-- lean: Reformulated.AutPerF.BcrisPlus.instCommRing -->
**Instance.** $B_{\mathrm{cris}}^+$ is a commutative ring.

<!-- lean: Reformulated.AutPerF.BcrisPlus.instAlgebraAcris -->
**Instance.** $B_{\mathrm{cris}}^+$ is an algebra over $A_{\mathrm{cris}}$.

<!-- lean: Reformulated.AutPerF.BcrisPlus.instAlgebraPadic -->
**Instance.** $B_{\mathrm{cris}}^+$ is an algebra over $\mathbb Q_p$.

<!-- lean: Reformulated.AutPerF.BcrisPlus.instAwayAcrisCast -->
**Instance.** $B_{\mathrm{cris}}^+$ is the localization of $A_{\mathrm{cris}}$ away from $p$.

*Proof.* This is the definition of $B_{\mathrm{cris}}^+$ as $A_{\mathrm{cris}}[1/p]$.

<!-- lean: Reformulated.AutPerF.Bcris.instCommRing -->
**Instance.** $B_{\mathrm{cris}}$ is a commutative ring.

<!-- lean: Reformulated.AutPerF.Bcris.instAlgebraBcrisPlus -->
**Instance.** $B_{\mathrm{cris}}$ is an algebra over $B_{\mathrm{cris}}^+$.

<!-- lean: Reformulated.AutPerF.Bcris.instAlgebraAcris -->
**Instance.** $B_{\mathrm{cris}}$ is an algebra over $A_{\mathrm{cris}}$.

<!-- lean: Reformulated.AutPerF.Bcris.instAlgebraPadic -->
**Instance.** $B_{\mathrm{cris}}$ is an algebra over $\mathbb Q_p$.

<!-- lean: Reformulated.AutPerF.Bcris.instIsLocalizationBcrisPlusPeriods -->
**Instance.** $B_{\mathrm{cris}}$ is the localization of $B_{\mathrm{cris}}^+$ at the submonoid $\mathcal P_{\mathrm{cris}}$.

*Proof.* This is the definition of $B_{\mathrm{cris}}$.

<!-- lean: Reformulated.AutPerF.Bcris.instIsScalarTowerPadicBcrisPlus -->
**Instance.** The maps $\mathbb Q_p\to B_{\mathrm{cris}}^+\to B_{\mathrm{cris}}$ form a scalar tower.

*Proof.* The $\mathbb Q_p$-algebra map into $B_{\mathrm{cris}}$ is defined as the composite of $\mathbb Q_p\to B_{\mathrm{cris}}^+$ with the localization map $B_{\mathrm{cris}}^+\to B_{\mathrm{cris}}$, so the scalar-tower identity holds by definition.

<!-- lean: Reformulated.AutPerF.Bcris.instIsScalarTowerAcrisBcrisPlus -->
**Instance.** The maps $A_{\mathrm{cris}}\to B_{\mathrm{cris}}^+\to B_{\mathrm{cris}}$ form a scalar tower.

*Proof.* The algebra maps are the natural localization maps, so the scalar-tower identity holds directly.

<!-- lean: Reformulated.AutPerF.Bst.instCommRing -->
**Instance.** $B_{\mathrm{st}}$ is a commutative ring.

<!-- lean: Reformulated.AutPerF.Bst.instAlgebraBcris -->
**Instance.** $B_{\mathrm{st}}$ is an algebra over $B_{\mathrm{cris}}$.

<!-- lean: Reformulated.AutPerF.Bst.instAlgebraPadic -->
**Instance.** $B_{\mathrm{st}}$ is an algebra over $\mathbb Q_p$.

<!-- lean: Reformulated.AutPerF.Bst.instIsScalarTowerPadicBcris -->
**Instance.** The maps $\mathbb Q_p\to B_{\mathrm{cris}}\to B_{\mathrm{st}}$ form a scalar tower.

*Proof.* The algebra maps are defined by composing the natural maps, so the scalar-tower identity holds directly.
