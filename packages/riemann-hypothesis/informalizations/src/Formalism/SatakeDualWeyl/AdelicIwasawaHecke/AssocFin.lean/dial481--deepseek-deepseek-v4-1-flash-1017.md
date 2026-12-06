---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/AssocFin.lean"
declarations: ["Formalism.UG.P.finite_supp_translate", "Formalism.UG.P.finite_supp_inv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c7e78ab2cccded43089c900b8e653d69badb2051eaa99dbf76fb84f10e856bb6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 2, "wrong": 2}
---

# Setting

The module is a `noncomputable` section in the namespace `Formalism.UG.P`, and it opens `Formalism.UG`. Throughout, let $G$ be a type in `Type` (universe $0$) with a group structure, and let $K$ be an explicit subgroup of $G$. No normality of $K$ is assumed. The quotient $G \! / \! K$ is the type of left cosets of $K$ in $G$, and $K$ acts on it by left multiplication.

The module uses two private auxiliary definitional equalities about this action: for $g,x:G$, the coset $g \cdot (xK)$ is $(gx)K$, and for $k:K$, the coset $k \cdot (xK)$ is $(k x)K$.

All type parameters in the declarations below lie in `Type` (universe $0$). In particular, $G$ and the coefficient type $k$ are types in `Type`. The hypotheses `IsCommensurated K` and `FinDosetSupp K f` are the reference notions of `Formalism.UG.IsCommensurated` and `Formalism.UG.FinDosetSupp`.

---

## D1. `Formalism.UG.P.stabilizer_coset_eq`

Let $G$ be a group, $K\le G$, and let $s:G$. The theorem states that the stabilizer in $K$ of the left coset $sK\in G/K$, under the left action of $K$ on $G/K$, is equal to the subgroup of $K$ consisting of those $k\in K$ which lie in the conjugate $sKs^{-1}$. Precisely,

$$
\operatorname{Stab}_{K}(sK)
=
\{\, k\in K \mid k\in sKs^{-1} \,\}.
$$

In Lean notation, the right-hand side is

$$
(K.\mathrm{map}(\operatorname{conj}_s)).\mathrm{subgroupOf}(K),
$$

where $\operatorname{conj}_s(t)=s t s^{-1}$, and `subgroupOf K` views the image as a subgroup of $K$ by intersecting with $K$.

The parameters are: $G$ implicit with its group instance implicit; $K$ explicit; $s$ explicit.

Proof: For $k\in K$, $k$ stabilizes $sK$ exactly when $k\cdot sK=sK$, equivalently $(ks)^{-1}s\in K$, i.e. $s^{-1}k^{-1}s\in K$. Taking inverses, this is equivalent to $s^{-1}ks\in K$. If this holds, then $k=s(s^{-1}ks)s^{-1}\in sKs^{-1}$. Conversely, if $k=s t s^{-1}$ with $t\in K$, then $s^{-1}k^{-1}s=t^{-1}\in K$, so $k$ stabilizes $sK$. The proof uses the two quotient-action computations and quotient equality in $G/K$.

---

## D2. `Formalism.UG.P.orbit_coset_finite`

Let $G$ be a group, $K\le G$, assume `IsCommensurated K`, and let $s:G$. The theorem states that the orbit of the coset $sK$ under the left action of $K$ on $G/K$ is finite:

$$
\operatorname{Orb}_{K}(sK)
=
\{\, k\cdot sK \mid k\in K \,\}
$$

is a finite set of cosets.

The parameters are: $G$ implicit with group instance implicit; $K$ explicit; the commensuration hypothesis $h_K:\text{IsCommensurated }K$ explicit; $s$ explicit.

Proof: The hypothesis `IsCommensurated K` applied to $s$ gives that the relative index of $sKs^{-1}$ with $K$ is nonzero, equivalently that the index in $K$ of the subgroup from D1 is nonzero. By D1, this subgroup is exactly the stabilizer of $sK$. A nonzero index gives that the quotient of $K$ by this stabilizer is finite. The orbit-stabilizer equivalence identifies the $K$-orbit of $sK$ with that quotient, so the orbit is finite.

---

## D3. `Formalism.UG.P.finite_supp_translate`

Let $G$ be a group, $K\le G$, assume `IsCommensurated K`, let $k$ be a type in `Type` with a zero element, let $f:G\to k$, assume `FinDosetSupp K f`, and let $h:G$. The theorem states that the set of left cosets $x\in G/K$ for which the translated representative value $f(h\cdot x.\mathrm{out})$ is nonzero is finite:

$$
\{\, x\in G/K \mid f(h\cdot x.\mathrm{out})\neq 0 \,\}
$$

is finite. Here $x.\mathrm{out}$ denotes the chosen representative of the coset $x$.

The parameters are: $G$ implicit with group instance implicit; $K$ explicit; $h_K:\text{IsCommensurated }K$ explicit; $k$ implicit with `Zero k` instance implicit; $f$ explicit; $h_f:\text{FinDosetSupp }K f$ explicit; $h$ explicit. No additive structure on $k$ is assumed.

Proof: From `FinDosetSupp K f`, choose a finite set $S\subseteq G$ such that every nonzero value of $f$ occurs on an element of a double coset $K s K$ with $s\in S$. For each $s\in S$, D2 gives that the $K$-orbit of $sK$ is finite. Its image under the left translation by $h^{-1}$ is therefore finite. The union over the finite set $S$ of these finitely many images is finite.

To see the union covers the target set, suppose $f(h\cdot x.\mathrm{out})\neq0$. By the choice of $S$, there are $s\in S$ and $a,b\in K$ such that

$$
h\cdot x.\mathrm{out}=a s b.
$$

Then, in the quotient $G/K$, the coset $x$ equals

$$
x = h^{-1}\cdot (a\cdot sK),
$$

because $b\in K$ does not change the left coset. Thus $x$ lies in the image under $h^{-1}$ of the orbit of $sK$. Hence the target set is contained in the finite union and is finite.

---

## D4. `Formalism.UG.P.finite_supp_inv`

Let $G$ be a group, $K\le G$, assume `IsCommensurated K`, let $k$ be a type in `Type` with a zero element, let $f:G\to k$, assume `FinDosetSupp K f`, and let $g:G$. The theorem states that the set of left cosets $y\in G/K$ for which $f(y.\mathrm{out}^{-1}\cdot g)$ is nonzero is finite:

$$
\{\, y\in G/K \mid f(y.\mathrm{out}^{-1}\cdot g)\neq 0 \,\}
$$

is finite. Again $y.\mathrm{out}$ denotes the chosen representative of the coset $y$.

The parameters are: $G$ implicit with group instance implicit; $K$ explicit; $h_K:\text{IsCommensurated }K$ explicit; $k$ implicit with `Zero k` instance implicit; $f$ explicit; $h_f:\text{FinDosetSupp }K f$ explicit; $g$ explicit.

Proof: As in D3, choose a finite set $S\subseteq G$ such that every nonzero value of $f$ lies in some double coset $K s K$ with $s\in S$. For each $s\in S$, apply D2 to the element $s^{-1}$. Thus the $K$-orbit of $s^{-1}K$ is finite. Its image under the left translation by $g$ is finite, and the union over $s\in S$ of these finitely many images is finite.

If $f(y.\mathrm{out}^{-1}\cdot g)\neq0$, then by the choice of $S$ there are $s\in S$ and $a,b\in K$ such that

$$
y.\mathrm{out}^{-1}\cdot g = a s b.
$$

Solving,

$$
y.\mathrm{out}=g\cdot (a s b)^{-1}
= g\, b^{-1} s^{-1} a^{-1}.
$$

Since $a^{-1}\in K$, in the quotient $G/K$ this gives

$$
y = g\cdot\bigl(b^{-1}\cdot s^{-1}K\bigr).
$$

Thus $y$ lies in the image under $g$ of the orbit of $s^{-1}K$. Therefore the target set is contained in the finite union and is finite.
