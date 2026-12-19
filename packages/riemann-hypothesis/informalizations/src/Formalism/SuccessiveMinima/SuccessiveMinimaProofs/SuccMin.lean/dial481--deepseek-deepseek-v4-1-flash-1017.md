---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/SuccMin.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the elementary theory of successive minima for a discrete lattice $L$ in a finite-dimensional real normed vector space $E$, relative to a compact convex body $K$ containing the origin in its interior. The central tool is the Minkowski functional of $K$, which converts membership in the scaled body $tK$ into an inequality. The main result is the existence of successive-minimum vectors: a real basis of $E$ whose $i$-th vector lies in $L\cap \mu_{i+1}(L,K)K$, with the successive minima positive and nondecreasing, and with the expected containment property for lattice points lying in smaller scaled interiors.

Throughout, $E$ is a finite-dimensional real normed vector space. A lattice is a discrete $\mathbb Z$-submodule $L\subseteq E$. For a set $K\subseteq E$ containing $0$ in its interior, define the Minkowski functional
$$
\gamma_K(u)=\inf\{r\ge 0: u\in rK\},
$$
where $rK=\{rx:x\in K\}$. For $i\in\mathbb N$, define the $i$-th successive minimum by
$$
\mu_i(L,K)=\inf\{t\ge 0: i\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap tK)\}.
$$
Here $L\cap tK$ means the intersection of the underlying set of $L$ with $tK$.

<!-- lean: Formalism.FN.SuccessiveMinima.mem_smul_iff_gauge -->
**Lemma 1 (Membership in a scaled convex body via the Minkowski functional).** Let $K\subseteq E$ be compact, convex, and satisfy $0\in\operatorname{int}K$. If $t\ge 0$ and $u\in E$, then
$$
u\in tK \quad\Longleftrightarrow\quad \gamma_K(u)\le t.
$$

**Proof.** If $t=0$, then $0K=\{0\}$ because $0\in K$, and the equivalence says that $\gamma_K(u)\le 0$ exactly when $u=0$. This uses compactness of $K$ to make $K$ bounded and the condition $0\in\operatorname{int}K$ to make $K$ absorbing, so the Minkowski functional is positive at every nonzero vector.

If $t>0$, then $u\in tK$ exactly when $t^{-1}u\in K$. For a closed convex set containing $0$ in its interior, $x\in K$ exactly when $\gamma_K(x)\le 1$; compactness supplies closedness. Also $\gamma_K(t^{-1}u)=t^{-1}\gamma_K(u)$ by real homogeneity. Hence
$$
u\in tK
\Longleftrightarrow t^{-1}u\in K
\Longleftrightarrow \gamma_K(t^{-1}u)\le 1
\Longleftrightarrow t^{-1}\gamma_K(u)\le 1
\Longleftrightarrow \gamma_K(u)\le t.
$$
This proves the lemma.

<!-- lean: Formalism.FN.SuccessiveMinima.finite_lat_inter -->
**Lemma 2 (A bounded set meets a discrete lattice in finitely many points).** Let $L\subseteq E$ be a discrete $\mathbb Z$-submodule. If $B\subseteq E$ is bounded, then $L\cap B$ is finite.

**Proof.** Since $E$ is finite-dimensional over $\mathbb R$, it is a proper metric space. A discrete additive subgroup of a finite-dimensional real normed space is closed. In a proper metric space, a closed discrete subset meets every bounded set in only finitely many points. Applying this to the closed discrete set $L$ and the bounded set $B$ gives the conclusion.

<!-- lean: Formalism.FN.SuccessiveMinima.exists_gap -->
**Lemma 3 (A finite gap below a finite set of values).** Let $X$ be a set, let $f:X\to\mathbb R$, and let $F\subseteq X$ be finite. Suppose $c_{\mathrm{gap}}<T_{\mathrm{gap}}$ and $f(x)>c_{\mathrm{gap}}$ for every $x\in F$. Then there exists $m_{\mathrm{gap}}\in\mathbb R$ such that
$$
c_{\mathrm{gap}}<m_{\mathrm{gap}}\le T_{\mathrm{gap}}
$$
and $m_{\mathrm{gap}}\le f(x)$ for every $x\in F$.

**Proof.** The finite set $\{T_{\mathrm{gap}}\}\cup f(F)$ has a minimum. Since every value in $f(F)$ is strictly larger than $c_{\mathrm{gap}}$, and $T_{\mathrm{gap}}>c_{\mathrm{gap}}$, this minimum is strictly larger than $c_{\mathrm{gap}}$. It is also at most $T_{\mathrm{gap}}$ and at most every $f(x)$ with $x\in F$.

<!-- lean: Formalism.FN.SuccessiveMinima.succMin_mem -->
**Lemma 4 (The successive-minimum threshold has the required dimension).** Let $L\subseteq E$ be a discrete $\mathbb Z$-submodule, and let $K\subseteq E$ be compact, convex, and satisfy $0\in\operatorname{int}K$. Let $i\in\mathbb N$ and let $T_{\mathrm{succ}}\ge 0$ satisfy
$$
i\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap T_{\mathrm{succ}}K).
$$
Then
$$
0\le \mu_i(L,K)
$$
and
$$
i\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}\bigl(L\cap \mu_i(L,K)K\bigr).
$$

**Proof.** Put
$$
S=\{t\ge 0: i\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap tK)\}.
$$
The hypothesis shows that $S$ is nonempty, and $S$ is bounded below by $0$. Let $r=\inf S=\mu_i(L,K)$. Then $0\le r\le T_{\mathrm{succ}}$.

If $r=T_{\mathrm{succ}}$, the second assertion is exactly the assumed dimension inequality for $T_{\mathrm{succ}}$. Suppose therefore that $r<T_{\mathrm{succ}}$. Consider the set
$$
B=\{u\in L\cap T_{\mathrm{succ}}K: r<\gamma_K(u)\}.
$$
Since $T_{\mathrm{succ}}K$ is bounded, Lemma 2 shows that $B$ is finite. By Lemma 3 applied to $\gamma_K$ on $B$, with $c_{\mathrm{gap}}=r$ and $T_{\mathrm{gap}}=T_{\mathrm{succ}}$, there exists $m_{\mathrm{succ}}$ such that
$$
r<m_{\mathrm{succ}}\le T_{\mathrm{succ}}
$$
and $m_{\mathrm{succ}}\le \gamma_K(u)$ for every $u\in B$. Since $m_{\mathrm{succ}}>r=\inf S$, choose $t_{\mathrm{succ}}\in S$ with $t_{\mathrm{succ}}<m_{\mathrm{succ}}$.

We claim that $L\cap t_{\mathrm{succ}}K\subseteq L\cap rK$. Let $u\in L\cap t_{\mathrm{succ}}K$. By Lemma 1, $\gamma_K(u)\le t_{\mathrm{succ}}<m_{\mathrm{succ}}\le T_{\mathrm{succ}}$. If $\gamma_K(u)>r$, then $u\in B$, so $m_{\mathrm{succ}}\le \gamma_K(u)$, contradicting $\gamma_K(u)\le t_{\mathrm{succ}}<m_{\mathrm{succ}}$. Hence $\gamma_K(u)\le r$, and Lemma 1 gives $u\in rK$. Thus $L\cap t_{\mathrm{succ}}K\subseteq L\cap rK$.

Because $t_{\mathrm{succ}}\in S$,
$$
i\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap t_{\mathrm{succ}}K)
\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap rK),
$$
which proves the required dimension inequality for $r=\mu_i(L,K)$.

<!-- lean: Formalism.FN.SuccessiveMinima.exists_pos_bot -->
**Lemma 5 (A positive radius below which the lattice meets the body only at zero).** Let $L\subseteq E$ be a discrete $\mathbb Z$-submodule, and let $K\subseteq E$ be compact, convex, and satisfy $0\in\operatorname{int}K$. Then there exists $m_{\mathrm{bot}}>0$ such that, for every $t\ge 0$ with $t<m_{\mathrm{bot}}$,
$$
\operatorname{span}_{\mathbb R}(L\cap tK)=\{0\}.
$$

**Proof.** Let
$$
B_{\mathrm{bot}}=\{u\in L\cap K: u\ne 0\}.
$$
Since $K$ is compact, it is bounded, so Lemma 2 shows that $B_{\mathrm{bot}}$ is finite. For every $u\in B_{\mathrm{bot}}$, the Minkowski functional satisfies $\gamma_K(u)>0$: compactness makes $K$ bounded, while $0\in\operatorname{int}K$ makes $K$ absorbing, and $u\ne 0$.

Apply Lemma 3 to $\gamma_K$ on $B_{\mathrm{bot}}$ with $c_{\mathrm{gap}}=0$ and $T_{\mathrm{gap}}=1$. We obtain $m_{\mathrm{bot}}>0$ with $m_{\mathrm{bot}}\le 1$ and $m_{\mathrm{bot}}\le \gamma_K(u)$ for every nonzero $u\in L\cap K$.

Now let $t\ge 0$ satisfy $t<m_{\mathrm{bot}}$, and let $u\in L\cap tK$. If $u\ne 0$, then Lemma 1 gives $\gamma_K(u)\le t<m_{\mathrm{bot}}\le 1$. Lemma 1 with $t=1$ gives $u\in K$. Hence $u\in B_{\mathrm{bot}}$, so $m_{\mathrm{bot}}\le \gamma_K(u)\le t<m_{\mathrm{bot}}$, a contradiction. Therefore $u=0$. Thus $L\cap tK=\{0\}$, and its real span is $\{0\}$.

<!-- lean: Formalism.FN.SuccessiveMinima.exists_span_top -->
**Lemma 6 (Some scaled body meets the lattice in a real spanning set).** Let $L\subseteq E$ be a discrete full $\mathbb Z$-lattice in $E$ (that is, a discrete $\mathbb Z$-submodule with $\operatorname{span}_{\mathbb R} L = E$). Let $K\subseteq E$ be compact, convex, and satisfy $0\in\operatorname{int}K$. Then there exists $T_{\mathrm{top}}\ge 0$ such that
$$
\operatorname{span}_{\mathbb R}(L\cap T_{\mathrm{top}}K)=E.
$$

**Proof.** Choose a real linearly independent subset $J\subseteq L$ whose real span equals the real span of $L$. Since $E$ is finite-dimensional, $J$ is finite. Let $M_{\mathrm{top}}$ be an upper bound for the finite set of real numbers $\gamma_K(x)$ with $x\in J$, and set $T_{\mathrm{top}}=\max(M_{\mathrm{top}},0)$. Then $T_{\mathrm{top}}\ge 0$.

For every $x\in J$, we have $x\in L$ and $\gamma_K(x)\le M_{\mathrm{top}}\le T_{\mathrm{top}}$. By Lemma 1, $x\in T_{\mathrm{top}}K$. Hence $J\subseteq L\cap T_{\mathrm{top}}K$, so
$$
\operatorname{span}_{\mathbb R}L
=\operatorname{span}_{\mathbb R}J
\subseteq \operatorname{span}_{\mathbb R}(L\cap T_{\mathrm{top}}K).
$$
Since $L$ is a full $\mathbb Z$-lattice in $E$, we have $\operatorname{span}_{\mathbb R}L=E$. Therefore $\operatorname{span}_{\mathbb R}(L\cap T_{\mathrm{top}}K)=E$.

<!-- lean: Formalism.FN.existsSuccessiveMinimaVectors -->
**Theorem 7 (Existence of successive-minimum vectors).** Let $E$ be a finite-dimensional real normed vector space with $n=\dim_{\mathbb R}E$. Let $L\subseteq E$ be a discrete full $\mathbb Z$-lattice in $E$ (a discrete $\mathbb Z$-submodule with $\operatorname{span}_{\mathbb R} L = E$). Let $K\subseteq E$ be compact, convex, centrally symmetric in the sense that $x\in K$ implies $-x\in K$, and satisfy $0\in\operatorname{int}K$. Then there exist vectors $v_0,\dots,v_{n-1}\in E$ such that:

1. $v_0,\dots,v_{n-1}$ are linearly independent over $\mathbb R$;
2. $v_i\in L$ for every $i=0,\dots,n-1$;
3. $v_i\in \mu_{i+1}(L,K)K$ for every $i=0,\dots,n-1$;
4. $\mu_{i+1}(L,K)>0$ for every $i=0,\dots,n-1$;
5. the sequence $\mu_1(L,K),\mu_2(L,K),\dots,\mu_n(L,K)$ is nondecreasing;
6. for every $i=0,\dots,n-1$ and every $u\in L$ with
$$
u\in \mu_{i+1}(L,K)\operatorname{int}K,
$$
one has
$$
u\in \operatorname{span}_{\mathbb R}\{v_k:0\le k<i\},
$$
where the span of the empty family is $\{0\}$.

**Proof.** By Lemma 6, choose $T_{\mathrm{span}}\ge 0$ such that
$$
\operatorname{span}_{\mathbb R}(L\cap T_{\mathrm{span}}K)=E.
$$
Then $\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap T_{\mathrm{span}}K)=n$. Hence, for every $j=0,1,\dots,n$, the pair $(j,T_{\mathrm{span}})$ satisfies the hypothesis of Lemma 4. Therefore, for every $j=0,1,\dots,n$,
$$
0\le \mu_j(L,K)
\quad\text{and}\quad
j\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}\bigl(L\cap \mu_j(L,K)K\bigr).
$$

First, we prove positivity. Fix $j=1,\dots,n$. Lemma 4 gives $\mu_j(L,K)\ge 0$. If $\mu_j(L,K)=0$, then Lemma 5, applied to $t=0$, gives
$$
\operatorname{span}_{\mathbb R}(L\cap \mu_j(L,K)K)=\{0\}.
$$
But Lemma 4 gives $j\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap \mu_j(L,K)K)=0$, a contradiction because $j\ge 1$. Thus $\mu_j(L,K)>0$.

Next, construct the vectors recursively. Suppose $v_0,\dots,v_{k-1}$ have been chosen linearly independent, with $v_\ell\in L\cap \mu_{\ell+1}(L,K)K$ for $\ell=0,\dots,k-1$. For $k<n$, Lemma 4 applied to $j=k+1$ gives
$$
k+1\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}\bigl(L\cap \mu_{k+1}(L,K)K\bigr).
$$
The span of $v_0,\dots,v_{k-1}$ has dimension $k$. Hence there exists
$$
v_k\in L\cap \mu_{k+1}(L,K)K
$$
outside $\operatorname{span}_{\mathbb R}\{v_0,\dots,v_{k-1}\}$. Appending $v_k$ preserves linear independence. After $n$ steps we obtain $v_0,\dots,v_{n-1}$ satisfying conditions 1–3.

For monotonicity, let $1\le i\le j\le n$. Lemma 4 applied to $j$ gives
$$
j\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}\bigl(L\cap \mu_j(L,K)K\bigr).
$$
Since $i\le j$, the nonnegative number $\mu_j(L,K)$ is an admissible threshold in the defining set for $\mu_i(L,K)$. Therefore $\mu_i(L,K)\le \mu_j(L,K)$, proving condition 5.

Finally, fix $i=0,\dots,n-1$ and let $u\in L$ satisfy $u\in \mu_{i+1}(L,K)\operatorname{int}K$. Write $u=\mu_{i+1}(L,K)y$ with $y\in\operatorname{int}K$. Since $\mu_{i+1}(L,K)>0$,
$$
\gamma_K(u)=\mu_{i+1}(L,K)\gamma_K(y)<\mu_{i+1}(L,K),
$$
because interior points of $K$ have Minkowski functional strictly less than $1$.

Let
$$
W=\operatorname{span}_{\mathbb R}\bigl(L\cap \gamma_K(u)K\bigr).
$$
By Lemma 1, $u\in \gamma_K(u)K$, and since $u\in L$, we have $u\in W$. If $\dim_{\mathbb R}W\ge i+1$, then $\gamma_K(u)$ would be an admissible threshold in the defining set for $\mu_{i+1}(L,K)$, so $\mu_{i+1}(L,K)\le \gamma_K(u)$, contradicting the strict inequality above. Hence $\dim_{\mathbb R}W\le i$.

For every $k<\dim_{\mathbb R}W$, we have $v_k\in L\cap \mu_{k+1}(L,K)K$. Since $k+1\le \dim_{\mathbb R}W$, monotonicity gives
$$
\mu_{k+1}(L,K)\le \mu_{\dim_{\mathbb R}W}(L,K).
$$
Also $\mu_{\dim_{\mathbb R}W}(L,K)\le \gamma_K(u)$, because $\gamma_K(u)$ is a threshold whose intersection span has dimension $\dim_{\mathbb R}W$. Thus $\mu_{k+1}(L,K)\le \gamma_K(u)$, and Lemma 1 gives $v_k\in \gamma_K(u)K$. Hence $v_k\in W$.

The vectors $v_0,\dots,v_{\dim_{\mathbb R}W-1}$ are linearly independent and lie in the $\dim_{\mathbb R}W$-dimensional space $W$, so they span $W$. Since $\dim_{\mathbb R}W\le i$, the space $W$ is contained in $\operatorname{span}_{\mathbb R}\{v_0,\dots,v_{i-1}\}$. Because $u\in W$, condition 6 follows.
