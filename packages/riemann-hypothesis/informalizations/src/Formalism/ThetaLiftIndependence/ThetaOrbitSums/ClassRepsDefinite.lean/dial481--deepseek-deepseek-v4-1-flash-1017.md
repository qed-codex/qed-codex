---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/ClassRepsDefinite.lean"
declarations: ["Formalism.ThetaLiftIndependence.DefiniteClassRepresentatives.isoSetoid", "Formalism.ThetaLiftIndependence.DefiniteClassRepresentatives.exists_reps", "Formalism.ThetaLiftIndependence.classRepsDefinite"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "33c64c4d60b16557babe5ee8deb23360cb5c90edec4b95e27fcce317af5dc19d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 3, "wrong": 1}
---

# Setting

The module is a `noncomputable section` in the outer namespace `Formalism.ThetaLiftIndependence`. The declarations D1–D4 live in the inner namespace `Formalism.ThetaLiftIndependence.DefiniteClassRepresentatives`; D5 is in the outer namespace. The module opens `Formalism.HermitianLatticesTheory` and `Formalism.ThetaLiftIndependence.LatticeLiftIndependence`; D5 also opens `Formalism.ThetaLiftIndependence.DefiniteClassRepresentatives`.

For D1–D4, the ambient types are universe-polymorphic $K$ and $V$ (not required to lie in `Type`). The assumptions are: $K$ is a field, a number field, and has a star-ring structure; $V$ is an additive commutative group and a module over both $K$ and the ring of integers $\mathcal O_K=\texttt{NumberField.RingOfIntegers }K$; and there is a scalar tower $\mathcal O_K\to K\to V$. No finite-dimensionality or lattice assumption is global. The parameter $h$ has type $V \to_{\star K} (V \to_K K)$: it is star-linear in the first variable and $K$-linear in the second. The module is noncomputable; D2 uses classical choice, and D5 uses classical logic.

Notation used below: $\operatorname{gmap} g N$ is the image of the $\mathcal O_K$-submodule $N$ under the $K$-linear automorphism $g$; $\operatorname{isom} h$ is the subgroup of $K$-linear automorphisms preserving $h$; $[N]$ denotes the class of $N$ under the setoid from D1 when $h$ is understood. The definitions `genus`, `IsClassReps`, `latWt`, `autL`, and `ClassRepsDefinite` are those from the reference material.

## D1. `Formalism.ThetaLiftIndependence.DefiniteClassRepresentatives.isoSetoid`

This is a definition. Its implicit parameters are the universe-polymorphic types $K,V$ with the instances listed in the Setting. Its explicit parameter is

$$
h:V \to_{\star K} (V \to_K K).
$$

It defines a `Setoid` on the type $\operatorname{Submodule}_{\mathcal O_K} V$ of $\mathcal O_K$-submodules of $V$. The underlying relation is

$$
N \sim M \quad\Longleftrightarrow\quad \exists g\in \operatorname{isom} h,\ \operatorname{gmap} g N = M.
$$

Thus two submodules are related exactly when one is carried to the other by an element of $\operatorname{isom} h$.

The equivalence proof is as follows.

- Reflexivity: use the identity automorphism $1$. It lies in $\operatorname{isom} h$, and `gmap_one` gives $\operatorname{gmap} 1 N=N$.
- Symmetry: if $N\sim M$ via $g\in\operatorname{isom} h$, then $M\sim N$ via $g^{-1}$. The inverse belongs to $\operatorname{isom} h$ by subgroup closure, and `gmap_inv_gmap` gives $\operatorname{gmap} g^{-1}(\operatorname{gmap} g N)=N$.
- Transitivity: if $N\sim M$ via $g$ and $M\sim P$ via $g'$, then $N\sim P$ via $g' * g$. The product lies in $\operatorname{isom} h$ by subgroup closure, and `gmap_mul` gives
  

$$
\operatorname{gmap}(g' * g)N
  =\operatorname{gmap}g'(\operatorname{gmap}g N)
  =\operatorname{gmap}g'M=P.
$$

## D2. `Formalism.ThetaLiftIndependence.DefiniteClassRepresentatives.pick`

This is a noncomputable definition using classical choice. Its implicit parameters are $K,V$ with the Setting instances. Its explicit parameters are:

$$
h:V \to_{\star K} (V \to_K K),\qquad
s_0:\operatorname{Finset}\bigl(\operatorname{Submodule}_{\mathcal O_K} V\bigr),\qquad
q:\operatorname{Quotient}(\operatorname{isoSetoid} h).
$$

It returns an $\mathcal O_K$-submodule of $V$, defined as follows. If there exists $N\in s_0$ whose quotient class $[N]$ equals $q$, then `pick h s₀ q` is a classical choice of such an $N$. If no such $N$ exists in $s_0$, then it returns the bottom submodule $\bot$ (the zero submodule).

## D3. `Formalism.ThetaLiftIndependence.DefiniteClassRepresentatives.pick_spec`

This theorem has implicit parameters $K,V$ with the Setting instances. Its explicit parameters are

$$
h:V \to_{\star K} (V \to_K K),\qquad
s_0:\operatorname{Finset}\bigl(\operatorname{Submodule}_{\mathcal O_K} V\bigr),
$$

and an implicit parameter $M:\operatorname{Submodule}_{\mathcal O_K} V$. It assumes

$$
hM:M\in s_0.
$$

The conclusion is the conjunction

$$
\operatorname{pick} h s_0 [M]\in s_0
$$

and

$$
\bigl[\operatorname{pick} h s_0 [M]\bigr]=[M].
$$

Here $[N]$ is the class of $N$ in the quotient by `isoSetoid h`.

Proof: the class $q=[M]$ certainly has a representative in $s_0$, namely $M$ itself, so the existential condition in the definition of `pick` is true. Hence the definition reduces to the classical choice of such a representative. Applying `Classical.choose_spec` to that choice gives both that the chosen submodule lies in $s_0$ and that its quotient class is $q=[M]$.

## D4. `Formalism.ThetaLiftIndependence.DefiniteClassRepresentatives.exists_reps`

This theorem has implicit parameters $K,V$ with the Setting instances. Its explicit parameters are

$$
h:V \to_{\star K} (V \to_K K),\qquad
L:\operatorname{Submodule}_{\mathcal O_K} V,\qquad
s_0:\operatorname{Finset}\bigl(\operatorname{Submodule}_{\mathcal O_K} V\bigr),
$$

together with two hypotheses:

$$
h_1:\forall M\in s_0,\ M\in \operatorname{genus} h L,
$$

and

$$
h_2:\forall M\in \operatorname{genus} h L,\ 
\exists N\in s_0,\ \exists g\in\operatorname{isom} h,\ 
\operatorname{gmap} g N=M.
$$

The conclusion is

$$
\exists s:\operatorname{Finset}\bigl(\operatorname{Submodule}_{\mathcal O_K} V\bigr),\ 
\operatorname{IsClassReps} h L s.
$$

Proof outline. Work classically. For submodules $A,B$, quotient soundness gives that if some $g\in\operatorname{isom} h$ satisfies $\operatorname{gmap} g A=B$, then $[A]=[B]$; quotient exactness gives the converse.

Define

$$
s=\{\operatorname{pick} h s_0 [N]\mid N\in s_0\},
$$

the image of $s_0$ under the map $N\mapsto \operatorname{pick} h s_0 [N]$.

First, every member of $s$ lies in $\operatorname{genus} h L$. Indeed, if $P=\operatorname{pick} h s_0[N]$ with $N\in s_0$, then D3 gives $P\in s_0$, and $h_1$ gives $P\in\operatorname{genus} h L$.

Second, every $M\in\operatorname{genus} h L$ is represented by some member of $s$. By $h_2$, choose $N\in s_0$ and $g\in\operatorname{isom} h$ with $\operatorname{gmap} g N=M$. Put $P=\operatorname{pick} h s_0[N]$. D3 gives $[P]=[N]$. By quotient exactness, choose $g'\in\operatorname{isom} h$ with $\operatorname{gmap} g' P=N$. Then $g*g'\in\operatorname{isom} h$, and `gmap_mul` gives

$$
\operatorname{gmap}(g*g')P
=\operatorname{gmap}g(\operatorname{gmap}g'P)
=\operatorname{gmap}gN=M.
$$

Also $P\in s$ by construction.

Third, the representative is unique. Suppose $P\in s$ and $g_1\in\operatorname{isom} h$ satisfy $\operatorname{gmap} g_1 P=M$. Write $P=\operatorname{pick} h s_0[N_1]$ with $N_1\in s_0$. Let $P_0$ be the representative from the previous paragraph, with automorphism $g*g'$ mapping $P_0$ to $M$. Then $(g*g')^{-1}*g_1\in\operatorname{isom} h$ maps $P$ to $P_0$: using `gmap_mul` and `gmap_inv_gmap`,

$$
\operatorname{gmap}\bigl((g*g')^{-1}*g_1\bigr)P
=\operatorname{gmap}((g*g')^{-1})M
=\operatorname{gmap}((g*g')^{-1})(\operatorname{gmap}(g*g')P_0)
=P_0.
$$

By quotient soundness, $[P]=[P_0]$. D3 gives $[P]=[N_1]$ and $[P_0]=[N]$. Hence $[N_1]=[N]$, so

$$
P=\operatorname{pick} h s_0[N_1]
=\operatorname{pick} h s_0[N]
=P_0.
$$

Thus the representative in $s$ is unique. Therefore $\operatorname{IsClassReps} h L s$, as required.

## D5. `Formalism.ThetaLiftIndependence.classRepsDefinite`

This is a closed theorem with no explicit parameters. Its conclusion is the proposition `ClassRepsDefinite` from the reference material. Unfolding that definition, the theorem states:

For every universe-polymorphic $K,V$ with instances

$$
[\operatorname{Field} K],\ [\operatorname{NumberField} K],\ [\operatorname{StarRing} K],\
[\operatorname{AddCommGroup} V],\ [\operatorname{Module} K V],\
[\operatorname{FiniteDimensional} K V],\
[\operatorname{Module} \mathcal O_K V],\
[\operatorname{IsScalarTower} \mathcal O_K K V],
$$

for every $h:V \to_{\star K}(V\to_K K)$ that is symmetric and satisfies

$$
\forall x\in V,\ x\ne 0\Longrightarrow
0<\operatorname{Algebra.trace}_{\mathbb Q}^{K}(h x x),
$$

and for every $\mathcal O_K$-submodule $L$ of $V$ that is a $K$-lattice,

$$
\operatorname{Submodule.IsLattice} K L,
$$

the following three assertions hold:

1. There exists a finite set $s$ of $\mathcal O_K$-submodules of $V$ such that
   

$$
\operatorname{IsClassReps} h L s.
$$

2. For every $M\in\operatorname{genus} h L$, there exists a positive natural number $n$ such that
   

$$
\operatorname{latWt} h M=(n:\mathbb C)^{-1}.
$$

3. There exists a positive natural number $D$ such that for every $M\in\operatorname{genus} h L$, there exists an integer $z$ with
   

$$
(D:\mathbb C)\operatorname{latWt} h M=(z:\mathbb C).
$$

Proof. Introduce arbitrary $K,V$, the instances, $h$, the symmetry hypothesis, the positivity hypothesis, $L$, and the lattice hypothesis. Work classically.

First prove a cardinality claim: for every $M\in\operatorname{genus} h L$,

$$
0<\operatorname{Nat.card}(\operatorname{autL} h M).
$$

Indeed, $M\in\operatorname{genus} h L$ includes the lattice condition on $M$. The reference theorem `final_autFinite` applied to $h$, the symmetry and positivity hypotheses, and $M$ gives that the set $\operatorname{autL} h M$ is finite. It is nonempty because the identity automorphism belongs to $\operatorname{isom} h$ and fixes $M$ by `gmap_one`. Hence its cardinality is positive.

Next apply the reference theorem `final_classSetFinite` to $h$, the symmetry and positivity hypotheses, $L$, and the lattice hypothesis. This gives a finite set $s_0$ of $\mathcal O_K$-submodules satisfying exactly the two hypotheses $h_1,h_2$ of D4: every member of $s_0$ lies in $\operatorname{genus} h L$, and every member of $\operatorname{genus} h L$ is obtained as $\operatorname{gmap} g N$ for some $N\in s_0$ and $g\in\operatorname{isom} h$. Applying D4 `exists_reps` yields a finite set $s$ with $\operatorname{IsClassReps} h L s$. This proves the first assertion.

For the second assertion, let $M\in\operatorname{genus} h L$ and set

$$
n=\operatorname{Nat.card}(\operatorname{autL} h M).
$$

The cardinality claim gives $0<n$. By the definition of `latWt`,

$$
\operatorname{latWt} h M=((n:\mathbb N):\mathbb C)^{-1}.
$$

This proves the second assertion.

For the third assertion, set

$$
D=\prod_{N\in s}\operatorname{Nat.card}(\operatorname{autL} h N).
$$

For each $N\in s$, the first component of $\operatorname{IsClassReps} h L s$ gives $N\in\operatorname{genus} h L$, so the cardinality claim gives $\operatorname{Nat.card}(\operatorname{autL} h N)>0$. Hence $D>0$.

Now take $M\in\operatorname{genus} h L$. By the second component of $\operatorname{IsClassReps} h L s$, choose $N\in s$ and $g\in\operatorname{isom} h$ with

$$
\operatorname{gmap} g N=M.
$$

The reference theorem `latWt_gmap` gives

$$
\operatorname{latWt} h M=\operatorname{latWt} h N.
$$

Let

$$
z=\prod_{N'\in s\setminus\{N\}}\operatorname{Nat.card}(\operatorname{autL} h N')\in\mathbb N\subseteq\mathbb Z.
$$

The product $D$ factors as

$$
D=\operatorname{Nat.card}(\operatorname{autL} h N)\cdot
\prod_{N'\in s\setminus\{N\}}\operatorname{Nat.card}(\operatorname{autL} h N').
$$

Since the first factor is nonzero, in $\mathbb C$,

$$
(D:\mathbb C)\operatorname{latWt} h M
=(D:\mathbb C)\operatorname{latWt} h N
=\left(\operatorname{Nat.card}(\operatorname{autL} h N)\cdot z\right)
  \left(\operatorname{Nat.card}(\operatorname{autL} h N)\right)^{-1}
=z.
$$

Thus

$$
(D:\mathbb C)\operatorname{latWt} h M=(z:\mathbb C).
$$

This proves the third assertion and completes the proof of `ClassRepsDefinite`.
