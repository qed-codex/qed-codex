---
module: "src/Formalism/SatakeDualWeyl/StatementE.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This statement-only module sets up the local Cartan and Satake statements for $\mathrm{GL}_n$ over the completion of a number field at a finite place. The central objects are the local adic integers, the residue cardinality, a uniformizer, an integer valuation, diagonal power matrices, upper triangular matrices, a spherical character, and the corresponding spherical Hecke algebra. The final six declarations are named propositions stated without proof in this module: the Cartan decomposition, Cartan uniqueness, commutativity of the spherical Hecke algebra, existence and uniqueness of spherical functions, the Satake eigenvalue formula, and a double-coset count.

Let $F$ be a number field with ring of integers $\mathcal O_F$, and let $v$ be a height-one prime of $\mathcal O_F$, viewed as a finite place. Write $F_v$ for the completion of $F$ at $v$, equipped with its multiplicative discrete valuation $|\cdot|_v : F_v \to \{0\} \cup \{t^m : m \in \mathbb Z\}$, where the value group $\{t^m : m \in \mathbb Z\}$ is a multiplicative copy of $\mathbb Z$ (with $t^{m_1} t^{m_2} = t^{m_1+m_2}$ and $0 < t^m < t^{m'}$ for $m < m'$).

<!-- lean: Formalism.UG.Ov -->
**Definition 1 (Local integral subring).** The local integral subring $\mathcal O_v\subset F_v$ is the subring of adic integers in the completion, equivalently the underlying subring of the adic completion of $\mathcal O_F$ at $v$.

<!-- lean: Formalism.UG.qV -->
**Definition 2 (Residue cardinality).** The integer $q_v$ is the absolute norm of the prime ideal underlying $v$. It is the cardinality of the residue field of $v$.

<!-- lean: Formalism.UG.IsUnifV -->
**Definition 3 (Uniformizer predicate).** An element $\varpi\in F_v$ is a uniformizer at $v$ if its valuation corresponds to $-1$ in the value group:
$$ |\varpi|_v = t^{-1}. $$

<!-- lean: Formalism.UG.ordV -->
**Definition 4 (Integer valuation).** For $z\in F_v$, define $\operatorname{ord}_v(z)=0$ if $|z|_v=0$. If $|z|_v\ne0$ and $|z|_v=t^{-m}$ with $m\in\mathbb Z$, set $\operatorname{ord}_v(z)=m$. Thus $\operatorname{ord}_v$ is the normalized integer valuation, with $\operatorname{ord}_v(\varpi)=1$ for a uniformizer $\varpi$.

<!-- lean: Formalism.UG.diagPow -->
**Definition 5 (Diagonal power matrix).** For $\omega\in F_v$ and $\mathbf a=(a_0,\ldots,a_{n-1})\in\mathbb Z^n$, let
$$ D_{\omega}(\mathbf a)=\operatorname{diag}(\omega^{a_0},\ldots,\omega^{a_{n-1}})\in \mathrm{Matrix}_{n\times n}(F_v), $$
the diagonal matrix over $F_v$ with $i$-th diagonal entry $\omega^{a_i}$, where the powers are integer powers.

<!-- lean: Formalism.UG.IsUpperB -->
**Definition 6 (Upper triangular general linear matrix).** For $b\in\mathrm{GL}_n(F_v)$, write $[b]$ for the underlying matrix in $\mathrm{Matrix}_{n\times n}(F_v)$. The matrix $b$ is upper triangular if $[b]_{ij}=0$ whenever $j<i$, where $[b]_{ij}$ is the entry in row $i$ and column $j$.

<!-- lean: Formalism.UG.chiDelta -->
**Definition 7 (Spherical character factor).** For $\alpha=(\alpha_0,\ldots,\alpha_{n-1})\in\mathbb C^n$ and $b\in\mathrm{GL}_n(F_v)$ with underlying diagonal entries $[b]_{ii}$, define
$$ \chi_\alpha(b)=\prod_{i=0}^{n-1} \alpha_i^{\operatorname{ord}_v([b]_{ii})}\, q_v^{-\operatorname{ord}_v([b]_{ii})\cdot\frac{n-1-2i}{2}}, $$
where $q_v$ is viewed as a complex number and $i$ in the exponent $\frac{n-1-2i}{2}$ is identified with its complex image.

For commutative rings $A$ and $B$, a ring homomorphism $\phi:A\to B$, and a natural number $n$, let $\mathrm{bc}(\phi):\mathrm{GL}_n(A)\to\mathrm{GL}_n(B)$ be the monoid homomorphism obtained by applying $\phi$ entrywise to matrices. For a field $L$, a subring $\mathcal R\subseteq L$, and a natural number $n$, the subgroup $\mathrm{GLint}_n(\mathcal R)\subseteq\mathrm{GL}_n(L)$ is the range of $\mathrm{bc}$ applied to the inclusion $\mathcal R\hookrightarrow L$; thus it consists of general linear matrices over $L$ that come from invertible matrices over $\mathcal R$.

<!-- lean: Formalism.UG.IsSpherical -->
**Definition 8 (Spherical function with parameter $\alpha$).** A function $\varphi:\mathrm{GL}_n(F_v)\to\mathbb C$ is spherical with parameter $\alpha\in\mathbb C^n$ if, for every upper triangular $b\in\mathrm{GL}_n(F_v)$, every $\gamma\in\mathrm{GL}_n(F_v)$, and every $\kappa\in\mathrm{GLint}_n(\mathcal O_v)$,
$$ \varphi(b \gamma \kappa)=\chi_\alpha(b)\varphi(\gamma). $$

<!-- lean: Formalism.UG.CartanDecomp -->
**Definition 9 (Named proposition: Cartan decomposition).** The named proposition asserts: for every number field $F$, finite place $v$, natural number $n$, and $\varpi\in\mathcal O_v$ that is a uniformizer at $v$, every $\gamma\in\mathrm{GL}_n(F_v)$ admits a nonincreasing vector $\mathbf a\in\mathbb Z^n$ and matrices $\kappa_1,\kappa_2\in\mathrm{GLint}_n(\mathcal O_v)$ such that
$$ [\gamma]=[\kappa_1]\,D_{\varpi}(\mathbf a)\,[\kappa_2]. $$
Here nonincreasing means $a_0\ge a_1\ge\cdots\ge a_{n-1}$. This proposition is stated without proof.

<!-- lean: Formalism.UG.CartanUnique -->
**Definition 10 (Named proposition: Cartan uniqueness).** The named proposition asserts: for every number field $F$, finite place $v$, natural number $n$, and $\varpi\in\mathcal O_v$ that is a uniformizer at $v$, if $\mathbf a,\mathbf a'\in\mathbb Z^n$ are nonincreasing and $\lambda_1,\lambda_2\in\mathrm{GLint}_n(\mathcal O_v)$ satisfy
$$ [\lambda_1]\,D_{\varpi}(\mathbf a)\,[\lambda_2]=D_{\varpi}(\mathbf a'), $$
then $\mathbf a=\mathbf a'$.

For a group $G$, a subgroup $K\le G$, and a commutative ring $R$, a function $f:G\to R$ is bi-invariant under $K$ if
$$ f(u \eta w)=f(\eta) $$
for all $u,w\in K$ and $\eta\in G$. The predicate $\operatorname{FinDosetSupp}_K(f)$ holds if there exists a finite subset $S\subseteq G$ such that for every $\eta\in G$ with $f(\eta)\ne0$, there exist $s\in S$ and $u,w\in K$ with
$$ \eta=u s w. $$
The Hecke module $\operatorname{Hecke}_R(K)$ is the $R$-submodule of all functions $f:G\to R$ that are bi-invariant under $K$ and satisfy $\operatorname{FinDosetSupp}_K(f)$. For functions $f_1,f_2:G\to R$, their convolution is
$$ (f_1\star f_2)(\eta)=\operatorname{finsum}_{c} f_1(\operatorname{out}(c))\, f_2(\operatorname{out}(c)^{-1}\eta), $$
where $c$ ranges over the quotient of $G$ by $K$ and $\operatorname{out}(c)$ is the chosen representative of the coset $c$ in $G/K$.

<!-- lean: Formalism.UG.HeckeCommGL -->
**Definition 11 (Named proposition: commutativity of the spherical Hecke algebra).** The named proposition asserts: for every number field $F$, finite place $v$, natural number $n$, and commutative ring $R$, the convolution product on the Hecke module $\operatorname{Hecke}_R(\mathrm{GLint}_n(\mathcal O_v))$ of $\mathrm{GL}_n(F_v)$ is commutative. Thus, for all $f_1,f_2\in\operatorname{Hecke}_R(\mathrm{GLint}_n(\mathcal O_v))$,
$$ f_1\star f_2=f_2\star f_1. $$

<!-- lean: Formalism.UG.SphericalExists -->
**Definition 12 (Named proposition: existence and uniqueness of spherical functions).** The named proposition asserts: for every number field $F$, finite place $v$, natural number $n$, and $\alpha\in\mathbb C^n$ with all $\alpha_i\ne0$, there exists a spherical function $\varphi:\mathrm{GL}_n(F_v)\to\mathbb C$ with $\varphi(1)=1$, and every spherical function $\psi$ with the same parameter $\alpha$ satisfies
$$ \psi(\gamma)=\psi(1)\varphi(\gamma)\qquad\text{for all }\gamma\in\mathrm{GL}_n(F_v). $$

For a group $G$, a subgroup $K\le G$, a commutative ring $R$, an $R$-module $W$, a function $f:G\to R$, and a function $\Phi:G\to W$, define the Hecke action
$$ (\operatorname{hAct}_K(f,\Phi))(\eta)=\operatorname{finsum}_{d} f(\operatorname{out}(d))\bullet\Phi(\eta\,\operatorname{out}(d)), $$
where $d$ ranges over the quotient of $G$ by $K$, $\operatorname{out}(d)$ is the chosen representative of the coset $d$ in $G/K$, and $\bullet$ denotes scalar multiplication.

For a field $L$, a natural number $n$, an element $\omega\in L$, and a natural number $j$, let $\operatorname{diagJ}_{j,n}(\omega)$ be the $n\times n$ matrix over $L$ whose $i$-th diagonal entry is $\omega$ if $i<j$ and $1$ if $i\ge j$, with all off-diagonal entries $0$. For a field $L$, a subring $\mathcal R\subseteq L$, an element $\omega\in L$, natural numbers $n$ and $j$, and a commutative ring $R$, let
$$ T_{j,n}^{(R,L,\mathcal R,\omega)}:\mathrm{GL}_n(L)\to R $$
be the indicator function of the set of matrices $\gamma\in\mathrm{GL}_n(L)$ for which there exist $\mu_1,\mu_2\in\mathrm{GLint}_n(\mathcal R)$ such that
$$ [\gamma]=[\mu_1]\,\operatorname{diagJ}_{j,n}(\omega)\,[\mu_2]. $$
Thus $T_{j,n}^{(R,L,\mathcal R,\omega)}$ equals $1$ on this set and $0$ outside it. For $\alpha=(\alpha_0,\ldots,\alpha_{n-1})$, write $e_j(\alpha)$ for the $j$-th elementary symmetric sum, namely the sum over $j$-element subsets $S\subseteq\{0,\ldots,n-1\}$ of $\prod_{i\in S}\alpha_i$:
$$ e_j(\alpha)=\sum_{\substack{S\subseteq\{0,\ldots,n-1\}\\ |S|=j}}\prod_{i\in S}\alpha_i. $$

<!-- lean: Formalism.UG.SatakeTj -->
**Definition 13 (Named proposition: Satake eigenvalue formula).** The named proposition asserts: for every number field $F$, finite place $v$, natural number $n$, and $\varpi\in\mathcal O_v$ that is a uniformizer at $v$, every $\alpha\in\mathbb C^n$ with all $\alpha_i\ne0$, every spherical function $\varphi$ with parameter $\alpha$, and every natural number $j\le n$, the Hecke action satisfies
$$ T_{j,n}^{(\mathbb C,F_v,\mathcal O_v,\varpi)}\triangleright\varphi
= q_v^{\frac{j(n-j)}{2}} e_j(\alpha_0,\ldots,\alpha_{n-1})\,\varphi, $$
where $\triangleright$ denotes the Hecke action $\operatorname{hAct}$. This is an equality of functions on $\mathrm{GL}_n(F_v)$.

<!-- lean: Formalism.UG.TjCosets -->
**Definition 14 (Named proposition: double-coset count).** The named proposition (stated without proof) asserts: for every number field $F$, finite place $v$, natural number $n$, and $\varpi\in\mathcal O_v$ that is a uniformizer at $v$, and every natural number $j\le n$,
$$ \#\{x\in \mathrm{GL}_n(F_v)/\mathrm{GLint}_n(\mathcal O_v): T_{j,n}^{(\mathbb Z,F_v,\mathcal O_v,\varpi)}(\operatorname{out}(x))\ne0\}
\cdot \prod_{i=0}^{j-1}(q_v^{i+1}-1)
= \prod_{i=0}^{j-1}(q_v^{n-i}-1), $$
where $\operatorname{out}(x)$ is a chosen representative of the coset $x$ and the cardinality is viewed as an integer. The value $T_{j,n}^{(\mathbb Z,F_v,\mathcal O_v,\varpi)}(\operatorname{out}(x))$ is independent of the chosen representative: the defining set of $T_{j,n}^{(\mathbb Z,F_v,\mathcal O_v,\varpi)}$ is invariant under left and right multiplication by $\mathrm{GLint}_n(\mathcal O_v)$, since for $\gamma\in\mathrm{GL}_n(F_v)$ with $[\gamma]=[\mu_1]\operatorname{diagJ}_{j,n}(\varpi)[\mu_2]$ and $\kappa\in\mathrm{GLint}_n(\mathcal O_v)$ one has
$$ [\kappa\gamma]=([\kappa][\mu_1])\operatorname{diagJ}_{j,n}(\varpi)[\mu_2],\qquad
[\gamma\kappa]=[\mu_1]\operatorname{diagJ}_{j,n}(\varpi)([\mu_2][\kappa]), $$
with $[\kappa][\mu_1],[\mu_2][\kappa]\in\mathrm{GLint}_n(\mathcal O_v)$.
