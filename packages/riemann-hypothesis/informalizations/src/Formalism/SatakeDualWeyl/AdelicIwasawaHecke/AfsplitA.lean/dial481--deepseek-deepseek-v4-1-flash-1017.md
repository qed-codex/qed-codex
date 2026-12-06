---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/AfsplitA.lean"
declarations: ["Formalism.UG.P.afsplit_add_apply", "Formalism.UG.P.afsplit_mul_apply", "Formalism.UG.P.afsplit_sub_apply", "Formalism.UG.P.afsplit_one_apply", "Formalism.UG.P.afsplit_zero_apply", "Formalism.UG.P.afsplit_smul_apply", "Formalism.UG.P.afsplitF", "Formalism.UG.P.afsplitF_self", "Formalism.UG.P.afsplitF_ne", "Formalism.UG.P.afsplitI", "Formalism.UG.P.afsplitI_self", "Formalism.UG.P.afsplitI_ne", "Formalism.UG.P.afsplitI_mul", "Formalism.UG.P.afsplitI_eval", "Formalism.UG.P.afsplitI_mem_intAd"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f371a503e0eaab9dbba6274799433f8eaaa29fac912b6ba6bc407bf388186071", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 0, "verified": 15, "wrong": 0}
---

# Setting

Let $F$ be a field and a number field. In this module $F$ is an ordinary type in `Type` (universe $0$), not a universe-polymorphic type. Let $\mathcal O_F$ denote the ring of integers of $F$, and let

$$
H=\operatorname{HeightOneSpectrum}(\mathcal O_F)
$$

be the type of height-one spectra of $\mathcal O_F$. For $v\in H$, write

$$
F_v=v.\mathrm{adicCompletion}(F)
$$

for the completion of $F$ at $v$, and write

$$
\mathcal O_v=v.\mathrm{adicCompletionIntegers}(F)
$$

for the corresponding subring of adic integers in $F_v$.

Throughout, $\mathbb A$ denotes the finite adele ring

$$
\mathbb A=\operatorname{FiniteAdeleRing}(\mathcal O_F,F).
$$

For $a\in \mathbb A$ and $v\in H$, $a_v$ denotes the $v$-coordinate of $a$, an element of $F_v$. Ring operations on $\mathbb A$ are coordinatewise, inherited from the dependent product over $H$, subject to the finite-adele almost-integrality condition. The module is inside a noncomputable section; in particular, the two definitions below are noncomputable. The declarations live in the namespace `Formalism.UG.P`, with `Formalism.UG` opened.

The type $H$, the completions $F_v$, their subrings $\mathcal O_v$, the finite adele ring $\mathbb A$, and the subring `Formalism.UG.intAd F` all occur as ordinary types in these statements.

---

## D1. `Formalism.UG.P.afsplit_add_apply`

For every $a,b\in\mathbb A$ and every $w\in H$,

$$
(a+b)_w=a_w+b_w.
$$

Thus addition in the finite adele ring is computed coordinatewise. The proof is by reflexivity: the ring structure on $\mathbb A$ is defined so that this equality holds definitionally.

---

## D2. `Formalism.UG.P.afsplit_mul_apply`

For every $a,b\in\mathbb A$ and every $w\in H$,

$$
(ab)_w=a_w b_w.
$$

Thus multiplication in the finite adele ring is computed coordinatewise. The proof is by reflexivity.

---

## D3. `Formalism.UG.P.afsplit_sub_apply`

For every $a,b\in\mathbb A$ and every $w\in H$,

$$
(a-b)_w=a_w-b_w.
$$

Subtraction in the finite adele ring is computed coordinatewise. The proof is by reflexivity.

---

## D4. `Formalism.UG.P.afsplit_one_apply`

For every $w\in H$,

$$
(1_{\mathbb A})_w=1_{F_w}.
$$

The multiplicative identity of the finite adele ring has identity in every coordinate. The proof is by reflexivity.

---

## D5. `Formalism.UG.P.afsplit_zero_apply`

For every $w\in H$,

$$
(0_{\mathbb A})_w=0_{F_w}.
$$

The zero of the finite adele ring has zero in every coordinate. The proof is by reflexivity.

---

## D6. `Formalism.UG.P.afsplit_smul_apply`

For every scalar $c\in F$, every $a\in\mathbb A$, and every $w\in H$,

$$
(c\cdot a)_w=c\cdot a_w.
$$

Here the left scalar multiplication is the $F$-algebra action on $\mathbb A$, and the right scalar multiplication is the $F$-algebra action on $F_w$. The proof rewrites scalar multiplication in $\mathbb A$ as multiplication by the algebra-map image of $c$, applies the coordinate multiplication formula D2, rewrites scalar multiplication in $F_w$ as multiplication by the algebra-map image of $c$, and observes that the two coordinate algebra maps agree definitionally. Thus the proof uses D2 and the definition of scalar multiplication.

---

## D7. `Formalism.UG.P.afsplitF`

For each $v\in H$ and each $x\in F_v$, the definition produces an element

$$
\operatorname{afsplitF}(v,x)\in\mathbb A
$$

whose underlying dependent function is the singleton function at $v$ with value $x$. Explicitly, for every $w\in H$,

$$
\operatorname{afsplitF}(v,x)_w=
\begin{cases}
x,& w=v,\\
0,& w\neq v.
\end{cases}
$$

The parameters $v$ and $x$ are explicit; $F$ is implicit. To show this is a finite adele, the definition checks the almost-integrality condition. The complement of the singleton $\{v\}$ is cofinite, and on that complement the coordinate is zero; since zero belongs to every adic integer ring $\mathcal O_w$, the finite-adele condition holds. The definition uses classical logic and is noncomputable.

---

## D8. `Formalism.UG.P.afsplitF_self`

For every $v\in H$ and $x\in F_v$,

$$
\operatorname{afsplitF}(v,x)_v=x.
$$

The proof uses the singleton-function evaluation lemma `Pi.single_eq_same`: the singleton function at $v$ evaluated at $v$ is its assigned value.

---

## D9. `Formalism.UG.P.afsplitF_ne`

For every $v,w\in H$, every hypothesis $w\neq v$, and every $x\in F_v$,

$$
\operatorname{afsplitF}(v,x)_w=0.
$$

The proof uses the singleton-function evaluation lemma `Pi.single_eq_of_ne`: a singleton function at $v$ evaluated at a different index $w\neq v$ is zero.

---

## D10. `Formalism.UG.P.afsplitI`

For each $v\in H$, the definition gives an $F$-linear map

$$
\operatorname{afsplitI}_v\colon F_v\longrightarrow \mathbb A
$$

whose value at $x\in F_v$ is $\operatorname{afsplitF}(v,x)$. The parameter $v$ is explicit; $F$ is implicit. The map is defined by supplying the function $x\mapsto \operatorname{afsplitF}(v,x)$ and proving additivity and $F$-scalar homogeneity.

For additivity, take $x,y\in F_v$ and compare coordinates at an arbitrary $w\in H$. If $w=v$, both sides have coordinate $x+y$, using D1 and D8. If $w\neq v$, both sides have coordinate $0$, using D1 and D9. For scalar homogeneity, take $c\in F$ and $x\in F_v$. If $w=v$, both sides have coordinate $c\cdot x$, using D6 and D8. If $w\neq v$, both sides have coordinate $0$, using D6 and D9 together with the fact that scalar multiplication of zero is zero. This definition is noncomputable.

---

## D11. `Formalism.UG.P.afsplitI_self`

For every $v\in H$ and $x\in F_v$,

$$
(\operatorname{afsplitI}_v(x))_v=x.
$$

The proof is exactly D8.

---

## D12. `Formalism.UG.P.afsplitI_ne`

For every $v,w\in H$, every hypothesis $w\neq v$, and every $x\in F_v$,

$$
(\operatorname{afsplitI}_v(x))_w=0.
$$

The proof is exactly D9.

---

## D13. `Formalism.UG.P.afsplitI_mul`

For every $v\in H$ and $x,y\in F_v$,

$$
\operatorname{afsplitI}_v(xy)
=
\operatorname{afsplitI}_v(x)\operatorname{afsplitI}_v(y).
$$

Thus $\operatorname{afsplitI}_v$ preserves multiplication, where the multiplication on the left is in $F_v$ and the multiplication on the right is in $\mathbb A$. The proof compares coordinates. If $w=v$, both sides have coordinate $xy$, using D2 and D11. If $w\neq v$, both sides have coordinate $0$, using D2 and D12.

---

## D14. `Formalism.UG.P.afsplitI_eval`

For every $v\in H$ and every $a\in\mathbb A$,

$$
\operatorname{afsplitI}_v(a_v)
=
\operatorname{afsplitI}_v(1)\cdot a,
$$

where $1$ is the multiplicative identity of $F_v$ and the product on the right is in $\mathbb A$. The proof compares coordinates. If $w=v$, then the left coordinate is $a_v$, while the right coordinate is $1\cdot a_v=a_v$, using D2 and D11. If $w\neq v$, the left coordinate is $0$, while the right coordinate is $0\cdot a_w=0$, using D2 and D12.

---

## D15. `Formalism.UG.P.afsplitI_mem_intAd`

For every $v\in H$, every $x\in F_v$, and every hypothesis

$$
x\in v.\mathrm{adicCompletionIntegers}(F),
$$

one has

$$
\operatorname{afsplitI}_v(x)\in \texttt{Formalism.UG.intAd}(F).
$$

That is, the image of an adic integer at the place $v$ under the splitting map lies in the integral finite adele subring from the reference material. The proof checks membership coordinatewise. For coordinate $w=v$, D11 gives $(\operatorname{afsplitI}_v(x))_v=x$, which is integral by the hypothesis. For $w\neq v$, D12 gives $(\operatorname{afsplitI}_v(x))_w=0$, and zero is integral. Hence every coordinate lies in the corresponding adic completion integers, which verifies membership in `Formalism.UG.intAd F`.
