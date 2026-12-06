---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/ShiftedGeneratorEqIteSmulAdd.lean"
declarations: ["Formalism.REAL.shiftedGenerator_eq_ite_smul_add", "Formalism.REAL.ite_zero_eq_mul_ite", "Formalism.REAL.ite_zero_eq_ite_smul", "Formalism.REAL.prod_ofFn_split_pair", "Formalism.REAL.take_ofFn_congr", "Formalism.REAL.drop_ofFn_congr", "Formalism.REAL.sandwich_alternating_sum", "Formalism.REAL.prod_ofFn_alternating_sum", "Formalism.REAL.exchangeTwo_self_eq_one", "Formalism.REAL.quantumMinor_eq_sum_term", "Formalism.REAL.quantumMinorTerm_adjacent_swap", "Formalism.REAL.eq_zero_of_add_self_eq_zero", "Formalism.REAL.quantumMinor_adjacent_col_swap", "Formalism.REAL.quantumMinorColSkew_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4a295d69b11dedaacdfc60eadfcc253dbcd57ea4c94f97630260d4eac6c432e8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 0, "verified": 14, "wrong": 1}
---

# Setting

The module is in the namespace `Formalism.REAL`, in a `noncomputable` section, and has `open Finset`. All declarations are therefore under `Formalism.REAL`. Finite sums such as $\sum_{\sigma}$ are sums over all permutations in the indicated finite symmetric group. The notation $\operatorname{Tm}$, `GlRel`, `qminor`, and `QSkewCol` is as in the reference material.

Most type parameters are universe-polymorphic: declarations D1–D14 use $A : \text{Type*}$ (any universe) when a ring/algebra type is present, D5 uses $M : \text{Type*}$, and D6–D7 use $\alpha : \text{Type*}$. The final proposition `QSkewCol`, used in D15, is defined in the reference material with $A : \text{Type}$ (universe $0$), not arbitrary universe. All relevant algebra types have the assumptions stated in each declaration.

## D1. `Formalism.REAL.shiftedGenerator_eq_ite_smul_add`

Implicit parameters: a universe-polymorphic type $A$ with `[Ring A]` and `[Algebra ℂ A]`, and $n:\mathbb N$. Explicit parameters: $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$, $x:\mathbb C$, and $a,b:\mathrm{Fin}\,n$.

The theorem states

$$
\operatorname{Tm}(E,x,a,b)
=
\bigl(\text{if }a=b\text{ then }x\text{ else }0\bigr)\bullet 1_A
+E(a,b),
$$

where $\bullet$ is the scalar multiplication of $\mathbb C$ on $A$.

Proof: unfold the definition of `Tm`. Split on whether $a=b$. If $a=b$, then `Tm` is $\operatorname{algebraMap}_{\mathbb C,A}(x)+E(a,b)$, and the algebra map is rewritten as $x\bullet 1_A$. If $a\ne b$, both sides reduce to $E(a,b)$.

## D2. `Formalism.REAL.ite_zero_eq_mul_ite`

Explicit parameters: a proposition $P$ with a decidability assumption, and $x:\mathbb C$.

The theorem states

$$
(\text{if }P\text{ then }x\text{ else }0)
=
x\cdot(\text{if }P\text{ then }1\text{ else }0).
$$

Proof: split on $P$; in both cases the equality reduces by simplification.

## D3. `Formalism.REAL.ite_zero_eq_ite_smul`

Implicit parameters: $A:\text{Type*}$ with `[Ring A]` and `[Algebra ℂ A]`. Explicit parameters: a proposition $P$ with a decidability assumption, and $X:A$.

The theorem states

$$
(\text{if }P\text{ then }X\text{ else }0)
=
(\text{if }P\text{ then }1\text{ else }0)\bullet X.
$$

Proof: split on $P$ and simplify the two cases.

## D4. `Formalism.REAL.shiftedGenerator_quadratic`

Implicit parameters: $A:\text{Type*}$ with `[Ring A]` and `[Algebra ℂ A]`, and $n:\mathbb N$. Explicit parameters: $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$, a hypothesis $hE:\operatorname{GlRel}(E)$, complex numbers $x,y:\mathbb C$, a hypothesis $hxy:x-y=1$, and indices $p,q,c,d:\mathrm{Fin}\,n$.

The conclusion is

$$
\begin{aligned}
&\operatorname{Tm}(E,x,p,c)\operatorname{Tm}(E,y,q,d)
-\operatorname{Tm}(E,x,q,c)\operatorname{Tm}(E,y,p,d)\\
&\quad+\operatorname{Tm}(E,x,p,d)\operatorname{Tm}(E,y,q,c)
-\operatorname{Tm}(E,x,q,d)\operatorname{Tm}(E,y,p,c)=0.
\end{aligned}
$$

Proof outline: from $x-y=1$ write $x=y+1$ and substitute. The proof first uses D1 and D2 to record the auxiliary identity

$$
\operatorname{Tm}(E,z,a,b)
=
\bigl(z\cdot(\text{if }a=b\text{ then }1\text{ else }0)\bigr)\bullet 1_A+E(a,b).
$$

It then applies `GlRel E` twice, at $(p,c,q,d)$ and at $(p,d,q,c)$, to rewrite $E(p,c)E(q,d)$ and $E(p,d)E(q,c)$ by their commutators with correction terms involving scalar multiples of the relevant entries of $E$. Expanding products and scalar actions, and using case distinctions on the relevant equalities among $p,q,c,d$, reduces the assertion to a module/ring identity over $\mathbb C$.

## D5. `Formalism.REAL.prod_ofFn_split_pair`

Implicit parameters: $M:\text{Type*}$ with `[Monoid M]`, and $t:\mathbb N$. Explicit parameters: $f:\mathrm{Fin}\,t\to M$, $i:\mathbb N$, and a proof $hi:i+1<t$.

The theorem states that the product of the list of all values $f(k)$, $k:\mathrm{Fin}\,t$, splits as

$$
\prod_{k=0}^{t-1} f_k
=
\left(\prod_{k=0}^{i-1} f_k\right)
\bigl(f_i f_{i+1}\bigr)
\left(\prod_{k=i+2}^{t-1} f_k\right),
$$

where $i$ and $i+1$ are regarded as elements of $\mathrm{Fin}\,t$ using $i+1<t$.

Proof: the list has length $t$, so $i$ and $i+1$ are valid positions. Rewrite the list as its first $i$ entries followed by the remaining entries. Use the product of an appended list, peel off the $i$-th and $(i+1)$-st entries, and use associativity of multiplication.

## D6. `Formalism.REAL.take_ofFn_congr`

Implicit parameters: $\alpha:\text{Type*}$ and $t:\mathbb N$. Explicit parameters: $f,g:\mathrm{Fin}\,t\to\alpha$, $i:\mathbb N$, and a hypothesis

$$
h:\quad \forall k:\mathrm{Fin}\,t,\ (k:\mathbb N)<i\Rightarrow f(k)=g(k).
$$

The conclusion is that the first $i$ entries of the lists of values of $f$ and $g$ are equal:

$$
\operatorname{take}_i(\operatorname{ofFn} f)
=
\operatorname{take}_i(\operatorname{ofFn} g).
$$

Proof: use extensionality for lists. The lengths of the two `take` lists agree. For each valid index, unfold membership in `take` and in `ofFn`; the needed equality of entries follows from $h$, using the length information to prove the index is below $i$.

## D7. `Formalism.REAL.drop_ofFn_congr`

Implicit parameters: $\alpha:\text{Type*}$ and $t:\mathbb N$. Explicit parameters: $f,g:\mathrm{Fin}\,t\to\alpha$, $i:\mathbb N$, and a hypothesis

$$
h:\quad \forall k:\mathrm{Fin}\,t,\ i\le (k:\mathbb N)\Rightarrow f(k)=g(k).
$$

The conclusion is

$$
\operatorname{drop}_i(\operatorname{ofFn} f)
=
\operatorname{drop}_i(\operatorname{ofFn} g).
$$

Proof: use extensionality for lists. The lengths agree. For each valid index in the dropped list, unfold `drop` and `ofFn`; the corresponding original index is at least $i$, so $h$ applies.

## D8. `Formalism.REAL.sandwich_alternating_sum`

Implicit parameter: $A:\text{Type*}$ with `[Ring A]`. Explicit parameters: $L,R,a_1,a_2,a_3,a_4:A$.

The theorem states

$$
L a_1 R-L a_2 R+L a_3 R-L a_4 R
=
L(a_1-a_2+a_3-a_4)R.
$$

Proof: expand multiplication over subtraction and addition on both sides; the equality is associativity/distributivity in the ring.

## D9. `Formalism.REAL.prod_ofFn_alternating_sum`

Implicit parameter: $A:\text{Type*}$ with `[Ring A]`, and $t:\mathbb N$. Explicit parameters: four functions $f_1,f_2,f_3,f_4:\mathrm{Fin}\,t\to A$, a natural number $i$, a proof $hi:i+1<t$, and hypotheses:

$$
\begin{aligned}
h_2&:\quad \forall k:\mathrm{Fin}\,t,\ (k:\mathbb N)\ne i\Rightarrow (k:\mathbb N)\ne i+1\Rightarrow f_2(k)=f_1(k),\\
h_3&:\quad \forall k:\mathrm{Fin}\,t,\ (k:\mathbb N)\ne i\Rightarrow (k:\mathbb N)\ne i+1\Rightarrow f_3(k)=f_1(k),\\
h_4&:\quad \forall k:\mathrm{Fin}\,t,\ (k:\mathbb N)\ne i\Rightarrow (k:\mathbb N)\ne i+1\Rightarrow f_4(k)=f_1(k),
\end{aligned}
$$

and a “middle” hypothesis

$$
\begin{aligned}
hmid:{}&
f_1(i)f_1(i+1)-f_2(i)f_2(i+1)\\
&+f_3(i)f_3(i+1)-f_4(i)f_4(i+1)=0,
\end{aligned}
$$

where $i$ and $i+1$ are viewed as elements of $\mathrm{Fin}\,t$ using $hi$.

The conclusion is

$$
\prod_{k=0}^{t-1}f_1(k)
-\prod_{k=0}^{t-1}f_2(k)
+\prod_{k=0}^{t-1}f_3(k)
-\prod_{k=0}^{t-1}f_4(k)=0.
$$

Proof: apply D5 to each of the four products, splitting each product into prefix, adjacent pair $(i,i+1)$, and suffix. Use D6 to identify the four prefixes with that of $f_1$, and D7 to identify the four suffixes with that of $f_1$, using the hypotheses $h_2,h_3,h_4$. The remaining expression has the form

$$
L\bigl(f_1(i)f_1(i+1)-f_2(i)f_2(i+1)
+f_3(i)f_3(i+1)-f_4(i)f_4(i+1)\bigr)R,
$$

where $L$ is the common prefix and $R$ the common suffix. D8 rewrites this as a sandwiched alternating sum, and $hmid$ makes it zero.

## D10. `Formalism.REAL.exchangeTwo_self_eq_one`

Implicit parameters: $A:\text{Type*}$ with `[Ring A]` and `[Algebra ℂ A]`, and $n,t:\mathbb N$. Explicit parameters: $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$, $a,b:\mathrm{Fin}\,t\to\mathrm{Fin}\,n$, $u:\mathbb C$, and $\sigma:\operatorname{Equiv.Perm}(\mathrm{Fin}\,t)$.

This is a definition, returning an element of $A$:

$$
\operatorname{exchangeTwo\_self\_eq\_one}(E,a,b,u,\sigma)
=
\prod_{k:\mathrm{Fin}\,t}
\operatorname{Tm}\bigl(E,\ u-(k:\mathbb C),\ a(\sigma(k)),\ b(k)\bigr).
$$

Here $k$ is coerced from $\mathrm{Fin}\,t$ to $\mathbb N$ and then to $\mathbb C$. Despite the name, the definition does not assert that this product equals $1$; it simply names the product.

## D11. `Formalism.REAL.quantumMinor_eq_sum_term`

Implicit parameters: $A:\text{Type*}$ with `[Ring A]` and `[Algebra ℂ A]`, and $n,t:\mathbb N$. Explicit parameters: $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$, $a,b:\mathrm{Fin}\,t\to\mathrm{Fin}\,n$, and $u:\mathbb C$.

The theorem states

$$
\operatorname{qminor}(E,a,b,u)
=
\sum_{\sigma\in\operatorname{Perm}(\mathrm{Fin}\,t)}
(\operatorname{sign}\sigma:A)\,
\operatorname{exchangeTwo\_self\_eq\_one}(E,a,b,u,\sigma).
$$

Here $\operatorname{sign}\sigma$ is an integer, cast into $A$. The proof is by definitional unfolding: `qminor` is defined as the same sum of sign times the same product, and `exchangeTwo_self_eq_one` is that product.

## D12. `Formalism.REAL.quantumMinorTerm_adjacent_swap`

Implicit parameters: $A:\text{Type*}$ with `[Ring A]` and `[Algebra ℂ A]`, and $n,m:\mathbb N$. Explicit parameters: $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$, $hE:\operatorname{GlRel}(E)$, $a,b:\mathrm{Fin}\,(m+1)\to\mathrm{Fin}\,n$, $i:\mathrm{Fin}\,m$, $u:\mathbb C$, and $\sigma:\operatorname{Perm}(\mathrm{Fin}\,(m+1))$.

Let $s_i$ be the adjacent transposition of $i.\mathrm{castSucc}$ and $i.\mathrm{succ}$ in $\mathrm{Fin}\,(m+1)$, and let $X(E,a,b,u,\sigma)$ denote `exchangeTwo_self_eq_one E a b u σ`. The theorem states

$$
\begin{aligned}
&X(E,a,b,u,\sigma)
-X(E,a,b,u,\sigma s_i)\\
&\quad+X(E,a,b\circ s_i,u,\sigma)
-X(E,a,b\circ s_i,u,\sigma s_i)=0.
\end{aligned}
$$

Proof: unfold $X$ into four products over $k:\mathrm{Fin}\,(m+1)$. For indices $k$ other than the adjacent pair $i,i+1$, the swap $s_i$ fixes $k$, so the second, third, and fourth product terms agree with the first outside those two positions. Thus D9 applies with four functions

$$
\begin{aligned}
f_1(k)&=\operatorname{Tm}(E,u-k,a(\sigma k),b k),\\
f_2(k)&=\operatorname{Tm}(E,u-k,a(\sigma(s_i k)),b k),\\
f_3(k)&=\operatorname{Tm}(E,u-k,a(\sigma k),b(s_i k)),\\
f_4(k)&=\operatorname{Tm}(E,u-k,a(\sigma(s_i k)),b(s_i k)).
\end{aligned}
$$

The adjacent-pair hypothesis $hmid$ for D9 is exactly D4 applied to

$$
x=u-i,\qquad y=u-(i+1),
$$

with $p=a(\sigma i.\mathrm{castSucc})$, $q=a(\sigma i.\mathrm{succ})$, $c=b(i.\mathrm{castSucc})$, $d=b(i.\mathrm{succ})$. The hypothesis $x-y=1$ is checked by arithmetic.

## D13. `Formalism.REAL.eq_zero_of_add_self_eq_zero`

Implicit parameters: $A:\text{Type*}$ with `[Ring A]` and `[Algebra ℂ A]`. Explicit parameters: $X:A$ and a hypothesis $h:X+X=0$.

The theorem concludes $X=0$. Proof:

$$
X=((2)^{-1}\cdot 2)\bullet X=(2)^{-1}\bullet(X+X)=0,
$$

using $2^{-1}2=1$ in $\mathbb C$, the scalar-action identity, $h$, and scalar multiplication by zero.

## D14. `Formalism.REAL.quantumMinor_adjacent_col_swap`

Implicit parameters: $A:\text{Type*}$ with `[Ring A]` and `[Algebra ℂ A]`, and $n,m:\mathbb N$. Explicit parameters: $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$, $hE:\operatorname{GlRel}(E)$, $a,b:\mathrm{Fin}\,(m+1)\to\mathrm{Fin}\,n$, $i:\mathrm{Fin}\,m$, and $u:\mathbb C$.

Let $s_i$ be the adjacent transposition of $i.\mathrm{castSucc}$ and $i.\mathrm{succ}$. The theorem states

$$
\operatorname{qminor}(E,a,b\circ s_i,u)
=
-\operatorname{qminor}(E,a,b,u).
$$

Proof: the sign of the adjacent transposition $s_i$ is $-1$. For any column map $bb$, reindexing the sum over permutations by right multiplication by $s_i$ gives

$$
\sum_{\sigma\in\operatorname{Perm}(\mathrm{Fin}\,(m+1))}
\operatorname{sign}(\sigma)\,
X(E,a,bb,u,\sigma s_i)
=
-\operatorname{qminor}(E,a,bb,u),
$$

where $X$ denotes `exchangeTwo_self_eq_one`. Then sum the identity of D12 over all $\sigma$, multiplied by $\operatorname{sign}\sigma$. Expanding the sum and using the reindexing identity for $bb=b$ and for $bb=b\circ s_i$, together with D11, yields

$$
(Q+Q')+(Q+Q')=0,
$$

where $Q=\operatorname{qminor}(E,a,b,u)$ and $Q'=\operatorname{qminor}(E,a,b\circ s_i,u)$. D13 gives $Q+Q'=0$, hence $Q'=-Q$.

## D15. `Formalism.REAL.quantumMinorColSkew_holds`

This theorem has no explicit parameters; it proves the proposition `QSkewCol`. By the reference definition, `QSkewCol` states: for every $A:\text{Type}$ (universe $0$) with `[Ring A]` and `[Algebra ℂ A]`, every $n,t:\mathbb N$, every $E:\mathrm{Fin}\,n\to\mathrm{Fin}\,n\to A$ with $\operatorname{GlRel}(E)$, every $a,b:\mathrm{Fin}\,t\to\mathrm{Fin}\,n$, every $\tau:\operatorname{Perm}(\mathrm{Fin}\,t)$, and every $u:\mathbb C$,

$$
\operatorname{qminor}(E,a,b\circ \tau,u)
=
(\operatorname{sign}\tau:A)\,
\operatorname{qminor}(E,a,b,u).
$$

Proof: introduce all the data. If $t=0$, the permutation group on $\mathrm{Fin}\,0$ is trivial, so $\tau$ is the identity and the statement simplifies.

For $t=m+1$, use the fact that the adjacent swaps $i.\mathrm{castSucc}\leftrightarrow i.\mathrm{succ}$ for $i:\mathrm{Fin}\,m$ generate all permutations; in Lean this is `Equiv.Perm.mclosure_swap_castSucc_succ`. Thus $\tau$ lies in the submonoid generated by these adjacent swaps. Prove the desired formula for all elements of that submonoid by induction on its closure, while allowing the column map $b$ to vary:
- For a generator $s_i$, the formula is D14, together with $\operatorname{sign}(s_i)=-1$.
- For the identity permutation, both sides reduce to the same `qminor` because the identity sign is $1$.
- For a product $x y$ of two permutations satisfying the formula, rewrite $b\circ(x y)$ as $(b\circ x)\circ y$. Apply the induction hypothesis for $y$ to the column map $b\circ x$, then the induction hypothesis for $x$ to $b$. Use multiplicativity of the permutation sign and cast multiplication in $A$, and commute the integer sign factors as needed. This proves the formula for every $\tau$.
