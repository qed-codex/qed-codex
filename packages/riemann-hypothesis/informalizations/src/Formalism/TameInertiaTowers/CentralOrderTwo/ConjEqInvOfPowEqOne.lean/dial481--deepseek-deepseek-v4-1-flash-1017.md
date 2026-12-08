---
module: "src/Formalism/TameInertiaTowers/CentralOrderTwo/ConjEqInvOfPowEqOne.lean"
declarations: ["Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.conj_eq_inv_of_pow_eq_one", "Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.pow_eq_inv_iff", "Formalism.TwoAdicCyclotomicDecomposition.layerConj_of", "Formalism.TwoAdicCyclotomicDecomposition.layerReal_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cb470642e2559ceef3f89c084869bf646b2a4e76abab3323538e492d9b1abd18", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 7, "verified": 4, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.TwoAdicCyclotomicDecomposition`. The declarations D1–D9 lie in the nested namespace `UnitConjugation`; after that namespace is closed, the declarations D10–D11 lie directly in the outer namespace. The module opens `NumberField`, and after D9 it also opens `UnitConjugation`.

For D3–D9 the ambient variables include natural numbers $n,q,d$ and a type $L$ in `Type` (universe 0), equipped with `Field L` and `NumberField L` instances, together with elements $\zeta,a,b:L$. Each declaration uses only the variables and instances that occur in its statement. D3 and D4 require only the field structure on $L$; from D5 onward the number-field structure is used to supply the $\mathbb Q$-algebra structure needed for $\operatorname{Gal}(L/\mathbb Q)$. D1 uses complex numbers. D2 uses a field $K$ in an arbitrary universe (`Type*`). Complex conjugation is written as an overline.

The reference objects `GalL`, `JJ`, `sgn`, `galMap`, `IsLayer`, `LayerGalois`, `LayerConj`, and `LayerReal` are used with the meanings given in the reference material.

## D1. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.conj_eq_inv_of_pow_eq_one`

Let $z\in\mathbb C$ and $m\in\mathbb N$. Assume $m\ne 0$ and $z^m=1$. Then

$$
\overline z = z^{-1}.
$$

The parameters $z,m$ are implicit; the assumptions $m\ne0$ and $z^m=1$ are explicit.

Proof: using `Complex.norm_eq_one_of_pow_eq_one`, one gets $\|z\|=1$. The complex inverse is written using the conjugate and the norm-square; since the norm-square is $1$, simplification gives $\overline z=z^{-1}$.

## D2. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.pow_eq_inv_iff`

Let $K$ be a field in an arbitrary universe, let $m\in\mathbb N$ with the instance `NeZero m`, let $\zeta\in K$, and let $k\in\mathbb N$. Assume $\zeta$ is a primitive $m$-th root of unity. Then

$$
\zeta^k=\zeta^{-1}
\quad\Longleftrightarrow\quad
(k:\mathbb Z/m\mathbb Z)=-1.
$$

The field $K$, the natural $m$, the root $\zeta$, and the `NeZero m` instance are implicit; the primitive-root hypothesis and $k$ are explicit.

Proof: first use that $\zeta\ne0$ because $m\ne0$. The equality $\zeta^k=\zeta^{-1}$ is equivalent to $\zeta^k\zeta=1$, hence to $\zeta^{k+1}=1$. The primitive-root criterion `hζ.pow_eq_one_iff_dvd` turns this into $m\mid k+1$, which is equivalent to $(k+1:\mathbb Z/m\mathbb Z)=0$. Casting and simplifying gives $(k:\mathbb Z/m\mathbb Z)=-1$.

## D3. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.ne_zero_of_sq`

Let $L$ be a field, let $q\in\mathbb N$, and let $a\in L$. Assume $0<q$ and

$$
a^2=-q \quad\text{in }L.
$$

Then $a\ne0$.
The parameters $q,L,a$ are implicit; $0<q$ and $a^2=-q$ are explicit.

Proof: suppose $a=0$. Substituting into $a^2=-q$ gives $0=-q$ in $L$, hence $q=0$ in $L$, contradicting $0<q$ after casting the equality to $\mathbb N$.

## D4. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.phi_conj`

Let $L$ be a field, $q\in\mathbb N$, $a\in L$, and let $\varphi:L\to\mathbb C$ be a ring homomorphism. Assume $0<q$ and $a^2=-q$ in $L$. Then

$$
\overline{\varphi(a)}=-\varphi(a).
$$

The parameters $q,L,a$ are implicit; $0<q$, $a^2=-q$, and $\varphi$ are explicit.

Proof: put $z=\varphi(a)$. Then $z^2=-q$ in $\mathbb C$. Since complex conjugation fixes $-q$, one has

$$
\overline z^{\,2}=z^2.
$$

Thus $\overline z=z$ or $\overline z=-z$. The first alternative would make $z$ real, and from $z^2=-q$ with $q>0$ one obtains a contradiction by comparing real parts. Hence $\overline z=-z$.

## D5. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.sgn_eq_neg_one_iff`

Let $L$ be a number field, $q\in\mathbb N$, $a\in L$, and $\sigma\in\operatorname{Gal}(L/\mathbb Q)$. Assume $0<q$ and $a^2=-q$ in $L$. Then

$$
\operatorname{sgn}(\sigma,a)=-1
\quad\Longleftrightarrow\quad
\sigma(a)=-a.
$$

The parameters $q,L,a$ are implicit; $0<q$, $a^2=-q$, and $\sigma$ are explicit.

Proof: by D3, $a\ne0$. Since $\sigma$ fixes rational numbers, applying $\sigma$ to $a^2=-q$ gives $(\sigma a)^2=a^2$. If $\sigma a=a$, then $\sigma a=-a$ would imply $2a=0$, contradicting $a\ne0$ and characteristic zero; also $\operatorname{sgn}(\sigma,a)=1$, so neither side of the equivalence holds. If $\sigma a\ne a$, then $\operatorname{sgn}(\sigma,a)=-1$, and from $(\sigma a)^2=a^2$ and the alternative criterion for squares one must have $\sigma a=-a$.

## D6. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.autToPow_eq_neg_one_iff`

Let $n\in\mathbb N$, let $L$ be a number field, let $\zeta\in L$, and let $\sigma\in\operatorname{Gal}(L/\mathbb Q)$. Assume $\zeta$ is a primitive $2^n$-th root of unity. Then

$$
\operatorname{autToPow}_{\zeta}(\sigma)=-1
\quad\Longleftrightarrow\quad
\sigma(\zeta)=\zeta^{-1},
$$

where the $-1$ is taken in the unit group of $\mathbb Z/2^n\mathbb Z$. The parameters $n,L,\zeta$ are implicit; the primitive-root hypothesis and $\sigma$ are explicit.

Proof: rewrite $\sigma(\zeta)$ using the defining property of `autToPow`. Then apply D2 to the primitive root $\zeta$, with exponent the representative of the `autToPow` unit. Comparing units in the group $(\mathbb Z/2^n\mathbb Z)^\times$ reduces to the stated equality with $-1$.

## D7. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.galMap_eq_JJ_iff`

Let $n\in\mathbb N$, let $L$ be a number field, let $\zeta,a,b\in L$, and let $\sigma\in\operatorname{Gal}(L/\mathbb Q)$. Assume $\zeta$ is a primitive $2^n$-th root of unity. Then

$$
\operatorname{galMap}(\zeta,a,b,\sigma)=JJ(n)
$$

if and only if

$$
\operatorname{autToPow}_{\zeta}(\sigma)=-1,\qquad
\operatorname{sgn}(\sigma,a)=-1,\qquad
\operatorname{sgn}(\sigma,b)=-1.
$$

The parameters $n,L,\zeta,a,b$ are implicit; the primitive-root hypothesis and $\sigma$ are explicit.

Proof: unfold `galMap` and `JJ`. The left-hand side is the triple

$$
(\operatorname{autToPow}_{\zeta}(\sigma),\operatorname{sgn}(\sigma,a),\operatorname{sgn}(\sigma,b)),
$$

while $JJ(n)=(-1,-1,-1)$. Equality of triples is equivalent to equality of all three components.

## D8. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.algAdjoin_eq_top`

Let $n,q,d\in\mathbb N$, let $L$ be a number field, let $\zeta,a,b\in L$, and assume $h$ is a proof of `IsLayer n q d ζ a b`. Then

$$
\operatorname{Algebra.adjoin}_{\mathbb Q}\{\zeta,a,b\}=\top
$$

as a subalgebra of $L$. The parameters $n,q,d,L,\zeta,a,b$ are implicit; $h$ is explicit.

Proof: the `IsLayer` hypothesis contains

$$
\operatorname{IntermediateField.adjoin}_{\mathbb Q}\{\zeta,a,b\}=\top.
$$

Because $L$ is a number field, its elements are algebraic over $\mathbb Q$, so the underlying subalgebra of this intermediate-field adjoin is the same as the algebra adjoin. Rewriting by the `IsLayer` top equality gives the claim.

## D9. `Formalism.TwoAdicCyclotomicDecomposition.UnitConjugation.conj_iff`

Let $n,q,d\in\mathbb N$, let $L$ be a number field, let $\zeta,a,b\in L$, let $h$ be a proof of `IsLayer n q d ζ a b`, let $\varphi:L\to\mathbb C$ be a ring homomorphism, and let $\sigma\in\operatorname{Gal}(L/\mathbb Q)$. Assume $0<q$ and $0<d$. Then

$$
\bigl(\forall x:L,\ \varphi(\sigma x)=\overline{\varphi(x)}\bigr)
\quad\Longleftrightarrow\quad
\operatorname{galMap}(h.1,a,b,\sigma)=JJ(n).
$$

The parameters $n,q,d,L,\zeta,a,b$ are implicit; $0<q$, $0<d$, $h$, $\varphi$, and $\sigma$ are explicit.

Proof: unpack $h$ as the primitive-root condition for $\zeta$, the equations $a^2=-q$, $b^2=-d$, and the top-adjoin condition. From the primitive-root condition, $\varphi(\zeta)^{2^n}=1$. Since $2^n\ne0$, D1 gives

$$
\overline{\varphi(\zeta)}=\varphi(\zeta)^{-1}=\varphi(\zeta^{-1}).
$$

Using D7, the right-hand side is equivalent to the three sign/exponent equalities

$$
\operatorname{autToPow}_{\zeta}(\sigma)=-1,\quad
\operatorname{sgn}(\sigma,a)=-1,\quad
\operatorname{sgn}(\sigma,b)=-1.
$$

By D6 these are equivalent to $\sigma\zeta=\zeta^{-1}$, and by D5 with $0<q$ and $0<d$ they are equivalent to $\sigma a=-a$ and $\sigma b=-b$.

For the forward implication, assume $\varphi(\sigma x)=\overline{\varphi(x)}$ for all $x$. Applying this to $\zeta,a,b$, using injectivity of $\varphi$, D1 for $\zeta$, and D4 for $a,b$, gives $\sigma\zeta=\zeta^{-1}$, $\sigma a=-a$, and $\sigma b=-b$, hence the right-hand side.

For the reverse implication, assume $\sigma\zeta=\zeta^{-1}$, $\sigma a=-a$, and $\sigma b=-b$. The two $\mathbb Q$-algebra homomorphisms

$$
x\mapsto \varphi(\sigma x),\qquad
x\mapsto \overline{\varphi(x)}
$$

agree on the generators $\zeta,a,b$ by the above identities and D4. By D8, these generators algebra-generate $L$ over $\mathbb Q$, so the two homomorphisms agree on all $x$. Hence $\varphi(\sigma x)=\overline{\varphi(x)}$ for all $x$.

## D10. `Formalism.TwoAdicCyclotomicDecomposition.layerConj_of`

This theorem has one explicit hypothesis $h_G$ of type `LayerGalois`, and concludes `LayerConj`. Thus: assuming `LayerGalois`, the proposition `LayerConj` holds.

Proof: unfold `LayerConj`. Given $n,q,d$, the hypothesis $1\le n$, a proof of `HypOdd q d`, a number field $L$, elements $\zeta,a,b$, a proof $h$ of `IsLayer n q d ζ a b`, a ring homomorphism $\varphi:L\to\mathbb C$, and $\sigma\in\operatorname{Gal}(L/\mathbb Q)$, one applies D9. The positivity conditions $0<q$ and $0<d$ come from the two prime components of `HypOdd q d`. The hypothesis `LayerGalois` is not used in the proof.

## D11. `Formalism.TwoAdicCyclotomicDecomposition.layerReal_of`

This theorem has explicit hypotheses $h_G$ of type `LayerGalois` and $h_C$ of type `LayerConj`, and concludes `LayerReal`.

Proof: unfold `LayerReal`. Let $n,q,d\in\mathbb N$, assume $1\le n$ and `HypOdd q d`, let $L$ be a number field, let $\zeta,a,b\in L$, and let $h$ be a proof of `IsLayer n q d ζ a b`.

From $h_G$ one obtains, for this data, the finiteness equality

$$
\dim_{\mathbb Q}L=2^{n+1}
$$

and the bijectivity of the map

$$
\sigma\mapsto \operatorname{galMap}(h.1,a,b,\sigma).
$$

From $h_C$ one obtains the equivalence, for every $\varphi:L\to\mathbb C$ and $\sigma\in\operatorname{Gal}(L/\mathbb Q)$,

$$
\bigl(\forall x:L,\ \varphi(\sigma x)=\overline{\varphi(x)}\bigr)
\Longleftrightarrow
\operatorname{galMap}(h.1,a,b,\sigma)=JJ(n).
$$

The `HypOdd` hypothesis gives $0<q$.

First, one proves that $L$ is totally complex. Suppose a complex embedding $w$ were real. Applying realness to $a$ gives $w(a)=\overline{w(a)}$. But D4 gives $\overline{w(a)}=-w(a)$. Hence $2w(a)=0$, so $w(a)=0$, contradicting $a\ne0$ from D3 and injectivity of the embedding. Thus every infinite place is complex.

Second, choose $\sigma_c\in\operatorname{Gal}(L/\mathbb Q)$ with

$$
\operatorname{galMap}(h.1,a,b,\sigma_c)=JJ(n),
$$

using surjectivity of `galMap`. The equivalence from $h_C$ shows that for every complex embedding $\varphi$ and every $x$,

$$
\varphi(\sigma_c x)=\overline{\varphi(x)}.
$$

Therefore $\sigma_c$ acts as complex conjugation on all embeddings. By `IsCMField.of_forall_isConj`, this proves `IsCMField L`.

Third, one proves the required characterization of the maximal real subfield:

$$
x\in \operatorname{maximalRealSubfield}L
\Longleftrightarrow
\forall \sigma\in\operatorname{Gal}(L/\mathbb Q),\ 
\operatorname{galMap}(h.1,a,b,\sigma)=JJ(n)\Rightarrow \sigma x=x.
$$

For the forward direction, use the standard criterion that an element of the maximal real subfield is fixed by every complex conjugation on every complex embedding. If $\sigma$ has `galMap = JJ(n)`, then for any complex embedding $\varphi$, the $h_C$-equivalence gives $\varphi(\sigma x)=\overline{\varphi(x)}=\varphi(x)$, so $\sigma x=x$ by injectivity of $\varphi$. For the reverse direction, if $x$ is fixed by every $\sigma$ with `galMap = JJ(n)`, then it is fixed by the particular $\sigma_c$. For any complex embedding $\varphi$, the $h_C$-equivalence gives $\varphi(\sigma_c x)=\overline{\varphi(x)}$, and fixedness gives $\varphi(x)=\overline{\varphi(x)}$. Hence $x$ lies in the maximal real subfield.

Finally, the field $L$ is quadratic over its maximal real subfield, so the tower formula gives

$$
\dim_{\mathbb Q}(\operatorname{maximalRealSubfield}L)\cdot 2
=
\dim_{\mathbb Q}L
=
2^{n+1}
=
2^n\cdot 2.
$$

Cancelling the factor $2$ yields

$$
\dim_{\mathbb Q}(\operatorname{maximalRealSubfield}L)=2^n.
$$

Together with `IsCMField L` and the maximal-real-subfield characterization, this proves `LayerReal`.
