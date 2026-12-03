---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/InducedClassFunctionFromSubgroupEqFinsumCosets.lean"
declarations: ["GlobalTheory.BI.subgroupFunctionExtendByZero_conj_of_mem", "GlobalTheory.BI.out_mul_bijective"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d204daf4499b89be4193e3a1b3e1cf7084537dd01318d711922fc7d59324e426", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

The module is written inside the namespace `GlobalTheory.BI` and opens that same namespace. It is a `noncomputable` section. There are no ambient variables declared once for all: every declaration below introduces its own parameters. All type parameters occurring in the listed declarations are ordinary types in `Type` (universe 0), not arbitrary-universe types. Thus `L`, `G`, and the subgroup subtype `H` are all in `Type`.

The module uses the previously defined functions `GlobalTheory.BI.ext0` and `GlobalTheory.BI.ind`. For a subgroup $H\le G$, a function $\psi:H\to L$, and $g\in G$,

$$
\operatorname{ext0}(H,\psi)(g)=
\begin{cases}
\psi(g),&g\in H,\\
0,&g\notin H,
\end{cases}
$$

and

$$
\operatorname{ind}(H,\psi)(g)
=\frac1{|H|}\sum_{x\in G}^{\mathrm{fin}}
\operatorname{ext0}(H,\psi)(x^{-1}gx),
$$

where the sum is the finite sum notation used in the source. For a coset $q\in G/H$, `q.out` denotes a chosen representative in $G$ of the quotient class $q$. The quotient is the usual quotient by the subgroup $H$, with coset representatives, and no normality of $H$ is assumed.

### D1. `GlobalTheory.BI.subgroupFunctionExtendByZero_conj_of_mem`

Let $L$ be a type in `Type` with a field structure, and let $G$ be a type in `Type` with a group structure. The type parameters $L$ and $G$ are implicit. Let $H\le G$ be a subgroup, let $\psi:H\to L$, and assume

$$
\psi(x^{-1}hx)=\psi(h)
\qquad\text{for all }h,x\in H.
$$

For every $a\in G$ and every $y\in H$, one has

$$
\operatorname{ext0}(H,\psi)\bigl(y^{-1}ay\bigr)
=
\operatorname{ext0}(H,\psi)(a),
$$

where $y$ is regarded as an element of $G$ on the left-hand side.

Proof: Unfold the definition of `ext0` and split on whether $a\in H$.

If $a\in H$, then $y^{-1}ay\in H$ by closure of $H$ under inverses and multiplication. Both conditional branches therefore select the value of $\psi$. The resulting equality is exactly the conjugation-invariance hypothesis applied to $h=a\in H$ and $x=y\in H$.

If $a\notin H$, then $y^{-1}ay\notin H$: otherwise conjugating back by $y$, namely

$$
y\,(y^{-1}ay)\,y^{-1}=a,
$$

would put $a$ in $H$, because $y,y^{-1}\in H$. Hence both `ext0` values are $0$, so the equality holds.

### D2. `GlobalTheory.BI.out_mul_bijective`

Let $G$ be a type in `Type` with a group structure, and let $H\le G$ be any subgroup. The theorem states that the map

$$
(G/H)\times H\longrightarrow G,
\qquad
(q,h)\longmapsto q.\mathrm{out}\cdot h
$$

is bijective. Here $q.\mathrm{out}$ is the chosen representative in $G$ of the coset $q\in G/H$, and $h\in H$ is regarded as an element of $G$. The type parameter $G$ is implicit; the subgroup $H$ is explicit.

Proof: The theorem proves injectivity and surjectivity separately.

For injectivity, suppose

$$
q.\mathrm{out}\cdot y=q'.\mathrm{out}\cdot y'
$$

for $q,q'\in G/H$ and $y,y'\in H$. Projecting this equality to $G/H$, and using that right multiplication by an element of $H$ does not change the coset, together with the fact that the projection of $q.\mathrm{out}$ is $q$ (and similarly for $q'$), gives $q=q'$. After substituting $q'=q$, left cancellation in the group gives $y=y'$ as elements of $G$, hence as elements of the subtype $H$.

For surjectivity, take any $x\in G$, and let $q$ be its coset. The chosen representative of $q$ decomposes as

$$
q.\mathrm{out}=x\cdot y
$$

for some $y\in H$. Then the pair $(q,y^{-1})$ maps to

$$
q.\mathrm{out}\cdot y^{-1}=(x\cdot y)\cdot y^{-1}=x,
$$

so the map is surjective.

### D3. `GlobalTheory.BI.ind_eq_finsum_cosets`

For every type $L$ in `Type` with a field structure and with characteristic zero, for every finite group $G$ in `Type`, for every subgroup $H\le G$, and for every function $\psi:H\to L$ satisfying

$$
\psi(x^{-1}hx)=\psi(h)
\qquad\text{for all }h,x\in H,
$$

one has, for every $g\in G$,

$$
\operatorname{ind}(H,\psi)(g)
=
\sum_{q\in G/H}^{\mathrm{fin}}
\operatorname{ext0}(H,\psi)\bigl(q.\mathrm{out}^{-1}\,g\,q.\mathrm{out}\bigr).
$$

Here the right-hand side is the finite sum over the cosets of $H$ in $G$, and $q.\mathrm{out}$ is the chosen representative of the coset $q$. The parameters $L$ and $G$, the field and characteristic-zero assumptions, the group and finiteness assumptions, the subgroup $H$, the function $\psi$, the conjugation-invariance hypothesis, and the element $g$ occur in that order. The typeclass arguments are mathematical assumptions; $H,\psi$, the invariance hypothesis, and $g$ are explicit parameters.

Proof: The proof first obtains finite-type instances for $G$, for $G/H$, and for $H$ from the finiteness of $G$. It sets

$$
c=(\operatorname{Nat.card}H:L).
$$

Since $H$ is a subgroup, its cardinality is positive, and characteristic zero implies $c\ne 0$.

The definition of `ind` is unfolded. The finite sum over all $x\in G$ of

$$
\operatorname{ext0}(H,\psi)(x^{-1}gx)
$$

is reindexed using the bijection from D2,

$$
(G/H)\times H\to G,\qquad (q,y)\mapsto q.\mathrm{out}\cdot y.
$$

Thus the sum over $G$ becomes a double sum over $q\in G/H$ and $y\in H$.

For fixed $q$, D1 is applied with

$$
a=q.\mathrm{out}^{-1}gq.\mathrm{out}
$$

and with $y\in H$. Since

$$
(q.\mathrm{out}\cdot y)^{-1}g(q.\mathrm{out}\cdot y)
=
y^{-1}\bigl(q.\mathrm{out}^{-1}gq.\mathrm{out}\bigr)y,
$$

D1 shows that every term in the inner sum over $y\in H$ equals

$$
\operatorname{ext0}(H,\psi)\bigl(q.\mathrm{out}^{-1}gq.\mathrm{out}\bigr).
$$

There are $\operatorname{Nat.card}H$ such terms, so the inner sum equals

$$
c\cdot
\operatorname{ext0}(H,\psi)\bigl(q.\mathrm{out}^{-1}gq.\mathrm{out}\bigr).
$$

Therefore the total sum over $G$ equals

$$
c\cdot
\sum_{q\in G/H}^{\mathrm{fin}}
\operatorname{ext0}(H,\psi)\bigl(q.\mathrm{out}^{-1}gq.\mathrm{out}\bigr).
$$

Substituting this into the unfolded definition of `ind` gives

$$
c^{-1}\cdot
\left(
c\cdot
\sum_{q\in G/H}^{\mathrm{fin}}
\operatorname{ext0}(H,\psi)\bigl(q.\mathrm{out}^{-1}gq.\mathrm{out}\bigr)
\right).
$$

Since $c\ne 0$, the scalar factors cancel, yielding the stated equality.
