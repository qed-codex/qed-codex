---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/LocalLanglandsGL.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This account concerns the local Langlands correspondence for $\mathrm{GL}_n$ over the nonarchimedean local field $K=E_w$ obtained by completing a number field $E$ at a finite place $w$. The central statement is the published local Langlands proposition for $\mathrm{GL}$: for every such local datum there is a unique reciprocity map $r$ from irreducible smooth complex representations of all $\mathrm{GL}_n(K)$ to isomorphism classes of Weil–Deligne representations, subject to a list of local laws, and these maps are compatible under change of fields. The development defines the laws, records the consequence of each law, and proves the elementary identities relating local Artin reciprocity, unramified characters, twists, and residue cardinalities.

Fix a number field $E$, a finite place $w$ of $E$, an algebraic closure $\Omega$ of $E$, a valuation ring $A$ of $\Omega$ with valuation $v_A$, and a place $h$ of $\Omega$ over $w$. Put $K=E_w$. Let $W=W_h$ be the Weil group, with degree homomorphism $\deg:W\to\mathbb{Z}$. Let $q_w=\#(\mathcal O_E/w)$. A Weil–Deligne representation over $W$ is a finite-dimensional complex representation $\rho$ of $W$, together with a nilpotent endomorphism $N$, satisfying

$$
\rho(\sigma)N=q_w^{\deg\sigma}N\rho(\sigma),
$$

with the usual smoothness and semisimplicity conditions. Let $\mathcal{WD}$ denote the set of isomorphism classes of Weil–Deligne representations. Let $\mathrm{Irr}(K)$ be the disjoint union over $n\ge0$ of isomorphism classes of irreducible smooth complex representations of $\mathrm{GL}_n(K)$. For an actual representation $\pi$, write $\mathrm{cl}(\pi)$ for its class in $\mathrm{Irr}(K)$.

We write $x\boxplus y$ for the direct sum of Weil–Deligne classes, $0_{\mathcal{WD}}$ for the zero class, $x\boxtimes y$ for their tensor product, $x^\vee$ for the dual, and $x\langle \xi\rangle$ for the twist by a smooth character $\xi:W\to\mathbb{C}^\times$. For a smooth character $\chi:K^\times\to\mathbb{C}^\times$ and $n\ge 0$, write $\det_n\chi$ for the one-dimensional representation of $\mathrm{GL}_n(K)$ on $\mathbb{C}$ given by $g\mapsto \chi(\det g)$, and for $x\in\mathrm{Irr}(K)$ represented by $\pi$ on $\mathrm{GL}_n(K)$, write $x\cdot\chi\in\mathrm{Irr}(K)$ for the class of the twisted representation $g\mapsto \chi(\det g)\pi(g)$. For $c\in\mathbb{C}^\times$, let $\mathrm{unr}_K(c)$ be the unramified character of $K^\times$ sending a uniformizer to $c$, and let $\mathrm{unr}_W(c)$ be the unramified character of $W$ sending $\sigma$ to $c^{\deg\sigma}$. For real $s$, the Tate twist is $x(s)=x\langle \mathrm{unr}_W(q_w^s)\rangle$. We write $\mathbf{1}_\xi$ for the one-dimensional Weil–Deligne class defined by a smooth character $\xi$ (with zero monodromy), and $\mathrm{sp}_\ell$ for the special Weil–Deligne representation of dimension $\ell$. For a Weil–Deligne class $x$ and $\sigma\in W$, let $\operatorname{eig}(x,\sigma)$ be the multiset of eigenvalues of $x(\sigma)$, and let $\operatorname{charpol}(x,\sigma)$ be its characteristic polynomial.

<!-- lean: GlobalTheory.LocLanglands.cls -->
**Definition 1 (Class of an irreducible representation).** For a nonarchimedean local field $k$ and an irreducible smooth representation $\pi$ of $\mathrm{GL}_n(k)$, the class $\mathrm{cl}(\pi)$ is the element of $\mathrm{Irr}(k)$ represented by $\pi$ in degree $n$.

<!-- lean: GlobalTheory.LocLanglands.sumList -->
**Definition 2 (Finite direct sums).** For a finite list $x_1,\dots,x_m\in\mathcal{WD}$, put

$$
\sum_{i=1}^{m}{}^{\boxplus}\, x_i=x_1\boxplus\cdots\boxplus x_m,
$$

with the empty sum equal to $0_{\mathcal{WD}}$.

<!-- lean: GlobalTheory.LocLanglands.IsIrrWD -->
**Definition 3 (Irreducible Weil–Deligne class).** A class $x\in\mathcal{WD}$ is irreducible if some representative on $\mathbb{C}^n$ has irreducible underlying Weil-group representation.

<!-- lean: GlobalTheory.LocLanglands.IsTameWD -->
**Definition 4 (Tame Weil–Deligne class).** Let $\mathcal I$ be the inertia subgroup. An element $\sigma\in\mathcal I$ is wild if $v_A(\sigma z-z)<v_A(z)$ for every nonzero $z\in\Omega$. A class $x\in\mathcal{WD}$ is tame if some representative acts trivially on every wild element.

Let $a:W\to K^\times$ be a local Artin reciprocity map: $a$ is surjective, continuous on inertia, satisfies $\operatorname{ord}_K(a(\sigma))=-\deg\sigma$, every smooth character of $W$ factors through $a$ from a smooth character of $K^\times$, and $a$ is compatible with global Artin reciprocity. An epsilon family $\varepsilon$ assigns to every number field $M$ embedded in $\Omega$ with $\Omega$ algebraic over $M$, every place $v$ over $A$, every additive character $\psi$ of the completion $M_v$, and every $x\in\mathcal{WD}$, a unit $\varepsilon(M,v,\psi,x)\in\mathbb{C}^\times$.

<!-- lean: GlobalTheory.LocLanglands.Laws -->
**Definition 5 (Local Langlands laws).** Let $r:\mathrm{Irr}(K)\to\mathcal{WD}$. We say that $r$ satisfies the local Langlands laws with respect to $a$ and $\varepsilon$ if the following fifteen conditions hold.

1. $r$ is a bijection.
2. If $x\in\mathrm{Irr}(K)$ has degree $n$, then $\dim r(x)=n$.
3. For every smooth character $\chi:K^\times\to\mathbb{C}^\times$,

$$
r(\mathrm{cl}(\det{}_1\chi))=\mathbf{1}_{\chi\circ a}.
$$

4. For every nontrivial continuous additive character $\psi:K\to\mathbb{T}$ (where $\mathbb{T}=\{z\in\mathbb{C}:|z|=1\}$ is the unit circle), every $m\ge0$, every cuspidal irreducible $\pi$ of $\mathrm{GL}_{m+1}(K)$, and every irreducible $\tau$ of $\mathrm{GL}_m(K)$, the pair $(\pi,\tau)$ satisfies the local epsilon functional equation with constant

$$
\varepsilon\bigl(E,w,h,\psi,\ r(\mathrm{cl}\pi)\boxtimes r(\mathrm{cl}\tau)\bigr).
$$

5. For every $x\in\mathrm{Irr}(K)$ and every smooth character $\chi$,

$$
r(x\cdot\chi)=r(x)\boxtimes r(\mathrm{cl}(\det{}_1\chi)).
$$

6. If $x\in\mathrm{Irr}(K)$ has central character $\omega$, then for every $\sigma\in W$,

$$
\prod \operatorname{eig}(r(x),\sigma)=\omega(a(\sigma)).
$$

7. If $\pi'$ is the contragredient of $\pi$ on $\mathrm{GL}_n(K)$, then

$$
r(\mathrm{cl}\pi')=r(\mathrm{cl}\pi)^\vee.
$$

8. An element $x\in\mathrm{Irr}(K)$ is cuspidal if and only if $r(x)$ is irreducible.
9. A segment is a positive dimension $d$, a cuspidal irreducible class of $\mathrm{GL}_d(K)$, and a positive length $\ell$. If a representation $x$ is the Langlands quotient of a multiset of segments $\Delta_1,\dots,\Delta_m$, with lengths $\ell_i$, then

$$
r(x)=\sum_{i=1}^{m}{}^{\boxplus}\left(r(\mathrm{first}(\Delta_i))\Bigl(\frac{\ell_i-1}{2}\Bigr)\boxtimes \mathrm{sp}_{\ell_i}\right),
$$

where $\mathrm{first}(\Delta_i)$ is the cuspidal starting class of the segment.
10. For every $n\ge0$ and every smooth character $\chi$,

$$
r(\mathrm{cl}(\det{}_n\chi))
=
\sum_{j=0}^{n-1}{}^{\boxplus}\,\mathbf{1}_{\chi\circ a}\Bigl(\frac{n-1}{2}-j\Bigr).
$$

11. If $\pi$ is equivalent to the normalized parabolic induction of $\pi_1\boxtimes\pi_2$ from $\mathrm{GL}_{m_1}(K)\times\mathrm{GL}_{m_2}(K)$ to $\mathrm{GL}_{m_1+m_2}(K)$, then

$$
r(\mathrm{cl}\pi)=r(\mathrm{cl}\pi_1)\boxplus r(\mathrm{cl}\pi_2).
$$

12. If $x$ has cuspidal support multiset $\Sigma$, then for every $\sigma\in W$,

$$
\operatorname{charpol}(r(x),\sigma)
=
\prod_{y\in\Sigma}\operatorname{charpol}(r(y),\sigma).
$$

13. An element $x\in\mathrm{Irr}(K)$ is spherical if and only if $r(x)$ is unramified.
14. If $x$ is spherical with Satake parameters $\alpha_1,\dots,\alpha_n$, then $r(x)$ is the diagonal Weil–Deligne class with entries $\alpha_i^{-1}$.
15. Let $U_1=\{g\in\mathrm{GL}_n(\mathcal O_K): g\equiv I_n \pmod{\mathfrak m_K}\}$ be the principal congruence subgroup of $\mathrm{GL}_n(\mathcal O_K)$, where $\mathfrak m_K$ is the maximal ideal of $\mathcal O_K$. The space of $U_1$-fixed vectors in $x$ is nonzero if and only if $r(x)$ is tame.

<!-- lean: GlobalTheory.LocLanglands.Laws.bij -->
**Lemma 1 (Bijectivity).** If $r$ satisfies the local Langlands laws, then $r$ is a bijection.

<!-- lean: GlobalTheory.LocLanglands.Laws.dim -->
**Lemma 2 (Dimension).** If $r$ satisfies the local Langlands laws, then for every $x\in\mathrm{Irr}(K)$ of degree $n$, the Weil–Deligne class $r(x)$ has dimension $n$.

<!-- lean: GlobalTheory.LocLanglands.Laws.one -->
**Lemma 3 (Characters).** If $r$ satisfies the local Langlands laws, then for every smooth character $\chi:K^\times\to\mathbb{C}^\times$,

$$
r(\mathrm{cl}(\det{}_1\chi))=\mathbf{1}_{\chi\circ a}.
$$

<!-- lean: GlobalTheory.LocLanglands.Laws.eps -->
**Lemma 4 (Epsilon functional equation).** If $r$ satisfies the local Langlands laws, then for every nontrivial continuous additive character $\psi:K\to\mathbb{T}$, every $m\ge0$, every cuspidal irreducible $\pi$ of $\mathrm{GL}_{m+1}(K)$, and every irreducible $\tau$ of $\mathrm{GL}_m(K)$, the pair $(\pi,\tau)$ satisfies the local epsilon functional equation with constant

$$
\varepsilon\bigl(E,w,h,\psi,\ r(\mathrm{cl}\pi)\boxtimes r(\mathrm{cl}\tau)\bigr).
$$

<!-- lean: GlobalTheory.LocLanglands.Laws.twist -->
**Lemma 5 (Twist law).** If $r$ satisfies the local Langlands laws, then for every $x\in\mathrm{Irr}(K)$ and every smooth character $\chi$,

$$
r(x\cdot\chi)=r(x)\boxtimes r(\mathrm{cl}(\det{}_1\chi)).
$$

<!-- lean: GlobalTheory.LocLanglands.Laws.central -->
**Lemma 6 (Central character).** If $r$ satisfies the local Langlands laws and $x\in\mathrm{Irr}(K)$ has central character $\omega$, then for every $\sigma\in W$,

$$
\prod \operatorname{eig}(r(x),\sigma)=\omega(a(\sigma)).
$$

<!-- lean: GlobalTheory.LocLanglands.Laws.prod -->
**Lemma 7 (Product law).** If $r$ satisfies the local Langlands laws and $\pi$ is equivalent to the normalized parabolic induction of $\pi_1\boxtimes\pi_2$ from $\mathrm{GL}_{m_1}(K)\times\mathrm{GL}_{m_2}(K)$ to $\mathrm{GL}_{m_1+m_2}(K)$, then

$$
r(\mathrm{cl}\pi)=r(\mathrm{cl}\pi_1)\boxplus r(\mathrm{cl}\pi_2).
$$

<!-- lean: GlobalTheory.LocLanglands.Laws.dual -->
**Lemma 8 (Dual law).** If $r$ satisfies the local Langlands laws and $\pi'$ is the contragredient of $\pi$ on $\mathrm{GL}_n(K)$, then

$$
r(\mathrm{cl}\pi')=r(\mathrm{cl}\pi)^\vee.
$$

<!-- lean: GlobalTheory.LocLanglands.Laws.cusp -->
**Lemma 9 (Cuspidality).** If $r$ satisfies the local Langlands laws, then $x\in\mathrm{Irr}(K)$ is cuspidal if and only if $r(x)$ is irreducible.

<!-- lean: GlobalTheory.LocLanglands.Laws.langlands -->
**Lemma 10 (Langlands classification).** If $r$ satisfies the local Langlands laws, then for every multiset of segments $\Delta_1,\dots,\Delta_m$ and every $x\in\mathrm{Irr}(K)$ that is the Langlands quotient of this multiset,

$$
r(x)=\sum_{i=1}^{m}{}^{\boxplus}\left(r(\mathrm{first}(\Delta_i))\Bigl(\frac{\ell_i-1}{2}\Bigr)\boxtimes \mathrm{sp}_{\ell_i}\right),
$$

where $\ell_i$ is the length of $\Delta_i$.

<!-- lean: GlobalTheory.LocLanglands.Laws.det -->
**Lemma 11 (Determinant characters).** If $r$ satisfies the local Langlands laws, then for every $n\ge0$ and every smooth character $\chi$,

$$
r(\mathrm{cl}(\det{}_n\chi))
=
\sum_{j=0}^{n-1}{}^{\boxplus}\,\mathbf{1}_{\chi\circ a}\Bigl(\frac{n-1}{2}-j\Bigr).
$$

<!-- lean: GlobalTheory.LocLanglands.Laws.supp -->
**Lemma 12 (Support).** If $r$ satisfies the local Langlands laws and $x\in\mathrm{Irr}(K)$ has cuspidal support multiset $\Sigma$, then for every $\sigma\in W$,

$$
\operatorname{charpol}(r(x),\sigma)
=
\prod_{y\in\Sigma}\operatorname{charpol}(r(y),\sigma).
$$

<!-- lean: GlobalTheory.LocLanglands.Laws.sph -->
**Lemma 13 (Spherical representations).** If $r$ satisfies the local Langlands laws, then $x\in\mathrm{Irr}(K)$ is spherical if and only if $r(x)$ is unramified.

<!-- lean: GlobalTheory.LocLanglands.Laws.sat -->
**Lemma 14 (Satake parameters).** If $r$ satisfies the local Langlands laws and $x$ is spherical with Satake parameters $\alpha_1,\dots,\alpha_n$, then $r(x)$ is the diagonal Weil–Deligne class with entries $\alpha_i^{-1}$.

<!-- lean: GlobalTheory.LocLanglands.Laws.depth -->
**Lemma 15 (Depth).** If $r$ satisfies the local Langlands laws, then for every $x\in\mathrm{Irr}(K)$, the space of vectors fixed by the principal congruence subgroup $U_1$ is nonzero if and only if $r(x)$ is tame.

<!-- lean: GlobalTheory.LocLanglands.IsRec -->
**Definition 6 (Local reciprocity).** A map $r:\mathrm{Irr}(K)\to\mathcal{WD}$ is a local reciprocity if there exist a local Artin map $a:W\to K^\times$ and a Deligne epsilon family $\varepsilon$ such that $r$ satisfies the local Langlands laws. An epsilon family is Deligne if it is additive under direct sums, agrees with Tate’s epsilon for characters transported by local Artin reciprocity, and satisfies the usual induction formula.

<!-- lean: GlobalTheory.LocLanglands.FieldCompatible -->
**Definition 7 (Field compatibility).** Let $r:\mathrm{Irr}(K)\to\mathcal{WD}$ and $r':\mathrm{Irr}(K')\to\mathcal{WD}'$ be correspondences for two local data. They are field compatible if for every ring isomorphism $\phi:\Omega\to\Omega'$, every field embedding $j:E\to E'$, and every continuous ring isomorphism $i:K\to K'$ satisfying

$$
z\in A \iff \phi(z)\in A',\qquad
\phi(\iota_E^\Omega(x))=\iota_{E'}^{\Omega'}(j(x)),\qquad
i(\iota_E^K(x))=\iota_{E'}^{K'}(j(x)),
$$

where $\iota$ denotes the natural embeddings, and for every $n$, every irreducible $\pi$ of $\mathrm{GL}_n(K)$, every irreducible $\pi'$ of $\mathrm{GL}_n(K')$, and every complex-linear isomorphism $e:\pi\to\pi'\circ \mathrm{map}(i)$ intertwining the actions (where $\mathrm{map}(i):\mathrm{GL}_n(K)\to\mathrm{GL}_n(K')$ applies $i$ entrywise), there exist Weil–Deligne representatives $b=(\rho_b,N_b)$ of $r(\mathrm{cl}\pi)$ and $b'=(\rho_{b'},N_{b'})$ of $r'(\mathrm{cl}\pi')$ on $\mathbb{C}^n$ such that $N_b=N_{b'}$ and $\rho_b(\sigma)=\rho_{b'}(\sigma')$ whenever $\phi(\sigma z)=\sigma'(\phi(z))$ for all $z\in\Omega$.

<!-- lean: GlobalTheory.Published.LocalLanglandsGL -->
**Definition 8 (Published local Langlands statement for $\mathrm{GL}$).** The statement asserts two things. First, for every local datum $(E,\Omega,A,w,h)$, there exists a unique map $r:\mathrm{Irr}(K)\to\mathcal{WD}$ satisfying the local reciprocity condition. Second, any two local reciprocities for two local data are field compatible.

<!-- lean: GlobalTheory.LocLanglands.lpChar_lpOfChar -->
**Theorem 1 (Tensor with a one-dimensional representation is twist).** Let $x\in\mathcal{WD}$ and let $\xi:W\to\mathbb{C}^\times$ be smooth. Then

$$
x\boxtimes \mathbf{1}_\xi=x\langle \xi\rangle.
$$

*Proof.* Choose a representative of $x$ on $\mathbb{C}^n$. Tensoring with the one-dimensional representation $\mathbf{1}_\xi$ and identifying $\mathbb{C}^n\otimes\mathbb{C}\cong\mathbb{C}^n$ sends $v$ to $\xi(\sigma)x(\sigma)v$. This is precisely the twist by $\xi$. The smoothness of $\xi$ ensures that the resulting class is again a Weil–Deligne class. ∎

<!-- lean: GlobalTheory.LocLanglands.resCard_eq_normV -->
**Theorem 2 (Residue cardinality).** For a finite place $w$ of $E$, the residue field cardinality of the completion $K=E_w$ equals

$$
q_w=\#(\mathcal O_E/w).
$$

*Proof.* The ring of integers of $K$ is the completion of the local ring at $w$. Reduction modulo the maximal ideal therefore identifies the residue field of $K$ with the residue field of the local ring $\mathcal O_{E,w}$, which is $\mathcal O_E/w$. Taking cardinalities gives the claim. ∎

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin.unrChar_comp -->
**Theorem 3 (Unramified characters under local Artin reciprocity).** Let $a$ be a local Artin map. For every $c\in\mathbb{C}^\times$,

$$
\mathrm{unr}_K(c)\circ a=\mathrm{unr}_W(c^{-1}).
$$

*Proof.* For $\sigma\in W$,

$$
(\mathrm{unr}_K(c)\circ a)(\sigma)=c^{\operatorname{ord}_K(a(\sigma))}.
$$

The local Artin ord relation gives $\operatorname{ord}_K(a(\sigma))=-\deg\sigma$. Hence

$$
c^{\operatorname{ord}_K(a(\sigma))}=c^{-\deg\sigma}=(c^{-1})^{\deg\sigma}
=\mathrm{unr}_W(c^{-1})(\sigma).
$$

∎

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin.absPow_comp -->
**Theorem 4 (Powers of absolute value under local Artin reciprocity).** Let $a$ be a local Artin map. For every real $s$,

$$
(|\cdot|_K^s)\circ a=\mathrm{unr}_W(q_w^s).
$$

*Proof.* For $\sigma\in W$, the left side is $|a(\sigma)|_K^s$. Since the residue cardinality of $K$ is $q_w$, the normalized absolute value satisfies $|\varpi_K|_K=q_w^{-1}$. Therefore

$$
|a(\sigma)|_K^s
=
q_w^{-s\operatorname{ord}_K(a(\sigma))}.
$$

Using $\operatorname{ord}_K(a(\sigma))=-\deg\sigma$, this becomes

$$
q_w^{s\deg\sigma}=(q_w^s)^{\deg\sigma},
$$

which is exactly $\mathrm{unr}_W(q_w^s)(\sigma)$. ∎

<!-- lean: GlobalTheory.LocLanglands.Laws.tw_eq -->
**Theorem 5 (Twist law in Weil–Deligne terms).** If $r$ satisfies the local Langlands laws with local Artin map $a$, then for every $x\in\mathrm{Irr}(K)$ and every smooth character $\chi:K^\times\to\mathbb{C}^\times$,

$$
r(x\cdot\chi)=r(x)\langle \chi\circ a\rangle.
$$

*Proof.* By the twist law,

$$
r(x\cdot\chi)=r(x)\boxtimes r(\mathrm{cl}(\det{}_1\chi)).
$$

By the character law,

$$
r(\mathrm{cl}(\det{}_1\chi))=\mathbf{1}_{\chi\circ a}.
$$

Theorem 1 then identifies $r(x)\boxtimes \mathbf{1}_{\chi\circ a}$ with the twist $r(x)\langle \chi\circ a\rangle$. ∎

<!-- lean: GlobalTheory.LocLanglands.Laws.nu_eq -->
**Theorem 6 (Tate twist law).** If $r$ satisfies the local Langlands laws, then for every $x\in\mathrm{Irr}(K)$ and every real $s$,

$$
r(x\cdot\nu(s))=r(x)(s),
$$

where $\nu(s)$ is the twist by $|\det|^s$ and $y(s)$ is the Tate twist by $q_w^s$.

*Proof.* The twist $\nu(s)$ is the character twist by $|\cdot|_K^s$. By Theorem 5,

$$
r(x\cdot\nu(s))=r(x)\bigl\langle (|\cdot|_K^s)\circ a\bigr\rangle.
$$

Theorem 4 gives $(|\cdot|_K^s)\circ a=\mathrm{unr}_W(q_w^s)$, so the right side is precisely the Tate twist $r(x)(s)$. ∎

<!-- lean: GlobalTheory.LocLanglands.Laws.eq_iff -->
**Theorem 7 (Equality of images characterizes equivalence).** If $r$ satisfies the local Langlands laws, then for every $n\ge0$ and every pair of irreducible smooth representations $\pi,\pi'$ of $\mathrm{GL}_n(K)$,

$$
r(\mathrm{cl}\pi)=r(\mathrm{cl}\pi') \iff \pi\cong \pi'.
$$

*Proof.* Since $r$ is bijective (and in particular injective), $r(\mathrm{cl}\pi)=r(\mathrm{cl}\pi')$ holds if and only if $\mathrm{cl}(\pi)=\mathrm{cl}(\pi')$ in $\mathrm{Irr}(K)$. By definition of $\mathrm{Irr}(K)$, two irreducible smooth representations of $\mathrm{GL}_n(K)$ represent the same class if and only if they are equivalent. ∎

<!-- lean: GlobalTheory.LocLanglands.Laws.exists_rep -->
**Theorem 8 (Surjectivity with prescribed dimension).** If $r$ satisfies the local Langlands laws, then for every $y\in\mathcal{WD}$ there exists an irreducible representation $\pi$ of $\mathrm{GL}_{\dim y}(K)$ such that

$$
r(\mathrm{cl}\pi)=y.
$$

*Proof.* By bijectivity, choose $x\in\mathrm{Irr}(K)$ with $r(x)=y$. If $x$ has degree $n$, the dimension law gives $\dim y=n$. Choosing a representative $\pi$ of the class $x$ in degree $n$ gives $r(\mathrm{cl}\pi)=y$. ∎
