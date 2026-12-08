---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/Galois.lean"
declarations: ["Formalism.FrobeniusOrbits.Galois.pow_val_eq_iff", "Formalism.FrobeniusOrbits.Galois.pow_val_mul_eq_one_iff", "Formalism.FrobeniusOrbits.Galois.pow_val_neg", "Formalism.FrobeniusOrbits.Galois.trace_eq_iff", "Formalism.FrobeniusOrbits.Galois.trace_eq_iff_units", "Formalism.FrobeniusOrbits.Galois.hcl_eq_iff", "Formalism.FrobeniusOrbits.Galois.layer_galois", "Formalism.FrobeniusOrbits.Galois.galMap_one", "Formalism.FrobeniusOrbits.Galois.fix_of_sgn_one", "Formalism.FrobeniusOrbits.Galois.gal_mul_comm_of_isLayer", "Formalism.FrobeniusOrbits.Galois.two_lt", "Formalism.FrobeniusOrbits.Galois.one_val", "Formalism.FrobeniusOrbits.Galois.finrank_cmField", "Formalism.FrobeniusOrbits.Galois.isGalois_hostE", "Formalism.FrobeniusOrbits.Galois.exists_lift", "Formalism.FrobeniusOrbits.Galois.exists_restrict", "Formalism.FrobeniusOrbits.Galois.hPart_lift"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a6c0dfc63fa82f54ad1eea51d514350daaa92b63731007b6a47cec47ebe6a87c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 40, "undecided": 18, "verified": 17, "wrong": 5}
---

# Setting

The module is a `noncomputable section`. It first opens `NumberField` and `IntermediateField`, enters the namespace `Formalism.FrobeniusOrbits`, opens the namespace `Formalism.TwoAdicCyclotomicDecomposition`, and then enters the namespace `Galois`. Declarations D1–D36 have full names in `Formalism.FrobeniusOrbits.Galois`; declarations D37–D40 have full names in `Formalism.FrobeniusOrbits`. The module is noncomputable; in particular the definition `tau0` uses classical choice.

The reference names `HypOdd`, `IsLayer`, `GalL`, `galMap`, `sgn`, `hcl`, `HGrp`, `GG`, `hostE`, `aE`, `bE`, `thE`, `hPart`, `galE`, `HostFixed`, `HostGalois`, and `HostGalSpec` are used with their meanings from the reference material. We write $\operatorname{Gal}(L/\mathbb Q)$ for the group of $\mathbb Q$-algebra automorphisms of $L$. For $k\in \mathbb Z/N\mathbb Z$, $k_{\mathrm{val}}$ denotes its canonical natural representative in $\{0,\dots,N-1\}$; for a unit $u$, $u_{\mathrm{val}}$ means the value of its underlying residue.

In the `Roots` section the implicit variables are $K$ of arbitrary universe with `[Field K]`, $N:\mathbb N$ with `[NeZero N]`, and $\zeta:K$. D1–D5 use all these; D6 uses only $N$. In the later `Layer` and `Host` sections the implicit variables are $e,q,d:\mathbb N$, a type $L$ in `Type` (universe 0) with `[Field L]` and `[NumberField L]`, and $\zeta,a,b:L$. A declaration may rebind some of these explicitly; the arguments displayed after its name are explicit unless stated otherwise. In D10 the field $K$ is a new implicit variable of arbitrary universe with `[Field K]` and `[Algebra ℚ K]`.

---

## D1. `Formalism.FrobeniusOrbits.Galois.pow_val_eq_iff`

Let $K$ be a field, $N$ a nonzero natural number, and $\zeta\in K$ a primitive $N$-th root of unity. For $k,j\in \mathbb Z/N\mathbb Z$,

$$
\zeta^{k_{\mathrm{val}}}=\zeta^{j_{\mathrm{val}}}
\quad\Longleftrightarrow\quad
k=j.
$$

The parameters $K,N,\zeta$ are implicit; $h_\zeta:=\text{primitive root proof}$, $k,j$ are explicit. The proof uses that primitive roots have injective powers on representatives below $N$: from the equality it obtains $k_{\mathrm{val}}=j_{\mathrm{val}}$, then uses injectivity of the canonical value map on $\mathbb Z/N\mathbb Z$. The reverse implication is immediate.

---

## D2. `Formalism.FrobeniusOrbits.Galois.pow_val_mul_eq_one_iff`

With the same implicit data $K,N,\zeta$ and explicit primitive-root proof $h_\zeta$, for $k,j\in \mathbb Z/N\mathbb Z$,

$$
\zeta^{k_{\mathrm{val}}}\zeta^{j_{\mathrm{val}}}=1
\quad\Longleftrightarrow\quad
k+j=0.
$$

The proof rewrites the left side as $\zeta^{k_{\mathrm{val}}+j_{\mathrm{val}}}$, uses the primitive-root criterion that $\zeta^m=1$ iff $N\mid m$, and translates divisibility by $N$ into vanishing in $\mathbb Z/N\mathbb Z$.

---

## D3. `Formalism.FrobeniusOrbits.Galois.pow_val_neg`

With the same implicit data $K,N,\zeta$ and explicit $h_\zeta$, for $k\in\mathbb Z/N\mathbb Z$,

$$
\zeta^{(-k)_{\mathrm{val}}}
=
(\zeta^{-1})^{k_{\mathrm{val}}}.
$$

The proof uses D2 with the pair $(-k,k)$ to see that $\zeta^{(-k)_{\mathrm{val}}}\zeta^{k_{\mathrm{val}}}=1$, hence $\zeta^{(-k)_{\mathrm{val}}}$ is the inverse of $\zeta^{k_{\mathrm{val}}}$, which equals $(\zeta^{-1})^{k_{\mathrm{val}}}$.

---

## D4. `Formalism.FrobeniusOrbits.Galois.trace_eq_iff`

With the same implicit data $K,N,\zeta$ and explicit $h_\zeta$, for $u,c\in\mathbb Z/N\mathbb Z$,

$$
\zeta^{u_{\mathrm{val}}}+\zeta^{-u_{\mathrm{val}}}
=
\zeta^{c_{\mathrm{val}}}+\zeta^{-c_{\mathrm{val}}}
\quad\Longleftrightarrow\quad
u=c\ \text{or}\ u=-c.
$$

Here $\zeta^{-u_{\mathrm{val}}}$ is written as $(\zeta^{-1})^{u_{\mathrm{val}}}$. The proof first uses the algebraic identity for nonzero $x,y$:

$$
x+x^{-1}=y+y^{-1}\iff x=y\ \text{or}\ xy=1.
$$

It applies this to $x=\zeta^{u_{\mathrm{val}}}$ and $y=\zeta^{c_{\mathrm{val}}}$. The case $x=y$ is handled by D1. The case $xy=1$ is handled by D2 and gives $u=-c$.

---

## D5. `Formalism.FrobeniusOrbits.Galois.trace_eq_iff_units`

With the same implicit data $K,N,\zeta$ and explicit $h_\zeta$, for units $u,c\in(\mathbb Z/N\mathbb Z)^\times$,

$$
\zeta^{u_{\mathrm{val}}}+\zeta^{-u_{\mathrm{val}}}
=
\zeta^{c_{\mathrm{val}}}+\zeta^{-c_{\mathrm{val}}}
\quad\Longleftrightarrow\quad
u=c\ \text{or}\ u=-c.
$$

This is D4 applied to the underlying residues of the units, together with extensionality for units and the fact that the underlying residue of $-u$ is the negative of the underlying residue of $u$.

---

## D6. `Formalism.FrobeniusOrbits.Galois.mem_zpowers_neg_one`

For every natural $N$ and every unit $x\in(\mathbb Z/N\mathbb Z)^\times$,

$$
x\in \langle -1\rangle
\quad\Longleftrightarrow\quad
x=1\ \text{or}\ x=-1,
$$

where $\langle -1\rangle$ is the cyclic subgroup generated by $-1$. The parameter $N$ is implicit and $x$ is explicit; no nonzero assumption on $N$ is needed in the statement. The proof writes an element of the cyclic subgroup as $(-1)^m$ for $m\in\mathbb Z$. If $m$ is even, this is $1$; if $m$ is odd, this is $-1$. Conversely, $1$ is the identity of the subgroup and $-1$ is the generator.

---

## D7. `Formalism.FrobeniusOrbits.Galois.hcl_eq_iff`

For $e:\mathbb N$ and units $u,c\in(\mathbb Z/2^{e+2}\mathbb Z)^\times$,

$$
\operatorname{hcl}_e(u)=\operatorname{hcl}_e(c)
\quad\Longleftrightarrow\quad
u=c\ \text{or}\ u=-c.
$$

Here $\operatorname{hcl}_e$ is the quotient map onto

$$
HGrp(e)=(\mathbb Z/2^{e+2}\mathbb Z)^\times/\langle -1\rangle .
$$

The parameters $e,u,c$ are explicit. The proof translates equality in the quotient to $u^{-1}c\in\langle -1\rangle$, applies D6, and simplifies to $c=u$ or $c=-u$, equivalently $u=c$ or $u=-c$.

---

## D8. `Formalism.FrobeniusOrbits.Galois.layer_galois`

Let $e,q,d:\mathbb N$, let $L$ be a number field in `Type`, and let $\zeta,a,b:L$. Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. Then

$$
\operatorname{IsGalois}(\mathbb Q,L),
$$

$$
[L:\mathbb Q]=2^{e+2+1},
$$

$$
\forall \sigma,\tau\in \operatorname{Gal}(L/\mathbb Q),\quad
\operatorname{galMap}_{h.1}(a,b;\sigma\tau)
=
\operatorname{galMap}_{h.1}(a,b;\sigma)\,
\operatorname{galMap}_{h.1}(a,b;\tau),
$$

and

$$
\operatorname{galMap}_{h.1}(a,b):\operatorname{Gal}(L/\mathbb Q)\to \operatorname{GalL}(e+2)
$$

is bijective. The parameters $e,q,d,L,\zeta,a,b$ are implicit; $hqd:HypOdd(q,d)$ and $h:IsLayer(e+2,q,d,\zeta,a,b)$ are explicit. The proof is exactly the reference theorem `Formalism.TwoAdicCyclotomicDecomposition.layerGalois` specialized to $n=e+2$, using $1\le e+2$.

---

## D9. `Formalism.FrobeniusOrbits.Galois.galMap_one`

Assume $IsLayer(e+2,q,d,\zeta,a,b)$. Then

$$
\operatorname{galMap}_{h.1}(a,b;1)=1
\quad\text{in }\operatorname{GalL}(e+2).
$$

The parameter $h$ is explicit; the other data are implicit. The proof notes that the identity automorphism fixes every element, so $\operatorname{sgn}_1(x)=1$ for all $x$. Since the first coordinate is `autToPow` of the identity, it is $1$, and the product tuple is $1$.

---

## D10. `Formalism.FrobeniusOrbits.Galois.fix_of_sgn_one`

Let $K$ be a field of arbitrary universe with a $\mathbb Q$-algebra structure. Let $\sigma\in \operatorname{Gal}(K/\mathbb Q)$, $x\in K$, and assume

$$
\operatorname{sgn}_\sigma(x)=1.
$$

Then

$$
\sigma x=x.
$$

The parameters $K,\sigma,x$ are implicit; the assumption $\operatorname{sgn}_\sigma(x)=1$ is explicit. The proof uses the definition of `sgn`: it is $1$ if $\sigma x=x$, and $-1$ otherwise. If $\sigma x\ne x$, then $\operatorname{sgn}_\sigma(x)=-1$, contradicting equality with $1$ in $\mathbb Z^\times$.

---

## D11. `Formalism.FrobeniusOrbits.Galois.gal_mul_comm_of_isLayer`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. For all $\sigma,\tau\in\operatorname{Gal}(L/\mathbb Q)$,

$$
\sigma\tau=\tau\sigma.
$$

The parameters $hqd,h,\sigma,\tau$ are explicit; $e,q,d,L,\zeta,a,b$ are implicit. The proof uses D8: `galMap` is multiplicative and injective, and its target $\operatorname{GalL}(e+2)$ is a product of commutative groups. Hence

$$
\operatorname{galMap}(\sigma\tau)
=
\operatorname{galMap}(\sigma)\operatorname{galMap}(\tau)
=
\operatorname{galMap}(\tau)\operatorname{galMap}(\sigma)
=
\operatorname{galMap}(\tau\sigma),
$$

so injectivity gives $\sigma\tau=\tau\sigma$.

---

## D12. `Formalism.FrobeniusOrbits.Galois.tau0`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. The definition `tau0` produces an element

$$
\operatorname{tau0}(hqd,h)\in \operatorname{Gal}(L/\mathbb Q)
$$

chosen as a preimage of the element

$$
(-1,1,1)\in \operatorname{GalL}(e+2)
$$

under the bijection $\operatorname{galMap}_{h.1}(a,b)$. The parameters $e,q,d,L,\zeta,a,b$ are implicit; $hqd$ and $h$ are explicit. It is noncomputable and is defined using classical choice from the surjectivity part of D8. No further property is part of the definition.

---

## D13. `Formalism.FrobeniusOrbits.Galois.galMap_zeta_inversion`

Under the assumptions of D12,

$$
\operatorname{galMap}_{h.1}(a,b;\operatorname{tau0}(hqd,h))
=
(-1,1,1)
\quad\text{in }\operatorname{GalL}(e+2).
$$

The parameters $hqd,h$ are explicit; the other data are implicit. The proof is the defining property of the chosen preimage in D12.

---

## D14. `Formalism.FrobeniusOrbits.Galois.galMap_eq_neg_one_one_one_iff_eq_zeta_inversion`

Under the assumptions of D12, for every $\tau\in\operatorname{Gal}(L/\mathbb Q)$,

$$
\operatorname{galMap}_{h.1}(a,b;\tau)=(-1,1,1)
\quad\Longleftrightarrow\quad
\tau=\operatorname{tau0}(hqd,h).
$$

The parameters $hqd,h,\tau$ are explicit. The forward implication uses D13 and injectivity of `galMap` from D8. The reverse implication substitutes $\tau=\operatorname{tau0}$ and applies D13.

---

## D15. `Formalism.FrobeniusOrbits.Galois.apply_theta`

Let $L$ be a number field in `Type`, let $\zeta\in L$, let $N$ be a nonzero natural number, let $h_\zeta:IsPrimitiveRoot(\zeta,N)$, and let $\tau\in\operatorname{Gal}(L/\mathbb Q)$. Then

$$
\tau(\zeta+\zeta^{-1})
=
\zeta^{u_{\mathrm{val}}}
+
(\zeta^{-1})^{u_{\mathrm{val}}},
\qquad
u=h_\zeta.\operatorname{autToPow}_{\mathbb Q}(\tau)
\in (\mathbb Z/N\mathbb Z)^\times .
$$

The parameters $L,\zeta,N$ are implicit; $h_\zeta$ and $\tau$ are explicit. The proof uses additivity, inversion, the defining property of `autToPow` that $\tau(\zeta)=\zeta^u$, and $(\zeta^u)^{-1}=(\zeta^{-1})^u$.

---

## D16. `Formalism.FrobeniusOrbits.Galois.two_lt`

For every $e:\mathbb N$,

$$
2<2^{e+2}.
$$

The parameter $e$ is explicit. The proof notes $e+2\ge 2$, hence $2^{e+2}\ge 2^2=4>2$.

---

## D17. `Formalism.FrobeniusOrbits.Galois.one_val`

For every $e:\mathbb N$,

$$
(1\in \mathbb Z/2^{e+2}\mathbb Z)_{\mathrm{val}}=1.
$$

The parameter $e$ is explicit. The proof uses that the canonical value of $1$ is $1\bmod 2^{e+2}$, and D16 gives $1<2^{e+2}$, so the remainder is $1$.

---

## D18. `Formalism.FrobeniusOrbits.Galois.zeta_inversion_fixes_zeta_add_inv`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. Then

$$
\operatorname{tau0}(hqd,h)(\zeta+\zeta^{-1})
=
\zeta+\zeta^{-1}.
$$

The parameters $hqd,h$ are explicit; $e,q,d,L,\zeta,a,b$ are implicit. An auxiliary private lemma in the module records that the first coordinate of `galMap` of `tau0` is $-1$, i.e. the `autToPow` exponent of `tau0` is $-1$. The proof applies D15 to `tau0`, substitutes this exponent $-1$, uses D3 to simplify both powers, uses `inv_inv`, D17, and commutativity of addition.

---

## D19. `Formalism.FrobeniusOrbits.Galois.zeta_inversion_fixes_a`

Under the assumptions of D18,

$$
\operatorname{tau0}(hqd,h)(a)=a.
$$

The parameters $hqd,h$ are explicit. From D13, the second coordinate of `galMap` of `tau0` is $1$, so $\operatorname{sgn}_{\operatorname{tau0}}(a)=1$. D10 then gives $\operatorname{tau0}(a)=a$.

---

## D20. `Formalism.FrobeniusOrbits.Galois.zeta_inversion_fixes_b`

Under the assumptions of D18,

$$
\operatorname{tau0}(hqd,h)(b)=b.
$$

The proof is the same as D19, using the third coordinate of D13.

---

## D21. `Formalism.FrobeniusOrbits.Galois.zeta_inversion_ne_one`

Under the assumptions of D18,

$$
\operatorname{tau0}(hqd,h)\ne 1.
$$

The parameters $hqd,h$ are explicit. Suppose `tau0` were $1$. Using the defining action of `autToPow` on $\zeta$ and the private fact that its exponent is $-1$, one obtains

$$
\zeta^{(-1)_{\mathrm{val}}}=\zeta^{1_{\mathrm{val}}}.
$$

By D17, $1_{\mathrm{val}}=1$. By D1, this forces $(-1)=1$ in $\mathbb Z/2^{e+2}\mathbb Z$. But D16 gives $2<2^{e+2}$, so $-1\ne1$, a contradiction.

---

## D22. `Formalism.FrobeniusOrbits.Galois.zeta_inversion_sq_eq_one`

Under the assumptions of D18,

$$
\operatorname{tau0}(hqd,h)^2=1.
$$

The parameters $hqd,h$ are explicit. The proof uses injectivity of `galMap` from D8. It shows that `tau0` squared and the identity have the same image under `galMap`. On $a$ and $b$, both fix the element by D19 and D20. For the first coordinate, the exponent of `tau0` is $-1$, so the exponent of its square is $(-1)^2=1$. For the two `sgn` coordinates, both automorphisms fix $a$ and $b$, so both signs are $1$. Thus the two `galMap` values are equal.

---

## D23. `Formalism.FrobeniusOrbits.Galois.orderOf_zeta_inversion`

Under the assumptions of D18,

$$
\operatorname{orderOf}(\operatorname{tau0}(hqd,h))=2.
$$

The parameters $hqd,h$ are explicit. The proof applies the criterion that an element has order a prime $p$ if its $p$-th power is $1$ and it is not $1$. Here $p=2$, using D22 and D21.

---

## D24. `Formalism.FrobeniusOrbits.Galois.mem_fixedField_zpowers`

Let $L$ be a number field in `Type`, $\tau\in\operatorname{Gal}(L/\mathbb Q)$, and $x\in L$. Then

$$
x\in \operatorname{fixedField}(\langle \tau\rangle)
\quad\Longleftrightarrow\quad
\tau x=x,
$$

where $\langle \tau\rangle$ is the cyclic subgroup generated by $\tau$. The parameters $L,\tau,x$ are implicit except $x$ and $\tau$ are explicit as displayed; there are no other hypotheses. The proof uses the characterization of the fixed field: $x$ is fixed by the subgroup iff every element of the subgroup fixes $x$. Taking $\tau$ gives one direction; conversely, if $\tau x=x$, then every integer power of $\tau$ fixes $x$.

---

## D25. `Formalism.FrobeniusOrbits.Galois.hostE_eq_adjoin`

Let $L$ be a number field in `Type` and $\zeta,a,b\in L$. Then

$$
\operatorname{hostE}(\zeta,a,b)
=
\mathbb Q(\zeta+\zeta^{-1},a,b),
$$

where the right side is the intermediate field generated over $\mathbb Q$ by $\zeta+\zeta^{-1}$, $a$, and $b$. The parameter $L$ is implicit; $\zeta,a,b$ are explicit. The proof unfolds `hostE` as the join of $\mathbb Q(a,b)$ and $\mathbb Q(\zeta+\zeta^{-1})$, then uses that adjoining a union of generators equals adjoining the combined set, together with a set-theoretic identification of the generators.

---

## D26. `Formalism.FrobeniusOrbits.Galois.hostE_le_fixedField`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. Then

$$
\operatorname{hostE}(\zeta,a,b)
\le
\operatorname{fixedField}(\langle \operatorname{tau0}(hqd,h)\rangle).
$$

The parameters $hqd,h$ are explicit; $e,q,d,L,\zeta,a,b$ are implicit. The proof rewrites `hostE` as $\mathbb Q(\zeta+\zeta^{-1},a,b)$ using D25. By the universal property of adjoin, it suffices to show each generator is fixed by `tau0`. These are D18 for $\zeta+\zeta^{-1}$, D19 for $a$, and D20 for $b$. D24 converts “fixed by `tau0`” into membership in the fixed field.

---

## D27. `Formalism.FrobeniusOrbits.Galois.fixingSubgroup_hostE_le`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. Then

$$
(\operatorname{hostE}(\zeta,a,b)).\operatorname{fixingSubgroup}
\le
\langle \operatorname{tau0}(hqd,h)\rangle .
$$

The parameters $hqd,h$ are explicit. Let $\sigma$ fix `hostE` pointwise. Then $\sigma$ fixes $\zeta+\zeta^{-1}$, $a$, and $b$. Applying D15 to $\zeta+\zeta^{-1}$, and using D17 and D5, shows that the `autToPow` exponent $u$ of $\sigma$ is either $1$ or $-1$. Fixing $a$ and $b$ gives $\operatorname{sgn}_\sigma(a)=1$ and $\operatorname{sgn}_\sigma(b)=1$. If $u=1$, then `galMap` of $\sigma$ is $(1,1,1)=1$, so injectivity from D8 gives $\sigma=1$, which lies in the subgroup. If $u=-1$, then `galMap` of $\sigma$ is $(-1,1,1)$, so D14 gives $\sigma=\operatorname{tau0}$, which lies in the subgroup.

---

## D28. `Formalism.FrobeniusOrbits.Galois.hostE_eq_fixedField`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. Then

$$
\operatorname{hostE}(\zeta,a,b)
=
\operatorname{fixedField}(\langle \operatorname{tau0}(hqd,h)\rangle).
$$

The parameters $hqd,h$ are explicit. The proof uses D8 to know $L/\mathbb Q$ is Galois. It proves equality of the corresponding fixing subgroups. One inclusion is D27. The reverse inclusion follows from D26 via the Galois correspondence. Then, because $L/\mathbb Q$ is Galois, the fixed field of the fixing subgroup of `hostE` is `hostE`.

---

## D29. `Formalism.FrobeniusOrbits.Galois.mem_hostE_iff`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. For $x\in L$,

$$
x\in \operatorname{hostE}(\zeta,a,b)
\quad\Longleftrightarrow\quad
\operatorname{tau0}(hqd,h)(x)=x.
$$

The parameters $hqd,h,x$ are explicit; the other data are implicit. The proof rewrites `hostE` as the fixed field of the cyclic subgroup generated by `tau0` using D28, and then applies D24.

---

## D30. `Formalism.FrobeniusOrbits.Galois.finrank_cmField`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. Then

$$
[ \operatorname{hostE}(\zeta,a,b):\mathbb Q ] = 2^{e+2}.
$$

The parameters $hqd,h$ are explicit. The proof uses D8 to get $[L:\mathbb Q]=2^{e+3}$, and D28 to identify `hostE` with the fixed field of $\langle\operatorname{tau0}\rangle$. By Galois theory, $[L:\operatorname{hostE}]$ equals the order of this cyclic subgroup. D23 gives that order is $2$. Multiplicativity of degrees then gives

$$
[\operatorname{hostE}:\mathbb Q]\cdot 2 = 2^{e+3},
$$

so $[\operatorname{hostE}:\mathbb Q]=2^{e+2}$.

---

## D31. `Formalism.FrobeniusOrbits.Galois.isGalois_hostE`

Assume $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$. Then

$$
\operatorname{IsGalois}(\mathbb Q,\operatorname{hostE}(\zeta,a,b)).
$$

The parameters $hqd,h$ are explicit. D8 gives $L/\mathbb Q$ Galois. The subgroup $\langle\operatorname{tau0}\rangle$ is normal in $\operatorname{Gal}(L/\mathbb Q)$, because D11 says this Galois group is commutative. D28 identifies `hostE` as the fixed field of this normal subgroup. The standard Galois-theoretic result that the fixed field of a normal subgroup in a Galois extension is Galois over the base then applies.

---

## D32. `Formalism.FrobeniusOrbits.Galois.exists_lift`

Assume $HypOdd(q,d)$, $IsLayer(e+2,q,d,\zeta,a,b)$, and let

$$
\sigma\in \operatorname{Aut}_{\mathbb Q}(\operatorname{hostE}(\zeta,a,b)).
$$

Then there exists $\tau\in\operatorname{Gal}(L/\mathbb Q)$ such that for every $x\in\operatorname{hostE}(\zeta,a,b)$,

$$
\iota(\sigma(x))=\tau(\iota(x)),
$$

where $\iota:\operatorname{hostE}(\zeta,a,b)\hookrightarrow L$ is the inclusion. The parameters $hqd,h,\sigma$ are explicit. The proof uses D8, which makes $L/\mathbb Q$ Galois, and the normal extension lifting property: $\sigma$ lifts to an automorphism $\tau$ of $L$ over $\mathbb Q$. The equality is the commutation property of the lift.

---

## D33. `Formalism.FrobeniusOrbits.Galois.exists_restrict`

Assume $HypOdd(q,d)$, $IsLayer(e+2,q,d,\zeta,a,b)$, and let $\tau\in\operatorname{Gal}(L/\mathbb Q)$. Then there exists

$$
\sigma\in \operatorname{Aut}_{\mathbb Q}(\operatorname{hostE}(\zeta,a,b))
$$

such that for every $x\in\operatorname{hostE}(\zeta,a,b)$,

$$
\iota(\sigma(x))=\tau(\iota(x)).
$$

The parameters $hqd,h,\tau$ are explicit. The proof uses D8 to know $L/\mathbb Q$ is Galois and D31 to know `hostE` is Galois over $\mathbb Q$. Then the normal restriction theorem gives an automorphism of the intermediate field `hostE` obtained by restricting $\tau$, with the stated pointwise equality.

---

## D34. `Formalism.FrobeniusOrbits.Galois.sgn_lift`

Let $L$ be a number field in `Type`, $\zeta,a,b\in L$. Let

$$
\sigma\in \operatorname{Aut}_{\mathbb Q}(\operatorname{hostE}(\zeta,a,b)),
\qquad
\tau\in\operatorname{Gal}(L/\mathbb Q),
$$

and assume

$$
\forall x\in\operatorname{hostE}(\zeta,a,b),\quad
\iota(\sigma(x))=\tau(\iota(x)).
$$

Then for every $x\in\operatorname{hostE}(\zeta,a,b)$,

$$
\operatorname{sgn}_\sigma(x)
=
\operatorname{sgn}_\tau(\iota(x)).
$$

The parameters $L,\zeta,a,b,\sigma,\tau$ are implicit; the pointwise agreement hypothesis and $x$ are explicit. The proof uses the definition of `sgn`: $\sigma$ fixes $x$ iff $\tau$ fixes $\iota(x)$, because the two actions agree. Hence both signs are $1$ in the fixed case and $-1$ in the nonfixed case.

---

## D35. `Formalism.FrobeniusOrbits.Galois.hPart_lift`

Assume $IsLayer(e+2,q,d,\zeta,a,b)$. Let

$$
\sigma\in \operatorname{Aut}_{\mathbb Q}(\operatorname{hostE}(\zeta,a,b)),
\qquad
\tau\in\operatorname{Gal}(L/\mathbb Q),
$$

and assume they agree pointwise under the inclusion. Let $u=h.1.\operatorname{autToPow}_{\mathbb Q}(\tau)$, i.e. the unit in $(\mathbb Z/2^{e+2}\mathbb Z)^\times$ such that $\tau(\zeta)=\zeta^u$. Then

$$
\operatorname{hPart}_e(\zeta,a,b;\sigma)
=
\operatorname{hcl}_e(u).
$$

The parameter $h$ and the pointwise agreement hypothesis are explicit; $\sigma,\tau$ are implicit. The proof computes $\sigma(\operatorname{thE})$ as $\tau(\zeta+\zeta^{-1})$ and applies D15 to obtain the expression $\zeta^{u_{\mathrm{val}}}+\zeta^{-1 u_{\mathrm{val}}}$. Thus the existential condition defining `hPart` is satisfied with witness $u$. The chosen witness is determined up to sign; D5 and D7 show that passing to the quotient by $\langle -1\rangle$ gives exactly $\operatorname{hcl}_e(u)$.

---

## D36. `Formalism.FrobeniusOrbits.Galois.galE_lift`

Assume $IsLayer(e+2,q,d,\zeta,a,b)$. Let $\sigma$ be a $\mathbb Q$-automorphism of `hostE`, let $\tau\in\operatorname{Gal}(L/\mathbb Q)$, and assume they agree pointwise under the inclusion. Let

$$
\operatorname{galMap}_{h.1}(a,b;\tau)
=
(u,\varepsilon_a,\varepsilon_b)
\in \operatorname{GalL}(e+2).
$$

Then

$$
\operatorname{galE}_e(\zeta,a,b;\sigma)
=
\bigl((\varepsilon_a,\varepsilon_b),\operatorname{hcl}_e(u)\bigr).
$$

The parameter $h$ and the pointwise agreement hypothesis are explicit; $\sigma,\tau$ are implicit. The proof unfolds `galE` as the pair of the signs on `aE` and `bE` together with `hPart`. D34 identifies the two signs with those of $\tau$, and D35 identifies `hPart` with the quotient class of the `autToPow` coordinate. The right side is exactly the expression of `galMap` of $\tau$.

---

## D37. `Formalism.FrobeniusOrbits.hostFixed`

The theorem `hostFixed` has no explicit arguments and proves the reference proposition

$$
\texttt{HostFixed}.
$$

Unfolding `HostFixed`, for all $e,q,d$, all `HypOdd(q,d)`, all number fields $L$ in `Type`, all $\zeta,a,b:L$, and all $h:IsLayer(e+2,q,d,\zeta,a,b)$, one must show

$$
\operatorname{hostE}(\zeta,a,b)=\mathbb Q(\zeta+\zeta^{-1},a,b)
$$

and, for every $x\in L$,

$$
x\in\operatorname{hostE}(\zeta,a,b)
\Longleftrightarrow
\forall \tau\in\operatorname{Gal}(L/\mathbb Q),\ 
\operatorname{galMap}_{h.1}(a,b;\tau)=(-1,1,1)
\Rightarrow \tau x=x.
$$

The first equality is D25. For the equivalence, D29 characterizes membership in `hostE` by being fixed by `tau0`. If $x\in\operatorname{hostE}$ and $\tau$ maps to $(-1,1,1)$, then D14 gives $\tau=\operatorname{tau0}$, so $\tau$ fixes $x$. Conversely, if every such $\tau$ fixes $x$, then in particular `tau0` fixes $x$, because D13 says its image is $(-1,1,1)$; D29 then gives $x\in\operatorname{hostE}$.

---

## D38. `Formalism.FrobeniusOrbits.hostGalois`

The theorem `hostGalois` has no explicit arguments and proves the reference proposition

$$
\texttt{HostGalois}.
$$

Unfolding `HostGalois`, for all $e,q,d$, all `HypOdd(q,d)`, all number fields $L$ in `Type`, all $\zeta,a,b:L$, and all $h:IsLayer(e+2,q,d,\zeta,a,b)$, one must prove:

$$
\operatorname{IsGalois}(\mathbb Q,\operatorname{hostE}(\zeta,a,b)),
$$

$$
[\operatorname{hostE}(\zeta,a,b):\mathbb Q]=2^{e+2},
$$

$$
\forall \sigma,\tau\in\operatorname{Aut}_{\mathbb Q}(\operatorname{hostE}),\quad
\operatorname{galE}_e(\sigma\tau)
=
\operatorname{galE}_e(\sigma)\operatorname{galE}_e(\tau),
$$

and

$$
\operatorname{galE}_e:\operatorname{Aut}_{\mathbb Q}(\operatorname{hostE})\to GG(e)
$$

is bijective.

The first two statements are D31 and D30. For multiplicativity, lift $\sigma$ and $\tau$ to $\tau_1,\tau_2\in\operatorname{Gal}(L/\mathbb Q)$ using D32. The product $\sigma\tau$ lifts to $\tau_1\tau_2$. D36 identifies the `galE` values, and D8 gives multiplicativity of `galMap`; this proves multiplicativity of `galE`.

For injectivity, suppose $\operatorname{galE}(\sigma)=\operatorname{galE}(\sigma')$. Lift them to $\tau_1,\tau_2$. D36 shows that their `galMap` values have the same first-coordinate signs and the same `hcl` class of the `autToPow` coordinate. D7 says the latter means the `autToPow` coordinates are equal up to sign. If they are equal, D8 injectivity gives $\tau_1=\tau_2$, hence $\sigma=\sigma'$. If they differ by sign, D14 identifies $\tau_1$ with $\tau_2\cdot\operatorname{tau0}$. Since $\operatorname{tau0}$ fixes `hostE` pointwise by D29, the two restrictions agree, so again $\sigma=\sigma'$.

For surjectivity, let $y\in GG(e)$. Write $y=((\varepsilon_a,\varepsilon_b),\bar u)$ with $\bar u\in HGrp(e)$. Choose a unit $u$ representing $\bar u$. D8 gives a $\tau\in\operatorname{Gal}(L/\mathbb Q)$ with $\operatorname{galMap}(\tau)=(u,\varepsilon_a,\varepsilon_b)$. D33 restricts $\tau$ to some $\sigma\in\operatorname{Aut}_{\mathbb Q}(\operatorname{hostE})$. D36 then shows $\operatorname{galE}(\sigma)=y$.

---

## D39. `Formalism.FrobeniusOrbits.hostGalSpec`

The theorem `hostGalSpec` has no explicit arguments and proves the reference proposition

$$
\texttt{HostGalSpec}.
$$

Unfolding `HostGalSpec`, for all $e,q,d$, all `HypOdd(q,d)`, all number fields $L$ in `Type`, all $\zeta,a,b:L$, all $h:IsLayer(e+2,q,d,\zeta,a,b)$, and all

$$
\sigma\in\operatorname{Aut}_{\mathbb Q}(\operatorname{hostE}(\zeta,a,b)),
$$

one must prove four statements.

1. In $L$,

$$
\sigma(aE)
=
\bigl(((\operatorname{galE}_e(\sigma))_{1,1}:\mathbb Z^\times):\mathbb Z\bigr)\cdot a.
$$

2. In $L$,

$$
\sigma(bE)
=
\bigl(((\operatorname{galE}_e(\sigma))_{1,2}:\mathbb Z^\times):\mathbb Z\bigr)\cdot b.
$$

3. For every unit $u\in(\mathbb Z/2^{e+2}\mathbb Z)^\times$,

$$
(\operatorname{galE}_e(\sigma))_2=\operatorname{hcl}_e(u)
\quad\Longleftrightarrow\quad
\sigma(\operatorname{thE})
=
\zeta^{u_{\mathrm{val}}}+\zeta^{-1 u_{\mathrm{val}}}.
$$

4. For every $\tau\in\operatorname{Gal}(L/\mathbb Q)$ agreeing with $\sigma$ on `hostE` under the inclusion,

$$
\operatorname{galE}_e(\sigma)
=
\bigl((\operatorname{galMap}_{h.1}(a,b;\tau)_{2,1},
\operatorname{galMap}_{h.1}(a,b;\tau)_{2,2}),
\operatorname{hcl}_e(\operatorname{galMap}_{h.1}(a,b;\tau)_1)\bigr).
$$

The proof begins by lifting $\sigma$ to some $\tau\in\operatorname{Gal}(L/\mathbb Q)$ using D32. For the first two items it uses D36 to identify the signs in `galE` with the signs of $\tau$, and an auxiliary private lemma from the module: if a $\mathbb Q$-automorphism fixes $x^2$, then it sends $x$ to $(\operatorname{sgn} x)\cdot x$. Since $a^2=-q$ and $b^2=-d$ are rational, $\tau$ fixes $a^2$ and $b^2$, yielding the two formulas. For the third item, D36 reduces the left side to the `hcl` class of the `autToPow` coordinate. D7 says equality of `hcl` classes means the exponents are equal up to sign. D5 says the displayed trace equality has exactly the same “equal up to sign” condition. D15 relates $\tau(\zeta+\zeta^{-1})$ to the trace expression, and the pointwise agreement relates $\sigma(\operatorname{thE})$ to $\tau(\zeta+\zeta^{-1})$. The fourth item is exactly D36 applied to the given lift $\tau$.

---

## D40. `Formalism.FrobeniusOrbits.hostGaloisCore`

The theorem `hostGaloisCore` has no explicit arguments and proves

$$
\texttt{HostFixed}\ \wedge\ \texttt{HostGalois}\ \wedge\ \texttt{HostGalSpec}.
$$

The proof is the conjunction of D37 (`hostFixed`), D38 (`hostGalois`), and D39 (`hostGalSpec`).
