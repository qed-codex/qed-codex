---
module: "Mathlib/Analysis/Normed/Operator/Compact/FredholmAlternative.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "0df444a360eaa60ab8c11dca51a86af692955474"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the Fredholm alternative for compact operators on Banach spaces: if $T$ is a compact continuous linear operator on a Banach space over $\mathbb{R}$ or $\mathbb{C}$ and $\lambda\neq0$, then either $\lambda$ is an eigenvalue of $T$, or $T-\lambda I$ is invertible with bounded inverse. Equivalently, every nonzero point of the spectrum of a compact operator is an eigenvalue. The central idea is first to prove that if $\lambda$ is not an eigenvalue, then $T-\lambda I$ is bounded below; if, in addition, $T-\lambda I$ were not invertible, Riesz’s lemma would produce a bounded sequence in the nested ranges of $(T-\lambda I)^n$ whose images under $T$ are pairwise separated by at least $|\lambda|$, while compactness of $T$ would force those images to have a convergent subsequence, a contradiction.

The argument follows Section 2 of Terry Tao’s blog post “A Proof of the Fredholm Alternative” (https://terrytao.wordpress.com/2011/04/10/a-proof-of-the-fredholm-alternative/); in the Lean formalization, it is adapted from real or complex Banach spaces to nontrivially normed fields (see the remarks below).

Throughout the main text, $\mathbb{K}$ is either $\mathbb{R}$ or $\mathbb{C}$, $X$ is a Banach space over $\mathbb{K}$ with norm $\lVert\cdot\rVert$, $I:X\to X$ is the identity operator, and $T:X\to X$ is a continuous linear operator. For $R\ge0$, write $B[0,R]=\{x\in X:\lVert x\rVert\le R\}$ for the closed ball of radius $R$ about the origin; in particular, $B[0,1]$ is the closed unit ball. For a vector $z$ and a nonempty subset $Y$ of a normed space, write $\operatorname{dist}(z,Y)=\inf_{y\in Y}\lVert z-y\rVert$. A continuous linear operator $T$ is *compact* if the image of every bounded set is relatively compact, or equivalently if $T(B[0,1])$ has compact closure. A scalar $\lambda\in\mathbb{K}$ is an *eigenvalue* of $T$ if there is a nonzero vector $v\in X$ with $Tv=\lambda v$. The *resolvent set* of $T$ consists of those $\lambda\in\mathbb{K}$ for which $T-\lambda I$ is bijective with bounded inverse, and the *spectrum* of $T$ is its complement in $\mathbb{K}$. A linear operator $L:X\to X$ is *bounded below* (or *antilipschitz*) if there exists $K>0$ such that
$$ \lVert x\rVert \le K\lVert Lx\rVert \qquad (x\in X). $$
Given $\lambda\in\mathbb{K}$, we write $S=T-\lambda I$ throughout.

<!-- lean: IsCompactOperator.antilipschitz_of_not_hasEigenvalue -->
**Theorem 1 (Boundedness below away from eigenvalues).** Let $T$ be compact and let $\lambda\neq0$. If $\lambda$ is not an eigenvalue of $T$, then $S=T-\lambda I$ is bounded below: there exists $K>0$ such that
$$ \lVert x\rVert \le K\lVert Sx\rVert \qquad (x\in X). $$

*Proof.* Suppose no such $K>0$ exists. Then for every $M>0$ there is $x\in X$ with $\lVert Sx\rVert<M\lVert x\rVert$; in particular, $x\neq0$. Replacing $x$ by $\lVert x\rVert^{-1}x$ (which is valid over $\mathbb{R}$ or $\mathbb{C}$), we obtain a unit vector with $\lVert Sx\rVert<M$. Applying this with $M=1/n$ for each integer $n\ge1$ yields a sequence $(x_n)$ in $X$ such that
$$ \lVert x_n\rVert=1 \quad\text{and}\quad \lVert Sx_n\rVert<\frac{1}{n}. $$
In particular, $Sx_n\to0$.

Set $y_n=Tx_n$. Since $Sx_n=Tx_n-\lambda x_n$, the reverse triangle inequality gives
$$ \lVert y_n\rVert \ge |\lambda|\lVert x_n\rVert-\lVert Sx_n\rVert > |\lambda|-\frac{1}{n}. $$
Because $\lambda\neq0$, we have $\lVert y_n\rVert\ge|\lambda|/2>0$ for all sufficiently large $n$.

Since $\lVert x_n\rVert=1$, every $y_n=Tx_n$ lies in $T(B[0,1])$, which has compact closure because $T$ is compact. Hence there is a subsequence $(y_{n_k})$ converging to some $y\in X$. Passing to the limit in $\lVert y_{n_k}\rVert\ge|\lambda|/2$ shows that $\lVert y\rVert\ge|\lambda|/2>0$, so $y\neq0$. Moreover, $S=T-\lambda I$ commutes with $T$, so
$$ Sy_{n_k}=S(Tx_{n_k})=T(Sx_{n_k}). $$
Since $Sx_{n_k}\to0$ and $T$ is continuous, $T(Sx_{n_k})\to0$, so $Sy_{n_k}\to0$. On the other hand, continuity of $S$ gives $Sy_{n_k}\to Sy$. By uniqueness of limits, $Sy=0$, so $Ty=\lambda y$ with $y\neq0$. This contradicts the assumption that $\lambda$ is not an eigenvalue of $T$. $\square$

**Remark (Generality in Lean).** In Lean, `IsCompactOperator.antilipschitz_of_not_hasEigenvalue` assumes `[NontriviallyNormedField 𝕜]`, `[NormedAddCommGroup X]`, `[NormedSpace 𝕜 X]`, a compact continuous linear map `T : X →L[𝕜] X`, and `μ : 𝕜` with `μ ≠ 0` and `¬ HasEigenvalue T μ`. Completeness of `X` is not assumed, since compactness of `T` alone provides the convergent subsequence. Over a general nontrivially normed field, norms of scalars need not take all positive real values, so one cannot rescale to exact norm $1$; instead Lean chooses a scalar $c\in\mathbb{K}$ with $\lVert c\rVert>1$ and rescales into the shell $\lVert c\rVert^{-1}\le\lVert x_n\rVert\le1$, which still keeps $x_n\in B[0,1]$ and yields the uniform lower bound $\lVert y_n\rVert\ge\lVert\mu\rVert\lVert c\rVert^{-1}/2>0$ for large $n$.

<!-- lean: IsCompactOperator.hasEigenvalue_or_mem_resolventSet -->
**Theorem 2 (Fredholm alternative for compact operators).** Let $T$ be compact and let $\lambda\neq0$. Then either $\lambda$ is an eigenvalue of $T$, or $\lambda$ belongs to the resolvent set of $T$.

*Proof.* Suppose for contradiction that $\lambda$ is neither an eigenvalue of $T$ nor in the resolvent set of $T$, and let $S=T-\lambda I$. Since $\lambda$ is not an eigenvalue, $S$ is injective. By the Banach bounded-inverse theorem, any bijective continuous linear operator on the Banach space $X$ has a bounded inverse; because $\lambda$ is not in the resolvent set, $S$ cannot be bijective, so injectivity forces $S$ to be nonsurjective.

By Theorem 1, $S$ is bounded below: there exists $K>0$ with $\lVert x\rVert\le K\lVert Sx\rVert$ for all $x\in X$. We claim that $S$ maps every closed subset $C\subseteq X$ to a closed subset of $X$. Indeed, if $(z_n)$ is a sequence in $C$ such that $(Sz_n)$ converges to $w\in X$, then
$$ \lVert z_m-z_n\rVert \le K\lVert Sz_m-Sz_n\rVert, $$
so $(z_n)$ is Cauchy. By completeness of $X$, $z_n\to z$ for some $z\in X$; since $C$ is closed, $z\in C$, and by continuity of $S$, $Sz=w\in S(C)$.

For each integer $n\ge0$, let $V_n=S^n(X)$ be the range of $S^n$. Then $V_0=X$ and $V_{n+1}=S(V_n)$ for all $n\ge0$. By induction, $V_{n+1}\subseteq V_n$ (since $V_1=S(X)\subseteq X=V_0$, and $V_{n+1}\subseteq V_n$ implies $V_{n+2}=S(V_{n+1})\subseteq S(V_n)=V_{n+1}$), and each $V_n$ is a closed linear subspace of $X$ (since $V_0=X$ is closed and $S$ maps closed sets to closed sets). Furthermore, $V_{n+1}$ is a proper subspace of $V_n$ for every $n\ge0$: if $V_{n+1}=V_n$, then for any $a\in X$ we would have $S^n a\in V_n=V_{n+1}$, so $S^n a=S^{n+1}b=S^n(Sb)$ for some $b\in X$; injectivity of $S^n$ would then give $a=Sb$, contradicting nonsurjectivity of $S$.

Fix any real number $R>1$. We apply Riesz’s lemma in the following form: if $Y$ is a proper closed linear subspace of a normed space $Z$ over $\mathbb{R}$ or $\mathbb{C}$, then there exists $z\in Z$ with $\lVert z\rVert\le R$ and $\operatorname{dist}(z,Y)\ge1$. Applying this to the proper closed subspace $V_{n+1}$ of $V_n$ for each $n\ge0$, we obtain a sequence $(f_n)$ with $f_n\in V_n$ such that
$$ \lVert f_n\rVert\le R \quad\text{and}\quad \operatorname{dist}(f_n,V_{n+1})\ge1. $$

We claim that for all integers $0\le m<n$,
$$ \lVert Tf_m-Tf_n\rVert \ge |\lambda|. $$
Given $m<n$, define
$$ u=\lambda^{-1}\bigl(Sf_n-Sf_m+\lambda f_n\bigr). $$
Since $n\ge m+1$, we have $f_n\in V_n\subseteq V_{m+1}$ and $Sf_n\in V_{n+1}\subseteq V_{m+1}$; also $f_m\in V_m$, so $Sf_m\in V_{m+1}$. Because $V_{m+1}$ is a linear subspace, $u\in V_{m+1}$. Using $T=S+\lambda I$, we compute
$$ \lambda(f_m-u)=\lambda f_m-Sf_n+Sf_m-\lambda f_n=(Sf_m+\lambda f_m)-(Sf_n+\lambda f_n)=Tf_m-Tf_n. $$
Since $u\in V_{m+1}$ and $\operatorname{dist}(f_m,V_{m+1})\ge1$, we have $\lVert f_m-u\rVert\ge1$. Therefore
$$ \lVert Tf_m-Tf_n\rVert = |\lambda|\,\lVert f_m-u\rVert \ge |\lambda|. $$

On the other hand, $\lVert f_n\rVert\le R$ for every $n$, so $Tf_n$ lies in the bounded-image set $T(B[0,R])$, which has compact closure because $T$ is compact. Hence $(Tf_n)$ has a convergent subsequence. Since a convergent sequence is Cauchy and $|\lambda|>0$, that subsequence contains two distinct terms $Tf_{n_k}$ and $Tf_{n_\ell}$ (with $n_k<n_\ell$) at distance strictly less than $|\lambda|$, contradicting the separation inequality above. $\square$

**Remark (Generality in Lean).** In Lean, `IsCompactOperator.hasEigenvalue_or_mem_resolventSet` assumes `[NontriviallyNormedField 𝕜]`, `[NormedAddCommGroup X]`, `[NormedSpace 𝕜 X]`, `[CompleteSpace X]`, a compact continuous linear map `T : X →L[𝕜] X`, and `μ : 𝕜` with `μ ≠ 0`. Completeness of `X` is used both for the Banach bounded-inverse theorem and to show that the bounded-below continuous operator `S` is a closed embedding. Over a general nontrivially normed field, Riesz’s lemma with norm bound (`riesz_lemma_of_norm_lt`) requires a scalar `c : 𝕜` with `1 < ‖c‖` and a radius `R > ‖c‖` (Lean picks such a `c` using `NontriviallyNormedField` and sets `R = ‖c‖ + 1`), because scalar norms may have gaps and cannot be taken arbitrarily close to $1$.

<!-- lean: IsCompactOperator.hasEigenvalue_iff_mem_spectrum -->
**Theorem 3 (Nonzero spectral values are eigenvalues).** Let $T$ be compact and let $\lambda\neq0$. Then $\lambda$ is an eigenvalue of $T$ if and only if $\lambda$ lies in the spectrum of $T$.

*Proof.* Set $S=T-\lambda I$. If $\lambda$ is an eigenvalue of $T$, choose $v\neq0$ with $Tv=\lambda v$. Then $Sv=0$, so $S$ is not injective and therefore not bijective. Hence $\lambda$ is not in the resolvent set of $T$, which means $\lambda$ lies in the spectrum of $T$.

Conversely, suppose $\lambda$ lies in the spectrum of $T$, so $\lambda$ is not in the resolvent set of $T$. By Theorem 2, since $\lambda\neq0$, either $\lambda$ is an eigenvalue of $T$ or $\lambda$ belongs to the resolvent set of $T$. Since the second alternative fails, $\lambda$ is an eigenvalue of $T$. $\square$

**Remark (Generality in Lean).** In Lean, `IsCompactOperator.hasEigenvalue_iff_mem_spectrum` assumes `[NontriviallyNormedField 𝕜]`, `[NormedAddCommGroup X]`, `[NormedSpace 𝕜 X]`, `[CompleteSpace X]`, a compact continuous linear map `T : X →L[𝕜] X`, and `μ : 𝕜` with `μ ≠ 0`. The proof is unchanged: the forward direction is the general fact that every eigenvalue lies in the spectrum, and the reverse direction follows directly from Theorem 2.
