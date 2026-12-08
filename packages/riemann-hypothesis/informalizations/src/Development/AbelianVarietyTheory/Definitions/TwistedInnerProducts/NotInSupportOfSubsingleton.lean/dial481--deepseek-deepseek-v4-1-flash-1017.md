---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/NotInSupportOfSubsingleton.lean"
declarations: ["GlobalTheory.SmGL.Model.inSupport_detRep_iff", "GlobalTheory.SmGL.Model.inSupport_one_iff", "GlobalTheory.SmGL.Model.not_inSupport_zero", "GlobalTheory.SmGL.Model.not_inSupport_of_subsingleton", "GlobalTheory.SmGL.Model.jhMult_ofChar_ne", "GlobalTheory.SmGL.Model.completion", "GlobalTheory.SmGL.Model.isCuspSupport_detRep", "GlobalTheory.SmGL.Model.hasSatake_one_unique"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "116713da672c195bea8c6437b07861e8a2dfcbb717911d29a56a98ebc3f98514", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 7, "verified": 8, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.SmGL.Model`. It uses names from `GlobalTheory.PRep`, `GlobalTheory.SplitWeil`, `ValuativeRel`, and `Matrix`. All definitions in the module are noncomputable.

Throughout, the following data are fixed. All types are taken in Lean’s `Type` as written; no declaration imposes a higher-universe restriction.

- A type $k$ with a field structure, a valuative relation, a topology, and the structure of a nonarchimedean local field.
- A type $\alpha$ with a finite type structure and a linear order.
- A type $n$ with a finite type structure and decidable equality.
- A family $m : \alpha \to \mathrm{Type}$ such that for every $a : \alpha$, the type $m(a)$ is finite and has decidable equality.
- Complex vector spaces $V$ and $W$.

We write $GL_n(k)$ for the general linear group of $n$ over $k$, and $GL(m_a,k)$ for the general linear group of the block $m(a)$. The Levi subgroup $Levi(k,m)$ is the product over $a : \alpha$ of $GL(m_a,k)$. The notation used below includes $\operatorname{parInd}$, $\operatorname{jac}$, $\operatorname{unipRad}$, $\operatorname{detRep}$, $\operatorname{modulus}$, $\operatorname{leviTorus}$, $\operatorname{diagT}$, $\operatorname{absPow}$, and $\operatorname{InSupport}$, as provided by the surrounding development.

## D1. `GlobalTheory.SmGL.Model.evalOne`

Let $e$ be an equivalence from the sigma type $\sum_{a:\alpha} m(a)$ to $n$. Let $\pi$ be a complex representation of $GL_n(k)$ on $V$, and let $\rho$ be a complex representation of $Levi(k,m)$ on $W$. The definition takes an intertwining map

$$
f : \pi \longrightarrow \operatorname{parInd}(e,\rho)
$$

and returns an intertwining map

$$
\operatorname{evalOne}(e,f) : \operatorname{jac}(e,\pi) \longrightarrow \rho .
$$

The parameter $e$ is explicit; $\pi$ and $\rho$ are implicit; $f$ is explicit.

On the quotient defining $\operatorname{jac}(e,\pi)$, namely the quotient of $V$ by the twisted kernel of $\pi$ with respect to $\operatorname{unipRad}(k,e)$ and the trivial character, the underlying linear map sends the class of $v : V$ to the value of $f(v)$ at the identity element of $GL_n(k)$:

$$
[v] \longmapsto (f v)(1).
$$

This is well defined because the twisted kernel is spanned by elements of the form $\pi(u)v-v$ with $u\in \operatorname{unipRad}(k,e)$, and the parabolic induction law together with the fact that the Levi projection is trivial on the unipotent radical makes the value at the identity vanish on such differences. The resulting map is intertwining for the Levi action: for $g : Levi(k,m)$,

$$
\operatorname{evalOne}(e,f)\bigl(\operatorname{jac}(e,\pi)(g)[v]\bigr)
=
\rho(g)\bigl(\operatorname{evalOne}(e,f)[v]\bigr).
$$

This follows from the parabolic induction law applied to the parabolic element $\operatorname{leviEmb}(g)$, together with the identity $\operatorname{leviProj}(\operatorname{leviEmb}(g))=g$ and the normalization by $\operatorname{deltaHalf}$.

## D2. `GlobalTheory.SmGL.Model.evalOne_bijective`

Let $e$ be an equivalence as above, let $\pi$ be a complex representation of $GL_n(k)$ on $V$, assume $\pi$ is smooth, and let $\rho$ be a complex representation of $Levi(k,m)$ on $W$. Then

$$
\operatorname{evalOne}(e) :
\operatorname{IntertwiningMap}\bigl(\pi,\operatorname{parInd}(e,\rho)\bigr)
\longrightarrow
\operatorname{IntertwiningMap}\bigl(\operatorname{jac}(e,\pi),\rho\bigr)
$$

is bijective. The parameter $e$ is explicit; $\pi$ is implicit; the smoothness hypothesis on $\pi$ is explicit; $\rho$ is explicit. No smoothness assumption is made on $\rho$.

For injectivity, one uses the intertwining property of $f$ and the formula for the action of the parabolic induction: for every $v : V$ and $x : GL_n(k)$,

$$
(f v)(x) = \operatorname{evalOne}(e,f)\bigl([\pi(x)v]\bigr).
$$

Thus two maps with the same $\operatorname{evalOne}$ agree at every point.

For surjectivity, given an intertwining map

$$
\varphi : \operatorname{jac}(e,\pi) \longrightarrow \rho,
$$

define, for $v : V$ and $x : GL_n(k)$,

$$
(f v)(x) = \varphi\bigl([\pi(x)v]\bigr).
$$

The smoothness of $\pi$ shows that $f(v)$ lies in the smooth part of the induced space. The induction condition for $f(v)$ is checked using the parabolic decomposition of an element of the parabolic subgroup as a Levi part times a unipotent radical part, the quotient relation in the Jacquet module, and the intertwining property of $\varphi$. Finally, $\operatorname{evalOne}(e,f)$ agrees with $\varphi$ on all cosets.

## D3. `GlobalTheory.SmGL.Model.scalar_of_isSubquotient`

Let $G$ be a group, let $\sigma$ be a complex representation of $G$ on $W$, and let $\rho$ be a complex representation of $G$ on $V$. Assume that $\sigma$ is a subquotient of $\rho$. Let $g : G$ and $c : \mathbb{C}$. If

$$
\rho(g)v = c\cdot v
$$

for every $v : V$, then

$$
\sigma(g)w = c\cdot w
$$

for every $w : W$. The subquotient hypothesis is explicit; $g$ and $c$ are implicit; the scalar hypothesis is explicit; $w$ is explicit.

The proof uses the definition of subquotient: there is a subrepresentation $S$ of $\rho$ and a surjective intertwining map $f : S \to \sigma$. Given $w : W$, choose $v\in S$ with $f(v)=w$. Then

$$
\sigma(g)w = f(\rho(g)v) = f(c v) = c f(v) = c w.
$$

## D4. `GlobalTheory.SmGL.Model.nontrivial_of_isIrreducible`

Let $G$ be a group and let $\sigma$ be a complex representation of $G$ on $W$. If $\sigma$ is irreducible, then the underlying type $W$ is nontrivial. The irreducibility hypothesis is explicit; $G$ and $\sigma$ are implicit.

The proof argues by contradiction. If $W$ were a subsingleton, then every subrepresentation of $\sigma$ would have subsingleton underlying module. In particular, the bottom and top subrepresentations would have the same underlying submodule and hence would be equal, contradicting the irreducibility condition that the bottom and top subrepresentations are distinct.

## D5. `GlobalTheory.SmGL.Model.jac_detRep`

Let $e$ be an equivalence as above, let $\chi$ be a multiplicative character of $k^\times$ with values in $\mathbb{C}^\times$, let $g$ belong to $Levi(k,m)$, and let $x$ belong to the Jacquet module of $\operatorname{detRep}(n,\chi)$ with respect to $\operatorname{unipRad}(k,e)$. Then

$$
\operatorname{jac}(e,\operatorname{detRep}(n,\chi))(g)(x)
=
\bigl(\operatorname{detLevi}(e,\chi)(g)\bigr)\cdot x.
$$

All four parameters $e$, $\chi$, $g$, and $x$ are explicit.

The proof chooses a representative $v$ of the quotient element $x$ and applies the formula for the normalized Jacquet action:

$$
\operatorname{jac}(e,\pi)(g)[v]
=
\delta(g)^{-1}\cdot [\pi(\operatorname{leviEmb}(g))v].
$$

For the determinant representation, the action of the Levi embedding is through the determinant character. Combining this with the normalization by $\operatorname{deltaHalf}$ gives exactly the scalar $\operatorname{detLevi}(e,\chi)(g)$.

## D6. `GlobalTheory.SmGL.Model.inSupport_detRep_iff`

Let $N$ be a natural number and let $\chi,\psi$ be multiplicative characters of $k^\times$ with values in $\mathbb{C}^\times$. Then

$$
\operatorname{InSupport}\bigl(\operatorname{detRep}(\operatorname{Fin} N,\chi),\psi\bigr)
$$

holds if and only if there exists $i : \operatorname{Fin} N$ such that

$$
\psi
=
\chi \cdot \operatorname{absPow}\left(k,\ ((i:\mathbb{N}):\mathbb{C}) - \frac{N-1}{2}\right).
$$

The number $N$ is implicit; $\chi$ and $\psi$ are explicit. The multiplication is multiplication of multiplicative characters.

For the forward direction, one unfolds the definition of $\operatorname{InSupport}$. This gives a partition $d$, an embedding $e$, a block $a$ with $d(a)=1$, and an irreducible representation $\sigma$ on some $Y$ which is a subquotient of $\operatorname{jac}(e,\operatorname{detRep}(\operatorname{Fin} N,\chi))$ and whose action on the block $a$ is through $\psi$. Since $\sigma$ is irreducible, $Y$ is nontrivial by D4, so one may choose a nonzero $y\in Y$. Taking $g$ to be the scalar $x$ on the block $a$, D5 and D3 show that $\sigma$ acts on $y$ by the scalar $\operatorname{detLevi}(e,\chi)$ evaluated at that block scalar. On the other hand, the support hypothesis says it acts by $\psi(x)$. Hence

$$
\psi(x) = \operatorname{detLevi}(e,\chi)(\text{block scalar }x).
$$

Using the formula for $\operatorname{detLevi}$, the right-hand side equals

$$
\chi(x)\cdot
\operatorname{absPow}\left(k,\ -\frac{\operatorname{modExp}(m,a)}{2}\right)(x).
$$

Writing $i = \sum_{b<a} d(b)$ and using $\sum_b d(b)=N$, one computes that this exponent is $i-(N-1)/2$. Thus $\psi$ has the stated form.

For the reverse direction, if $\psi$ has the stated form, the result follows immediately from the reference theorem `GlobalTheory.SmGL.inSupport_detRep`, which gives $\operatorname{InSupport}$ for $\operatorname{detRep}(\operatorname{Fin} N,\chi)$ and the character $\chi\cdot \operatorname{absPow}(k,i-(N-1)/2)$ for every $i:\operatorname{Fin} N$.

## D7. `GlobalTheory.SmGL.Model.inSupport_one_iff`

Let $\chi,\psi$ be multiplicative characters of $k^\times$ with values in $\mathbb{C}^\times$. Then

$$
\operatorname{InSupport}\bigl(\operatorname{detRep}(\operatorname{Fin} 1,\chi),\psi\bigr)
\iff
\psi = \chi.
$$

Both $\chi$ and $\psi$ are explicit.

This is D6 with $N=1$. The only index is $i=0$, and the exponent is $0-(1-1)/2=0$. Since $\operatorname{absPow}(k,0)$ is the trivial character, the condition becomes $\psi=\chi$.

## D8. `GlobalTheory.SmGL.Model.not_inSupport_zero`

Let $\pi$ be a complex representation of $GL_0(k)$ on $V$, and let $\psi$ be a multiplicative character of $k^\times$ with values in $\mathbb{C}^\times$. Then

$$
\neg\,\operatorname{InSupport}(\pi,\psi).
$$

Both $\pi$ and $\psi$ are explicit.

The proof supposes $\operatorname{InSupport}(\pi,\psi)$. Its data include a block $a$ with $d(a)=1$, so $\operatorname{Fin}(d(a))$ is nonempty, and an equivalence from the sigma type $\sum_a \operatorname{Fin}(d(a))$ to $\operatorname{Fin} 0$. Evaluating this equivalence at an element of $\operatorname{Fin}(d(a))$ gives an element of the empty type $\operatorname{Fin} 0$, which is impossible.

## D9. `GlobalTheory.SmGL.Model.not_inSupport_of_subsingleton`

Assume $V$ is a subsingleton. Let $\pi$ be a complex representation of $GL_n(k)$ on $V$, and let $\psi$ be a multiplicative character of $k^\times$ with values in $\mathbb{C}^\times$. Then

$$
\neg\,\operatorname{InSupport}(\pi,\psi).
$$

The subsingleton instance on $V$ is implicit; $\pi$ and $\psi$ are explicit.

The proof supposes $\operatorname{InSupport}(\pi,\psi)$. It obtains an irreducible representation $\sigma$ on some $Y$ which is a subquotient of the Jacquet module of $\pi$ with respect to $\operatorname{unipRad}(k,e)$. Since $V$ is a subsingleton, the Jacquet quotient is also a subsingleton. A subquotient of a subsingleton is a subsingleton, so the surjective map onto $Y$ makes $Y$ a subsingleton. But D4 says that an irreducible representation has nontrivial underlying space, contradiction.

## D10. `GlobalTheory.SmGL.Model.jhMult_ofChar_ne`

Let $G$ be a group and let $\chi,\psi$ be multiplicative characters of $G$ with values in $\mathbb{C}^\times$. If $\chi\neq\psi$, then

$$
\operatorname{jhMult}(\operatorname{ofChar}\chi,\operatorname{ofChar}\psi)=0.
$$

The inequality hypothesis is explicit; $G$, $\chi$, and $\psi$ are implicit. The multiplicity $\operatorname{jhMult}$ is valued in $\mathbb{N}_\infty$.

The proof shows that no positive number of occurrences is possible. If $\operatorname{OccursTimes}$ held with a positive number of occurrences, then there would be a subquotient of $\operatorname{ofChar}\psi$ equivalent to $\operatorname{ofChar}\chi$. Choose a quotient representative $x$ and an element mapping to $1$ under the equivalence. Since the subquotient of $\operatorname{ofChar}\psi$ acts on cosets by the scalar $\psi(g)$, while the equivalent representation $\operatorname{ofChar}\chi$ acts by $\chi(g)$, the intertwining equivalence forces $\chi(g)=\psi(g)$ for every $g$. This contradicts $\chi\neq\psi$. Hence the supremum defining $\operatorname{jhMult}$ is zero.

## D11. `GlobalTheory.SmGL.Model.modulus_two`

Let $\varpi$ be an element of the ring of integers of $k$, let $x$ be a unit of $k$, assume $\varpi$ is irreducible, and assume that the underlying field element of $x$ equals $\varpi$. Then

$$
\operatorname{modulus}\left(k,\ (\lambda \_ : \operatorname{Fin}2,\ \operatorname{Unit}),\
\operatorname{leviTorus}(k,\operatorname{Fin}2)(x,1)\right)
=
(\operatorname{resCard} k : \mathbb{R})^{-1}.
$$

All parameters $\varpi$, $x$, the irreducibility hypothesis, and the equality hypothesis are explicit. Here $(x,1)$ denotes the function on $\operatorname{Fin}2$ with value $x$ at $0$ and value $1$ at $1$.

The proof uses the formula for the modulus on a torus. For the two-block torus $(x,1)$, the product formula reduces to the single factor

$$
\operatorname{nabs}(k,x/1) = \operatorname{nabs}(k,x).
$$

The reference theorem `GlobalTheory.SplitWeil.nabs_properties` gives, for an irreducible element $\varpi$ and a unit $x$ whose underlying field element is $\varpi$,

$$
\operatorname{nabs}(k,x) = (\operatorname{resCard} k)^{-1}.
$$

Thus the modulus is the reciprocal of $\operatorname{resCard} k$.

## D12. `GlobalTheory.SmGL.Model.completion`

Let $F$ be a number field, and let $v$ be a height-one spectrum of the ring of integers of $F$. Locally install the valuative relation and the nonarchimedean local field structure on the adic completion of $F$ at $v$. Let $\chi$ be the trivial character on the units of this completion. Then

$$
\operatorname{IsSpherical}\bigl(\operatorname{detRep}(\operatorname{Fin}2,\chi)\bigr)
$$

and

$$
\neg\,\operatorname{IsCuspidal}\bigl(\operatorname{detRep}(\operatorname{Fin}2,\chi)\bigr).
$$

The field $F$ and the spectrum $v$ are explicit.

The proof applies the sphericalness criterion for determinant representations to the trivial character, which is unramified, and applies the theorem that the two-dimensional determinant representation is not cuspidal.

## D13. `GlobalTheory.SmGL.Model.not_inSupport_of_isCuspidal`

Assume $n$ is nontrivial. Let $\pi$ be a complex representation of $GL_n(k)$ on $V$, assume $\pi$ is cuspidal, and let $\psi$ be a multiplicative character of $k^\times$ with values in $\mathbb{C}^\times$. Then

$$
\neg\,\operatorname{InSupport}(\pi,\psi).
$$

The nontriviality of $n$ is implicit; $\pi$ is implicit; the cuspidality hypothesis and $\psi$ are explicit.

The proof supposes $\operatorname{InSupport}(\pi,\psi)$. From the support data one has a block $a$ with $d(a)=1$ and an embedding $e$. Since $n$ is nontrivial, one can choose an index different from the image of the unique element of that block. Writing that index as $e\langle b,j\rangle$ and comparing $a$ with $b$, one obtains indices $i,j$ with $\operatorname{blk}(e,i)<\operatorname{blk}(e,j)$. For such a pair, the transvection matrix $I+E_{ij}$ has determinant $1$, lies in the parabolic subgroup, and in fact lies in $\operatorname{unipRad}(k,e)$. If $\operatorname{unipRad}(k,e)$ were the bottom subgroup, this transvection would have to be the identity, contradicting its nonzero off-diagonal entry. Hence $\operatorname{unipRad}(k,e)\neq \bot$.

The cuspidality of $\pi$ now says that the Jacquet module of $\pi$ with respect to $\operatorname{unipRad}(k,e)$ is a subsingleton. But the support data give an irreducible representation on some $Y$ as a subquotient of this Jacquet module. A subquotient of a subsingleton is a subsingleton, so $Y$ is a subsingleton, contradicting D4, which says an irreducible representation has nontrivial underlying space.

## D14. `GlobalTheory.SmGL.Model.isCuspSupport_detRep`

Let $N$ be a natural number and let $\chi$ be a multiplicative character of $k^\times$ with values in $\mathbb{C}^\times$. Assume $\chi$ is smooth. Then the representation

$$
\pi = \operatorname{detRep}(\operatorname{Fin}N,\chi)
$$

has cuspidal support described by the constant partition

$$
d : \operatorname{Fin}N \to \mathbb{N},\qquad d(i)=1,
$$

and by the sequence of characters

$$
\sigma_i
=
\operatorname{detRep}\left(\operatorname{Fin}1,\ 
\chi \cdot \operatorname{absPow}\left(k,\ ((i:\mathbb{N}):\mathbb{C}) - \frac{N-1}{2}\right)
\right),
\qquad i : \operatorname{Fin}N.
$$

More precisely,

$$
\operatorname{IsCuspSupport}
\bigl(\operatorname{detRep}(\operatorname{Fin}N,\chi),\ d,\ \sigma\bigr).
$$

The number $N$ and the character $\chi$ are implicit; the smoothness hypothesis on $\chi$ is explicit. The underlying space of each $\sigma_i$ is $\mathbb{C}$.

The proof checks the definition of cuspidal support. First, $\operatorname{detRep}(\operatorname{Fin}N,\chi)$ is irreducible. For each $i$, the block size is $1>0$; $\sigma_i$ is irreducible, and cuspidal by the one-dimensional determinant cuspidality criterion. The smoothness needed for that criterion is that $\chi$ is smooth and $\operatorname{absPow}(k,i-(N-1)/2)$ is unramified, hence smooth, and the product of smooth characters is smooth.

For the subquotient condition, let

$$
e : \sum_{i:\operatorname{Fin}N} \operatorname{Fin}1 \longrightarrow \operatorname{Fin}N
$$

be the canonical equivalence. The theorem on subquotients of determinant parabolic inductions gives that $\operatorname{detRep}(\operatorname{Fin}N,\chi)$ is a subquotient of

$$
\operatorname{parInd}\bigl(e,\operatorname{ofChar}(\operatorname{detLevi}(e,\chi))\bigr).
$$

One constructs an injective intertwining map from $\operatorname{ofChar}(\operatorname{detLevi}(e,\chi))$ to the tensor product of the $\sigma_i$, by sending $1$ to the tensor product of the constant functions $1$. The intertwining property follows from the formula for $\operatorname{detLevi}$ and the formula for $\operatorname{modExp}$ on blocks of size $1$; for the constant partition into blocks of size $1$, $\operatorname{modExp}$ is $N-1-2i$, so the normalization matches the characters $\chi\cdot \operatorname{absPow}(k,i-(N-1)/2)$. Applying parabolic induction to this injective map, and using the subquotient transitivity and injectivity criteria, gives the required subquotient of the product representation.

## D15. `GlobalTheory.SmGL.Model.hasSatake_one_unique`

Let $\pi$ be a complex representation of $GL_1(k)$ on $V$, let $a,b : \operatorname{Fin}1 \to \mathbb{C}^\times$, assume $\pi$ has Satake parameter $a$, assume $\pi$ has Satake parameter $b$, and let $\varpi$ be a unit of $k$ whose valuation is the uniformizer. Then

$$
a=b.
$$

The representation $\pi$, the parameters $a,b$, and the uniformizer $\varpi$ are implicit; the two Satake hypotheses and the uniformizer hypothesis are explicit.

The proof first establishes that any Satake parameter for $\pi$ determines the action of the diagonal torus element $\operatorname{diagT}(\varpi)$: for every $v : V$,

$$
\pi(\operatorname{diagT}(\varpi))v = (a_0:\mathbb{C})\cdot v,
$$

where $a_0$ is the single component of $a$. This is obtained by applying D3 to the subquotient of the principal series given by the Satake hypothesis; on the principal series, the parabolic induction law together with the identity for the Levi projection of the Levi embedding, the fact that $\operatorname{modExp}$ for a single block is zero, and the uniformizer formula for unramified characters reduce the action to the scalar $a_0$.

The same argument with $b$ gives the same scalar action with $b_0$. Since $\pi$ is irreducible by the first Satake hypothesis, D4 gives a nonzero vector $y : V$. Applying both scalar identities to $y$ and cancelling the nonzero scalar action of $\mathbb{C}$ shows $a_0=b_0$. Extensionality on $\operatorname{Fin}1$ then gives $a=b$.
