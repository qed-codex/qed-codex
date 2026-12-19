---
module: "src/Formalism/SatakeDualWeyl/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the algebraic and representation-theoretic framework for unitary groups defined by Hermitian forms over commutative rings and fields, together with their rational points, level subgroups, Hecke modules, automorphic forms, and theta-type double-coset functions. The central construction is a twisted transpose induced by a ring endomorphism; it defines unitary-like subgroups preserving a matrix $J$. The only general algebraic laws proved here are the multiplicativity and unit laws for the twisted transpose. The remaining items are definitions and named propositions recording base-change, compactness, finite-index, decomposition, Hecke-convolution, polynomial-action, definiteness, and finiteness statements; those named propositions are not asserted as proved theorems in this module.

Throughout, for a commutative ring $A$, let $\operatorname{GL}_n(A)$ denote the group of invertible $n\times n$ matrices over $A$, and let $A^n$ denote the module of functions $n\to A$.

<!-- lean: Formalism.UG.cT -->
**Definition (Twisted transpose).** Let $A$ be a commutative ring and $\alpha:A\to A$ a ring endomorphism. For a matrix $M=(M_{ij})$ with rows indexed by $m$ and columns by $p$, its twisted transpose is the $p\times m$ matrix $M^{\mathrm{cT},\alpha}$ with entries
$$
(M^{\mathrm{cT},\alpha})_{ij}=\alpha(M_{ji}).
$$

<!-- lean: Formalism.UG.IsHerm -->
**Definition (Hermitian with respect to an endomorphism).** An $n\times n$ matrix $J$ over $A$ is $\alpha$-Hermitian if $J^{\mathrm{cT},\alpha}=J$.

<!-- lean: Formalism.UG.hform -->
**Definition (Hermitian form of a matrix).** Let $n$ be a finite index set. For an $n\times n$ matrix $J$ and vectors $x,y:n\to A$, define the Hermitian form by
$$
H_{\alpha,J}(x,y)=\sum_i\sum_j \alpha(x_i)\,J_{ij}\,y_j.
$$

<!-- lean: Formalism.UG.cT_mul -->
**Lemma (Twisted transpose reverses products).** If $M$ is an $m\times p$ matrix and $N$ is a $p\times q$ matrix with $p$ finite, then
$$
(MN)^{\mathrm{cT},\alpha}=N^{\mathrm{cT},\alpha}M^{\mathrm{cT},\alpha}.
$$
Indeed, entrywise application of $\alpha$ respects multiplication, and ordinary transposition reverses the order of matrix multiplication.

<!-- lean: Formalism.UG.cT_one -->
**Lemma (Twisted transpose fixes the identity).** For square matrices indexed by a finite set $n$, the twisted transpose of the identity is the identity:
$$
(1_n)^{\mathrm{cT},\alpha}=1_n.
$$
This uses $\alpha(0)=0$ and $\alpha(1)=1$.

<!-- lean: Formalism.UG.UJ -->
**Definition (Unitary-like subgroup of a matrix).** Let $n$ be a finite index set. For a ring endomorphism $\alpha$ and an $n\times n$ matrix $J$, let
$$
U_\alpha(J)=\{g\in \operatorname{GL}_n(A): g^{\mathrm{cT},\alpha}Jg=J\}.
$$
This is a subgroup of $\operatorname{GL}_n(A)$; closure under multiplication and inversion follows from the two twisted-transpose laws above.

<!-- lean: Formalism.UG.bc -->
**Definition (Base change on matrices).** For a finite index set $n$, a ring homomorphism $\varphi:A\to B$ induces a group homomorphism
$$
\operatorname{bc}_\varphi:\operatorname{GL}_n(A)\to\operatorname{GL}_n(B)
$$
by applying $\varphi$ entrywise.

<!-- lean: Formalism.UG.intPts -->
**Definition (Integral points).** For a finite index set $n$, a ring homomorphism $\iota:R\to A$, and a subgroup $H\le \operatorname{GL}_n(A)$, the integral points are
$$
H\cap \operatorname{im}(\operatorname{bc}_\iota:\operatorname{GL}_n(R)\to\operatorname{GL}_n(A)).
$$

<!-- lean: Formalism.UG.stabGL -->
**Definition (Stabilizer of a lattice).** Let $n$ be a finite index set, let $R\to A$ be a commutative ring algebra, and let $\Lambda$ be an $R$-submodule of $A^n$. Its stabilizer in $\operatorname{GL}_n(A)$ is the subgroup of all $g$ such that for every $x\in A^n$,
$$
x\in\Lambda \iff gx\in\Lambda,
$$
where $gx$ is matrix-vector multiplication.

<!-- lean: Formalism.UG.level -->
**Definition (Level subgroup).** Let $n$ be a finite index set. For a ring endomorphism $\alpha$, a matrix $J$, and an $R$-submodule $\Lambda\subseteq A^n$, the level subgroup is
$$
\operatorname{Level}_\alpha(J,\Lambda) = U_\alpha(J)\cap \operatorname{Stab}_{\operatorname{GL}_n(A)}(\Lambda).
$$

<!-- lean: Formalism.UG.stdLat -->
**Definition (Standard lattice).** For an algebra $R\to A$, the standard lattice in $A^n$ is the product over all coordinates of the image of $R$ in $A$:
$$
\Lambda_{\mathrm{std}}=\{x\in A^n: x_i\in \operatorname{im}(R\to A)\ \text{for every }i\}.
$$

<!-- lean: Formalism.UG.redGL -->
**Definition (Reduction modulo an ideal).** Let $n$ be a finite index set. For an ideal $I\subseteq R$, reduction modulo $I$ induces a group homomorphism
$$
\operatorname{GL}_n(R)\to \operatorname{GL}_n(R/I).
$$

<!-- lean: Formalism.UG.congPre -->
**Definition (Congruence preimage).** Let $n$ be a finite index set, let $\iota:R\to A$ be a ring homomorphism, $I\subseteq R$ an ideal, and $H\le \operatorname{GL}_n(R/I)$. The congruence preimage is the subgroup of $\operatorname{GL}_n(A)$ obtained by first taking the preimage of $H$ under reduction modulo $I$ in $\operatorname{GL}_n(R)$, and then pushing it forward by base change along $\iota$.

<!-- lean: Formalism.UG.princ -->
**Definition (Principal congruence subgroup).** Let $n$ be a finite index set. The principal congruence subgroup modulo $I$ is the congruence preimage of the trivial subgroup of $\operatorname{GL}_n(R/I)$.

<!-- lean: Formalism.UG.sigR -->
**Definition (Endomorphism on a tensor product).** Let $F$ be a field, $E$ a commutative $F$-algebra, $\tau:E\to E$ an $F$-algebra endomorphism, and $R$ a commutative $F$-algebra. The induced endomorphism $\tau_R=\tau\otimes\operatorname{id}_R$ of $E\otimes_F R$ acts as $\tau$ on the left tensor factor and as the identity on $R$.

<!-- lean: Formalism.UG.inclE -->
**Definition (Inclusion into the tensor product).** The canonical ring homomorphism $\iota_R:E\to E\otimes_F R$ sends $e$ to $e\otimes 1$.

<!-- lean: Formalism.UG.UPts -->
**Definition ($R$-points of a unitary group).** Let $n$ be a finite index set. For an $F$-algebra endomorphism $\tau:E\to E$, a matrix $J$ over $E$, and a commutative $F$-algebra $R$, the $R$-points are the subgroup
$$
\mathcal{U}_\tau(J;R)=U_{\tau_R}(J\otimes 1)\le \operatorname{GL}_n(E\otimes_F R),
$$
where $J\otimes 1$ is the entrywise image of $J$ under $\iota_R$.

<!-- lean: Formalism.UG.ratPts -->
**Definition (Rational points).** Let $n$ be a finite index set. The rational points are the subgroup
$$
\mathcal{U}_\tau^{\mathrm{rat}}(J;R)=\operatorname{bc}_{\iota_R}\bigl(U_\tau(J)\bigr)\le \operatorname{GL}_n(E\otimes_F R),
$$
the image of $U_\tau(J)\le \operatorname{GL}_n(E)$ under entrywise inclusion $\iota_R:E\to E\otimes_F R$.

<!-- lean: Formalism.UG.IsTotPosDef -->
**Definition (Total positive definiteness).** Let $n$ be a finite index set. A matrix $J$ over $E$ is totally positive definite for $\tau$ if for every real embedding $\iota:F\to\mathbb{R}$ and every nonzero $x\in E^n$, there exists $a\in F$ such that
$$
H_{\tau,J}(x,x)=\operatorname{alg}(a)
\quad\text{and}\quad
\iota(a)>0,
$$
where $\operatorname{alg}:F\to E$ is the structure map.

<!-- lean: Formalism.UG.Jpq -->
**Definition (Standard split form).** For natural numbers $p,q$, let $J_{p,q}$ be the block diagonal matrix on $\mathbb{C}^p\oplus\mathbb{C}^q$ with blocks $I_p$ and $-I_q$:
$$
J_{p,q}=\begin{pmatrix}I_p&0\\0&-I_q\end{pmatrix}.
$$

<!-- lean: Formalism.UG.Upq -->
**Definition (Standard indefinite unitary group).** For $p,q$, let
$$
U_{p,q}=U_{\overline{\phantom{x}}}(J_{p,q})\le \operatorname{GL}_{p+q}(\mathbb{C}),
$$
where the involution is complex conjugation.

<!-- lean: Formalism.UG.blockDiag -->
**Definition (Block diagonal matrices).** Write $I_{p,q}=\{1,\dots,p\}\sqcup\{1,\dots,q\}$. The set of block diagonal matrices relative to the decomposition $I_{p,q}$ consists of those $g\in\operatorname{GL}_{p+q}(\mathbb{C})$ whose off-diagonal blocks vanish:
$$
g_{i,j}=0
$$
whenever $i$ lies in the first summand $\{1,\dots,p\}$ and $j$ lies in the second summand $\{1,\dots,q\}$, and similarly with the two summands interchanged.

<!-- lean: Formalism.UG.swapR -->
**Definition (Swap automorphism).** For a commutative ring $R$, the swap automorphism of $R\times R$ sends $(x,y)$ to $(y,x)$.

<!-- lean: Formalism.UG.splitJ -->
**Definition (Split matrix over a product ring).** Let $n$ be a finite index set. For a matrix $J_1$ over $R$, define a matrix over $R\times R$ by
$$
(\operatorname{split}J_1)_{ij}=( (J_1)_{ij}, (J_1)_{ji} ).
$$

<!-- lean: Formalism.UG.ClassSet -->
**Definition (Double-coset set).** For subgroups $\Gamma,K\le G$, let $\Gamma\backslash G/K$ denote the set of double cosets $\Gamma gK$.

<!-- lean: Formalism.UG.AMF -->
**Definition (Automorphic forms).** Let $k$ be a commutative ring, $W$ a $k$-module, and $\rho$ a representation of $\Gamma$ on $W$. The space of automorphic forms $\operatorname{AMF}(k,\Gamma,K,\rho)$ is the $k$-submodule of all functions $f:G\to W$ satisfying
$$
f(\gamma g\kappa)=\rho(\gamma)f(g)
$$
for all $\gamma\in\Gamma$, $g\in G$, and $\kappa\in K$.

<!-- lean: Formalism.UG.AMFK -->
**Definition ($K$-twisted automorphic forms).** With a representation $\rho_K$ of $K$ on $W$, the $K$-twisted space $\operatorname{AMFK}(k,\Gamma,K,\rho_K)$ consists of functions $f:G\to W$ satisfying
$$
f(\gamma g\kappa)=\rho_K(\kappa^{-1})f(g)
$$
for all $\gamma\in\Gamma$, $g\in G$, and $\kappa\in K$.

<!-- lean: Formalism.UG.invSub -->
**Definition (Fixed submodule of a set of group elements).** For a representation $\rho$ of $\Gamma$ on $W$ and a subset $S\subseteq\Gamma$, let $W^{\rho,S}$ be the submodule of vectors fixed by every element of $S$:
$$
W^{\rho,S}=\{w\in W:\rho(\gamma)w=w\ \text{for all }\gamma\in S\}.
$$

<!-- lean: Formalism.UG.stabAt -->
**Definition (Conjugation stabilizer set).** For subgroups $\Gamma,K\le G$ and $g\in G$, let
$$
\operatorname{stabAt}_{\Gamma,K}(g)=\{\gamma\in\Gamma: g^{-1}\gamma g\in K\}.
$$

<!-- lean: Formalism.UG.IsCommensurated -->
**Definition (Commensurated subgroup).** A subgroup $K\le G$ is commensurated if for every $g\in G$, the relative index of the conjugate $gKg^{-1}$ with $K$ is finite; in the formal definition this is the condition that the natural-number relative index of $gKg^{-1}$ with $K$ is nonzero. Equivalently, $K\cap gKg^{-1}$ has finite index in both $K$ and $gKg^{-1}$.

<!-- lean: Formalism.UG.IsBiInv -->
**Definition (Bi-invariance).** A function $f:G\to k$ is bi-$K$-invariant if
$$
f(a g b)=f(g)
$$
for all $a,b\in K$ and $g\in G$.

<!-- lean: Formalism.UG.FinDosetSupp -->
**Definition (Finite double-coset support).** A function $f:G\to k$ has finite double-coset support if there is a finite set $S\subseteq G$ such that every $g$ with $f(g)\neq 0$ lies in some double coset $K s K$ with $s\in S$.

<!-- lean: Formalism.UG.Hecke -->
**Definition (Hecke module).** For a commutative coefficient ring $k$ and subgroup $K\le G$, the Hecke module $\mathcal{H}(k,K)$ is the $k$-submodule of all functions $G\to k$ that are bi-$K$-invariant and have finite double-coset support.

<!-- lean: Formalism.UG.conv -->
**Definition (Hecke convolution).** For functions $f_1,f_2:G\to k$ and $g\in G$, define
$$
(f_1*f_2)(g)=\sum_{x\in G/K}^{\mathrm{fin}} f_1(x_{\mathrm{out}})\,f_2(x_{\mathrm{out}}^{-1}g),
$$
where $x_{\mathrm{out}}$ is the chosen representative of the left $K$-coset $x$ in $G/K$, and the sum is the finite sum over the cosets for which the term is nonzero. For bi-$K$-invariant functions, the value is independent of the choice of representatives.

<!-- lean: Formalism.UG.hAct -->
**Definition (Hecke action on functions).** For $f:G\to k$ and $\varphi:G\to W$, define
$$
(f\star\varphi)(g)=\sum_{x\in G/K}^{\mathrm{fin}} f(x_{\mathrm{out}})\,\varphi(g\,x_{\mathrm{out}}),
$$
where the sum is the finite sum over the cosets for which the term is nonzero.

<!-- lean: Formalism.UG.dosetInd -->
**Definition (Double-coset indicator).** For $g\in G$, let $\mathbf{1}_{KgK}:G\to k$ be the indicator function of the double coset $KgK$, with value $1$ on that double coset and $0$ elsewhere.

<!-- lean: Formalism.UG.GLint -->
**Definition (Integral linear group).** Let $n$ be a finite index set. For a field $L$ and a subring $O\subseteq L$, let
$$
\operatorname{GL}_n(O)\subseteq \operatorname{GL}_n(L)
$$
be the image of the entrywise inclusion $\operatorname{GL}_n(O)\to\operatorname{GL}_n(L)$.

<!-- lean: Formalism.UG.diagJ -->
**Definition (Diagonal model matrix).** For $n,j\in\mathbb{N}$ and $\varpi\in L$, let $\operatorname{diagJ}(n,\varpi,j)$ be the diagonal $n\times n$ matrix indexed by $i\in\{0,\dots,n-1\}$ whose $(i,i)$-entry is $\varpi$ if $i<j$ and $1$ otherwise (so the first $\min(j,n)$ diagonal entries are $\varpi$ and the remaining entries are $1$).

<!-- lean: Formalism.UG.Tj -->
**Definition (Theta double-coset function).** For a coefficient ring $k$, the function
$$
T_j:\operatorname{GL}_n(L)\to k
$$
is the indicator function of the double coset
$$
\operatorname{GL}_n(O)\,\operatorname{diagJ}(n,\varpi,j)\,\operatorname{GL}_n(O).
$$

<!-- lean: Formalism.UG.stdAct -->
**Definition (Standard matrix action).** Let $n$ be a finite index set. For $g\in\operatorname{GL}_n(O)$, let $\operatorname{stdAct}(g):O^n\to O^n$ be the $O$-linear map given by matrix-vector multiplication by $g$.

<!-- lean: Formalism.UG.tensAct -->
**Definition (Tensor-power action).** Let $n$ be a finite index set. For $k\ge 0$ and $g\in\operatorname{GL}_n(O)$, let $\rho_{\mathrm{tens},k}(g)$ be the $k$-th tensor power of $\operatorname{stdAct}(g)$, acting on $(O^n)^{\otimes k}$ by applying $\operatorname{stdAct}(g)$ to each tensor factor.

<!-- lean: Formalism.UG.linSubst -->
**Definition (Linear substitution).** Let $n$ be a finite index set. For an $n\times n$ matrix $M$ over $O$, let $\operatorname{linSubst}(M)$ be the $O$-algebra endomorphism of the polynomial ring $O[X_i]_{i\in n}$ sending
$$
X_i\longmapsto \sum_j M_{ij}X_j.
$$

<!-- lean: Formalism.UG.polyAct -->
**Definition (Polynomial action).** Let $n$ be a finite index set. For $g\in\operatorname{GL}_n(O)$, define
$$
\operatorname{polyAct}(g)=\operatorname{linSubst}(g^{-1}),
$$
the linear substitution by the inverse matrix.

<!-- lean: Formalism.UG.nabla -->
**Definition (Homogeneous polynomials).** Let $n$ be a finite index set. Let $\nabla_k$ be the $O$-submodule of polynomials in $O[X_i]_{i\in n}$ that are homogeneous of total degree $k$.

<!-- lean: Formalism.UG.weylSub -->
**Definition (Weyl subspace).** Let $n$ be a finite index set. Let $\operatorname{Weyl}_k$ be the $O$-span of the monomials $X^\alpha$ whose multi-index $\alpha$ has total degree $k$, with coefficient the multinomial coefficient
$$
\binom{k}{\alpha}=\frac{k!}{\prod_i \alpha_i!}.
$$

<!-- lean: Formalism.UG.viaEmb -->
**Definition (Action transported along a ring homomorphism).** Let $n$ be a finite index set. Given a ring homomorphism $\tau:A\to B$ and an action $\rho:\operatorname{GL}_n(B)\to\operatorname{End}_O(W)$ on a module $W$ by $O$-linear maps, the induced action of $\operatorname{GL}_n(A)$ is
$$
g\longmapsto \rho(\operatorname{bc}_\tau(g)).
$$

The propositions below are recorded as named statements without proof in this module.

<!-- lean: Formalism.UG.BCMem -->
**Proposition (Base-change membership).** Let $A,B$ be commutative rings, $\alpha:A\to A$ and $\beta:B\to B$ ring endomorphisms, and $\varphi:A\to B$ a ring homomorphism satisfying $\varphi\circ\alpha=\beta\circ\varphi$. For every finite index set $n$, every matrix $J$ over $A$, and every $g\in U_\alpha(J)$, the base-changed matrix $\operatorname{bc}_\varphi(g)$ lies in $U_\beta(J^{\varphi})$, where $J^{\varphi}$ is the entrywise image of $J$.

<!-- lean: Formalism.UG.UJUnitary -->
**Proposition (Complex unitary group as a fixed-form unitary group).** For every finite index set $n$ and $g\in\operatorname{GL}_n(\mathbb{C})$, one has
$$
g\in U_{\overline{\phantom{x}}}(I_n)
\iff
g\in U(n),
$$
where $U(n)=\{M\in M_{n\times n}(\mathbb{C}): M^* M = I_n\}$ is the standard complex unitary group.

<!-- lean: Formalism.UG.UpqCompact -->
**Proposition (Compactness of the positive-definite case).** For every $p$, the subgroup $U_{p,0}\subseteq\operatorname{GL}_p(\mathbb{C})$ is compact.

<!-- lean: Formalism.UG.UpqNoncompact -->
**Proposition (Noncompactness of the indefinite cases).** For all $p,q\ge 1$, the subgroup $U_{p,q}\subseteq\operatorname{GL}_{p+q}(\mathbb{C})$ is not compact.

<!-- lean: Formalism.UG.KpqSubgroupCompact -->
**Proposition (Compact block-diagonal subgroup).** For all $p,q$, there exists a subgroup $H\le\operatorname{GL}_{p+q}(\mathbb{C})$ whose underlying set is
$$
U_{p,q}\cap \{\text{block diagonal matrices}\}
$$
and which is compact.

<!-- lean: Formalism.UG.StabStd -->
**Proposition (Stabilizer of the standard lattice).** Let $n$ be a finite index set, and let $R\to A$ be an injective algebra map. Then the stabilizer of the standard lattice $\Lambda_{\mathrm{std}}\subseteq A^n$ is exactly the image of $\operatorname{GL}_n(R)$ under base change along $R\to A$.

<!-- lean: Formalism.UG.PrincFiniteIndex -->
**Proposition (Finite index of principal congruence subgroups).** Let $n$ be a finite index set, let $\iota:R\to A$ be a ring homomorphism, and let $I\subseteq R$ be an ideal with finite quotient $R/I$. Then the principal congruence subgroup modulo $I$ has finite index in the image of $\operatorname{GL}_n(R)$ under $\operatorname{bc}_\iota$.

<!-- lean: Formalism.UG.RatPtsLe -->
**Proposition (Rational points lie in $R$-points).** For every field $F$, commutative $F$-algebra $E$, finite index set $n$, algebra endomorphism $\tau:E\to E$, matrix $J$ over $E$, and commutative $F$-algebra $R$, the rational points $\mathcal{U}_\tau^{\mathrm{rat}}(J;R)$ are contained in the $R$-points $\mathcal{U}_\tau(J;R)$.

<!-- lean: Formalism.UG.InclInj -->
**Proposition (Injectivity of tensor inclusion).** Let $n$ be a finite index set. If $R$ is nontrivial, then the map
$$
\operatorname{GL}_n(E)\to \operatorname{GL}_n(E\otimes_F R)
$$
induced by $e\mapsto e\otimes 1$ is injective.

<!-- lean: Formalism.UG.UPtsSelf -->
**Proposition (Rational points at the base field).** For every finite index set $n$, every $\tau$, and every $J$,
$$
\mathcal{U}_\tau^{\mathrm{rat}}(J;F)=\mathcal{U}_\tau(J;F).
$$

<!-- lean: Formalism.UG.DefiniteEx -->
**Proposition (Positive and negative definite examples over $\mathbb{Q}$).** For every finite $n$, the identity form on $\mathbb{Q}^n$ is totally positive definite. If $n$ is nonempty, the negative identity form on $\mathbb{Q}^n$ is not totally positive definite.

<!-- lean: Formalism.UG.SplitIso -->
**Proposition (Splitting isomorphism for a unit-determinant matrix).** Let $R$ be a commutative ring, let $n$ be a finite index set, and let $J_1$ be an $n\times n$ matrix over $R$ with unit determinant. Then there is a group isomorphism
$$
U_{\operatorname{swap}}(\operatorname{split}J_1)\cong \operatorname{GL}_n(R)
$$
sending an element $g$ to $\operatorname{bc}_{\mathrm{fst}}(g)$, the first projection applied entrywise.

<!-- lean: Formalism.UG.AMFDecomp -->
**Proposition (Decomposition of automorphic forms along double cosets).** Let $s:\Gamma\backslash G/K\to G$ be a section of the double-coset projection $G\to\Gamma\backslash G/K$, so that $s(c)\in c$ for every double coset $c$. There is a $k$-linear equivalence
$$
\operatorname{AMF}(k,\Gamma,K,\rho)
\simeq
\prod_{c\in\Gamma\backslash G/K} W^{\rho,\operatorname{stabAt}_{\Gamma,K}(s(c))},
$$
sending $f$ to the family $c\mapsto f(s(c))$.

<!-- lean: Formalism.UG.AMFFinite -->
**Proposition (Finite generation of automorphic forms).** Assume $k$ is Noetherian, $W$ is a finite $k$-module, and $\Gamma\backslash G/K$ is finite. Then $\operatorname{AMF}(k,\Gamma,K,\rho)$ is a finite $k$-module.

<!-- lean: Formalism.UG.AMFKFinite -->
**Proposition (Finite generation of $K$-twisted automorphic forms).** Under the same Noetherian and finiteness hypotheses, but with a representation $\rho_K$ of $K$, the space $\operatorname{AMFK}(k,\Gamma,K,\rho_K)$ is a finite $k$-module whenever $\Gamma\backslash G/K$ is finite.

<!-- lean: Formalism.UG.DosetIndMem -->
**Proposition (Double-coset indicators are Hecke functions).** For every $g\in G$, the double-coset indicator $\mathbf{1}_{KgK}$ lies in the Hecke module $\mathcal{H}(k,K)$.

<!-- lean: Formalism.UG.HeckeConvMem -->
**Proposition (Closure of Hecke functions under convolution).** If $K$ is commensurated, then the convolution of any two elements of $\mathcal{H}(k,K)$ again lies in $\mathcal{H}(k,K)$.

<!-- lean: Formalism.UG.HeckeAssoc -->
**Proposition (Associativity of Hecke convolution).** If $K$ is commensurated, then convolution is associative on $\mathcal{H}(k,K)$.

<!-- lean: Formalism.UG.HeckeUnit -->
**Proposition (Unit for Hecke convolution).** For every $f\in\mathcal{H}(k,K)$,
$$
\mathbf{1}_{K}*f=f=f*\mathbf{1}_{K}.
$$

<!-- lean: Formalism.UG.HeckeBasis -->
**Proposition (Double-coset basis).** There is a $k$-linear equivalence
$$
\mathcal{H}(k,K)\simeq \bigoplus_{c\in K\backslash G/K} k
$$
sending a Hecke function $f$ to the finitely supported function on double cosets whose value at $KgK$ is $f(g)$.

<!-- lean: Formalism.UG.ConvCount -->
**Proposition (Convolution count).** If $K$ is commensurated, then for all $a,b,g\in G$,
$$
(\mathbf{1}_{KaK}*\mathbf{1}_{KbK})(g)
=
\#\{x\in G/K: x_{\mathrm{out}}\in KaK,\ x_{\mathrm{out}}^{-1}g\in KbK\},
$$
with the cardinality regarded as an element of $k$.

<!-- lean: Formalism.UG.HeckeActMem -->
**Proposition (Hecke action preserves automorphic forms).** If $K$ is commensurated, $f\in\mathcal{H}(k,K)$, and $\varphi\in\operatorname{AMF}(k,\Gamma,K,\rho)$, then $f\star\varphi\in\operatorname{AMF}(k,\Gamma,K,\rho)$.

<!-- lean: Formalism.UG.HeckeActMul -->
**Proposition (Compatibility of the Hecke action with convolution).** If $K$ is commensurated, then for all $f_1,f_2\in\mathcal{H}(k,K)$ and $\varphi\in\operatorname{AMF}(k,\Gamma,K,\rho)$,
$$
(f_1*f_2)\star\varphi=f_1\star(f_2\star\varphi).
$$

<!-- lean: Formalism.UG.HeckeActOne -->
**Proposition (The double-coset indicator of $K$ acts by the identity).** For every $\varphi\in\operatorname{AMF}(k,\Gamma,K,\rho)$,
$$
\mathbf{1}_{K}\star\varphi=\varphi.
$$

<!-- lean: Formalism.UG.TjMem -->
**Proposition (Theta functions are Hecke functions).** Let $L$ be a field, $O\subseteq L$ a subring, and $\varpi\in L$ with $\varpi\neq 0$. Then for every $j$, the theta double-coset function $T_j$ belongs to $\mathcal{H}(k,\operatorname{GL}_n(O))$.

<!-- lean: Formalism.UG.GLintComm -->
**Proposition (Commensuration of integral linear groups at a finite place).** Let $F$ be a number field, $v$ a height-one prime of its ring of integers, and $n$ a natural number. Then $\operatorname{GL}_n$ of the $v$-adic integer ring is commensurated in $\operatorname{GL}_n(F_v)$.

<!-- lean: Formalism.UG.StdActMul -->
**Proposition (Multiplicativity of the standard action).** Let $n$ be a finite index set. For $g,h\in\operatorname{GL}_n(O)$,
$$
\operatorname{stdAct}(gh)=\operatorname{stdAct}(g)\circ\operatorname{stdAct}(h),
\qquad
\operatorname{stdAct}(1)=\operatorname{id}.
$$

<!-- lean: Formalism.UG.TensActMul -->
**Proposition (Multiplicativity of the tensor-power action).** Let $n$ be a finite index set. For every $k\ge 0$ and $g,h\in\operatorname{GL}_n(O)$,
$$
\rho_{\mathrm{tens},k}(gh)=\rho_{\mathrm{tens},k}(g)\circ\rho_{\mathrm{tens},k}(h),
\qquad
\rho_{\mathrm{tens},k}(1)=\operatorname{id}.
$$

<!-- lean: Formalism.UG.PolyActMul -->
**Proposition (Multiplicativity of the polynomial action).** Let $n$ be a finite index set. For $g,h\in\operatorname{GL}_n(O)$,
$$
\operatorname{polyAct}(gh)=\operatorname{polyAct}(g)\circ\operatorname{polyAct}(h),
\qquad
\operatorname{polyAct}(1)=\operatorname{id}.
$$

<!-- lean: Formalism.UG.PolyEval -->
**Proposition (Evaluation after linear substitution).** Let $n$ be a finite index set. For every matrix $M$, polynomial $P$, and vector $x\in O^n$,
$$
\operatorname{eval}_x(\operatorname{linSubst}(M)(P))
=
\operatorname{eval}_{Mx}(P).
$$

<!-- lean: Formalism.UG.NablaStable -->
**Proposition (Stability of homogeneous polynomials).** Let $n$ be a finite index set. For every $g\in\operatorname{GL}_n(O)$, the polynomial action $\operatorname{polyAct}(g)$ preserves the homogeneous degree-$k$ subspace $\nabla_k$.

<!-- lean: Formalism.UG.WeylStable -->
**Proposition (Stability of the Weyl subspace).** Let $n$ be a finite index set. For every $g\in\operatorname{GL}_n(O)$, the polynomial action $\operatorname{polyAct}(g)$ preserves $\operatorname{Weyl}_k$.

<!-- lean: Formalism.UG.WeylBetween -->
**Proposition (Comparison of the Weyl and homogeneous subspaces).** Let $n$ be a finite index set. One has
$$
\operatorname{Weyl}_k\subseteq \nabla_k,
$$
and for every $P\in\nabla_k$, the scalar multiple $(k!)\,P$ lies in $\operatorname{Weyl}_k$.

<!-- lean: Formalism.UG.WeylEqOfUnit -->
**Proposition (Equality when the factorial is invertible).** Let $n$ be a finite index set. If $k!$ is a unit in $O$, then
$$
\operatorname{Weyl}_k=\nabla_k.
$$

<!-- lean: Formalism.UG.Nabla1Dual -->
**Proposition (Degree-one homogeneous polynomials as linear functionals).** Let $n$ be a finite index set. There is an $O$-linear equivalence
$$
\nabla_1\cong (O^n)^\ast
$$
sending a polynomial $P$ to the functional $x\mapsto \operatorname{eval}_x(P)$.

<!-- lean: Formalism.UG.NablaFree -->
**Proposition (Rank of the homogeneous polynomial module).** For every nontrivial commutative ring $O$, every finite index set $n$, and every $k\in\mathbb{N}$, the module $\nabla_k$ is a free $O$-module of rank
$$
\binom{|n|+k-1}{k}.
$$

<!-- lean: Formalism.UG.ipAMF -->
**Definition (Section-dependent pairing).** Let $k$ be a field, assume that the double-coset set $\Gamma\backslash G/K$ is finite, let $B:W\times W\to k$ be a $k$-bilinear form, let $s:\Gamma\backslash G/K\to G$ be any function (in applications such as the propositions below, a section of the double-coset projection $G\to\Gamma\backslash G/K$), and let $f,f':G\to W$. Define
$$
\langle f,f'\rangle_{B,s}
=
\sum_{c\in\Gamma\backslash G/K}
\frac{1}{\#\operatorname{stabAt}_{\Gamma,K}(s(c))}
\,B(f(s(c)),f'(s(c))),
$$
where the cardinality is taken as a natural number and then interpreted in $k$.

<!-- lean: Formalism.UG.IpIndep -->
**Proposition (Independence of the section for the pairing).** Assume $k$ has characteristic zero, $B$ is invariant under $\rho$, the double-coset set $\Gamma\backslash G/K$ is finite, and every stabilizer $\operatorname{stabAt}_{\Gamma,K}(g)$ is finite. Then for any two sections $s,s'$ and any $f,f'\in\operatorname{AMF}(k,\Gamma,K,\rho)$,
$$
\langle f,f'\rangle_{B,s}=\langle f,f'\rangle_{B,s'}.
$$

<!-- lean: Formalism.UG.IsDefiniteAt -->
**Definition (Definiteness at a real embedding).** Let $n$ be a finite index set. For an algebra endomorphism $\tau:E\to E$, a matrix $J$, and a real embedding $\iota:F\to\mathbb{R}$, the form is definite at $\iota$ if either for every nonzero $x\in E^n$ the value $H_{\tau,J}(x,x)$ is represented by some $a\in F$ with $\iota(a)>0$, or for every nonzero $x\in E^n$ it is represented by some $a\in F$ with $\iota(a)<0$.

<!-- lean: Formalism.UG.IsTotDef -->
**Definition (Total definiteness).** Let $n$ be a finite index set. For a number field $F$, the matrix $J$ is totally definite for $\tau$ if $F$ is totally real and $J$ is definite at every real embedding of $F$.

<!-- lean: Formalism.UG.tensInt -->
**Definition (Tensor product of subrings).** Let $R$ be a commutative $F$-algebra, $S_1\subseteq E$ a subring, and $S_2\subseteq R$ a subring. Let $\mathcal{T}_F(S_1,S_2)$ be the subring of $E\otimes_F R$ generated by the images of $S_1\otimes 1$ and $1\otimes S_2$.

<!-- lean: Formalism.UG.intAd -->
**Definition (Integral finite adeles).** For a number field $F$, let $\mathbb{A}_{F,\mathrm{int}}$ be the subring of the finite adele ring $\mathbb{A}_F$ consisting of those $a$ such that $a_v$ lies in the $v$-adic integer ring for every finite place $v$.

<!-- lean: Formalism.UG.intOE -->
**Definition (Ring of integers as a subring of the field).** For a number field $E$, let $O_E\subseteq E$ be the image of the ring of integers of $E$ under the structure map.

<!-- lean: Formalism.UG.levelV -->
**Definition (Local level subgroup).** Let $n$ be a finite index set. For a height-one prime $v$ of $F$, let
$$
K_v=\operatorname{Level}_{\tau_{F_v}}\bigl(J\otimes 1,\,
\Lambda_{\mathrm{std}}\bigl(\mathcal{T}_F(O_E,O_{F_v})\bigr)\bigr)
\subseteq \operatorname{GL}_n(E\otimes_F F_v).
$$
This is the local level subgroup at $v$.

<!-- lean: Formalism.UG.levelAf -->
**Definition (Adelic level subgroup).** Let $n$ be a finite index set. Let
$$
K_{\mathbb{A}}
=
\operatorname{Level}_{\tau_{\mathbb{A}_F}}\bigl(J\otimes 1,\,
\Lambda_{\mathrm{std}}\bigl(\mathcal{T}_F(O_E,\mathbb{A}_{F,\mathrm{int}})\bigr)\bigr)
\subseteq \operatorname{GL}_n(E\otimes_F\mathbb{A}_F).
$$
This is the adelic level subgroup.

<!-- lean: Formalism.UG.stabFun -->
**Definition (Stabilizer of a lattice with a linear functional).** Let $n$ be a finite index set, let $\Lambda$ be an $R$-submodule of $A^n$, and let $f:\Lambda\to M$ be an $R$-linear map. Define the subgroup of $\operatorname{GL}_n(A)$ consisting of those $g$ that stabilize $\Lambda$ and satisfy
$$
f(gx)=f(x)\qquad\text{for all }x\in\Lambda.
$$

<!-- lean: Formalism.UG.IsNeat -->
**Definition (Neat pair of subgroups).** A pair of subgroups $\Gamma,K\le G$ is neat if for every $g\in G$,
$$
\operatorname{stabAt}_{\Gamma,K}(g)=\{1\}.
$$

<!-- lean: Formalism.UG.hActK -->
**Definition (Hecke action on a product group).** Let $K_1\le G_1$, $f:G_1\to k$, and $\varphi:G_1\times G_2\to W$. Define
$$
(f\star_K\varphi)(g)
=
\sum_{x\in G_1/K_1}^{\mathrm{fin}} f(x_{\mathrm{out}})\,
\varphi\bigl(g\cdot(x_{\mathrm{out}},1)\bigr),
$$
where the sum is the finite sum over the cosets for which the term is nonzero.

<!-- lean: Formalism.UG.HasSignature -->
**Definition (Having signature $(p,q)$).** For a bijection $e:n\to I_{p,q}=\{1,\dots,p\}\sqcup\{1,\dots,q\}$, let $J^{(e)}$ be the reindexed matrix on $I_{p,q}$ given by $(J^{(e)})_{ab}=J_{e^{-1}(a),e^{-1}(b)}$. A complex matrix $J$ on $n$ has signature $(p,q)$ if there exist a bijection $e:n\to I_{p,q}$ and a matrix $P\in\operatorname{GL}_{p+q}(\mathbb{C})$ such that
$$
P^{\mathrm{cT},\overline{\phantom{x}}}\,
J^{(e)}\,
P
=
J_{p,q}.
$$

<!-- lean: Formalism.UG.UJTransport -->
**Proposition (Transport of unitary groups along a ring isomorphism).** Let $n$ be a finite index set, let $\varphi:A\to B$ be a ring isomorphism, and let $\alpha:A\to A$, $\beta:B\to B$ satisfy $\varphi\circ\alpha=\beta\circ\varphi$. For every matrix $J$ over $A$, there is a group isomorphism
$$
U_\alpha(J)\cong U_\beta(J^{\varphi}),
$$
sending $g$ to $\operatorname{bc}_\varphi(g)$.

<!-- lean: Formalism.UG.SplitPts -->
**Proposition (Split points).** Let $n$ be a finite index set. Let $\varphi:E\otimes_F R\to R\times R$ be a ring isomorphism satisfying
$$
\varphi(\tau_R(x))=\operatorname{swap}_R(\varphi(x))
$$
for all $x\in E\otimes_F R$. Then there is a group isomorphism
$$
\mathcal{U}_\tau(J;R)
\cong
U_{\operatorname{swap}_R}\bigl(J^{\varphi\circ\iota_R}\bigr),
$$
sending $g$ to $\operatorname{bc}_\varphi(g)$.

<!-- lean: Formalism.UG.IsTotDefEx -->
**Proposition (Positive and negative definite examples over $\mathbb{Q}$).** For every finite $n$, both the identity form and the negative identity form on $\mathbb{Q}^n$ are totally definite over $\mathbb{Q}$.

<!-- lean: Formalism.UG.StabFinite -->
**Proposition (Finiteness of lattice stabilizers).** Let $F,E$ be number fields with $E$ an $F$-algebra, let $n$ be a finite index set, let $\tau:E\to E$ be an $F$-algebra endomorphism, and let $J$ be a matrix over $E$. Assume:
- every complex embedding $\tau_{\mathbb{C}}$ of $E$ satisfies $\tau_{\mathbb{C}}\circ\tau=\overline{\tau_{\mathbb{C}}}$;
- $J$ is Hermitian with respect to $\tau$;
- $\det J$ is a unit;
- $J$ is totally definite for $\tau$.
Then for every $O_E$-lattice $\Lambda\subseteq E^n$ that is finite as an $O_E$-module and spans $E^n$ over $E$, the level subgroup $\operatorname{Level}_\tau(J,\Lambda)$ is finite.

<!-- lean: Formalism.UG.AdelicStabFinite -->
**Proposition (Finiteness of adelic stabilizers).** Let $n$ be a finite index set. Under the same Hermitian, unit-determinant, total-definiteness, and complex-conjugation compatibility hypotheses, for every $g$ in the finite-adelic unitary group $\mathcal{U}_\tau(J;\mathbb{A}_F)$, the set of $\gamma$ in the rational points $\mathcal{U}_\tau^{\mathrm{rat}}(J;\mathbb{A}_F)$ such that $g^{-1}\gamma g$ lies in the adelic level subgroup $K_{\mathbb{A}}$ is finite.

<!-- lean: Formalism.UG.ClassSetFinite -->
**Proposition (Finiteness of the adelic double-coset set).** Let $n$ be a finite index set. Under the same hypotheses, the double-coset set
$$
\mathcal{U}_\tau^{\mathrm{rat}}(J;\mathbb{A}_F)\backslash
\mathcal{U}_\tau(J;\mathbb{A}_F)
/
K_{\mathbb{A}}
$$
is finite.

<!-- lean: Formalism.UG.LevelVComm -->
**Proposition (Commensuration of local level subgroups).** Let $n$ be a finite index set. For every finite place $v$, the local level subgroup $K_v$ is commensurated inside the $v$-adic unitary group $\mathcal{U}_\tau(J;F_v)$.

<!-- lean: Formalism.UG.LevelAfComm -->
**Proposition (Commensuration of the adelic level subgroup).** Let $n$ be a finite index set. The adelic level subgroup $K_{\mathbb{A}}$ is commensurated inside the finite-adelic unitary group $\mathcal{U}_\tau(J;\mathbb{A}_F)$.

<!-- lean: Formalism.UG.IpIndepK -->
**Proposition (Independence of the section for the $K$-twisted pairing).** Let $k$ have characteristic zero, let $\rho_K$ be a representation of $K$ on $W$, and let $B$ be invariant under $\rho_K$. Assume the double-coset set is finite and all stabilizers $\operatorname{stabAt}_{\Gamma,K}(g)$ are finite. Then for any two sections $s,s'$ and any $f,f'\in\operatorname{AMFK}(k,\Gamma,K,\rho_K)$,
$$
\langle f,f'\rangle_{B,s}=\langle f,f'\rangle_{B,s'}.
$$

<!-- lean: Formalism.UG.HeckeActKMem -->
**Proposition (Hecke action preserves $K$-twisted automorphic forms).** Let $\rho_K$ be a representation of $K_1\times K_2$ that is trivial on the first factor, i.e. $\rho_K(k,1)=1$ for all $k\in K_1$. If $K_1$ is commensurated, then for every $f\in\mathcal{H}(k,K_1)$ and every $\varphi\in\operatorname{AMFK}(k,\Gamma,K_1\times K_2,\rho_K)$, the function $f\star_K\varphi$ again lies in $\operatorname{AMFK}(k,\Gamma,K_1\times K_2,\rho_K)$.

<!-- lean: Formalism.UG.HeckeActKMul -->
**Proposition (Compatibility of the product-group Hecke action with convolution).** Under the same triviality and commensuration hypotheses,
$$
(f_1*f_2)\star_K\varphi=f_1\star_K(f_2\star_K\varphi)
$$
for all $f_1,f_2\in\mathcal{H}(k,K_1)$ and $\varphi\in\operatorname{AMFK}(k,\Gamma,K_1\times K_2,\rho_K)$.

<!-- lean: Formalism.UG.HeckeActKOne -->
**Proposition (The product-group Hecke unit acts by the identity).** Under the same triviality hypothesis, for every $\varphi\in\operatorname{AMFK}(k,\Gamma,K_1\times K_2,\rho_K)$,
$$
\mathbf{1}_{K_1}\star_K\varphi=\varphi.
$$

<!-- lean: Formalism.UG.TjEq -->
**Proposition (Theta functions as double-coset indicators).** If $d\in\operatorname{GL}_n(L)$ has matrix equal to $\operatorname{diagJ}(n,\varpi,j)$, then
$$
T_j=\mathbf{1}_{\operatorname{GL}_n(O)\,d\,\operatorname{GL}_n(O)}.
$$

<!-- lean: Formalism.UG.TjIndep -->
**Proposition (Independence of the theta function under unit scaling).** If $u\in O$, $u^{-1}\in O$, and $u\neq 0$, then
$$
T_j(\varpi)=T_j(u\varpi).
$$

<!-- lean: Formalism.UG.SigConj -->
**Proposition (Conjugation of the signature form).** Let $n$ be a finite index set, let $e:n\to I_{p,q}$ be a bijection, and suppose $P\in\operatorname{GL}_{p+q}(\mathbb{C})$ satisfies
$$
P^{\mathrm{cT},\overline{\phantom{x}}}\,
J^{(e)}\,
P
=
J_{p,q}.
$$
Then for every $g\in\operatorname{GL}_{p+q}(\mathbb{C})$,
$$
g\in U_{\overline{\phantom{x}}}(J^{(e)})
\iff
P^{-1}gP\in U_{p,q}.
$$

<!-- lean: Formalism.UG.SigExists -->
**Proposition (Existence of a signature).** For every finite index set $n$ and every Hermitian complex $n\times n$ matrix $J$ with unit determinant, there exist $p,q\in\mathbb{N}$ such that $J$ has signature $(p,q)$.

<!-- lean: Formalism.UG.SigUnique -->
**Proposition (Uniqueness of the signature).** Let $n$ be a finite index set. If $J$ has signature $(p,q)$ and also signature $(p',q')$, then $p=p'$ and $q=q'$.

<!-- lean: Formalism.UG.NeatDecomp -->
**Proposition (Decomposition for neat pairs).** Assume $\Gamma,K$ are neat and $s$ is a section of the double-coset projection. Then there is a $k$-linear equivalence
$$
\operatorname{AMF}(k,\Gamma,K,\rho)
\simeq
\prod_{c\in\Gamma\backslash G/K} W,
$$
sending $f$ to the family $c\mapsto f(s(c))$.
