---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/SuccMin.lean"
declarations: ["Formalism.FN.SuccessiveMinima.mem_smul_iff_gauge", "Formalism.FN.SuccessiveMinima.finite_lat_inter", "Formalism.FN.SuccessiveMinima.exists_gap", "Formalism.FN.SuccessiveMinima.exists_pos_bot", "Formalism.FN.existsSuccessiveMinimaVectors"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ac449882dcb364a34802eefc244755de5ccc8bf61bebb5c719a8b2cec058cc0f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 2, "verified": 5, "wrong": 0}
---

# Setting

The module is noncomputable. It opens `MeasureTheory`, `Module`, `Metric`, and `Set`, and uses the scoped `Pointwise` notation. The main namespace for D1–D6 is `Formalism.FN.SuccessiveMinima`; D7 has full name `Formalism.FN.existsSuccessiveMinimaVectors`.

Throughout D1–D6, `E` is a type in `Type` (universe 0), equipped with a normed additive commutative group structure, a real normed space structure, and finite-dimensionality over `ℝ`. Thus `E` is a finite-dimensional real normed vector space. The notation $tK$ below means the set $t \bullet K$ of scalar multiples of elements of $K$. When writing $L\cap S$, the $\mathbb Z$-submodule $L$ is identified with its underlying set in $E$. The symbol $\operatorname{finrank}_{\mathbb R}$ denotes real dimension. The symbols `gauge` and `succMin` are used as in the reference material.

D3 is separately universe-polymorphic in its type $\alpha$.

---

## D1. `Formalism.FN.SuccessiveMinima.mem_smul_iff_gauge`

Let $K\subseteq E$. Assume $K$ is compact, convex over $\mathbb R$, and satisfies $0\in \operatorname{int} K$. Let $t\in\mathbb R$ satisfy $0\le t$, and let $u\in E$. Then

$$
u\in tK \quad\Longleftrightarrow\quad \operatorname{gauge}_K(u)\le t.
$$

Here $tK$ is the set $\{t x:x\in K\}$, and $\operatorname{gauge}_K$ is the Minkowski functional of $K$.

Proof description: From $0\in\operatorname{int}K$, the set $K$ is a neighbourhood of $0$, hence is absorbent. The proof splits on whether $t=0$ or $t>0$. If $t=0$, then $tK=\{0\}$ because $K$ is nonempty. The forward direction is immediate. Conversely, if $\operatorname{gauge}_K(u)\le 0$ and $u\ne0$, then positivity of the gauge for nonzero points in an absorbent bounded set gives $\operatorname{gauge}_K(u)>0$, a contradiction. If $t>0$, membership $u\in tK$ is rewritten as $t^{-1}u\in K$. The characterization of the gauge being at most $1$ identifies $t^{-1}u\in K$ with $\operatorname{gauge}_K(t^{-1}u)\le1$, using convexity and the fact that $K$ is closed because compact. Then homogeneity of the gauge under nonnegative scalars gives $\operatorname{gauge}_K(t^{-1}u)=t^{-1}\operatorname{gauge}_K(u)$, and the inequality $t^{-1}\operatorname{gauge}_K(u)\le1$ is equivalent to $\operatorname{gauge}_K(u)\le t$ because $t>0$.

---

## D2. `Formalism.FN.SuccessiveMinima.finite_lat_inter`

Let $L$ be a $\mathbb Z$-submodule of $E$, equipped with the discrete topology on its subtype. Let $s\subseteq E$ be bounded in the bornological sense. Then

$$
(L\cap s)\text{ is finite.}
$$

Proof description: Since $E$ is finite-dimensional over $\mathbb R$, it is a proper metric space. A discrete additive subgroup $L$ is closed in $E$. The assumption of discrete topology gives that the underlying set of $L$ is discrete. Applying the metric result that a bounded set intersected with a closed discrete set is finite gives the claim, after rewriting the intersection as $s\cap L$.

---

## D3. `Formalism.FN.SuccessiveMinima.exists_gap`

Let $\alpha$ be any type. Let $f:\alpha\to\mathbb R$. Let $B\subseteq\alpha$ be finite. Let $c,T\in\mathbb R$ satisfy $c<T$. Assume

$$
\forall u\in B,\quad c<f(u).
$$

Then there exists $m\in\mathbb R$ such that

$$
c<m,\qquad m\le T,\qquad \forall u\in B,\ m\le f(u).
$$

Proof description: Consider the finite set $\{T\}\cup f(B)$. It is nonempty because it contains $T$, so it has a minimum $m$. Since $T$ is in the set, $m\le T$. If the minimum is attained at $T$, then $c<T=m$. If it is attained at some $f(u)$ with $u\in B$, then $c<f(u)=m$. Finally, because every $f(u)$ with $u\in B$ belongs to the finite set, minimality gives $m\le f(u)$ for all $u\in B$.

---

## D4. `Formalism.FN.SuccessiveMinima.succMin_mem`

Let $L$ be a $\mathbb Z$-submodule of $E$, with the discrete topology on $L$. Let $K\subseteq E$ be compact, convex over $\mathbb R$, and satisfy $0\in\operatorname{int}K$. Let $i\in\mathbb N$ and $T\in\mathbb R$. Assume

$$
0\le T
$$

and

$$
i\le \operatorname{finrank}_{\mathbb R}\!\left(\operatorname{span}_{\mathbb R}\bigl(L\cap TK\bigr)\right).
$$

Then

$$
0\le \operatorname{succMin}(L,K,i)
$$

and

$$
i\le \operatorname{finrank}_{\mathbb R}\!\left(
\operatorname{span}_{\mathbb R}\bigl(L\cap \operatorname{succMin}(L,K,i)K\bigr)
\right).
$$

Proof description: Let

$$
S=\{t\in\mathbb R:0\le t,\quad
i\le \operatorname{finrank}_{\mathbb R}(\operatorname{span}_{\mathbb R}(L\cap tK))\}.
$$

The hypothesis says $T\in S$, so $S$ is nonempty, and it is bounded below by $0$. Hence $s:=\inf S=\operatorname{succMin}(L,K,i)$ satisfies $0\le s\le T$. If $s=T$, the second desired inequality is exactly the hypothesis at $T$. Otherwise $s<T$. Define the finite set

$$
B=\{u:u\in L\cap TK,\ s<\operatorname{gauge}_K(u)\}.
$$

It is finite by D2, because it is contained in $L\cap TK$ and $TK$ is bounded since $K$ is compact. Apply D3 to $f=\operatorname{gauge}_K$, the finite set $B$, $c=s$, and $T$. This gives $m$ with $s<m\le T$ and $m\le\operatorname{gauge}_K(u)$ for every $u\in B$. Since $s=\inf S<m$, choose $t\in S$ with $t<m$. Then $s\le t$. Using D1, one shows $L\cap tK\subseteq L\cap sK$. Indeed, for $u\in L\cap tK$, D1 gives $\operatorname{gauge}_K(u)\le t$. If $s<\operatorname{gauge}_K(u)$, then $u\in B$ because $u\in TK$ follows from $\operatorname{gauge}_K(u)\le t<m\le T$ and D1. Thus $m\le\operatorname{gauge}_K(u)$, contradicting $\operatorname{gauge}_K(u)\le t<m$. Hence $\operatorname{gauge}_K(u)\le s$, and D1 gives $u\in sK$. Therefore

$$
\operatorname{span}_{\mathbb R}(L\cap tK)\subseteq
\operatorname{span}_{\mathbb R}(L\cap sK).
$$

Since $t\in S$, the dimension inequality for $s$ follows from monotonicity of `finrank` under subspace inclusion.

---

## D5. `Formalism.FN.SuccessiveMinima.exists_pos_bot`

Let $L$ be a $\mathbb Z$-submodule of $E$ with discrete topology. Let $K\subseteq E$ be compact, convex over $\mathbb R$, and satisfy $0\in\operatorname{int}K$. Then there exists $m\in\mathbb R$ such that $0<m$ and for every $t\in\mathbb R$,

$$
0\le t<m \quad\Longrightarrow\quad
\operatorname{span}_{\mathbb R}(L\cap tK)=\bot.
$$

Proof description: Since $0\in\operatorname{int}K$, the set $K$ is a neighbourhood of $0$, hence absorbent. Define

$$
B=\{u:u\in L\cap K,\ u\ne0\}.
$$

This is finite by D2 because $K$ is compact, hence bounded. Apply D3 to $f=\operatorname{gauge}_K$, the finite set $B$, $c=0$, and $T=1$. For $u\in B$, we have $u\ne0$ and $u\in K$, so positivity of the gauge on nonzero points of an absorbent bounded set gives $0<\operatorname{gauge}_K(u)$. Thus D3 gives $m$ with $0<m\le1$ and $m\le\operatorname{gauge}_K(u)$ for every nonzero $u\in L\cap K$.

Now fix $t$ with $0\le t<m$. To prove $\operatorname{span}_{\mathbb R}(L\cap tK)=\bot$, take $u\in L\cap tK$ and show $u=0$. If $u\ne0$, D1 gives $\operatorname{gauge}_K(u)\le t$. Since $t<m\le1$, we have $\operatorname{gauge}_K(u)\le1$. Applying D1 with scalar $1$ gives $u\in K$. Hence $u\in B$, so $m\le\operatorname{gauge}_K(u)$. But $\operatorname{gauge}_K(u)\le t<m$, a contradiction. Therefore $u=0$, and the span is the bottom submodule.

---

## D6. `Formalism.FN.SuccessiveMinima.exists_span_top`

Let $L$ be a $\mathbb Z$-submodule of $E$ with discrete topology, and assume $L$ is a $\mathbb Z$-lattice in $E$ in the sense of `IsZLattice ℝ L`. Let $K\subseteq E$ be compact, convex over $\mathbb R$, and satisfy $0\in\operatorname{int}K$. Then there exists $T\in\mathbb R$ such that

$$
0\le T
$$

and

$$
\operatorname{span}_{\mathbb R}(L\cap TK)=\top.
$$

Proof description: Choose a real-linearly independent set $b\subseteq L$ whose real span equals the real span of $L$. Such a set exists by general linear algebra, and it is finite because $E$ is finite-dimensional. Let $M$ be an upper bound for the finite set of values $\operatorname{gauge}_K(x)$ for $x\in b$. Put $T=\max(M,0)$, so $T\ge0$. For every $x\in b$, we have $x\in L$ and $\operatorname{gauge}_K(x)\le M\le T$, so D1 gives $x\in TK$. Thus $b\subseteq L\cap TK$, hence

$$
\operatorname{span}_{\mathbb R} b\subseteq
\operatorname{span}_{\mathbb R}(L\cap TK).
$$

But $\operatorname{span}_{\mathbb R} b=\operatorname{span}_{\mathbb R} L$, and because $L$ is a $\mathbb Z$-lattice, $\operatorname{span}_{\mathbb R} L=\top$. Therefore the span of $L\cap TK$ is also $\top$.

---

## D7. `Formalism.FN.existsSuccessiveMinimaVectors`

This theorem has no explicit parameters. It asserts the proposition `Formalism.FN.SuccMinFacts` from the reference material. Unfolding that proposition, the statement is as follows.

Let $E$ be a type in `Type` with a normed additive commutative group structure, a real normed space structure, and finite-dimensionality over $\mathbb R$. Let $L$ be a $\mathbb Z$-submodule of $E$, with the discrete topology on $L$, and assume `IsZLattice ℝ L`. Let $K\subseteq E$. Assume $K$ is compact, convex over $\mathbb R$, symmetric in the sense that $x\in K$ implies $-x\in K$, and satisfies $0\in\operatorname{int}K$. Put $d=\operatorname{finrank}_{\mathbb R}E$.

Then there exists a family

$$
v:\operatorname{Fin}(d)\to E
$$

such that all of the following hold:

1. $v$ is $\mathbb R$-linearly independent.
2. For every $i\in\operatorname{Fin}(d)$, one has $v_i\in L$.
3. For every $i\in\operatorname{Fin}(d)$, one has
   

$$
v_i\in \operatorname{succMin}(L,K,(i+1))K,
$$

   where $(i+1)$ means the natural number $(i:\mathbb N)+1$.
4. For every $i\in\operatorname{Fin}(d)$,
   

$$
0<\operatorname{succMin}(L,K,(i+1)).
$$

5. The sequence
   

$$
i\mapsto \operatorname{succMin}(L,K,(i+1))
$$

   on $\operatorname{Fin}(d)$ is monotone with respect to the order on $\operatorname{Fin}(d)$ and the usual order on $\mathbb R$.
6. For every $i\in\operatorname{Fin}(d)$ and every $u\in E$, if $u\in L$ and
   

$$
u\in \operatorname{succMin}(L,K,(i+1))\operatorname{int}K,
$$

   then
   

$$
u\in \operatorname{span}_{\mathbb R}\bigl(v(\{k\in\operatorname{Fin}(d):k<i\})\bigr).
$$

   Here $k<i$ is the strict order on $\operatorname{Fin}(d)$, and the set is the image of the earlier vectors $v_k$ with $k<i$.

Proof description: The proof uses D1 throughout to translate membership in $tK$ into the inequality $\operatorname{gauge}_K(u)\le t$. The symmetry hypothesis on $K$ is assumed in the statement but is not used in the proof.

First, D6 gives some $T\ge0$ such that

$$
\operatorname{span}_{\mathbb R}(L\cap TK)=\top.
$$

Hence the real dimension of this span is $d$, so for every $j\le d$, the real number $T$ is admissible in the defining set for $\operatorname{succMin}(L,K,j)$. Applying D4, for every $j\le d$,

$$
0\le \operatorname{succMin}(L,K,j)
$$

and

$$
j\le \operatorname{finrank}_{\mathbb R}
\bigl(\operatorname{span}_{\mathbb R}
(L\cap \operatorname{succMin}(L,K,j)K)\bigr).
$$

Denote $\sigma_j=\operatorname{succMin}(L,K,j)$.

Next, if $0\le s\le t$, then $L\cap sK\subseteq L\cap tK$. Indeed, for $u\in L\cap sK$, D1 gives $\operatorname{gauge}_K(u)\le s\le t$, so D1 gives $u\in tK$. Also, by definition of $\sigma_j$ as an infimum, if $0\le t$ and $j\le\operatorname{finrank}_{\mathbb R}(\operatorname{span}_{\mathbb R}(L\cap tK))$, then $\sigma_j\le t$.

Now D5 gives a positive $m$ such that for every $t$ with $0\le t<m$,

$$
\operatorname{span}_{\mathbb R}(L\cap tK)=\bot.
$$

This implies $\sigma_j>0$ for every $1\le j\le d$. Indeed, if $\sigma_j\le0$, then since also $0\le\sigma_j$, we have $\sigma_j<m$, so the span at $t=\sigma_j$ is bottom. But the dimension inequality from D4 says $j\le\operatorname{finrank}_{\mathbb R}$ of that span, which would force $j\le0$, impossible for $j\ge1$.

Next, one constructs linearly independent families

$$
w:\operatorname{Fin}(k)\to E
$$

for every $k\le d$, such that every $w_j$ lies in $L$ and in $\sigma_{j+1}K$. This is proved by induction on $k$. The case $k=0$ is empty. For the step from $k$ to $k+1$, the dimension inequality for $j=k+1$ says

$$
k+1\le \operatorname{finrank}_{\mathbb R}
(\operatorname{span}_{\mathbb R}(L\cap \sigma_{k+1}K)).
$$

If every element of $L\cap \sigma_{k+1}K$ were contained in the span of the previously constructed $k$ vectors, then the span of $L\cap \sigma_{k+1}K$ would have dimension at most $k$, contradiction. Therefore choose

$$
x\in L\cap \sigma_{k+1}K
$$

outside the span of the previous vectors. Appending $x$ to the previous family preserves linear independence, and the new vector has the required lattice and scaling properties. Taking $k=d$ gives the desired family $v$.

The positivity statement in D7 follows from $\sigma_j>0$ for $j=(i:\mathbb N)+1$, since $1\le j\le d$. The monotonicity of $i\mapsto\sigma_{i+1}$ follows from the lower-bound property: if $i\le j$ in $\operatorname{Fin}(d)$, then $i+1\le j+1$, and the dimension inequality for $\sigma_{j+1}$ together with the infimum property gives $\sigma_{i+1}\le\sigma_{j+1}$.

Finally, fix $i\in\operatorname{Fin}(d)$ and $u\in L$ with

$$
u\in \sigma_{i+1}\operatorname{int}K.
$$

Write $u=\sigma_{i+1}y$ with $y\in\operatorname{int}K$. Since $\sigma_{i+1}>0$ and points in the interior of $K$ have gauge strictly less than $1$, homogeneity of the gauge gives

$$
\operatorname{gauge}_K(u)
=\sigma_{i+1}\operatorname{gauge}_K(y)
<\sigma_{i+1}.
$$

Let

$$
W=\operatorname{span}_{\mathbb R}(L\cap \operatorname{gauge}_K(u)K).
$$

By D1, $u\in W$. The dimension of $W$ is at most $i$. If it were larger than $i$, then the lower-bound property would give

$$
\sigma_{i+1}\le \operatorname{gauge}_K(u),
$$

contradicting the strict inequality above. Also, the lower-bound property gives

$$
\sigma_{\dim W}\le \operatorname{gauge}_K(u).
$$

For every $k<\dim W$, the vector $v_k$ lies in $L$ and in $\sigma_{k+1}K$, and the monotonicity of the sets $L\cap tK$ together with $\sigma_{k+1}\le\sigma_{\dim W}\le\operatorname{gauge}_K(u)$ implies $v_k\in W$. Thus the first $\dim W$ vectors span a subspace of $W$ of dimension $\dim W$, hence they span all of $W$. Since $u\in W$ and $\dim W\le i$, it follows that $u$ lies in the span of those $v_k$ with $k<i$. This proves the final containment property.
