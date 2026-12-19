---
module: "src/Formalism/HermitianLattices/StatementTheta.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the finite and infinite theta-series formalism used in a theory of Hermitian lattices and states the principal transformation, summability, and Weil-representation identities as proposition-valued definitions. The main formal assertions are: the finite Weil identities for a nondegenerate unitary quadratic character on a finite abelian group; the basic invariance, symmetry, isometry, shift, and matrix-compatibility properties of lattice theta functions; summability of lattice theta series in the upper half-plane; and the Euclidean theta transformation formula under duality. The module defines the relevant operators and series and states these four propositions; it does not prove them.

<!-- lean: Formalism.HermitianLatticesTheory.weilT -->
**Definition 1 (Pointwise multiplier).** Let $X$ be a set, and let $\phi:X\to\mathbb C$ and $f:X\to\mathbb C$. The pointwise multiplier $T_\phi f:X\to\mathbb C$ is defined by
$$(T_\phi f)(d)=\phi(d)f(d)\qquad(d\in X).$$

<!-- lean: Formalism.HermitianLatticesTheory.weilS -->
**Definition 2 (Finite transform).** Let $G$ be a finite abelian group. For $q:G\to\mathbb C$, define the polar form
$$P_q(u,v)=q(u+v)\overline{q(u)}\,\overline{q(v)}\qquad(u,v\in G).$$
For $f:G\to\mathbb C$, the finite transform $S_q f:G\to\mathbb C$ is
$$(S_q f)(u)=\frac{1}{\sqrt{|G|}}\sum_{v\in G}\overline{P_q(u,v)}\,f(v)\qquad(u\in G),$$
where $|G|$ is the cardinality of $G$ and $\sqrt{|G|}$ is the positive real square root, regarded as a complex number.

<!-- lean: Formalism.HermitianLatticesTheory.thetaL -->
**Definition 3 (Lattice theta function).** Let $K$ be a number field with a star-ring involution $a\mapsto a^\star$ and ring of integers $\mathcal O_K$. Let $V$ be an additive commutative group with a $K$-module structure and an $\mathcal O_K$-module structure. Let $h:V\times V\to K$ be a sesquilinear form, $\star$-semilinear in the first variable and $K$-linear in the second. Let $L\subseteq V$ be an $\mathcal O_K$-submodule, $\gamma\in V$, and $z\in\mathbb C$. The lattice theta function is the formal series
$$\Theta_L(h,L,\gamma,z)=\sum_{x\in L}\exp\left(\pi i z\,\operatorname{Tr}_{K/\mathbb Q}\bigl(h(\gamma+x,\gamma+x)\bigr)\right),$$
where $\operatorname{Tr}_{K/\mathbb Q}$ is the field trace and its rational value is regarded as a complex number. No convergence is asserted in this definition.

<!-- lean: Formalism.HermitianLatticesTheory.thetaN -->
**Definition 4 (Matrix theta function).** In the same setting, let $n$ be a natural number, let $\gamma=(\gamma_1,\dots,\gamma_n)\in V^n$, and let $M=(m_{\alpha\beta})_{\alpha,\beta=1}^n$ be a complex $n\times n$ matrix. The matrix theta function is the formal series
$$\Theta_N(h,L,n,\gamma,M)=\sum_{x\in L^n}\exp\left(\pi i\sum_{\alpha=1}^n\sum_{\beta=1}^n \operatorname{Tr}_{K/\mathbb Q}\bigl(h(\gamma_\alpha+x_\alpha,\gamma_\beta+x_\beta)\bigr)\,m_{\beta\alpha}\right),$$
where $x=(x_1,\dots,x_n)\in L^n$. The matrix entry is $m_{\beta\alpha}$, namely row $\beta$ and column $\alpha$, as in the source.

<!-- lean: Formalism.HermitianLatticesTheory.thetaE -->
**Definition 5 (Euclidean theta function).** Let $W$ be a real inner product space, with norm $\lVert\cdot\rVert$. Let $\Lambda\subseteq W$ be a $\mathbb Z$-submodule, $\eta\in W$, and $s\in\mathbb C$. The Euclidean theta function is the formal series
$$\Theta_E(\Lambda,\eta,s)=\sum_{x\in\Lambda}\exp\left(\pi i s\,\lVert\eta+x\rVert^2\right),$$
where the real squared norm is regarded as a complex number.

<!-- lean: Formalism.HermitianLatticesTheory.WeilFinite -->
**Definition 6 (Finite Weil identities).** For a finite abelian group $G$, call $\chi:G\to\mathbb C$ a unitary quadratic character if
$$|\chi(u)|=1,\qquad \chi(-u)=\chi(u),\qquad P_\chi(u+v,r)=P_\chi(u,r)P_\chi(v,r)$$
for all $u,v,r\in G$, where $P_\chi$ is the polar form of $\chi$ from Definition 2. It is nondegenerate if the only $v\in G$ satisfying $P_\chi(u,v)=1$ for every $u\in G$ is $v=0$. Write
$$\sigma(\chi)=\sum_{u\in G}\chi(u).$$
The finite Weil proposition asserts that for every finite abelian group $G$, every nondegenerate unitary quadratic character $\chi$ on $G$, and every $f:G\to\mathbb C$, the following three identities hold:
$$S_\chi(S_\chi f)(u)=f(-u),$$
$$\sum_{u\in G}|(S_\chi f)(u)|^2=\sum_{u\in G}|f(u)|^2,$$
and
$$S_\chi\bigl(T_\chi(S_\chi(T_\chi(S_\chi(T_\chi f))))\bigr)(u)=\frac{\sigma(\chi)}{\sqrt{|G|}}\,f(-u)$$
for all $u\in G$. The third identity means: apply $T_\chi$, then $S_\chi$, then $T_\chi$, then $S_\chi$, then $T_\chi$, then $S_\chi$ to $f$. This is a proposition, not a proved theorem in the module.

<!-- lean: Formalism.HermitianLatticesTheory.ThetaBasic -->
**Definition 7 (Basic theta properties).** Let $K$ be a number field with a star-ring involution $a\mapsto a^\star$ and ring of integers $\mathcal O_K$. Let $V$ be an additive commutative group with a $K$-module structure, an $\mathcal O_K$-module structure, and the compatibility condition that the $\mathcal O_K$-action is compatible with the $K$-scalar action. Let $h:V\times V\to K$ be a sesquilinear form, $\star$-semilinear in the first variable and $K$-linear in the second. Assume $h$ is Hermitian symmetric, meaning $h(u,v)=h(v,u)^\star$ for all $u,v\in V$. For such $h$, let $\operatorname{Isom}(h)$ be the group of $K$-linear automorphisms $g$ of $V$ satisfying
$$h(gu,gv)=h(u,v)\qquad(u,v\in V).$$
For $g\in\operatorname{Isom}(h)$ and an $\mathcal O_K$-submodule $L\subseteq V$, let $gL=\{gx:x\in L\}$, an $\mathcal O_K$-submodule. The basic theta proposition asserts that for every such $K,V,h$, every $\mathcal O_K$-submodule $L$, every $\gamma\in V$, and every $z\in\mathbb C$, the following six statements hold:

1. For every $\ell\in L$, $\Theta_L(h,L,\gamma+\ell,z)=\Theta_L(h,L,\gamma,z)$.
2. $\Theta_L(h,L,-\gamma,z)=\Theta_L(h,L,\gamma,z)$.
3. For every $g\in\operatorname{Isom}(h)$, $\Theta_L(h,gL,g\gamma,z)=\Theta_L(h,L,\gamma,z)$.
4. If for every $x\in L$ there is an integer $a_x$ with $\operatorname{Tr}_{K/\mathbb Q}(h(x,x))=2a_x$, and for every $x\in L$ there is an integer $b_x$ with $\operatorname{Tr}_{K/\mathbb Q}(h(\gamma,x))=b_x$, then
$$\Theta_L(h,L,\gamma,z+1)=\exp\left(\pi i\,\operatorname{Tr}_{K/\mathbb Q}(h(\gamma,\gamma))\right)\Theta_L(h,L,\gamma,z).$$
5. For every $n$, every tuple $\gamma_1,\dots,\gamma_n\in V$, every complex $n\times n$ matrix $M$, and every $g\in\operatorname{Isom}(h)$,
$$\Theta_N(h,gL,n,(g\gamma_1,\dots,g\gamma_n),M)=\Theta_N(h,L,n,(\gamma_1,\dots,\gamma_n),M).$$
6. For every $1\times 1$ complex matrix $M=(m_{11})$,
$$\Theta_N(h,L,1,(\gamma),M)=\Theta_L(h,L,\gamma,m_{11}).$$

This is a proposition, not a proved theorem in the module.

<!-- lean: Formalism.HermitianLatticesTheory.ThetaSummable -->
**Definition 8 (Theta summability).** Let $K$ be a number field with a star-ring structure, let $V$ be a finite-dimensional $K$-vector space equipped with an $\mathcal O_K$-module structure compatible with the $K$-scalar action, and let $h$ be a Hermitian symmetric sesquilinear form on $V$. Assume $h$ is positive definite in the sense that
$$\operatorname{Tr}_{K/\mathbb Q}(h(\xi,\xi))>0$$
for every nonzero $\xi\in V$. An $\mathcal O_K$-submodule $L\subseteq V$ is called an $\mathcal O_K$-lattice (or full lattice over $\mathcal O_K$) if $L$ is finitely generated as an $\mathcal O_K$-module and its $K$-linear span is all of $V$. The theta summability proposition asserts that for every such $h$, every $\mathcal O_K$-lattice $L\subseteq V$, every $\gamma\in V$, and every $z\in\mathbb C$ with $0<\Im z$, the family
$$\left(\exp\left(\pi i z\,\operatorname{Tr}_{K/\mathbb Q}\bigl(h(\gamma+x,\gamma+x)\bigr)\right)\right)_{x\in L}$$
is summable in $\mathbb C$. This is a proposition, not a proved theorem in the module.

<!-- lean: Formalism.HermitianLatticesTheory.ThetaSEuclid -->
**Definition 9 (Euclidean theta transformation).** Let $W$ be a finite-dimensional real inner product space, equipped with its Borel structure. Let $\Lambda\subseteq W$ be a discrete full $\mathbb Z$-lattice in $W$; explicitly, $\Lambda$ is a $\mathbb Z$-submodule with discrete subspace topology whose $\mathbb R$-linear span is all of $W$. Let
$$\Lambda^\vee=\{y\in W:\langle y,x\rangle\in\mathbb Z\text{ for all }x\in\Lambda\}$$
be its dual lattice, and let $\operatorname{covol}(\Lambda)$ be the volume of a fundamental domain for $\Lambda$. The Euclidean theta transformation proposition asserts that for every $\eta\in W$ and every $s\in\mathbb C$ with $0<\Im s$, if $d=\dim_{\mathbb R}W$, then
$$\Theta_E(\Lambda,\eta,-s^{-1})=
\frac{(-is)^{d/2}}{\operatorname{covol}(\Lambda)}
\sum_{\mu\in\Lambda^\vee}
\exp\left(2\pi i\langle\eta,\mu\rangle\right)
\exp\left(\pi i s\lVert\mu\rVert^2\right).$$
Here $\operatorname{covol}(\Lambda)$ is regarded as a complex number, and the power is the complex power. This is a proposition, not a proved theorem in the module.
