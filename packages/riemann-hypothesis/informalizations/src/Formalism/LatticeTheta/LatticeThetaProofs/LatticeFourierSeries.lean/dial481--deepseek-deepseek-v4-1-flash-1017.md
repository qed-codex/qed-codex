---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/LatticeFourierSeries.lean"
declarations: ["Formalism.H.coeff_integrand_periodic"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a7bba59eb574c381b392548640f8b403696fd426b47849a424d2eab17de1b626", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 1, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.H` and is a `noncomputable` section. It opens `MeasureTheory`, `Set`, and `Complex`, and uses the scoped notation `RealInnerProductSpace`, so $\langle x,y\rangle$ denotes the real inner product on $V$.

For D1 there is an ambient type $V$ in an arbitrary universe, with typeclass assumptions

$$
[\mathrm{NormedAddCommGroup}\ V],\quad [\mathrm{InnerProductSpace}\ \mathbb R\ V],\quad
[\mathrm{FiniteDimensional}\ \mathbb R\ V],\quad
[\mathrm{MeasurableSpace}\ V],\quad [\mathrm{BorelSpace}\ V].
$$

No type in these declarations is forced to lie in `Type` rather than an arbitrary universe; $V$ is allowed to lie in any universe. The complex numbers $\mathbb C$ are the usual ones.

D2 redeclares $V$ as an explicit type parameter in an arbitrary universe, with the same five typeclass assumptions. Thus the ambient $V$ from D1 is not used in D2; D2 quantifies over $V$ explicitly.

The notation `volume` is the canonical measure used in the reference statements, and $\mathrm{dual}\ \Lambda$ is the reference dual submodule of a $\mathbb Z$-submodule $\Lambda$.

---

## D1. `Formalism.H.coeff_integrand_periodic`

Let $V$ be as in the Setting. Let $\Lambda$ be a $\mathbb Z$-submodule of $V$. Let $G:V\to\mathbb C$. Assume

$$
\forall (l:\Lambda)\ \forall (x:V),\quad G((l:V)+x)=G(x),
$$

where $(l:V)$ is the coercion of $l\in\Lambda$ to $V$.

Let $\mu:V$, assume $\mu\in \mathrm{dual}\ \Lambda$, let $l:\Lambda$, and let $y:V$. Then

$$
G((l:V)+y)\,
\exp\!\left(-2\pi i\,\langle \mu,(l:V)+y\rangle\right)
=
G(y)\,
\exp\!\left(-2\pi i\,\langle \mu,y\rangle\right),
$$

where the inner products are real inner products, then viewed as complex numbers inside the exponential.

Proof. Since $\mu\in \mathrm{dual}\ \Lambda$, applying the defining property of the dual to $l\in\Lambda$ shows that the real number $\langle \mu,l\rangle$ lies in the integer lattice. Hence there is $n\in\mathbb Z$ such that

$$
n=\langle \mu,l\rangle.
$$

Using the assumed periodicity of $G$, replace $G((l:V)+y)$ by $G(y)$. Expand the inner product on the second argument:

$$
\langle \mu,(l:V)+y\rangle
=
\langle \mu,l\rangle+\langle \mu,y\rangle
=
n+\langle \mu,y\rangle.
$$

Thus it remains to compare the two exponential factors. The integer-multiple identity

$$
\exp((-n)\cdot 2\pi i)=1
$$

is used: multiplying the right-hand exponential by this $1$, combining exponentials, casting the integer $n$ to $\mathbb C$, and simplifying the resulting exponents gives the required equality.

---

## D2. `Formalism.H.lattice_fourier_series`

For every type $V$ in an arbitrary universe, with

$$
[\mathrm{NormedAddCommGroup}\ V],\quad [\mathrm{InnerProductSpace}\ \mathbb R\ V],\quad
[\mathrm{FiniteDimensional}\ \mathbb R\ V],\quad
[\mathrm{MeasurableSpace}\ V],\quad [\mathrm{BorelSpace}\ V],
$$

the proposition `Formalism.H.LatticeFourierSeries V` holds.

Explicitly, this says the following. Let $\Lambda$ be a $\mathbb Z$-submodule of $V$ with discrete topology and with the structure of a $\mathbb Z$-lattice, i.e. with `DiscreteTopology Λ` and `IsZLattice ℝ Λ`. Let $G:V\to\mathbb C$ be continuous and satisfy

$$
\forall (l:\Lambda)\ \forall (x:V),\quad G((l:V)+x)=G(x).
$$

Let $D\subseteq V$ be an additive fundamental domain for $\Lambda$ with respect to volume, i.e. `IsAddFundamentalDomain Λ D volume`. Assume that the family of Fourier integrals

$$
\mu\longmapsto
\int_D G(y)\,
\exp\!\left(-2\pi i\,\langle (\mu:V),y\rangle\right)\,dy,
\qquad \mu\in \mathrm{dual}\ \Lambda,
$$

is summable. Then for every $x:V$, the series over $\mu\in\mathrm{dual}\ \Lambda$ with terms

$$
(\mathrm{covolume}(\Lambda):\mathbb C)^{-1}
\left(
\int_D G(y)\,
\exp\!\left(-2\pi i\,\langle (\mu:V),y\rangle\right)\,dy
\right)
\exp\!\left(2\pi i\,\langle (\mu:V),x\rangle\right)
$$

has sum $G(x)$. Here `ZLattice.covolume Λ` is first regarded as a real number and then coerced to $\mathbb C$, and $(\mu:V)$ is the coercion from the dual lattice to $V$. This is the conclusion

$$
\operatorname{HasSum}
\left(
\mu\mapsto
(\mathrm{covolume}(\Lambda):\mathbb C)^{-1}
\left(
\int_D G(y)e^{-2\pi i\langle \mu,y\rangle}\,dy
\right)
e^{2\pi i\langle \mu,x\rangle}
\right)
(G(x)).
$$

Proof. The proof establishes the expanded statement above. Start with $\Lambda$, $G$, $D$, the summability assumption, and $x$.

First, use `ZLattice.module_free` and `ZLattice.module_finite` to regard $\Lambda$ as a finite free $\mathbb Z$-module. Choose a $\mathbb Z$-basis $b$ of $\Lambda$, and let $e$ be the associated real basis of $V$ obtained from `b.ofZLatticeBasis ℝ Λ`. The identity `b.ofZLatticeBasis_span ℝ Λ` gives

$$
\operatorname{span}_{\mathbb Z}(\operatorname{range} e)=\Lambda.
$$

Transfer the $\Lambda$-periodicity of $G$ across this equality, obtaining periodicity with respect to the $\mathbb Z$-span of $e$.

Define

$$
c(\mu)=\int_D G(y)\exp(-2\pi i\langle \mu,y\rangle)\,dy
\qquad(\mu:V).
$$

Also, `ZSpan.isAddFundamentalDomain e volume`, together with the span equality, shows that `ZSpan.fundamentalDomain e` is an additive fundamental domain for $\Lambda$. The standard measurable-action and invariant-measure instances for $\Lambda$ on $V$ are recorded. The covolume identity

$$
\mathrm{covolume}(\Lambda)=\mathrm{volume.real}(\mathrm{ZSpan.fundamentalDomain}\ e)
$$

is obtained from `ZLattice.covolume_eq_measure_fundamental_domain`. The covolume is nonzero by `ZLattice.covolume_ne_zero`, hence its complex coercion is nonzero.

Next, form the continuous torus function

$$
g=\texttt{torusFunC } e\ G\ h_G\ h_{\mathrm{per}'},
$$

where $h_{\mathrm{per}'}$ is the transferred periodicity. For each integer coefficient vector $m$, D1 shows that the function

$$
y\mapsto G(y)\exp(-2\pi i\langle \mathrm{dualVec}(e,m),y\rangle)
$$

is periodic under $\Lambda$. Applying `hD.setIntegral_eq` with the fundamental domain `ZSpan.fundamentalDomain e` replaces the integral over $D$ by the integral over that fundamental domain. Then `integral_fundamentalDomain_eq` changes this to an integral over the box `boxIco`, and `mFourierCoeff_torusFunC` identifies the result with the torus Fourier coefficient. Also, `dualVec_mem e m` together with the span equality gives

$$
\mathrm{dualVec}(e,m)\in \mathrm{dual}\ \Lambda.
$$

Therefore, for every $m$,

$$
c(\mathrm{dualVec}(e,m))
=
\mathrm{covolume}(\Lambda)\cdot
\mathrm{mFourierCoeff}(g,m).
$$

The map `dualEquiv e` is a bijection from integer coefficient vectors to the dual of the $\mathbb Z$-span of $e$. Composing with the equality of that span with $\Lambda$ gives a bijection

$$
E:(\text{coefficient indices}\to\mathbb Z)\longrightarrow \mathrm{dual}\ \Lambda,
$$

with $(E(m):V)=\mathrm{dualVec}(e,m)$. The summability assumption on $c$ over $\mathrm{dual}\ \Lambda$ pulls back along $E$ to summability of $m\mapsto c(\mathrm{dualVec}(e,m))$. Multiplying by the inverse covolume and using the coefficient identity above shows that the torus Fourier coefficients $m\mapsto \mathrm{mFourierCoeff}(g,m)$ are summable.

Since $g$ is continuous and its Fourier coefficients are summable, the torus Fourier inversion theorem
`UnitAddTorus.hasSum_mFourier_series_apply_of_summable` gives a HasSum for the Fourier series of $g$ at the torus point `torusProj (e.equivFunL x)`. Using `torusFun_proj` and the inverse property of `e.equivFunL`, the value of $g$ at this torus point is $G(x)$.

Finally, transport this HasSum back along the bijection $E$, using `E.hasSum_iff`. For a term indexed by $m$, `mFourier_torusProj` rewrites the torus character at `torusProj (e.equivFunL x)` as

$$
\exp(2\pi i\langle \mathrm{dualVec}(e,m),x\rangle)
=
\exp(2\pi i\langle (E(m):V),x\rangle).
$$

Together with the identity

$$
c(\mathrm{dualVec}(e,m))
=
\mathrm{covolume}(\Lambda)\cdot
\mathrm{mFourierCoeff}(g,m),
$$

and the nonzero covolume, each transported term becomes exactly

$$
(\mathrm{covolume}(\Lambda):\mathbb C)^{-1}
\left(
\int_D G(y)\exp(-2\pi i\langle (E(m):V),y\rangle)\,dy
\right)
\exp(2\pi i\langle (E(m):V),x\rangle).
$$

Thus the desired HasSum over $\mathrm{dual}\ \Lambda$ has sum $G(x)$, proving `Formalism.H.LatticeFourierSeries V`.
