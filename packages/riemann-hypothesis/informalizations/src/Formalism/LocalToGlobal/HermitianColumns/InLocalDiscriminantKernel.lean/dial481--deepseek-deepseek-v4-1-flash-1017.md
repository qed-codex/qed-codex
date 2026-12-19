---
module: "src/Formalism/LocalToGlobal/HermitianColumns/InLocalDiscriminantKernel.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the finite-adelic and local-adelic bookkeeping for Hermitian lattices over a CM extension $E/F$. The central result is the coordinate formula for the Hermitian form: after choosing an $E$-basis of a Hermitian space, the form is computed from the Gram matrix by the matrix Hermitian form twisted by the conjugation of $E$. The remaining declarations introduce unitary groups at the rational, local, and finite-adelic levels; integral subrings and lattices obtained by extension of scalars; dual lattices; local discriminant kernels and principal congruence conditions; and several data structures tying lattices, local subgroups, class sets, and determinant conditions together. Apart from the coordinate formula, these declarations are definitions and structures; they do not assert existence of the data they describe.

Throughout, $F$ and $E$ are number fields, $\mathcal O_F$ and $\mathcal O_E$ are their rings of integers, and $\mathbb A_F$ denotes the finite adele ring of $F$. A CM datum for $E/F$ includes a conjugation $\sigma$ on $E$ over $F$, with $F$ totally real, $[E:F]=2$, and the fixed field of $\sigma$ equal to $F$. For a height-one prime $v$ of $\mathcal O_F$, write $F_v$ for the corresponding completion, $E_v=E\otimes_F F_v$, and $\operatorname{incl}_v:E\to E_v$ for the natural inclusion $x\mapsto x\otimes 1$. Let $E_{\mathbb A}=E\otimes_F\mathbb A_F$. For a commutative ring $R$, $\operatorname{GL}_n(R)$ denotes the group of invertible $n\times n$ matrices over $R$, and for each height-one prime $v$ of $\mathcal O_F$, write $\operatorname{pr}_v:\operatorname{GL}_n(E_{\mathbb A})\to \operatorname{GL}_n(E_v)$ for the homomorphism induced entrywise by the $v$-th local projection $E\otimes_F\mathbb A_F\to E\otimes_F F_v$. If $\tau$ is a ring involution and $J$ is an $n\times n$ matrix over $R$, write
\[
\operatorname{U}(J,\tau;R)=\{g\in \operatorname{GL}_n(R): \tau(g)^{\mathsf T}Jg=J\},
\]
where $\tau(g)$ means entrywise application of $\tau$. For a lattice $\Lambda$, its stabilizer means the subgroup of matrices preserving $\Lambda$ under matrix-vector multiplication.

<!-- lean: Formalism.L2.Herm.Af -->
**Definition (Finite adele ring of a number field).** For a number field $F$, the finite adele ring $\mathbb A_F$ is the finite adele ring of $\mathcal O_F$ with coefficients in $F$.

<!-- lean: Formalism.L2.Herm.crd -->
**Definition (Coordinate equivalence of a Hermitian space).** Let $S$ be a Hermitian space over $E$ of rank $r$ with frame $b_{S,1},\dots,b_{S,r}$. The coordinate equivalence
\[
\kappa_S:V_S\longrightarrow E^r
\]
sends a vector $x=\sum_{i=1}^r x_i b_{S,i}$ to the coefficient vector $(x_1,\dots,x_r)$. It is an $E$-linear isomorphism.

<!-- lean: Formalism.L2.Herm.crdLat -->
**Definition (Coordinate image of an integral lattice).** For an $\mathcal O_E$-submodule $M\subseteq V_S$, the coordinate lattice $\kappa_S(M)\subseteq E^r$ is the image of $M$ under $\kappa_S$, regarded as an $\mathcal O_E$-module using the compatibility of the $E$- and $\mathcal O_E$-module structures on $V_S$.

<!-- lean: Formalism.L2.Herm.hT_crd -->
**Theorem 1 (Coordinate formula for the Hermitian form).** Let $\mathcal D$ be a CM datum for $E/F$, with conjugation $\sigma$. Let $S$ be a Hermitian space over $E$ with Hermitian form $H_S$, Gram matrix $G_S$, and coordinate equivalence $\kappa_S$. For all $x,y\in V_S$,
\[
H_S(x,y)=h_\sigma(G_S,\kappa_S(x),\kappa_S(y))
=\sum_{i,j}\sigma\bigl((\kappa_S x)_i\bigr)\,(G_S)_{ij}\,(\kappa_S y)_j .
\]

*Proof.* Write $x=\sum_i x_i b_{S,i}$ and $y=\sum_j y_j b_{S,j}$, where $(x_i)=\kappa_S(x)$ and $(y_j)=\kappa_S(y)$. The form $H_S$ is additive and conjugate-linear in the first variable and linear in the second, so
\[
H_S(x,y)=\sum_{i,j}\sigma(x_i)H_S(b_{S,i},b_{S,j})y_j.
\]
By definition of the Gram matrix, $H_S(b_{S,i},b_{S,j})=(G_S)_{ij}$. The right-hand side is exactly the matrix Hermitian form $h_\sigma(G_S,\kappa_S(x),\kappa_S(y))$. The only hypotheses used are the existence of the finite frame and the bilinearity of $H_S$; no completeness or local condition enters. ∎

<!-- lean: Formalism.L2.Herm.UF -->
**Definition (Rational unitary group of a Hermitian space).** For a CM datum $\mathcal D$ and Hermitian space $S$ of rank $r$, let
\[
U_S=\{g\in \operatorname{GL}_r(E): \sigma(g)^{\mathsf T}G_Sg=G_S\}.
\]
This is the subgroup of the rational points of the unitary group defined by the Gram matrix $G_S$ and the conjugation $\sigma$.

<!-- lean: Formalism.L2.Herm.Uv -->
**Definition (Local unitary group at a finite prime).** For a height-one prime $v$ of $\mathcal O_F$, let $G_{S,v}$ be the image of $G_S$ in matrices over $E_v$. The local unitary group is
\[
U_{S,v}=\{g\in \operatorname{GL}_r(E_v): \sigma_v(g)^{\mathsf T}G_{S,v}g=G_{S,v}\},
\]
where $\sigma_v$ is the conjugation extended to $E_v$.

<!-- lean: Formalism.L2.Herm.UAf -->
**Definition (Finite-adelic unitary group).** Let $G_{S,\mathbb A}$ be the image of $G_S$ in matrices over $E_{\mathbb A}$. The finite-adelic unitary group is
\[
U_{S,\mathbb A}=\{g\in \operatorname{GL}_r(E_{\mathbb A}): \sigma_{\mathbb A}(g)^{\mathsf T}G_{S,\mathbb A}g=G_{S,\mathbb A}\},
\]
where $\sigma_{\mathbb A}$ is the conjugation extended to $E_{\mathbb A}$.

<!-- lean: Formalism.L2.Herm.UFin -->
**Definition (Rational points inside the finite-adelic unitary group).** The subgroup $U_{S,\mathrm{fin}}$ of $U_{S,\mathbb A}$ is the image of the rational unitary group $U_S$ under the base-change inclusion $E\hookrightarrow E_{\mathbb A}$, viewed as a subgroup of $U_{S,\mathbb A}$.

<!-- lean: Formalism.L2.Herm.intAf -->
**Definition (Integral subring of the finite-adelic tensor product).** The subring $\mathcal I_f\subseteq E_{\mathbb A}$ is generated by the images of $\mathcal O_E$ and of the integral finite adeles $\mathbb A_{\mathcal O_F}$ under the two natural inclusions into $E\otimes_F\mathbb A_F$.

<!-- lean: Formalism.L2.Herm.hatL -->
**Definition (Global finite-adelic lattice of an integral lattice).** For an $\mathcal O_E$-submodule $\Lambda\subseteq E^n$, the lattice $\widehat\Lambda\subseteq (E_{\mathbb A})^n$ is the $\mathcal I_f$-span of the coordinatewise image of $\Lambda$ under $E\hookrightarrow E_{\mathbb A}$.

<!-- lean: Formalism.L2.Herm.locL -->
**Definition (Local lattice at a finite prime).** For a height-one prime $v$ of $\mathcal O_F$, let $\mathcal I_v\subseteq E_v$ be the subring generated by the images of $\mathcal O_E$ and of the $v$-adic integer ring $\mathcal O_{F_v}$. For an $\mathcal O_E$-submodule $\Lambda\subseteq E^n$, the local lattice $\Lambda^{\mathrm{loc}}_v\subseteq (E_v)^n$ is the $\mathcal I_v$-span of the coordinatewise image of $\Lambda$ under $E\hookrightarrow E_v$.

<!-- lean: Formalism.L2.Herm.dualL -->
**Definition (Dual lattice with respect to the Hermitian form).** For an $\mathcal O_E$-submodule $\Lambda\subseteq E^r$, define the dual set
\[
\Lambda^\vee_0=\left\{y\in E^r:\ \forall x\in\Lambda,\ h_\sigma(G_S,x,y)\in\mathcal O_E\right\},
\]
where $\mathcal O_E$ is identified with its image in $E$. The dual lattice $\Lambda^\vee$ is the $\mathcal O_E$-span of $\Lambda^\vee_0$ in $E^r$.

<!-- lean: Formalism.L2.Herm.InLocalDiscriminantKernel -->
**Definition (Local discriminant kernel).** For a height-one prime $v$ and an $\mathcal O_E$-submodule $\Lambda\subseteq E^r$, let $\mathcal U_v(\Lambda)$ be the intersection of the local unitary group $U_{S,v}$ with the stabilizer in $\operatorname{GL}_r(E_v)$ of $\Lambda^{\mathrm{loc}}_v$. An element $x\in \operatorname{GL}_r(E_v)$ lies in the local discriminant kernel for $\Lambda$ if $x\in\mathcal U_v(\Lambda)$ and, for every $y\in(\Lambda^\vee)^{\mathrm{loc}}_v$,
\[
xy-y\in \Lambda^{\mathrm{loc}}_v,
\]
where matrix-vector multiplication is used.

<!-- lean: Formalism.L2.Herm.InPrinc -->
**Definition (Principal congruence condition at a finite prime).** Let $g$ be a natural number, viewed as an element of $E_v$ via the natural map. An element $x\in \operatorname{GL}_r(E_v)$ satisfies the principal congruence condition of level $g$ for $\Lambda$ if $x\in\mathcal U_v(\Lambda)$ and, for every $y\in\Lambda^{\mathrm{loc}}_v$, there exists $z\in\Lambda^{\mathrm{loc}}_v$ such that
\[
xy-y=gz.
\]

<!-- lean: Formalism.L2.Herm.StepLevel -->
**Definition (Step-level datum with discriminant modulus).** Let $\mathcal D$ be a CM datum, let $S$ be a Hermitian space of rank $r$, let $g_0,g_1,T,f$ be natural numbers, with $g_0,g_1,T$ viewed in $\mathcal O_F$. A step-level datum consists of the following data and conditions.

1. An $\mathcal O_E$-submodule $\Lambda_b\subseteq E^r$ which is finite as an $\mathcal O_E$-module and whose $E$-span is all of $E^r$.
2. The inclusion $\Lambda_b\subseteq \Lambda_b^\vee$.
3. For every $y\in\Lambda_b^\vee$, the vector $Ty$ lies in $\Lambda_b$.
4. The relative index satisfies
\[
[\Lambda_b^\vee:\Lambda_b]=T^{2f}.
\]
5. For every height-one prime $v$ of $\mathcal O_F$, a local subgroup
\[
U_{b,v}\subseteq \operatorname{GL}_r(E_v).
\]
6. For every $v$, $U_{b,v}\subseteq \mathcal U_v(\Lambda_b)$.
7. If $v$ contains none of $g_0,g_1,T$, then $U_{b,v}=\mathcal U_v(\Lambda_b)$.
8. If $v$ contains $g_i$ for $i=0$ or $i=1$, then every element satisfying the principal congruence condition of level $g_i$ for $\Lambda_b$ lies in $U_{b,v}$.
9. If $v$ contains $T$, then membership in $U_{b,v}$ is equivalent to membership in the local discriminant kernel for $\Lambda_b$.
10. A subgroup $U_b\subseteq \operatorname{GL}_r(E_{\mathbb A})$.
11. For every $x\in \operatorname{GL}_r(E_{\mathbb A})$, $x\in U_b$ if and only if $x\in U_{S,\mathbb A}$ and, for every $v$, the local projection $\operatorname{pr}_v(x)$ lies in $U_{b,v}$.

<!-- lean: Formalism.L2.Herm.StepLevel0 -->
**Definition (Step-level datum without discriminant modulus).** Let $\mathcal D$ be a CM datum, let $S$ be a Hermitian space of rank $r$, let $g_0,g_1$ be natural numbers, and let $\Lambda_0\subseteq E^r$ be an $\mathcal O_E$-submodule. A step-level datum of level zero consists of local subgroups $V_v\subseteq \operatorname{GL}_r(E_v)$ for every height-one prime $v$, together with a subgroup $V\subseteq \operatorname{GL}_r(E_{\mathbb A})$, satisfying:

1. $V_v\subseteq \mathcal U_v(\Lambda_0)$ for every $v$.
2. If $v$ contains neither $g_0$ nor $g_1$, then $V_v=\mathcal U_v(\Lambda_0)$.
3. If $v$ contains $g_i$ for $i=0$ or $i=1$, then every element satisfying the principal congruence condition of level $g_i$ for $\Lambda_0$ lies in $V_v$.
4. For every $x\in \operatorname{GL}_r(E_{\mathbb A})$, $x\in V$ if and only if $x\in U_{S,\mathbb A}$ and $\operatorname{pr}_v(x)\in V_v$ for every $v$.

<!-- lean: Formalism.L2.Herm.ClassTie -->
**Definition (Class tie for a lattice and a global subgroup).** Let $\mathcal D$ be a CM datum, $S$ a Hermitian space of rank $r$, $\Lambda_{\mathrm{tie}}\subseteq E^r$ an $\mathcal O_E$-submodule, and $U\subseteq \operatorname{GL}_r(E_{\mathbb A})$ a subgroup. Let $\mathrm{cls}$ be a type, let $\operatorname{stab}(c)$ be a group for each $c\in\mathrm{cls}$, and let $L_c\subseteq V_S$ be an $\mathcal O_E$-submodule for each $c$. A class tie consists of:

1. A map $y:\mathrm{cls}\to U_{S,\mathbb A}$.
2. A bijection from $\mathrm{cls}$ to the double-coset class set
\[
\operatorname{ClassSet}\bigl(U_{S,\mathrm{fin}},\,U\cap U_{S,\mathbb A}\bigr)
=
U_{S,\mathrm{fin}}\backslash U_{S,\mathbb A}/(U\cap U_{S,\mathbb A})
\]
sending $c$ to the double coset of $y_c$.
3. For every $c$ and every $x\in (E_{\mathbb A})^r$,
\[
x\in \widehat{\kappa_S(L_c)}
\quad\Longleftrightarrow\quad
y_c^{-1}x\in \widehat{\Lambda_{\mathrm{tie}}}.
\]
Equivalently, $y_c$ carries the finite-adelic lattice $\widehat{\Lambda_{\mathrm{tie}}}$ onto the finite-adelic lattice $\widehat{\kappa_S(L_c)}$.
4. For each $c$, an injective group homomorphism $\operatorname{stab}(c)\to U_S$.
5. Its image consists exactly of those $\gamma\in U_S$ whose base change to $E_{\mathbb A}$ lies in the conjugate $y_c\,U\,y_c^{-1}$ of $U$.

<!-- lean: Formalism.L2.Herm.FvTie -->
**Definition (Local functional tie at a finite prime).** Let $\mathcal D$, $S$, $\Lambda_{\mathrm{fv}}\subseteq E^r$, a type $\mathrm{cls}$, maps $y:\mathrm{cls}\to U_{S,\mathbb A}$ and $L_c\subseteq V_S$, a height-one prime $w$, an additive group $k$, and functions
\[
f_c:\operatorname{dual}_S(L_c)\to k
\]
be given, where $\operatorname{dual}_S(L_c)$ is the dual lattice of $L_c$ with respect to $H_S$. A local tie at $w$ consists of an additive homomorphism
\[
f_b:\bigl(\Lambda_{\mathrm{fv}}^\vee\bigr)^{\mathrm{loc}}_w\to k
\]
such that for every $c$, every $z\in\operatorname{dual}_S(L_c)$, and every $t\in(\Lambda_{\mathrm{fv}}^\vee)^{\mathrm{loc}}_w$, if the local projection of $y_c$ applied to $t$ equals the coordinate inclusion of $\kappa_S(z)$, that is,
\[
\bigl(\operatorname{pr}_w(y_c)\bigr)t
=
\bigl(\operatorname{incl}_w(\kappa_S(z)_a)\bigr)_{a=1}^r,
\]
then $f_c(z)=f_b(t)$.

<!-- lean: Formalism.L2.Herm.IsStd -->
**Definition (Standard Hermitian space).** A Hermitian space $S$ is standard if there exists an $E$-basis $b_1,\dots,b_r$ of $V_S$ such that
\[
H_S(b_i,b_j)=\delta_{ij}
\]
for all $i,j$, and the standard lattice $L_{S,0}$ is the $\mathcal O_E$-span of this basis.

<!-- lean: Formalism.L2.Herm.unitaryOneFiniteAdeles -->
**Definition (One-dimensional finite-adelic unitary group).** For a CM datum $\mathcal D$, the subgroup $U_{\mathrm{one}}\subseteq \operatorname{GL}_1(E_{\mathbb A})$ consists of all $u$ satisfying
\[
\sigma_{\mathbb A}(u)u=1.
\]
This is the unitary group for the $1\times1$ identity matrix over the finite adeles.

<!-- lean: Formalism.L2.Herm.IntegralUnitGroup -->
**Definition (Integral unitary unit group).** The subgroup $U_{\mathrm{int}}\subseteq \operatorname{GL}_1(E_{\mathbb A})$ is the intersection of the one-dimensional finite-adelic unitary group $U_{\mathrm{one}}$ with the stabilizer of the standard integral lattice $\mathcal I_f\subseteq E_{\mathbb A}$. Thus $U_{\mathrm{int}}$ consists of unitary units preserving $\mathcal I_f$.

<!-- lean: Formalism.L2.Herm.unitaryOneRationalAdele -->
**Definition (Rational unitary element as a finite-adelic unit).** Let $\operatorname{unitary}(E)=\{z\in E:\sigma(z)z=1\}$ be the group of norm-one elements of $E$. For $z\in\operatorname{unitary}(E)$, its image in the unit group $(E_{\mathbb A})^\times$ is the base change $z\otimes1$ under the inclusion $E\hookrightarrow E_{\mathbb A}$.

<!-- lean: Formalism.L2.Herm.UstdAf -->
**Definition (Standard finite-adelic unitary group in dimension $N$).** For a natural number $N$, the subgroup $U_{\mathrm{std},N}\subseteq \operatorname{GL}_N(E_{\mathbb A})$ consists of all $g$ satisfying
\[
\sigma_{\mathbb A}(g)^{\mathsf T}g=I_N.
\]
This is the unitary group for the standard identity Gram matrix in dimension $N$ over the finite adeles.

<!-- lean: Formalism.L2.Herm.Carries -->
**Definition (A matrix carrying one lattice to another).** Let $g\in \operatorname{GL}_N(E_{\mathbb A})$, and let $L,L'\subseteq E^N$ be $\mathcal O_E$-submodules. One says that $g$ carries $L$ to $L'$ if, for every $x\in (E_{\mathbb A})^N$,
\[
x\in \widehat{L'}
\quad\Longleftrightarrow\quad
g^{-1}x\in \widehat{L}.
\]
Equivalently, $g$ maps the finite-adelic lattice $\widehat{L}$ onto $\widehat{L'}$.

<!-- lean: Formalism.L2.Herm.IsDetOf -->
**Definition (Determinant relation for a one-dimensional unitary element).** Let $\mathcal D$ be a CM datum, let $x$ be an element of the one-dimensional finite-adelic unitary group $U_{\mathrm{one}}$, and let $g\in \operatorname{GL}_N(E_{\mathbb A})$. One says that $x$ is a determinant of $g$ if the determinant of the $1\times1$ matrix $x$ equals the determinant of $g$ in $E_{\mathbb A}$.
