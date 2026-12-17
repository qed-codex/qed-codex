---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldInducedClassFunctionStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the induction theorem for characters over a subfield: if a function on a subgroup is the scalar extension of the character of a finite-dimensional representation over a base field $K$, then its induced function on the ambient finite group is again the scalar extension of the character of a finite-dimensional $K$-representation. The central idea is to induce the given $K$-representation from the subgroup to the group and then use the standard trace formula for the induced character, which is exactly the averaging formula defining the induced function.

Let $K$ and $L$ be fields, and suppose $L$ is a $K$-algebra with structure map $\iota:K\to L$. For a group $G$, a function $f:G\to L$ is called a character over $K$ if there exist $n\ge 0$ and a finite-dimensional $K$-linear representation $\rho:G\to \operatorname{GL}_n(K)$ such that

$$
f(g)=\iota\bigl(\operatorname{tr}\rho(g)\bigr)
$$

for every $g\in G$. Thus $f$ is obtained by extending scalars to $L$ from the character of a finite-dimensional $K$-representation.

Now let $G$ be a finite group, let $H\le G$ be a subgroup, and let $\varphi:H\to L$ be any function. Since $G$ is finite, $H$ is finite. The induced function $\operatorname{Ind}_H^G\varphi:G\to L$ is defined by

$$
\operatorname{Ind}_H^G\varphi(g)
=
\frac{1}{|H|}
\sum_{x\in G}
\widetilde{\varphi}(x^{-1}gx),
$$

where $|H|$ denotes the image in $L$ of the positive integer $|H|$, and $\widetilde{\varphi}:G\to L$ is the extension of $\varphi$ by zero outside $H$. When $L$ has characteristic zero, the positive integer $|H|$ is invertible in $L$.

*Lemma (induced character formula).* Let $K$ be a field of characteristic zero, let $G$ be a finite group, let $H\le G$, and let $V$ be a finite-dimensional $K$-vector space equipped with a representation $\rho:H\to \operatorname{GL}_K(V)$. Put $\tau(h)=\operatorname{tr}\rho(h)$ for $h\in H$, and extend $\tau$ by zero to a function $\widetilde{\tau}:G\to K$. Form the induced $K$-representation

$$
W=K[G]\otimes_{K[H]}V,
$$

where $G$ acts by left multiplication on the first factor. Then for every $g\in G$,

$$
\operatorname{tr}_W(g)
=
\frac{1}{|H|}
\sum_{x\in G}
\widetilde{\tau}(x^{-1}gx).
$$

Here $|H|$ is inverted in $K$, which is possible because $K$ has characteristic zero.

**Proof.** Choose representatives $x_i$ for the orbits of right multiplication by $H$ on $G$, so every element of $G$ is uniquely of the form $x_i h$ with $h\in H$. The induced module $W$ has a $K$-basis consisting of the elements $x_i\otimes v_j$, where $v_j$ runs over a $K$-basis of $V$. For fixed $i$, write $g x_i=x_k h$. Then

$$
g(x_i\otimes v)=x_k\otimes \rho(h)v.
$$

Thus this basis vector contributes to the trace only when $k=i$, in which case $h=x_i^{-1}gx_i\in H$, and the contribution is $\tau(x_i^{-1}gx_i)$. Therefore

$$
\operatorname{tr}_W(g)
=
\sum_{\substack{i\\x_i^{-1}gx_i\in H}}
\tau(x_i^{-1}gx_i).
$$

On the other hand, for $x=x_i h$ in the same right $H$-orbit as $x_i$,

$$
x^{-1}gx
=
h^{-1}(x_i^{-1}gx_i)h.
$$

If $x_i^{-1}gx_i\in H$, this is an $H$-conjugate of it, and since $\tau$ is the character of a representation, it is conjugation-invariant on $H$. Hence the sum of $\widetilde{\tau}(x^{-1}gx)$ over that orbit equals $|H|\tau(x_i^{-1}gx_i)$. If $x_i^{-1}gx_i\notin H$, no element of the orbit satisfies $x^{-1}gx\in H$, so the sum is zero. Dividing by $|H|$ gives the displayed formula. $\square$

<!-- lean: GlobalTheory.T.isCharacterOverSubfield_inducedClassFunction -->
**Theorem.** Let $K$ and $L$ be fields of characteristic zero, let $L$ be a $K$-algebra, let $G$ be a finite group, let $H\le G$, and let $\varphi:H\to L$. If $\varphi$ is a character over $K$, then $\operatorname{Ind}_H^G\varphi$ is a character over $K$.

**Proof.** Because $\varphi$ is a character over $K$, there exist $n\ge 0$ and a representation $\rho:H\to \operatorname{GL}_n(K)$ such that, writing $\tau(h)=\operatorname{tr}\rho(h)$, one has $\varphi(h)=\iota(\tau(h))$ for all $h\in H$. Form the induced $K$-representation $W=K[G]\otimes_{K[H]}K^n$. Its character is the $K$-valued function

$$
\Theta(g)
=
\frac{1}{|H|}
\sum_{x\in G}
\widetilde{\tau}(x^{-1}gx),
$$

by the lemma. Here the inverse of $|H|$ is taken in $K$, using that $K$ has characteristic zero, and the sum is finite because $G$ is finite.

After extending scalars from $K$ to $L$, the trace of each group element is obtained by applying $\iota$ to the $K$-trace. Since $\iota$ is a field homomorphism, it sends the inverse of $|H|$ in $K$ to the inverse of the image of $|H|$ in $L$, and it sends $\widetilde{\tau}$ to $\widetilde{\varphi}$. Therefore

$$
\iota(\Theta(g))
=
\frac{1}{|H|}
\sum_{x\in G}
\widetilde{\varphi}(x^{-1}gx)
=
\operatorname{Ind}_H^G\varphi(g)
$$

for every $g\in G$. Thus $\operatorname{Ind}_H^G\varphi$ is the scalar extension to $L$ of the character of the finite-dimensional $K$-representation $W$, so it is a character over $K$. $\square$
