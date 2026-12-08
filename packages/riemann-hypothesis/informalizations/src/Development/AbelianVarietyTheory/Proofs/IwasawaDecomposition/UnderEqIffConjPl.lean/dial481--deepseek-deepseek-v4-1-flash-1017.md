---
module: "src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/UnderEqIffConjPl.lean"
declarations: ["GlobalTheory.Mem.Chr.conjPl_iff_comap", "GlobalTheory.Mem.Chr.conjPl_iff_mem", "GlobalTheory.Mem.Chr.existsUnique_conjPl", "GlobalTheory.Mem.Chr.conjPl_main"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f8b8dc723353c972196820679328735ebee753e779d27f55a2568860031cf430", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 4, "wrong": 0}
---

# Setting

The module is contained in the namespace `GlobalTheory.Mem.Chr`. It opens `NumberField`, `IsDedekindDomain`, `Formalism.BasicNotions`, `Formalism.FrobeniusOrbits`, `Neutral.B1`, `ReciprocityTheory.Neutral.Bridge.HCFR`, `Formalism.L2.Host`, and `GlobalTheory.Mem.Chr`. No new notation is introduced in the module. All five declarations are theorems; there are no new definitions, structures, classes, or instances.

For D1–D4 there is an implicit ambient type $L$, required to lie in `Type` (not an arbitrary universe), equipped with `Field` and `NumberField` instances. D4 additionally introduces an implicit type $F$, also required to lie in `Type`, with `Field` and `NumberField` instances, together with an algebra structure from $F$ to $L$. D5 is outside the section and explicitly quantifies all of its parameters; it is stated under `open Classical in`. In D5, the quantified types $F,L$ are also required to lie in `Type`.

In the prose below, for a height-one prime $v$ of $\mathcal O_L$, write $P_v$ for `v.asIdeal`, and write $v_L$ for `v.valuation L`. For a height-one prime $w$ of $\mathcal O_L$ and a subfield $F\subseteq L$, write $w|_F$ for `w.under (𝓞 F)`. The ring of integers of $L$ is denoted $\mathcal O_L$.

## D1. `GlobalTheory.Mem.Chr.conjPl_iff_comap`

Let $L$ be the ambient number field, let $c:L\to L$ be a ring automorphism, and let $v,v'$ be height-one primes of $\mathcal O_L$. The theorem states

$$
\operatorname{ConjPl}(c,v,v')
\iff
P_v = c_{\mathcal O}^{-1}(P_{v'}),
$$

where $c_{\mathcal O}:\mathcal O_L\to\mathcal O_L$ is `RingOfIntegers.mapRingEquiv c`. Equivalently, in the notation of the source, the right-hand side is `v.asIdeal = v'.asIdeal.comap (RingOfIntegers.mapRingEquiv c)`.

Proof. For the forward direction, assume $\operatorname{ConjPl}(c,v,v')$. To prove equality of ideals, take $x\in\mathcal O_L$. The defining valuation condition of `ConjPl` gives

$$
v'_L(c_{\mathcal O}(x))=v_L(x).
$$

Using the characterization of membership in a height-one prime by the associated valuation being less than $1$ (`HeightOneSpectrum.valuation_lt_one_iff_mem`), this is equivalent to

$$
x\in P_v \iff c_{\mathcal O}(x)\in P_{v'},
$$

which is precisely $x\in P_v\iff x\in c_{\mathcal O}^{-1}(P_{v'})$. Hence $P_v=c_{\mathcal O}^{-1}(P_{v'})$.

Conversely, assume $P_v=c_{\mathcal O}^{-1}(P_{v'})$. Applying `GlobalTheory.QNorm.valuation_of_eq_comap` with the automorphism $c$, the primes $v',v$, and the given ideal equality gives

$$
v_L(x)=v'_L(c(x))
$$

for every $x\in L$. This is exactly $\operatorname{ConjPl}(c,v,v')$. $\square$

## D2. `GlobalTheory.Mem.Chr.conjPl_iff_mem`

Let $c:L\to L$ be a ring automorphism and let $v,v'$ be height-one primes of $\mathcal O_L$. The theorem states

$$
\operatorname{ConjPl}(c,v,v')
\iff
\forall x,y\in\mathcal O_L,\quad
(y:L)=c(x:L)\ \Longrightarrow\ (x\in P_v\iff y\in P_{v'}).
$$

Here $x:L$ and $y:L$ denote the images of $x,y$ in $L$ under the embedding $\mathcal O_L\hookrightarrow L$.

Proof. Rewrite the left-hand side using D1, `conjPl_iff_comap`. Suppose first $P_v=c_{\mathcal O}^{-1}(P_{v'})$. Let $x,y\in\mathcal O_L$ with $y=c(x)$ in $L$. Since $c_{\mathcal O}$ is the induced map on rings of integers, ring-of-integers extensionality gives $y=c_{\mathcal O}(x)$ as elements of $\mathcal O_L$. Then

$$
x\in P_v
\iff c_{\mathcal O}(x)\in P_{v'}
\iff y\in P_{v'},
$$

using the preimage description of $P_v$.

Conversely, suppose the displayed membership condition holds for all $x,y$. To prove $P_v=c_{\mathcal O}^{-1}(P_{v'})$, take $x\in\mathcal O_L$. Applying the hypothesis with $y=c_{\mathcal O}(x)$ (for which the required equality in $L$ holds by definition) gives

$$
x\in P_v \iff c_{\mathcal O}(x)\in P_{v'},
$$

which is the desired ideal equality. $\square$

## D3. `GlobalTheory.Mem.Chr.existsUnique_conjPl`

Let $c:L\to L$ be a ring automorphism and let $v$ be a height-one prime of $\mathcal O_L$. The theorem states that there exists a unique height-one prime $v'$ of $\mathcal O_L$ such that

$$
\operatorname{ConjPl}(c,v,v').
$$

Proof. Let $e:\mathcal O_L\to\mathcal O_L$ be the ring automorphism induced by $c$. Take as candidate the prime $v'$ obtained by pulling $v$ back along $e^{-1}$, i.e. $v'=v.\mathrm{comap}(e^{-1})$, using surjectivity of $e^{-1}$. By D1, $\operatorname{ConjPl}(c,v,v')$ is equivalent to

$$
P_v=e^{-1}(P_{v'}).
$$

For this candidate, $P_{v'}=(e^{-1})^{-1}(P_v)=e(P_v)$, so $e^{-1}(P_{v'})=P_v$, proving existence.

For uniqueness, suppose $v'$ satisfies $\operatorname{ConjPl}(c,v,v')$. By D1,

$$
P_v=e^{-1}(P_{v'}).
$$

Applying $e$ to both sides gives $P_{v'}=e(P_v)$, so $v'$ is the same pullback of $v$ along $e^{-1}$. Extensionality of height-one primes then gives uniqueness. $\square$

## D4. `GlobalTheory.Mem.Chr.under_eq_iff_conjPl`

Let $F$ and $L$ be number fields with an algebra structure $F\to L$. Let $c:L\to L$ be an $F$-algebra automorphism, let

$$
\dim_F L=2,
$$

and assume $c\ne 1$. For height-one primes $w,w'$ of $\mathcal O_L$, the theorem states

$$
w'|_F=w|_F
\iff
\bigl(w'=w \ \text{or}\ \operatorname{ConjPl}(c.toRingEquiv,w,w')\bigr).
$$

Here $c.toRingEquiv$ is the underlying ring automorphism of $L$ obtained by forgetting the $F$-algebra structure on $c$.

Proof. From $\dim_F L=2$, the extension is quadratic, hence over number fields it is Galois. The Galois group has cardinal $2$, so every $F$-automorphism of $L$ is either $1$ or $c$. This is proved using `IsGalois.card_aut_eq_finrank` and `Nat.card_eq_two_iff'`; since $c\ne1$, the unique nontrivial automorphism must be $c$.

For the forward direction, assume $w'|_F=w|_F$. Then $w'$ and $w$ are primes of $\mathcal O_L$ lying over the same prime of $\mathcal O_F$. By `Ideal.exists_comap_galRestrict_eq`, there is an $F$-automorphism $\sigma$ of $L$ such that $w$ is the pullback of $w'$ along the induced map `galRestrict` on rings of integers. By the previous paragraph, either $\sigma=1$ or $\sigma=c$. If $\sigma=1$, the pullback relation gives $w=w'$, hence $w'=w$. If $\sigma=c$, use D2. For $x,y\in\mathcal O_L$ with $y=c(x)$ in $L$, ring-of-integers extensionality and the compatibility of `galRestrict` with the embedding into $L$ (`algebraMap_galRestrict_apply`) give $y=\operatorname{galRestrict}(c)(x)$. The pullback relation then yields

$$
x\in P_w \iff c(x)\in P_{w'} \iff y\in P_{w'}.
$$

Thus D2 gives $\operatorname{ConjPl}(c.toRingEquiv,w,w')$.

Conversely, if $w'=w$, then clearly $w'|_F=w|_F$. If $\operatorname{ConjPl}(c.toRingEquiv,w,w')$, then D2 says that for all $x,y\in\mathcal O_L$ with $y=c(x)$ in $L$, one has $x\in P_w\iff y\in P_{w'}$. Now take $a\in\mathcal O_F$ and put $x=y$ equal to the image of $a$ in $\mathcal O_L$. Since $c$ fixes $F$, the required equality $y=c(x)$ holds in $L$. Therefore

$$
a\in w|_F \iff a\in w'|_F,
$$

so $w'|_F=w|_F$. $\square$

## D5. `GlobalTheory.Mem.Chr.conjPl_main`

The theorem is a closed triple conjunction.

1. For every type $L$ in `Type` with field and number-field structures, every ring automorphism $c:L\to L$, and every height-one prime $v$ of $\mathcal O_L$, there exists a unique height-one prime $v'$ of $\mathcal O_L$ such that
   

$$
\operatorname{ConjPl}(c,v,v').
$$

2. For every `Ranks` $R$, every `Host R` $H$, and height-one primes $w,w'$ of $\mathcal O_{H.E}$,
   

$$
\operatorname{IsConjPl}(H,w,w')
   \iff
   \operatorname{ConjPl}(H.\mathrm{conj}.toRingEquiv,w,w').
$$

   Here $H.\mathrm{conj}$ is the automorphism of $H.E$ over $\mathbb Q$ attached to the host, and `.toRingEquiv` forgets its algebra structure.

3. For all types $F,L$ in `Type` with field and number-field structures, an algebra structure $F\to L$, and every $F$-algebra automorphism $c:L\to L$, if
   

$$
\dim_F L=2
   \quad\text{and}\quad
   c\ne1,
$$

   then for all height-one primes $w,w'$ of $\mathcal O_L$,
   

$$
w'|_F=w|_F
   \iff
   \bigl(w'=w \ \text{or}\ \operatorname{ConjPl}(c.toRingEquiv,w,w')\bigr).
$$

Proof. The three conjuncts are assembled from the preceding results in order. The first conjunct is exactly D3, with all parameters explicitly quantified. The second conjunct follows from D2 with $c=H.\mathrm{conj}.toRingEquiv$, $v=w$, and $v'=w'$: D2 identifies $\operatorname{ConjPl}$ with the elementwise membership condition, and that membership condition is precisely the definition of `IsConjPl H w w'`; taking the symmetric equivalence gives the stated equivalence. The third conjunct is exactly D4, again with all parameters explicitly quantified. $\square$
