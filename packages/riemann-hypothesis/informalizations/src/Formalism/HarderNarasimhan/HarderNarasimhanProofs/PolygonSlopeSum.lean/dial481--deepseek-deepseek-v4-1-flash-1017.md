---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/PolygonSlopeSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

This module studies an additive map $\rho$ from an $R$-module $V$ to a finite-dimensional real inner product space $E$, together with the integer lattices obtained by taking images of submodules of $V$. The central result is the Harder–Narasimhan summation property, denoted here by $\mathrm{HNSum}$: it controls lower slope bounds for finite joins of admissible lattices and gives the expected additive behaviour of degree, maximal slope, and minimal slope for orthogonal direct sums.

The proof is assembled from elementary lattice lemmas about images, monotonicity, joins, heredity, orthogonality, rank of the zero lattice, rank additivity for orthogonal lattices under degree-supermodularity, and a splitting inequality. The final implication combines three global hypotheses—degree-supermodularity, the slope-characterization property, and the basic saturation properties—to obtain $\mathrm{HNSum}$. The last theorem of the module, the polygon slope sum theorem, supplies these three hypotheses from the imported Harder–Narasimhan results and hence establishes $\mathrm{HNSum}$ unconditionally.

## Setting and notation

Let $R$ be a ring, let $V$ be a left $R$-module, and let $E$ be a real inner product space, finite-dimensional from Lemma 4 onward. Let
\[
\rho:V\longrightarrow E
\]
be an additive homomorphism.

For a submodule $N\subseteq V$, define the image lattice
\[
Z_\rho(N)=\{\rho(x)\mid x\in N\}\subseteq E,
\]
regarded as a $\mathbb Z$-submodule of $E$. Thus $y\in Z_\rho(N)$ exactly when $y=\rho(x)$ for some $x\in N$.

A submodule $L\subseteq V$ is called a $\rho$-lattice if $\rho$ is injective on $L$ and $Z_\rho(L)$ is discrete in the subspace topology inherited from $E$.

For any $\mathbb Z$-submodule $\Lambda\subseteq E$, its rank is $\operatorname{rk}_F(\Lambda)=\operatorname{finrank}_{\mathbb Z}(\Lambda)$, its covolume is $\operatorname{covol}(\Lambda)=\sqrt{\det(\langle v_i,v_j\rangle)}$ for a $\mathbb Z$-basis $(v_i)$ when $\Lambda$ is discrete (and $0$ otherwise), its degree is $\operatorname{deg}_F(\Lambda)=-\log\operatorname{covol}(\Lambda)$, and its slope is $\operatorname{slope}_F(\Lambda)=\operatorname{deg}_F(\Lambda)/\operatorname{rk}_F(\Lambda)$ (taking value $0$ when $\operatorname{rk}_F(\Lambda)=0$). For a submodule $N\subseteq V$ we write
\[
\operatorname{rk}_\rho(N)=\operatorname{rk}_F(Z_\rho(N)),\qquad
\operatorname{deg}_\rho(N)=\operatorname{deg}_F(Z_\rho(N)),\qquad
\operatorname{slope}_\rho(N)=\operatorname{slope}_F(Z_\rho(N)).
\]
A submodule $S\subseteq L$ is *saturated* in $L$ (relative to $\rho$) when $Z_\rho(L)\cap\operatorname{span}_{\mathbb R}(Z_\rho(S))=Z_\rho(S)$. For $\mathbb Z$-submodules $B\subseteq A\subseteq E$, write $A/B$ for the projected quotient lattice obtained as the image of $A$ under orthogonal projection onto $(\operatorname{span}_{\mathbb R}B)^\perp$. The slope extrema are defined by
\[
\mu_{\max}(L)=\sup\{\operatorname{slope}_\rho(N):N\subseteq L,\ N\ne0\},
\qquad
\mu_{\min}(L)=\inf\{\operatorname{slope}_F(Z_\rho(L)/Z_\rho(N)):N\subsetneq L\text{ saturated in }L\}.
\]

The global properties used in the module are the following.

- **Degree-supermodularity.** For every ambient data, every additive map $\rho$, every $\rho$-lattice $L$, and all submodules $A,B\subseteq L$,
  \[
  \operatorname{rk}_\rho(A\vee B)+\operatorname{rk}_\rho(A\wedge B)
  =\operatorname{rk}_\rho(A)+\operatorname{rk}_\rho(B),
  \]
  and
  \[
  \operatorname{deg}_\rho(A)+\operatorname{deg}_\rho(B)
  \le
  \operatorname{deg}_\rho(A\vee B)+\operatorname{deg}_\rho(A\wedge B).
  \]

- **Slope characterization.** For every $\rho$-lattice $L\neq 0$:
  1. for every real $\theta$, $\mu_{\max}(L)\le \theta$ if and only if $\operatorname{deg}_\rho(N)\le \theta\operatorname{rk}_\rho(N)$ for every $N\subseteq L$;
  2. for every real $\theta$, $\theta\le \mu_{\min}(L)$ if and only if
     \[
     \theta\bigl(\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(N)\bigr)
     \le
     \operatorname{deg}_\rho(L)-\operatorname{deg}_\rho(N)
     \]
     for every $N\subseteq L$;
  3. there exists a nonzero saturated submodule $N\subseteq L$ with
     $\operatorname{slope}_\rho(N)=\mu_{\max}(L)$;
  4. $\mu_{\min}(L)\le \operatorname{slope}_\rho(L)\le \mu_{\max}(L)$.

- **Basic saturation properties.** For every $\rho$-lattice $L$:
  1. every submodule $N\subseteq L$ is a $\rho$-lattice;
  2. if $A\subseteq B\subseteq L$, then $\operatorname{rk}_\rho(A)\le \operatorname{rk}_\rho(B)$, and equality of ranks implies $\operatorname{deg}_\rho(A)\le \operatorname{deg}_\rho(B)$;
  3. if $S\subseteq L$ is saturated, $S\subseteq N\subseteq L$, and $\operatorname{rk}_\rho(N)=\operatorname{rk}_\rho(S)$, then $N=S$;
  4. for $N\subseteq L$, $\operatorname{rk}_\rho(N)=0$ if and only if $N=0$;
  5. $\operatorname{deg}_\rho(0)=0$, and both $0$ and $L$ are saturated in $L$;
  6. if $S\subseteq L$ is saturated, then the quotient integer lattice $Z_\rho(L)/Z_\rho(S)$ has rank $\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(S)$ and degree $\operatorname{deg}_\rho(L)-\operatorname{deg}_\rho(S)$, and moreover $\operatorname{rk}_\rho(S)\le \operatorname{rk}_\rho(L)$.

- **Harder–Narasimhan summation property $\mathrm{HNSum}$.** For every ambient data and every additive map $\rho$:
  1. if $L$ is a $\rho$-lattice, $s$ is a nonempty finite set, $(U_i)_{i\in s}$ is a family of nonzero submodules $U_i\subseteq L$, and $\theta\le \mu_{\min}(U_i)$ for all $i\in s$, then
     \[
     \theta\le \mu_{\min}\Bigl(\bigvee_{i\in s} U_i\Bigr);
     \]
  2. if $A,B$ are $\rho$-lattices with $\rho(A)$ orthogonal to $\rho(B)$, then $A\vee B$ is a $\rho$-lattice,
     \[
     \operatorname{deg}_\rho(A\vee B)=\operatorname{deg}_\rho(A)+\operatorname{deg}_\rho(B),
     \]
     and if moreover $A\neq 0$ and $B\neq 0$, then
     \[
     \mu_{\max}(A\vee B)=\max\bigl(\mu_{\max}(A),\mu_{\max}(B)\bigr),
     \qquad
     \mu_{\min}(A\vee B)=\min\bigl(\mu_{\min}(A),\mu_{\min}(B)\bigr).
     \]

## Elementary lattice lemmas

<!-- lean: Formalism.HN.hnSum_mem_zl -->
**Lemma 1 (Membership in the image lattice).** For a submodule $N\subseteq V$ and a vector $y\in E$, one has
\[
y\in Z_\rho(N)\quad\Longleftrightarrow\quad \exists x\in N,\ \rho(x)=y.
\]
This is immediate from the definition of $Z_\rho(N)$.

<!-- lean: Formalism.HN.hnSum_zl_mono -->
**Lemma 2 (Monotonicity of the image lattice).** If $A\subseteq B$ are submodules of $V$, then
\[
Z_\rho(A)\subseteq Z_\rho(B).
\]
Indeed, if $y=\rho(x)$ with $x\in A$, then $x\in B$, so $y\in Z_\rho(B)$.

<!-- lean: Formalism.HN.hnSum_zl_sup -->
**Lemma 3 (Images commute with joins).** For submodules $A,B\subseteq V$,
\[
Z_\rho(A\vee B)=Z_\rho(A)\vee Z_\rho(B).
\]
For the inclusion from left to right, write an element of $A\vee B$ as $a+b$ with $a\in A$ and $b\in B$. By additivity of $\rho$,
\[
\rho(a+b)=\rho(a)+\rho(b),
\]
which lies in $Z_\rho(A)\vee Z_\rho(B)$. The reverse inclusion follows from Lemma 2 applied to $A\subseteq A\vee B$ and $B\subseteq A\vee B$.

<!-- lean: Formalism.HN.hnSum_isLat_mono -->
**Lemma 4 (Heredity of admissible lattices).** Assume $E$ is finite-dimensional. If $L$ is a $\rho$-lattice and $N\subseteq L$, then $N$ is a $\rho$-lattice.

Injectivity of $\rho$ on $N$ is the restriction of injectivity on $L$. For discreteness, the inclusion $Z_\rho(N)\subseteq Z_\rho(L)$ is continuous and injective; since $Z_\rho(L)$ is discrete, the subspace $Z_\rho(N)$ is discrete as well.

<!-- lean: Formalism.HN.hnSum_orth_zero -->
**Lemma 5 (Orthogonality forces zero).** Assume $E$ is finite-dimensional. Let $A$ be a $\rho$-lattice. If $x\in A$ and
\[
\langle \rho(x),\rho(x)\rangle=0,
\]
then $x=0$.

By positive definiteness of the real inner product, $\rho(x)=0$. Since $0\in A$ and $\rho(0)=0$, injectivity of $\rho$ on $A$ gives $x=0$.

<!-- lean: Formalism.HN.hnSum_orth -->
**Lemma 6 (Orthogonal sums of admissible lattices).** Assume $E$ is finite-dimensional. Let $A,B$ be $\rho$-lattices and suppose
\[
\langle \rho(x),\rho(y)\rangle=0
\]
for all $x\in A$ and $y\in B$. Then:
1. $A\vee B$ is a $\rho$-lattice;
2. $A\wedge B=0$;
3. $\operatorname{deg}_\rho(A\vee B)=\operatorname{deg}_\rho(A)+\operatorname{deg}_\rho(B)$.

We use the imported orthogonal-sum theorem for discrete integer lattices: if $\Lambda$ and $\Xi$ are discrete $\mathbb Z$-submodules of a finite-dimensional real inner product space and every vector of $\Lambda$ is orthogonal to every vector of $\Xi$, then $\Lambda+\Xi$ is discrete and
\[
\operatorname{deg}_F(\Lambda+\Xi)=\operatorname{deg}_F(\Lambda)+\operatorname{deg}_F(\Xi).
\]
Applying this to $\Lambda=Z_\rho(A)$ and $\Xi=Z_\rho(B)$ gives discreteness of $Z_\rho(A)\vee Z_\rho(B)$ and additivity of degree. By Lemma 3,
\[
Z_\rho(A\vee B)=Z_\rho(A)\vee Z_\rho(B),
\]
so $Z_\rho(A\vee B)$ is discrete and the degree formula follows.

To prove injectivity of $\rho$ on $A\vee B$, take elements
\[
u=a+b,\qquad u'=a'+b'
\]
with $a,a'\in A$ and $b,b'\in B$. If $\rho(u)=\rho(u')$, then by additivity,
\[
\rho(a-a')=\rho(b'-b).
\]
The left-hand side lies in $\rho(A)$ and the right-hand side lies in $\rho(B)$, so their inner product with each other is zero. Hence
\[
\langle \rho(a-a'),\rho(a-a')\rangle=0.
\]
Lemma 5 applied to $A$ gives $a-a'=0$. Similarly,
\[
\langle \rho(b'-b),\rho(b'-b)\rangle=0,
\]
and Lemma 5 applied to $B$ gives $b'-b=0$. Thus $u=u'$.

Finally, if $x\in A\wedge B$, then orthogonality of $\rho(A)$ and $\rho(B)$ gives $\langle \rho(x),\rho(x)\rangle=0$, and Lemma 5 applied to $A$ yields $x=0$. Hence $A\wedge B=0$.

<!-- lean: Formalism.HN.hnSum_rk_bot -->
**Lemma 7 (Rank of the zero lattice).** Assume $E$ is finite-dimensional. Then
\[
\operatorname{rk}_\rho(0)=0.
\]
Indeed, $Z_\rho(0)=0$, and the ambient rank of the zero integer lattice is $0$.

<!-- lean: Formalism.HN.hnSum_orth_rk -->
**Lemma 8 (Rank additivity for orthogonal lattices).** Assume $E$ is finite-dimensional and degree-supermodularity holds. Let $A,B$ be $\rho$-lattices with $\rho(A)$ orthogonal to $\rho(B)$. Then
\[
\operatorname{rk}_\rho(A\vee B)=\operatorname{rk}_\rho(A)+\operatorname{rk}_\rho(B).
\]
By Lemma 6, $A\vee B$ is a $\rho$-lattice and $A\wedge B=0$. Apply degree-supermodularity to the $\rho$-lattice $A\vee B$ and the submodules $A,B\subseteq A\vee B$. It gives
\[
\operatorname{rk}_\rho(A\vee B)+\operatorname{rk}_\rho(A\wedge B)
=\operatorname{rk}_\rho(A)+\operatorname{rk}_\rho(B).
\]
Since $A\wedge B=0$ and $\operatorname{rk}_\rho(0)=0$ by Lemma 7, the desired equality follows.

<!-- lean: Formalism.HN.hnSum_split -->
**Lemma 9 (Splitting inequality).** Assume $E$ is finite-dimensional and degree-supermodularity holds. Let $A,B$ be $\rho$-lattices with $\rho(A)$ orthogonal to $\rho(B)$, and let $N\subseteq A\vee B$. Put
\[
Q=B\wedge(N\vee A).
\]
Then
\[
\operatorname{deg}_\rho(N)
\le
\operatorname{deg}_\rho(N\wedge A)+\operatorname{deg}_\rho(Q),
\]
and
\[
\operatorname{rk}_\rho(N)
=
\operatorname{rk}_\rho(N\wedge A)+\operatorname{rk}_\rho(Q).
\]

By Lemma 6, $M=A\vee B$ is a $\rho$-lattice. Since $Q\subseteq B$ and $B$ is a $\rho$-lattice, Lemma 4 shows that $Q$ is a $\rho$-lattice. Also $A$ is orthogonal to $Q$ because $Q\subseteq B$.

We claim the modular identity
\[
N\vee A=A\vee Q.
\]
Since $A\subseteq N\vee A$, the modular law gives
\[
A\vee\bigl(B\wedge(N\vee A)\bigr)
=(A\vee B)\wedge(N\vee A).
\]
Because $N\subseteq A\vee B$ and $A\subseteq A\vee B$, we have $N\vee A\subseteq A\vee B$, so the right-hand side is exactly $N\vee A$. Thus $N\vee A=A\vee Q$.

Apply degree-supermodularity to the $\rho$-lattice $M=A\vee B$ and the submodules $N,A\subseteq M$. This yields
\[
\operatorname{rk}_\rho(N\vee A)+\operatorname{rk}_\rho(N\wedge A)
=\operatorname{rk}_\rho(N)+\operatorname{rk}_\rho(A),
\]
and
\[
\operatorname{deg}_\rho(N)+\operatorname{deg}_\rho(A)
\le
\operatorname{deg}_\rho(N\vee A)+\operatorname{deg}_\rho(N\wedge A).
\]
Since $A$ and $Q$ are orthogonal $\rho$-lattices, Lemma 6 gives
\[
\operatorname{deg}_\rho(A\vee Q)=\operatorname{deg}_\rho(A)+\operatorname{deg}_\rho(Q),
\]
and Lemma 8 gives
\[
\operatorname{rk}_\rho(A\vee Q)=\operatorname{rk}_\rho(A)+\operatorname{rk}_\rho(Q).
\]
Using $N\vee A=A\vee Q$ and cancelling the common $\operatorname{rk}_\rho(A)$ and $\operatorname{deg}_\rho(A)$ terms gives the two asserted formulas.

## From the global hypotheses to the summation property

<!-- lean: Formalism.HN.hnSum_of -->
**Theorem 10 (Degree-supermodularity, slope characterization, and saturation imply $\mathrm{HNSum}$).** Assume degree-supermodularity, the slope characterization, and the basic saturation properties. Then the Harder–Narasimhan summation property $\mathrm{HNSum}$ holds.

We prove the two clauses of $\mathrm{HNSum}$ separately.

### First clause: finite joins and lower slope bounds

We first record an elementary consequence of the slope characterization and degree-supermodularity. Suppose $L$ is a $\rho$-lattice, $A,B\subseteq L$ are nonzero $\rho$-lattices, and $\theta\le \mu_{\min}(A)$ and $\theta\le \mu_{\min}(B)$. Put $M=A\vee B$. We claim
\[
\theta\le \mu_{\min}(M).
\]
By the slope characterization for $M$, it suffices to prove for every $N\subseteq M$ that
\[
\theta\bigl(\operatorname{rk}_\rho(M)-\operatorname{rk}_\rho(N)\bigr)
\le
\operatorname{deg}_\rho(M)-\operatorname{deg}_\rho(N).
\]
Let $Q_A=N\wedge A$ and $Q_B=B\wedge(N\vee A)$. The slope characterization applied to $A$ and $Q_A$ gives
\[
\theta\bigl(\operatorname{rk}_\rho(A)-\operatorname{rk}_\rho(Q_A)\bigr)
\le
\operatorname{deg}_\rho(A)-\operatorname{deg}_\rho(Q_A),
\]
and applied to $B$ and $Q_B$ gives
\[
\theta\bigl(\operatorname{rk}_\rho(B)-\operatorname{rk}_\rho(Q_B)\bigr)
\le
\operatorname{deg}_\rho(B)-\operatorname{deg}_\rho(Q_B).
\]
Degree-supermodularity applied to $L,N,A$ gives
\[
\operatorname{rk}_\rho(N\vee A)+\operatorname{rk}_\rho(Q_A)
=\operatorname{rk}_\rho(N)+\operatorname{rk}_\rho(A),
\]
and
\[
\operatorname{deg}_\rho(N)+\operatorname{deg}_\rho(A)
\le
\operatorname{deg}_\rho(N\vee A)+\operatorname{deg}_\rho(Q_A).
\]
Degree-supermodularity applied to $L,B,N\vee A$ gives
\[
\operatorname{rk}_\rho\bigl(B\vee(N\vee A)\bigr)+\operatorname{rk}_\rho(Q_B)
=\operatorname{rk}_\rho(B)+\operatorname{rk}_\rho(N\vee A),
\]
and
\[
\operatorname{deg}_\rho(B)+\operatorname{deg}_\rho(N\vee A)
\le
\operatorname{deg}_\rho\bigl(B\vee(N\vee A)\bigr)+\operatorname{deg}_\rho(Q_B).
\]
Since $N\subseteq M=A\vee B$, we have $B\vee(N\vee A)=M$. Adding the two rank identities after rearranging and using $B\vee(N\vee A)=M$ gives
\[
\bigl(\operatorname{rk}_\rho(A)-\operatorname{rk}_\rho(Q_A)\bigr)
+
\bigl(\operatorname{rk}_\rho(B)-\operatorname{rk}_\rho(Q_B)\bigr)
=
\operatorname{rk}_\rho(M)-\operatorname{rk}_\rho(N).
\]
Adding the two degree inequalities gives
\[
\bigl(\operatorname{deg}_\rho(A)-\operatorname{deg}_\rho(Q_A)\bigr)
+
\bigl(\operatorname{deg}_\rho(B)-\operatorname{deg}_\rho(Q_B)\bigr)
\le
\operatorname{deg}_\rho(M)-\operatorname{deg}_\rho(N).
\]
Combining these with the two slope-characterization inequalities yields the required inequality for $N$, hence $\theta\le \mu_{\min}(M)$.

Now let $L$ be a $\rho$-lattice, let $s$ be a nonempty finite set, let $(U_i)_{i\in s}$ be nonzero submodules $U_i\subseteq L$, and assume $\theta\le \mu_{\min}(U_i)$ for all $i\in s$. We prove
\[
\theta\le \mu_{\min}\Bigl(\bigvee_{i\in s}U_i\Bigr)
\]
by induction on the finite set $s$. The empty case is excluded by nonemptiness. For an insertion $s=\{a\}\cup t$, if $t$ is empty the join is just $U_a$ and the claim is the hypothesis. If $t$ is nonempty, the induction hypothesis gives
\[
\theta\le \mu_{\min}\Bigl(\bigvee_{i\in t}U_i\Bigr).
\]
Let $B=\bigvee_{i\in t}U_i$. Then $B$ is nonzero because $t$ is nonempty and each $U_i$ is nonzero, and $B\subseteq L$. Also $U_a\subseteq L$ is nonzero and $\theta\le \mu_{\min}(U_a)$. Applying the preliminary consequence to $U_a$ and $B$ gives
\[
\theta\le \mu_{\min}(U_a\vee B)
=
\mu_{\min}\Bigl(\bigvee_{i\in \{a\}\cup t}U_i\Bigr).
\]
This proves the first clause of $\mathrm{HNSum}$.

### Second clause: orthogonal sums

Let $A,B$ be $\rho$-lattices with $\rho(A)$ orthogonal to $\rho(B)$. By Lemma 6, $M=A\vee B$ is a $\rho$-lattice and
\[
\operatorname{deg}_\rho(M)=\operatorname{deg}_\rho(A)+\operatorname{deg}_\rho(B).
\]
It remains to prove the maximal- and minimal-slope formulas when $A$ and $B$ are nonzero.

For the maximal slope, let
\[
C=\max\bigl(\mu_{\max}(A),\mu_{\max}(B)\bigr).
\]
For any $N\subseteq M$, Lemma 9 gives
\[
\operatorname{deg}_\rho(N)
\le
\operatorname{deg}_\rho(N\wedge A)+\operatorname{deg}_\rho(B\wedge(N\vee A)),
\]
and
\[
\operatorname{rk}_\rho(N)
=
\operatorname{rk}_\rho(N\wedge A)+\operatorname{rk}_\rho(B\wedge(N\vee A)).
\]
Since $C\ge \mu_{\max}(A)$ and $C\ge \mu_{\max}(B)$, the slope characterization gives
\[
\operatorname{deg}_\rho(N\wedge A)\le C\operatorname{rk}_\rho(N\wedge A),
\]
and
\[
\operatorname{deg}_\rho(B\wedge(N\vee A))
\le
C\operatorname{rk}_\rho(B\wedge(N\vee A)).
\]
Adding these inequalities and using the rank identity yields
\[
\operatorname{deg}_\rho(N)\le C\operatorname{rk}_\rho(N).
\]
Thus, by the slope characterization for $M$, $\mu_{\max}(M)\le C$.

Conversely, for any $N\subseteq A$, we have $N\subseteq M$, so the slope characterization for $M$ gives
\[
\operatorname{deg}_\rho(N)\le \mu_{\max}(M)\operatorname{rk}_\rho(N).
\]
Hence $\mu_{\max}(A)\le \mu_{\max}(M)$ by the slope characterization for $A$. Similarly $\mu_{\max}(B)\le \mu_{\max}(M)$, so $C\le \mu_{\max}(M)$. Therefore
\[
\mu_{\max}(M)=\max\bigl(\mu_{\max}(A),\mu_{\max}(B)\bigr).
\]

For the minimal slope, we first show $\mu_{\min}(M)\le \mu_{\min}(A)$. Let $C=\mu_{\min}(M)$. For $N\subseteq A$, let $X=N\vee B$. By Lemma 6 and Lemma 8,
\[
\operatorname{deg}_\rho(X)=\operatorname{deg}_\rho(N)+\operatorname{deg}_\rho(B),
\qquad
\operatorname{rk}_\rho(X)=\operatorname{rk}_\rho(N)+\operatorname{rk}_\rho(B).
\]
Since $X\subseteq M$, the slope characterization for $M$ gives
\[
C\bigl(\operatorname{rk}_\rho(M)-\operatorname{rk}_\rho(X)\bigr)
\le
\operatorname{deg}_\rho(M)-\operatorname{deg}_\rho(X).
\]
Using $M=A\vee B$ together with Lemma 6 and Lemma 8 for $A,B$, this becomes
\[
C\bigl(\operatorname{rk}_\rho(A)-\operatorname{rk}_\rho(N)\bigr)
\le
\operatorname{deg}_\rho(A)-\operatorname{deg}_\rho(N).
\]
Thus $C\le \mu_{\min}(A)$ by the slope characterization for $A$. Hence
\[
\mu_{\min}(M)\le \mu_{\min}(A).
\]
By symmetry, using $B\neq 0$, we also get $\mu_{\min}(M)\le \mu_{\min}(B)$. Therefore
\[
\mu_{\min}(M)\le \min\bigl(\mu_{\min}(A),\mu_{\min}(B)\bigr).
\]

For the reverse inequality, put
\[
\theta=\min\bigl(\mu_{\min}(A),\mu_{\min}(B)\bigr).
\]
Then $\theta\le \mu_{\min}(A)$ and $\theta\le \mu_{\min}(B)$. Applying the preliminary consequence proved in the first part to the $\rho$-lattice $M=A\vee B$ and the nonzero submodules $A,B\subseteq M$ gives
\[
\theta\le \mu_{\min}(A\vee B)=\mu_{\min}(M).
\]
Hence
\[
\mu_{\min}(M)=\min\bigl(\mu_{\min}(A),\mu_{\min}(B)\bigr).
\]
This proves the second clause of $\mathrm{HNSum}$, and therefore $\mathrm{HNSum}$ holds.

<!-- lean: Formalism.HN.polygon_slope_sum -->
**Theorem 11 (Polygon slope sum).** The Harder–Narasimhan summation property $\mathrm{HNSum}$ holds.

The imported degree-supermodularity theorem gives degree-supermodularity, the imported slope-characterization theorem gives the slope characterization, and the imported saturation-basic-properties theorem gives the basic saturation properties. Applying Theorem 10 to these three global hypotheses yields $\mathrm{HNSum}$.
