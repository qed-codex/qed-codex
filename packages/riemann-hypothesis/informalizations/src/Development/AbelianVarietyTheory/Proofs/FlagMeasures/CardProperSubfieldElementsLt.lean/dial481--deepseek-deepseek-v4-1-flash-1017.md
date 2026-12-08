---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/CardProperSubfieldElementsLt.lean"
declarations: ["GlobalTheory.GLm.SubfieldCount.five_mul_le", "GlobalTheory.GLm.SubfieldCount.natDegree_dvd_iff", "GlobalTheory.GLm.card_proper_subfield_elements_lt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f606d6252fe2189b8abc07decdff77bd87488ab39a05258a9719193efbe08979", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 3, "wrong": 2}
---

# Setting

The module works entirely over ordinary types in `Type`; there are no universe-polymorphic variables. All numerical parameters are natural numbers. The notation $\sum_{e\in \mathrm{range}\,m}$ means the finite sum over $e=0,\dots,m-1$. Natural-number subtraction is truncated, but in the displayed inequalities the subtracted terms are positive under the stated hypotheses. The scoped classical setup is in force, and no noncomputable definitions are introduced.

The first four declarations live in the namespace `GlobalTheory.GLm.SubfieldCount`. The last declaration lives in `GlobalTheory.GLm`, with `GlobalTheory.GLm.SubfieldCount` opened. The symbol `Fbar g` is the reference abbreviation for the algebraic closure of `ZMod g`, used under the assumption that $g$ is prime.

## D1. `GlobalTheory.GLm.SubfieldCount.sum_bound`

For every natural number $g$ with $5\le g$ and every natural number $m$,

$$
4\left(\sum_{e=0}^{m-1}\bigl(g^{e+1}-1\bigr)\right)+4m+5
\le 5g^m .
$$

Here $g$ is implicit, while the hypothesis $5\le g$ and the parameter $m$ are explicit.

Proof: by induction on $m$. For $m=0$, the sum is empty and the inequality reduces to $5\le 5$. For the successor step, rewrite the sum over $0,\dots,m$ as the sum over $0,\dots,m-1$ plus the term $g^{m+1}-1$. Use positivity of $g^{m+1}$ and the inequality $5g^m\le g^{m+1}$, which follows from $g\ge5$ by rewriting $g^{m+1}=g^m g$. Combining these with the induction hypothesis by natural-number arithmetic gives the claim.

## D2. `GlobalTheory.GLm.SubfieldCount.five_mul_le`

For every natural number $g$ with $5\le g$ and every natural number $m$,

$$
5(m+1)\le g^{m+1}.
$$

Here $g$ is implicit, while the hypothesis $5\le g$ and the parameter $m$ are explicit.

Proof: by induction on $m$. The base case $m=0$ is exactly $5\le g$. In the successor step, from $g\ge5$ one gets

$$
g^{m+1}\cdot 5\le g^{m+1}\cdot g=g^{m+2},
$$

using the power recurrence. Combining this with the induction hypothesis by elementary arithmetic yields $5((m+1)+1)\le g^{(m+1)+1}$.

## D3. `GlobalTheory.GLm.SubfieldCount.num_bound`

For every natural number $g$ with $5\le g$, and every natural number $d$ with $0<d$,

$$
2d\left(\sum_{e=0}^{\lfloor d/2\rfloor-1}\bigl(g^{e+1}-1\bigr)\right)
< g^d-1 .
$$

Here $g$ is implicit, the hypothesis $5\le g$ is explicit, $d$ is implicit, and the hypothesis $0<d$ is explicit.

Proof: first prove the auxiliary estimate that for every natural number $m$,

$$
4(m+1)\left(\sum_{e=0}^{m}\bigl(g^{e+1}-1\bigr)\right)+1
< g^{2(m+1)}.
$$

This follows from D1, `GlobalTheory.GLm.SubfieldCount.sum_bound`, applied to $m+1$, together with D2, `GlobalTheory.GLm.SubfieldCount.five_mul_le`, applied to $m$. After multiplying the first inequality by $m+1$ and the second by $g^{m+1}$, elementary nonlinear arithmetic gives the auxiliary bound.

Now split according to the parity of $d$.

If $d=2(m+1)$ is even, then $d/2=m+1$. The auxiliary estimate directly gives

$$
4(m+1)\sum_{e=0}^{m}(g^{e+1}-1)<g^{2(m+1)}-1,
$$

which is the desired inequality because $2d=4(m+1)$ and $d=2(m+1)$.

If $d=2(m+1)+1$ is odd, then $d/2=m+1$. The case $m=0$ is immediate since the sum is empty and $g\ge5$. For $m\ge0$, put

$$
T=\sum_{e=0}^{m}(g^{e+1}-1),\qquad x=g^{2(m+1)}.
$$

The auxiliary estimate gives $4(m+1)T+1<x$, hence $T<x$. Since $g\ge5$, one has $x+2T<gx$. Therefore

$$
(2d)T+1=(4(m+1)+2)T+1<x+2T<gx=g^{2(m+1)+1}=g^d,
$$

so $(2d)T<g^d-1$, as required.

## D4. `GlobalTheory.GLm.SubfieldCount.natDegree_dvd_iff`

Let $g$ be a natural number with a typeclass assumption that $g$ is prime. For every element $z$ of $Fbar g$ and every natural number $n$,

$$
(\operatorname{minpoly}_{\mathrm{ZMod}\,g} z).\mathrm{natDegree}\mid n
\quad\Longleftrightarrow\quad
z^{g^n}=z .
$$

Here $g$ is implicit, the primality assumption is a typeclass assumption, and $z$ and $n$ are explicit.

Proof: first note that $z$ is integral over `ZMod g`, because it lies in an algebraic closure. Let $h_x$ be this integrality fact. Apply the theorem
`(minpoly.irreducible h_x).natDegree_dvd_iff_dvd_X_pow_card_pow_sub_X`
to rewrite the divisibility of the natural degree of the minimal polynomial by $n$ as divisibility of the minimal polynomial into $X^{|ZMod g|^n}-X$. Then apply `minpoly.dvd_iff` to rewrite that divisibility as the assertion that $z^{|ZMod g|^n}-z=0$. Finally use `Nat.card_zmod` to identify $|ZMod g|$ with $g$, and simplify $z^{g^n}-z=0$ to $z^{g^n}=z$.

## D5. `GlobalTheory.GLm.card_proper_subfield_elements_lt`

For every natural number $g$ with a typeclass assumption that $g$ is prime, and every natural number $d$, if $5\le g$ and $0<d$, then

$$
2d\cdot
\#\left\{
z\in Fbar g \;\middle|\;
z\ne0,\quad z^{g^d}=z,\quad
(\operatorname{minpoly}_{\mathrm{ZMod}\,g} z).\mathrm{natDegree}\ne d
\right\}
<g^d-1 .
$$

The statement is a universal quantified theorem: $g$ is explicit in the forall, the primality condition is a typeclass assumption, $d$ is explicit, and the two inequalities $5\le g$ and $0<d$ are explicit hypotheses. The cardinality is `Nat.card` of the indicated subtype of $Fbar g$.

Proof: let

$$
S=\left\{z\in Fbar g\mid z\ne0,\ z^{g^d}=z,\ 
(\operatorname{minpoly}_{\mathrm{ZMod}\,g} z).\mathrm{natDegree}\ne d\right\}.
$$

It suffices, by D3, `GlobalTheory.GLm.SubfieldCount.num_bound`, to prove

$$
\#S\le
\sum_{e=0}^{\lfloor d/2\rfloor-1}\bigl(g^{e+1}-1\bigr).
$$

Define the finite set

$$
F=\bigcup_{0\le e<d/2}\{x\in Fbar g\mid x^{g^{e+1}-1}=1\},
$$

where each inner set is the set of roots of $X^{g^{e+1}-1}-1$ in $Fbar g$. We show $S\subseteq F$. Take $z\in S$. Since $z$ is integral over `ZMod g`, its minimal polynomial has positive degree. From D4, applied with $n$ equal to the degree of the minimal polynomial, one obtains

$$
z^{g^{\deg(\operatorname{minpoly} z)}}=z.
$$

Also, because $z^{g^d}=z$, D4 applied to $d$ shows that $\deg(\operatorname{minpoly} z)$ divides $d$. Write $\deg(\operatorname{minpoly} z)=e+1$ with $e\ge0$. Since the degree is not equal to $d$, and since $d>0$, the divisor relation forces $2(e+1)\le d$, hence $e<d/2$. The equality

$$
z^{g^{e+1}}=z
$$

and $z\ne0$ imply, by cancelling $z$,

$$
z^{g^{e+1}-1}=1.
$$

Thus $z\in F$.

Now compare cardinalities. The cardinality of $S$ is its set-cardinality, and $S\subseteq F$ gives $\#S\le \#F$. The cardinality of the finite union $F$ is at most the sum of the cardinalities of the sets being unioned. For each $e$, the set of solutions of $x^{g^{e+1}-1}=1$ has cardinality at most $g^{e+1}-1$, using the standard bound for the number of roots of $X^{N}-1$. Therefore

$$
\#S\le
\sum_{e=0}^{\lfloor d/2\rfloor-1}\bigl(g^{e+1}-1\bigr).
$$

Multiplying by $2d$ and applying D3 gives the claimed strict inequality.
