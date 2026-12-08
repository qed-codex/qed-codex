---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/AdjoinCycZeta.lean"
declarations: ["Formalism.HC.HostRaw.EQ", "Formalism.HC.HostRaw.FI", "Formalism.HC.HostRaw.FQ", "Formalism.HC.HostRaw.mem_EQ", "Formalism.HC.HostRaw.ActsAs", "Formalism.HC.HostRaw.CondEQ", "Formalism.HC.HostRaw.nonempty_emb", "Formalism.HC.HostRaw.exists_aut", "Formalism.HC.HostRaw.range_eq", "Formalism.HC.HostRaw.aut_mem_F", "Formalism.HC.HostRaw.map_FI", "Formalism.HC.HostRaw.mem_F_iff", "Formalism.HC.HostRaw.map_K", "Formalism.HC.HostRaw.mem_K_iff", "Formalism.HC.HostRaw.FQ_le_EQ", "Formalism.HC.HostRaw.KQ_le_EQ", "Formalism.HC.HostRaw.fin_EQ", "Formalism.HC.HostRaw.normal_EQ", "Formalism.HC.HostRaw.fin_FQ", "Formalism.HC.HostRaw.FQ_real", "Formalism.HC.HostRaw.actsAs_of_one", "Formalism.HC.HostRaw.ActsAs.unique", "Formalism.HC.HostRaw.ActsAs.label_unique", "Formalism.HC.HostRaw.ActsAs.sqrt_d", "Formalism.HC.HostRaw.adjoin_cycZeta", "Formalism.HC.HostRaw.EQ_le_cycQ", "Formalism.HC.HostRaw.artin", "Formalism.HC.HostRaw.artin_apply"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "dc7be0b3be3ab0de9ee125d9576d07621d6d472b50096c31d75c017cdf575517", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 31, "undecided": 3, "verified": 28, "wrong": 0}
---

# Setting

The module is a noncomputable section. It works in the namespace `Formalism.HC.HostRaw`, with `open IntermediateField NumberField` and `open Formalism.FrobeniusOrbits Formalism.L2.Host`.

Throughout, $\varphi$ is a `Frame` (implicitly quantified), and $H$ is a `HostRaw \varphi`. From the reference material, $H$ supplies in particular $H.E$, $H.F$, $H.K$, $H.\mathrm{condN}$, $H.\mathrm{gal}$, $H.\mathrm{sqd}$, $H.\mathrm{art}$, $H.\mathrm{cycEmb}$, and $H.\mathrm{cycZeta}$. Also $Qb$ is the algebraic closure of $\mathbb Q$, $Fld$ is the type of intermediate fields $\mathbb Q\subseteq Qb$, and `cycQ`, `KQ`, `mus`, `sqrts`, `IsCond`, and `restr` are as in the reference material.

All ordinary mathematical objects in this module live in Lean’s `Type` (universe 0): $H.E$, $Qb$, intermediate fields such as $H.EQ$ and $H.FQ$, and the automorphism/equivalence types. The structure `HostRaw \varphi` itself is in `Type 1` because it contains a field $E:\mathrm{Type}$. The parameter $H$ is explicit in D1–D22, implicit in D23–D26, and explicit again in D27–D31. The parameter $\varphi$ is implicit throughout.

D1. `Formalism.HC.HostRaw.EQ`

For $\varphi$ and $H$, this is the noncomputable definition

$$
H.EQ \;=\; \bigvee_{j:H.E\to_{\mathbb Q}Qb} j.\mathrm{fieldRange}
$$

in the type $Fld$ of intermediate fields $\mathbb Q\subseteq Qb$. The supremum is over all $\mathbb Q$-algebra homomorphisms $j$ from $H.E$ to $Qb$, and $j.\mathrm{fieldRange}$ is the image intermediate field of $j$. Here $H$ is explicit; $\varphi$ is implicit.

D2. `Formalism.HC.HostRaw.FI`

For $H$, this is the intermediate field $\mathbb Q\subseteq H.E$ whose underlying subfield is $H.F$ (the maximal real subfield of $H.E$). It is obtained from the subfield $H.F$ by giving it the rational algebra structure inherited from $H.E$; the required proof that every rational scalar lies in $H.F$ is supplied by the fact that subfields contain the rationals. Thus

$$
H.FI : \mathrm{IntermediateField}\ \mathbb Q\ H.E.
$$

The parameter $H$ is explicit.

D3. `Formalism.HC.HostRaw.FQ`

For $H$, this is the noncomputable definition

$$
H.FQ \;=\; \bigvee_{j:H.E\to_{\mathbb Q}Qb} (H.FI).\mathrm{map}(j)
$$

in $Fld$. It is the supremum, over all embeddings $j:H.E\to_{\mathbb Q}Qb$, of the image of the intermediate field $H.FI$ under $j$. The parameter $H$ is explicit.

D4. `Formalism.HC.HostRaw.mem_EQ`

For every $\mathbb Q$-algebra homomorphism $j:H.E\to_{\mathbb Q}Qb$ and every $x:H.E$,

$$
j(x)\in H.EQ.
$$

Here $H.EQ$ is viewed as a subset of $Qb$. The proof uses the definition of $H.EQ$ as the supremum of the intermediate fields $j.\mathrm{fieldRange}$: the element $j(x)$ lies in $j.\mathrm{fieldRange}$, and every member of this range lies in the supremum. The parameter $H$ is explicit; $j$ and $x$ are explicit.

D5. `Formalism.HC.HostRaw.ActsAs`

For $H$, a $\mathbb Q$-algebra homomorphism

$$
s:H.EQ\to_{\mathbb Q}Qb
$$

and an element $g:\varphi.GG$, the proposition $H.\mathrm{ActsAs}(s,g)$ is defined to mean: for every $j:H.E\to_{\mathbb Q}Qb$ and every $x:H.E$,

$$
s\bigl(\langle j(x),\,H.\mathrm{mem\_EQ}(j,x)\rangle\bigr)
=
j\bigl(H.\mathrm{gal}^{-1}(g)(x)\bigr).
$$

Thus $s$ acts on the element of $H.EQ$ represented by $j(x)$ exactly as $j$ acts after applying the automorphism of $H.E$ corresponding to $g$ under $H.\mathrm{gal}^{-1}$. The parameters $s$ and $g$ are explicit; $H$ is explicit.

D6. `Formalism.HC.HostRaw.CondEQ`

For $H$, this is the proposition

$$
H.\mathrm{CondEQ} \;=\; \mathrm{IsCond}(H.EQ,H.\mathrm{condN}),
$$

using the reference predicate `IsCond`. The parameter $H$ is explicit.

D7. `Formalism.HC.HostRaw.nonempty_emb`

For $H$, there exists a $\mathbb Q$-algebra homomorphism $H.E\to_{\mathbb Q}Qb$:

$$
\mathrm{Nonempty}(H.E\to_{\mathbb Q}Qb).
$$

The proof uses `IsAlgClosed.lift`, which gives an embedding of the field $H.E$ into the algebraically closed field $Qb$. The parameter $H$ is explicit.

D8. `Formalism.HC.HostRaw.exists_aut`

For $H$ and two $\mathbb Q$-algebra homomorphisms $j,j':H.E\to_{\mathbb Q}Qb$, there exists a $\mathbb Q$-algebra automorphism $\sigma:H.E\simeq_{\mathbb Q}H.E$ such that for every $x:H.E$,

$$
j'(x)=j(\sigma(x)).
$$

The proof uses the Galois hypothesis $H.\mathrm{galois}$. The map

$$
\sigma\mapsto j\circ \sigma
$$

from automorphisms of $H.E$ to embeddings $H.E\to Qb$ is injective because $j$ is injective. It is bijective by comparing cardinalities using `AlgHom.card` and `IsGalois.card_aut_eq_finrank`. Hence the embedding $j'$ occurs as $j\circ\sigma$ for some $\sigma$, which gives the stated pointwise equality. The parameters $j$ and $j'$ are explicit; $H$ is explicit.

D9. `Formalism.HC.HostRaw.range_eq`

For every $j:H.E\to_{\mathbb Q}Qb$,

$$
j.\mathrm{fieldRange}=H.EQ.
$$

The proof has two inclusions. The inclusion $j.\mathrm{fieldRange}\le H.EQ$ is immediate from the definition of $H.EQ$ as the supremum. Conversely, for any other embedding $j'$, D8 gives $\sigma$ with $j'(x)=j(\sigma(x))$ for all $x$, so $j'.\mathrm{fieldRange}\le j.\mathrm{fieldRange}$. Taking the supremum over all $j'$ gives $H.EQ\le j.\mathrm{fieldRange}$. The parameter $j$ is explicit; $H$ is explicit.

D10. `Formalism.HC.HostRaw.aut_mem_F`

For every $\sigma:H.E\simeq_{\mathbb Q}H.E$ and every $x:H.E$, if $x\in H.F$, then

$$
\sigma(x)\in H.F.
$$

The proof uses the description of membership in the maximal real subfield $H.F$: to check $\sigma(x)\in H.F$, one checks that for every complex embedding $\psi:H.E\to\mathbb C$, the value $\psi(\sigma(x))$ is real; this follows by applying the hypothesis $x\in H.F$ to the composite embedding $\psi\circ\sigma$. The parameters $\sigma$ and $x$ are explicit; the hypothesis $x\in H.F$ is explicit.

D11. `Formalism.HC.HostRaw.map_FI`

For every $j:H.E\to_{\mathbb Q}Qb$,

$$
(H.FI).\mathrm{map}(j)=H.FQ.
$$

The proof is analogous to D9. One inclusion follows from the definition of $H.FQ$ as a supremum. For the reverse inclusion, given another embedding $j'$, D8 supplies $\sigma$ with $j'(x)=j(\sigma(x))$. If $x\in H.FI$, then D10 gives $\sigma(x)\in H.FI$, so every element of the image of $H.FI$ under $j'$ lies in the image under $j$. Taking the supremum over $j'$ gives the result. The parameter $j$ is explicit; $H$ is explicit.

D12. `Formalism.HC.HostRaw.mem_F_iff`

For every $j:H.E\to_{\mathbb Q}Qb$ and every $x:H.E$,

$$
x\in H.F \quad\Longleftrightarrow\quad j(x)\in H.FQ.
$$

The proof rewrites $H.FQ$ as $(H.FI).\mathrm{map}(j)$ using D11, then uses the characterization of membership in an image intermediate field. The forward direction sends $x$ to its image $j(x)$. The reverse direction uses injectivity of $j$ to identify a preimage in $H.FI$ with $x$. The parameters $j$ and $x$ are explicit; $H$ is explicit.

D13. `Formalism.HC.HostRaw.map_K`

For every $j:H.E\to_{\mathbb Q}Qb$,

$$
(H.K).\mathrm{map}(j)=KQ(H.d).
$$

Here $H.K$ is the intermediate field $\mathbb Q(H.\mathrm{sqd})$, and $KQ(H.d)$ is the reference quadratic field generated by a square root of $-H.d$. The proof first computes

$$
j(H.\mathrm{sqd})^2=-(H.d)
$$

in $Qb$, using $H.\mathrm{sqd}^2=-(H.d)$ in $H.E$. It then applies the reference result `Formalism.L2.Host.sqQ_eq` to identify the image of the adjoining field $\mathbb Q(H.\mathrm{sqd})$ with the field generated by this square root. The parameter $j$ is explicit; $H$ is explicit.

D14. `Formalism.HC.HostRaw.mem_K_iff`

For every $j:H.E\to_{\mathbb Q}Qb$ and every $x:H.E$,

$$
x\in H.K \quad\Longleftrightarrow\quad j(x)\in KQ(H.d).
$$

The proof rewrites $KQ(H.d)$ as $(H.K).\mathrm{map}(j)$ using D13, then argues as in D12 using injectivity of $j$. The parameters $j$ and $x$ are explicit; $H$ is explicit.

D15. `Formalism.HC.HostRaw.FQ_le_EQ`

For $H$,

$$
H.FQ\le H.EQ
$$

as intermediate fields of $Qb$. The proof takes the supremum defining $H.FQ$: each image field $(H.FI).\mathrm{map}(j)$ is contained in $H.EQ$ because every element of the form $j(x)$ lies in $H.EQ$ by D4. Hence the supremum is contained in $H.EQ$. The parameter $H$ is explicit.

D16. `Formalism.HC.HostRaw.KQ_le_EQ`

For $H$,

$$
KQ(H.d)\le H.EQ.
$$

The proof chooses an embedding $j:H.E\to_{\mathbb Q}Qb$ using D7. By D13, $KQ(H.d)=(H.K).\mathrm{map}(j)$. Every element of this image is $j(x)$ for some $x\in H.K$, hence lies in $H.EQ$ by D4. The parameter $H$ is explicit.

D17. `Formalism.HC.HostRaw.jOf`

For every $j:H.E\to_{\mathbb Q}Qb$, this is a $\mathbb Q$-algebra equivalence

$$
H.jOf(j):H.E\simeq_{\mathbb Q}H.EQ,
$$

where $H.EQ$ is viewed as a type via its coercion to a subtype of $Qb$. It maps $x:H.E$ to the element $\langle j(x),H.\mathrm{mem\_EQ}(j,x)\rangle$ of $H.EQ$. The proof of bijectivity is as follows: injectivity follows from injectivity of $j$; surjectivity follows from D9, which says $j.\mathrm{fieldRange}=H.EQ$, so every element of $H.EQ$ is $j(x)$ for some $x$. The parameters $H$ and $j$ are explicit.

D18. `Formalism.HC.HostRaw.jOf_coe`

For every $j:H.E\to_{\mathbb Q}Qb$ and every $x:H.E$,

$$
\bigl(H.jOf(j)(x):Qb\bigr)=j(x).
$$

This is the defining formula of D17 and holds by reflexivity. The parameters $j$ and $x$ are explicit; $H$ is explicit.

D19. `Formalism.HC.HostRaw.fin_EQ`

For $H$, this is the instance

$$
\mathrm{FiniteDimensional}\ \mathbb Q\ H.EQ.
$$

The proof chooses an embedding $j$ using D7 and transports finite-dimensionality across the algebra equivalence $H.jOf(j)$ from D17; $H.E$ is finite-dimensional over $\mathbb Q$ because it is a number field. The parameter $H$ is explicit.

D20. `Formalism.HC.HostRaw.normal_EQ`

For $H$, this is the instance

$$
\mathrm{Normal}\ \mathbb Q\ H.EQ.
$$

The proof chooses an embedding $j$ using D7, uses the Galois hypothesis $H.\mathrm{galois}$ for $H.E$, and transports normality across the algebra equivalence $H.jOf(j)$ from D17 using `Normal.of_algEquiv`. The parameter $H$ is explicit.

D21. `Formalism.HC.HostRaw.fin_FQ`

For $H$, this is the instance

$$
\mathrm{FiniteDimensional}\ \mathbb Q\ H.FQ.
$$

The proof uses the inclusion $H.FQ\le H.EQ$ from D15. This inclusion is injective as a ring map, and $H.EQ$ is finite-dimensional over $\mathbb Q$ by D19, so $H.FQ$ is finite-dimensional over $\mathbb Q$. The parameter $H$ is explicit.

D22. `Formalism.HC.HostRaw.FQ_real`

For every ring homomorphism $\tau:Qb\to\mathbb C$ and every $y:Qb$, if $y\in H.FQ$, then

$$
\overline{\tau(y)}=\tau(y),
$$

where complex conjugation is `starRingEnd ℂ`. In other words, every embedding of $H.FQ$ into $\mathbb C$ has real image. The proof chooses an embedding $j:H.E\to_{\mathbb Q}Qb$ using D7 and rewrites $y$ as $j(x)$ for some $x\in H.FI$ using D11. The element $x$ lies in the maximal real subfield $H.F$, so applying its defining reality property to the composite embedding $\tau\circ j$ gives the conclusion. The parameters $\tau$ and $y$ are explicit; the hypothesis $y\in H.FQ$ is explicit; $H$ is explicit.

D23. `Formalism.HC.HostRaw.actsAs_of_one`

Here $H$ is implicit. Let $s:H.EQ\to_{\mathbb Q}Qb$, $g:\varphi.GG$, and let $j:H.E\to_{\mathbb Q}Qb$. Suppose that for every $x:H.E$,

$$
s\bigl(\langle j(x),H.\mathrm{mem\_EQ}(j,x)\rangle\bigr)
=
j\bigl(H.\mathrm{gal}^{-1}(g)(x)\bigr).
$$

Then

$$
H.\mathrm{ActsAs}(s,g).
$$

The proof checks the defining property of `ActsAs` for an arbitrary embedding $j'$. By D8, there is $\sigma:H.E\simeq_{\mathbb Q}H.E$ with $j'(x)=j(\sigma(x))$ for all $x$. Substituting this into the hypothesis and using that all automorphisms of $H.E$ commute with one another (the reference result `Formalism.HC.HostRaw.gal_comm`) gives the required equality for $j'$. The parameters $j$ and the hypothesis are explicit; $s$, $g$, and $H$ are implicit.

D24. `Formalism.HC.HostRaw.ActsAs.unique`

Here $H$ is implicit. For $s,s':H.EQ\to_{\mathbb Q}Qb$ and $g:\varphi.GG$, if

$$
H.\mathrm{ActsAs}(s,g)
\quad\text{and}\quad
H.\mathrm{ActsAs}(s',g),
$$

then

$$
s=s'.
$$

The proof chooses an embedding $j$ using D7. Since $H.jOf(j)$ is surjective, every $y:H.EQ$ is of the form $H.jOf(j)(x)$. Evaluating the two `ActsAs` hypotheses at $j$ and $x$ gives the same value $j(H.\mathrm{gal}^{-1}(g)(x))$, so $s(y)=s'(y)$ for all $y$. The parameters $s,s',g$ and the two hypotheses are explicit in the statement; $H$ is implicit.

D25. `Formalism.HC.HostRaw.ActsAs.label_unique`

Here $H$ is implicit. For $s:H.EQ\to_{\mathbb Q}Qb$ and $g,g':\varphi.GG$, if

$$
H.\mathrm{ActsAs}(s,g)
\quad\text{and}\quad
H.\mathrm{ActsAs}(s,g'),
$$

then

$$
g=g'.
$$

The proof chooses an embedding $j$ using D7. For every $x:H.E$, the two `ActsAs` hypotheses give

$$
j\bigl(H.\mathrm{gal}^{-1}(g)(x)\bigr)
=
s\bigl(\langle j(x),\dots\rangle\bigr)
=
j\bigl(H.\mathrm{gal}^{-1}(g')(x)\bigr).
$$

Since $j$ is injective, $H.\mathrm{gal}^{-1}(g)(x)=H.\mathrm{gal}^{-1}(g')(x)$ for all $x$. Thus $H.\mathrm{gal}^{-1}(g)=H.\mathrm{gal}^{-1}(g')$, and applying the injective map $H.\mathrm{gal}^{-1}$ gives $g=g'$. The parameters $s,g,g'$ and the two hypotheses are explicit; $H$ is implicit.

D26. `Formalism.HC.HostRaw.ActsAs.sqrt_d`

Here $H$ is implicit. Let $s:H.EQ\to_{\mathbb Q}Qb$, $g:\varphi.GG$, and suppose

$$
H.\mathrm{ActsAs}(s,g).
$$

Let $x:H.EQ$, and suppose

$$
(x:Qb)\in \mathrm{sqrts}(-(H.d:\mathbb Z)),
$$

i.e. $x^2=-H.d$ in $Qb$. Then

$$
s(x)=\bigl((g_{1,2}:\mathbb Z^\times):\mathbb Z\bigr)\cdot x
$$

in $Qb$, where $g_{1,2}$ is the second $\mathbb Z^\times$-component of $g$ (the first component of $g$ lies in $\mathbb Z^\times\times\mathbb Z^\times$). The proof chooses an embedding $j$ using D7 and writes $x=j(y)$ for some $y:H.E$. From $x^2=-H.d$ and $H.\mathrm{sqd}^2=-H.d$, injectivity of $j$ gives $y^2=H.\mathrm{sqd}^2$, hence $y=H.\mathrm{sqd}$ or $y=-H.\mathrm{sqd}$. In either case, the defining `ActsAs` equality and the reference hypothesis $H.\mathrm{gal\_sqd}$ compute $s(x)$ as the stated integer multiple of $x$. The parameters $s,g$, the hypothesis $H.\mathrm{ActsAs}(s,g)$, $x$, and the square-root membership are explicit; $H$ is implicit.

D27. `Formalism.HC.HostRaw.actsAs_gal`

Here $H$ is explicit. Let $j:H.E\to_{\mathbb Q}Qb$ and $\sigma:H.E\simeq_{\mathbb Q}H.E$. Define

$$
s=j\circ\sigma\circ (H.jOf(j))^{-1}
$$

as a $\mathbb Q$-algebra homomorphism $H.EQ\to_{\mathbb Q}Qb$. Then

$$
H.\mathrm{ActsAs}(s,H.\mathrm{gal}(\sigma)).
$$

The proof applies D23 with the fixed embedding $j$. For $x:H.E$, the inverse equivalence $(H.jOf(j))^{-1}$ sends $H.jOf(j)(x)$ back to $x$, so $s$ sends the element represented by $j(x)$ to $j(\sigma(x))$. Since $H.\mathrm{gal}^{-1}(H.\mathrm{gal}(\sigma))=\sigma$, this is exactly the required equality. The parameters $j$ and $\sigma$ are explicit; $H$ is explicit.

D28. `Formalism.HC.HostRaw.adjoin_cycZeta`

Here $H$ is explicit. Let $H.\mathrm{cycZeta}$ be the chosen primitive root in the cyclotomic field `Cond.Cyc H.condN`. Then the intermediate field of `Cond.Cyc H.condN` generated over $\mathbb Q$ by the singleton $\{H.\mathrm{cycZeta}\}$ is the whole field:

$$
\mathrm{IntermediateField.adjoin}_{\mathbb Q}(\{H.\mathrm{cycZeta}\})=\top.
$$

The proof uses the reference fact that $H.\mathrm{cycZeta}$ is primitive of order $H.\mathrm{condN}$, hence the cyclotomic extension is generated by it, via `IsCyclotomicExtension.adjoin_primitive_root_eq_top`. It then compares the algebra-adjoin with the intermediate-field adjoin. The parameter $H$ is explicit.

D29. `Formalism.HC.HostRaw.EQ_le_cycQ`

Here $H$ is explicit. Then

$$
H.EQ\le \mathrm{cycQ}(H.\mathrm{condN})
$$

as intermediate fields of $Qb$. The proof chooses a $\mathbb Q$-algebra homomorphism

$$
\kappa:\mathrm{Cond.Cyc}(H.\mathrm{condN})\to_{\mathbb Q}Qb
$$

using algebraic closedness. The image of the primitive root $\kappa(H.\mathrm{cycZeta})$ is again primitive of order $H.\mathrm{condN}$. Using D28 and the reference identification `Formalism.L2.Host.cycQ_eq`, one obtains

$$
\kappa.\mathrm{fieldRange}=\mathrm{cycQ}(H.\mathrm{condN}).
$$

By D9 applied to $\kappa\circ H.\mathrm{cycEmb}$, the field $H.EQ$ is the image of $H.E$ under $\kappa\circ H.\mathrm{cycEmb}$. Therefore $H.EQ$ is contained in the image of $\kappa$, namely $\mathrm{cycQ}(H.\mathrm{condN})$. The parameter $H$ is explicit.

D30. `Formalism.HC.HostRaw.artin`

Here $H$ is explicit. Let $s:Qb\simeq_{\mathbb Q}Qb$, let $u$ be a unit of $\mathbb Z/H.\mathrm{condN}\mathbb Z$, and suppose

$$
\forall z\in \mathrm{mus}(H.\mathrm{condN}),\quad
s(z)=z^{u_{\mathrm{val}}},
$$

where $u_{\mathrm{val}}$ is the natural representative of $u$. Then

$$
H.\mathrm{ActsAs}\bigl(\mathrm{restr}(H.EQ,s),\,H.\mathrm{art}(u)\bigr).
$$

The proof chooses a lift

$$
\kappa:\mathrm{Cond.Cyc}(H.\mathrm{condN})\to_{\mathbb Q}Qb.
$$

Using the reference result `Formalism.FrobeniusOrbits.Cond.aut`, choose an automorphism $\tau$ of the cyclotomic field such that $\tau(w)=w^{u_{\mathrm{val}}}$ for every $H.\mathrm{condN}$-th root of unity $w$. The hypothesis on $s$ and the primitivity of $H.\mathrm{cycZeta}$ imply that

$$
s\circ\kappa=\kappa\circ\tau
$$

on the whole cyclotomic field, because the two sides agree on the generator $H.\mathrm{cycZeta}$ and the cyclotomic field is generated by it. One then applies D23 with the embedding $\kappa\circ H.\mathrm{cycEmb}$. For $x:H.E$, the equality $s(\kappa(H.\mathrm{cycEmb}(x)))=\kappa(\tau(H.\mathrm{cycEmb}(x)))$ and the defining property $H.\mathrm{art\_spec}$ of $H.\mathrm{art}$ give

$$
s(\kappa(H.\mathrm{cycEmb}(x)))
=
\kappa\bigl(H.\mathrm{cycEmb}(H.\mathrm{gal}^{-1}(H.\mathrm{art}(u))(x))\bigr).
$$

This is precisely the `ActsAs` condition. The parameters $s$, $u$, the hypothesis on $s$, and (implicitly) $H$ are explicit in the statement.

D31. `Formalism.HC.HostRaw.artin_apply`

Here $H$ is explicit. Let $s:Qb\simeq_{\mathbb Q}Qb$, let $u$ be a unit of $\mathbb Z/H.\mathrm{condN}\mathbb Z$, suppose

$$
\forall z\in \mathrm{mus}(H.\mathrm{condN}),\quad
s(z)=z^{u_{\mathrm{val}}},
$$

and let $j:H.E\to_{\mathbb Q}Qb$ and $x:H.E$. Then

$$
s(j(x))=j\bigl(H.\mathrm{gal}^{-1}(H.\mathrm{art}(u))(x)\bigr).
$$

This is the explicit evaluation of the `ActsAs` conclusion from D30 at the embedding $j$ and the element $x$. The proof is immediate from D30 by unfolding the restriction map and the definition of `ActsAs`. The parameters $s$, $u$, the hypothesis on $s$, $j$, and $x$ are explicit; $H$ is explicit.
