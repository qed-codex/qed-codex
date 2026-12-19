---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/RelevantZeroGramTerms.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module builds a matrix-model dictionary for sharp restriction and cusp-span norm bounds. The central objects are the explicit indefinite Hermitian matrix $H_{k,r}$, its unitary isotropy groups, discrete-series and $K$-type predicates, smooth vectors, point and cell decompositions, and the kernel terms used in a Bessel expansion. Most declarations are definitions or predicates. The two proved facts are the rank identity $2R_{r_S}+R_k+1=R_r$ for admissible rank data and the existence of a smooth cutoff function.

Throughout, for a sign vector $\varepsilon$, let $J_\varepsilon$ be the diagonal matrix with entry $1$ where $\varepsilon$ is true and $-1$ where it is false. Let $UJ(\varepsilon)$ be the group of invertible matrices $g$ with $g^*J_\varepsilon g=J_\varepsilon$, equipped with its Haar measure $\mu_{G,\varepsilon}$. For natural numbers $k,r$, put $N_{k,r}=2r+k+1$ and let $b_0,\ldots,b_{2r+k}$ be the standard basis of $\mathbb C^{2r+k+1}$. The explicit matrix $H_{k,r}$ is defined by
$$
(H_{k,r})_{ij}=
\begin{cases}
1, & i<r,\ i+j=2r+k,\\
1, & j<r,\ i+j=2r+k,\\
-1, & r\le i\le r+k,\ i=j=r+k,\\
1, & r\le i\le r+k,\ i=j\ne r+k,\\
0, & \text{otherwise}.
\end{cases}
$$
We write $UH(H)=\{g:g^*Hg=H\}$, and $Tz_{k,r}(z)=-\operatorname{Re}(z^*H_{k,r}z)$. The set $Nset_{k,r}$ consists of $g\in UH(H_{k,r})$ such that for every $a<r$ and every $i\ge a$, the entry $g_{ia}$ is $1$ if $i=a$ and $0$ otherwise, and such that for $r\le j\le r+k$ and $r\le i$, the entry $g_{ij}$ is $1$ if $i=j$ and $0$ otherwise. The set $UWset_{k,r}(z)$ consists of $g\in UH(H_{k,r})$ fixing each $b_a$ and each $b_{2r+k-a}$ for $a<r$, and fixing $z$.

For a sign vector $\varepsilon$ of length $n$, the compact $K$-set is
$$
Kset_\varepsilon=\{g\in \mathrm U(n): gJ_\varepsilon=J_\varepsilon g\},
$$
where $\mathrm U(n)$ is the unitary group. For $i<n$, set
$$
\rho_C(\varepsilon)_i
=\frac{\#\{b>i:\varepsilon_b=\varepsilon_i\}-\#\{b<i:\varepsilon_b=\varepsilon_i\}}{2},
$$
and
$$
\rho_N(\varepsilon)_i
=\frac{\#\{b>i:\varepsilon_b\ne\varepsilon_i\}-\#\{b<i:\varepsilon_b\ne\varepsilon_i\}}{2}.
$$
For a real vector $\lambda$ of length $n$, define
$$
\operatorname{lowK}(\varepsilon,\lambda)=\lambda+\rho_N(\varepsilon)-\rho_C(\varepsilon).
$$
For natural numbers $k,r$, a vector $z\in\mathbb C^{2r+k+1}$ satisfies $inWb_{k,r}(z)$ if $z_i=0$ whenever $i<r$ or $r+k<i$.

<!-- lean: Formalism.MainNotions.S.umat -->
**Definition (Underlying matrix of a $J$-unitary element).** For a sign vector $\varepsilon$ and an element $g\in UJ(\varepsilon)$, its underlying matrix is the complex matrix represented by $g$.

<!-- lean: Formalism.MainNotions.S.IsURepOn -->
**Definition (Unitary representation on a matrix set).** Let $G$ be a set of complex $n\times n$ matrices and let $\sigma$ assign to each matrix in $G$ a continuous linear operator on a complex inner product space. Then $\sigma$ is a unitary representation on $G$ if it is multiplicative on $G$ with $\sigma(1)=1$, if every $\sigma(g)$ preserves norms, and if for every vector $v$ the map $g\mapsto \sigma(g)v$ is continuous on $G$.

<!-- lean: Formalism.MainNotions.S.IsIrredOn -->
**Definition (Irreducibility on a matrix set).** With the same data, $\sigma$ is irreducible on $G$ if the only closed complex subspaces invariant under all $\sigma(g)$ for $g\in G$ are the zero subspace and the whole space.

<!-- lean: Formalism.MainNotions.S.coefOn -->
**Definition (Matrix coefficient on $UJ$).** For a sign vector $\varepsilon$, a representation $\sigma$, and vectors $v,w$, the associated matrix coefficient is the function on $UJ(\varepsilon)$ given by $g\mapsto \langle w,\sigma(\operatorname{umat}(g))v\rangle$.

<!-- lean: Formalism.MainNotions.S.IsSqIntOn -->
**Definition (Square-integrability on $UJ$).** A representation $\sigma$ is square-integrable on $UJ(\varepsilon)$ if every matrix coefficient $g\mapsto \langle w,\sigma(\operatorname{umat}(g))v\rangle$ belongs to $L^2(UJ(\varepsilon),\mu_{G,\varepsilon})$.

<!-- lean: Formalism.MainNotions.S.IsFdeg -->
**Definition (Formal degree on $UJ$).** A positive real number $d$ is a formal degree for $\sigma$ with respect to a measure $\mu$ on $UJ(\varepsilon)$ if for all vectors $v,w,v',w'$ the function $g\mapsto \langle w,\sigma(\operatorname{umat}(g))v\rangle\overline{\langle w',\sigma(\operatorname{umat}(g))v'\rangle}$ is integrable and
$$
\int \langle w,\sigma(\operatorname{umat}(g))v\rangle\overline{\langle w',\sigma(\operatorname{umat}(g))v'\rangle}\,d\mu(g)
=\frac{\langle v',v\rangle\langle w,w'\rangle}{d}.
$$

<!-- lean: Formalism.MainNotions.S.fdegOf -->
**Definition (Formal degree functional).** For a measure $\mu$ on $UJ(\varepsilon)$, a representation $\sigma$, and a vector $w$, the formal-degree expression is
$$
\frac{\lVert w\rVert^4}{\int \lVert \langle w,\sigma(\operatorname{umat}(g))w\rangle\rVert^2\,d\mu(g)}.
$$

<!-- lean: Formalism.MainNotions.S.IsWtOn -->
**Definition (Weight vector on a matrix set).** A vector $v$ has weight $\mu$ for $\sigma$ on $G$ if, whenever the diagonal matrix with entries $\exp(i\theta_a)$ lies in $G$, one has
$$
\sigma(\operatorname{diag}(\exp(i\theta_a)))v
=\exp\!\left(i\sum_a \mu_a\theta_a\right)v.
$$

<!-- lean: Formalism.MainNotions.S.CDom -->
**Definition (Root dominance).** For a sign vector $\varepsilon$ and real vectors $\mu,\Lambda$, one says $\Lambda$ dominates $\mu$ if there are nonnegative integers $c_{ab}$ such that every nonzero $c_{ab}$ has $a<b$ and $\varepsilon_a=\varepsilon_b$, and
$$
\Lambda-\mu=\sum_{a,b} c_{ab}(e_a-e_b).
$$

<!-- lean: Formalism.MainNotions.S.IsKStableOn -->
**Definition ($K$-stability).** A complex subspace is stable under $\sigma$ for the compact $K$-set $Kset_\varepsilon$ if it is invariant under every $\sigma(g)$ with $g\in Kset_\varepsilon$.

<!-- lean: Formalism.MainNotions.S.IsKTypeOf -->
**Definition ($K$-type with parameter $\Lambda$).** A finite-dimensional complex subspace $S$ is a $K$-type of parameter $\Lambda$ for $\sigma$ if it is $K$-stable, has no nontrivial $K$-stable subspaces, contains a nonzero vector of weight $\Lambda$, and every weight $\mu$ occurring in $S$ is dominated by $\Lambda$ in the root order above.

<!-- lean: Formalism.MainNotions.S.vNormSq -->
**Definition (Weight norm square).** For a sign vector $\varepsilon$ and a real vector $\mu$, set
$$
\operatorname{vNormSq}(\varepsilon,\mu)=\sum_i\left(\mu_i+2\rho_C(\varepsilon)_i\right)^2.
$$

<!-- lean: Formalism.MainNotions.S.UJset -->
**Definition (Underlying set of $UJ$).** The set $UJset_\varepsilon$ is the set of complex matrices $g$ satisfying $g^*J_\varepsilon g=J_\varepsilon$.

<!-- lean: Formalism.MainNotions.S.IsDS -->
**Definition (Discrete-series datum).** A representation $\sigma$ on a complex Hilbert space is a discrete-series datum with parameter $\lambda$ and sign vector $\varepsilon$ if the Hilbert space is complete and nontrivial, $\sigma$ is a unitary irreducible square-integrable representation on $UJset_\varepsilon$, there exists a $K$-type with parameter $\operatorname{lowK}(\varepsilon,\lambda)$, and for every real vector $\mu$ and every $K$-type $S$ with parameter $\mu$ one has
$$
\operatorname{vNormSq}(\varepsilon,\operatorname{lowK}(\varepsilon,\lambda))
\le \operatorname{vNormSq}(\varepsilon,\mu).
$$

<!-- lean: Formalism.MainNotions.S.lowKSub -->
**Definition (Low-$K$ subspace).** The low-$K$ subspace is the supremum of all complex subspaces that are $K$-types with parameter $\operatorname{lowK}(\varepsilon,\lambda)$ for $\sigma$.

<!-- lean: Formalism.MainNotions.S.IsOrthProjOnto -->
**Definition (Orthogonal projection onto a subspace).** A continuous linear operator $E$ is the orthogonal projection onto a subspace $S$ if $E^2=E$, $E$ is self-adjoint, and the range of $E$ is $S$.

<!-- lean: Formalism.MainNotions.S.IsHighestUnit -->
**Definition (Highest unit vector).** A vector $w$ is a highest unit vector for $(\varepsilon,\lambda,\sigma)$ if $\lVert w\rVert=1$, $w$ lies in the low-$K$ subspace, and $w$ has weight $\operatorname{lowK}(\varepsilon,\lambda)$ for the $K$-action.

<!-- lean: Formalism.MainNotions.S.IsLowUnit -->
**Definition (Low unit vector).** A vector $w$ is a low unit vector if $\lVert w\rVert=1$ and $w$ lies in the low-$K$ subspace.

<!-- lean: Formalism.MainNotions.S.allPos -->
**Definition (All-positive sign vector).** For a natural number $k$, the sign vector $allPos_k$ assigns the value true to every index in $\{0,\ldots,k-1\}$.

<!-- lean: Formalism.MainNotions.S.IsHCTypeU -->
**Definition (Holomorphic discrete-series type).** A representation $\pi$ on the set $UJset_{allPos_k}$ is of holomorphic discrete-series type with parameter $u$ if the Hilbert space is nontrivial and finite-dimensional, $\pi$ is unitary on $UJset_{allPos_k}$, and the whole space is a $K$-type with parameter $\operatorname{lowK}(allPos_k,u)$.

<!-- lean: Formalism.MainNotions.S.IsCayley -->
**Definition (Cayley transform relation).** For a sign vector $\varepsilon$ and a matrix $P$, one says $P$ satisfies the Cayley relation if $P$ is invertible and
$$
P^*J_\varepsilon P=H_{k,r}.
$$

<!-- lean: Formalism.MainNotions.S.IsCayleyU -->
**Definition (Unitary Cayley transform).** A matrix $P$ is a unitary Cayley transform if it satisfies the Cayley relation and is unitary.

<!-- lean: Formalism.MainNotions.S.IsDSHpk -->
**Definition (Discrete series after Cayley transform).** A representation $\sigma$ is a discrete series in the $H_{k,r}$ model if there exists a unitary Cayley transform $P$ such that the conjugated representation $g\mapsto \sigma(P^{-1}gP)$ is a discrete-series datum with parameters $\varepsilon,\lambda$.

<!-- lean: Formalism.MainNotions.S.IsLowUnitH -->
**Definition (Low unit in the $H_{k,r}$ model).** A vector $w$ is a low unit in the $H_{k,r}$ model if there exists a unitary Cayley transform $P$ such that $w$ is a low unit for the conjugated representation $g\mapsto \sigma(P^{-1}gP)$.

<!-- lean: Formalism.MainNotions.S.IsHighestUnitH -->
**Definition (Highest unit in the $H_{k,r}$ model).** A vector $w$ is a highest unit in the $H_{k,r}$ model if there exists a unitary Cayley transform $P$ such that $w$ is a highest unit for the conjugated representation $g\mapsto \sigma(P^{-1}gP)$.

<!-- lean: Formalism.MainNotions.S.blockW -->
**Definition (Middle-block matrix).** For a $k\times k$ matrix $h$, the matrix $blockW_{k,r}(h)$ is the $N_{k,r}\times N_{k,r}$ matrix whose middle block on indices $r,\ldots,r+k-1$ is $h$ and which is the identity outside this block.

<!-- lean: Formalism.MainNotions.S.IsFrameW -->
**Definition (Frame vector).** A matrix $g$ is a frame for a vector $z$ if $g\in UH(H_{k,r})$, $g$ fixes each $b_a$ and $b_{2r+k-a}$ for $a<r$, and
$$
g\left(\sqrt{Tz_{k,r}(z)}\,b_{r+k}\right)=z.
$$

<!-- lean: Formalism.MainNotions.S.IsHCTypeW -->
**Definition (Holomorphic type in the $W$-model).** A representation $\pi$ is of holomorphic type with parameters $z,u$ if there exists a frame $g$ such that the conjugated representation $h\mapsto \pi(g\,blockW_{k,r}(h)\,g^{-1})$ is of holomorphic discrete-series type with parameter $u$.

<!-- lean: Formalism.MainNotions.S.IsHaarOn -->
**Definition (Haar measure on a matrix set).** A measure $\mu$ on complex $N_{k,r}\times N_{k,r}$ matrices is Haar on a set $S$ if it is sigma-finite and nonzero, satisfies
$$
\mu\{x : x\notin S\}=0,
$$
and is invariant under left multiplication by every element of $S$.

<!-- lean: Formalism.MainNotions.S.hsInner -->
**Definition (Hilbert–Schmidt pairing).** Let $W_p$ and $W_q$ be complex inner product spaces, with $W_q$ finite-dimensional, and let $A,B\in \mathcal L_{\mathbb C}(W_q,W_p)$ be continuous $\mathbb C$-linear maps. Let $e_i$ be the standard orthonormal basis of $W_q$. Define
$$
\operatorname{hsInner}(A,B)=\sum_i \langle B e_i,A e_i\rangle_{\mathbb C}.
$$
With the convention that the inner product is conjugate-linear in the first variable, this is the complex conjugate of the usual Hilbert–Schmidt inner product $\sum_i\langle A e_i,B e_i\rangle_{\mathbb C}$.

<!-- lean: Formalism.MainNotions.S.cOfDpsi -->
**Definition (Coefficient of the derivative of $\psi$).** For a complex number $s$, set $\operatorname{cOfDpsi}(s)=-2is$.

<!-- lean: Formalism.MainNotions.S.dimS_eq -->
**Theorem (Rank identity).** For every admissible rank datum $R$,
$$
2R_{r_S}+R_k+1=R_r.
$$
Indeed, $R_{r_S}=R_m/2-1$ and $R_r=R_k+R_m-1$; since $R_m$ is even and at least $2$, the two expressions agree.

<!-- lean: Formalism.MainNotions.S.lamS -->
**Definition (Row spectral parameter).** For a rank datum $R$ and an admissible parameter $P$, the row parameter $\operatorname{lamS}(R,P)$ is the real vector of length $R_r$ whose first $R_k-1$ entries are the real numbers obtained by casting the rational $v$-components $v_i(P)$ to $\mathbb R$, whose next $R_m$ entries are the negatives of the casts of the rational $b$-components $b_j(P)$ to $\mathbb R$, and whose remaining entries are zero.

<!-- lean: Formalism.MainNotions.S.epsS -->
**Definition (Row sign vector).** The row sign vector $\operatorname{epsS}(R)$ is true on the first $R_k-1$ indices and, for $i\ge R_k-1$, is true if the offset $i-(R_k-1)$ is even and false if it is odd.

<!-- lean: Formalism.MainNotions.S.lamSH -->
**Definition (Reindexed row spectral parameter).** The parameter $\operatorname{lamSH}(R,P)$ is $\operatorname{lamS}(R,P)$ transported along the rank identity to a vector indexed by $\{0,\ldots,2R_{r_S}+R_k\}$.

<!-- lean: Formalism.MainNotions.S.epsSH -->
**Definition (Reindexed row sign vector).** The sign vector $\operatorname{epsSH}(R)$ is $\operatorname{epsS}(R)$ transported along the same rank identity.

<!-- lean: Formalism.MainNotions.S.IsRowsDS -->
**Definition (Rows discrete-series condition).** For a global datum $D$ (with rank datum $R$ and parameter map $\tau\mapsto P_\tau$) and a parameter $\tau$, a representation $\sigma$ satisfies the rows discrete-series condition if it is a discrete series in the $H_{R_k,R_{r_S}}$ model with sign vector $\operatorname{epsSH}(R)$ and parameter $\operatorname{lamSH}(R,P_\tau)$.

<!-- lean: Formalism.MainNotions.S.IsColsType -->
**Definition (Columns holomorphic-type condition).** For a global datum $D$ (with rank datum $R$), word $u$, parameter $\tau$, vector $z$, and representation $\pi$, the columns condition says that $\pi$ is of holomorphic type in the $W$-model with frame parameter $z$ and with parameter vector $i\mapsto \alpha_i(u,\tau)$, where $\alpha_i(u,\tau)\in\mathbb R$ is the real image of the $i$-th rational $u$-coordinate of the parameter datum attached to $(u,\tau)$ by $D$.

<!-- lean: Formalism.MainNotions.S.IsSmoothVec -->
**Definition (Smooth vector).** A vector $v$ is smooth for $\sigma$ if the function $g\mapsto \sigma(g)v$ is smooth on $UH(H_{k,r})$ in the sense that it admits local smooth extensions near every point of $UH(H_{k,r})$.

<!-- lean: Formalism.MainNotions.S.smoothVecs -->
**Definition (Space of smooth vectors).** The set of smooth vectors for $\sigma$ is the set of all $v$ satisfying the preceding smoothness condition.

<!-- lean: Formalism.MainNotions.S.ellA -->
**Definition (Elliptic linear form).** For a vector $z$, a matrix $g$, and $a<r$, define
$$
\ell_a(g)=
\begin{cases}
g_{a,a+1}, & a+1<r,\\
(gz)_a, & a+1\ge r.
\end{cases}
$$

<!-- lean: Formalism.MainNotions.S.psiGen -->
**Definition (Generated character).** For a complex vector $c$ of length $r$ and a matrix $g$, define
$$
\psi_{z,c}(g)=\exp\!\left(i\,\operatorname{Re}\!\left(\sum_{a<r}c_a\ell_a(g)\right)\right).
$$
When $c\in\mathbb C$ is a complex scalar rather than a vector, we define the scalar-parameter character $\psi_{z,c}$ by broadcasting $c$ to the constant vector $(c,\ldots,c)\in\mathbb C^r$:
$$
\psi_{z,c}(g):=\psi_{z,(c,\ldots,c)}(g)=\exp\!\left(i\,\operatorname{Re}\!\left(c\sum_{a<r}\ell_a(g)\right)\right).
$$

<!-- lean: Formalism.MainNotions.S.IsQuotMeas -->
**Definition (Quotient measure relation).** A triple of measures $(\mu_G,\mu_S,\nu)$ satisfies the quotient-measure relation if for every measurable nonnegative function $f$ on matrices,
$$
\int f(x)\,d\mu_G(x)
=\int\!\!\int f(sx)\,d\mu_S(s)\,d\nu(x).
$$

<!-- lean: Formalism.MainNotions.S.IsSPsiEquiv -->
**Definition ($S$-$\psi$ equivariance).** A vector-valued function $W$ is $S$-$\psi$ equivariant if for every $h\in UWset_{k,r}(z)$, every $m\in Nset_{k,r}$, and every $g\in UH(H_{k,r})$,
$$
W(h\,m\,g)=\psi(m)\,\pi(h)W(g).
$$

<!-- lean: Formalism.MainNotions.S.l2SG -->
**Definition ($L^2$ norm square on the group).** For a measure $\nu$ and a vector-valued function $W$, set
$$
\operatorname{l2SG}(\nu,W)=\int \lVert W(x)\rVert^2\,d\nu(x)
$$
as an extended nonnegative real number.

<!-- lean: Formalism.MainNotions.S.rconv -->
**Definition (Right convolution).** For a measure $\mu_G$, a scalar function $e$, and a vector-valued function $W$, the right convolution is
$$
(\operatorname{rconv}(\mu_G,e,W))(x)=\int e(g)\,W(xg)\,d\mu_G(g).
$$

<!-- lean: Formalism.MainNotions.S.ptHead -->
**Definition (Head of a point).** The head of a finite list of pairs $(t,s)$ is the list obtained by deleting its last entry.

<!-- lean: Formalism.MainNotions.S.leadMinor -->
**Definition (Leading minor).** For a complex $N\times N$ matrix $A$ and an integer $l\le N$, the leading $l$-minor is the determinant of the top-left $l\times l$ submatrix.

<!-- lean: Formalism.MainNotions.S.Ml -->
**Definition (Point block dimension).** Define
$$
Ml(k,r,l)=2(r+1-l)+k+1.
$$

<!-- lean: Formalism.MainNotions.S.ptWeightFrom -->
**Definition (Point weight from a position).** For a list of pairs $(t,s)$ starting at position $a$, the weight is defined recursively: the empty list has weight $1$; for a first entry $(t,s)$, if $s=1$ and $a+1=r+1$ the factor is $(\lvert t\rvert^2-TT')^{k-1}$, and otherwise the factor is
$$
\lVert t\rVert^{2s(Ml(k,r,a+s)+s-3)};
$$
one then multiplies by the weight of the remaining list starting at position $a+s$.

For a ring (or field) $K$ and a natural number $N$, a *point* $p$ of size $N$ over $K$ is a finite list of pairs $(t_1,s_1),\ldots,(t_\ell,s_\ell)\in K\times\mathbb N$ with $t_a\ne 0$, $s_a\ge 1$, and $\sum_{a=1}^\ell s_a=N$; when $K$ is omitted, $K=\mathbb C$ is understood.

<!-- lean: Formalism.MainNotions.S.ptWeight -->
**Definition (Point weight).** For a point $p$ of size $i$, its weight is the point weight from position $0$ applied to its list of entries.

<!-- lean: Formalism.MainNotions.S.PtLastOk -->
**Definition (Last point condition).** For a point $p$ of size $r+1$, the last point condition holds if every last entry $(t,1)$ of $p$ satisfies $TT'<\lvert t\rvert^2$.

<!-- lean: Formalism.MainNotions.S.beS -->
**Definition (Bessel scalar).** For real parameters $T,T'$, real vectors $u,u'$ of length $k$, a real vector $\lambda$ of length $n$, a real number $Y$, and a real $\kappa$, set
$$
\operatorname{beS}=\kappa^{-(1+2r)}
\sqrt{\left\lVert
\frac{\prod_s(Y+\lambda_s)\prod_s(Y+1+\lambda_s)}
{-TT'\prod_i(Y+\tfrac12+u_i)(Y+\tfrac12+u'_i)}
\right\rVert}.
$$

<!-- lean: Formalism.MainNotions.S.InterlaceS -->
**Definition (Interlacing).** For $k\le n$, real vectors $u$ of length $k$ and $\lambda$ of length $n$ interlace if for every $i$ with $i+1<k$,
$$
\lambda_i<u_i
\quad\text{and}\quad
u_{i+1}<\lambda_i,
$$
and, when $k>0$, also $\lambda_{k-1}<u_{k-1}$.

<!-- lean: Formalism.MainNotions.S.vand -->
**Definition (Vandermonde product).** For a real vector $x$ of length $k$, set
$$
\operatorname{vand}(x)=\prod_{a<b}(x_a-x_b).
$$

<!-- lean: Formalism.MainNotions.S.InLieHpk -->
**Definition (Lie algebra of the $H_{k,r}$ model).** A complex matrix $X$ belongs to the Lie algebra of the $H_{k,r}$ model if
$$
X^*H_{k,r}+H_{k,r}X=0.
$$

<!-- lean: Formalism.MainNotions.S.dsig -->
**Definition (Derivative of a representation).** For a matrix $X$ and vector $v$, define
$$
\operatorname{dsig}(\sigma,X,v)=\left.\frac{d}{dt}\right|_{t=0}\sigma(\exp(tX))v.
$$

<!-- lean: Formalism.MainNotions.S.dsigW -->
**Definition (Iterated derivative along a word).** For a finite list of matrices, the iterated derivative is defined recursively: the empty list gives the identity, and for a list $X::w$ one applies $\operatorname{dsig}(\sigma,X,\cdot)$ to the iterated derivative along $w$.

<!-- lean: Formalism.MainNotions.S.IsCWCont -->
**Definition (Continuous with weighted derivatives).** A map $B$ from smooth vectors to a normed space is continuous with weighted derivatives if there exist a constant $C$ and a finite list of finite words in the Lie algebra such that every letter of every word lies in the Lie algebra of the $H_{k,r}$ model, and for every smooth vector $v$,
$$
\lVert Bv\rVert\le C\sum_{w}\lVert \operatorname{dsigW}(\sigma,w,v)\rVert.
$$

<!-- lean: Formalism.MainNotions.S.IsBesselMapSm -->
**Definition (Smooth Bessel map).** A map $B$ from smooth vectors to a complex normed space is a smooth Bessel map for parameters $z,\psi,\sigma,\pi$ if it is additive and complex homogeneous on smooth vectors, satisfies
$$
B(\sigma(hm)v)=\psi(m)\pi(h)B(v)
$$
for $h\in UWset_{k,r}(z)$, $m\in Nset_{k,r}$, and smooth $v$, and is continuous with weighted derivatives as above.

<!-- lean: Formalism.MainNotions.S.eucl -->
**Definition (Euclidean norm on $\mathbb C^N$).** For a complex vector $v$ of length $N$, set
$$
\operatorname{eucl}(v)=\sqrt{\sum_i \lvert v_i\rvert^2}.
$$

<!-- lean: Formalism.MainNotions.S.lA -->
**Definition (Distance to a coordinate span).** For $a\in\{0,\ldots,r\}$, let $f_a$ be $b_a$ if $a<r$ and $z$ if $a=r$. Let $S_a$ be the complex span of $b_j$ for $j<a$. Then
$$
lA_a(g)=\inf_{y\in S_a}\operatorname{eucl}\!\left(g^{-1}(f_a-y)\right).
$$

<!-- lean: Formalism.MainNotions.S.IsLoUni -->
**Definition (Lower unitriangular matrix).** A matrix $L$ is lower unitriangular if $L_{ij}=0$ whenever $i<j$ and $L_{ii}=1$ for every $i$.

<!-- lean: Formalism.MainNotions.S.IsUpUni -->
**Definition (Upper unitriangular matrix).** A matrix $U$ is upper unitriangular if $U_{ij}=0$ whenever $j<i$ and $U_{ii}=1$ for every $i$.

For a point $p$ of size $N$ over a commutative ring $K$ with entries $(t_1,s_1),\ldots,(t_\ell,s_\ell)$, the *point matrix* $\operatorname{ptMat}(p)\in M_N(K)$ is the $N\times N$ block-diagonal matrix whose $a$-th diagonal block is the $s_a\times s_a$ antidiagonal matrix with $t_a$ on the main antidiagonal ($i+j+1=s_a$) and $0$ elsewhere.

<!-- lean: Formalism.MainNotions.S.IsInCell -->
**Definition (Point cell).** A matrix $Z$ lies in the cell of a point $p$ if there exist a lower unitriangular matrix $L$ and an upper unitriangular matrix $U$ such that
$$
Z=L\,\operatorname{ptMat}(p)\,U,
$$
where $\operatorname{ptMat}(p)$ is the matrix encoded by the point $p$.

<!-- lean: Formalism.MainNotions.S.dimPiU -->
**Definition (Holomorphic type dimension).** For $k$ and a real vector $u$ of length $k$, let $\dim\Pi_U(k,u)$ be the infimum of dimensions $d$ for which there exists a nontrivial finite-dimensional complex inner product space with a representation satisfying the holomorphic discrete-series type condition with parameter $u$.

<!-- lean: Formalism.MainNotions.S.hsNormSq -->
**Definition (Hilbert–Schmidt norm square).** For a continuous linear map $A$ from a finite-dimensional complex inner product space to a complex inner product space, set
$$
\operatorname{hsNormSq}(A)=\operatorname{Re}\operatorname{hsInner}(A,A).
$$

In the next group of definitions, fix an admissible rank datum $R$ (with $R_k,R_{r_S}$ as above), number fields $F\subseteq E$ with an $F$-algebra endomorphism $\sigma:E\to E$, a set of words $\mathrm{Word}$, a finite index set $T$ (with elements $\tau\in T$), and a parameter family $hc:\mathrm{Word}\times T\to\mathrm{HCParam}(R)$ assigning to each $(u,\tau)$ a Harish-Chandra parameter datum whose $R_k$ rational $u$-coordinates have real images $\alpha_i(u,\tau)\in\mathbb R$ ($0\le i<R_k$). A *kernel datum* $s$ over $(R,F,E,\sigma,\mathrm{Word},T,hc)$ consists of:
- a finite-dimensional complex inner product space $H$, and for each word $u\in\mathrm{Word}$ a finite-dimensional complex inner product space $C_u$ together with a continuous $\mathbb C$-linear structural map $P_u:C_u\to H$;
- positive real volume constants $\operatorname{volN}(u)>0$ and $\operatorname{volH}(u)>0$ for each $u\in\mathrm{Word}$;
- for each pair of words $u,u'\in\mathrm{Word}$, an index set of *terms* $\operatorname{Term}(u,u')$, together with:
  - for each $t\in\operatorname{Term}(u,u')$, a continuous $\mathbb C$-linear *term operator* $a_{u,u'}(t):C_{u'}\to C_u$,
  - predicates on $\operatorname{Term}(u,u')$ distinguishing *identity terms* ($\operatorname{isId}(t)$), *relevant terms* ($\operatorname{relevant}(t)$), *generic terms* ($\operatorname{generic}(t)$), and *field-equality terms* ($\operatorname{FeqF}(t)$),
  - a *Gram value* $G(t)\in F$,
  - an associated *point* $\operatorname{ptOf}(t)$ of size $R_{r_S}+1$ over $E$,
  - a complex *term coefficient* $c_{\mathrm{term}}(t)\in\mathbb C$;
- for each pair of words $u,u'\in\mathrm{Word}$, an index set of *pairs* $\operatorname{Pair}(u,u')$, where each $q\in\operatorname{Pair}(u,u')$ is equipped with:
  - two component terms $q_1,q_2\in\operatorname{Term}(u,u')$,
  - a natural-number index $s_0(q)\in\mathbb N$,
  - a *scalar-pair* predicate $\operatorname{scalarPair}(q)$,
  - a real *pair mass* $\operatorname{massPair}(q)\in\mathbb R$.

<!-- lean: Formalism.MainNotions.S.dimPi -->
**Definition (Product dimension).** For a kernel datum $s$ and word $u$,
$$
\dim\Pi(u)=\prod_{\tau\in T}\dim\Pi_U\bigl(R_k,\,(i\mapsto \alpha_i(u,\tau))\bigr),
$$
where $\alpha_i(u,\tau)\in\mathbb R$ is the real image of the $i$-th rational $u$-coordinate of the parameter datum $hc(u,\tau)$.

<!-- lean: Formalism.MainNotions.S.c0 -->
**Definition (Normalization constant).** For a word $u$, set
$$
c_0(u)=\frac{\operatorname{volN}(u)\operatorname{volH}(u)}{\dim\Pi(u)}.
$$

<!-- lean: Formalism.MainNotions.S.Kmat -->
**Definition (Kernel matrix).** For words $u,u'$, define
$$
K_{u,u'}=(c_0(u)c_0(u'))^{-1/2}P_u^*P_{u'},
$$
where $P_u^*:H\to C_u$ is the Hilbert adjoint of $P_u:C_u\to H$. This is a continuous linear map from $C_{u'}$ to $C_u$.

<!-- lean: Formalism.MainNotions.S.KExpansion -->
**Definition (Kernel expansion).** The kernel expansion for $(u,u')$ holds if the family of term operators $\{a_{u,u'}(t)\}_{t\in\operatorname{Term}(u,u')}$ sums to $K_{u,u'}$ in the norm topology.

<!-- lean: Formalism.MainNotions.S.KAbsConv -->
**Definition (Absolute convergence of kernel terms).** The kernel term family for $(u,u')$ is absolutely convergent if the family of operator norms $\{\lVert a_{u,u'}(t)\rVert\}_{t\in\operatorname{Term}(u,u')}$ is summable.

<!-- lean: Formalism.MainNotions.S.KOf -->
**Definition (Partial kernel sum).** For a subset $\Phi\subseteq\operatorname{Term}(u,u')$, $KOf(\Phi)$ is the sum of $a_{u,u'}(t)$ over $t\in\Phi$.

<!-- lean: Formalism.MainNotions.S.RelevantZeroGramTerms -->
**Definition (Relevant zero Gram terms).** The relevant zero Gram terms in $\operatorname{Term}(u,u')$ are those terms $t$ that satisfy $\operatorname{relevant}(t)$, $G(t)=0$, and $\neg\operatorname{FeqF}(t)$.

<!-- lean: Formalism.MainNotions.S.famNG -->
**Definition (Non-generic family).** The non-generic family consists of those terms $t\in\operatorname{Term}(u,u')$ with $\neg\operatorname{isId}(t)$, $G(t)\ne 0$, and $\neg\operatorname{generic}(t)$.

<!-- lean: Formalism.MainNotions.S.famG -->
**Definition (Generic family).** The generic family consists of those terms $t\in\operatorname{Term}(u,u')$ with $\neg\operatorname{isId}(t)$, $G(t)\ne 0$, and $\operatorname{generic}(t)$.

<!-- lean: Formalism.MainNotions.S.loopP -->
**Definition (Loop pair).** A pair $q\in\operatorname{Pair}(u,u')$ is a loop pair if $G(q_1)\ne 0$ and $G(q_2)\ne 0$, and either $s_0(q)\ge 2$, or else $\operatorname{generic}(q_1)$, $\operatorname{generic}(q_2)$, $s_0(q)=1$, and $\neg\operatorname{scalarPair}(q)$.

<!-- lean: Formalism.MainNotions.S.scalarP -->
**Definition (Scalar pair).** A pair $q\in\operatorname{Pair}(u,u')$ is scalar if $\operatorname{generic}(q_1)$, $\operatorname{generic}(q_2)$, $s_0(q)=1$, and $\operatorname{scalarPair}(q)$.

<!-- lean: Formalism.MainNotions.S.pairsIn -->
**Definition (Pairs in a set of terms).** For a subset $\Phi\subseteq\operatorname{Term}(u,u')$, the pairs in $\Phi$ are those $q\in\operatorname{Pair}(u,u')$ whose component terms $q_1$ and $q_2$ both lie in $\Phi$.

<!-- lean: Formalism.MainNotions.S.K2 -->
**Definition (Relevant zero kernel).** The operator $K2_{u,u'}:C_{u'}\to C_u$ is the partial kernel sum $KOf(\Phi)$ over the set $\Phi$ of relevant zero Gram terms.

<!-- lean: Formalism.MainNotions.S.Kgs -->
**Definition (Point-pair kernel).** For points $w,w'$ of size $R_{r_S}+1$ over $E$, define
$$
Kgs_{u,u'}(w,w')=
\sum_{\substack{q\in\operatorname{Pair}(u,u'):\ \operatorname{scalarP}(q),\\ \operatorname{ptOf}(q_1)=w,\ \operatorname{ptOf}(q_2)=w'}}
\operatorname{massPair}(q)\,c_{\mathrm{term}}(q_1)\,\overline{c_{\mathrm{term}}(q_2)}.
$$

<!-- lean: Formalism.MainNotions.S.IdCellDiag -->
**Definition (Diagonal identity cell).** The diagonal identity cell condition for $u$ holds if the family of term operators $a_{u,u}(t)$ over all identity terms $t\in\operatorname{Term}(u,u)$ (those with $\operatorname{isId}(t)$) sums to the identity operator on $C_u$.

<!-- lean: Formalism.MainNotions.S.IdCellOff -->
**Definition (Off-diagonal identity cell).** The off-diagonal identity cell condition for $(u,u')$ holds if the family of term operators $a_{u,u'}(t)$ over all identity terms $t\in\operatorname{Term}(u,u')$ sums to the zero operator $C_{u'}\to C_u$.

<!-- lean: Formalism.MainNotions.S.realifyFun -->
**Definition (Realification of a complex matrix).** For a complex $m\times m$ matrix $X$, its realification is the real-valued function on triples $(i,j,\delta)$ with $\delta\in\{\mathrm{false},\mathrm{true}\}$ given by the imaginary part of $X_{ij}$ when $\delta$ is true and the real part when $\delta$ is false.

<!-- lean: Formalism.MainNotions.S.unrealify -->
**Definition (Complexification of a real matrix function).** For a real function $x$ on triples $(i,j,\delta)$, its complexification is the complex matrix with entries
$$
(\operatorname{unrealify}(x))_{ij}=x(i,j,\mathrm{false})+i\,x(i,j,\mathrm{true}).
$$

<!-- lean: Formalism.MainNotions.S.lieOf -->
**Definition (Lie set of a matrix set).** For a set $S$ of complex matrices, its Lie set consists of all matrices $X$ such that $\exp(tX)\in S$ for every real $t$.

<!-- lean: Formalism.MainNotions.S.lieE -->
**Definition (Real Lie algebra span).** For a set $S$ of complex matrices, the real Lie algebra span is the real submodule of the realified matrix space spanned by the realifications of the Lie set of $S$.

<!-- lean: Formalism.MainNotions.S.haarLie -->
**Definition (Lie Haar measure).** For a set $S$ and an extended nonnegative real $\kappa$, the Lie Haar measure is $\kappa$ times the pushforward of Lebesgue measure on the real Lie algebra span under the map sending a realified matrix to the complex matrix $\exp(\operatorname{unrealify}(x))$.

<!-- lean: Formalism.MainNotions.S.Rset -->
**Definition (Conjugate stabilizer set).** For a matrix $\gamma$, the set $Rset_{k,r}(\gamma)$ consists of all $g\in Nset_{k,r}$ such that $\gamma g\gamma^{-1}\in Nset_{k,r}$.

<!-- lean: Formalism.MainNotions.S.psiS -->
**Definition (Rank-data character).** For a global datum $D$ (with rank datum $R$ and host $H$) and vector $z$, the character $\psi_S$ is the scalar-parameter character $\psi_{z,c}=\psi_{z,(c,\ldots,c)}$ with parameters $k=R_k$, $r=R_{r_S}$, and complex scalar
$$
c=\frac{2\,\kappa_H}{g_0 g_1},
$$
where $g_0,g_1$ are the two host integers, $E_H$ is the host number field, $r_H=\lvert\operatorname{disc}(E_H)\rvert^{1/[E_H:\mathbb Q]}$, $v_H=r_H/2$, and $\kappa_H=\pi/v_H$.

<!-- lean: Formalism.MainNotions.S.ampJ -->
**Definition (Amplitude operator).** Let $M_{k,r}$ denote the space of $(2r+k+1)\times(2r+k+1)$ complex matrices. Let $W_p$ be a complete complex normed space, let $W_q$ be a complex inner product space, let $\nu$ be a measure on $M_{k,r}$, let $c$ be real, let $\Phi:M_{k,r}\to W_p$ and $\Phi':M_{k,r}\to W_q$ be maps, and let $\gamma\in M_{k,r}$. Define the continuous linear map $W_q\to W_p$ by
$$
y\mapsto c^{-1}\int \langle \Phi'(x),y\rangle\,\Phi(\gamma x)\,d\nu(x).
$$

<!-- lean: Formalism.MainNotions.S.fdegH -->
**Definition (Formal degree for the matrix model).** For a measure $\mu_G$, representation $\sigma$, and vector $w$,
$$
\operatorname{fdegH}(\mu_G,\sigma,w)=
\frac{\lVert w\rVert^4}{\int \lVert\langle w,\sigma(x)w\rangle\rVert^2\,d\mu_G(x)}.
$$

<!-- lean: Formalism.MainNotions.S.eFun -->
**Definition (Formal-degree coefficient).** For $\mu_G,\sigma,w,g$, set
$$
\operatorname{eFun}(\mu_G,\sigma,w,g)
=\operatorname{fdegH}(\mu_G,\sigma,w)\,
\overline{\langle w,\sigma(g)w\rangle}.
$$

<!-- lean: Formalism.MainNotions.S.IsKFinHpk -->
**Definition ($K$-finite vector in the $H_{k,r}$ model).** A vector $v$ is $K$-finite in the $H_{k,r}$ model if it lies in some finite-dimensional subspace stable under the intersection of $UH(H_{k,r})$ with the unitary group.

<!-- lean: Formalism.MainNotions.S.IsKFin -->
**Definition ($K$-finite vector for a sign vector).** A vector $v$ is $K$-finite for $\varepsilon$ if it lies in some finite-dimensional subspace stable under the compact $K$-set $Kset_\varepsilon$.

<!-- lean: Formalism.MainNotions.S.rdM -->
**Definition (Right derivative).** Let $V$ be a real normed vector space, let $X$ be a matrix, and let $f$ be a function on matrices with values in $V$. The right derivative is
$$
(\operatorname{rdM}_X f)(g)=\left.\frac{d}{dt}\right|_{t=0}f(g\exp(tX)).
$$

<!-- lean: Formalism.MainNotions.S.ldM -->
**Definition (Left derivative).** Let $V$ be a real normed vector space, let $X$ be a matrix, and let $f$ be a function on matrices with values in $V$. The left derivative is
$$
(\operatorname{ldM}_X f)(g)=\left.\frac{d}{dt}\right|_{t=0}f(\exp(tX)g).
$$

<!-- lean: Formalism.MainNotions.S.rdWord -->
**Definition (Iterated right derivative).** Let $V$ be a real normed vector space. For a finite list of matrices, the iterated right derivative is defined recursively: the empty list gives $f$, and for $X::w$ it applies $\operatorname{rdM}_X$ to the iterated right derivative along $w$.

<!-- lean: Formalism.MainNotions.S.ldWord -->
**Definition (Iterated left derivative).** Let $V$ be a real normed vector space. For a finite list of matrices, the iterated left derivative is defined recursively: the empty list gives $f$, and for $X::w$ it applies $\operatorname{ldM}_X$ to the iterated left derivative along $w$.

<!-- lean: Formalism.MainNotions.S.IsCutS -->
**Definition (Cut interval condition).** For real vectors $u,u'$ of length $k$, a set $I$ satisfies the cut condition if there exist $l<k$ and real $a\le b$ such that $u_l\ne u'_l$, $I=[a,b]$,
$$
\min(-u_l,-u'_l)<a,\qquad b<\max(-u_l,-u'_l),
$$
and for every $y\in I$,
$$
\lvert y+u_l\rvert\ge 2,\qquad \lvert y+u'_l\rvert\ge 2.
$$

<!-- lean: Formalism.MainNotions.S.LocBessel -->
**Structure (Local Bessel datum).** A local Bessel datum for $k,r$ consists of a sign vector $\varepsilon$, a parameter $\lambda$ with $\operatorname{IsHCParam}(\lambda)$, vectors $z,z'$ with $inWb_{k,r}(z)$, $inWb_{k,r}(z')$, $0<Tz_{k,r}(z)$, $0<Tz_{k,r}(z')$, real vectors $u,u'$ of length $k$, a complete complex Hilbert space with a representation $\sigma$ that is a discrete series in the $H_{k,r}$ model, a finite-dimensional complex Hilbert space with a representation $\pi$ of holomorphic type $(z,u)$, a finite-dimensional complex Hilbert space with a representation $\pi'$ of holomorphic type $(z',u')$, a complex scalar $c$, Haar measures $\mu_W,\mu_W'$ on the respective $UW$-sets normalized to total mass $1$, and an extended nonnegative real $\kappa_N$. Here $\operatorname{IsHCParam}(\lambda)$ means that $\lambda$ is strictly decreasing and each $\lambda_a-(N_{k,r}-1)/2$ is an integer.

<!-- lean: Formalism.MainNotions.S.LocBessel.μN -->
**Definition (Bessel local measure).** For a local Bessel datum $L$, the local measure is
$$
\mu_N=\operatorname{haarLie}(Nset_{k,r},\kappa_N).
$$

<!-- lean: Formalism.MainNotions.S.LocBessel.J -->
**Definition (Bessel transform).** For a local Bessel datum $L$ and a map $F$ from matrices to operators $W_q\to W_p$, the Bessel transform $J(F)$ is defined by the fourfold integral
$$
\begin{aligned}
J(F)(g)=\int &\psi_{z,c}(y_1)\overline{\psi_{z',c}(y_2)}\,
\pi(x)\circ F(x^{-1}y_1^{-1} g y_2 y')\circ \pi'(y'^{-1})\\
&\,d\mu_W(x)\,d\mu_N(y_1)\,d\mu_W'(y')\,d\mu_N(y_2),
\end{aligned}
$$
with $z,z',c,\pi,\pi',\mu_W,\mu_W',\mu_N$ taken from $L$, and where $\psi_{z,c}=\psi_{z,(c,\ldots,c)}$ and $\psi_{z',c}=\psi_{z',(c,\ldots,c)}$ are the scalar-parameter characters.

<!-- lean: Formalism.MainNotions.S.KD -->
**Definition (Kernel matrix for global data).** For a global datum $D$ (with underlying kernel datum $s_D$) and words $u,u'$, set $KD_D(u,u')=Kmat(s_D,u,u')$.

For a global datum $D$ and word $u$, the local datum at $u$ supplies a submodule $M_{u,0}$ and a family of linear operators $N_{u,v}$ indexed by $v\in V_{T,u}$; the ramification submodule $M_{\mathrm{ram}}(u)$ is the intersection of $M_{u,0}$ with the kernels of all $N_{u,v}$ for $v\in V_{T,u}$.

<!-- lean: Formalism.MainNotions.S.ramCu -->
**Definition (Ramified subspace).** For a word $u$, the ramified subspace of the $u$-space $C_u$ is the preimage under the structural linear map $C_u\to M_{u,0}$ of the subspace of $M_{u,0}$ cut out by the ramification submodule $M_{\mathrm{ram}}(u)$.

<!-- lean: Formalism.MainNotions.S.PiU -->
**Definition (Ramified projection).** For a word $u$, $\Pi_U(u)$ is the orthogonal projection of the $u$-space onto the ramified subspace, regarded as an endomorphism of the $u$-space.

<!-- lean: Formalism.MainNotions.S.hsSqD -->
**Definition (Kernel Hilbert–Schmidt square).** For words $u,u'$, set
$$
\operatorname{hsSqD}(u,u')=\operatorname{hsNormSq}(KD_D(u,u')).
$$

<!-- lean: Formalism.MainNotions.S.hsDiagD -->
**Definition (Diagonal Hilbert–Schmidt square).** For a word $u$, set
$$
\operatorname{hsDiagD}(u)=
\operatorname{hsNormSq}\!\left(\Pi_U(u)\circ(KD_D(u,u)-\operatorname{id})\circ\Pi_U(u)\right).
$$

For $v\in\mathbb C^r$ and $\mu\in M_{k+1}(\mathbb C)$, let $\operatorname{bigCell}_{k,r}(v,\mu)\in M_{2r+k+1}(\mathbb C)$ be the matrix that has entry $v_j$ in position $(2r+k-j,j)$ for $j<r$, the $(k+1)\times(k+1)$ block $\mu$ on indices $r\le i,j\le r+k$, entry $\overline{v_{2r+k-j}}^{-1}$ in position $(2r+k-j,j)$ for $j>r+k$, and $0$ elsewhere. For $T,T'\in\mathbb R$ and $\xi=(v,\zeta)\in\mathbb C^r\times\mathbb C$, define the big-cell weight
$$
\operatorname{bcWeight}_{k,r}(T,T',(v,\zeta))=
\begin{cases}
\bigl(\lvert\zeta\rvert^2-TT'\bigr)^{k-1}\prod_{a=0}^{r-1}\lvert v_a\rvert^{2(2(r-a)+k-1)}, & TT'\le\lvert\zeta\rvert^2,\\
0, & \text{otherwise.}
\end{cases}
$$

<!-- lean: Formalism.MainNotions.S.LocBessel.beta -->
**Definition (Bessel beta pairing).** For a local Bessel datum $L$, a map $\mu_{\mathrm{sec}}:\mathbb C\to M_{k+1}(\mathbb C)$, and maps $F,F'$ from matrices to operators $W_q\to W_p$, define
$$
\beta(L,\mu_{\mathrm{sec}},F,F')=
\int_{\xi=(v,\zeta)\in(\mathbb C^r)\times\mathbb C}
\operatorname{bcWeight}_{k,r}(Tz(z),Tz(z'),\xi)\,
\operatorname{hsInner}\!\left(J(F)(\operatorname{bigCell}_{k,r}(v,\mu_{\mathrm{sec}}(\zeta))),
J(F')(\operatorname{bigCell}_{k,r}(v,\mu_{\mathrm{sec}}(\zeta)))\right).
$$

For an invertible Hermitian matrix $H\in M_n(\mathbb C)$, let $E^H_{ab}$ ($0\le a,b<n$) be the complexified right-invariant differential operators acting on smooth $V$-valued functions $F$ by
$$
(E^H_{ab} F)(g)=(\operatorname{rdM}_{X^{(1)}_{ab}} F)(g)+i\,(\operatorname{rdM}_{X^{(2)}_{ab}} F)(g),
$$
where $X^{(1)}_{ab}=\tfrac12(E_{ab}-H^{-1}E_{ab}^*H)$ and $X^{(2)}_{ab}=\tfrac{1}{2i}(E_{ab}+H^{-1}E_{ab}^*H)$ are the skew-$H$-Hermitian components of the elementary matrix $E_{ab}$. The Capelli operator $\operatorname{Capelli}_H(u)$ is the column-determinant operator
$$
\operatorname{Capelli}_H(u)F
=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\,
T^H_{\sigma(0),0}(u)\circ T^H_{\sigma(1),1}(u-1)\circ\cdots\circ T^H_{\sigma(n-1),n-1}(u-(n-1))\,F,
$$
where $T^H_{a,b}(w)F=\delta_{ab}\,wF+E^H_{ab}F$.

<!-- lean: Formalism.MainNotions.S.capC -->
**Definition (Capelli operator with parameter).** Let $V$ be a complex normed vector space. For a complex number $Y$ and a function $F$ on matrices with values in $V$, set
$$
\operatorname{capC}(Y)F
=\operatorname{Capelli}_{H_{k,r}}\!\left(Y+\frac{2r+k}{2}\right)F.
$$

<!-- lean: Formalism.MainNotions.S.capW -->
**Definition (Iterated Capelli operator).** Let $V$ be a complex normed vector space. For a real number $\operatorname{sgn}\in\mathbb R$ (used as a sign in applications) and a finite list of complex numbers, define recursively: the empty list gives $F$, and for $Y::w$,
$$
\operatorname{capW}(\operatorname{sgn};Y::w)F
=\operatorname{sgn}\cdot \operatorname{capC}(Y)\bigl(\operatorname{capW}(\operatorname{sgn};w)F\bigr).
$$

<!-- lean: Formalism.MainNotions.S.brkW -->
**Definition (Broken product).** For a real vector $\lambda$ of length $n$ and a finite list $Ys$ of real numbers, set
$$
\operatorname{brkW}(\lambda,Ys)=\prod_{Y\in Ys}\left\lvert\prod_{s=0}^{n-1}(Y+\lambda_s)\right\rvert.
$$

<!-- lean: Formalism.MainNotions.S.IsCutoff -->
**Definition (Smooth cutoff).** A function $\chi:\mathbb R\to\mathbb R$ is a smooth cutoff if it is $C^\infty$, satisfies $0\le\chi(x)\le 1$ for all $x$, vanishes for $x\le 1/2$, and equals $1$ for $x\ge 1$.

<!-- lean: Formalism.MainNotions.S.isCutoff_exists -->
**Theorem (Existence of a smooth cutoff).** There exists a smooth cutoff function. Explicitly, let $f(t)=e^{-1/t}$ for $t>0$ and $f(t)=0$ for $t\le 0$, and let $\phi(t)=f(t)/(f(t)+f(1-t))$ be the standard smooth transition function (which is $C^\infty$, takes values in $[0,1]$, vanishes for $t\le 0$, and equals $1$ for $t\ge 1$). Then $\chi(x)=\phi(2x-1)$ has the required properties: it is $C^\infty$, lies between $0$ and $1$, vanishes for $x\le 1/2$, and equals $1$ for $x\ge 1$.

<!-- lean: Formalism.MainNotions.S.IsCC -->
**Definition (Controlled smooth vector-valued function).** Let $V$ be a complex normed vector space. A function $F$ on matrices with values in $V$ is controlled with exponent $A$ and order $m$ if it is smooth on $UH(H_{k,r})$ and for every finite list $w$ of Lie algebra elements with length at most $m$, there exists a constant $C$ such that for all $g\in UH(H_{k,r})$,
$$
\lVert \operatorname{rdWord}_w F(g)\rVert
\le C\left(1+\sqrt{\sum_{i,j}\lvert g_{ij}\rvert^2}\right)^{-A}.
$$

<!-- lean: Formalism.MainNotions.S.IsKFinCoefH -->
**Definition (K-finite coefficient factorization).** Let $H$ be a complete complex Hilbert space, let $W_p$ be a complete complex Hilbert space, and let $W_q$ be a complex Hilbert space. For a representation $\sigma$ of matrices on $H$ and a map $f$ from matrices to operators $W_q\to W_p$, one says $f$ has a $K$-finite coefficient factorization if there exist continuous linear maps $P:H\to W_p$ and $Q:W_q\to H$ such that every $Qw$ is $K$-finite in the $H_{k,r}$ model, every adjoint $P^*x$ is $K$-finite in the $H_{k,r}$ model, and
$$
f(g)=P\circ\sigma(g)\circ Q
$$
for every matrix $g$.
