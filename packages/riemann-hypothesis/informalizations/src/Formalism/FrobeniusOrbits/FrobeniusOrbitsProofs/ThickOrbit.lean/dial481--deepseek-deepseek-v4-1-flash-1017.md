---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickOrbit.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The main result is a thick-orbit theorem for translates in cyclic groups. For a natural number $n$, write $G_n$ for the additive group of integers modulo $n$ (with $G_0$ the additive group of integers). For a finite set $T$ of natural numbers and a length $L$, consider the translate
$$u_0+T=\{[s]_n+u_0:s\in T\}$$
inside $G_n$, where $[s]_n$ is the class of $s$ modulo $n$. The theorem says that if $T$ is small enough that $4Ls<n$ for all $s\in T$ and satisfies a no-relation condition, then for every step $h\in G_n$: if $h$ has additive order larger than $4L$, every interval of $L$ consecutive integer coefficients meets the translated set in at most two points; if $h$ has additive order at most $4L$, the entire coset $t+\mathbb Z h$ meets the translated set in at most one point. The central idea is a determinant or linear-combination argument: three intersections force a multiple of $n$ of absolute value less than $n$, while two intersections in small order force the corresponding elements of $T$ to be equal.

For $T\subseteq\mathbb N$ and $L\in\mathbb N$, say that $T$ satisfies the **no-relation condition** if for every three distinct $s_1,s_2,s_3\in T$ and all integers $\alpha,\beta$ with $0<|\alpha|\le L$, $0<|\beta|\le L$, and $\alpha\ne\beta$, one has
$$\beta(s_2-s_1)\ne \alpha(s_3-s_1),$$
where the differences are taken in $\mathbb Z$. For $x\in G_n$, write $x\in u_0+T$ when $x=[s]_n+u_0$ for some $s\in T$. For $h\in G_n$, write $\operatorname{ord}(h)$ for its additive order, the least positive integer $m$ with $m h=0$, or $0$ if no such positive integer exists.

<!-- lean: Formalism.FrobeniusOrbits.ThickOrbit.bound_aux -->
**Lemma 1 (Coefficient bound).** Let $n,L$ be natural numbers, let $j$ be an integer, and let $w$ be a natural number. If $j\le L$ and $4Lw<n$, then $4(jw)<n$.

*Proof.* Since $w\ge0$ and $j\le L$, multiplying by $w$ gives $jw\le Lw$. Hence $4(jw)\le4Lw<n$. ∎

<!-- lean: Formalism.FrobeniusOrbits.ThickOrbit.int_mul_lt_of_le_four_mul -->
**Lemma 2 (Improved coefficient bound).** Let $n,L$ be natural numbers, let $j$ be an integer, and let $w$ be a natural number. If $j\le4L$ and $4Lw<n$, then $jw<n$.

*Proof.* Since $w\ge0$, the inequality $j\le4L$ gives $jw\le4Lw<n$. ∎

<!-- lean: Formalism.FrobeniusOrbits.ThickOrbit.key -->
**Lemma 3 (Three-point exclusion).** Let $n,L$ be natural numbers, let $T$ be a finite set of natural numbers such that $4Ls<n$ for every $s\in T$, and assume $T$ satisfies the no-relation condition. Let $u_0,t,h\in G_n$ with $\operatorname{ord}(h)>4L$. If $i_0,a,b,c$ are integers with $i_0\le a<c<i_0+L$, $a<b<c$, and
$$t+a h,\quad t+b h,\quad t+c h$$
all belong to $u_0+T$, then a contradiction follows.

*Proof.* Choose $s_a,s_b,s_c\in T$ such that
$$t+a h=[s_a]_n+u_0,\qquad t+b h=[s_b]_n+u_0,\qquad t+c h=[s_c]_n+u_0.$$
If $s_a=s_b$, then subtracting the first equality from the second gives $(b-a)h=0$. Since $0<b-a\le L\le4L$, the additive order of $h$ divides $b-a$, so $\operatorname{ord}(h)\le b-a\le4L$, contradicting $\operatorname{ord}(h)>4L$. The same argument using $c-a$ and $c-b$ shows that $s_a\ne s_c$ and $s_b\ne s_c$. Thus $s_a,s_b,s_c$ are distinct.

Define the integer
$$X=(c-a)(s_b-s_a)-(b-a)(s_c-s_a).$$
Subtracting the first equality from the second and third gives
$$(b-a)h=[s_b]_n-[s_a]_n,\qquad (c-a)h=[s_c]_n-[s_a]_n.$$
Therefore $[X]_n=0$, so $n$ divides $X$.

We now bound $X$. Since $a,c\in[i_0,i_0+L)$ and $a<c$, we have $0<c-a<L$, and also $0<b-a<L$. By Lemma 1 applied to the four pairs $(j,w)=(c-a,s_b)$, $(c-a,s_a)$, $(b-a,s_c)$, and $(b-a,s_a)$, the four numbers
$$(c-a)s_b,\quad (c-a)s_a,\quad (b-a)s_c,\quad (b-a)s_a$$
are nonnegative and strictly less than $n/4$. Writing
$$X=(c-a)s_b-(c-a)s_a-(b-a)s_c+(b-a)s_a,$$
we obtain $-n/2<X<n/2$, hence $|X|<n$. The existence of $s_a\in T$ with $4Ls_a<n$ implies $n>0$. Since $n\mid X$ and $|X|<n$, we must have $X=0$.

Finally apply the no-relation condition with $s_1=s_a$, $s_2=s_b$, $s_3=s_c$, $\alpha=b-a$, and $\beta=c-a$. These satisfy $0<|\alpha|\le L$, $0<|\beta|\le L$, and $\alpha\ne\beta$, so the condition gives
$$\beta(s_b-s_a)\ne\alpha(s_c-s_a).$$
But the left side minus the right side is exactly $X=0$, a contradiction. ∎

<!-- lean: Formalism.FrobeniusOrbits.ThickOrbit.part_one -->
**Proposition 4 (Large-order interval bound).** Let $n,L$ be natural numbers, let $T$ be a finite set of natural numbers such that $4Ls<n$ for every $s\in T$, and assume $T$ satisfies the no-relation condition. Let $u_0,t,h\in G_n$ with $\operatorname{ord}(h)>4L$. Then for every integer $i_0$, the set
$$S_{i_0}=\{q\in\mathbb Z: i_0\le q<i_0+L\ \text{and}\ t+q h\in u_0+T\}$$
has cardinality at most $2$.

*Proof.* Suppose $S_{i_0}$ has at least three elements. Let $a$ be its least element and $c$ its greatest element. Since $|S_{i_0}|\ge3$, choose $b\in S_{i_0}$ distinct from $a$ and $c$. Then $a<b<c$, and all three indices satisfy $t+a h,t+b h,t+c h\in u_0+T$. The interval condition $i_0\le a<c<i_0+L$ holds by definition of $S_{i_0}$. Lemma 3 now gives a contradiction. ∎

<!-- lean: Formalism.FrobeniusOrbits.ThickOrbit.part_two -->
**Proposition 5 (Small-order intersection bound).** Let $n,L$ be natural numbers with $n>0$. Let $T$ be a finite set of natural numbers such that $4Ls<n$ for every $s\in T$. Let $u_0,t,h\in G_n$ with $\operatorname{ord}(h)\le4L$. Then the set
$$E=\{x\in G_n:\ x=t+r h\ \text{for some }r\in\mathbb Z,\ \text{and}\ x\in u_0+T\}$$
has cardinality at most $1$.

*Proof.* Put $m=\operatorname{ord}(h)$. Since $n>0$, every element of $G_n$ has finite additive order, so $m>0$ and $m h=0$. Suppose $x,y\in E$. Write
$$x=t+r h=[s_1]_n+u_0,\qquad y=t+r' h=[s_2]_n+u_0$$
for some integers $r,r'$ and some $s_1,s_2\in T$. Define the integer
$$Y=m(s_1-s_2).$$
Subtracting the second equality from the first gives $(r-r')h=[s_1]_n-[s_2]_n$. Multiplying by $m$ and using $m h=0$ yields
$$[Y]_n=m([s_1]_n-[s_2]_n)=(r-r')m h=0.$$
Hence $n$ divides $Y$.

By Lemma 2 applied with $j=m$ and $w=s_1$, using $m\le4L$ and $4Ls_1<n$, we get $ms_1<n$. Similarly $ms_2<n$. Both $ms_1$ and $ms_2$ are nonnegative, so $-n<Y<n$ and therefore $|Y|<n$. Since $n>0$, $n\mid Y$, and $|Y|<n$, we get $Y=0$. As $m>0$, this implies $s_1=s_2$. Consequently
$$x=[s_1]_n+u_0=[s_2]_n+u_0=y.$$
Thus any two elements of $E$ are equal, so $E$ has cardinality at most $1$. ∎

<!-- lean: Formalism.FrobeniusOrbits.hostThickOrbit -->
**Theorem 6 (Thick orbit dichotomy).** Let $n,L$ be natural numbers with $n>0$ and $L\ge2$. Let $T$ be a finite set of natural numbers such that $4Ls<n$ for every $s\in T$, and assume $T$ satisfies the no-relation condition. Then for all $u_0,t,h\in G_n$, both of the following hold:

1. If $\operatorname{ord}(h)>4L$, then for every integer $i_0$, the set
$$\{q\in\mathbb Z: i_0\le q<i_0+L\ \text{and}\ t+q h\in u_0+T\}$$
has cardinality at most $2$.

2. If $\operatorname{ord}(h)\le4L$, then the set
$$\{x\in G_n:\ x=t+r h\ \text{for some }r\in\mathbb Z,\ \text{and}\ x\in u_0+T\}$$
has cardinality at most $1$.

*Proof.* The first assertion is exactly Proposition 4. The second assertion is exactly Proposition 5, whose hypothesis $n>0$ is among the assumptions. Therefore both alternatives hold for every $u_0,t,h\in G_n$. ∎
