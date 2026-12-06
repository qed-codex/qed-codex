---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/NoncompactGeneratorRaisesPfil.lean"
declarations: ["Formalism.REAL.pfil_facts_hold", "Formalism.REAL.casimir_on_cyclic_holds", "Formalism.REAL.thetaFil_of", "Formalism.REAL.arr_module_facts", "Formalism.REAL.theta_filtration_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "688827ec822f659b46093a0bbc3f06eab5f65e500095591b675ccaf6356499bf", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 51, "undecided": 40, "verified": 5, "wrong": 6}
---

# Setting

The module lies in the namespace `Formalism.REAL` and is a noncomputable section. It uses the scoped notation for complex inner-product spaces and the finite-set namespace. All declarations are noncomputable.

There are two ambient contexts.

**Algebraic context.** $V$ is a type with an additive commutative group structure and a complex module structure; $n:\mathbb N$; $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$; $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$; and $u:V$.

**Hilbert context.** $V$ is a normed additive commutative group with a complex inner-product-space structure; $n:\mathbb N$; and $E$, $\varepsilon$, $u$ are as above when present. Inner products are complex inner products, written $\langle x,y\rangle_{\mathbb C}$.

For $j:\mathbb N$, let $\mathcal A_j(V)$ denote the type `Arr V n j`, namely the $L^2$-product of copies of $V$ indexed by functions

$$
\alpha:\mathrm{Fin}(j)\to \mathrm{Fin}(n)\times \mathrm{Fin}(n).
$$

As a vector space it is the product of these copies of $V$; in the Hilbert context it carries the $L^2$ inner product. For an index function $\alpha$ and $i:\mathrm{Fin}(j)$, write $\alpha[i\mapsto x]$ for the function obtained by changing the $i$-th value of $\alpha$ to $x$. For a pair $p$, write $p_1,p_2$ for its two coordinates. Sums over $\alpha$ without further indication are over all functions $\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$. The symbol $1$ denotes the identity endomorphism. The symbol $\bot$ denotes the zero submodule.

The reference definitions `kSpan`, `cyc`, `pfil`, `KStable`, `GlRel`, `IsUnitary`, `KUnit`, `Cas`, `CasK`, `ew`, `factorAction`, `ptE`, `arrE`, `thetaA`, `permArr`, `arrV0`, `positionsE`, `OmS`, `Nset`, and the propositions `PfilFacts`, `ThetaFil`, `ArrModule` are used as stated in the reference material.

---

## D1. `Formalism.REAL.mem_kSpan_self'`

In the algebraic context,

$$
u\in \mathrm{kSpan}\,\varepsilon\,E\,u.
$$

The proof unfolds `kSpan` as the infimum of all submodules containing $u$ and stable under compact operators. Every such submodule contains $u$, hence so does the infimum.

## D2. `Formalism.REAL.compact_span_compact_stable`

In the algebraic context,

$$
\mathrm{KStable}\,\varepsilon\,E\,(\mathrm{kSpan}\,\varepsilon\,E\,u).
$$

Equivalently, if $\varepsilon a=\varepsilon b$ and $x\in\mathrm{kSpan}\,\varepsilon\,E\,u$, then $E a b\,x\in\mathrm{kSpan}\,\varepsilon\,E\,u$. The proof unfolds `kSpan` as an infimum and checks membership in each submodule in the defining family; each such submodule is stable under compact operators.

## D3. `Formalism.REAL.mem_cyclic_self`

In the algebraic context,

$$
u\in \mathrm{cyc}\,E\,u.
$$

The proof unfolds `cyc` as the infimum of all submodules containing $u$ and stable under all $E a b$. Every such submodule contains $u$.

## D4. `Formalism.REAL.cyclic_submodule_stable`

In the algebraic context, for all $a,b:\mathrm{Fin}(n)$ and $x:V$, if $x\in\mathrm{cyc}\,E\,u$, then

$$
E a b\,x\in\mathrm{cyc}\,E\,u.
$$

The proof unfolds `cyc` as an infimum and checks stability in each submodule in the defining family.

## D5. `Formalism.REAL.compact_span_le_cyclic`

In the algebraic context,

$$
\mathrm{kSpan}\,\varepsilon\,E\,u\le \mathrm{cyc}\,E\,u.
$$

The proof uses the infimum description of `kSpan`. The cyclic submodule contains $u$ by D3 and is stable under all $E a b$ by D4, hence is one of the submodules whose infimum defines `kSpan`.

## D6. `Formalism.REAL.ew_cons`

In the algebraic context, for every pair $p:\mathrm{Fin}(n)\times\mathrm{Fin}(n)$, word $w$, and $y:V$,

$$
\mathrm{ew}\,E\,(p::w)\,y
=
E\,p_1\,p_2\,(\mathrm{ew}\,E\,w\,y).
$$

This is obtained by unfolding the recursive definition of `ew`.

## D7. `Formalism.REAL.ew_nil`

In the algebraic context, for every $y:V$,

$$
\mathrm{ew}\,E\,[]\,y=y.
$$

This is obtained by unfolding the definition of `ew`.

## D8. `Formalism.REAL.word_action_mem_pfil`

In the algebraic context, let $j:\mathbb N$, let $w$ be a word, and let $y:V$. Assume

$$
w.\mathrm{length}\le j,\qquad
\forall p\in w,\ \varepsilon p_1\ne\varepsilon p_2,\qquad
y\in\mathrm{kSpan}\,\varepsilon\,E\,u.
$$

Then

$$
\mathrm{ew}\,E\,w\,y\in\mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

The proof unfolds `pfil` as the span of such word actions and uses the spanning-vector membership criterion, taking $w$ as the witnessing word.

## D9. `Formalism.REAL.pfil_monotone_in_length`

In the algebraic context, if $j\le j'$, then

$$
\mathrm{pfil}\,\varepsilon\,E\,u\,j
\le
\mathrm{pfil}\,\varepsilon\,E\,u\,j'.
$$

The proof unfolds both filtrations and uses monotonicity of submodule span: a word of length at most $j$ also has length at most $j'$.

## D10. `Formalism.REAL.noncompact_generator_raises_pfil`

In the algebraic context, let $j:\mathbb N$, $a,b:\mathrm{Fin}(n)$, and assume

$$
\varepsilon a\ne\varepsilon b.
$$

Then for every $x\in\mathrm{pfil}\,\varepsilon\,E\,u\,j$,

$$
E a b\,x\in\mathrm{pfil}\,\varepsilon\,E\,u\,(j+1).
$$

The proof uses the span-lemma. On a generator $\mathrm{ew}\,E\,w\,y$, one prepends the pair $(a,b)$ to the word $w$. The length increases by one; the noncompactness condition is preserved using $\varepsilon a\ne\varepsilon b$; and D6 identifies the resulting word action.

## D11. `Formalism.REAL.gl_commutator_apply`

Assume $E$ satisfies `GlRel`. For all $a,b,c,d:\mathrm{Fin}(n)$ and $x:V$,

$$
\begin{aligned}
E a b(E c d x)
&=
E c d(E a b x)\\
&\quad+
\begin{cases}
E a d x, & \text{if }b=c,\\
0, & \text{otherwise},
\end{cases}
-
\begin{cases}
E c b x, & \text{if }d=a,\\
0, & \text{otherwise}.
\end{cases}
\end{aligned}
$$

The proof applies the operator identity in `GlRel` to $x$, obtains the corresponding difference, and rearranges it into the displayed additive form.

## D12. `Formalism.REAL.compact_generator_word_mem_pfil`

Assume $E$ satisfies `GlRel`. Let $a,b:\mathrm{Fin}(n)$ with $\varepsilon a=\varepsilon b$, let $y\in\mathrm{kSpan}\,\varepsilon\,E\,u$, and let $w$ be a word all of whose pairs are noncompact, i.e.

$$
\forall p\in w,\ \varepsilon p_1\ne\varepsilon p_2.
$$

Then

$$
E a b\,(\mathrm{ew}\,E\,w\,y)
\in
\mathrm{pfil}\,\varepsilon\,E\,u\,(w.\mathrm{length}).
$$

The proof is by induction on $w$.

For the empty word, D2 gives $E a b\,y\in\mathrm{kSpan}\,\varepsilon\,E\,u$, and D8 places it in $\mathrm{pfil}\,0$.

For a word $p::w$, the induction hypothesis controls $E a b$ applied to the action of the tail. D11 commutes $E a b$ past $E p_1 p_2$, producing the tail action, a possible term with pair $(a,p_2)$, and a possible term with pair $(p_1,b)$. The possible new terms are noncompact by the hypotheses $\varepsilon a=\varepsilon b$ and $\varepsilon p_1\ne\varepsilon p_2$. D8 places the new word actions in the appropriate filtration level, and D10 places the tail term in the next level. Closure under addition and subtraction finishes the induction.

## D13. `Formalism.REAL.pfil_compact_stable`

Assume $E$ satisfies `GlRel`. For every $j:\mathbb N$,

$$
\mathrm{KStable}\,\varepsilon\,E\,(\mathrm{pfil}\,\varepsilon\,E\,u\,j).
$$

That is, if $\varepsilon a=\varepsilon b$ and $x\in\mathrm{pfil}\,\varepsilon\,E\,u\,j$, then $E a b\,x\in\mathrm{pfil}\,\varepsilon\,E\,u\,j$.

The proof uses the span-lemma. A generator is $\mathrm{ew}\,E\,w\,y$ with $w.\mathrm{length}\le j$. D12 places $E a b$ of this generator in level $w.\mathrm{length}$. D9 raises this to level $j$.

## D14. `Formalism.REAL.poincare_filtration_succ`

Assume $E$ satisfies `GlRel`. For every $j:\mathbb N$, $a,b:\mathrm{Fin}(n)$, and $x\in\mathrm{pfil}\,\varepsilon\,E\,u\,j$,

$$
E a b\,x\in\mathrm{pfil}\,\varepsilon\,E\,u\,(j+1).
$$

If $\varepsilon a=\varepsilon b$, this follows from D13 and D9. If $\varepsilon a\ne\varepsilon b$, this is D10.

## D15. `Formalism.REAL.poincare_filtration_zero`

In the algebraic context,

$$
\mathrm{pfil}\,\varepsilon\,E\,u\,0
=
\mathrm{kSpan}\,\varepsilon\,E\,u.
$$

For the inclusion from left to right, use the span-lemma: a word of length at most $0$ is empty, so its action is just its input, which lies in `kSpan`. For the reverse inclusion, D8 with the empty word gives every element of `kSpan` in level $0$.

## D16. `Formalism.REAL.pfil_le_cyclic`

In the algebraic context, for every $j:\mathbb N$,

$$
\mathrm{pfil}\,\varepsilon\,E\,u\,j\le \mathrm{cyc}\,E\,u.
$$

The proof uses the span-lemma on a generator $\mathrm{ew}\,E\,w\,y$ with $y\in\mathrm{kSpan}\,\varepsilon\,E\,u$. By D5, $y\in\mathrm{cyc}\,E\,u$. Induction on $w$, using D6 and cyclic stability D4, shows every word action remains in the cyclic submodule.

## D17. `Formalism.REAL.pfil_succ_le_sup_map`

In the algebraic context, for every $j:\mathbb N$,

$$
\mathrm{pfil}\,\varepsilon\,E\,u\,(j+1)
\le
\mathrm{pfil}\,\varepsilon\,E\,u\,j
\sqcup
\bigsqcup_{p:\mathrm{Fin}(n)\times\mathrm{Fin}(n)}
(\mathrm{pfil}\,\varepsilon\,E\,u\,j).\mathrm{map}(E\,p_1\,p_2).
$$

The proof uses the span-lemma. If a generator word is empty, D8 places it in level $j$. If it is $p::w$, D8 places the action of $w$ in level $j$, and D6 writes the full action as $E p_1 p_2$ applied to that element. Hence it lies in the image of level $j$ under $E p_1 p_2$.

## D18. `Formalism.REAL.pfil_finite_dimensional`

Assume $\mathrm{kSpan}\,\varepsilon\,E\,u$ is finite-dimensional over $\mathbb C$. Then for every $j:\mathbb N$,

$$
\mathrm{pfil}\,\varepsilon\,E\,u\,j
$$

is finite-dimensional over $\mathbb C$.

The proof is by induction on $j$. The case $j=0$ is D15. For the successor step, D17 expresses level $j+1$ as a submodule of level $j$ together with finitely many images of level $j$ under the endomorphisms $E p_1 p_2$. The right-hand side is finite-dimensional by the induction hypothesis, so the submodule level $j+1$ is finite-dimensional.

## D19. `Formalism.REAL.pfil_facts_hold`

The proposition `PfilFacts` holds. Explicitly, for every algebraic context, if $E$ satisfies `GlRel`, then:

1. $\mathrm{pfil}\,\varepsilon\,E\,u\,0=\mathrm{kSpan}\,\varepsilon\,E\,u$.
2. $\mathrm{pfil}\,\varepsilon\,E\,u\,j\le \mathrm{pfil}\,\varepsilon\,E\,u\,(j+1)$ for all $j$.
3. $\mathrm{KStable}\,\varepsilon\,E\,(\mathrm{pfil}\,\varepsilon\,E\,u\,j)$ for all $j$.
4. If $x\in\mathrm{pfil}\,\varepsilon\,E\,u\,j$, then $E a b\,x\in\mathrm{pfil}\,\varepsilon\,E\,u\,(j+1)$ for all $a,b$.
5. $\mathrm{pfil}\,\varepsilon\,E\,u\,j\le\mathrm{cyc}\,E\,u$ for all $j$.
6. Every $x\in\mathrm{cyc}\,E\,u$ lies in some $\mathrm{pfil}\,\varepsilon\,E\,u\,j$.
7. If $\mathrm{kSpan}\,\varepsilon\,E\,u$ is finite-dimensional, then every $\mathrm{pfil}\,\varepsilon\,E\,u\,j$ is finite-dimensional.

The first five assertions are D15, D9, D13, D14, and D16. The seventh is D18. For the sixth assertion, consider the directed union of the increasing filtration. It contains $u$ by D1 and D15, and is stable under every $E a b$ by D14. Hence it contains the cyclic submodule by the infimum definition of `cyc`. Since the filtration is directed, membership in the union gives membership in some level.

## D20. `Formalism.REAL.casimir_on_cyclic_holds`

The proposition `CasOnCyc` holds. Explicitly, for every algebraic context, every $c:\mathbb C$, and every $u:V$, if $E$ satisfies `GlRel` and

$$
(\mathrm{Cas}\,E)u=c\cdot u,
$$

then for every $x\in\mathrm{cyc}\,E\,u$,

$$
(\mathrm{Cas}\,E)x=c\cdot x.
$$

The proof uses the reference theorem `casimir_central_holds` to obtain that $\mathrm{Cas}\,E$ commutes with every $E a b$. Let $T=(\mathrm{Cas}\,E)-c\cdot 1$. Then $T u=0$, and $\ker T$ is stable under every $E a b$ because $\mathrm{Cas}\,E$ commutes with them. Thus $\ker T$ is a submodule containing $u$ and stable under all generators, so it contains `cyc E u`. Hence $T x=0$ for $x\in\mathrm{cyc}\,E\,u$, which is the desired equality.

## D21. `Formalism.REAL.arr_finset_sum_apply`

In the Hilbert context, let $j:\mathbb N$, let $\iota$ be any type, let $s$ be a finite subset of $\iota$, let $f:\iota\to\mathcal A_j(V)$, and let $\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$. Then

$$
\left(\sum_{i\in s} f(i)\right)(\alpha)
=
\sum_{i\in s} f(i)(\alpha).
$$

The proof applies the linear equivalence between $\mathcal A_j(V)$ and the full function space, and uses the pointwise formula for finite sums of functions.

## D22. `Formalism.REAL.factorAction_apply'`

In the Hilbert context, for $j:\mathbb N$, $i:\mathrm{Fin}(j)$, $c,d:\mathrm{Fin}(n)$, $F:\mathcal A_j(V)$, and $\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$,

$$
\begin{aligned}
&(\mathrm{factorAction}\,i\,c\,d\,F)(\alpha)\\
&=
\begin{cases}
F(\alpha[i\mapsto(d,(\alpha i)_2)]), & \text{if }(\alpha i)_1=c,\\
0, & \text{otherwise},
\end{cases}
-
\begin{cases}
F(\alpha[i\mapsto((\alpha i)_1,c)]), & \text{if }(\alpha i)_2=d,\\
0, & \text{otherwise}.
\end{cases}
\end{aligned}
$$

The proof unfolds `factorAction` and evaluates the composite of the product of linear maps with the linear equivalence and its inverse, then splits the two if-conditions.

## D23. `Formalism.REAL.pointwise_operator_apply`

In the Hilbert context, for $j:\mathbb N$, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, $c,d:\mathrm{Fin}(n)$, $F:\mathcal A_j(V)$, and $\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$,

$$
(\mathrm{ptE}\,E\,c\,d\,F)(\alpha)=E c d(F(\alpha)).
$$

This holds by definition.

## D24. `Formalism.REAL.arr_operator_apply`

In the Hilbert context, for $j:\mathbb N$, $E$, $c,d$, $F:\mathcal A_j(V)$, and $\alpha$,

$$
(\mathrm{arrE}\,E\,j\,c\,d\,F)(\alpha)
=
\sum_{i:\mathrm{Fin}(j)}
(\mathrm{factorAction}\,i\,c\,d\,F)(\alpha)
+
E c d(F(\alpha)).
$$

The proof writes `arrE` as the sum of the factor actions plus the pointwise action, applies it to $F$, uses D21 to move the finite sum through evaluation, and uses D23 for the pointwise term.

## D25. `Formalism.REAL.sum_update_first_index_swap`

Let $M$ be an additive commutative monoid, $j:\mathbb N$, $i:\mathrm{Fin}(j)$, $c,d:\mathrm{Fin}(n)$, and

$$
f:(\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n))^2\to M.
$$

Then

$$
\sum_{\alpha}
\mathbf 1_{(\alpha i)_1=c}\,
f(\alpha,\alpha[i\mapsto(d,(\alpha i)_2)])
=
\sum_{\beta}
\mathbf 1_{(\beta i)_1=d}\,
f(\beta[i\mapsto(c,(\beta i)_2)],\beta).
$$

The proof constructs a bijection between the two index sets by swapping the first coordinate $c$ and $d$ at the $i$-th position, and checks that the conditions and summands match.

## D26. `Formalism.REAL.sum_update_second_index_swap`

With the same $M,j,i,c,d,f$ as in D25,

$$
\sum_{\alpha}
\mathbf 1_{(\alpha i)_2=d}\,
f(\alpha,\alpha[i\mapsto((\alpha i)_1,c)])
=
\sum_{\beta}
\mathbf 1_{(\beta i)_2=c}\,
f(\beta[i\mapsto((\beta i)_1,d)],\beta).
$$

The proof is the second-coordinate analogue of D25, using the swap of $c$ and $d$ in the second coordinate.

## D27. `Formalism.REAL.factorAction_commutator`

In the Hilbert context, for $j:\mathbb N$, $i:\mathrm{Fin}(j)$, and $a,b,c,d:\mathrm{Fin}(n)$, as endomorphisms of $\mathcal A_j(V)$,

$$
\begin{aligned}
&\mathrm{factorAction}\,i\,a\,b\circ
\mathrm{factorAction}\,i\,c\,d
-
\mathrm{factorAction}\,i\,c\,d\circ
\mathrm{factorAction}\,i\,a\,b\\
&=
\begin{cases}
\mathrm{factorAction}\,i\,a\,d, & \text{if }b=c,\\
0, & \text{otherwise},
\end{cases}
-
\begin{cases}
\mathrm{factorAction}\,i\,c\,b, & \text{if }d=a,\\
0, & \text{otherwise}.
\end{cases}
\end{aligned}
$$

The proof extends both sides to linear maps, evaluates at an arbitrary $F$ and then at an arbitrary $\alpha$, uses D22 for each factor action, splits the if-tests, and simplifies the resulting pointwise expression.

## D28. `Formalism.REAL.factorAction_commute_of_ne`

In the Hilbert context, for $j:\mathbb N$, distinct $i,i':\mathrm{Fin}(j)$, and $a,b,c,d:\mathrm{Fin}(n)$,

$$
\mathrm{factorAction}\,i\,a\,b\circ
\mathrm{factorAction}\,i'\,c\,d
=
\mathrm{factorAction}\,i'\,c\,d\circ
\mathrm{factorAction}\,i\,a\,b.
$$

The proof evaluates at an arbitrary $F$ and $\alpha$, uses D22, and uses the fact that updates at distinct indices commute.

## D29. `Formalism.REAL.factorAction_commute_pointwiseAction`

In the Hilbert context, for $j:\mathbb N$, $E$, $i:\mathrm{Fin}(j)$, and $a,b,c,d:\mathrm{Fin}(n)$,

$$
\mathrm{factorAction}\,i\,a\,b\circ\mathrm{ptE}\,E\,c\,d
=
\mathrm{ptE}\,E\,c\,d\circ\mathrm{factorAction}\,i\,a\,b.
$$

The proof evaluates at $F$ and $\alpha$, uses D22 and D23, and splits the if-tests.

## D30. `Formalism.REAL.pointwise_operator_gl_relation`

Assume $E$ satisfies `GlRel`. For every $j:\mathbb N$ and $a,b,c,d:\mathrm{Fin}(n)$, as endomorphisms of $\mathcal A_j(V)$,

$$
\begin{aligned}
&\mathrm{ptE}\,E\,a\,b\circ\mathrm{ptE}\,E\,c\,d
-
\mathrm{ptE}\,E\,c\,d\circ\mathrm{ptE}\,E\,a\,b\\
&=
\begin{cases}
\mathrm{ptE}\,E\,a\,d, & \text{if }b=c,\\
0, & \text{otherwise},
\end{cases}
-
\begin{cases}
\mathrm{ptE}\,E\,c\,b, & \text{if }d=a,\\
0, & \text{otherwise}.
\end{cases}
\end{aligned}
$$

The proof evaluates at $F$ and $\alpha$, reducing the claim to D11 for the endomorphisms acting on $F(\alpha)$, and then identifies the resulting pointwise operators using D23.

## D31. `Formalism.REAL.commutator_of_sums_split`

Let $A$ be a ring, $s$ a finite set of indices, $S,T:s\to A$, and $P,Q:A$. Assume

$$
\begin{aligned}
&\forall i\in s,\ \forall i'\in s,\ i\ne i'\implies S_iT_{i'}=T_{i'}S_i,\\
&\forall i\in s,\ S_iQ=QS_i,\\
&\forall i\in s,\ PT_i=T_iP.
\end{aligned}
$$

Then

$$
\begin{aligned}
&\left(\sum_{i\in s}S_i+P\right)
\left(\sum_{i\in s}T_i+Q\right)
-
\left(\sum_{i\in s}T_i+Q\right)
\left(\sum_{i\in s}S_i+P\right)\\
&=
\sum_{i\in s}(S_iT_i-T_iS_i)+(PQ-QP).
\end{aligned}
$$

The proof expands both products. The off-diagonal terms $S_iT_{i'}$ with $i\ne i'$ cancel by the first hypothesis; the mixed terms involving $Q$ and $P$ cancel using the second and third hypotheses; what remains is the displayed diagonal sum plus $PQ-QP$.

## D32. `Formalism.REAL.arr_operators_gl_relation`

Assume $E$ satisfies `GlRel`. For every $j:\mathbb N$,

$$
\mathrm{GlRel}\,(\mathrm{arrE}\,E\,j).
$$

The proof applies D31 to the decomposition of $\mathrm{arrE}\,E\,j\,a\,b$ as the sum of the factor actions plus the pointwise operator. The cross-commutation hypotheses are D28 and D29; the single commutators are D27 and D30. Substituting these into D31 and simplifying the if-tests gives the `GlRel` identity.

## D33. `Formalism.REAL.factorAction_adjoint`

In the Hilbert context, for $j:\mathbb N$, $i:\mathrm{Fin}(j)$, $a,b:\mathrm{Fin}(n)$, and $F,G:\mathcal A_j(V)$,

$$
\langle \mathrm{factorAction}\,i\,a\,b\,F,\ G\rangle_{\mathbb C}
=
\langle F,\ \mathrm{factorAction}\,i\,b\,a\,G\rangle_{\mathbb C}.
$$

The proof computes the $L^2$ inner product as a sum over $\alpha$, applies D22 to both sides, uses linearity of the inner product in each variable, and reindexes the two sums using D25 and D26.

## D34. `Formalism.REAL.arr_operators_compact_unitary`

Assume $E$ satisfies `IsUnitary ε E`. For every $j:\mathbb N$,

$$
\mathrm{KUnit}\,\varepsilon\,(\mathrm{arrE}\,E\,j).
$$

Explicitly, if $\varepsilon a=\varepsilon b$, then for all $F,G:\mathcal A_j(V)$,

$$
\langle \mathrm{arrE}\,E\,j\,a\,b\,F,\ G\rangle_{\mathbb C}
=
\langle F,\ \mathrm{arrE}\,E\,j\,b\,a\,G\rangle_{\mathbb C}.
$$

The proof notes that the sign in `IsUnitary` is $1$ when $\varepsilon a=\varepsilon b$. For the pointwise part, it applies the unitarity condition coordinatewise; for the factor-action part, it uses D33. Additivity of the inner product in each variable and the finite-sum identities then combine the two parts.

## D35. `Formalism.REAL.u1W`

In the Hilbert context, for $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\operatorname{End}_{\mathbb C}(V)$, natural $j$, and

$$
\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n),
$$

the definition assigns the endomorphism

$$
\mathrm{u1W}\,E\,\alpha
=
\mathrm{ew}\,E\,(\text{reverse of the list generated by }\alpha).
$$

Thus it is the word product of the pairs in $\alpha$, read in reverse order. The parameter $E$ is explicit, $j$ is implicit, and $\alpha$ is explicit. The definition is noncomputable.

## D36. `Formalism.REAL.word_product_zero`

In the Hilbert context, for every $E$ and every $\alpha:\mathrm{Fin}(0)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$,

$$
\mathrm{u1W}\,E\,\alpha=1.
$$

The proof unfolds `u1W`, uses that the list generated by a function on the empty finite type is empty, and applies D7.

## D37. `Formalism.REAL.word_product_succ`

In the Hilbert context, for every $E$, $j:\mathbb N$, and

$$
\alpha:\mathrm{Fin}(j+1)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n),
$$

$$
\mathrm{u1W}\,E\,\alpha
=
E\,(\alpha(\mathrm{last}\,j))_1\,(\alpha(\mathrm{last}\,j))_2
\circ
\mathrm{u1W}\,E\,(\mathrm{init}\,\alpha),
$$

where $\mathrm{last}\,j$ is the last element of $\mathrm{Fin}(j+1)$, and $\mathrm{init}\,\alpha$ is the restriction of $\alpha$ to the first $j$ indices. The proof unfolds `u1W`, writes the generated list as the initial list followed by the last entry, reverses the concatenation, and applies D6.

## D38. `Formalism.REAL.commutator_word_operator_sum`

Assume $E$ satisfies `GlRel`. For $c,d:\mathrm{Fin}(n)$, every $j:\mathbb N$, and every

$$
\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n),
$$

$$
\begin{aligned}
&E c d\circ\mathrm{u1W}\,E\,\alpha
-
\mathrm{u1W}\,E\,\alpha\circ E c d\\
&=
\sum_{i:\mathrm{Fin}(j)}
\left(
\mathbf 1_{d=(\alpha i)_1}\,
\mathrm{u1W}\,E\,(\alpha[i\mapsto(c,(\alpha i)_2)])
-
\mathbf 1_{(\alpha i)_2=c}\,
\mathrm{u1W}\,E\,(\alpha[i\mapsto((\alpha i)_1,d)])
\right).
\end{aligned}
$$

The proof is by induction on $j$. For $j=0$, D36 gives the identity and both sides vanish. For the successor step, D37 factors off the last pair. D11 computes the commutator with that last pair, and the induction hypothesis handles the commutator with the initial part. The finite sum over $\mathrm{Fin}(j+1)$ is split into the initial indices and the last index, and the update formulas match the two summands.

## D39. `Formalism.REAL.theta_map_apply`

In the Hilbert context, for every $E$, $j:\mathbb N$, and $F:\mathcal A_j(V)$,

$$
\mathrm{thetaA}\,E\,j\,F
=
\sum_{\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)}
\mathrm{u1W}\,E\,\alpha\,(F(\alpha)).
$$

The proof unfolds `thetaA` and applies the finite-sum evaluation formula; the word product appearing in `thetaA` is exactly `u1W`.

## D40. `Formalism.REAL.symmetrization_equivariant`

Assume $E$ satisfies `GlRel`. For every $j:\mathbb N$, $c,d:\mathrm{Fin}(n)$, and $F:\mathcal A_j(V)$,

$$
\mathrm{thetaA}\,E\,j\,(\mathrm{arrE}\,E\,j\,c\,d\,F)
=
E c d\,(\mathrm{thetaA}\,E\,j\,F).
$$

The proof uses D38 to express the correction terms in the commutator of $E c d$ with each word product. It writes `thetaA` using D39 and `arrE` using D24, then matches the correction terms with the factor-action terms using D22 and the reindexing identities D25 and D26. After exchanging finite sums, the two sides agree.

## D41. `Formalism.REAL.symmetrization_apply`

In the algebraic context, for every $j:\mathbb N$ and $F:\mathcal A_j(V)$,

$$
\mathrm{thetaA}\,E\,j\,F
=
\sum_{\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)}
\mathrm{ew}\,E\,(\text{reverse of the list generated by }\alpha)\,(F(\alpha)).
$$

The proof unfolds `thetaA` and moves the finite sum through the evaluation map.

## D42. `Formalism.REAL.mem_noncompact_arr_iff`

In the algebraic context, for every $j:\mathbb N$ and $F:\mathcal A_j(V)$,

$$
F\in\mathrm{arrV0}\,\varepsilon\,E\,u\,j
$$

if and only if for every

$$
\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n),
$$

one has

$$
F(\alpha)\in
\begin{cases}
\mathrm{kSpan}\,\varepsilon\,E\,u, & \text{if }\forall i,\ \varepsilon(\alpha i)_1\ne\varepsilon(\alpha i)_2,\\
\bot, & \text{otherwise}.
\end{cases}
$$

The proof unfolds `arrV0` as an intersection of inverse images under coordinate projections, rewrites membership in the intersection as a condition on every coordinate, and simplifies the inverse-image condition.

## D43. `Formalism.REAL.perm_arr_apply`

In the algebraic context, for $j:\mathbb N$, a permutation $\sigma$ of $\mathrm{Fin}(j)$, $F:\mathcal A_j(V)$, and

$$
\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n),
$$

$$
(\mathrm{permArr}\,V\,n\,\sigma\,F)(\alpha)
=
F(i\mapsto \alpha(\sigma i)).
$$

This holds by definition: `permArr` precomposes the index function with $\sigma$.

## D44. `Formalism.REAL.reverse_of_fn_noncompact`

In the algebraic context, let $\alpha:\mathrm{Fin}(j)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$. Assume

$$
\forall i,\ \varepsilon(\alpha i)_1\ne\varepsilon(\alpha i)_2.
$$

Then every pair appearing in the reversed list generated by $\alpha$ is noncompact:

$$
\forall p\in\text{reverse of the list generated by }\alpha,\ 
\varepsilon p_1\ne\varepsilon p_2.
$$

The proof uses the characterization of membership in a reversed list and in a list generated by a function: every member is $\alpha i$ for some $i$, and the hypothesis applies.

## D45. `Formalism.REAL.theta_noncompact_mem_pfil`

In the algebraic context, for every $j:\mathbb N$ and $F:\mathcal A_j(V)$, if

$$
F\in\mathrm{arrV0}\,\varepsilon\,E\,u\,j,
$$

then

$$
\mathrm{thetaA}\,E\,j\,F\in\mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

The proof uses D41 to write `thetaA` as a sum over $\alpha$. For each $\alpha$, D42 says that if all pairs in $\alpha$ are noncompact, then $F(\alpha)\in\mathrm{kSpan}\,\varepsilon\,E\,u$; D44 shows the reversed word is noncompact; and D8 places the corresponding word action in level $j$. If some pair is not noncompact, D42 gives $F(\alpha)=0$, so the summand is zero. The sum lies in the filtration by closure under finite sums.

## D46. `Formalism.REAL.pfil_succ_le_theta_image_sup`

In the algebraic context, for every $j:\mathbb N$,

$$
\mathrm{pfil}\,\varepsilon\,E\,u\,(j+1)
\le
(\mathrm{arrV0}\,\varepsilon\,E\,u\,(j+1)).\mathrm{map}(\mathrm{thetaA}\,E\,(j+1))
\sqcup
\mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

The proof uses the span-lemma on a generator word $w$ of length at most $j+1$. If the length is at most $j$, D8 places the generator in level $j$. If the length is exactly $j+1$, one constructs an element $F\in\mathrm{arrV0}$ supported at the index function given by the reversed word, with value the input $y$. D42 shows $F$ lies in `arrV0`, and D41 shows that `thetaA` of this $F$ is exactly the original word action. Hence the generator lies in the image of `thetaA` on `arrV0`.

## D47. `Formalism.REAL.permuted_words_diff_mem_pfil`

Assume $E$ satisfies `GlRel`. Let $y:V$ with $y\in\mathrm{kSpan}\,\varepsilon\,E\,u$. Let $l_1,l_2$ be words, assume $l_1$ is a permutation of $l_2$, assume every pair in $l_1$ is noncompact, and let $m:\mathbb N$ satisfy

$$
l_1.\mathrm{length}=m+1.
$$

Then

$$
\mathrm{ew}\,E\,l_1\,y-\mathrm{ew}\,E\,l_2\,y
\in
\mathrm{pfil}\,\varepsilon\,E\,u\,m.
$$

The proof is by induction on the derivation of the permutation.

- The empty case is impossible because the length is $m+1$.
- In the cons case $x::l_1\sim x::l_2$, D6 factors both word actions by $E x_1 x_2$. If $m=0$, the lengths force both tails to be empty and the difference is zero. Otherwise the induction hypothesis controls the tails, and D14 applied to $E x_1 x_2$ raises the difference to level $m$.
- In the adjacent-swap case, compare the actions of $x::z::l$ and $z::x::l$. D11 rewrites the difference as a difference of at most two compact word actions with middle word $l$. The relevant compactness equalities follow from the noncompactness of $x$ and $z$. D12 places each compact word action in level $l.\mathrm{length}$, and D9 raises it to level $m=l.\mathrm{length}+1$.
- In the transitivity case, split the difference into the two successive differences and apply the two induction hypotheses. The noncompactness condition for the middle word follows from permutation membership.

## D48. `Formalism.REAL.symmetrization_perm_sub_mem`

Assume $E$ satisfies `GlRel`. For $j:\mathbb N$, $F:\mathcal A_{j+1}(V)$, assume

$$
F\in\mathrm{arrV0}\,\varepsilon\,E\,u\,(j+1),
$$

and let $\sigma$ be a permutation of $\mathrm{Fin}(j+1)$. Then

$$
\mathrm{thetaA}\,E\,(j+1)(\mathrm{permArr}\,V\,n\,\sigma\,F)
-
\mathrm{thetaA}\,E\,(j+1)\,F
\in
\mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

The proof uses D41 to write both `thetaA` terms as sums over index functions. It reindexes the sum for the permuted term using D43. For each index function $\alpha$, if all pairs in $\alpha$ are noncompact, D42 gives $F(\alpha)\in\mathrm{kSpan}\,\varepsilon\,E\,u$. The two reversed words are permutations of one another, both noncompact, and have length $j+1$. D47 with $m=j$ places their difference in level $j$. If some pair is not noncompact, D42 gives $F(\alpha)=0$, so the summand is zero. Summing over $\alpha$ gives the result.

## D49. `Formalism.REAL.thetaFil_of`

Assume `PfilFacts` holds. Then `ThetaFil` holds. Explicitly, for every algebraic context, if $E$ satisfies `GlRel`, then:

1. For every $j$ and every $F\in\mathrm{arrV0}\,\varepsilon\,E\,u\,j$,

$$
\mathrm{thetaA}\,E\,j\,F\in\mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

2. For every $j$,

$$
\mathrm{pfil}\,\varepsilon\,E\,u\,(j+1)
\le
(\mathrm{arrV0}\,\varepsilon\,E\,u\,(j+1)).\mathrm{map}(\mathrm{thetaA}\,E\,(j+1))
\sqcup
\mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

3. For every $j$, every $F\in\mathrm{arrV0}\,\varepsilon\,E\,u\,(j+1)$, and every permutation $\sigma$ of $\mathrm{Fin}(j+1)$,

$$
\mathrm{thetaA}\,E\,(j+1)(\mathrm{permArr}\,V\,n\,\sigma\,F)
-
\mathrm{thetaA}\,E\,(j+1)\,F
\in
\mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

The proof proves the three clauses respectively by D45, D46, and D48. The hypothesis `PfilFacts` is included as an argument but is not used in the proof.

## D50. `Formalism.REAL.arr_module_facts`

The proposition `ArrModule` holds. Explicitly, for every Hilbert context, every $j:\mathbb N$, and every $E$:

1. If $E$ satisfies `GlRel`, then $\mathrm{arrE}\,E\,j$ satisfies `GlRel`, and for every $c,d:\mathrm{Fin}(n)$ and $F:\mathcal A_j(V)$,

$$
\mathrm{thetaA}\,E\,j\,(\mathrm{arrE}\,E\,j\,c\,d\,F)
=
E c d\,(\mathrm{thetaA}\,E\,j\,F).
$$

2. If $E$ satisfies `IsUnitary ε E`, then $\mathrm{arrE}\,E\,j$ satisfies `KUnit ε`.

The first part uses D32 for the `GlRel` property and D40 for the equivariance of `thetaA`. The second part is D34.

## D51. `Formalism.REAL.theta_filtration_holds`

The proposition `ThetaFil` holds. The proof applies D49 (`thetaFil_of`) to D19 (`pfil_facts_hold`).
