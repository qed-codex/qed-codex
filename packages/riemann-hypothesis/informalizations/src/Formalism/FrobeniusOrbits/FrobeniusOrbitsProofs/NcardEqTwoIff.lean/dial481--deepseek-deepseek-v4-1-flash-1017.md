---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/NcardEqTwoIff.lean"
declarations: ["Formalism.FrobeniusOrbits.Eta.cases", "Formalism.FrobeniusOrbits.Eta.card_gal", "Formalism.FrobeniusOrbits.Eta.isGaloisGroup", "Formalism.FrobeniusOrbits.Eta.split_or_inert", "Formalism.FrobeniusOrbits.Eta.ncard_eq_two_iff", "Formalism.FrobeniusOrbits.Eta.cQ", "Formalism.FrobeniusOrbits.Eta.galE_cQ", "Formalism.FrobeniusOrbits.hostEta"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "eb155ed2a8faeaf222eaf3d7649ecb1c2a648d0dcc1605b633a86d543185c6e4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

# Setting

The module is a noncomputable section. It works inside the namespace `Formalism.FrobeniusOrbits`, with a subnamespace `Eta`. It opens `NumberField`, `IntermediateField`, `Ideal`, opens the `Pointwise` scope, and opens `Formalism.TwoAdicCyclotomicDecomposition`.

In the CM section, the ambient object is a type $K$ in Lean’s `Type` (not a universe variable), with instances making $K$ a field, a number field, and a CM field. The local notation $K^+$ denotes the maximal real subfield of $K$. The ring of integers of $K$ is written $\mathcal O_K$.

In the Host section, the ambient variables are natural numbers $e,q,d$, a type $L$ in Lean’s `Type` with field and number-field instances, and elements $\zeta,a,b:L$. These are implicit in the declarations that follow.

Throughout, I use $\mathcal O_K$ for the ring of integers, $K^+$ for the maximal real subfield, and $\operatorname{hostE}(\zeta,a,b)$, $\operatorname{hostF}(\zeta,a,b)$, $\operatorname{galE}$, $\operatorname{cc}$, $\operatorname{etaF}$ for the corresponding declarations from the reference material.

---

## D1. `Formalism.FrobeniusOrbits.Eta.cases`

Let $K$ be a field, a number field, and a CM field. Let $K^+$ be its maximal real subfield. For every $K^+$-algebra automorphism

$$
g : K \simeq_{K^+} K,
$$

one has

$$
g = 1 \quad\text{or}\quad g = \operatorname{IsCMField.complexConj}(K).
$$

Proof: The proof is classical and by contradiction. Assume $g\neq 1$ and $g\neq \operatorname{IsCMField.complexConj}(K)$. Since $K/K^+$ is a quadratic Galois extension, `IsGalois.card_aut_eq_finrank` together with `Algebra.IsQuadraticExtension.finrank_eq_two` gives

$$
\operatorname{Nat.card}(K\simeq_{K^+}K)=2.
$$

After replacing `Nat.card` by the cardinality of the finite type, the three elements $1$, $\operatorname{IsCMField.complexConj}(K)$, and $g$ are pairwise distinct: the first two differ by `IsCMField.complexConj_ne_one`, and the other inequalities are the negations of the assumed equalities. Hence the finite set consisting of these three elements has cardinal $3$. But it is a finite subset of a type of cardinal $2$, so its cardinal is at most $2$, a contradiction.

---

## D2. `Formalism.FrobeniusOrbits.Eta.card_gal`

Let $K$ be a field, a number field, and a CM field, and let $K^+$ be its maximal real subfield. Then

$$
\operatorname{Nat.card}(K \simeq_{K^+} K) = 2.
$$

Proof: Rewrite the cardinality of the automorphism group as the field degree using `IsGalois.card_aut_eq_finrank`. Then the degree $[K:K^+]$ is $2$ by `Algebra.IsQuadraticExtension.finrank_eq_two`.

---

## D3. `Formalism.FrobeniusOrbits.Eta.isGaloisGroup`

Let $K$ be a field, a number field, and a CM field, with maximal real subfield $K^+$. There is an instance

$$
\operatorname{IsGaloisGroup}(K \simeq_{K^+} K)\;(\mathcal O_{K^+})\;(\mathcal O_K).
$$

Equivalently, the ring-of-integers extension $\mathcal O_{K^+}\to \mathcal O_K$ is Galois with automorphism group $K\simeq_{K^+}K$.

Proof: This is obtained by applying `IsGaloisGroup.of_isFractionRing` to the pair of fraction fields $K^+\subseteq K$.

---

## D4. `Formalism.FrobeniusOrbits.Eta.split_or_inert`

Let $K$ be a field, a number field, and a CM field, with maximal real subfield $K^+$. Assume

$$
\operatorname{hunr}: \quad \forall P:\operatorname{Ideal}(\mathcal O_K),\ 
P\text{ prime} \to P\neq \bot \to
\neg\ \forall x:\mathcal O_K,\ \operatorname{IsCMField.complexConj}(K)\bullet x - x\in P.
$$

That is, complex conjugation is not in the inertia group of any nonzero prime ideal of $\mathcal O_K$.

Let $\mathfrak p$ be a prime ideal of $\mathcal O_{K^+}$, with an instance that $\mathfrak p$ is prime, and assume $h_{\mathfrak p}:\mathfrak p\neq \bot$. Then

$$
\bigl(\operatorname{primesOver}\mathfrak p\,(\mathcal O_K)\bigr).\operatorname{ncard}=2
$$

or

$$
\bigl(\operatorname{primesOver}\mathfrak p\,(\mathcal O_K)\bigr).\operatorname{ncard}=1
\quad\text{and}\quad
\mathfrak p.\operatorname{inertiaDegIn}(\mathcal O_K)=2.
$$

Proof: Since $\mathfrak p$ is prime and nonzero, it is maximal. Choose a prime ideal $P$ of $\mathcal O_K$ lying over $\mathfrak p$; such a prime exists by the usual lying-over result for integral extensions. The hypothesis $h_{\mathfrak p}$ implies $P\neq \bot$.

One first shows that the inertia subgroup of $P$ in $K\simeq_{K^+}K$ is trivial. If $g$ is in the inertia subgroup, then $g\bullet x-x\in P$ for every $x\in\mathcal O_K$. By D1, $g=1$ or $g=\operatorname{IsCMField.complexConj}(K)$. The second case contradicts `hunr` applied to $P$. Hence the inertia subgroup is trivial.

Now use the formula `Ideal.ncard_primesOver_mul_card_inertia_mul_finrank`. After substituting the trivial inertia subgroup, D2, and the equality `Ideal.inertiaDegIn_eq_inertiaDeg`, this formula reduces to

$$
n\cdot f = 2,
$$

where $n=(\operatorname{primesOver}\mathfrak p\,(\mathcal O_K)).\operatorname{ncard}$ and $f$ is the inertia degree of $P$ over $\mathcal O_{K^+}$. Since the inertia degree is positive, $n\le 2$. If $n=2$, the first alternative holds. If $n=1$, then $f=2$, giving the second alternative. The case $n=0$ is impossible.

---

## D5. `Formalism.FrobeniusOrbits.Eta.ncard_eq_two_iff`

Let $K$ be a field, a number field, and a CM field, with maximal real subfield $K^+$. Assume the same hypothesis `hunr` as in D4:

$$
\forall P:\operatorname{Ideal}(\mathcal O_K),\ 
P\text{ prime} \to P\neq \bot \to
\neg\ \forall x:\mathcal O_K,\ \operatorname{IsCMField.complexConj}(K)\bullet x - x\in P.
$$

Let $P$ be a prime ideal of $\mathcal O_K$, with an instance that $P$ is prime, and assume $h_{P0}:P\neq \bot$. Then

$$
\bigl(\operatorname{primesOver}(P.\operatorname{under}(\mathcal O_{K^+}))\,(\mathcal O_K)\bigr).\operatorname{ncard}=2
$$

if and only if

$$
\operatorname{IsCMField.complexConj}(K)\bullet P \neq P.
$$

Proof: Let $\mathfrak p=P.\operatorname{under}(\mathcal O_{K^+})$. Use the formula `Ideal.ncard_primesOver_mul_ramificationIdxIn_mul_inertiaDegIn` for the extension $\mathcal O_{K^+}\subseteq \mathcal O_K$, together with `Ideal.card_stabilizer_eq` and D2. This gives

$$
n\cdot \operatorname{Nat.card}\bigl(\operatorname{MulAction.stabilizer}(K\simeq_{K^+}K)\ P\bigr)=2,
$$

where $n=(\operatorname{primesOver}\mathfrak p\,(\mathcal O_K)).\operatorname{ncard}$.

Also, for any $g:K\simeq_{K^+}K$, one has

$$
g\in \operatorname{MulAction.stabilizer}(K\simeq_{K^+}K)\ P
\quad\longleftrightarrow\quad
g\bullet P=P.
$$

If $n=2$, then the stabilizer has cardinal $1$. If complex conjugation fixed $P$, then it would belong to the stabilizer. Since complex conjugation is not the identity by `IsCMField.complexConj_ne_one`, the stabilizer would have more than one element, contradiction. Hence complex conjugation sends $P$ to a different ideal.

Conversely, suppose complex conjugation sends $P$ to a different ideal. If $g$ belongs to the stabilizer of $P$, then by D1 either $g=1$ or $g=\operatorname{IsCMField.complexConj}(K)$. The second case would imply that complex conjugation fixes $P$, contrary to the assumption. Thus the stabilizer is trivial, so its cardinal is $1$. The equation $n\cdot 1=2$ gives $n=2$.

---

## D6. `Formalism.FrobeniusOrbits.Eta.cQ`

Let $e,q,d:\mathbb N$, let $L$ be a field and a number field, and let $\zeta,a,b:L$. These parameters are implicit. The definition takes as explicit parameters

$$
hqd : \operatorname{HypOdd}(q,d),
\qquad
h : \operatorname{IsLayer}(e+2,q,d,\zeta,a,b).
$$

Using $hqd$ and $h$, it first supplies the instance that the field $\operatorname{hostE}(\zeta,a,b)$ is a CM field, via `isCMField_hostE`. It then defines

$$
\operatorname{cQ}(hqd,h) : \operatorname{hostE}(\zeta,a,b)\simeq_{\mathbb Q}\operatorname{hostE}(\zeta,a,b)
$$

to be the complex conjugation automorphism of the CM field $\operatorname{hostE}(\zeta,a,b)$, restricted from scalars in its maximal real subfield to scalars in $\mathbb Q$. The definition is noncomputable.

---

## D7. `Formalism.FrobeniusOrbits.Eta.galE_cQ`

Let $e,q,d:\mathbb N$, let $L$ be a field and a number field, and let $\zeta,a,b:L$. These parameters are implicit. Let

$$
hqd:\operatorname{HypOdd}(q,d),
\qquad
h:\operatorname{IsLayer}(e+2,q,d,\zeta,a,b).
$$

Then

$$
\operatorname{galE}(e,\zeta,a,b)\bigl(\operatorname{cQ}(hqd,h)\bigr)
=
\operatorname{cc}(e).
$$

Proof: Write $K=\operatorname{hostE}(\zeta,a,b)$. Use `isCMField_hostE` to make $K$ a CM field. From `hostGalois`, obtain that the map $\operatorname{galE}$ is multiplicative and bijective. Since $\operatorname{cc}(e)$ lies in the target, bijectivity gives an automorphism $\sigma_0$ with

$$
\operatorname{galE}(e,\zeta,a,b)(\sigma_0)=\operatorname{cc}(e).
$$

Using `hostReal_at`, the maximal real subfield $\operatorname{hostF}(\zeta,a,b)$ is the fixed field of automorphisms whose image under $\operatorname{galE}$ is $\operatorname{cc}(e)$. Hence $\sigma_0$ fixes $\operatorname{hostF}$, and therefore can be regarded as an automorphism of $K$ over $\operatorname{hostF}$.

Apply D1 to this automorphism. It is either the identity or the complex conjugation of $K$ over its maximal real subfield. If it were the identity, then $\sigma_0=1$, so $\operatorname{galE}(\sigma_0)=1$, contradicting $\operatorname{galE}(\sigma_0)=\operatorname{cc}(e)$, since $\operatorname{cc}(e)\neq 1$. Therefore it is complex conjugation, i.e. $\sigma_0=\operatorname{cQ}(hqd,h)$. Hence

$$
\operatorname{galE}(e,\zeta,a,b)(\operatorname{cQ}(hqd,h))=\operatorname{cc}(e).
$$

---

## D8. `Formalism.FrobeniusOrbits.hostEta`

This theorem has no explicit parameters and proves the proposition

$$
\operatorname{HostEta}.
$$

Proof: The proof establishes the three conjuncts of `HostEta`. Introduce arbitrary $e,q,d:\mathbb N$, $hH:\operatorname{HostHyp}(q,d)$, a field and number field $L$, elements $\zeta,a,b:L$, and $hL:\operatorname{IsLayer}(e+2,q,d,\zeta,a,b)$. Let

$$
hqd:=\operatorname{HostHyp.toHypOdd}(hH).
$$

Set $K=\operatorname{hostE}(\zeta,a,b)$. Use `isCMField_hostE` to make $K$ a CM field. From `hostGalois`, obtain that $\operatorname{galE}$ is multiplicative and bijective. Let $c=\operatorname{cQ}(hqd,hL)$; by D7,

$$
\operatorname{galE}(c)=\operatorname{cc}(e).
$$

First, define the unramifiedness hypothesis `hunr` for $K$: for every nonzero prime ideal $P$ of $\mathcal O_K$, complex conjugation is not in the inertia group of $P$. This follows from `hostUnramEF` applied to $c$ and the equality $\operatorname{galE}(c)=\operatorname{cc}(e)$. Also, for any ideal $P$, membership of $c$ in the stabilizer of $P$ is equivalent to complex conjugation sending $P$ to itself. Finally, if $p$ is prime and $P$ lies over $(p)$, then $P\neq \bot$, because $(p)\neq \bot$ and lying over preserves nonzero ideals.

For the first conjunct, let $\mathfrak p$ be a nonzero prime ideal of $\mathcal O_{\operatorname{hostF}(\zeta,a,b)}$. Apply D4 to $K=\operatorname{hostE}(\zeta,a,b)$ and the hypothesis `hunr`. This gives either two primes over $\mathfrak p$, or one prime over $\mathfrak p$ with inertia degree $2$. This is exactly the first part of `HostEta`.

For the second conjunct, let $p$ be prime with $p\neq 2$, $p\neq q$, $p\neq d$. Let $P$ be a prime ideal of $\mathcal O_K$ lying over $(p)$, and let $\sigma:K\simeq_{\mathbb Q}K$ satisfy that $\sigma$ is an arithmetic Frobenius at $P$. Use `hostFrob_of hostGalois hostGalSpec` to obtain the corresponding `HostFrob` statement. Apply D5 to $K$ with `hunr` and to the nonzero ideal $P$. This gives

$$
\bigl(\operatorname{primesOver}(P.\operatorname{under}(\mathcal O_{\operatorname{hostF}}))\,(\mathcal O_K)\bigr).\operatorname{ncard}=2
$$

if and only if complex conjugation does not fix $P$.

Since $\operatorname{etaF}$ is $1$ when the number of primes over the contraction is $2$, and is $-1$ otherwise, the above equivalence yields

$$
\operatorname{etaF}\bigl(\zeta,a,b,\ P.\operatorname{comap}(\mathcal O_{\operatorname{hostF}}\to\mathcal O_K)\bigr)=-1
$$

if and only if $c$ belongs to the stabilizer of $P$.

It remains to compare this with the condition $\operatorname{galE}(\sigma)=\operatorname{cc}(e)$.

If $c$ belongs to the stabilizer of $P$, apply `Decomp.stab_eq_inertia_mul` to $\sigma$ and $c$. This gives $\sigma=\rho\,c^k$, where $\rho$ lies in the inertia group of $P$. The `HostFrob` statement from `hostFrob_of` says that the only automorphism fixing $P$ modulo $P$ pointwise is the identity, so $\rho=1$. Hence $\sigma=c^k$. Applying $\operatorname{galE}$ and using multiplicativity plus $\operatorname{galE}(c)=\operatorname{cc}(e)$, one obtains

$$
\operatorname{galE}(\sigma)^k=\operatorname{cc}(e).
$$

Write $\operatorname{galE}(\sigma)=((s_1,s_2),h)$ in $\mathbb Z^\times\times\mathbb Z^\times\times \operatorname{HGrp}(e)$. The equality of $k$-th powers forces $s_1^k=-1$ and $s_2^k=-1$. Since the only units of $\mathbb Z$ are $\pm1$, this forces $s_1=s_2=-1$ and also shows that $k$ is odd. The equality for the $\operatorname{HGrp}(e)$-component gives $h^k=1$. The order of $h$ divides the cardinality $2^{e+1}$ of the ambient unit group, so its order is a power of $2$. Since $k$ is odd, this power must be $1$; hence $h=1$. Therefore

$$
\operatorname{galE}(\sigma)=((-1,-1),1)=\operatorname{cc}(e).
$$

Conversely, if $\operatorname{galE}(\sigma)=\operatorname{cc}(e)$, then by D7 this equals $\operatorname{galE}(c)$. Bijectivity of $\operatorname{galE}$ gives $\sigma=c$. Since $\sigma$ is an arithmetic Frobenius at $P$, it belongs to the stabilizer of $P$; hence $c$ belongs to the stabilizer of $P$. This proves the desired equivalence, and therefore the second conjunct of `HostEta`.

For the third conjunct, let $p$ be prime and assume $p=2$, or $p=q$, or $p=d$ with $2\le e$. Let $P$ be a prime ideal of $\mathcal O_K$ lying over $(p)$. Apply `hostDecompConj` to $c$, using $\operatorname{galE}(c)=\operatorname{cc}(e)$ and the assumed condition on $p$. This gives that $c$ is not in the stabilizer of $P$. Since $c$ is in the stabilizer exactly when complex conjugation fixes $P$, complex conjugation does not fix $P$. By D5, the number of primes over the contraction of $P$ is then $2$. Therefore

$$
\operatorname{etaF}\bigl(\zeta,a,b,\ P.\operatorname{comap}(\mathcal O_{\operatorname{hostF}}\to\mathcal O_K)\bigr)=1.
$$

This proves the third conjunct of `HostEta`.
