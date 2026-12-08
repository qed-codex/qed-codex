---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/GlintPrincRelIndexNeZero.lean"
declarations: ["Formalism.UG.P.glint_finite_quotient_of_dvr", "Formalism.UG.P.GL_integral_hecke_commute"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6d736c48c87505daa978809bcc7427494efdf7fb5ba1b4a7f9c838d2ab017cf2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 3, "verified": 2, "wrong": 4}
---

# Setting

The module is in the namespace `Formalism.UG.P` and opens `Formalism.UG`. The first five declarations work in a generic setting with a field $L$ and a finite decidable index type $n$. All matrices below are $n\times n$ matrices over $L$. For a subring $O\subseteq L$, let

$$
B_O:\operatorname{GL}_n(O)\to \operatorname{GL}_n(L)
$$

be the entrywise extension along the inclusion $O\hookrightarrow L$. This is `Formalism.UG.bc` applied to $O$. Its image is the subgroup denoted `Formalism.UG.GLint n O`; write this image as $G_O$. For an ideal $I\triangleleft O$, let

$$
\operatorname{red}_I:\operatorname{GL}_n(O)\to \operatorname{GL}_n(O/I)
$$

be reduction modulo $I$. The principal congruence subgroup

$$
P_n(O,I)\subseteq \operatorname{GL}_n(L)
$$

is the image under $B_O$ of the kernel of $\operatorname{red}_I$. This is `Formalism.UG.princ O.subtype I`. A matrix is said to have entries in $O$ when it lies in the range of the entrywise map on matrices induced by $O\hookrightarrow L$.

The adic setting uses a number field $F$, its ring of integers $\mathcal O_F$, and a height-one spectrum $v$ of $\mathcal O_F$. The notation $v.\mathrm{adicCompletion}(F)$ denotes the associated completion, and $v.\mathrm{adicCompletionIntegers}(F)$ denotes its valuation subring of integral elements.

The declaration D8 is independent of the generic variables and uses an arbitrary commutative ring $R$ in `Type*`. All listed declarations are theorems; there are no definitions, structures, classes, or noncomputable definitions to describe.

## D1. `Formalism.UG.P.glint_mem_range_of_integral`

Let $L$ be a field, let $n$ be a finite decidable type, let $O\subseteq L$ be a subring, and let $U\in \operatorname{GL}_n(L)$. Assume:

1. the matrix of $U$ has all entries in $O$;
2. the matrix of $U^{-1}$ has all entries in $O$.

Then $U$ belongs to the image of $B_O$, i.e. $U\in G_O=\operatorname{GLint}_n(O)$.

Proof: choose matrices $A,B$ over $O$ whose entrywise images in matrices over $L$ are respectively $U$ and $U^{-1}$. The entrywise inclusion of matrix rings over $O$ into matrix rings over $L$ is injective. Since $U U^{-1}=1$ and $U^{-1}U=1$, injectivity gives $AB=1$ and $BA=1$ in matrices over $O$. Thus $A$ is a unit of the matrix ring, i.e. an element of $\operatorname{GL}_n(O)$, and its image under $B_O$ is $U$. Hence $U$ lies in the range of $B_O$.

## D2. `Formalism.UG.P.glint_conj_integral`

Let $L$ be a field, $n$ a finite decidable type, $O\subseteq L$ a subring, $g\in \operatorname{GL}_n(L)$, and $c\in O$. Assume:

1. the matrix $c\,g$ has entries in $O$;
2. the matrix $c\,g^{-1}$ has entries in $O$.

Let $h\in \operatorname{GL}_n(O)$, and assume that the reduction of $h$ modulo the ideal $(c^2)=$ `Ideal.span {c*c}` is the identity matrix. Then the matrix

$$
g^{-1}\,B_O(h)\,g
$$

has all entries in $O$, i.e. lies in the range of the entrywise inclusion of matrices over $O$ into matrices over $L$.

Proof: the hypothesis that $h$ reduces to the identity modulo $(c^2)$ means that every entry of $h-1$ is divisible by $c^2$ in $O$. Hence there is a matrix $E$ over $O$ such that, after embedding into $L$,

$$
B_O(h)=1+c^2 E.
$$

Then

$$
g^{-1}B_O(h)g
=1+(c g^{-1})\,E\,(c g).
$$

By the two integrality assumptions, both $c g^{-1}$ and $c g$ have entries in $O$, and $E$ also has entries in $O$. Therefore the product has entries in $O$, and adding the identity preserves this property.

## D3. `Formalism.UG.P.glint_princ_le_map_conj`

Let $L$ be a field, $n$ a finite decidable type, $O\subseteq L$ a subring, $g\in \operatorname{GL}_n(L)$, and $c\in O$. Assume again:

1. $c g$ has entries in $O$;
2. $c g^{-1}$ has entries in $O$.

Then the principal congruence subgroup modulo $(c^2)$,

$$
P_n(O,(c^2)),
$$

is contained in the conjugate by $g$ of $G_O=\operatorname{GLint}_n(O)$:

$$
P_n(O,(c^2))\le g\,G_O\,g^{-1}.
$$

Here the conjugation automorphism maps $x$ to $g x g^{-1}$.

Proof: let $k\in P_n(O,(c^2))$. By definition of the principal congruence subgroup, there is $h\in \operatorname{GL}_n(O)$ such that $k=B_O(h)$ and such that $h$ reduces to the identity modulo $(c^2)$. Apply D2 to $h$ to see that

$$
g^{-1} k g=g^{-1}B_O(h)g
$$

has entries in $O$. The inverse of this element is

$$
g^{-1}k^{-1}g=g^{-1}B_O(h^{-1})g,
$$

and $h^{-1}$ also reduces to the identity modulo $(c^2)$. Applying D2 to $h^{-1}$ shows that this inverse matrix also has entries in $O$. By D1, $g^{-1} k g\in G_O$. Therefore $k=g(g^{-1}kg)g^{-1}\in gG_Og^{-1}$.

## D4. `Formalism.UG.P.glint_princ_relIndex_ne_zero`

Let $L$ be a field, $n$ a finite decidable type, $O\subseteq L$ a subring, and let $I\triangleleft O$ be an ideal. Assume the quotient $O/I$ is finite. Then the relative index of the principal congruence subgroup $P_n(O,I)$ inside $G_O=B_O(\operatorname{GL}_n(O))$ is nonzero:

$$
[\,G_O:P_n(O,I)\,]\ne 0.
$$

In the module this is stated as

$$
(P_n(O,I)).\mathrm{relIndex}(G_O)\ne 0.
$$

A zero natural-number index is the convention for an infinite index; nonzero means finite relative index.

Proof: since $O/I$ is finite, the matrix group $\operatorname{GL}_n(O/I)$ is finite. The reduction map

$$
\operatorname{GL}_n(O)\to \operatorname{GL}_n(O/I)
$$

therefore has a kernel of finite index in $\operatorname{GL}_n(O)$. The principal congruence subgroup $P_n(O,I)$ is the image under $B_O$ of this kernel. Using standard relative-index identities for images under the map $B_O$, the relative index of $P_n(O,I)$ in $G_O$ reduces to the index in $\operatorname{GL}_n(O)$ of the join of that kernel with the kernel of $B_O$. This join contains the kernel of reduction, so it also has finite index. Hence the relative index in question is nonzero.

## D5. `Formalism.UG.P.glint_exists_denom`

Let $L$ be a field, $n$ a finite decidable type, and let $A$ be a valuation subring of $L$. For every $g\in \operatorname{GL}_n(L)$, there exists a nonzero element $c$ of the underlying subring of $A$ such that both $c g$ and $c g^{-1}$ have entries in $A$:

$$
\exists c\in A,\quad c\ne 0,\quad
(c g)\text{ has entries in }A,\quad
(c g^{-1})\text{ has entries in }A.
$$

Here $c$ is viewed as an element of $L$ when multiplying matrices over $L$.

Proof: form the finite family consisting of all entries of $g$ together with all entries of $g^{-1}$. Since $L$ is the fraction field of the valuation subring $A$, there exists a nonzero element $b$ of $A$, indeed an element of the nonzero divisors of $A$, such that $b$ times every entry of the family lies in $A$. Taking $c=b$ gives the required nonzero denominator. The two matrix integrality assertions follow entrywise.

## D6. `Formalism.UG.P.glint_exists_approx`

Let $F$ be a number field, let $\mathcal O_F$ be its ring of integers, and let $v$ be a height-one spectrum of $\mathcal O_F$. For every

$$
x\in v.\mathrm{adicCompletionIntegers}(F),
$$

there exists $r\in \mathcal O_F$ such that

$$
\operatorname{Valued}.v\!\left(x-\operatorname{algebraMap}(\mathcal O_F\to v.\mathrm{adicCompletion}(F))(r)\right)<1,
$$

where $x$ is viewed in the completion $v.\mathrm{adicCompletion}(F)$.

Proof: this is exactly the statement of the existing result `Bl.NearbyExistence.goal1`, applied to $v$ and $x$. The proof in this module invokes that result directly.

## D7. `Formalism.UG.P.glint_finite_residueField`

Let $F$ be a number field and let $v$ be a height-one spectrum of its ring of integers. Then the residue field

$$
\operatorname{ResidueField}\bigl(v.\mathrm{adicCompletionIntegers}(F)\bigr)
$$

is finite.

Proof: define a ring homomorphism from $\mathcal O_F$ to this residue field by composing the algebra map $\mathcal O_F\to v.\mathrm{adicCompletionIntegers}(F)$ with the residue map of the local ring $v.\mathrm{adicCompletionIntegers}(F)$. An element $r\in \mathcal O_F$ lying in the prime ideal $v.\mathrm{asIdeal}$ maps to $0$: its valuation is less than $1$, so its image lies in the maximal ideal of the adic completion integers, and hence has residue $0$.

The map is surjective. Given an element of the residue field, choose a lift $x$ in $v.\mathrm{adicCompletionIntegers}(F)$. By D6, choose $r\in\mathcal O_F$ with $x-r$ of valuation less than $1$. Then $x-r$ lies in the maximal ideal, so $x$ and $r$ have the same residue. Thus every residue class comes from $\mathcal O_F$.

Therefore the induced map from the quotient $\mathcal O_F/v.\mathrm{asIdeal}$ to the residue field is surjective. The quotient $\mathcal O_F/v.\mathrm{asIdeal}$ is finite because $v$ is a height-one prime of the ring of integers of a number field. Hence the residue field is finite, as a quotient of a finite set.

## D8. `Formalism.UG.P.glint_finite_quotient_of_dvr`

Let $R$ be a commutative ring in `Type*`, assumed to be a domain and a discrete valuation ring. Assume the residue field of $R$ is finite:

$$
\operatorname{Finite}\bigl(\operatorname{ResidueField}(R)\bigr).
$$

Let $I\triangleleft R$ be a nonzero ideal, i.e. $I\ne\bot$. Then the quotient $R/I$ is finite.

Proof: choose an irreducible element $\varpi$ of the discrete valuation ring $R$. Every nonzero ideal is a power of the maximal ideal; more precisely, since $I\ne\bot$, there exists $m$ such that

$$
I=( \varpi^m)=(\mathrm{maximalIdeal}(R))^m.
$$

It remains to show that $R/(\varpi^k)$ is finite for every $k$. This is proved by induction on $k$. The case $k=0$ is the quotient by the unit ideal, which is the zero ring and is finite. For the induction step, one uses the canonical quotient relation between $R/(\varpi^{k+1})$, $R/(\varpi^k)$, and the successive quotient

$$
(\varpi^k)/(\varpi^{k+1}).
$$

This successive quotient is identified with the residue field $R/(\varpi)$ by the standard power-quotient equivalences. Since the residue field is finite by hypothesis and the earlier quotient $R/(\varpi^k)$ is finite by induction, the larger quotient $R/(\varpi^{k+1})$ is finite. Thus $R/I$ is finite for $I=(\varpi^m)$.

## D9. `Formalism.UG.P.GL_integral_hecke_commute`

This theorem proves the proposition `Formalism.UG.GLintComm`. Unfolded, the statement is: for every number field $F$, every height-one spectrum $v$ of its ring of integers, and every natural number $n$, the subgroup

$$
G=\operatorname{GLint}_{\operatorname{Fin} n}\!\left((v.\mathrm{adicCompletionIntegers}(F)).\mathrm{toSubring}\right)
$$

of $\operatorname{GL}_n(v.\mathrm{adicCompletion}(F))$ is commensurated. In the form used by the proof, for every $g\in \operatorname{GL}_n(v.\mathrm{adicCompletion}(F))$, the conjugate $gGg^{-1}$ has nonzero relative index in $G$.

Proof: fix $F$, $v$, $n$, and an arbitrary $g$. Apply D5 to the valuation subring $A=v.\mathrm{adicCompletionIntegers}(F)$ and to $g$. This gives a nonzero $c$ in the underlying subring of $A$ such that both $c g$ and $c g^{-1}$ have entries in $A$.

Apply D3 to this $A$, $g$, and $c$. It gives

$$
P_n(A,(c^2))\le gGg^{-1}.
$$

Since $c\ne0$, the ideal $(c^2)$ is nonzero. By D7, the residue field of $A$ is finite. Applying D8 to the discrete valuation ring $A$ and the nonzero ideal $(c^2)$ gives that

$$
A/(c^2)
$$

is finite. Then D4, applied with $I=(c^2)$, gives that the relative index of $P_n(A,(c^2))$ in $G$ is nonzero.

Finally, the inclusion $P_n(A,(c^2))\le gGg^{-1}$ implies by the standard divisibility property of relative indices that the relative index of $gGg^{-1}$ in $G$ divides the relative index of $P_n(A,(c^2))$ in $G$. Since the latter is nonzero, the former is nonzero as well. Because $g$ was arbitrary, every conjugate of $G$ has nonzero relative index in $G$. Hence $G$ is commensurated, which is precisely `Formalism.UG.GLintComm`.
