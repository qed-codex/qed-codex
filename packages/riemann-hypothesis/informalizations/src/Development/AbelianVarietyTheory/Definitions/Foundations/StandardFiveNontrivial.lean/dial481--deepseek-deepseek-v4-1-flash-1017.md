---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/StandardFiveNontrivial.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development sets up a convolution calculus on finite groups and uses it to study complex representations of general linear groups over finite prime fields. The central idea is that complex-valued functions on a finite group, under convolution, form the complex group algebra; consequently sums of the form $\sum_g f(g)\rho(g)$ are exactly the operators coming from the group algebra. This yields a rank–trace formula for idempotent convolution functions, a regular-representation trace calculation, and counting estimates for representations of product groups. The later part constructs and analyzes special unipotent levels in $\mathrm{GL}_N(\mathbb F_p)$, proves nontriviality of a standard five-dimensional level, and establishes existence of a series of generic representations in the case $N=1$.

## 1. Convolution, the group algebra, and adjunction

<!-- lean: GlobalTheory.BadShare.conv -->
Let $G$ be a finite group. For complex-valued functions $a,b:G\to\mathbb C$, define their convolution by

$$
(a*b)(x)=\sum_{y\in G} a(y)\,b(y^{-1}x).
$$

<!-- lean: GlobalTheory.BadShare.dirac -->
Let $\delta_G$ be the Dirac function at the identity, so $\delta_G(x)=1$ if $x=1$ and $0$ otherwise.

<!-- lean: GlobalTheory.BadShare.zc -->
For a function $\chi:G\to\mathbb C$, define

$$
\zeta(\chi)(x)=\frac{\chi(1)}{|G|}\,\chi(x^{-1}).
$$

<!-- lean: GlobalTheory.BadShare.eps -->
For a predicate $S$ on $G$ and a function $\chi$, define

$$
\mathcal E(S,\chi)(x)=
\begin{cases}
\chi(x)^{-1}/|\{u\in G:S(u)\}|,& S(x),\\
0,& \neg S(x).
\end{cases}
$$

In the applications below the set $\{u:S(u)\}$ is a nonempty finite subgroup.

<!-- lean: GlobalTheory.BadShare.IsProj -->
A function $f:G\to\mathbb C$ is called a projection if

$$
f*f=f
\qquad\text{and}\qquad
f(x^{-1})=\overline{f(x)}
\ \text{for all }x\in G.
$$

<!-- lean: GlobalTheory.BadShare.tens -->
For a finite index set $I$, the product of functions $f_i:G\to\mathbb C$ is

$$
\operatorname{Tens}((f_i))(\gamma)=\prod_{i\in I} f_i(\gamma_i),
\qquad \gamma\in G^I.
$$

<!-- lean: GlobalTheory.BadShare.tens2 -->
For two groups $G,H$ and functions $a:G\to\mathbb C$, $b:H\to\mathbb C$, define

$$
\operatorname{Tens}_2(a,b)(x,y)=a(x)b(y).
$$

<!-- lean: GlobalTheory.BadShare.Basic.alg -->
Let $\mathbb C[G]$ be the complex group algebra. Define the embedding

$$
\Phi(f)=\sum_{g\in G} f(g)g.
$$

The following facts are established.

<!-- lean: GlobalTheory.BadShare.Basic.alg_injective -->
<!-- lean: GlobalTheory.BadShare.Basic.coeff_alg -->
<!-- lean: GlobalTheory.BadShare.Basic.alg_coeff -->
<!-- lean: GlobalTheory.BadShare.Basic.coeff_mul_eq_conv -->
<!-- lean: GlobalTheory.BadShare.Basic.alg_conv -->
<!-- lean: GlobalTheory.BadShare.Basic.alg_dirac -->
<!-- lean: GlobalTheory.BadShare.Basic.alg_sub -->
**Proposition (group-algebra calculus).**  
The map $\Phi$ is injective. Its coefficient at $x$ is $f(x)$, and every element of $\mathbb C[G]$ is $\Phi$ applied to its coefficient function. Moreover

$$
\Phi(a*b)=\Phi(a)\Phi(b),\qquad
\Phi(\delta_G)=1,\qquad
\Phi(a-b)=\Phi(a)-\Phi(b).
$$

<!-- lean: GlobalTheory.BadShare.Basic.conv_assoc -->
In particular convolution is associative.

<!-- lean: GlobalTheory.BadShare.Basic.adj -->
Define the adjoint of $f:G\to\mathbb C$ by

$$
f^\dagger(x)=\overline{f(x^{-1})}.
$$

<!-- lean: GlobalTheory.BadShare.Basic.adj_adj -->
<!-- lean: GlobalTheory.BadShare.Basic.adj_conv -->
Then $(f^\dagger)^\dagger=f$, and for functions $a,b$,

$$
(a*b)^\dagger=b^\dagger*a^\dagger.
$$

<!-- lean: GlobalTheory.BadShare.Basic.eq_zero_of_conv_adj -->
*Lemma.* If $a*a^\dagger=0$, then $a=0$.

Indeed, evaluating at the identity gives

$$
0=(a*a^\dagger)(1)=\sum_{y\in G} a(y)\overline{a(y)}
=\sum_{y\in G}\lvert a(y)\rvert^2,
$$

so every value $a(y)$ vanishes.

<!-- lean: GlobalTheory.BadShare.Basic.isProj_of_central -->
**Proposition (central idempotents are projections).**  
If $f*f=f$ and $f$ commutes under convolution with every function, then $f$ is a projection.

The proof uses the preceding lemma to show that $f-f*f^\dagger=0$. Since $f*f^\dagger$ is self-adjoint by the adjunction identity for convolution, it follows that $f=f^\dagger$, which is exactly the self-adjointness condition.

## 2. Representation operators and rank

<!-- lean: GlobalTheory.BadShare.op -->
Let $\rho:G\to\mathrm{GL}_{\mathbb C}(V)$ be a complex representation. For a function $f:G\to\mathbb C$, define

$$
O_\rho(f)=\sum_{g\in G} f(g)\rho(g)\in \operatorname{End}_{\mathbb C}(V),
$$

<!-- lean: GlobalTheory.BadShare.rk -->
and define the rank

$$
r_\rho(f)=\dim_{\mathbb C}\operatorname{range} O_\rho(f).
$$

<!-- lean: GlobalTheory.BadShare.Basic.op_eq_asAlgebraHom -->
The map $O_\rho$ is exactly the algebra representation induced by $\Phi$: for every $f$,

$$
O_\rho(f)=\rho_{\mathbb C[G]}(\Phi(f)),
$$

<!-- lean: GlobalTheory.BadShare.Basic.asAlgebraHom_eq_op -->
and conversely, for every algebra element $A$, the operator $\rho_{\mathbb C[G]}(A)$ equals $O_\rho(f)$ where $f$ is the coefficient function of $A$.

<!-- lean: GlobalTheory.BadShare.Basic.op_conv -->
<!-- lean: GlobalTheory.BadShare.Basic.op_dirac -->
Consequently

$$
O_\rho(a*b)=O_\rho(a)O_\rho(b),
\qquad
O_\rho(\delta_G)=\operatorname{id}_V.
$$

The main rank calculation is the following.

<!-- lean: GlobalTheory.BadShare.Basic.rk_eq_sum_trace -->
**Theorem (rank–trace formula).**  
Assume $V$ is finite-dimensional and $f*f=f$. Then

$$
r_\rho(f)=\sum_{g\in G} f(g)\operatorname{tr}\rho(g).
$$

Indeed, $O_\rho(f)$ is idempotent, so its rank equals its trace, and trace is linear.

<!-- lean: GlobalTheory.BadShare.Basic.isProj_tens -->
<!-- lean: GlobalTheory.BadShare.Basic.isProj_tens2 -->
If each $f_i$ is a projection, then $\operatorname{Tens}((f_i))$ is a projection; similarly, if $a$ and $b$ are projections on their respective groups, then $\operatorname{Tens}_2(a,b)$ is a projection.

<!-- lean: GlobalTheory.BadShare.Basic.conv_tens -->
These follow from the convolution identities

$$
\operatorname{Tens}((a_i))*\operatorname{Tens}((b_i))
=
\operatorname{Tens}((a_i*b_i)),
$$

<!-- lean: GlobalTheory.BadShare.Basic.conv_tens2 -->
and

$$
\operatorname{Tens}_2(a,b)*\operatorname{Tens}_2(a',b')
=
\operatorname{Tens}_2(a*a',b*b').
$$

## 3. The regular representation

<!-- lean: GlobalTheory.BadShare.Basic.regFn -->
Let $\operatorname{Reg}_G$ be the regular representation on the space of functions $G\to\mathbb C$, defined by

$$
(\operatorname{Reg}_G(g)F)(x)=F(g^{-1}x).
$$

<!-- lean: GlobalTheory.BadShare.Basic.op_reg -->
Then

$$
O_{\operatorname{Reg}_G}(f)(F)=f*F.
$$

<!-- lean: GlobalTheory.BadShare.Basic.trace_op_reg -->
Its trace is

$$
\operatorname{tr}\bigl(O_{\operatorname{Reg}_G}(f)\bigr)=|G|\,f(1).
$$

<!-- lean: GlobalTheory.BadShare.Basic.rk_reg -->
If $f*f=f$, then the rank–trace formula gives

$$
r_{\operatorname{Reg}_G}(f)=|G|\,f(1).
$$

<!-- lean: GlobalTheory.BadShare.Basic.isProj_dirac -->
The Dirac function $\delta_G$ is a projection.

## 4. Counting property and trace vanishing

Let $p_1,p_2$ be primes, let $N\ge 0$ be an integer, and let $I,J$ be finite index sets. Put

$$
\Gamma_1=(\mathrm{GL}_N(\mathbb F_{p_1}))^I,
\qquad
\Gamma_2=(\mathrm{GL}_N(\mathbb F_{p_2}))^J.
$$

<!-- lean: GlobalTheory.BadShare.AllUnip -->
A tuple $\gamma$ in one of these product groups is all-unipotent if each component $\gamma_v-I_N$ is nilpotent (where $I_N$ denotes the $N\times N$ identity matrix).

<!-- lean: GlobalTheory.BadShare.CountAt -->
For a representation $\rho$ of $\Gamma_1\times\Gamma_2$ on a complex vector space $V$ and a real number $\varepsilon$, the counting property $\operatorname{Ct}_\rho(\varepsilon)$ asserts the existence of $c>0$ such that for every projection $f$ on $\Gamma_1\times\Gamma_2$ such that either every $\gamma$ with $f(\gamma)\ne 0$ has its first component $\gamma_1$ all-unipotent, or every $\gamma$ with $f(\gamma)\ne 0$ has its second component $\gamma_2$ all-unipotent, one has

$$
\bigl|r_\rho(f)-c\,\Re f(1)\bigr|
\le
\varepsilon\,c\,\Re f(1).
$$

<!-- lean: GlobalTheory.BadShare.Basic.countAt_of_trace_eq_zero -->
**Theorem (trace vanishing implies counting).**  
Assume $V$ is finite-dimensional and nonzero. If for every $\gamma\ne1$ such that either the first or the second component is all-unipotent one has

$$
\operatorname{tr}\rho(\gamma)=0,
$$

then $\operatorname{Ct}_\rho(0)$ holds.

For a projection $f$, the rank–trace formula gives

$$
r_\rho(f)=\sum_{\gamma} f(\gamma)\operatorname{tr}\rho(\gamma).
$$

All terms with $\gamma\ne1$ vanish by hypothesis, and the identity term contributes $f(1)\dim V$. Hence the inequality with $c=\dim V$ and $\varepsilon=0$ is an equality.

<!-- lean: GlobalTheory.BadShare.Basic.countAt_reg -->
For the regular representation of $\Gamma_1\times\Gamma_2$, the counting property holds at $\varepsilon=0$, with constant $c=|\Gamma_1\times\Gamma_2|$, because the regular rank formula gives $r(f)=|\Gamma_1\times\Gamma_2|\,f(1)$ for every projection $f$.

<!-- lean: GlobalTheory.BadShare.Basic.finrank_pos_of_countAt -->
**Theorem (positivity from counting).**  
If $\varepsilon<1$ and $\operatorname{Ct}_\rho(\varepsilon)$ holds, then $\dim_{\mathbb C}V>0$. The proof tests the counting inequality on the Dirac projection $\delta$. Since $O_\rho(\delta)=\operatorname{id}_V$, one has $r_\rho(\delta)=\dim V$ and $\delta(1)=1$. If $\dim V=0$, the inequality would force $c\le \varepsilon c<c$, a contradiction.

## 5. Levels in $\mathrm{GL}_N(\mathbb F_p)$

<!-- lean: GlobalTheory.BadShare.GG -->
Fix a prime $p$ and $N\ge0$. Write

$$
\mathrm{GL}_N(p)=\mathrm{GL}_N(\mathbb F_p).
$$

<!-- lean: GlobalTheory.BadShare.IsUp -->
An element $u\in \mathrm{GL}_N(p)$ is upper unitriangular if all diagonal entries are $1$ and all entries below the diagonal are $0$.

<!-- lean: GlobalTheory.BadShare.Lev -->
A level $L$ consists of:

<!-- lean: GlobalTheory.BadShare.Lev.sharp -->
- a sharpness flag $\sigma_L\in\{0,1\}$;
<!-- lean: GlobalTheory.BadShare.Lev.s -->
<!-- lean: GlobalTheory.BadShare.Lev.k -->
<!-- lean: GlobalTheory.BadShare.Lev.hk -->
- nonnegative integers $s_L,k_L$ with $s_L+k_L<N$;
<!-- lean: GlobalTheory.BadShare.Lev.ψ -->
<!-- lean: GlobalTheory.BadShare.Lev.hψ -->
- a nontrivial additive character $\psi_L:\mathbb F_p\to\mathbb C^\times$;
<!-- lean: GlobalTheory.BadShare.Lev.co -->
- a unit-valued covector $c_L:\{0,\dots,N-1\}\to\mathbb F_p^\times$.

<!-- lean: GlobalTheory.BadShare.Lev.Mem -->
Let $K_L$ be the set of $u\in\mathrm{GL}_N(p)$ such that $u$ is upper unitriangular and, if $\sigma_L=1$, then for all indices $a,b$ with

$$
s_L\le a<s_L+k_L,\qquad b=s_L+k_L,
$$

one has $u_{a,b}=0$.

<!-- lean: GlobalTheory.BadShare.Basic.levGrp -->
The set $K_L$ is a subgroup of $\mathrm{GL}_N(p)$.

<!-- lean: GlobalTheory.BadShare.Basic.mem_one -->
<!-- lean: GlobalTheory.BadShare.Basic.mem_mul -->
<!-- lean: GlobalTheory.BadShare.Basic.mem_inv -->
It contains the identity, is closed under multiplication, and is closed under inversion.

<!-- lean: GlobalTheory.BadShare.Lev.Edge -->
Define the edge relation $\mathrm{Ed}_L(a,b)$ on indices $a,b\in\{0,\dots,N-1\}$ as follows. If $\sigma_L=0$, then $\mathrm{Ed}_L(a,b)$ means $b=a+1$. If $\sigma_L=1$, then $\mathrm{Ed}_L(a,b)$ means either

- $b=a+1$, $a+1\ne s_L$, and it is not the case that $0<k_L$ and $a+1=s_L+k_L$, or
- $a+1=s_L$ and $b=s_L+k_L$.

<!-- lean: GlobalTheory.BadShare.Lev.chi -->
Define

$$
\chi_L(u)
=
\psi_L\!\left(
\sum_{a,b:\,\mathrm{Ed}_L(a,b)} c_L(a)\,u_{a,b}
\right),
$$

where the inner sum is taken in $\mathbb F_p$.

<!-- lean: GlobalTheory.BadShare.Lev.e -->
Let

$$
\eta_L(u)=
\begin{cases}
\chi_L(u)^{-1}/|K_L|,& u\in K_L,\\
0,& u\notin K_L.
\end{cases}
$$

The following properties are established.

<!-- lean: GlobalTheory.BadShare.Basic.chi_mul -->
<!-- lean: GlobalTheory.BadShare.Basic.entry_mul -->
- For $u,w\in K_L$, one has $\chi_L(uw)=\chi_L(u)\chi_L(w)$. This follows from the entry additivity: if $\mathrm{Ed}_L(a,b)$, then
  

$$
(uw)_{a,b}=u_{a,b}+w_{a,b}.
$$

<!-- lean: GlobalTheory.BadShare.Basic.chi_one -->
<!-- lean: GlobalTheory.BadShare.Basic.chi_inv -->
- $\chi_L(1)=1$, and for $u\in K_L$, $\chi_L(u^{-1})=\chi_L(u)^{-1}$.
<!-- lean: GlobalTheory.BadShare.Basic.norm_chi -->
<!-- lean: GlobalTheory.BadShare.Basic.chi_ne -->
- For every $u\in\mathrm{GL}_N(p)$, $\lvert\chi_L(u)\rvert=1$, hence $\chi_L(u)\ne0$.
<!-- lean: GlobalTheory.BadShare.Basic.levChiHom -->
- The restricted character $\chi_L|_{K_L}$ is a homomorphism $K_L\to\mathbb C^\times$.
<!-- lean: GlobalTheory.BadShare.Basic.isProj_e -->
- The function $\eta_L$ is a projection in the convolution sense.

<!-- lean: GlobalTheory.BadShare.Basic.isNilpotent_of_isUp -->
If $u$ is upper unitriangular, then $u-I$ is nilpotent.

<!-- lean: GlobalTheory.BadShare.Basic.allUnip_of_tens_e -->
Consequently, if $L_1,\dots,L_m$ are levels and $\gamma_i\in\mathrm{GL}_N(p)$ satisfy

$$
\prod_i \eta_{L_i}(\gamma_i)\ne0,
$$

then every $\gamma_i$ is unipotent, i.e. $\gamma_i-I$ is nilpotent.

<!-- lean: GlobalTheory.BadShare.Basic.levOfChar -->
For a nontrivial additive character $\psi$, parameters $b\in\{0,1\}$, $s,k$ with $s+k<N$, the level with all covector entries equal to $1$ is denoted $\operatorname{levOfChar}(\psi,b,s,k)$.

<!-- lean: GlobalTheory.BadShare.Basic.levStandard -->
The standard level $\operatorname{levStandard}(p,N,b,s,k)$ uses the standard additive character $x\mapsto e^{2\pi i x/p}$ and all covector entries equal to $1$.

<!-- lean: GlobalTheory.BadShare.Basic.standard_edge_five -->
For the standard level with $N=5$, $\sigma=1$, $s=1$, and $k=2$, the edge relation is exactly

$$
(0,3),\quad (1,2),\quad (3,4).
$$

<!-- lean: GlobalTheory.BadShare.Basic.standard_five_nontrivial -->
Moreover, this level is nontrivial: there exists $u\in K_L$ with $\chi_L(u)\ne1$, and there exists an upper unitriangular $u$ that is not in $K_L$.

<!-- lean: GlobalTheory.BadShare.Basic.transv -->
For $a\ne b$, let $T_{a,b}$ be the elementary transvection $I+e_{a,b}$, where $e_{a,b}$ is the matrix with a single $1$ in position $(a,b)$.

<!-- lean: GlobalTheory.BadShare.Basic.transv_apply -->
Its entries are

$$
(T_{a,b})_{i,j}=\delta_{i,j}+\delta_{a,i}\delta_{b,j}.
$$

<!-- lean: GlobalTheory.BadShare.Basic.isUp_transv -->
If $a<b$, then $T_{a,b}$ is upper unitriangular.

## 6. Generic representations, series, and good sums

<!-- lean: GlobalTheory.BadShare.IsGeneric -->
A representation $\rho$ of $\mathrm{GL}_N(p)$ is called generic if there exists a level $L$ with $\sigma_L=0$ and a nonzero vector $v$ such that for every upper unitriangular $u$,

$$
\rho(u)v=\chi_L(u)v.
$$

Let $\mathcal S_{p,N}$ be the finite set of polynomials $f\in\mathbb F_p[X]$ of the form

$$
f=X^N+\sum_{i=0}^{N-1} c_i X^i
$$

which are squarefree and have nonzero constant coefficient. For $f\in\mathcal S_{p,N}$, let $\mathrm{TC}_p(f)$ be the imported torus cardinal, defined as the product $\prod_d (p^d-1)$ over the degree type of $f$.

<!-- lean: GlobalTheory.BadShare.IsSeries -->
A family $\tau$ assigning to each polynomial $f$ a function $\mathrm{GL}_N(p)\to\mathbb C$ is a series if:

1. $\tau$ is injective on $\mathcal S_{p,N}$;
2. for every $f\in\mathcal S_{p,N}$, there exists a simple finite-dimensional complex representation $W$ of $\mathrm{GL}_N(p)$ such that its character equals $\tau(f)$, $W$ is generic, and
   

$$
\dim W\cdot \mathrm{TC}_p(f)
   =
   \prod_{i=0}^{N-1}(p^{i+1}-1).
$$

<!-- lean: GlobalTheory.BadShare.eGood -->
For finite index set $I$, natural number $m$, families

$$
\tau_i:\mathbb F_p[X]\to \mathrm{GL}_N(p)\to\mathbb C
$$

and channels $ch_i:\{1,\dots,m\}\to\mathbb F_p^\times$, define the **prime-to-$\ell$ part** of a nonzero element $x\in\overline{\mathbb F}_p^\times$ of finite multiplicative order $\ell^b r$ (with $\ell$ prime and $\gcd(\ell,r)=1$) to be $x^{\ell^b c}$, where $c\in\{0,\dots,r-1\}$ satisfies $\ell^b c\equiv 1\pmod r$, and write $v_\ell(n)$ for the $\ell$-adic valuation of a positive integer $n$ (the largest exponent $k$ with $\ell^k\mid n$). Let $\mathcal G_{p,N,ch}$ be the finite good set of tuples $(F_i)\in\prod_{i\in I}\mathcal S_{p,N}$ satisfying: (i) for every $i\in I$, distinct roots of $F_i$ in $\overline{\mathbb F}_p$ have distinct prime-to-$\ell$ parts for every prime $\ell$ outside the bad-prime set $\mathcal B(N)$ ($\ell=p$ or $p^e<\ell^{4v_\ell(p^e-1)}$ for some $1\le e\le N$); (ii) for every $i\in I$, $j\in\{1,\dots,m\}$, prime $\ell\ne p$, and root $x$ of $F_i$, the prime-to-$\ell$ part of $x$ differs from those of $ch_{i,j}$ and $ch_{i,j}^{-1}$ (viewed in $\overline{\mathbb F}_p$ via $\mathbb F_p\hookrightarrow\overline{\mathbb F}_p$); (iii) there is no $a\ge1$ with $2a\le N$ such that every $F_i$ has a divisor of degree $a$; and (iv) some $F_i$ has an irreducible divisor $h$ of prime degree with $N<2\deg h$ and $\deg h+3\le N$. Define

$$
E_{\mathrm{good}}(\gamma)
=
\sum_{F\in\mathcal G_{p,N,ch}}
\prod_{i\in I}\zeta(\tau_i(F_i))(\gamma_i).
$$

This is the good-sum construction for the families and channels.

<!-- lean: GlobalTheory.BadShare.Basic.not_isSeries_zero -->
If $N=0$, no series exists: since the constant polynomial $1$ belongs to $\mathcal S_{p,0}$, a series would require a generic representation and hence a level $L$, but the defining inequality $s_L+k_L<0$ is impossible.

<!-- lean: GlobalTheory.BadShare.Basic.mem_sqSet_one -->
If $N=1$, then every $f\in\mathcal S_{p,1}$ has the form

$$
f(X)=X+c
$$

with $c=f(0)\ne0$.

<!-- lean: GlobalTheory.BadShare.Basic.lineRep -->
For a multiplicative character $\lambda:\mathbb F_p^\times\to\mathbb C^\times$, define the line representation of $\mathrm{GL}_N(p)$ on $\mathbb C$ by

$$
\rho_\lambda(g)=\lambda(\det g).
$$

<!-- lean: GlobalTheory.BadShare.Basic.char_lineRep -->
Its character is $\lambda(\det g)$.

<!-- lean: GlobalTheory.BadShare.Basic.exists_isSeries_one -->
Using the fact that $\mathbb C$ has enough roots of unity, there is a group isomorphism $\varphi : \operatorname{Hom}(\mathbb F_p^\times, \mathbb C^\times) \xrightarrow{\sim} \mathbb F_p^\times$, which allows one to assign to each $f(X)=X+f(0)\in\mathcal S_{p,1}$ the distinct multiplicative character $\varphi^{-1}(f(0))$ and build a series for $N=1$ from the corresponding line representations. Thus a series exists for $N=1$.

## 7. Arithmetic example

<!-- lean: GlobalTheory.BadShare.PrimeOK -->
Define the arithmetic admissibility predicate $\mathrm{Adm}(g,q,d)$ to mean that $q$ and $d$ are primes, both are different from $2$, $q\ne d$, $\max(q,d)\ge16$, $16qd\mid g-1$, and $2^{12}\le g$.

<!-- lean: GlobalTheory.BadShare.Basic.primeOK_example -->
The development verifies that

$$
\mathrm{Adm}(6529,3,17)
$$

holds and that $6529$ is prime.
