---
module: "src/Formalism/HarderNarasimhan/StatementFrameF.lean"
declarations: ["Formalism.HN.FrameLA1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "65045533fa0c4ea4d3fcc5c73dfcbd1d5e5995c1472dd277ddfaf8a20efaf4ac", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 2, "verified": 1, "wrong": 0}
---

# Setting

The module is inside a `noncomputable section`. It opens the namespaces `Module`, `NumberField`, and `Formalism.CorankShareLayerCake.FR`. All declarations below live in the namespace `Formalism.HN`, so their full names are `Formalism.HN.FrameLA1`, `Formalism.HN.TheoremF`, and `Formalism.HN.TheoremFSharp`.

Each declaration is a definition of a proposition, not a theorem with a proof. The names `TheoremF` and `TheoremFSharp` do not imply that a proof is supplied here; the module only defines the corresponding proposition.

All type variables explicitly written as types lie in `Type` (universe 0), not in an arbitrary universe. Parenthesized arguments are explicit; square-bracketed typeclass assumptions are implicit instances. In the second and third declarations, the type families $V$ and $\iota$ are functions from $I$ to `Type`, so every $V_i$ and every $\iota_i$ lies in `Type`.

The notation $\mathcal O_K$ means the ring of integers of the number field $K$. The notation $\operatorname{InfinitePlace}(K)$ means the infinite places of $K$. For a finite index type $X$, $\operatorname{EuclideanSpace}_{\mathbb C}(X)$ is the complex Euclidean space on $X$. The symbols $\operatorname{frK}$, $\operatorname{frQ}$, and $\operatorname{hs2}$ refer to the corresponding reference definitions from `Formalism.CorankShareLayerCake.FR`. The symbols $\operatorname{htMap}$, $\operatorname{muDef}$, $\operatorname{muMaxDef}$, and $\operatorname{muMinDef}$ refer to the corresponding reference definitions from `Formalism.HN`.

---

## D1. `Formalism.HN.FrameLA1`

`Formalism.HN.FrameLA1` is a proposition. It says the following.

Let $\iota$ be a type with a finite-type structure. Let $V : \iota \to \mathrm{Type}$. For every $i : \iota$, assume $V_i$ is a normed additive commutative group, an inner product space over $\mathbb C$, and finite-dimensional over $\mathbb C$. Let $H$ be a type with the same three structures over $\mathbb C$. Suppose we are given

$$
B : \forall i,\ V_i \to_{\mathbb C} H,\qquad
c : \iota \to \mathbb R,\qquad
N_\tau : \forall i,\ \text{a }\mathbb C\text{-submodule of }V_i,
$$

and real numbers $e,\eta,\varepsilon$.

Then the following nested implication holds.

1. For every $i$, $0<c_i$.
2. The natural-number sum $\sum_i \dim_{\mathbb C} V_i$ is positive.
3. With $F_{c_i,B_i} = \operatorname{frK}(c_i,B_i)$, the identity endomorphism of $V_i$, and the reference function $\operatorname{hs2}$, one has
   

$$
\sum_i \operatorname{hs2}\bigl(F_{c_i,B_i}-\mathrm{id}\bigr)
   \le
   e\sum_i \dim_{\mathbb C} V_i .
$$

4. $0\le e$.
5. $e\le \frac14$.
6. $0\le \eta$.
7. With $Q_{c,B}=\operatorname{frQ}(c,B)$, an endomorphism of $H$, one has
   

$$
\operatorname{Re}\operatorname{tr}_H(Q_{c,B}\circ Q_{c,B})
   \le
   (1+\eta)\,
   \frac{\bigl(\operatorname{Re}\operatorname{tr}_H(Q_{c,B})\bigr)^2}
        {\dim_{\mathbb C} H}.
$$

8. One has
   

$$
\sum_i\bigl(\dim_{\mathbb C} V_i-\dim_{\mathbb C} N_{\tau,i}\bigr)
   \le
   \varepsilon\sum_i \dim_{\mathbb C} V_i .
$$

Under these hypotheses, the conclusion is

$$
\dim_{\mathbb C}\left(\bigvee_i B_i(N_{\tau,i})\right)^\perp
\le
(\eta+4\varepsilon+4\sqrt e)\,\dim_{\mathbb C} H .
$$

Here $B_i(N_{\tau,i})$ is the image of the submodule $N_{\tau,i}$ under the linear map $B_i$, the supremum $\bigvee_i$ is taken among $\mathbb C$-submodules of $H$, and the orthogonal complement is taken in $H$. All dimensions are complex dimensions, and dimensions occurring in arithmetic with real coefficients are regarded as real numbers.

No proof is supplied; this is a proposition-valued definition.

---

## D2. `Formalism.HN.TheoremF`

`Formalism.HN.TheoremF` is a proposition. Its quantified data, in order, are as follows.

First come types $K,W,\kappa,\kappa_1,I$, all in `Type`. The implicit typeclass assumptions, in order, are:

- $K$ is a field, a number field, a star ring, and totally complex;
- $W$ is an additive commutative group, a $K$-module, and an $\mathcal O_K$-module;
- the $\mathcal O_K$-module structure on $W$ is compatible with the $K$-module structure (scalar tower);
- $\kappa$ and $\kappa_1$ are finite types with decidable equality;
- $I$ is a finite nonempty type.

Next come type families $V : I\to\mathrm{Type}$ and $\iota : I\to\mathrm{Type}$, with the implicit assumptions, for every $i:I$, that $V_i$ is an additive commutative group, a $K$-module, and an $\mathcal O_K$-module; that the $\mathcal O_K$-module structure on $V_i$ is compatible with the $K$-module structure; and that $\iota_i$ is a finite type with decidable equality.

Then come the explicit data, in this order:

$$
\begin{aligned}
&b' : \operatorname{Basis}(\kappa,K,W),\\
&X' : \operatorname{InfinitePlace}(K)\to \operatorname{Matrix}(\kappa,\kappa,\mathbb C),\\
&cc : \operatorname{Submodule}(\mathcal O_K,W),\\
&b : \forall i,\ \operatorname{Basis}(\iota_i,K,V_i),\\
&X : \forall i,\ \operatorname{InfinitePlace}(K)\to \operatorname{Matrix}(\iota_i,\iota_i,\mathbb C),\\
&N : \forall i,\ \operatorname{Submodule}(\mathcal O_K,V_i),\\
&B : \forall i,\ V_i\to_K W,\\
&h : I\to\mathbb R,\\
&v : \operatorname{InfinitePlace}(K),\\
&Y : \forall i,\ \operatorname{Matrix}(\iota_i,\iota_i,\mathbb C),\\
&Y' : \operatorname{Matrix}(\kappa,\kappa,\mathbb C),\\
&\operatorname{Ball} : \forall i,\ \operatorname{Matrix}(\kappa\oplus\kappa_1,\iota_i,\mathbb C),\\
&\gamma : I\to\mathbb R,\\
&s,u,HH,e,\eta,\delta : \mathbb R.
\end{aligned}
$$

The hypotheses are assumed in the following order.

1. For every infinite place $w$, the determinant of $X'_w$ is a unit (equivalently, nonzero).
2. For every $i$ and every infinite place $w$, the determinant of $X_{i,w}$ is a unit.
3. For every $i$, the determinant of $Y_i$ is a unit.
4. The determinant of $Y'$ is a unit.
5. $cc$ is finitely generated over $\mathcal O_K$.
6. The $K$-linear span of the underlying set of $cc$ is all of $W$.
7. For every $i$, $N_i$ is finitely generated over $\mathcal O_K$.
8. For every $i$, the $K$-linear span of the underlying set of $N_i$ is all of $V_i$.
9. The natural-number sum $\sum_i \#(\iota_i)$ is positive.
10. For every $i$, the image of $N_i$ under $B_i$, viewed as an $\mathcal O_K$-linear map by restriction of scalars, is contained in $cc$.
11. For every $i$, if $B_i$ is not the zero linear map, then
    

$$
\operatorname{htMap}(b_i,X_i,b',X',B_i)\le h_i .
$$

12. One has
    

$$
s\left(\sum_i \#(\iota_i)\right)
    \le
    \sum_i \#(\iota_i)\bigl(\operatorname{muDef}(b_i,X_i,N_i)-h_i\bigr),
$$

    where each cardinality $\#(\iota_i)$ is regarded as a real number.
13. $0\le u$.
14. For every $i$,
    

$$
\operatorname{muMaxDef}(b_i,X_i,N_i)-h_i\le s+u .
$$

15. One has
    

$$
s-\operatorname{muMinDef}(b',X',cc)\le HH .
$$

16. $0\le HH$.
17. $0\le \delta$.
18. $\delta<1$.
19. One has
    

$$
(1-\delta)\,\#(\kappa\oplus\kappa_1)\le \#\kappa,
$$

    where both cardinalities are regarded as real numbers.
20. For every $i$, every $k:\kappa$, and every $j:\iota_i$, the entry of $\operatorname{Ball}_i$ in row $\operatorname{inl}(k)$ and column $j$ equals the $(k,j)$-entry of
    

$$
(Y')^{-1}\cdot M_i^{\mathrm{emb}_v}\cdot Y_i,
$$

    where $M_i=\operatorname{toMatrix}_{b_i,b'}(B_i)$ is the matrix of $B_i$ relative to the bases $b_i$ and $b'$, and $M_i^{\mathrm{emb}_v}$ means applying the embedding of the infinite place $v$ to every entry of $M_i$.
21. For every $i$, $0<\gamma_i$.
22. Let $L_i=\operatorname{toEuclideanLin}(\operatorname{Ball}_i)$, a linear map from $\operatorname{EuclideanSpace}_{\mathbb C}(\iota_i)$ to $\operatorname{EuclideanSpace}_{\mathbb C}(\kappa\oplus\kappa_1)$. Then
    

$$
\sum_i \operatorname{hs2}\bigl(\operatorname{frK}(\gamma_i,L_i)-\mathrm{id}\bigr)
    \le
    e\sum_i \#(\iota_i),
$$

    with cardinalities regarded as real numbers.
23. $0\le e$.
24. $e\le \frac14$.
25. Let
    

$$
E=\operatorname{EuclideanSpace}_{\mathbb C}(\kappa\oplus\kappa_1),
    \qquad
    Q=\operatorname{frQ}\bigl(\gamma,(L_i)_i\bigr),
$$

    so that $Q$ is an endomorphism of $E$. Then
    

$$
\operatorname{Re}\operatorname{tr}_E(Q\circ Q)
    \le
    (1+\eta)\,
    \frac{\bigl(\operatorname{Re}\operatorname{tr}_E Q\bigr)^2}
         {\#(\kappa\oplus\kappa_1)},
$$

    where the cardinality is regarded as a real number.
26. $0\le \eta$.

Under all these hypotheses, the conclusion is

$$
s-\log(\# I)
-\frac{1}{1-\delta}
\left(
4u\log\left(1+\frac{HH}{u}\right)
+(\eta+4\sqrt e)\,HH
\right)
\le
\operatorname{muDef}(b',X',cc).
$$

Here $\log$ is the real logarithm, $\sqrt e$ is the real square root, and $\#I$ is the cardinality of $I$ regarded as a real number.

No proof is supplied; this is a proposition-valued definition.

---

## D3. `Formalism.HN.TheoremFSharp`

`Formalism.HN.TheoremFSharp` is a proposition. Its quantified types, typeclass assumptions, explicit data, and hypotheses are exactly the same as those of `Formalism.HN.TheoremF`, listed above in the same order and with the same names and types. In particular, the final hypothesis is again $0\le\eta$.

The only difference is the conclusion. Under the same hypotheses, the conclusion is

$$
s
-\frac{1}{1-\delta}
\left(
4u\log\left(1+\frac{HH}{u}\right)
+(\eta+4\sqrt e)\,HH
\right)
\le
\operatorname{muDef}(b',X',cc).
$$

Thus, compared with `Formalism.HN.TheoremF`, the term $-\log(\# I)$ is omitted from the left-hand side. No proof is supplied; this is a proposition-valued definition.
