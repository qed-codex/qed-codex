---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/GeneratorPowUpperVanishHolds.lean"
declarations: ["Formalism.REAL.generatorPowCovariance_holds", "Formalism.REAL.generatorTraceCentral_holds", "Formalism.REAL.generatorPowUpperVanish_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3f9b5db5027655507ba5f120f9a01252d42eaa5184d5c124ed7ae0faa1a2991f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, opens `Finset`, and is contained in a `noncomputable section`. It introduces no ambient variables, assumptions, structures, classes, instances, notations, or new definitions; it contains only the three theorems below. Each theorem is a closed proof of a proposition from the reference material. All finite sums are `Finset` sums. In the expanded statements, the carrier type $A$ in D1–D2 and the vector-space carrier $V$ in D3 are required to lie in `Type` (universe $0$), not in an arbitrary universe.

For a matrix-like family $E$, write $E_{ab}$ for $E(a,b)$. The reference definition `Formalism.REAL.epow` is the usual power of such a family with multiplication-composition convention, and `Formalism.REAL.etr E k` is $\sum_a \operatorname{epow}(E,k,a,a)$. The proposition `Formalism.REAL.GlRel E` means that for all $a,b,c,d$,

$$
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\begin{cases}
E_{ad} & \text{if } b=c,\\
0 & \text{otherwise}
\end{cases}
-
\begin{cases}
E_{cb} & \text{if } d=a,\\
0 & \text{otherwise.}
\end{cases}
$$

---

## D1. `Formalism.REAL.generatorPowCovariance_holds`

This theorem has no explicit arguments. It proves the proposition `Formalism.REAL.EpowCov`.

Expanded, it says: for every type $A$ in `Type` with `Ring A`, every natural number $n$, every family

$$
E:\operatorname{Fin} n\to \operatorname{Fin} n\to A
$$

satisfying `GlRel E`, every $k:\mathbb N$, and every $a,b,c,d:\operatorname{Fin} n$,

$$
E_{cd}\,\operatorname{epow}(E,k,a,b)
-
\operatorname{epow}(E,k,a,b)\,E_{cd}
=
\begin{cases}
\operatorname{epow}(E,k,c,b) & \text{if } d=a,\\
0 & \text{otherwise}
\end{cases}
-
\begin{cases}
\operatorname{epow}(E,k,a,d) & \text{if } b=c,\\
0 & \text{otherwise.}
\end{cases}
$$

Proof: the proof is by induction on $k$. For $k=0$, $\operatorname{epow}(E,0,a,b)$ is $1$ if $a=b$ and $0$ otherwise. The left-hand side is therefore $0$. The right-hand side is also $0$, because its two indicator terms are the same product of equality conditions; the proof checks this by cases on $d=a$ and $c=b$.

For the successor step, assume the statement for $k$. By the defining recurrence,

$$
\operatorname{epow}(E,k+1,a,b)
=
\sum_e \operatorname{epow}(E,k,a,e)E_{eb}.
$$

The proof expands the left-hand side as a sum over $e$ and writes each summand as

$$
\bigl(E_{cd}P_e-P_eE_{cd}\bigr)E_{eb}
+
P_e\bigl(E_{cd}E_{eb}-E_{eb}E_{cd}\bigr),
$$

where $P_e=\operatorname{epow}(E,k,a,e)$. It applies the induction hypothesis to $P_e$ with indices $(a,e,c,d)$, and applies `GlRel E` to the product $E_{cd}E_{eb}$. After summing over $e$, the terms involving $\operatorname{epow}(E,k,a,d)E_{cb}$ cancel. Finally, splitting into the cases $d=a$ and $b=c$, distributivity of finite sums and abelian-group normalization show that the remaining expression is exactly the desired right-hand side.

---

## D2. `Formalism.REAL.generatorTraceCentral_holds`

This theorem has no explicit arguments. It proves the proposition `Formalism.REAL.EtrCentral`.

Expanded, it says: for every type $A$ in `Type` with `Ring A`, every natural number $n$, every family

$$
E:\operatorname{Fin} n\to \operatorname{Fin} n\to A
$$

satisfying `GlRel E`, every $k:\mathbb N$, and every $c,d:\operatorname{Fin} n$,

$$
\operatorname{etr}(E,k)\,E_{cd}
=
E_{cd}\,\operatorname{etr}(E,k),
$$

where

$$
\operatorname{etr}(E,k)=\sum_a \operatorname{epow}(E,k,a,a).
$$

Proof: fix the data and invoke D1, `Formalism.REAL.generatorPowCovariance_holds`, for the same $A,n,E$, `GlRel E`, and $k$. For each $a$, D1 applied with indices $(a,a,c,d)$ gives

$$
E_{cd}\operatorname{epow}(E,k,a,a)
-
\operatorname{epow}(E,k,a,a)E_{cd}
=
\begin{cases}
\operatorname{epow}(E,k,c,a) & \text{if } d=a,\\
0 & \text{otherwise}
\end{cases}
-
\begin{cases}
\operatorname{epow}(E,k,a,d) & \text{if } a=c,\\
0 & \text{otherwise.}
\end{cases}
$$

The proof unfolds $\operatorname{etr}$, expands

$$
\operatorname{etr}(E,k)E_{cd}-E_{cd}\operatorname{etr}(E,k)
$$

as the sum over $a$ of the corresponding summands, and uses the displayed identity to replace each summand by the negative of the right-hand side above. Summing over $a$, the first indicator sum collapses to $\operatorname{epow}(E,k,c,d)$ using $a=d$, and the second also collapses to $\operatorname{epow}(E,k,c,d)$ using $a=c$. These two contributions cancel, so the total difference is $0$. Hence the two products are equal.

---

## D3. `Formalism.REAL.generatorPowUpperVanish_holds`

This theorem has no explicit arguments. It proves the proposition `Formalism.REAL.UpperKill`.

Expanded, it says: for every type $V$ in `Type` with `AddCommGroup V` and `Module ℂ V`, every natural number $n$, every family

$$
E:\operatorname{Fin} n\to \operatorname{Fin} n\to \operatorname{Module.End}_{\mathbb C} V
$$

satisfying `GlRel E`, every $\nu:\operatorname{Fin} n\to\mathbb C$, and every $v:V$, if `IsHW E ν v` holds, then for every $k:\mathbb N$ and every $a,b:\operatorname{Fin} n$ with $a<b$,

$$
\operatorname{epow}(E,k,a,b)(v)=0.
$$

Here `IsHW E ν v` means precisely

$$
(\forall a,\ E_{aa}v=\nu_a\cdot v)
\quad\text{and}\quad
(\forall a,b,\ a<b\Rightarrow E_{ab}v=0).
$$

Proof: the proof is by induction on $k$. For $k=0$, $\operatorname{epow}(E,0,a,b)$ is the identity endomorphism when $a=b$ and the zero endomorphism otherwise. Since $a<b$, we have $a\ne b$, so $\operatorname{epow}(E,0,a,b)(v)=0$.

For the successor step, assume the statement for $k$. For fixed $a<b$, the defining recurrence gives

$$
\operatorname{epow}(E,k+1,a,b)
=
\sum_c \operatorname{epow}(E,k,a,c)E_{cb}.
$$

Applying both sides to $v$, it suffices to show that each summand

$$
\operatorname{epow}(E,k,a,c)\bigl(E_{cb}v\bigr)
$$

is zero. The proof splits into the three comparisons of $c$ with $b$.

- If $c<b$, then `IsHW` gives $E_{cb}v=0$, so the summand is zero.
- If $c=b$, then `IsHW` gives $E_{bb}v=\nu_b\cdot v$. By linearity,
  

$$
\operatorname{epow}(E,k,a,b)(\nu_b\cdot v)
  =
  \nu_b\cdot \operatorname{epow}(E,k,a,b)(v),
$$

  and the induction hypothesis with $a<b$ makes this zero.
- If $b<c$, then $a<c$. Let $P=\operatorname{epow}(E,k,a,c)$ and $Q=\operatorname{epow}(E,k,a,b)$. D1 applied to $(a,c,c,b)$ gives
  

$$
E_{cb}P-PE_{cb}
  =
  \begin{cases}
  \operatorname{epow}(E,k,c,c) & \text{if } b=a,\\
  0 & \text{otherwise}
  \end{cases}
  -
  \begin{cases}
  \operatorname{epow}(E,k,a,b) & \text{if } c=c,\\
  0 & \text{otherwise.}
  \end{cases}
$$

  Since $a<b$, the first indicator is $0$, and the second is $Q$. Hence, as endomorphisms,
  

$$
PE_{cb}=E_{cb}P+Q.
$$

  Evaluating at $v$,
  

$$
P(E_{cb}v)=E_{cb}(Pv)+Qv.
$$

  The induction hypothesis for $a<c$ gives $Pv=0$, and the induction hypothesis for $a<b$ gives $Qv=0$. Thus this summand is also zero.

All summands vanish, so the finite sum is zero, proving the successor case.
