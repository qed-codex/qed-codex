---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CharId.lean"
declarations: ["Formalism.REAL.CharId_M", "Formalism.REAL.CharId_M_apply", "Formalism.REAL.twistedAction", "Formalism.REAL.CharId_T_apply", "Formalism.REAL.CharId_comm", "Formalism.REAL.CharId_Mpow", "Formalism.REAL.CharId_F", "Formalism.REAL.CharId_F_gen", "Formalism.REAL.twistedAction_mem_tailSubmodule", "Formalism.REAL.CharId_aeval_comm", "Formalism.REAL.CharId_ker", "Formalism.REAL.CharId_card", "Formalism.REAL.CharId_sub_lsh_apply_single", "Formalism.REAL.CharId_kill", "Formalism.REAL.CharId_on_v", "Formalism.REAL.CharId_P", "Formalism.REAL.CharId_P_apply", "Formalism.REAL.CharId_P_commutator", "Formalism.REAL.characteristicIdentity_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ae0c06b2a4298fbb93f634a46a194ba2317df073bc1faa500dc97cc09e49fa06", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 0, "verified": 19, "wrong": 1}
---

# Setting

All declarations live in the namespace `Formalism.REAL`. The module is a noncomputable section, and it opens `Finset` and `Polynomial`; all definitions below are noncomputable.

The ambient type $V$ is a type in `Type` (not an arbitrary universe), equipped with an additive commutative group structure and a complex module structure. The natural number $n$ is usually implicit. The matrix-like family is

$$
E : \operatorname{Fin} n \to \operatorname{Fin} n \to \operatorname{End}_{\mathbb C}(V),
$$

and endomorphism multiplication is composition. We write `Pi.single t v` for the function $\operatorname{Fin} n \to V$ which is $v$ at $t$ and $0$ elsewhere. The symbols `epow`, `lsh`, `GlRel`, `IsHW`, `cyc`, and `CharId` are used with the meanings given in the reference material. Polynomials are over $\mathbb C$, with indeterminate `X` and constant polynomial map `C`.

---

## D1. `Formalism.REAL.CharId_M`

This defines a complex-linear endomorphism

$$
\operatorname{CharId\_M}(E) : \operatorname{End}_{\mathbb C}(\operatorname{Fin} n \to V)
$$

for an explicit parameter $E : \operatorname{Fin} n \to \operatorname{Fin} n \to \operatorname{End}_{\mathbb C}(V)$. The parameters $V$ and $n$, together with the additive-group and module structures on $V$, are implicit. Its action on a function $y : \operatorname{Fin} n \to V$ is

$$
(\operatorname{CharId\_M} E)(y)(a)
=
\sum_{b:\operatorname{Fin} n} E(a,b)(y(b)).
$$

The additive and scalar-linear structures are the pointwise ones on the function module $\operatorname{Fin} n \to V$.

---

## D2. `Formalism.REAL.CharId_M_apply`

For every $E$, every $y : \operatorname{Fin} n \to V$, and every $a : \operatorname{Fin} n$,

$$
(\operatorname{CharId\_M} E)(y)(a)
=
\sum_{b:\operatorname{Fin} n} E(a,b)(y(b)).
$$

This is immediate from the definition of `CharId_M`.

---

## D3. `Formalism.REAL.twistedAction`

For explicit parameters $E : \operatorname{Fin} n \to \operatorname{Fin} n \to \operatorname{End}_{\mathbb C}(V)$ and $c,d : \operatorname{Fin} n$, this defines a complex-linear endomorphism

$$
\operatorname{twistedAction}(E,c,d)
:
\operatorname{End}_{\mathbb C}(\operatorname{Fin} n \to V).
$$

The parameters $V$ and $n$, and the structures on $V$, are implicit. Its action on $y : \operatorname{Fin} n \to V$ is

$$
(\operatorname{twistedAction} E\, c\, d)(y)(x)
=
E(c,d)(y(x))
-
\begin{cases}
y(c), & \text{if } x=d,\\
0, & \text{otherwise}.
\end{cases}
$$

The linearity is proved pointwise, splitting on whether $x=d$.

---

## D4. `Formalism.REAL.CharId_T_apply`

For every $E$, $c,d : \operatorname{Fin} n$, $y : \operatorname{Fin} n \to V$, and $x : \operatorname{Fin} n$,

$$
(\operatorname{twistedAction} E\, c\, d)(y)(x)
=
E(c,d)(y(x))
-
\begin{cases}
y(c), & \text{if } x=d,\\
0, & \text{otherwise}.
\end{cases}
$$

This is immediate from the definition of `twistedAction`.

---

## D5. `Formalism.REAL.CharId_comm`

Let $E : \operatorname{Fin} n \to \operatorname{Fin} n \to \operatorname{End}_{\mathbb C}(V)$ and assume `GlRel E`. For all $c,d : \operatorname{Fin} n$,

$$
\operatorname{twistedAction}(E,c,d)\circ \operatorname{CharId\_M}(E)
=
\operatorname{CharId\_M}(E)\circ \operatorname{twistedAction}(E,c,d).
$$

The proof applies pointwise extensionality to an arbitrary $y : \operatorname{Fin} n \to V$ and an arbitrary $x : \operatorname{Fin} n$, then expands both sides using `CharId_M_apply` and `CharId_T_apply`. For each summand indexed by $b$, the relation `GlRel E` applied to $c,d,x,b$ and to $y(b)$ rewrites

$$
E(c,d)\bigl(E(x,b)(y(b))\bigr)
$$

in terms of

$$
E(x,b)\bigl(E(c,d)(y(b))\bigr)
$$

plus the two correction terms coming from the `GlRel` identity. The special summand where $b=d$ is handled separately. Finally the proof splits on whether $x=d$ and uses additive cancellation.

---

## D6. `Formalism.REAL.CharId_Mpow`

For every $E$, every $k:\mathbb N$, every $y:\operatorname{Fin} n\to V$, and every $a:\operatorname{Fin} n$,

$$
\bigl((\operatorname{CharId\_M} E)^k\bigr)(y)(a)
=
\sum_{b:\operatorname{Fin} n} \operatorname{epow}(E,k,a,b)(y(b)).
$$

The proof is by induction on $k$, generalizing $y$. For $k=0$, both sides reduce to the identity matrix: the left side is $y(a)$, and the right side selects $b=a$ via the definition of `epow E 0`. In the successor step, one uses the power successor formula, the composition rule for endomorphisms, the induction hypothesis, linearity of the maps $E(a,b)$, and commutativity of finite sums.

---

## D7. `Formalism.REAL.CharId_F`

For explicit parameters $E$, $v:V$, and $j:\mathbb N$, this defines a complex submodule

$$
\operatorname{CharId\_F}(E,v,j) \subseteq \operatorname{Fin} n \to V.
$$

The parameters $V$ and $n$, and the structures on $V$, are implicit. It is the intersection (the infimum in the lattice of submodules) of all submodules $W$ of $\operatorname{Fin} n \to V$ satisfying the following two conditions:

1. for every $t:\operatorname{Fin} n$, if $j \le (t:\mathbb N)$, then `Pi.single t v` belongs to $W$;
2. for all $c,d:\operatorname{Fin} n$ and all $y\in W$, the vector $\operatorname{twistedAction}(E,c,d)(y)$ belongs to $W$.

Equivalently, it is the smallest submodule containing all the `Pi.single t v` with $j\le t$, and stable under all twisted actions.

---

## D8. `Formalism.REAL.CharId_F_gen`

For every $E$, $v:V$, $j:\mathbb N$, $t:\operatorname{Fin} n$, and every hypothesis $j\le (t:\mathbb N)$,

$$
\operatorname{Pi.single} t v \in \operatorname{CharId\_F}(E,v,j).
$$

The proof uses the characterization of `CharId_F` as an intersection: for any submodule $W$ in the defining family, the first condition puts `Pi.single t v` in $W$; hence it lies in the intersection.

---

## D9. `Formalism.REAL.twistedAction_mem_tailSubmodule`

For every $E$, $v:V$, $j:\mathbb N$, $c,d:\operatorname{Fin} n$, and $y:\operatorname{Fin} n\to V$, if

$$
y\in \operatorname{CharId\_F}(E,v,j),
$$

then

$$
\operatorname{twistedAction}(E,c,d)(y)\in \operatorname{CharId\_F}(E,v,j).
$$

The proof again uses the intersection characterization. For every submodule $W$ in the defining family, the hypothesis gives $y\in W$, and the second condition defining $W$ gives $\operatorname{twistedAction}(E,c,d)(y)\in W$. Therefore the twisted vector lies in the intersection.

---

## D10. `Formalism.REAL.CharId_aeval_comm`

Let $E$, assume `GlRel E`, let $q:\mathbb C[X]$, and let $c,d:\operatorname{Fin} n$. Then

$$
\operatorname{twistedAction}(E,c,d)
\circ \operatorname{aeval}(\operatorname{CharId\_M} E)(q)
=
\operatorname{aeval}(\operatorname{CharId\_M} E)(q)
\circ \operatorname{twistedAction}(E,c,d).
$$

The proof first uses `CharId_comm` to get that $\operatorname{twistedAction}(E,c,d)$ commutes with $\operatorname{CharId\_M}(E)$. Then it expands $\operatorname{aeval}(\operatorname{CharId\_M} E)(q)$ as a finite sum of scalar multiples of powers of $\operatorname{CharId\_M}(E)$. Commutation with powers follows from commutation with the single endomorphism, and the scalar multiplications are moved across.

---

## D11. `Formalism.REAL.CharId_ker`

Let $E$, assume `GlRel E`, let $v:V$, $j:\mathbb N$, and $q:\mathbb C[X]$. Suppose that for every $t:\operatorname{Fin} n$ with $j\le (t:\mathbb N)$,

$$
\operatorname{aeval}(\operatorname{CharId\_M} E)(q)(\operatorname{Pi.single} t v)=0.
$$

Then for every $y:\operatorname{Fin} n\to V$ with $y\in \operatorname{CharId\_F}(E,v,j)$,

$$
\operatorname{aeval}(\operatorname{CharId\_M} E)(q)(y)=0.
$$

The proof considers the kernel $W$ of the endomorphism $\operatorname{aeval}(\operatorname{CharId\_M} E)(q)$. The hypothesis shows that all required generators `Pi.single t v` lie in $W$. To show invariance under twisted actions, take $z\in W$, so $\operatorname{aeval}(\operatorname{CharId\_M} E)(q)(z)=0$. By `CharId_aeval_comm`,

$$
\operatorname{aeval}(\operatorname{CharId\_M} E)(q)
\bigl(\operatorname{twistedAction}(E,c,d)(z)\bigr)
=
\operatorname{twistedAction}(E,c,d)
\bigl(\operatorname{aeval}(\operatorname{CharId\_M} E)(q)(z)\bigr)
=0.
$$

Thus $W$ belongs to the defining family of `CharId_F`, so `CharId_F` is contained in $W$. This gives the conclusion.

---

## D12. `Formalism.REAL.CharId_card`

For every $n:\mathbb N$ and every $t:\operatorname{Fin} n$,

$$
\left(
\#\{a:\operatorname{Fin} n \mid t<a\}
\right)_{\mathbb C}
=
(n:\mathbb C)-1-(t:\mathbb N:\mathbb C).
$$

The proof identifies $\{a:\operatorname{Fin} n\mid t<a\}$ with the strict upper interval above $t$. Its cardinality is $n-1-t$ as a natural number, using the standard formula for the cardinality of `Fin.Ioi`. Casting this natural number to $\mathbb C$, and using $t<n$, gives the displayed subtraction formula.

---

## D13. `Formalism.REAL.CharId_sub_lsh_apply_single`

Let $E$, $\nu:\operatorname{Fin} n\to\mathbb C$, $v:V$, assume `IsHW E ν v`, and let $t:\operatorname{Fin} n$. Then

$$
\left(
\operatorname{CharId\_M}(E)
-
\operatorname{algebraMap}\bigl(\mathbb C,\operatorname{End}_{\mathbb C}(\operatorname{Fin} n\to V)\bigr)(\operatorname{lsh}\nu t)
\right)(\operatorname{Pi.single} t v)
=
\sum_{\substack{a:\operatorname{Fin} n\\ t<a}}
\operatorname{twistedAction}(E,a,t)(\operatorname{Pi.single} a v).
$$

The proof evaluates both sides at an arbitrary $x:\operatorname{Fin} n$. It uses the elementary formula, valid for $t<a$,

$$
\operatorname{twistedAction}(E,a,t)(\operatorname{Pi.single} a v)(x)
=
\begin{cases}
E(x,t)(v), & x=a,\\
0, & x\ne a,
\end{cases}
-
\begin{cases}
v, & x=t,\\
0, & x\ne t.
\end{cases}
$$

After summing over $a>t$, the first part contributes $E(x,t)(v)$ exactly when $x>t$, and the second part contributes the cardinality of $\{a\mid t<a\}$ times $v$ when $x=t$. One then splits into the three cases $x<t$, $x=t$, and $x>t$. For $x<t$, the upper-triangular vanishing condition in `IsHW E ν v` gives $E(x,t)(v)=0$. For $x=t$, the diagonal condition in `IsHW` gives $E(t,t)(v)=\nu(t)v$, and `CharId_card` identifies the remaining coefficient with the `lsh` correction. For $x>t$, the equality follows directly from the single-vector calculation.

---

## D14. `Formalism.REAL.CharId_kill`

Let $E$, assume `GlRel E`, let $\nu:\operatorname{Fin} n\to\mathbb C$, $v:V$, and assume `IsHW E ν v`. Then for every $k,j:\mathbb N$ with

$$
n\le j+k,
$$

for every $q:\mathbb C[X]$, if

$$
\prod_{\substack{s:\operatorname{Fin} n\\ j\le (s:\mathbb N)}}
\bigl(X-C(\operatorname{lsh}\nu s)\bigr)
\mid q
$$

in $\mathbb C[X]$, then for every $y\in \operatorname{CharId\_F}(E,v,j)$,

$$
\operatorname{aeval}(\operatorname{CharId\_M} E)(q)(y)=0.
$$

The proof is by induction on $k$.

- Base case $k=0$: then $n\le j$. If $t:\operatorname{Fin} n$ satisfied $j\le t$, then $j\le t<n$, contradicting $n\le j$. Hence the generator hypothesis of `CharId_ker` is vacuous, and `CharId_ker` gives the result for all $y\in \operatorname{CharId\_F}(E,v,j)$.

- Inductive step: assume the statement for $k$, and consider $k+1$ with $n\le j+(k+1)$. To apply `CharId_ker`, fix $t:\operatorname{Fin} n$ with $j\le t$. The polynomial

$$
\prod_{\substack{s:\operatorname{Fin} n\\ j\le s}}(X-C(\operatorname{lsh}\nu s))
$$

is divisible by

$$
(X-C(\operatorname{lsh}\nu t))
\cdot
\prod_{\substack{s:\operatorname{Fin} n\\ t+1\le s}}
(X-C(\operatorname{lsh}\nu s)),
$$

because the set $\{s\mid t+1\le s\}\cup\{t\}$ is contained in $\{s\mid j\le s\}$. Since $q$ is divisible by the larger product, one can write

$$
q=
\left(
\prod_{\substack{s:\operatorname{Fin} n\\ t+1\le s}}
(X-C(\operatorname{lsh}\nu s))
\cdot w
\right)
\cdot
(X-C(\operatorname{lsh}\nu t))
$$

for some polynomial $w$. Evaluating on `Pi.single t v`, the last factor is handled by `CharId_sub_lsh_apply_single`, producing a sum of twisted actions of `Pi.single a v` over $a>t$. Each such `Pi.single a v` lies in $\operatorname{CharId\_F}(E,v,t+1)$ by `CharId_F_gen`, and applying `twistedAction_mem_tailSubmodule` shows the twisted vectors also lie there. Finally the induction hypothesis, applied with $j'=t+1$ and the same $k$ (which is valid because $n\le (t+1)+k$), kills the remaining polynomial factor on each summand. Hence `CharId_ker` applies to $q$ at level $j$, giving the desired vanishing.

---

## D15. `Formalism.REAL.CharId_single`

For every $f:\operatorname{Fin} n\to \operatorname{End}_{\mathbb C}(V)$, $b:\operatorname{Fin} n$, and $v:V$,

$$
\sum_{c:\operatorname{Fin} n} f(c)\bigl((\operatorname{Pi.single} b v)(c)\bigr)
=
f(b)(v).
$$

The proof observes that all summands with $c\ne b$ vanish because `Pi.single b v` is zero there, and the only remaining summand is $c=b$.

---

## D16. `Formalism.REAL.CharId_on_v`

Let $E$, assume `GlRel E`, let $\nu:\operatorname{Fin} n\to\mathbb C$, $v:V$, assume `IsHW E ν v`, and let $a,b:\operatorname{Fin} n$. Then

$$
\sum_{i\in \operatorname{range}(n+1)}
\left(
\prod_{s:\operatorname{Fin} n}(X-C(\operatorname{lsh}\nu s))
\right)_i
\cdot
\operatorname{epow}(E,i,a,b)(v)
=
0.
$$

The proof lets

$$
q=\prod_{s:\operatorname{Fin} n}(X-C(\operatorname{lsh}\nu s)).
$$

The vector `Pi.single b v` lies in $\operatorname{CharId\_F}(E,v,0)$ by `CharId_F_gen`. Applying `CharId_kill` with $k=n$ and $j=0$ (so $n\le 0+n$, and $q$ divides itself) gives

$$
\operatorname{aeval}(\operatorname{CharId\_M} E)(q)(\operatorname{Pi.single} b v)=0.
$$

The polynomial $q$ has degree $<n+1$, using the standard cardinality formula for a product of linear factors. Hence its `aeval` can be written as the finite sum over $i\in\operatorname{range}(n+1)$ of the coefficient of $q$ at $i$ times $(\operatorname{CharId\_M} E)^i$. Applying this to `Pi.single b v` and then taking coordinate $a$, `CharId_Mpow` replaces the power by a sum of `epow` terms, and `CharId_single` collapses that sum to the term with $b$. This gives exactly the displayed sum being zero.

---

## D17. `Formalism.REAL.CharId_P`

For explicit parameters $E$, $\nu:\operatorname{Fin} n\to\mathbb C$, and $a,b:\operatorname{Fin} n$, this defines a complex-linear endomorphism

$$
\operatorname{CharId\_P}(E,\nu,a,b)\in \operatorname{End}_{\mathbb C}(V).
$$

The parameters $V$, $n$, and the structures on $V$ are implicit. It is defined by the finite sum

$$
\operatorname{CharId\_P}(E,\nu,a,b)
=
\sum_{i\in\operatorname{range}(n+1)}
\left(
\prod_{s:\operatorname{Fin} n}(X-C(\operatorname{lsh}\nu s))
\right)_i
\cdot
\operatorname{epow}(E,i,a,b).
$$

Here each `epow E i a b` is an endomorphism of $V$, and the coefficient is a complex scalar.

---

## D18. `Formalism.REAL.CharId_P_apply`

For every $E$, $\nu$, $a,b:\operatorname{Fin} n$, and $x:V$,

$$
\operatorname{CharId\_P}(E,\nu,a,b)(x)
=
\sum_{i\in\operatorname{range}(n+1)}
\left(
\prod_{s:\operatorname{Fin} n}(X-C(\operatorname{lsh}\nu s))
\right)_i
\cdot
\operatorname{epow}(E,i,a,b)(x).
$$

This is immediate from the definition of `CharId_P`.

---

## D19. `Formalism.REAL.CharId_P_commutator`

Let $E$, assume `GlRel E`, let $\nu:\operatorname{Fin} n\to\mathbb C$, and let $a,b,c,d:\operatorname{Fin} n$. Then

$$
E(c,d)\circ \operatorname{CharId\_P}(E,\nu,a,b)
-
\operatorname{CharId\_P}(E,\nu,a,b)\circ E(c,d)
=
\begin{cases}
\operatorname{CharId\_P}(E,\nu,c,b), & d=a,\\
0, & d\ne a,
\end{cases}
-
\begin{cases}
\operatorname{CharId\_P}(E,\nu,a,d), & b=c,\\
0, & b\ne c.
\end{cases}
$$

The proof unfolds the definition of `CharId_P`, distributes multiplication over the finite sum, and applies the reference theorem `generatorPowCovariance_holds` to each summand. That theorem computes

$$
E(c,d)\circ \operatorname{epow}(E,i,a,b)
-
\operatorname{epow}(E,i,a,b)\circ E(c,d)
$$

as

$$
\begin{cases}
\operatorname{epow}(E,i,c,b), & d=a,\\
0, & d\ne a,
\end{cases}
-
\begin{cases}
\operatorname{epow}(E,i,a,d), & b=c,\\
0, & b\ne c.
\end{cases}
$$

Multiplying by the scalar coefficient, summing over $i$, and splitting the two `if` conditions gives the two `CharId_P` terms in the statement.

---

## D20. `Formalism.REAL.characteristicIdentity_holds`

This theorem proves the proposition `Formalism.REAL.CharId`. Explicitly, it states the following. For every type $V$ in `Type` with additive commutative group and complex module structures, for every $n:\mathbb N$, every

$$
E:\operatorname{Fin} n\to\operatorname{Fin} n\to\operatorname{End}_{\mathbb C}(V),
$$

every $\nu:\operatorname{Fin} n\to\mathbb C$, and every $v:V$, if `GlRel E` and `IsHW E ν v`, then for every $x\in \operatorname{cyc}(E,v)$ and every $a,b:\operatorname{Fin} n$,

$$
\sum_{i\in\operatorname{range}(n+1)}
\left(
\prod_{s:\operatorname{Fin} n}(X-C(\operatorname{lsh}\nu s))
\right)_i
\cdot
\operatorname{epow}(E,i,a,b)(x)
=
0.
$$

The proof defines

$$
W
=
\bigcap_{a,b:\operatorname{Fin} n}
\ker\bigl(\operatorname{CharId\_P}(E,\nu,a,b)\bigr),
$$

a complex submodule of $V$. It shows that $W$ is one of the submodules used in the definition of $\operatorname{cyc}(E,v)$. First, $v\in W$: for every $a,b$, `CharId_on_v` says precisely that $\operatorname{CharId\_P}(E,\nu,a,b)(v)=0$. Second, $W$ is stable under every $E(c,d)$: take $y\in W$ and fix $a,b$. By `CharId_P_commutator`,

$$
E(c,d)\bigl(\operatorname{CharId\_P}(E,\nu,a,b)(y)\bigr)
-
\operatorname{CharId\_P}(E,\nu,a,b)\bigl(E(c,d)(y)\bigr)
$$

equals

$$
\begin{cases}
\operatorname{CharId\_P}(E,\nu,c,b)(y), & d=a,\\
0, & d\ne a,
\end{cases}
-
\begin{cases}
\operatorname{CharId\_P}(E,\nu,a,d)(y), & b=c,\\
0, & b\ne c.
\end{cases}
$$

Since $y\in W$, all the `CharId_P` terms applied to $y$ vanish, and the first term also vanishes. Therefore

$$
\operatorname{CharId\_P}(E,\nu,a,b)(E(c,d)(y))=0
$$

for all $a,b$, so $E(c,d)(y)\in W$. Thus $W$ belongs to the defining family for $\operatorname{cyc}(E,v)$. Since $x\in \operatorname{cyc}(E,v)$, it lies in every such submodule, in particular in $W$. Hence $\operatorname{CharId\_P}(E,\nu,a,b)(x)=0$ for all $a,b$. Applying `CharId_P_apply` to each of these equalities gives exactly the displayed characteristic identity.
