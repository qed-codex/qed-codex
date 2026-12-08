---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsTrace.lean"
declarations: ["Formalism.UG.P.csTrace_trace_pos", "Formalism.UG.P.csTrace_trace_algebraMap_pos", "Formalism.UG.P.trace_form_positive"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5d14b7689b7087a4a8af17de2d25fd7bb1675b867719d2a883ee922e7f7230a6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

This module is a noncomputable section. It opens the namespace `NumberField` and places its declarations in the namespace `Formalism.UG.P`. There are no local notations or new definitions; the module contains only three theorems.

All type parameters appearing in the declarations are ordinary Lean types in `Type`, not universe-polymorphic: $F$, $E$, and the finite index type $n$. The symbols $\mathbb Q$, $\mathbb R$, and $\mathbb C$ denote the rationals, reals, and complex numbers. For a number field $K$, $\mathcal O_K$ denotes its ring of integers. The expression $\operatorname{Tr}_{K/\mathbb Q}(x)$ denotes `Algebra.trace ℚ K x`, the field trace from $K$ to $\mathbb Q$.

---

### D1. `Formalism.UG.P.csTrace_trace_pos`

Let $F$ be a type in `Type` equipped with a field structure, a number-field structure, and the assumption that $F$ is totally real. Let $b:F$ be explicit, and let $h_b$ be the explicit hypothesis

$$
h_b:\quad \forall \iota:F\to^+ \mathbb R,\; 0<\iota(b),
$$

where $F\to^+\mathbb R$ means a ring homomorphism from $F$ to $\mathbb R$. Equivalently, $b$ has positive image under every real embedding of $F$. Then the conclusion is

$$
0<\operatorname{Tr}_{F/\mathbb Q}(b).
$$

The type parameter $F$ is implicit; $b$ and $h_b$ are explicit.

Proof outline: The proof uses the standard identity

$$
\operatorname{alg}_{\mathbb Q,\mathbb C}\bigl(\operatorname{Tr}_{F/\mathbb Q}(b)\bigr)
=
\sum_{\sigma:F\to_{\mathbb Q}\mathbb C} \sigma(b),
$$

where the sum is over all $\mathbb Q$-algebra embeddings of $F$ into $\mathbb C$. For each such $\sigma$, total reality of $F$ implies that the underlying infinite place is real; hence there is a real embedding $\iota:F\to^+\mathbb R$ such that $\sigma(b)$ is the complexification of $\iota(b)$. The hypothesis $h_b$ gives $\iota(b)>0$, so the real part $(\sigma(b))_{\mathbb R}$ is positive. The set of embeddings $F\to_{\mathbb Q}\mathbb C$ is nonempty, for example by choosing an algebraic closure embedding. Taking real parts of the displayed identity and summing over the finite nonempty set of embeddings gives a positive sum. Since the left side is the complexification of the rational number $\operatorname{Tr}_{F/\mathbb Q}(b)$, its real part being positive implies $\operatorname{Tr}_{F/\mathbb Q}(b)>0$.

---

### D2. `Formalism.UG.P.csTrace_trace_algebraMap_pos`

Let $F$ and $E$ be types in `Type`. Assume that $F$ and $E$ are fields and number fields, that $E$ is an $F$-algebra, and that $F$ is totally real. Let $b:F$ be explicit, and let $h_b$ be the explicit hypothesis

$$
h_b:\quad \forall \iota:F\to^+ \mathbb R,\; 0<\iota(b).
$$

Then the conclusion is

$$
0<\operatorname{Tr}_{E/\mathbb Q}\bigl(\operatorname{alg}_{F,E}(b)\bigr).
$$

The type parameters $F$ and $E$ are implicit; $b$ and $h_b$ are explicit. No total reality assumption is made on $E$.

Proof outline: First the proof installs finite-dimensionality of $E$ over $F$, obtained from the number-field finiteness of $E$ and $F$. It then uses the trace transitivity formula for the tower $\mathbb Q\subseteq F\subseteq E$:

$$
\operatorname{Tr}_{E/\mathbb Q}(x)
=
\operatorname{Tr}_{F/\mathbb Q}\bigl(\operatorname{Tr}_{E/F}(x)\bigr).
$$

For $x=\operatorname{alg}_{F,E}(b)$, the formula for the trace of an algebra-map element gives

$$
\operatorname{Tr}_{E/F}\bigl(\operatorname{alg}_{F,E}(b)\bigr)
=
[E:F]\cdot b,
$$

where $[E:F]$ is the natural-number field degree. Therefore

$$
\operatorname{Tr}_{E/\mathbb Q}\bigl(\operatorname{alg}_{F,E}(b)\bigr)
=
[E:F]\cdot \operatorname{Tr}_{F/\mathbb Q}(b),
$$

with the natural scalar acting on the rational trace. The degree $[E:F]$ is positive, and D1 gives $\operatorname{Tr}_{F/\mathbb Q}(b)>0$. Hence the positive natural multiple is positive.

---

### D3. `Formalism.UG.P.trace_form_positive`

This theorem has no explicit parameters. Its statement is exactly

$$
\texttt{Formalism.UG.CS.TracePos}.
$$

Unfolded, this is the following assertion. For all types $F,E$ in `Type` with field structures, number-field structures, and an $F$-algebra structure on $E$, for every finite type $n$ with decidable equality, for every $F$-algebra homomorphism $\sigma:E\to E$, and for every matrix $J\in M_n(E)$, if $J$ is totally definite with respect to $\sigma$, meaning

$$
\texttt{Formalism.UG.IsTotDef}\ \sigma\ J,
$$

then there exists a nonzero element $c\in\mathcal O_F$ such that for every nonzero vector $x:n\to E$,

$$
0<
\operatorname{Tr}_{E/\mathbb Q}\left(
\operatorname{alg}_{F,E}(c)\,
\texttt{Formalism.UG.hform}(\sigma,J,x,x)
\right).
$$

Here $c$ is regarded in $F$ via the canonical map $\mathcal O_F\to F$, and the Hermitian form is the one denoted by `Formalism.UG.hform`.

Proof outline: The proof unfolds `Formalism.UG.CS.TracePos` and `Formalism.UG.IsTotDef`. From the hypothesis that $J$ is totally definite, it extracts two pieces of information: first, $F$ is totally real; second, for every real embedding $\iota:F\to^+\mathbb R$, the form is definite at $\iota$, in the sense of `Formalism.UG.IsDefiniteAt`. Thus for each real embedding, the form is either positive definite or negative definite on all nonzero vectors.

The proof chooses one real embedding $\iota_0$ of $F$. This is possible because $F$ is a number field and is totally real: choose a complex embedding of $F$, use total reality to identify its infinite place as real, and obtain the corresponding real embedding. From definiteness at $\iota_0$, it follows that for every nonzero $x:n\to E$, there is some $a\in F$ such that

$$
\operatorname{alg}_{F,E}(a)
=
\texttt{Formalism.UG.hform}(\sigma,J,x,x).
$$

The representative $a$ is unique because the map $F\to E$ is injective.

Next the proof establishes a sign-consistency lemma. If $x,y$ are nonzero vectors and $a,b\in F$ represent their form values, then for every real embedding $\iota:F\to^+\mathbb R$,

$$
0<\iota(a)\iota(b).
$$

Indeed, at the embedding $\iota$, definiteness is either positive or negative for all nonzero vectors simultaneously. In the positive case, the representatives of both form values have positive image; in the negative case, both have negative image. In either case their product is positive. Injectivity of $F\to E$ ensures the representatives are the ones named $a,b$.

The proof now splits into two cases.

First suppose there exists a nonzero vector $x_0:n\to E$. Choose $a_0\in F$ representing the form value at $x_0$. The sign-consistency lemma applied to $x_0,x_0$ shows $a_0\neq 0$. Since $F$ is the fraction field of $\mathcal O_F$, write

$$
a_0=\frac{p}{q}
$$

with $p\in\mathcal O_F$ and $q$ a nonzero divisor in $\mathcal O_F$. Let $q_F$ be the image of $q$ in $F$, so $q_F\neq 0$, and let

$$
c=pq\in\mathcal O_F.
$$

Then the image of $c$ in $F$ is

$$
c_F=a_0\,q_F^2.
$$

This is nonzero because $a_0\neq 0$ and $q_F\neq 0$. Thus $c\neq 0$.

Now let $x:n\to E$ be nonzero, and choose $a\in F$ representing its form value. The desired trace argument becomes

$$
\operatorname{Tr}_{E/\mathbb Q}\bigl(\operatorname{alg}_{F,E}(c_F\,a)\bigr).
$$

To apply D2, it suffices to show that every real embedding $\iota:F\to^+\mathbb R$ sends $c_F a$ to a positive real. Using $c_F=a_0q_F^2$,

$$
\iota(c_F a)
=
\iota(a_0)\iota(a)\iota(q_F)^2.
$$

The product $\iota(a_0)\iota(a)$ is positive by the sign-consistency lemma applied to $x_0$ and $x$. Also $\iota(q_F)\neq 0$ because $q_F\neq 0$ and $\iota$ is injective, so $\iota(q_F)^2>0$. Hence $\iota(c_F a)>0$. Applying D2 to $b=c_F a$ gives the required positivity of the trace.

Second suppose there is no nonzero vector $x:n\to E$. Then the condition “for every nonzero $x$” is vacuous. The proof chooses $c=1\in\mathcal O_F$, which is nonzero, and the required universal positivity statement holds vacuously. This completes the proof of `Formalism.UG.CS.TracePos`.
