---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickOrbit.lean"
declarations: ["Formalism.FrobeniusOrbits.ThickOrbit.bound_aux", "Formalism.FrobeniusOrbits.ThickOrbit.int_mul_lt_of_le_four_mul", "Formalism.FrobeniusOrbits.ThickOrbit.key", "Formalism.FrobeniusOrbits.ThickOrbit.part_one", "Formalism.FrobeniusOrbits.ThickOrbit.part_two", "Formalism.FrobeniusOrbits.hostThickOrbit"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "75a9a9ded7fec784d8e7808ac37e202df4600919ccb5b17363c7b0edb8bd9961", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module opens classical logic. It introduces no definitions, only theorems. The first five declarations live in the nested namespace `Formalism.FrobeniusOrbits.ThickOrbit`; the final theorem lives in the outer namespace `Formalism.FrobeniusOrbits`. There are no global ambient variables or additional assumptions beyond those appearing in each declaration. No universe-polymorphic types occur: the quantified types are natural numbers, integers, finite sets of natural numbers, and the additive group `ZMod n`. In integer expressions, natural numbers are coerced to integers. The symbol `card` denotes finite-set cardinality and `ncard` denotes set cardinality. The notations `NoRel T L` and `InTranslate T u₀ x` are used as in the reference material. The symbol `•` is integer scalar multiplication in the additive group `ZMod n`, and `addOrderOf` is the additive order.

## D1. `Formalism.FrobeniusOrbits.ThickOrbit.bound_aux`

Let $n,L$ be natural numbers, with $n,L$ implicit parameters. Let $j$ be an integer and $s$ a natural number, both explicit. Assume $j \le L$, where $L$ is viewed as an integer, and assume $4Ls<n$ as a natural-number inequality. Then, as an integer inequality,

$$
4(j s) < n,
$$

where $s$ and $n$ on the right are viewed as integers.

The proof casts the natural inequality $4Ls<n$ to an integer inequality, uses that $s\ge 0$, and finishes by nonlinear arithmetic using $j\le L$. No earlier theorem from this module is used.

## D2. `Formalism.FrobeniusOrbits.ThickOrbit.int_mul_lt_of_le_four_mul`

Let $n,L$ be natural numbers, with $n,L$ implicit parameters. Let $j$ be an integer and $s$ a natural number, both explicit. Assume $j \le 4L$, where $4L$ is viewed as an integer, and assume $4Ls<n$ as a natural-number inequality. Then, as an integer inequality,

$$
j s < n,
$$

where $s$ and $n$ are viewed as integers.

The proof casts $4Ls<n$ to an integer inequality, uses $s\ge 0$, and finishes by nonlinear arithmetic using $j\le 4L$. No earlier theorem from this module is used.

## D3. `Formalism.FrobeniusOrbits.ThickOrbit.key`

Let $n,L$ be natural numbers, implicit. The explicit parameters and hypotheses are, in order:

- $T$: a finite set of natural numbers.
- $h_T$: for every $s\in T$, $4Ls<n$ as a natural-number inequality.
- $h_R$: `NoRel T L`.
- $u_0,t,h$: elements of `ZMod n`.
- $h_{\mathrm{ord}}$: $4L < \operatorname{addOrderOf}(h)$, as a natural-number inequality.
- $i_0,a,b,c$: integers.
- $h_a$: $a$ belongs to the integer half-open interval $[i_0,i_0+L)$.
- $h_c$: $c$ belongs to the same interval $[i_0,i_0+L)$.
- $h_{ab}$: $a<b$.
- $h_{bc}$: $b<c$.
- $h_{xa}$: `InTranslate T u₀ (t + a • h)`.
- $h_{xb}$: `InTranslate T u₀ (t + b • h)`.
- $h_{xc}$: `InTranslate T u₀ (t + c • h)`.

The conclusion is `False`.

In other words: if $a<b<c$, with $a,c$ in an interval of length $L$, and if the three points $t+a h$, $t+b h$, $t+c h$ all lie in the translate of $T$ by $u_0$, then the hypotheses $4Ls<n$ for $s\in T$, `NoRel T L`, and $4L<\operatorname{addOrderOf}(h)$ are contradictory.

The proof proceeds as follows. From the three `InTranslate` hypotheses it chooses $s_a,s_b,s_c\in T$ such that

$$
t+a h=s_a+u_0,\qquad
t+b h=s_b+u_0,\qquad
t+c h=s_c+u_0
$$

in `ZMod n`. It first proves that for every positive integer $d\le 4L$, one has $d h\ne 0$: otherwise the additive order of $h$ divides $d$, contradicting $4L<\operatorname{addOrderOf}(h)$. Using this, it shows $s_a,s_b,s_c$ are pairwise distinct; for example, equality $s_a=s_b$ would imply $(b-a)h=0$, while $0<b-a\le 4L$.

Next it defines

$$
X=(c-a)(s_b-s_a)-(b-a)(s_c-s_a)\in\mathbb Z.
$$

Subtracting the three equations in `ZMod n` gives $X\equiv 0\pmod n$, so $n\mid X$. The theorem `bound_aux` is applied four times, with $j=c-a$ and $j=b-a$, and with the elements $s_a,s_b,s_c$, to obtain

$$
4(c-a)s_b<n,\quad
4(c-a)s_a<n,\quad
4(b-a)s_c<n,\quad
4(b-a)s_a<n.
$$

Since $c-a$ and $b-a$ are positive and the $s_i$ are nonnegative, these inequalities imply $|X|<n$. Because $n\mid X$ and $|X|<n$, it follows that $X=0$.

Finally, the hypothesis `NoRel T L` is applied to the distinct elements $s_a,s_b,s_c\in T$ with integers $i=b-a$ and $j=c-a$. The required bounds $0<|b-a|\le L$, $0<|c-a|\le L$, and $b-a\ne c-a$ follow from $a<b<c$ and the interval hypotheses. `NoRel` gives

$$
(c-a)(s_b-s_a)\ne (b-a)(s_c-s_a),
$$

which says $X\ne 0$, contradicting the previously proved $X=0$.

## D4. `Formalism.FrobeniusOrbits.ThickOrbit.part_one`

Let $n,L$ be natural numbers, implicit. The explicit parameters and hypotheses are, in order:

- $T$: a finite set of natural numbers.
- $h_T$: for every $s\in T$, $4Ls<n$.
- $h_R$: `NoRel T L`.
- $u_0,t,h$: elements of `ZMod n`.
- $h_{\mathrm{ord}}$: $4L<\operatorname{addOrderOf}(h)$.
- $i_0$: an integer.

Then

$$
\#\{\,i\in\mathbb Z \mid i_0\le i<i_0+L
\text{ and } \texttt{InTranslate }T\,u_0\,(t+i h)\,\}\le 2.
$$

Equivalently, among the $L$ consecutive integer indices starting at $i_0$, at most two values of $i$ give a point $t+i h$ lying in the translate of $T$ by $u_0$.

The proof argues by contradiction. Let $S$ be the finite set of such indices. If $S$ had more than two elements, choose its minimum $a$ and maximum $c$. Since $S$ has more than two elements, after removing $a$ and $c$ there is some remaining element $b$. Then $a,b,c\in S$, the indices $a,c$ lie in the interval, $a<b<c$, and all three points $t+a h,t+b h,t+c h$ satisfy `InTranslate T u₀`. Applying the previous theorem `key` to $a,b,c$ gives a contradiction. Hence the cardinality of $S$ is at most $2$.

## D5. `Formalism.FrobeniusOrbits.ThickOrbit.part_two`

Let $n,L$ be natural numbers, implicit. The explicit parameters and hypotheses are, in order:

- $h_n$: $0<n$.
- $T$: a finite set of natural numbers.
- $h_T$: for every $s\in T$, $4Ls<n$.
- $u_0,t,h$: elements of `ZMod n`.
- $h_{\mathrm{ord}}$: $\operatorname{addOrderOf}(h)\le 4L$.

Then the set

$$
\{\,x\in \texttt{ZMod }n \mid
(\exists i\in\mathbb Z,\ x=t+i h)\ \text{and}\ \texttt{InTranslate }T\,u_0\,x\,\}
$$

has cardinality at most $1$.

The proof uses the criterion that a set has cardinality at most one. Take two elements $x,y$ of the set. Then $x=t+i h$ and $x=s_1+u_0$ for some $i\in\mathbb Z$ and $s_1\in T$; similarly $y=t+i' h$ and $y=s_2+u_0$. Let $m=\operatorname{addOrderOf}(h)$. From $0<n$, one has $m>0$, and $m h=0$ in `ZMod n`. Subtracting the two equations shows that

$$
m(s_1-s_2)\equiv 0\pmod n.
$$

The theorem `int_mul_lt_of_le_four_mul` is applied twice, with $j=m$ and $s=s_1,s_2$, using $m\le 4L$ and $4Ls_i<n$, to get

$$
m s_1<n,\qquad m s_2<n
$$

as integer inequalities. Since $m,s_1,s_2$ are nonnegative, this implies $|m(s_1-s_2)|<n$. Because $n\mid m(s_1-s_2)$, it follows that $m(s_1-s_2)=0$. Since $m>0$, we get $s_1=s_2$, and then the two equations give $x=y$. Thus the set has at most one element.

## D6. `Formalism.FrobeniusOrbits.hostThickOrbit`

The theorem has no explicit hypotheses and concludes `HostThickOrbit`, the proposition defined in the reference material. Equivalently, it proves that for all natural numbers $n,L$ with $0<n$ and $2\le L$, for every finite set $T\subseteq\mathbb N$ satisfying $4Ls<n$ for all $s\in T$ and `NoRel T L`, and for all $u_0,t,h\in\texttt{ZMod }n$, the two cardinal bounds required by `HostThickOrbit` hold:

- if $4L<\operatorname{addOrderOf}(h)$, then for every integer $i_0$,
  

$$
\#\{\,i\in [i_0,i_0+L)\mid \texttt{InTranslate }T\,u_0\,(t+i h)\,\}\le 2;
$$

- if $\operatorname{addOrderOf}(h)\le 4L$, then
  

$$
\#\{\,x\in\texttt{ZMod }n\mid
  (\exists i\in\mathbb Z,\ x=t+i h)\ \text{and}\ \texttt{InTranslate }T\,u_0\,x\,\}\le 1.
$$

The proof unfolds `HostThickOrbit`. It introduces arbitrary $n,L$, the assumptions $0<n$ and $2\le L$, a finite set $T$, the hypotheses $h_T$ and `NoRel T L`, and elements $u_0,t,h\in\texttt{ZMod }n$. For the first clause, when $4L<\operatorname{addOrderOf}(h)$, it applies `ThickOrbit.part_one` for each $i_0$. For the second clause, when $\operatorname{addOrderOf}(h)\le 4L$, it applies `ThickOrbit.part_two` using the hypothesis $0<n$. The assumption $2\le L$ is not used in the proof.
