---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/TorusProjIsOpenQuotientMap.lean"
declarations: ["Formalism.H.torusProj"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "77fe4c9682c6e917588433f5671746c0b826594a8af49355871d2847a782f3d7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 10, "verified": 1, "wrong": 2}
---

# Setting

The module lies in the namespace `Formalism.H` and is noncomputable. It opens `MeasureTheory`, `Set`, and `Complex`, and uses the scoped real inner-product notation from `RealInnerProductSpace`.

The ambient type variables are universe-polymorphic: $V$ and $\iota$ are arbitrary types, not fixed to the lowest universe `Type`. The specific types `UnitAddCircle` (the additive circle $\mathbb R/\mathbb Z$) and $\mathbb C$ lie in the lowest universe `Type`. The ambient assumptions are:

- on $V$: a normed additive commutative group structure, a real inner-product-space structure, finite dimensionality, a measurable-space structure, and a Borel-space structure;
- on $\iota$: a `Fintype` instance and a `DecidableEq` instance.

Individual declarations below use only the subset of these assumptions that appears in their statements. We use the following mathematical notation.

- $\pi_\iota : (\iota \to \mathbb R) \to \mathrm{UnitAddTorus}(\iota)$ is the map `torusProj ι`.
- For a basis $e$ of $V$, $\Phi_e : V \to (\iota \to \mathbb R)$ is the coordinate linear equivalence `e.equivFunL`, and $\Phi_e^{-1}$ is its inverse.
- $\mathrm{UnitAddTorus}(\iota) = \iota \to \mathbb R/\mathbb Z$.
- `volume` denotes product Lebesgue measure.
- We use the reference notations `boxIco ι`, `dualVec e m`, `mFourier`, and `mFourierCoeff` without redefining them.

---

## D1. `Formalism.H.torusProj`

This is a definition with one explicit parameter $\iota$. There are no typeclass assumptions. It defines

$$
\pi_\iota : (\iota \to \mathbb R) \to \mathrm{UnitAddTorus}(\iota),
$$

by

$$
\pi_\iota(t)(i) = [t_i] \in \mathbb R/\mathbb Z
$$

for every $t : \iota \to \mathbb R$ and $i : \iota$.

---

## D2. `Formalism.H.torusProj_isOpenQuotientMap`

Assume $\iota$ is finite. Then $\pi_\iota$ is an open quotient map.

Proof: the map $\pi_\iota$ is the product, over the finite index type $\iota$, of the canonical quotient maps $\mathbb R \to \mathbb R/\mathbb Z$. Each canonical quotient map is an open quotient map by `QuotientAddGroup.isOpenQuotientMap_mk`. A finite product of open quotient maps is an open quotient map by `IsOpenQuotientMap.piMap`.

---

## D3. `Formalism.H.torusProj_surjective`

There are no typeclass assumptions. The map $\pi_\iota$ is surjective.

Proof: given a torus element $\theta$, for each coordinate $i$ choose a real representative of $\theta_i$ using `QuotientAddGroup.mk_surjective`. Choosing all representatives simultaneously gives $t : \iota \to \mathbb R$. Function extensionality shows $\pi_\iota(t)=\theta$.

---

## D4. `Formalism.H.torusProj_eq`

There are no typeclass assumptions. Let $s,t : \iota \to \mathbb R$ and suppose $\pi_\iota(s)=\pi_\iota(t)$. Then there exists $n : \iota \to \mathbb Z$ such that

$$
t = s + \widehat n,
  \qquad \widehat n_i = (n_i : \mathbb R).
$$

The addition is pointwise.

Proof: for each coordinate $i$, equality in $\mathbb R/\mathbb Z$ implies that $t_i-s_i$ is an integer. This is extracted using `QuotientAddGroup.eq` and `AddSubgroup.mem_zmultiples_iff`. Choosing these integers for all $i$ gives $n$, and function extensionality gives the pointwise equality.

---

## D5. `Formalism.H.equivFunL_symm_eq`

Assume $V$ is a real inner-product space and $\iota$ is finite. Let $e$ be a basis of $V$ and $t : \iota \to \mathbb R$. Then

$$
\Phi_e^{-1}(t) = \sum_{i} t_i \, e_i,
$$

where the sum is the finite sum over $\iota$.

Proof: this is the standard coordinate reconstruction for a basis. It follows from `Basis.equivFun_symm_apply`, or by unfolding the definition of the coordinate equivalence and simplifying.

---

## D6. `Formalism.H.periodic_comp`

Assume $V$ is a real inner-product space and $\iota$ is finite. Let $e$ be a basis of $V$, let $G : V \to \mathbb C$, and assume

$$
G(l+x)=G(x)
$$

for every $l$ in the integer span of the basis vectors and every $x \in V$. Let $s : \iota \to \mathbb R$ and $n : \iota \to \mathbb Z$. Then

$$
G\bigl(\Phi_e^{-1}(s+\widehat n)\bigr)
  =
  G\bigl(\Phi_e^{-1}(s)\bigr).
$$

Proof: by additivity of $\Phi_e^{-1}$,

$$
\Phi_e^{-1}(s+\widehat n)
  =
  \Phi_e^{-1}(s) + \Phi_e^{-1}(\widehat n).
$$

By D5,

$$
\Phi_e^{-1}(\widehat n) = \sum_i (n_i : \mathbb R)\, e_i.
$$

Each term $(n_i : \mathbb R)e_i$ is an integer multiple of a basis vector, hence lies in the integer span of the basis. The finite sum also lies in that span. Applying the periodicity hypothesis to this sum and the point $\Phi_e^{-1}(s)$, and using commutativity of addition, gives the claimed equality.

---

## D7. `Formalism.H.torusFun`

Assume $V$ is a real inner-product space and $\iota$ is finite. Let $e$ be a basis of $V$ and $G : V \to \mathbb C$. This definition produces a function

$$
\mathrm{torusFun}(e,G) : \mathrm{UnitAddTorus}(\iota) \to \mathbb C.
$$

For a torus element $\theta$, choose a real preimage $t$ of $\theta$ under $\pi_\iota$, using `Function.surjInv` and the surjectivity from D3, and set

$$
\mathrm{torusFun}(e,G)(\theta) = G\bigl(\Phi_e^{-1}(t)\bigr).
$$

The definition uses classical choice and is noncomputable. It does not assume periodicity of $G$.

---

## D8. `Formalism.H.torusFun_proj`

Assume $V$ is a real inner-product space and $\iota$ is finite. Let $e$ be a basis of $V$, $G : V \to \mathbb C$, and assume the same periodicity hypothesis as in D6. For every $t : \iota \to \mathbb R$,

$$
\mathrm{torusFun}(e,G)(\pi_\iota(t))
  =
  G\bigl(\Phi_e^{-1}(t)\bigr).
$$

Proof: let $t_0$ be the chosen preimage of $\pi_\iota(t)$. By `Function.surjInv_eq`, $\pi_\iota(t_0)=\pi_\iota(t)$. By D4, there exists $n : \iota \to \mathbb Z$ with $t=t_0+\widehat n$. Then D6 gives

$$
G\bigl(\Phi_e^{-1}(t_0+\widehat n)\bigr)
  =
  G\bigl(\Phi_e^{-1}(t_0)\bigr).
$$

Rewriting with $t=t_0+\widehat n$ yields the stated equality.

---

## D9. `Formalism.H.torusFun_continuous`

Assume $V$ is finite-dimensional real inner-product space and $\iota$ is finite. Let $e$ be a basis of $V$, let $G : V \to \mathbb C$ be continuous, and assume the periodicity hypothesis of D6. Then

$$
\mathrm{torusFun}(e,G)
$$

is continuous.

Proof: by D2, $\pi_\iota$ is an open quotient map, hence a quotient map. It therefore suffices to show that the composition

$$
t \longmapsto \mathrm{torusFun}(e,G)(\pi_\iota(t))
$$

is continuous. By D8 this composition is

$$
t \longmapsto G\bigl(\Phi_e^{-1}(t)\bigr).
$$

This is continuous as the composition of the continuous map $G$ with the continuous linear equivalence $\Phi_e^{-1}$. Continuity of $\Phi_e^{-1}$ uses finite-dimensionality of $V$ and finiteness of $\iota$.

---

## D10. `Formalism.H.torusFunC`

Assume $V$ is a finite-dimensional real inner-product space and $\iota$ is finite. Let $e$ be a basis of $V$, let $G : V \to \mathbb C$ be continuous, and assume the periodicity hypothesis of D6. This definition returns the bundled continuous map

$$
\mathrm{torusFunC}(e,G,h_G,h_{\mathrm{per}})
  \in C(\mathrm{UnitAddTorus}(\iota), \mathbb C).
$$

Its underlying function is $\mathrm{torusFun}(e,G)$, and its continuity proof is D9 applied to $e$, $G$, the continuity hypothesis $h_G$, and the periodicity hypothesis $h_{\mathrm{per}}$.

---

## D11. `Formalism.H.mFourier_torusProj`

Assume $V$ is a finite-dimensional real inner-product space, and $\iota$ is finite with decidable equality. Let $e$ be a basis of $V$, $m : \iota \to \mathbb Z$, and $t : \iota \to \mathbb R$. Then

$$
\mathrm{mFourier}(m)\bigl(\pi_\iota(t)\bigr)
  =
  \exp\!\left(
    2\pi i \,
    \bigl\langle \mathrm{dualVec}(e,m),\, \Phi_e^{-1}(t) \bigr\rangle
  \right),
$$

where the inner product is the real inner product on $V$.

Proof: first show

$$
\bigl\langle \mathrm{dualVec}(e,m),\, \Phi_e^{-1}(t) \bigr\rangle
  =
  \sum_i m_i t_i.
$$

Use D5 to expand $\Phi_e^{-1}(t)=\sum_i t_i e_i$. Then expand the inner product using linearity in the second argument, and use the reference result `inner_dualVec_basis`, which gives

$$
\bigl\langle \mathrm{dualVec}(e,m), e_i\bigr\rangle = m_i.
$$

Next, the torus Fourier character evaluated at $\pi_\iota(t)$ is the product over $i$ of the one-dimensional Fourier characters. By `fourier_coe_apply`, each factor is $\exp(2\pi i m_i t_i)$. Converting the product of exponentials into the exponential of the sum, and using the inner-product identity, gives the stated formula.

---

## D12. `Formalism.H.boxIoc_ae_eq`

Assume $\iota$ is finite. The set

$$
\bigl\{x : \iota \to \mathbb R \mid \forall i,\; x_i \in (0,1]\bigr\}
$$

is almost everywhere equal, with respect to product Lebesgue measure on $\iota \to \mathbb R$, to the reference set `boxIco ι`.

Proof: rewrite the left-hand set as the product over $i$ of the intervals $(0,1]$. The measure is the product measure of Lebesgue measure. Use the standard almost-everywhere equalities

$$
\prod_i (0,1] =_{\mathrm{ae}} \prod_i [0,1],
  \qquad
  \prod_i [0,1) =_{\mathrm{ae}} \prod_i [0,1],
$$

provided by `Measure.univ_pi_Ioc_ae_eq_Icc` and `Measure.univ_pi_Ico_ae_eq_Icc`. Transitivity gives the claimed almost-everywhere equality.

---

## D13. `Formalism.H.mFourierCoeff_torusFunC`

Assume $V$ is a finite-dimensional real inner-product space, and $\iota$ is finite with decidable equality. Let $e$ be a basis of $V$, let $G : V \to \mathbb C$ be continuous, and assume the periodicity hypothesis of D6. For $m : \iota \to \mathbb Z$, the Fourier coefficient of the continuous torus function $\mathrm{torusFunC}(e,G,h_G,h_{\mathrm{per}})$ at $m$ is

$$
\begin{aligned}
  &\mathrm{mFourierCoeff}\bigl(\mathrm{torusFunC}(e,G,h_G,h_{\mathrm{per}}), m\bigr) \\
  &\quad =
  \int_{t \in \mathrm{boxIco}(\iota)}
    G\bigl(\Phi_e^{-1}(t)\bigr)
    \,
    \exp\!\left(
      -\,2\pi i \,
      \bigl\langle \mathrm{dualVec}(e,m),\, \Phi_e^{-1}(t) \bigr\rangle
    \right) \, dt,
\end{aligned}
$$

where the integral is over `boxIco ι` with product Lebesgue measure.

Proof: by the definition of the Fourier coefficient on the torus, the left-hand side is the integral over the torus of the Fourier character for $-m$ multiplied by $\mathrm{torusFunC}(e,G,h_G,h_{\mathrm{per}})$. Use the measure-preserving map $\pi_\iota$ from the product box $\{x \mid \forall i,\; x_i \in (0,1]\}$ with restricted product volume to the torus. The measure-preserving property is proved coordinatewise from `AddCircle.measurePreserving_mk 1 0`, using `Measure.restrict_pi_pi`. Apply `integral_map` to change variables. On the box, use D8 to replace the composition of $\mathrm{torusFunC}$ with $\pi_\iota$ by $G\circ \Phi_e^{-1}$, and use D11 with $-m$ to replace the Fourier character. Since $\mathrm{dualVec}(e,-m)=-\mathrm{dualVec}(e,m)$, the exponential becomes

$$
\exp\!\left(
    -2\pi i \,
    \bigl\langle \mathrm{dualVec}(e,m),\, \Phi_e^{-1}(t) \bigr\rangle
  \right).
$$

Finally, use D12 to replace the product of $(0,1]$ intervals by `boxIco ι` almost everywhere, yielding the stated integral over `boxIco ι`.
