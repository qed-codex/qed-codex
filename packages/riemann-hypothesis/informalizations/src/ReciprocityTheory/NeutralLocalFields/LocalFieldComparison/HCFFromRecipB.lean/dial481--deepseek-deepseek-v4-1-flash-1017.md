---
module: "src/ReciprocityTheory/NeutralLocalFields/LocalFieldComparison/HCFFromRecipB.lean"
declarations: ["ReciprocityTheory.Neutral.Bridge.HCFR.infPart", "ReciprocityTheory.Neutral.Bridge.HCFR.finPart", "ReciprocityTheory.Neutral.Bridge.HCFR.inf_comp_ne_zero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7ec01f5c18a537b6e8533897fa2ce1a6d5ce27b8e532c37dba1065d68bf9cc4e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 10, "verified": 3, "wrong": 0}
---

# Setting

Work in the namespace `ReciprocityTheory.Neutral.Bridge.HCFR`. The module is a noncomputable section, so all definitions below are noncomputable. The ambient field $K$ is an explicit parameter required to be a type in $\mathrm{Type}$ (universe $0$), equipped with implicit assumptions making it a field and a number field. All further parameters appearing in the declarations below are explicit. The module opens `NumberField`, `IsDedekindDomain`, and `Neutral.B1`; it uses the corresponding standard notations for infinite places, completions, adele rings, finite and infinite adeles, ideles, ray units, and the maps `abRestrict` and `diagUnits` from the reference material. Some definitions and proofs use classical choice. The linter option at the top has no mathematical content.

For an infinite place $w$, write $K_w$ for its completion. Write

$$
\mathbb A_K=(\mathbb A_{K,\infty})\times(\mathbb A_{K,f})
$$

for the adele ring, where $\mathbb A_{K,\infty}$ is the product over all infinite places and $\mathbb A_{K,f}$ is the finite adele ring. Write

$$
I_K=\mathbb A_K^\times
$$

for the idele group `Ideles K`, and $C_K=I_K/\overline{K^\times}$ for the idele class group `IdeleClassGroup K`.

## D1. `ReciprocityTheory.Neutral.Bridge.HCFR.infIdele`

For a number field $K$ and an infinite place $w$, this is the monoid homomorphism

$$
\inf_w\colon K_w^\times \longrightarrow I_K.
$$

For a unit $x\in K_w^\times$, its image is the idele whose infinite component is the function on infinite places supported only at $w$, with value $x$ at $w$ and value $1$ at every other infinite place, and whose finite component is $1\in \mathbb A_{K,f}$. Thus

$$
\inf_w(x)=\Bigl(v\mapsto \begin{cases}x,&v=w,\\1,&v\ne w,\end{cases},\;1\Bigr).
$$

The one and multiplication maps are inherited componentwise from the product monoid structure.

## D2. `ReciprocityTheory.Neutral.Bridge.HCFR.infIdele_fst_self`

For every infinite place $w$ and every $x\in K_w^\times$, the infinite component at $w$ of $\inf_w(x)$ is $x$:

$$
(\inf_w(x))_{\infty,w}=x.
$$

The proof applies the equality for a singly supported function at its support point, after unfolding the first component of `infIdele`.

## D3. `ReciprocityTheory.Neutral.Bridge.HCFR.infIdele_fst_ne`

For infinite places $w,w'$ with $w'\ne w$, and for every $x\in K_w^\times$,

$$
(\inf_w(x))_{\infty,w'}=1.
$$

The proof applies the equality for a singly supported function away from its support point.

## D4. `ReciprocityTheory.Neutral.Bridge.HCFR.infIdele_snd`

For every infinite place $w$, every $x\in K_w^\times$, and every finite place $v$ of $K$,

$$
(\inf_w(x))_{f,v}=1.
$$

This holds by definition, since the finite component of $\inf_w(x)$ is the identity $1$.

## D5. `ReciprocityTheory.Neutral.Bridge.HCFR.infIdele_mem_rayUnits`

For every infinite place $w$ and every $x\in K_w^\times$,

$$
\inf_w(x)\in \operatorname{rayUnits}_K(\top,\varnothing),
$$

where $\top$ is the unit ideal of the ring of integers and $\varnothing$ is the empty set of infinite places.

The proof checks the two conditions defining ray units for the modulus $(\top,\varnothing)$. The condition indexed by the empty set of infinite places is vacuous. For each finite place $v$, the finite component is $1$ by D4, so its valuation is the valuation of $1$. For the approximation condition, one chooses $0$ in the top ideal; after substituting the finite component $1$, the difference $1-1$ is $0$, and the required inequality reduces to reflexivity.

## D6. `ReciprocityTheory.Neutral.Bridge.HCFR.isOpen_ker`

Let

$$
\operatorname{Art}\colon C_K\longrightarrow G_K^{\mathrm{ab}}
$$

be a continuous monoid homomorphism, where $G_K^{\mathrm{ab}}$ is `Field.absoluteGaloisGroupAbelianization K`. Let $E/K$ be an intermediate field of the algebraic closure with `IsFiniteAbelian K E`. Then the kernel of the composite

$$
I_K \xrightarrow{q} C_K \xrightarrow{\operatorname{Art}} G_K^{\mathrm{ab}}
\xrightarrow{\operatorname{abRestrict}_{E}} \operatorname{Gal}(E/K)
$$

is open as a subset of $I_K$. Here $q$ is the quotient map from ideles to the idele class group, with kernel the range of `diagUnits K`.

The proof first uses `abRestrict_mk` to identify the value of `abRestrict` on the class of an absolute Galois element $g$ with the restriction map $\operatorname{Gal}(\overline K/K)\to \operatorname{Gal}(E/K)$ applied to $g$. It then shows that the kernel of $\operatorname{abRestrict}_{E}$ in $G_K^{\mathrm{ab}}$ is exactly the image under the quotient map $G_K\to G_K^{\mathrm{ab}}$ of the fixing subgroup $E.\mathrm{fixingSubgroup}$. The equality uses `IntermediateField.restrictNormalHom_ker`. The fixing subgroup is open, and the quotient map is open, so this image is open in $G_K^{\mathrm{ab}}$. Finally, the kernel of the whole composite is the preimage of this open subgroup under the continuous map $\operatorname{Art}\circ q$, hence is open.

## D7. `ReciprocityTheory.Neutral.Bridge.HCFR.infPart`

This is the monoid homomorphism

$$
\operatorname{infPart}\colon \mathbb A_K\longrightarrow \mathbb A_K
$$

defined on a pair $(x_\infty,x_f)$ by

$$
(x_\infty,x_f)\mapsto (x_\infty,1).
$$

It keeps the infinite component and replaces the finite component by $1$. The unit and multiplication laws are checked componentwise.

## D8. `ReciprocityTheory.Neutral.Bridge.HCFR.finPart`

This is the monoid homomorphism

$$
\operatorname{finPart}\colon \mathbb A_K\longrightarrow \mathbb A_K
$$

defined on a pair $(x_\infty,x_f)$ by

$$
(x_\infty,x_f)\mapsto (1,x_f).
$$

It keeps the finite component and replaces the infinite component by $1$. The unit and multiplication laws are checked componentwise.

## D9. `ReciprocityTheory.Neutral.Bridge.HCFR.inf_comp_ne_zero`

For every idele $a\in I_K$ and every infinite place $w$,

$$
a_{\infty,w}\ne 0
$$

in the completion $K_w$.

The proof uses the unit identity $a a^{-1}=1$ in $I_K$. Applying the evaluation of the infinite component at $w$ gives

$$
a_{\infty,w}\,(a^{-1})_{\infty,w}=1.
$$

A product equal to $1$ has a nonzero left factor, so $a_{\infty,w}\ne0$.

## D10. `ReciprocityTheory.Neutral.Bridge.HCFR.infIdele_mem`

Let $N\le I_K$ be a subgroup, let $m$ be a natural number with $m>0$, and assume:

1. for every idele $x\in I_K$, one has $x^m\in N$;
2. for every real infinite place $w$, the idele $\inf_w(-1)$ belongs to $N$.

Then for every infinite place $w$ and every unit $y\in K_w^\times$,

$$
\inf_w(y)\in N.
$$

The proof first observes that for every $z\in K_w^\times$,

$$
\inf_w(z^m)=\inf_w(z)^m\in N
$$

by the hypothesis on $m$-th powers. It then splits into two cases.

If $w$ is real, use the ring equivalence $K_w\simeq \mathbb R$. For nonzero $y$, write its real image as either a positive $m$-th power or the negative of one:

$$
y=z^m \quad\text{or}\quad y=(-1)z^m.
$$

In the positive case use the preceding observation. In the negative case multiply the already known element $\inf_w(-1)\in N$ by $\inf_w(z^m)\in N$, using closure of $N$ under multiplication.

If $w$ is complex, use the ring equivalence $K_w\simeq \mathbb C$. Since $m>0$ and $\mathbb C$ is algebraically closed, every nonzero complex number has an $m$-th root, so $y=z^m$ for some $z\in K_w^\times$. The preceding observation then gives $\inf_w(y)\in N$.

## D11. `ReciprocityTheory.Neutral.Bridge.HCFR.fstU`

This is the monoid homomorphism

$$
\operatorname{fstU}\colon I_K\longrightarrow \mathbb A_{K,\infty}
$$

sending an idele $a$ to its infinite component $a_\infty$. It is the composite of the forgetful map $I_K\to \mathbb A_K$ and the first projection $\mathbb A_K\to \mathbb A_{K,\infty}$.

## D12. `ReciprocityTheory.Neutral.Bridge.HCFR.sndU`

This is the monoid homomorphism

$$
\operatorname{sndU}\colon I_K\longrightarrow \mathbb A_{K,f}
$$

sending an idele $a$ to its finite component $a_f$. It is the composite of the forgetful map $I_K\to \mathbb A_K$ and the second projection $\mathbb A_K\to \mathbb A_{K,f}$.

## D13. `ReciprocityTheory.Neutral.Bridge.HCFR.mem_of_pow`

Let $N\le I_K$ be a subgroup, let $m$ be a natural number with $m>0$, and assume:

1. for every idele $x\in I_K$, one has $x^m\in N$;
2. for every real infinite place $w$, the idele $\inf_w(-1)$ belongs to $N$.

If $a\in I_K$ has finite component equal to $1$,

$$
a_f=1,
$$

then $a\in N$.

The proof defines, for each infinite place $w$, a unit

$$
x_w\in K_w^\times
$$

whose underlying element is $a_{\infty,w}$. This is possible because D9 shows $a_{\infty,w}\ne0$. It then proves the idele identity

$$
a=\prod_{w} \inf_w(x_w),
$$

where the product is finite over all infinite places. Equality is checked componentwise. For the infinite components, at a fixed place $w'$, all factors $\inf_w(x_w)$ with $w\ne w'$ have value $1$ at $w'$ by D3, while the factor $\inf_{w'}(x_{w'})$ has value $x_{w'}=a_{\infty,w'}$ by D2. For the finite component, every factor $\inf_w(x_w)$ has finite component $1$ by D4, and the product is therefore $1$, matching the hypothesis $a_f=1$. Thus $a$ is the product of the finitely many elements $\inf_w(x_w)$. Each of these lies in $N$ by D10, and $N$ is closed under finite products, so $a\in N$.
