---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/CharacterIdempotents/Scalar.lean"
declarations: ["PI.CharIdemW.act_charIdem", "PI.CharIdemW.comm_of_class", "PI.CharIdemW.end_one_ne_zero", "PI.CharIdemW.nontrivial_of_simple", "PI.CharIdemW.schur_scalar", "PI.CharIdemW.act_charIdem_eq_smul", "PI.CharIdemW.scalar"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e81cce821e46f80646836932e8666c51fd0f5ba359f53413068e5aac698d0ebe", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 8, "wrong": 1}
---

# Setting

This module is in the namespace `PI.CharIdemW`, with `CategoryTheory` opened and with `PI.CharIdem` opened. It contains no new definitions, structures, or classes; all listed declarations are theorems.

For D1–D8, the ambient section has an implicit type parameter $G : \mathrm{Type}$ (in `Type`, not a higher universe), together with implicit assumptions `[Group G]` and `[Fintype G]`. The representation parameters such as $W,V : \mathrm{FDRep}\,\mathbb C\,G$ are explicit, and simplicity assumptions such as `[Simple W]` are typeclass hypotheses. The notation $W.\rho$ denotes the representation homomorphism of $W$, and $W.\mathrm{character}$ denotes its character. Multiplication of endomorphisms is composition. The monoid-algebra element $\mathrm{single}(g,r)$ is the basis element at $g$ with coefficient $r$.

D9 is outside the section, so it has no ambient $G$. It proves the proposition `PI.CharIdemW.Scalar` from the reference material. The local command `open scoped Classical` is used for D8 to provide classical decidability for the `if` expression.

## D1. `PI.CharIdemW.act_single`

For an implicit type $G$ with `[Group G]` and `[Fintype G]`, for $W : \mathrm{FDRep}\,\mathbb C\,G$, $g : G$, and $r : \mathbb C$,

$$
(\mathrm{act}\,W)(\mathrm{single}(g,r)) = r \bullet W.\rho(g).
$$

Here `act W` is the algebra homomorphism from the monoid algebra $\mathbb C[G]$ to the endomorphism algebra of the underlying vector space of $W$.

The proof unfolds the definition of `act` and uses the defining property of the monoid-algebra lift on a single basis element, namely `MonoidAlgebra.lift_single`.

## D2. `PI.CharIdemW.act_charIdem`

For an implicit type $G$ with `[Group G]` and `[Fintype G]`, and for $V,W : \mathrm{FDRep}\,\mathbb C\,G$,

$$
(\mathrm{act}\,W)(\mathrm{charIdem}\,V)
=
\sum_{g:G}
\left(
\frac{\dim_{\mathbb C} V}{|G|}\cdot V.\mathrm{character}(g^{-1})
\right)
\bullet W.\rho(g).
$$

The sum is finite, over all $g\in G$. The proof unfolds the definition of `charIdem`, uses that `act W` is additive and hence sends the finite sum to the sum of its images, and then applies D1 to each summand.

## D3. `PI.CharIdemW.comm_of_class`

For an implicit type $G$ with `[Group G]` and `[Fintype G]`, for $W : \mathrm{FDRep}\,\mathbb C\,G$, for a function $f : G \to \mathbb C$, for the assumption

$$
\forall g,h:G,\quad f(hgh^{-1})=f(g),
$$

and for $h:G$, one has

$$
W.\rho(h)\left(\sum_{g:G} f(g)\bullet W.\rho(g)\right)
=
\left(\sum_{g:G} f(g)\bullet W.\rho(g)\right)W.\rho(h).
$$

Thus any conjugation-invariant scalar weighting of the representation operators produces an endomorphism commuting with the whole representation.

The proof expands the two products as finite sums. It reindexes the sum by the conjugation bijection $g \mapsto hgh^{-1}$. For each $g$, the term comparison uses the conjugation-invariance hypothesis, associativity and commutativity of scalar multiplication, multiplicativity of the representation, and cancellation of $h^{-1}h$. This gives the desired equality of sums.

## D4. `PI.CharIdemW.end_one_ne_zero`

For an implicit type $G$ with `[Group G]` and `[Fintype G]`, for $W : \mathrm{FDRep}\,\mathbb C\,G$ with `[Simple W]`,

$$
(1 : \mathrm{End}_{\mathbb C}(W)) \ne 0.
$$

That is, the identity endomorphism of the underlying vector space of $W$ is not the zero endomorphism.

The proof first uses the fact, established immediately before this declaration in the module, that a simple finite-dimensional representation $W$ is nontrivial. Hence there exists a nonzero vector $x$ in $W$. If the identity endomorphism were zero, applying the equality to $x$ would give $x=0$, a contradiction.

## D5. `PI.CharIdemW.nontrivial_of_simple`

For an implicit type $G$ with `[Group G]` and `[Fintype G]`, for $W : \mathrm{FDRep}\,\mathbb C\,G$ with `[Simple W]`,

$$
\mathrm{Nontrivial}\,W.
$$

Thus the underlying vector space of a simple finite-dimensional complex representation of a finite group is nontrivial.

The proof is the public restatement of the preceding private lemma. It argues by contradiction: if $W$ were subsingleton, then every representation operator $W.\rho(g)$ would be zero, hence every character value would be zero. Since the group is finite, $|G|$ is invertible in $\mathbb C$. The character orthonormality statement `FDRep.char_orthonormal W W` would then say that the self-pairing of the zero character is $1$, because $W$ is isomorphic to itself. This gives a contradiction.

## D6. `PI.CharIdemW.schur_scalar`

For an implicit type $G$ with `[Group G]` and `[Fintype G]`, for $W : \mathrm{FDRep}\,\mathbb C\,G$ with `[Simple W]`, for a $\mathbb C$-linear endomorphism $T$ of the underlying vector space of $W$, and for the hypothesis

$$
\forall g:G,\quad W.\rho(g)\,T = T\,W.\rho(g),
$$

there exists $c:\mathbb C$ such that

$$
T = c\bullet 1,
$$

where $1$ is the identity endomorphism of $W$.

The proof constructs from $T$ an endomorphism of $W$ in the category of finite-dimensional complex representations. The commutation hypothesis is exactly the intertwining condition needed to make this categorical morphism. It then applies `endomorphism_simple_eq_smul_id` to this endomorphism of the simple object $W$, obtaining a scalar $c$. Extracting the underlying linear-map equality gives $T=c\bullet 1$.

## D7. `PI.CharIdemW.act_charIdem_eq_smul`

For an implicit type $G$ with `[Group G]` and `[Fintype G]`, for $V,W : \mathrm{FDRep}\,\mathbb C\,G$ with `[Simple W]`, there exists $c:\mathbb C$ such that

$$
(\mathrm{act}\,W)(\mathrm{charIdem}\,V) = c\bullet 1.
$$

Here $V$ is not assumed simple; only $W$ is assumed simple.

The proof applies Schur’s lemma in the form D6 to the endomorphism $T=(\mathrm{act}\,W)(\mathrm{charIdem}\,V)$. First, D2 rewrites this endomorphism as the finite sum

$$
\sum_{g:G}
\left(
\frac{\dim_{\mathbb C} V}{|G|}\cdot V.\mathrm{character}(g^{-1})
\right)
\bullet W.\rho(g).
$$

Then D3 is applied to the function

$$
f(x)=\frac{\dim_{\mathbb C} V}{|G|}\cdot V.\mathrm{character}(x^{-1}).
$$

Its conjugation invariance is checked using the identity $(hxh^{-1})^{-1}=hx^{-1}h^{-1}$ and the conjugation invariance of characters `FDRep.char_conj`. Hence $T$ commutes with every $W.\rho(g)$, so D6 gives a scalar $c$ with $T=c\bullet 1$.

## D8. `PI.CharIdemW.trace_act_charIdem`

For an implicit type $G$ with `[Group G]` and `[Fintype G]`, for $V,W : \mathrm{FDRep}\,\mathbb C\,G$ with `[Simple V]` and `[Simple W]`,

$$
\operatorname{trace}_{\mathbb C}\!\left((\mathrm{act}\,W)(\mathrm{charIdem}\,V)\right)
=
(\dim_{\mathbb C} V)
\cdot
\begin{cases}
1, & \text{if } \mathrm{Nonempty}(W \cong V),\\
0, & \text{otherwise}.
\end{cases}
$$

The `if` condition is the proposition that there exists an isomorphism $W\cong V$, with classical decidability.

The proof uses the invertibility of $|G|$ in $\mathbb C$. It rewrites $(\mathrm{act}\,W)(\mathrm{charIdem}\,V)$ by D2 and applies the trace to the finite sum. For each $x:G$, the trace of $W.\rho(x)$ is the character value $W.\mathrm{character}(x)$. After rearranging the scalar factors, the sum becomes $\dim_{\mathbb C} V$ times the averaged character pairing between $W$ and $V$. The orthonormality statement `FDRep.char_orthonormal W V` identifies this averaged pairing with $1$ when $W\cong V$ exists and with $0$ otherwise.

## D9. `PI.CharIdemW.scalar`

The declaration `PI.CharIdemW.scalar` has no explicit arguments and proves the proposition `PI.CharIdemW.Scalar`. Unfolded, it states:

For every type $G$ with `[Group G]` and `[Fintype G]`, for all $V,W:\mathrm{FDRep}\,\mathbb C\,G$, if `Simple V` and `Simple W`, then

$$
\bigl(\mathrm{Nonempty}(V\cong W)\to
(\mathrm{act}\,W)(\mathrm{charIdem}\,V)=1\bigr)
\land
\bigl(\mathrm{IsEmpty}(V\cong W)\to
(\mathrm{act}\,W)(\mathrm{charIdem}\,V)=0\bigr).
$$

Here $1$ and $0$ are the identity and zero endomorphisms of the underlying vector space of $W$. The first implication says that if $V$ and $W$ are isomorphic, then the idempotent attached to $V$ acts as the identity on $W$. The second says that if there is no isomorphism $V\cong W$, then it acts as zero on $W$.

The proof begins by introducing $G$, its group and finite-type structures, $V,W$, and the simplicity hypotheses. By D7, there is $c:\mathbb C$ such that

$$
(\mathrm{act}\,W)(\mathrm{charIdem}\,V)=c\bullet 1.
$$

Applying the trace and using D8 gives

$$
c\cdot \dim_{\mathbb C} W
=
\dim_{\mathbb C} V
\cdot
\begin{cases}
1, & \text{if } \mathrm{Nonempty}(W\cong V),\\
0, & \text{otherwise}.
\end{cases}
$$

Since $W$ is simple, D5 implies that $W$ is nontrivial, so $\dim_{\mathbb C} W\ne 0$.

If $V\cong W$, then also $W\cong V$, and the character isomorphism statement `FDRep.char_iso` evaluated at the identity gives $\dim_{\mathbb C} V=\dim_{\mathbb C} W$. The trace equation becomes $c\cdot \dim_{\mathbb C} W=\dim_{\mathbb C} W$, so cancellation gives $c=1$, and hence $(\mathrm{act}\,W)(\mathrm{charIdem}\,V)=1$.

If there is no isomorphism $V\cong W$, then there is no isomorphism $W\cong V$, so the right side is $0$. The trace equation gives $c\cdot \dim_{\mathbb C} W=0$. Since $\dim_{\mathbb C} W\ne 0$, we get $c=0$, and hence $(\mathrm{act}\,W)(\mathrm{charIdem}\,V)=0$.
