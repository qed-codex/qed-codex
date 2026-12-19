---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/MonodromyZeroOfWeilDeligneRepClassIff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the theory of finite-dimensional complex Weil–Deligne representations at a place of a number field, together with the isomorphism classes of such representations and the operations and invariants that descend to those classes. The central result is the monodromy-zero criterion: for a Weil–Deligne representation $X$, its isomorphism class has zero monodromy if and only if the monodromy operator $N_X$ is zero. The main construction is to quotient the finite-dimensional representations by isomorphism after putting each representation into a standard model on $\mathbb C^n$, so that dimension, direct sums, twists, tensor products, duals, characteristic polynomials, eigenvalue multisets, and the properties of being unramified, monodromy-zero, or tempered are all well defined on classes. The special representations $\mathrm{Sp}_n$ and several temperedness examples illustrate the theory.

## 1. Setting, smoothness, and inertia

Let $E$ be a number field, let $\Omega$ be a field extension of $E$, let $A$ be a valuation subring of $\Omega$, and let $w$ be a height-one prime of the ring of integers $\mathcal O_E$. Assume that $A$ lies over $w$: for every $x\in \mathcal O_E$, one has $v_A(\operatorname{alg}(x))<1$ if and only if $x\in w$. Here $v_A$ is the valuation of the valuation subring $A$ and $\operatorname{alg}:E\to \Omega$ is the structure map. Write

$$
G=\operatorname{Aut}_E(\Omega)
$$

for the group of $E$-algebra automorphisms of $\Omega$. Put

$$
q=\#(\mathcal O_E/w).
$$

This is a positive integer greater than $1$. Let $I\subseteq G$ be the inertia subgroup at $A$, consisting of those $\sigma\in G$ such that $\sigma(A)=A$ and $\sigma$ induces the identity on the residue field of $A$, and let $W\subseteq G$ be the Weil subgroup, consisting of those $\sigma\in G$ with $\sigma(A)=A$ for which there exist natural numbers $a,b\in\mathbb N$ such that $v_A((\sigma x)^{q^b}-x^{q^a})<1$ for every $x\in A$ (on the residue field of $A$, $\bar\sigma\circ\mathrm{Frob}_q^b=\mathrm{Frob}_q^a$). There is a canonical inclusion $I\to W$.

When $\Omega$ is an algebraic closure of $E$, the residue field of $A$ is algebraically closed (so $\mathrm{Frob}_q$ is an automorphism and the condition means $\bar\sigma=\mathrm{Frob}_q^{a-b}$), the integer $\deg(\sigma)=a-b\in\mathbb Z$ is uniquely determined and defines a group homomorphism $\deg:W\to\mathbb Z$, and there exists a Frobenius element $\gamma\in W$ with $\deg(\gamma)=1$; we fix such a $\gamma$. For $c\in\mathbb C^\times$, define the unramified character

$$
\psi_c:W\to \mathbb C^\times,\qquad \psi_c(\sigma)=c^{\deg\sigma}.
$$

For a real number $s$, let

$$
\eta_s=q^s\in \mathbb C^\times
$$

be the complex power of $q$. When $\Omega$ is an algebraic closure of $E$, $\psi_{\eta_s}(\sigma)=\eta_s^{\deg\sigma}$.

<!-- lean: GlobalTheory.WeilDeligne.IsSmooth -->
Let $H$ be a monoid and let $f:W\to H$ be a monoid homomorphism. The map $f$ is called smooth if the set

$$
\{\sigma\in I: f(\sigma)=1\}
$$

is open in $I$, where $f$ on $I$ means the composite $I\to W\xrightarrow{f}H$.

<!-- lean: GlobalTheory.WeilDeligne.IsSmooth.of_open -->
**Lemma (open criterion for smoothness).** Let $U\subseteq I$ be open and contain the identity. If $f(\sigma)=1$ for every $\sigma\in U$, then $f$ is smooth.

Indeed, the kernel of $f$ restricted to $I$ is a subgroup containing the open neighbourhood $U$ of the identity, hence is open. This uses the openness of $U$ and the fact that $U$ contains $1$.

<!-- lean: GlobalTheory.WeilDeligne.IsSmooth.of_le -->
**Lemma (monotonicity of smoothness).** Let $f:W\to H$ and $g:W\to H'$ be monoid homomorphisms. If $f$ is smooth and $f(\sigma)=1$ implies $g(\sigma)=1$ for every $\sigma\in W$, then $g$ is smooth.

The kernel of $g$ on $I$ contains the open kernel of $f$ on $I$, and a subgroup containing an open subgroup is open.

<!-- lean: GlobalTheory.WeilDeligne.IsSmooth.of_le₂ -->
**Lemma (two-factor monotonicity).** Let $f:W\to H$, $f':W\to H'$, and $g:W\to H''$ be monoid homomorphisms. If $f$ and $f'$ are smooth, and $f(\sigma)=1$ together with $f'(\sigma)=1$ implies $g(\sigma)=1$ for every $\sigma\in W$, then $g$ is smooth.

The intersection of the kernels of $f$ and $f'$ on $I$ is open and is contained in the kernel of $g$ on $I$.

<!-- lean: GlobalTheory.WeilDeligne.IsSmooth.of_trivial -->
**Lemma (trivial criterion).** If $f:W\to H$ is trivial on $I$, meaning $f(\sigma)=1$ for every $\sigma\in I$, then $f$ is smooth.

The kernel on $I$ is all of $I$, which is open.

<!-- lean: GlobalTheory.WeilDeligne.IsSmooth.finite_range -->
**Lemma (finite image on inertia).** Assume that $\Omega$ is an algebraic closure of $E$. If $f:W\to H$ is smooth, then the set

$$
\{f(\sigma):\sigma\in I\}
$$

is finite.

The kernel of $f$ on $I$ is open. The inertia subgroup $I$ is compact in the profinite topology; consequently every open subgroup of $I$ has finite index, because its cosets form an open cover of a compact space and admit a finite subcover. Thus the image of $I$ under $f$, isomorphic to $I$ modulo that kernel, is finite. This is where compactness of the inertia subgroup is used.

<!-- lean: GlobalTheory.WeilDeligne.isSmooth_unrChar -->
**Lemma (smoothness of unramified characters).** Assume that $\Omega$ is an algebraic closure of $E$. For every $c\in\mathbb C^\times$, the character $\psi_c$ is smooth.

On $I$ the degree is zero, so $\psi_c$ is identically $1$ on $I$. The trivial criterion applies.

## 2. Weil–Deligne representations

<!-- lean: GlobalTheory.WeilDeligne.WDRep -->
From now on assume that $\Omega$ is an algebraic closure of $E$. Let $V$ be a finite-dimensional complex vector space. A Weil–Deligne representation on $V$ is a pair $(\rho,N)$, where $\rho:W\to \operatorname{GL}_{\mathbb C}(V)$ is a representation and $N\in\operatorname{End}_{\mathbb C}(V)$, satisfying the following conditions:

1. $\rho$ is smooth.
2. For every $\sigma\in W$, the operator $\rho(\sigma)$ is semisimple.
3. The operator $N$ is nilpotent.
4. For every $\sigma\in W$,

$$
\rho(\sigma)N=q^{\deg\sigma}N\rho(\sigma),
$$

where $q$ is viewed in $\mathbb C$ and the power is an integer power.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.ρ -->
We write $X=(V_X,\rho_X,N_X)$ for such a representation, or simply $X$ when the underlying space is clear.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.N -->
The operator $N_X$ is the monodromy operator.

The defining conditions give the following immediate consequences.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.smooth -->
The representation $\rho_X$ is smooth.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.semisimple -->
Each $\rho_X(\sigma)$ is semisimple.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.nilpotent -->
The monodromy $N_X$ is nilpotent.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.comm -->
The commutation identity holds at the level of operators:

$$
\rho_X(\sigma)N_X=q^{\deg\sigma}N_X\rho_X(\sigma).
$$

<!-- lean: GlobalTheory.WeilDeligne.WDRep.comm_apply -->
Pointwise, for every $v\in V_X$,

$$
\rho_X(\sigma)(N_X v)=q^{\deg\sigma}N_X(\rho_X(\sigma)v).
$$

<!-- lean: GlobalTheory.WeilDeligne.WDRep.conj_N -->
Equivalently, conjugating by $\rho_X(\sigma)$,

$$
\rho_X(\sigma)N_X\rho_X(\sigma)^{-1}=q^{\deg\sigma}N_X.
$$

The last identity follows by multiplying the commutation identity on the right by $\rho_X(\sigma)^{-1}$ and using that $\rho_X$ is a representation.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso -->
An isomorphism between Weil–Deligne representations $X$ and $Y$ is a $\mathbb C$-linear isomorphism $e:V_X\to V_Y$ such that for all $\sigma\in W$ and $v\in V_X$,

$$
e(\rho_X(\sigma)v)=\rho_Y(\sigma)(e(v)),
$$

and for all $v\in V_X$,

$$
e(N_X v)=N_Y(e(v)).
$$

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.refl -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.symm -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.trans -->
Isomorphism is reflexive, symmetric, and transitive.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.transport -->
Given a representation $X$ and a linear isomorphism $e:V_X\to V_Y$, one may transport $X$ along $e$ to a representation $Y$ on $V_Y$ by setting

$$
\rho_Y(\sigma)=e\circ \rho_X(\sigma)\circ e^{-1},\qquad
N_Y=e\circ N_X\circ e^{-1}.
$$

This is again a Weil–Deligne representation. Smoothness, semisimplicity, nilpotence, and the commutation relation are all preserved by conjugation.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.iso_transport -->
The map $e$ itself is an isomorphism from $X$ to the transported representation.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.sum -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.sum_ρ -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.sum_N -->
The direct sum $X\oplus Y$ is defined on $V_X\times V_Y$ by

$$
\rho_{X\oplus Y}(\sigma)(u,v)=(\rho_X(\sigma)u,\rho_Y(\sigma)v),
$$

and

$$
N_{X\oplus Y}(u,v)=(N_X u,N_Y v).
$$

This is a Weil–Deligne representation. Its smoothness follows from the intersection of the open kernels of $X$ and $Y$; semisimplicity is that of a direct product of semisimple operators; nilpotence follows because if $N_X^m=0$ and $N_Y^n=0$, then $N_{X\oplus Y}^{m+n}=0$; and the commutation relation is componentwise.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.sum -->
If $X\cong X'$ and $Y\cong Y'$, then $X\oplus Y\cong X'\oplus Y'$ via the product of the two isomorphisms.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.twist -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.twist_ρ -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.twist_N -->
Let $\chi:W\to\mathbb C^\times$ be a smooth character. The twist $X[\chi]$ is defined on the same vector space $V_X$ by

$$
\rho_{X[\chi]}(\sigma)=\chi(\sigma)\rho_X(\sigma),\qquad
N_{X[\chi]}=N_X.
$$

This is a Weil–Deligne representation: the smoothness of the twist follows from the smoothness of both $\chi$ and $\rho_X$; a scalar multiple of a semisimple operator is semisimple; $N_X$ remains nilpotent; and the commutation relation is preserved because the scalar $\chi(\sigma)$ commutes with all operators.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.twist -->
If $X\cong Y$, then $X[\chi]\cong Y[\chi]$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.tw -->
For a real number $s$, the unramified twist is

$$
X(s)=X[\psi_{\eta_s}],
$$

where $\eta_s=q^s\in\mathbb C^\times$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.tw_ρ -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.tw_N -->
Thus

$$
\rho_{X(s)}(\sigma)=\eta_s^{\deg\sigma}\rho_X(\sigma)
=q^{s\deg\sigma}\rho_X(\sigma),
$$

and

$$
N_{X(s)}=N_X.
$$

<!-- lean: GlobalTheory.WeilDeligne.WDRep.tensor -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.tensor_ρ -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.tensor_N -->
The tensor product $X\otimes Y$ is defined on $V_X\otimes_{\mathbb C}V_Y$ by

$$
\rho_{X\otimes Y}(\sigma)=\rho_X(\sigma)\otimes \rho_Y(\sigma),
$$

and

$$
N_{X\otimes Y}=N_X\otimes 1+1\otimes N_Y.
$$

On elementary tensors,

$$
\rho_{X\otimes Y}(\sigma)(u\otimes v)=\rho_X(\sigma)u\otimes \rho_Y(\sigma)v,
$$

and

$$
N_{X\otimes Y}(u\otimes v)=N_X u\otimes v+u\otimes N_Y v.
$$

This is a Weil–Deligne representation. Smoothness again comes from the intersection of the two open kernels. Semisimplicity follows because the tensor product of semisimple operators is semisimple. The two summands $N_X\otimes 1$ and $1\otimes N_Y$ commute and are nilpotent, so their sum is nilpotent. The commutation relation is checked on elementary tensors using the commutation relations for $X$ and $Y$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.tensor -->
If $X\cong X'$ and $Y\cong Y'$, then $X\otimes Y\cong X'\otimes Y'$ via the tensor product of the two linear isomorphisms.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.dual -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.dual_ρ -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.dual_N -->
The dual $X^*$ is defined on the complex dual $V_X^*$ by

$$
\rho_{X^*}(\sigma)=\rho_X(\sigma^{-1})^{\mathsf T},
$$

where the superscript denotes the transpose dual map, and

$$
N_{X^*}=-N_X^{\mathsf T}.
$$

This is a Weil–Deligne representation. Smoothness follows because the kernel of $\rho_X$ on inertia is stable under inversion. Semisimplicity of $\rho_X(\sigma^{-1})^{\mathsf T}$ follows from that of $\rho_X(\sigma^{-1})$. The negative transpose of a nilpotent operator is nilpotent. The commutation relation follows from the conjugate form of the commutation relation for $X$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.dual -->
If $X\cong Y$, then $X^*\cong Y^*$ by taking the dual linear isomorphism.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.ofChars -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.ofChars_ρ -->
Let $J$ be a finite set, and let $\chi_j:W\to\mathbb C^\times$ for $j\in J$ be smooth characters. The diagonal character representation is defined on the space of functions $J\to\mathbb C$ by

$$
(\rho(\sigma)v)_j=\chi_j(\sigma)v_j,
$$

and $N=0$. This is a Weil–Deligne representation. Its smoothness follows from the finite intersection of the open kernels of the $\chi_j$. Each $\rho(\sigma)$ is diagonal, hence semisimple. The operator $N=0$ is nilpotent, and the commutation relation is trivial.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.ofChars_N -->
Its monodromy operator is zero.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.diag -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.diag_ρ -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.diag_N -->
For a finite set $J$ and units $c_j\in\mathbb C^\times$, the diagonal representation with entries $c_j$ is the above construction with $\chi_j=\psi_{c_j}$. Thus

$$
(\rho(\sigma)v)_j=c_j^{\deg\sigma}v_j,
$$

and $N=0$. This representation is unramified: $N=0$, and on the inertia subgroup the degree is zero, so $\rho(\sigma)=1$ for every $\sigma\in I$.

Let $n$ be a natural number. The shift operator $S_n$ on $\mathbb C^n$ is defined by

$$
(S_n v)_0=0,\qquad (S_n v)_i=v_{i-1}\quad (i\ge 1).
$$

It is nilpotent.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.sp -->
The special representation $\mathrm{Sp}_n$ is defined on $\mathbb C^n$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.spEig -->
For $i=0,\dots,n-1$, set

$$
\operatorname{spEig}_i=q^{\,i-(n-1)/2}\in\mathbb C^\times.
$$

<!-- lean: GlobalTheory.WeilDeligne.WDRep.sp_ρ -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.sp_N -->
Then

$$
(\rho_{\mathrm{Sp}_n}(\sigma)v)_i
=\operatorname{spEig}_i^{\deg\sigma}v_i,
$$

and

$$
N_{\mathrm{Sp}_n}=S_n.
$$

This is a Weil–Deligne representation. Smoothness and semisimplicity are those of the diagonal representation; $S_n$ is nilpotent; and the commutation relation follows from the identity

$$
\operatorname{spEig}_i=q\,\operatorname{spEig}_{i-1}\qquad(i\ge 1),
$$

which makes the shift operator satisfy the required commutation with the diagonal action.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.ofMatrix -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.ofMatrix_ρ -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.ofMatrix_N -->
Let $J$ be a finite set. Suppose one is given a matrix representation $R:W\to \operatorname{GL}_J(\mathbb C)$, a matrix $M\in M_J(\mathbb C)$, and the following conditions: $R$ is smooth; each $R(\sigma)$ is semisimple as a linear operator; $M$ is nilpotent; and for every $\sigma\in W$,

$$
R(\sigma)M=q^{\deg\sigma}M R(\sigma).
$$

Then converting matrices to linear operators via the standard basis gives a Weil–Deligne representation on $\mathbb C^J$, with

$$
\rho(\sigma)=\operatorname{toLin}(R(\sigma)),\qquad
N=\operatorname{toLin}(M).
$$

<!-- lean: GlobalTheory.WeilDeligne.WDRep.toGL -->
<!-- lean: GlobalTheory.WeilDeligne.WDRep.coe_toGL -->
Conversely, from a Weil–Deligne representation on $\mathbb C^J$, taking matrices of $\rho(\sigma)$ and $N$ gives a matrix representation and a matrix satisfying the same conditions.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Mono0 -->
A Weil–Deligne representation $X$ has monodromy zero if $N_X=0$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Unr -->
It is unramified if $N_X=0$ and $\rho_X(\sigma)=1$ for every $\sigma\in I$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Tempered -->
It is tempered if for every $\varphi\in W$ with $\deg\varphi=1$, the pair $(\rho_X(\varphi),N_X)$ is pure of weight zero with respect to $q$.

To state purity, for an endomorphism $f$ of a finite-dimensional complex vector space and a real number $r$, define the weight space

$$
\operatorname{Abs}_r(f)
=\bigoplus_{\alpha\in\mathbb C,\ \lVert\alpha\rVert=r}\ker(f-\alpha I).
$$

Then $(\rho_X(\varphi),N_X)$ is pure with respect to $q$ if

$$
\bigoplus_{i\in\mathbb Z}\operatorname{Abs}_{q^{i/2}}(\rho_X(\varphi))
=V_X,
$$

and for every $i\ge 0$, the operator $N_X^i$ is a bijection from

$$
\operatorname{Abs}_{q^{-i/2}}(\rho_X(\varphi))
$$

onto

$$
\operatorname{Abs}_{q^{i/2}}(\rho_X(\varphi)).
$$

Thus $X$ is tempered if this holds for every $\varphi$ of degree $1$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.map_N_eigenspace -->
**Lemma.** If $\varphi\in W$ has degree $1$, and $v\in V_X$ satisfies $\rho_X(\varphi)v=\alpha v$, then

$$
\rho_X(\varphi)(N_X v)=q\alpha\,N_X v.
$$

Indeed, using the pointwise commutation relation and $\deg\varphi=1$,

$$
\rho_X(\varphi)(N_X v)
=q^{\deg\varphi}N_X(\rho_X(\varphi)v)
=q N_X(\alpha v)
=q\alpha\,N_X v.
$$

This uses the commutation relation and the hypothesis $\deg\varphi=1$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.unr_diag -->
**Lemma.** The diagonal representation with entries $c_j\in\mathbb C^\times$ is unramified.

Its monodromy is zero, and on inertia the degree is zero, so the diagonal action is trivial.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.tempered_sp -->
**Lemma.** The special representation $\mathrm{Sp}_n$ is tempered.

For $\varphi$ of degree $1$, the operator $\rho_{\mathrm{Sp}_n}(\varphi)$ is diagonal with eigenvalues $\operatorname{spEig}_i = q^{(2i-(n-1))/2}$ for $i=0,\dots,n-1$. Since $q>1$, the half-integral-power weight spaces $\operatorname{Abs}_{q^{k/2}}(\rho_{\mathrm{Sp}_n}(\varphi))$ ($k\in\mathbb Z$) exhaust $\mathbb C^n$, with the $i$-th standard basis vector spanning the weight space for $k = 2i-(n-1)$. For each $k\ge 0$: if $k<n$ and $k\equiv n-1\pmod 2$, then $i=(n-1-k)/2$ is the unique index in $\{0,\dots,n-1\}$ with $2i-(n-1)=-k$, and $i+k=(n-1+k)/2\in\{0,\dots,n-1\}$ is the unique index with $2(i+k)-(n-1)=k$, so $S_n^k$ sends the $i$-th standard basis vector to the $(i+k)$-th and hence maps $\operatorname{Abs}_{q^{-k/2}}$ bijectively onto $\operatorname{Abs}_{q^{k/2}}$; otherwise, no index satisfies $2i-(n-1)=\pm k$, so both $\operatorname{Abs}_{q^{-k/2}}$ and $\operatorname{Abs}_{q^{k/2}}$ are $\{0\}$ and $S_n^k$ is trivially a bijection between them.

## 3. Isomorphism-invariant data and the quotient

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.finrank_eq -->
If $X\cong Y$, then $\dim_{\mathbb C}V_X=\dim_{\mathbb C}V_Y$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.charpoly_eq -->
If $X\cong Y$, then for every $\sigma\in W$,

$$
\operatorname{charpoly}(\rho_X(\sigma))
=\operatorname{charpoly}(\rho_Y(\sigma)),
$$

because the two operators are conjugate by the intertwining isomorphism.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.mono0 -->
If $X\cong Y$ and $N_X=0$, then $N_Y=0$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.ρ_eq_one -->
If $X\cong Y$ and $\rho_X(\sigma)=1$, then $\rho_Y(\sigma)=1$.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.unr -->
Consequently, if $X\cong Y$ and $X$ is unramified, then $Y$ is unramified.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Iso.tempered -->
If $X\cong Y$ and $X$ is tempered, then $Y$ is tempered: the intertwining isomorphism carries the weight spaces of $\rho_X(\varphi)$ to those of $\rho_Y(\varphi)$ and commutes with the monodromy operators, so the purity bijections are preserved.

<!-- lean: GlobalTheory.WeilDeligne.WD -->
Let $\mathcal K$ be the quotient of the set of pairs $(n,X)$, where $n$ is a natural number and $X$ is a Weil–Deligne representation on $\mathbb C^n$, by the relation $(n,X)\sim(m,Y)$ if and only if $X\cong Y$.

<!-- lean: GlobalTheory.WeilDeligne.isoSetoid -->
Isomorphism is an equivalence relation, so this is a set of equivalence classes. The dimension is part of the data but is determined by the isomorphism class, so the relation only identifies representations of the same dimension.

<!-- lean: GlobalTheory.WeilDeligne.WD.std -->
For a Weil–Deligne representation $X$ on a finite-dimensional complex vector space $V$, choose a linear isomorphism $e:V\to\mathbb C^n$ with $n=\dim_{\mathbb C}V$, and transport $X$ along $e$ to a representation $X_{\mathrm{std}}$ on $\mathbb C^n$.

<!-- lean: GlobalTheory.WeilDeligne.WD.iso_std -->
Then $X\cong X_{\mathrm{std}}$.

<!-- lean: GlobalTheory.WeilDeligne.WD.mk -->
The class of $X$ in $\mathcal K$ is defined to be the class of the pair $(n,X_{\mathrm{std}})$. This class is denoted $\langle X\rangle$.

<!-- lean: GlobalTheory.WeilDeligne.WD.mk_eq_mk -->
For representations $X$ and $Y$, one has

$$
\langle X\rangle=\langle Y\rangle
\quad\Longleftrightarrow\quad
X\cong Y.
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.sound -->
In particular, $X\cong Y$ implies $\langle X\rangle=\langle Y\rangle$.

<!-- lean: GlobalTheory.WeilDeligne.WD.quotientMk_eq -->
For any pair $(n,X)$ with $X$ on $\mathbb C^n$, its class in $\mathcal K$ is $\langle X\rangle$.

<!-- lean: GlobalTheory.WeilDeligne.WD.exists_rep -->
Every class in $\mathcal K$ has a representative of the form $\langle X\rangle$ with $X$ on $\mathbb C^n$ for some $n$.

<!-- lean: GlobalTheory.WeilDeligne.WD.ind -->
Consequently, to prove a property of all classes, it suffices to prove it for every $\langle X\rangle$ with $X$ on $\mathbb C^n$ for all $n$.

<!-- lean: GlobalTheory.WeilDeligne.WD.exists_ofMatrix -->
Every class in $\mathcal K$ also has a matrix representative. That is, for every class $x\in\mathcal K$, there exist a natural number $n$, a matrix representation $R:W\to\operatorname{GL}_n(\mathbb C)$, a matrix $M\in M_n(\mathbb C)$, and the four conditions above, such that $x$ is the class of the Weil–Deligne representation constructed from $(R,M)$.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpDim -->
The dimension function $\ell:\mathcal K\to\mathbb N$ is defined by choosing a representative $X$ and setting

$$
\ell(\langle X\rangle)=\dim_{\mathbb C}V_X.
$$

This is well defined because isomorphic representations have the same dimension.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpDim_mk -->
Thus $\ell(\langle X\rangle)=\dim_{\mathbb C}V_X$.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpSum -->
The sum of classes is defined by

$$
\langle X\rangle\oplus\langle Y\rangle
=\langle X\oplus Y\rangle.
$$

This is well defined because $X\cong X'$ and $Y\cong Y'$ imply $X\oplus Y\cong X'\oplus Y'$.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpSum_mk -->
In particular,

$$
\langle X\rangle\oplus\langle Y\rangle
=\langle X\oplus Y\rangle.
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.lpTwist -->
For a smooth character $\chi:W\to\mathbb C^\times$, the twist of a class is

$$
\langle X\rangle[\chi]=\langle X[\chi]\rangle.
$$

This is well defined because $X\cong Y$ implies $X[\chi]\cong Y[\chi]$.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpTwist_mk -->
Thus

$$
\langle X\rangle[\chi]=\langle X[\chi]\rangle.
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.lpTw -->
<!-- lean: GlobalTheory.WeilDeligne.WD.lpTw_mk -->
For a real number $s$, the unramified twist of a class is

$$
\langle X\rangle(s)=\langle X(s)\rangle.
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.lpChar -->
The tensor product of classes is

$$
\langle X\rangle\otimes\langle Y\rangle
=\langle X\otimes Y\rangle.
$$

This is well defined because $X\cong X'$ and $Y\cong Y'$ imply $X\otimes Y\cong X'\otimes Y'$.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpChar_mk -->
Thus

$$
\langle X\rangle\otimes\langle Y\rangle
=\langle X\otimes Y\rangle.
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.lpDual -->
The dual of a class is

$$
\langle X\rangle^*=\langle X^*\rangle.
$$

This is well defined because $X\cong Y$ implies $X^*\cong Y^*$.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpDual_mk -->
Thus

$$
\langle X\rangle^*=\langle X^*\rangle.
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.lpZero -->
The zero class $\mathbf 0\in\mathcal K$ is the class of the diagonal representation with empty index set.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpOfChar -->
The one-dimensional character class $\operatorname{Ch}(\chi)\in\mathcal K$ is the class of the diagonal character representation with a single character $\chi$.

<!-- lean: GlobalTheory.WeilDeligne.WD.unitOf -->
For a complex number $z\in\mathbb C$, define $\operatorname{unitOf}(z)=1$ if $z=0$, and otherwise the unit in $\mathbb C^\times$ with value $z$.

<!-- lean: GlobalTheory.WeilDeligne.WD.coe_unitOf -->
If $z\ne 0$, then the complex value of $\operatorname{unitOf}(z)$ is $z$.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpUnr -->
For a multiset $m$ of complex numbers, let $J$ be the index set of $m$. The unramified multiset class $\operatorname{Ur}(m)\in\mathcal K$ is the class of the diagonal representation with entries $\operatorname{unitOf}(m_j)$.

<!-- lean: GlobalTheory.WeilDeligne.WD.lpSp -->
The special class is the isomorphism class $\langle \mathrm{Sp}_n\rangle\in\mathcal K$.

<!-- lean: GlobalTheory.WeilDeligne.WD.mono0 -->
The property of having monodromy zero is defined on $\mathcal K$ by lifting $N_X=0$. It is well defined because isomorphic representations have simultaneously zero or nonzero monodromy.

<!-- lean: GlobalTheory.WeilDeligne.WD.monodromyZero_ofWeilDeligneRepClass_iff -->
For every representation $X$,

$$
\langle X\rangle \text{ has monodromy zero}
\quad\Longleftrightarrow\quad
N_X=0.
$$

This is the monodromy-zero criterion.

<!-- lean: GlobalTheory.WeilDeligne.WD.unr -->
The property of being unramified is defined on $\mathcal K$ by lifting the unramified property.

<!-- lean: GlobalTheory.WeilDeligne.WD.unr_mk -->
Thus

$$
\langle X\rangle \text{ is unramified}
\quad\Longleftrightarrow\quad
X \text{ is unramified}.
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.tempered -->
The property of being tempered is defined on $\mathcal K$ by lifting the tempered property.

<!-- lean: GlobalTheory.WeilDeligne.WD.tempered_mk -->
Thus

$$
\langle X\rangle \text{ is tempered}
\quad\Longleftrightarrow\quad
X \text{ is tempered}.
$$

## 4. Characteristic polynomials and eigenvalues

<!-- lean: GlobalTheory.WeilDeligne.WD.charPol -->
For a class $x\in\mathcal K$ and an element $\sigma\in W$, define the characteristic polynomial $P_x(\sigma;T)$ as the characteristic polynomial of $\rho_X(\sigma)$ for any representative $X$ of $x$. This is well defined because isomorphic representations have conjugate operators $\rho_X(\sigma)$ and $\rho_Y(\sigma)$, hence equal characteristic polynomials.

<!-- lean: GlobalTheory.WeilDeligne.WD.charPol_mk -->
Thus

$$
P_{\langle X\rangle}(\sigma;T)
=\operatorname{charpoly}(\rho_X(\sigma)).
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.eig -->
Let $\operatorname{Eig}_x(\sigma)$ be the multiset of roots in $\mathbb C$ of $P_x(\sigma;T)$.

<!-- lean: GlobalTheory.WeilDeligne.WD.eig_mk -->
Then

$$
\operatorname{Eig}_{\langle X\rangle}(\sigma)
$$

is the root multiset of $\operatorname{charpoly}(\rho_X(\sigma))$.

<!-- lean: GlobalTheory.WeilDeligne.WD.frobEig -->
Let

$$
F_x=\operatorname{Eig}_x(\gamma)
$$

be the Frobenius eigenvalue multiset of $x$.

<!-- lean: GlobalTheory.WeilDeligne.WD.frobEig_mk -->
Then

$$
F_{\langle X\rangle}
$$

is the root multiset of $\operatorname{charpoly}(\rho_X(\gamma))$.

<!-- lean: GlobalTheory.WeilDeligne.WD.inePol -->
For $\sigma\in G=\operatorname{Aut}_E(\Omega)$, define the inertia polynomial $Q_x(\sigma;T)$ by

$$
Q_x(\sigma;T)=
\begin{cases}
P_x(\sigma;T), & \sigma\in W,\\
1, & \sigma\notin W.
\end{cases}
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.inePol_of_mem -->
If $\sigma\in W$, then $Q_x(\sigma;T)=P_x(\sigma;T)$.

<!-- lean: GlobalTheory.WeilDeligne.WD.inePol_of_not_mem -->
If $\sigma\notin W$, then $Q_x(\sigma;T)=1$.

<!-- lean: GlobalTheory.WeilDeligne.WD.inePol_of_mem_Ine -->
If $\sigma\in I$, then $Q_x(\sigma;T)=P_x(\iota(\sigma);T)$, where $\iota:I\to W$ is the inclusion. This last statement uses the inclusion $I\subseteq W$.

<!-- lean: GlobalTheory.WeilDeligne.WD.charPol_monic -->
The polynomial $P_x(\sigma;T)$ is monic.

<!-- lean: GlobalTheory.WeilDeligne.WD.charPol_natDegree -->
It has degree $\ell(x)$.

<!-- lean: GlobalTheory.WeilDeligne.WD.charPol_eq_prod -->
Since $\mathbb C$ is algebraically closed, every monic complex polynomial splits into linear factors over $\mathbb C$; hence

$$
P_x(\sigma;T)
=\prod_{\alpha\in \operatorname{Eig}_x(\sigma)}(T-\alpha).
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.card_eig -->
The cardinality of $\operatorname{Eig}_x(\sigma)$ is $\ell(x)$, counted with multiplicity.

<!-- lean: GlobalTheory.WeilDeligne.WD.charPol_eq_of_unr -->
If $x$ is unramified and $\deg\sigma=\deg\tau$, then

$$
P_x(\sigma;T)=P_x(\tau;T).
$$

Indeed, $\sigma^{-1}\tau$ has degree $0$. In the Weil group, the kernel of the degree map is the inertia subgroup, so $\sigma^{-1}\tau\in I$. Since $x$ is unramified, $\rho_X(\sigma^{-1}\tau)=1$, hence $\rho_X(\tau)=\rho_X(\sigma)$. This uses the unramified hypothesis and the fact that degree-zero elements lie in inertia.

<!-- lean: GlobalTheory.WeilDeligne.WD.eig_eq_frobEig -->
If $x$ is unramified and $\deg\varphi=1$, then

$$
\operatorname{Eig}_x(\varphi)=F_x.
$$

This follows from the previous equality of characteristic polynomials, using $\deg\varphi=1=\deg\gamma$. This uses $\deg\gamma=1$.

<!-- lean: GlobalTheory.WeilDeligne.WD.frobEig_diag -->
For the diagonal representation with units $c_j\in\mathbb C^\times$, the Frobenius eigenvalue multiset is

$$
F=\{c_j\}_{j\in J}.
$$

Indeed, on the Frobenius element $\gamma$ the diagonal action is by $c_j^{\deg\gamma}=c_j$, so the characteristic polynomial is $\prod_j(T-c_j)$. This uses $\deg\gamma=1$.

## 5. Special representations and tempered examples

<!-- lean: GlobalTheory.WeilDeligne.WD.lpDim_lpSp -->
The special class $\mathrm{Sp}_n$ has dimension

$$
\ell(\mathrm{Sp}_n)=n.
$$

<!-- lean: GlobalTheory.WeilDeligne.WD.tempered_lpSp -->
It is tempered.

<!-- lean: GlobalTheory.WeilDeligne.WD.not_mono0_lpSp -->
If $n\ge 2$, then $\mathrm{Sp}_n$ does not have monodromy zero. Indeed, $N_{\mathrm{Sp}_n}=S_n$ is nonzero for $n\ge 2$, and the monodromy-zero criterion applies. This uses $n\ge 2$ and the nonvanishing of the shift operator.

<!-- lean: GlobalTheory.WeilDeligne.WDRep.Tempered.norm_eq_one -->
**Lemma.** Let $X$ be tempered, and suppose $N_X=0$. If $\varphi\in W$ has degree $1$, then

$$
\operatorname{Abs}_1(\rho_X(\varphi))=V_X.
$$

The purity condition gives

$$
\bigoplus_{i\in\mathbb Z}\operatorname{Abs}_{q^{i/2}}(\rho_X(\varphi))=V_X.
$$

For every integer $m>0$, the purity condition says that $N_X^m=0$ maps $\operatorname{Abs}_{q^{-m/2}}(\rho_X(\varphi))$ bijectively onto $\operatorname{Abs}_{q^{m/2}}(\rho_X(\varphi))$: injectivity forces the negative weight space $\operatorname{Abs}_{q^{-m/2}}(\rho_X(\varphi))$ to vanish, and surjectivity forces the positive weight space $\operatorname{Abs}_{q^{m/2}}(\rho_X(\varphi))$ to vanish. Hence only the weight-$0$ term $\operatorname{Abs}_1(\rho_X(\varphi))$ remains, so $\operatorname{Abs}_1(\rho_X(\varphi))=V_X$.

<!-- lean: GlobalTheory.WeilDeligne.WD.tempered_diag_iff -->
**Lemma.** For the diagonal representation with units $c_j$, it is tempered if and only if

$$
\lVert c_j\rVert=1
$$

for every $j\in J$.

If the representation is tempered, apply the previous lemma with $N=0$ and $\varphi=\gamma$, whose degree is $1$. Each basis vector lies in the weight-one part, so every $c_j$ has complex absolute value $1$. Conversely, if every $\lVert c_j\rVert=1$, then for any $\varphi$ with $\deg\varphi=1$, the diagonal operator $\rho(\varphi)$ has eigenvalues $c_j^{\deg\varphi}=c_j$, all of absolute value $1$, and $N=0$. Thus the purity condition reduces to the single weight space at $1$, which is the whole space. This uses $\deg\varphi=1$ and $q>1$.

<!-- lean: GlobalTheory.WeilDeligne.sp_two_spec -->
The special representation $\mathrm{Sp}_2$ has dimension $2$, is tempered, does not have monodromy zero, and is not unramified. The dimension, temperedness, and nonvanishing of monodromy follow from the general statements for $\mathrm{Sp}_n$ with $n=2$. If it were unramified, then its monodromy would be zero, contradiction. This uses $2\ge 2$.

<!-- lean: GlobalTheory.WeilDeligne.not_tempered_diag_spEig -->
The diagonal representation with entries $\operatorname{spEig}_0,\operatorname{spEig}_1$ for $n=2$ is not tempered. For $n=2$, these entries are $q^{-1/2}$ and $q^{1/2}$. Since $q>1$, at least one of them has complex absolute value different from $1$. By the diagonal temperedness criterion, the representation is not tempered. This uses $q>1$.
