---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/IsCharTraceOfMul.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes a basic operation on characters of finite groups: averaging a character of a finite group over the fibres of a surjective homomorphism again produces a character of the target group. The central idea is to form, for each element of the target group, the sum of the representing operators over the corresponding fibre; these sums are multiplicative up to the positive integer cardinality of the kernel, and dividing by that cardinality yields a genuine representation. The two supporting results are a fibre-counting identity and the fact that the trace of any multiplicative family of endomorphisms is a character after restricting to the image of the identity.

A complex-valued function on a group is called a character if it is the trace of a finite-dimensional complex representation of that group.

*Lemma 1 (trace on an image subspace).* Let $V$ be a finite-dimensional complex vector space, let $W\le V$ be a linear subspace, and let $E:V\to V$ be a linear endomorphism with $E(V)\subseteq W$. Then

$$
\operatorname{tr}_V(E)=\operatorname{tr}_W(E|_W).
$$

*Proof.* Choose a basis of $W$ and extend it to a basis of $V$. Since $E(V)\subseteq W$, the matrix of $E$ in this basis has zero bottom rows. Hence its trace is the sum of the diagonal entries of the upper-left block, which is exactly the trace of the restriction $E|_W$. ∎

<!-- lean: GlobalTheory.GLm.isChar_trace_of_mul -->
**Theorem 2 (trace of a multiplicative family).** Let $G$ be a group, let $Y$ be a finite-dimensional complex vector space, and let $\Theta:G\to\operatorname{End}_{\mathbb C}(Y)$ be a map satisfying

$$
\Theta(ab)=\Theta(a)\circ\Theta(b)
$$

for all $a,b\in G$. Then the function

$$
g\longmapsto \operatorname{tr}_Y(\Theta(g))
$$

is a character of $G$.

*Proof.* Let $e$ be the identity of $G$ and put $Z=\operatorname{im}\Theta(e)$. For any $g\in G$ and $y\in Y$,

$$
\Theta(g)y=\Theta(e)\bigl(\Theta(g)y\bigr),
$$

because $\Theta(e)\circ\Theta(g)=\Theta(eg)=\Theta(g)$. Hence $\Theta(g)(Y)\subseteq Z$. In particular, $\Theta(g)$ maps $Z$ into $Z$, so the restriction $\Theta(g)|_Z$ is a well-defined endomorphism of $Z$.

Define $R(g)=\Theta(g)|_Z$. For $z\in Z$, write $z=\Theta(e)y$. Then

$$
R(e)z=\Theta(e)\Theta(e)y=\Theta(e^2)y=\Theta(e)y=z,
$$

so $R(e)$ is the identity on $Z$. For $a,b\in G$ and $z\in Z$,

$$
R(ab)z=\Theta(ab)z=\Theta(a)\bigl(\Theta(b)z\bigr).
$$

Since $\Theta(b)z\in Z$, this equals $R(a)(R(b)z)$. Thus

$$
R(ab)=R(a)\circ R(b),
$$

and $R$ is a finite-dimensional complex representation of $G$ on $Z$. By Lemma 1 applied to $E=\Theta(g)$ and $W=Z$,

$$
\operatorname{tr}_Y(\Theta(g))=\operatorname{tr}_Z(R(g)).
$$

Therefore $g\mapsto\operatorname{tr}_Y(\Theta(g))$ is the character of $R$. ∎

<!-- lean: GlobalTheory.GLm.sum_fibre_one -->
**Lemma 3 (fibre cardinality).** Let $F$ be a finite group, let $H$ be a group, let $p:F\to H$ be a surjective group homomorphism, and let $h\in H$. Put $K=\ker p$. Then

$$
\sum_{x\in F}\mathbf 1_{p(x)=h}=|K|,
$$

where the right-hand side is viewed as a complex number.

*Proof.* Choose $x_0\in F$ with $p(x_0)=h$, using surjectivity. Left multiplication by $x_0$ is a bijection $F\to F$. Therefore

$$
\sum_{x\in F}\mathbf 1_{p(x)=h}
=
\sum_{y\in F}\mathbf 1_{p(x_0y)=h}
=
\sum_{y\in F}\mathbf 1_{h\,p(y)=h}.
$$

Since $H$ is a group, $h\,p(y)=h$ if and only if $p(y)=e_H$, where $e_H$ is the identity of $H$. Hence the sum equals the number of $y\in F$ with $p(y)=e_H$, namely $|K|$. ∎

<!-- lean: GlobalTheory.GLm.isChar_fibre_mean -->
**Theorem 4 (fibre mean of a character).** Let $A$ and $B$ be finite groups, let $q:A\to B$ be a surjective group homomorphism, and let $\psi:A\to\mathbb C$ be a character. Put $L=\ker q$ and $s=|L|$. Then the function

$$
\Phi(b)=\frac{1}{s}\sum_{\substack{x\in A\\ q(x)=b}}\psi(x)
$$

is a character of $B$.

*Proof.* Since $\psi$ is a character, choose a finite-dimensional complex representation $\rho:A\to\operatorname{End}_{\mathbb C}(U)$ with

$$
\psi(x)=\operatorname{tr}_U(\rho(x))
$$

for all $x\in A$. Because $A$ is finite, the kernel $L$ is finite and contains the identity, so $s>0$ and $s^{-1}\in\mathbb C$.

For $b\in B$, set

$$
X_b=\{x\in A:q(x)=b\}
$$

and define

$$
S_b=\sum_{x\in X_b}\rho(x)\in\operatorname{End}_{\mathbb C}(U).
$$

We first prove the multiplicativity identity

$$
S_a\circ S_b=s\,S_{ab}
$$

for all $a,b\in B$. Indeed,

$$
S_a\circ S_b
=
\sum_{x\in X_a}\sum_{y\in X_b}\rho(x)\circ\rho(y)
=
\sum_{x\in X_a}\sum_{y\in X_b}\rho(xy).
$$

Fix $x\in X_a$. The map $y\mapsto xy$ is a bijection from $X_b$ to $X_{ab}$: if $y\in X_b$, then $q(xy)=q(x)q(y)=ab$, and conversely $z\in X_{ab}$ has preimage $x^{-1}z$ in $X_b$. Hence the inner sum equals $S_{ab}$. Therefore

$$
S_a\circ S_b=|X_a|\,S_{ab}.
$$

By Lemma 3, $|X_a|=s$, so $S_a\circ S_b=s\,S_{ab}$.

Now define

$$
N_b=s^{-1}S_b.
$$

Then

$$
N_a\circ N_b
=
s^{-2}(S_a\circ S_b)
=
s^{-2}(s\,S_{ab})
=
s^{-1}S_{ab}
=
N_{ab}.
$$

Thus $b\mapsto N_b$ is a multiplicative family of endomorphisms of $U$. By Theorem 2 applied to the group $B$, the function

$$
b\longmapsto \operatorname{tr}_U(N_b)
$$

is a character of $B$.

Finally, by linearity of the trace,

$$
\operatorname{tr}_U(N_b)
=
s^{-1}\sum_{x\in X_b}\operatorname{tr}_U(\rho(x))
=
s^{-1}\sum_{x\in X_b}\psi(x)
=
\Phi(b).
$$

Therefore $\Phi$ is a character of $B$. ∎
