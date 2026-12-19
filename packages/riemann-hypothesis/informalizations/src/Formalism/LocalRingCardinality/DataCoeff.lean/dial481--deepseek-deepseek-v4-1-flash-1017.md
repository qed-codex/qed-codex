---
module: "src/Formalism/LocalRingCardinality/DataCoeff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We set up a formalism of dominant integer weights, Weyl and dual Weyl submodules, determinant-twisted general linear group actions, and normalized Fock pairings. Starting from dominant weights and their shifted natural weight vectors, we define the Weyl and dual Weyl submodules in a polynomial ring in $N\times N$ variables, the extremal polynomial, the square and round actions, the normalized complex and rational Fock pairings, and the column coefficient tensor product. We then state ten propositions recording natural-weight identities, a round-square bridge, multiplicativity and stability of the actions, highest-weight behavior, normalization and unitarity of the Fock pairing, an integral duality criterion, local containment at large primes, and a bridge from integral highest weights to dominant weights.

Throughout, for a nonnegative integer $N$, let $I_N=\{0,\ldots,N-1\}$ with its natural order. For a commutative ring $R$, let $R[x_{i,j}]$ denote the polynomial ring in variables indexed by $i,j\in I_N$. Let $R^\times$ be the group of units of $R$, and let $GL_N(R)$ be the group of invertible $N\times N$ matrices over $R$.

<!-- lean: Formalism.BasicNotions.DomWeight -->
**Definition 1 (Dominant weight).** A dominant weight of length $N$ is an integer sequence $\lambda=(\lambda_i)_{i\in I_N}$ that is nonincreasing: if $i\le j$ in $I_N$, then $\lambda_i\ge\lambda_j$. We write $\lambda_i$ for the $i$-th entry.

<!-- lean: Formalism.BasicNotions.DomWeight.detShift -->
**Definition 2 (Determinant shift).** For a dominant weight $\lambda$, the determinant shift is
$$d_\lambda=\begin{cases}\lambda_{N-1},&N>0,\\0,&N=0.\end{cases}$$

<!-- lean: Formalism.BasicNotions.DomWeight.natW -->
**Definition 3 (Natural weight vector).** For a dominant weight $\lambda$, the natural weight vector is $n_\lambda(i)=(\lambda_i-d_\lambda)$ regarded as a natural number. When $N>0$, the integer $\lambda_i-d_\lambda$ is nonnegative because $\lambda$ is nonincreasing.

<!-- lean: Formalism.BasicNotions.DomWeight.dual -->
**Definition 4 (Dual weight).** The dual dominant weight is $\lambda^\vee_i=-\lambda_{N-1-i}$ for $i\in I_N$.

<!-- lean: Formalism.BasicNotions.DomWeight.spread -->
**Definition 5 (Spread).** The spread of $\lambda$ is
$$s_\lambda=\begin{cases}\lambda_0-\lambda_{N-1}+N,&N>0,\\0,&N=0.\end{cases}$$

<!-- lean: Formalism.BasicNotions.rhoVec -->
**Definition 6 (Rho vector).** For $i\in I_N$, define $\rho_N(i)=\frac{N-1}{2}-i$ in $\mathbb Q$.

<!-- lean: Formalism.BasicNotions.hcToWeightQ -->
**Definition 7 (Highest-weight shift).** For a rational vector $\xi:I_N\to\mathbb Q$, its highest-weight shift is $\xi^\rho_i=\xi_i-\rho_N(i)$.

<!-- lean: Formalism.BasicNotions.IsIntegralHC -->
**Definition 8 (Integral highest weight).** A rational vector $\xi:I_N\to\mathbb Q$ is integral if for every $i\in I_N$ there exists an integer $z_i$ such that $\xi^\rho_i=z_i$.

We recall the polynomial-ring constructions used below. For a commutative ring $R$, integers $r,n\ge0$, and a matrix $M=(M_{a,b})\in M_r(R)$, let $\sigma_M$ be the $R$-algebra endomorphism of $R[x_{i,j}]$ with $i\in I_r$, $j\in I_n$, determined by
$$\sigma_M(x_{a,j})=\sum_{b\in I_r} M_{a,b}x_{b,j}.$$
For $s\le r,n$, let $P_s$ be the determinant of the $s\times s$ matrix $(x_{p,q})_{0\le p,q<s}$. For a column weight $\nu:I_n\to\mathbb N$, set $\nu^+(s)=\nu(s+1)$ if $s+1<n$ and $\nu^+(s)=0$ otherwise, and define
$$H_\nu=\prod_{s=0}^{n-1}P_{s+1}^{\,\nu(s)-\nu^+(s)},$$
with natural-number subtraction in the exponent. Let $D_\nu$ be the dual Weyl module: it is the intersection of the weighted homogeneous component in which the total degree in column $j$ is $\nu(j)$ for every $j$ with the common kernel of the column-addition maps $\gamma_{l,j}-\eta$ for all $l,j\in I_n$ with $l<j$. Here $\eta$ renames variables into an enlarged variable set with one added variable $y$, and $\gamma_{l,j}$ fixes $x_{i,j'}$ for $j'\ne j$ and sends $x_{i,j}$ to $x_{i,j}+y\,x_{i,l}$ in the enlarged set. For $a,b\in I_r$, let $\phi_{a,b}$ be the $R$-algebra map from $R[x_{i,j}]$ to $R[x_{i,j}][T]$ sending $x_{i,j}$ to $x_{i,j}+T x_{a,j}$ if $i=b$, and to $x_{i,j}$ otherwise. For $k\ge0$, let $\psi_{a,b,k}(f)$ be the coefficient of $T^k$ in $\phi_{a,b}(f)$. A finite word is a finite sequence of triples $(a,b,k)$; applying the corresponding coefficient-extraction operations successively to a polynomial gives an element of $R[x_{i,j}]$. Let $W_\nu$ be the $R$-span of all elements obtained from $H_\nu$ by all finite words. The round action is $\tau_g=\sigma_{g^{-1}}$. Finally, for polynomials $f,g$ in variables indexed by a set $J$, write $f_{\mathbf m}$ for the coefficient of the monomial $x^{\mathbf m}$. Define
$$F_{\mathbb Q}(f,g)=\sum_{\mathbf m} f_{\mathbf m}g_{\mathbf m}\prod_{k}(\mathbf m_k)!,\qquad
F_{\mathbb C}(f,g)=\sum_{\mathbf m} f_{\mathbf m}\overline{g_{\mathbf m}}\prod_{k}(\mathbf m_k)!.$$

<!-- lean: Formalism.BasicNotions.nablaSq -->
**Definition 9 (Nabla-square module).** For a commutative ring $R$, a nonnegative integer $N$, and a dominant weight $\lambda$ of length $N$, the nabla-square module is the submodule
$$\nabla^2_\lambda(R)=D_{n_\lambda}\subseteq R[x_{i,j}],\qquad i,j\in I_N,$$
where $D_\nu$ is the dual Weyl module defined above.

<!-- lean: Formalism.BasicNotions.delSq -->
**Definition 10 (Delta-square module).** The delta-square module is the submodule
$$\Delta^2_\lambda(R)=W_{n_\lambda}\subseteq R[x_{i,j}],\qquad i,j\in I_N,$$
where $W_\nu$ is the Weyl module defined above.

<!-- lean: Formalism.BasicNotions.extremal -->
**Definition 11 (Extremal polynomial).** The extremal polynomial is
$$E_{\lambda,R}=H_{n_\lambda}\in R[x_{i,j}],\qquad i,j\in I_N,$$
the highest-weight polynomial for the column weight $n_\lambda$.

<!-- lean: Formalism.BasicNotions.detPow -->
**Definition 12 (Determinant power).** For $g\in GL_N(R)$ and $e\in\mathbb Z$, let $\det^e(g)$ be the $e$-th power of the determinant unit $\det(g)\in R^\times$, regarded as an element of $R$.

<!-- lean: Formalism.BasicNotions.sqAct -->
**Definition 13 (Square action).** For a dominant weight $\lambda$, $g\in GL_N(R)$, and $f\in R[x_{i,j}]$, the square action is
$$\mathrm{sq}_{\lambda,g}(f)=\det^{d_\lambda}(g)\,\sigma_{g^T}(f),$$
where $g^T$ is the transpose matrix and $\sigma$ is the row action defined above.

<!-- lean: Formalism.BasicNotions.roundAct -->
**Definition 14 (Round action).** The round action is
$$\mathrm{rd}_{\lambda,g}(f)=\det^{-d_\lambda}(g)\,\tau_g(f)=\det^{-d_\lambda}(g)\,\sigma_{g^{-1}}(f).$$

<!-- lean: Formalism.BasicNotions.inside₂ -->
**Definition 15 (Inverse-transpose element).** For $g\in GL_N(R)$, let $\iota(g)\in GL_N(R)$ be the element whose matrix is $(g^{-1})^T$; its inverse matrix is $g^T$.

<!-- lean: Formalism.BasicNotions.diagGL -->
**Definition 16 (Diagonal torus element).** For $t:I_N\to R^\times$, let $\mathrm{diag}(t)\in GL_N(R)$ be the diagonal matrix with entries $t_i$.

<!-- lean: Formalism.BasicNotions.normFock -->
**Definition 17 (Normalized complex Fock pairing).** For a dominant weight $\lambda$ and $f,g\in\mathbb C[x_{i,j}]$, the normalized complex Fock pairing is
$$\mathcal N_{\lambda,\mathbb C}(f,g)=\frac{F_{\mathbb C}(f,g)}{F_{\mathbb C}(E_{\lambda,\mathbb C},E_{\lambda,\mathbb C})}.$$

<!-- lean: Formalism.BasicNotions.normFockQ -->
**Definition 18 (Normalized rational Fock pairing).** For a dominant weight $\lambda$ and $f,g\in\mathbb Q[x_{i,j}]$, the normalized rational Fock pairing is
$$\mathcal N_{\lambda,\mathbb Q}(f,g)=\frac{F_{\mathbb Q}(f,g)}{F_{\mathbb Q}(E_{\lambda,\mathbb Q},E_{\lambda,\mathbb Q})}.$$

<!-- lean: Formalism.BasicNotions.colCoeff -->
**Definition 19 (Column coefficient object).** For a family $\lambda_\bullet=(\lambda_\tau)_{\tau\in\iota}$ of dominant weights of length $N$, the column coefficient object is the tensor product over $R$ of the family of $R$-modules $\Delta^2_{\lambda_\tau}(R)$ indexed by $\tau\in\iota$. It is denoted $C_R(N;\lambda_\bullet)$.

<!-- lean: Formalism.BasicNotions.FactNatW -->
**Proposition 20 (Natural weight properties).** For every $N$ and every dominant weight $\lambda$ of length $N$, the natural weight vector $n_\lambda$ is nonincreasing; for every $i\in I_N$,
$$n_\lambda(i)+d_\lambda=\lambda_i$$
in $\mathbb Z$; and if $N>0$, then $n_\lambda(N-1)=0$. *(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.bridge_round_square -->
**Proposition 21 (Round-square bridge).** For every commutative ring $R$, every $N$, every dominant weight $\lambda$ of length $N$, every $g\in GL_N(R)$, and every $f\in R[x_{i,j}]$,
$$\mathrm{rd}_{\lambda,g}(f)=\mathrm{sq}_{\lambda,\iota(g)}(f).$$
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.FactSqActMul -->
**Proposition 22 (Multiplicativity of the actions).** For every commutative ring $R$, every $N$, every dominant weight $\lambda$, all $g,u\in GL_N(R)$, and every $f\in R[x_{i,j}]$,
$$\mathrm{sq}_{\lambda,gu}(f)=\mathrm{sq}_{\lambda,g}\bigl(\mathrm{sq}_{\lambda,u}(f)\bigr)$$
and
$$\mathrm{rd}_{\lambda,gu}(f)=\mathrm{rd}_{\lambda,g}\bigl(\mathrm{rd}_{\lambda,u}(f)\bigr).$$
In words, the action of the product is obtained by first acting by $u$ and then by $g$. *(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.FactSqStable -->
**Proposition 23 (Stability of the modules).** For every commutative ring $R$, every $N$, every dominant weight $\lambda$, and every $g\in GL_N(R)$, the square action $\mathrm{sq}_{\lambda,g}$ maps $\nabla^2_\lambda(R)$ into itself and maps $\Delta^2_\lambda(R)$ into itself. *(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.FactSqHighestWeight -->
**Proposition 24 (Highest-weight behavior).** For every commutative ring $R$, every $N$, and every dominant weight $\lambda$ of length $N$:

(a) for every $t:I_N\to R^\times$,
$$\mathrm{sq}_{\lambda,\mathrm{diag}(t)}(E_{\lambda,R})=\left(\prod_{a\in I_N} t_a^{\lambda_a}\right)E_{\lambda,R},$$
where the product is taken in $R^\times$ and then regarded as an element of $R$;

(b) for every $g\in GL_N(R)$ whose matrix is upper triangular with respect to the natural order on $I_N$ and has all diagonal entries equal to $1$,
$$\mathrm{sq}_{\lambda,g}(E_{\lambda,R})=E_{\lambda,R}.$$
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.bridge_normFock_extremal -->
**Proposition 25 (Normalization of the extremal vector).** For every $N$ and every dominant weight $\lambda$ of length $N$,
$$\mathcal N_{\lambda,\mathbb C}(E_{\lambda,\mathbb C},E_{\lambda,\mathbb C})=1.$$
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.FactNormFockUnitary -->
**Proposition 26 (Unitarity of the round action).** For every $N$, every dominant weight $\lambda$ of length $N$, every $g\in GL_N(\mathbb C)$ whose matrix lies in the unitary group, and all $f,h\in\mathbb C[x_{i,j}]$,
$$\mathcal N_{\lambda,\mathbb C}\bigl(\mathrm{rd}_{\lambda,g}(f),\mathrm{rd}_{\lambda,g}(h)\bigr)=\mathcal N_{\lambda,\mathbb C}(f,h).$$
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.FactDelDualNabla -->
**Proposition 27 (Integral duality between delta and nabla).** For every $N$, every dominant weight $\lambda$ of length $N$, and every $f\in\nabla^2_\lambda(\mathbb Q)$, the following are equivalent:

(i) for every $q\in\nabla^2_\lambda(\mathbb Z)$ there exists $z\in\mathbb Z$ such that
$$\mathcal N_{\lambda,\mathbb Q}\bigl(f,\mathrm{cast}_{\mathbb Q}(q)\bigr)=z;$$

(ii) there exists $f_0\in\Delta^2_\lambda(\mathbb Z)$ such that
$$\mathrm{cast}_{\mathbb Q}(f_0)=f.$$

Here $\mathrm{cast}_{\mathbb Q}$ denotes coefficientwise extension of scalars from $\mathbb Z$ to $\mathbb Q$. *(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.NablaMemDeltaLocallyAtLargePrime -->
**Proposition 28 (Local containment at large primes).** For every $N$, every dominant weight $\lambda$ of length $N$, every prime $p$ with $s_\lambda<p$, and every $f\in\nabla^2_\lambda(\mathbb Z)$, there exists $c\in\mathbb Z$ not divisible by $p$ such that
$$c f\in\Delta^2_\lambda(\mathbb Z).$$
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.bridge_hc_rho -->
**Proposition 29 (From integral highest weights to dominant weights).** For every $N$ and every strictly decreasing rational vector $\xi:I_N\to\mathbb Q$ that is integral in the sense of Definition 8, there exists a dominant weight $\lambda$ of length $N$ such that
$$\lambda_i=\xi^\rho_i$$
in $\mathbb Q$ for all $i\in I_N$. *(Stated without proof.)*
