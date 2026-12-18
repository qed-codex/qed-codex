---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/LocBasic.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central result is the basic localization package for submodules: it collects the elementary order and lattice properties of the localization $\ell_S(L)$ of an $R$-submodule $L$ at a multiplicative submonoid $S\subseteq R$, together with a maximal-ideal separation principle and a star-compatible decomposition at prime ideals. The key operation is
\[
\ell_S(L)=\{\,x\in W\mid \exists s\in S,\ sx\in L\,\},
\]
where $W$ is an $R$-module. The main theorem assembles these facts into a single package: localization at a prime ideal is idempotent, preserves finite intersections, and preserves finite sums when the scalars in the submonoid remain nonzero in the field; the intersection of all localizations at maximal ideals recovers the original submodule; and, under a star-compatibility hypothesis, localization at a prime ideal is the intersection of the localizations at the prime and its conjugate ideal.

Let $R$ be a commutative ring with $1$, let $W$ be an $R$-module, and let $S\subseteq R$ be a multiplicative submonoid containing $1$. For an $R$-submodule $L\subseteq W$, define
\[
\ell_S(L)=\{\,x\in W\mid \exists s\in S,\ sx\in L\,\}.
\]
This is an $R$-submodule of $W$: closure under addition uses commutativity of $R$ and multiplicativity of $S$, while closure under $R$-scalars is immediate. For submodules $L,M\subseteq W$, we write $L+M$ for their sum, the smallest submodule containing both.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_mem_locS -->
**Lemma 1 (Membership criterion).** For every $x\in W$,
\[
x\in\ell_S(L)\quad\Longleftrightarrow\quad \exists s\in S,\ sx\in L.
\]
This is the defining characterization of $\ell_S(L)$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_le_locS -->
**Lemma 2 (Inclusion).** For every submonoid $S$ and submodule $L$, one has $L\subseteq \ell_S(L)$.

Indeed, if $x\in L$, then $1\in S$ and $1x=x\in L$, so $x\in\ell_S(L)$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_locS_mono -->
**Lemma 3 (Monotonicity in the submodule).** If $L\subseteq M$, then $\ell_S(L)\subseteq \ell_S(M)$.

If $x\in\ell_S(L)$, choose $s\in S$ with $sx\in L$. Since $L\subseteq M$, also $sx\in M$, so $x\in\ell_S(M)$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_locS_le_of_le -->
**Lemma 4 (Monotonicity in the submonoid).** If $S\subseteq T$ are submonoids, then $\ell_S(L)\subseteq \ell_T(L)$ for every $L$.

If $x\in\ell_S(L)$, choose $s\in S$ with $sx\in L$. Since $S\subseteq T$, also $s\in T$, so $x\in\ell_T(L)$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_locS_idem -->
**Lemma 5 (Idempotence).** For every $S$ and $L$,
\[
\ell_S(\ell_S(L))=\ell_S(L).
\]
The inclusion $\ell_S(L)\subseteq\ell_S(\ell_S(L))$ is Lemma 2. Conversely, if $x\in\ell_S(\ell_S(L))$, choose $s\in S$ with $sx\in\ell_S(L)$, and then $t\in S$ with $t(sx)\in L$. Since $S$ is closed under multiplication, $ts\in S$, and $(ts)x=t(sx)\in L$. Hence $x\in\ell_S(L)$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_locS_inf -->
**Lemma 6 (Preservation of intersections).** For all submodules $L,M$,
\[
\ell_S(L\cap M)=\ell_S(L)\cap\ell_S(M).
\]
The inclusion $\ell_S(L\cap M)\subseteq\ell_S(L)\cap\ell_S(M)$ follows from Lemma 3. Conversely, if $x\in\ell_S(L)\cap\ell_S(M)$, choose $s\in S$ with $sx\in L$ and $t\in S$ with $tx\in M$. Since $R$ is commutative, $(st)x=t(sx)\in L$ and $(st)x=s(tx)\in M$. Thus $(st)x\in L\cap M$, and $st\in S$, so $x\in\ell_S(L\cap M)$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_lg -->
**Lemma 7 (Maximal-ideal separation).** Let $p\mapsto S_p$ assign to each ideal $p\subseteq R$ a submonoid $S_p\subseteq R$ such that for every maximal ideal $p$, every $s\in S_p$ satisfies $s\notin p$. Let $L\subseteq W$ be a submodule and $x\in W$. If $x\in\ell_{S_p}(L)$ for every maximal ideal $p$, then $x\in L$.

Suppose $x\notin L$. Define
\[
I=\{\,r\in R\mid rx\in L\,\}.
\]
This is a proper ideal: if $1\in I$, then $x\in L$, contrary to assumption. Choose a maximal ideal $p$ containing $I$. Since $x\in\ell_{S_p}(L)$, there exists $s\in S_p$ with $sx\in L$, so $s\in I\subseteq p$. This contradicts the hypothesis $s\notin p$. Hence $x\in L$.

Next suppose $R$ is a commutative ring, $K$ is a field, and $\iota:R\to K$ is an algebra map. Let $V$ be an abelian group equipped with a $K$-vector space structure and an $R$-module structure compatible in the sense that the $R$-action is the restriction of the $K$-action along $\iota$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_locS_sup -->
**Lemma 8 (Preservation of sums under nonzero scalars).** Let $S\subseteq R$ be a submonoid such that $\iota(s)\neq 0$ for every $s\in S$. For all $R$-submodules $L,M\subseteq V$,
\[
\ell_S(L+M)=\ell_S(L)+\ell_S(M).
\]
The inclusion $\ell_S(L)+\ell_S(M)\subseteq\ell_S(L+M)$ follows from Lemma 3 and $L\subseteq L+M$, $M\subseteq L+M$. Conversely, if $x\in\ell_S(L+M)$, choose $s\in S$ with $sx\in L+M$. Write $sx=l+m$ with $l\in L$ and $m\in M$. Since $\iota(s)\neq 0$, it is invertible in $K$. Using compatibility of the scalar actions,
\[
x=\iota(s)^{-1}l+\iota(s)^{-1}m.
\]
Now $s(\iota(s)^{-1}l)=l\in L$, so $\iota(s)^{-1}l\in\ell_S(L)$; similarly $\iota(s)^{-1}m\in\ell_S(M)$. Hence $x\in\ell_S(L)+\ell_S(M)$.

Now let $K$ be a field equipped with a star operation $\star$, an involutive anti-automorphism, and let $\iota:R\to K$ be an algebra map. For an ideal $p\subseteq R$, define
\[
H_p=\left\langle \left\{\,s\in R\ \middle|\ s\notin p
\text{ and for every }t\in R,\ \iota(t)=\star(\iota(s))\Rightarrow t\notin p
\,\right\}\right\rangle_{\text{submonoid}},
\]
the multiplicative submonoid generated by the displayed set. Define
\[
J_p=\operatorname{span}_R\left\{\,r\in R\ \middle|\ \exists s\in p,\ \iota(r)=\star(\iota(s))\,\right\}.
\]
When $p$ is prime, let $C_p=R\setminus p$, which is a multiplicative submonoid.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_hcompl_le -->
**Lemma 9.** If $p$ is a prime ideal, then $H_p\subseteq C_p$.

Each generator of $H_p$ lies outside $p$ by definition. Since $p$ is prime, $C_p$ is a submonoid, so the submonoid generated by these elements is contained in $C_p$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_hcompl_not_mem -->
**Lemma 10.** If $p$ is a prime ideal and $s\in H_p$, then $s\notin p$.

This is immediate from Lemma 9 and the definition $C_p=R\setminus p$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_mem_hcompl -->
**Lemma 11.** For any ideal $p$ and $u\in R$, if $u\notin p$ and $u\notin J_p$, then $u\in H_p$.

It suffices to show that $u$ belongs to the generating set of $H_p$. The first condition is $u\notin p$. For the second, suppose $t\in R$ satisfies $\iota(t)=\star(\iota(u))$ and $t\in p$. Applying the involution $\star$ gives $\iota(u)=\star(\iota(t))$, so $u$ is one of the generators of $J_p$, with $s=t\in p$. Hence $u\in J_p$, contradiction. Thus the second condition holds, and $u\in H_p$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_sigma -->
**Definition 12 (The star-compatible endomorphism).** Assume $\iota$ is injective and that for every $r\in R$, the element $\star(\iota(r))$ lies in the image of $\iota$. For each $r\in R$, let $\sigma(r)\in R$ be the unique element satisfying
\[
\iota(\sigma(r))=\star(\iota(r)).
\]
Uniqueness follows from injectivity of $\iota$. Then $\sigma:R\to R$ is a ring homomorphism.

The zero and unit conditions follow from $\star(0)=0$ and $\star(1)=1$. Addition uses additivity of $\iota$ and $\star$. Multiplication uses that $\star$ is an anti-automorphism and that $R$ and $K$ are commutative: after applying $\iota$ to both sides, the multiplication condition reduces to $\star(\iota(r)\iota(s))=\star(\iota(s))\star(\iota(r))=\star(\iota(r))\star(\iota(s))$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_sigma_spec -->
**Lemma 13.** Under the hypotheses of Definition 12, for every $r\in R$,
\[
\iota(\sigma(r))=\star(\iota(r)).
\]
This is the defining property of $\sigma$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_conj_eq -->
**Theorem 14.** Under the hypotheses of Definition 12, for every ideal $p\subseteq R$,
\[
J_p=\sigma^{-1}(p).
\]
First note that $\sigma$ is involutive: $\iota(\sigma(\sigma(r)))=\star(\iota(\sigma(r)))=\star(\star(\iota(r)))=\iota(r)$, so injectivity gives $\sigma(\sigma(r))=r$.

For the inclusion $J_p\subseteq\sigma^{-1}(p)$, it suffices to check the generators of $J_p$. If $r$ is a generator, then $\iota(r)=\star(\iota(s))=\iota(\sigma(s))$ for some $s\in p$. Injectivity gives $r=\sigma(s)$, hence $\sigma(r)=\sigma(\sigma(s))=s\in p$. Thus $r\in\sigma^{-1}(p)$.

Conversely, if $r\in\sigma^{-1}(p)$, then $\sigma(r)\in p$, and
\[
\iota(r)=\iota(\sigma(\sigma(r)))=\star(\iota(\sigma(r))).
\]
Thus $r$ is a generator of $J_p$ with $s=\sigma(r)\in p$, so $r\in J_p$.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic_hcompl_le_conj -->
**Lemma 15.** Under the hypotheses of Definition 12, for every ideal $p$ such that $J_p$ is prime,
\[
H_p\subseteq C_{J_p}.
\]
It suffices to check the generators of $H_p$. Let $s$ be a generator, so $s\notin p$ and every $t\in R$ with $\iota(t)=\star(\iota(s))$ satisfies $t\notin p$. By Theorem 14, $J_p=\sigma^{-1}(p)$, so to prove $s\notin J_p$ it is enough to prove $\sigma(s)\notin p$. But $\iota(\sigma(s))=\star(\iota(s))$, so the defining property of the generator $s$ gives $\sigma(s)\notin p$. Hence $s\notin J_p$. Since $J_p$ is prime, $C_{J_p}$ is a submonoid, and the closure $H_p$ is contained in it.

<!-- lean: Formalism.HermitianLatticesTheory.locBasic -->
**Theorem 16 (Basic localization package).** Let $R$ be a commutative domain, $K$ a field with a star operation, and $\iota:R\to K$ an injective algebra map. Let $V$ be an abelian group with a $K$-vector space structure and an $R$-module structure compatible in the sense that the $R$-action is the restriction of the $K$-action along $\iota$. For a prime ideal $p\subseteq R$, write
\[
\ell_p(L)=\ell_{H_p}(L),\qquad \lambda_p(L)=\ell_{C_p}(L).
\]
Then:

(i) For every prime ideal $p$ and $R$-submodules $L,M\subseteq V$,
\[
L\subseteq\ell_p(L),
\]
if $L\subseteq M$ then $\ell_p(L)\subseteq\ell_p(M)$,
\[
\ell_p(\ell_p(L))=\ell_p(L),
\]
\[
\ell_p(L\cap M)=\ell_p(L)\cap\ell_p(M),
\]
and
\[
\ell_p(L+M)=\ell_p(L)+\ell_p(M).
\]

(ii) For every $R$-submodule $L\subseteq V$,
\[
\bigcap_{p\ \text{maximal}}\ell_p(L)=L.
\]

(iii) If for every maximal ideal $p$ one has $\ell_p(L)\subseteq\ell_p(M)$, then $L\subseteq M$.

(iv) For every prime ideal $p$ and every $L$,
\[
\ell_p(L)\subseteq\lambda_p(L).
\]

(v) If $\star(\iota(r))\in\iota(R)$ for every $r\in R$, then for every prime ideal $p$, the ideal $J_p$ is prime, and for every $L$,
\[
\ell_p(L)=\lambda_p(L)\cap\lambda_{J_p}(L).
\]

For (i), the first four properties are Lemmas 2, 3, 5, and 6 applied to $S=H_p$. For the sum identity, Lemma 8 applies with $S=H_p$: if $s\in H_p$, then $s\notin p$ by Lemma 10, and if $\iota(s)=0$, injectivity gives $s=0\in p$, contradiction; hence $\iota(s)\neq 0$.

For (ii), the inclusion $L\subseteq\bigcap_p\ell_p(L)$ follows from Lemma 2. Conversely, if $x$ lies in every $\ell_p(L)$ for maximal $p$, then each maximal $p$ is prime, so Lemma 10 gives $s\in H_p\Rightarrow s\notin p$. Lemma 7 with the family $H_p$ then gives $x\in L$.

For (iii), take $x\in L$. By Lemma 2, $x\in\ell_p(L)$ for every maximal $p$, and the hypothesis gives $x\in\ell_p(M)$ for every maximal $p$. Lemma 7 applied to $M$ yields $x\in M$.

For (iv), Lemma 9 gives $H_p\subseteq C_p$, so Lemma 4 gives $\ell_p(L)\subseteq\lambda_p(L)$.

For (v), Theorem 14 gives $J_p=\sigma^{-1}(p)$. Since $p$ is prime and $\sigma$ is a ring homomorphism, $J_p$ is prime. The inclusion $\ell_p(L)\subseteq\lambda_p(L)\cap\lambda_{J_p}(L)$ follows from Lemma 9, Lemma 15, and Lemma 4. Conversely, let $x\in\lambda_p(L)\cap\lambda_{J_p}(L)$. Choose $s\in C_p$ with $sx\in L$ and $t\in C_{J_p}$ with $tx\in L$. Thus $s\notin p$ and $t\notin J_p$; by Theorem 14, $\sigma(t)\notin p$. We find $u\in R$ with $u\notin p$, $\sigma(u)\notin p$, and $ux\in L$. If $\sigma(s)\notin p$, take $u=s$. If $\sigma(s)\in p$ and $t\notin p$, take $u=t$. If $\sigma(s)\in p$ and $t\in p$, take $u=s+t$; then $ux=sx+tx\in L$, and $u\notin p$ since otherwise $s=(s+t)-t\in p$, while $\sigma(u)=\sigma(s)+\sigma(t)\notin p$ since otherwise $\sigma(t)=\sigma(u)-\sigma(s)\in p$. In all cases, $u\notin J_p$ by Theorem 14, so Lemma 11 gives $u\in H_p$. Hence $x\in\ell_p(L)$. This proves the reverse inclusion and completes the theorem.
