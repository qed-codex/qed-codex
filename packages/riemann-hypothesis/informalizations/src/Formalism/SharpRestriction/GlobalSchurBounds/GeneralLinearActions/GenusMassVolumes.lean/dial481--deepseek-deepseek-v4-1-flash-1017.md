---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/GenusMassVolumes.lean"
declarations: ["Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AllSome"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f141c6eacedffa67ce8f1c160e9cbc75ab4ed778814d9b862dba8ec5e8d718d8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 73, "undecided": 66, "verified": 1, "wrong": 6}
---

# Setting

All declarations live in the namespace `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes`. The module is noncomputable. It uses tensor-product notation $R\otimes_F E$, adele notation $AF(F)$, $Ainf(F)$, $Af(F)$, and local completion notation $Fv(F,v)$. The ambient topological and measure-theoretic structures are the usual Borel structures where specified.

All type variables below lie in `Type`, except the domain of `AllSome`, which is an arbitrary `Sort*`. In each declaration I specify which parameters are explicit and which are implicit. “Explicit” means the parameter is written as an ordinary argument; “implicit” means Lean inserts it from the context.

---

D1. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AllSome`

For an implicit type variable $\alpha$ in `Sort*` and explicit predicates $P,Q:\alpha\to\mathrm{Prop}$, the proposition `AllSome P Q` is

$$
(\exists a,\ P(a))\ \wedge\ \forall a,\ P(a)\to Q(a).
$$

Thus $P$ is inhabited, and every point satisfying $P$ satisfies $Q$.

---

D2. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCMExt`

Parameters: explicit types $F,E$; implicit field structures making $F$ and $E$ fields, number-field structures on $F$ and $E$, and an $F$-algebra structure on $E$; explicit $\sigma:E\to_{\mathbb F}E$. The predicate `IsCMExt F E σ` is the conjunction:

1. $F$ is totally real.
2. $E$ is totally complex.
3. $\dim_F E=2$.
4. For every ring homomorphism $\tau:E\to\mathbb C$ and every $x:E$,

$$
\tau(\sigma x)=\overline{\tau(x)}.
$$

---

D3. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsHermND`

In the algebraic context with implicit $F,E$ (fields, $E$ an $F$-algebra), explicit $\sigma:E\to_{\mathbb F}E$, implicit $M:\mathbb N$, and explicit $J:\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E)$, the predicate `IsHermND σ J` is

$$
(\forall i,j,\ \sigma(J_{j i})=J_{i j})\ \wedge\ \det J\ne 0.
$$

So $J$ is Hermitian for $\sigma$ and nondegenerate.

---

D4. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hE`

Parameters as in D3, with explicit vectors $x,y:\mathrm{Fin}\,M\to E$. The value `hE σ J x y` is

$$
\sum_i\sum_j \sigma(x_i)\,J_{i j}\,y_j.
$$

It is the Hermitian form associated to $\sigma$ and $J$.

---

D5. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.gramE`

Parameters: explicit $\sigma$, implicit $M,n:\mathbb N$, explicit $J$, explicit $X:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to E$. The Gram matrix `gramE σ J X` is the $n\times n$ matrix over $E$ whose $(a,b)$-entry is

$$
hE(\sigma,J)(X_a,X_b).
$$

---

D6. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sigR`

Parameters: explicit commutative ring $R$ with an $F$-algebra structure, explicit $\sigma:E\to_{\mathbb F}E$. The map `sigR R σ` is the ring homomorphism

$$
R\otimes_F E\longrightarrow R\otimes_F E
$$

induced by the identity on $R$ and $\sigma$ on $E$: it sends $r\otimes e$ to $r\otimes \sigma(e)$.

---

D7. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.inclR`

With explicit $R$ as above, the map `inclR R` is the ring homomorphism

$$
E\longrightarrow R\otimes_F E,\qquad e\longmapsto 1\otimes e.
$$

---

D8. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.JR`

With explicit $R$, implicit $M$, explicit $J:\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E)$, the matrix `JR R J` over $R\otimes_F E$ is obtained by applying `inclR R` entrywise to $J$.

---

D9. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HR`

With explicit $R$, explicit $\sigma$, implicit $M$, explicit $J$, the subgroup

$$
HR(R,\sigma,J)\le GL_M(R\otimes_F E)
$$

is the unitary subgroup `Formalism.UG.UJ (sigR R σ) (JR R J)`. Its elements are invertible matrices $g$ satisfying

$$
cT(\mathrm{sigR}\,R\,\sigma)(g)\,(JR\,R\,J)\,g=JR\,R\,J,
$$

where $cT$ applies the ring homomorphism to entries and then transposes.

---

D10. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HFin`

With the same parameters, `HFin R σ J` is the image in $GL_M(R\otimes_F E)$ of the unitary subgroup `Formalism.UG.UJ σ J` over $E$, under the base-change map induced by `inclR R`. Equivalently, it is obtained by applying `inclR R` entrywise to elements of that unitary group.

---

D11. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HFinIn`

With the same parameters, `HFinIn R σ J` is the subgroup of `HR R σ J` consisting of elements whose underlying matrix lies in `HFin R σ J`. Formally it is the subgroup of `HR R σ J` cut out by `HFin R σ J`.

---

D12. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hR`

With explicit $R$, explicit $\sigma$, implicit $M$, explicit $J$, and explicit $x,y:\mathrm{Fin}\,M\to R\otimes_F E$, the value `hR R σ J x y` is

$$
\sum_i\sum_j (\mathrm{sigR}\,R\,\sigma)(x_i)\,(JR\,R\,J)_{i j}\,y_j.
$$

It is the Hermitian form over $R\otimes_F E$ attached to `sigR R σ` and `JR R J`.

---

D13. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.BR`

With explicit $R$, explicit $\sigma$, implicit $M,n$, explicit $J$, and explicit tuples
$X,Y:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to R\otimes_F E$, the value `BR R σ J X Y` is

$$
\sum_{a\in\mathrm{Fin}\,n}
\operatorname{trace}_{R}\bigl(hR(R,\sigma,J)(X_a,Y_a)\bigr),
$$

where the trace is the algebra trace from $R\otimes_F E$ to $R$.

---

D14. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.qR`

With explicit $R$, explicit $\sigma$, implicit $M$, explicit $J$, and explicit $x:\mathrm{Fin}\,M\to R\otimes_F E$, the value `qR R σ J x` is

$$
\operatorname{algebraMap}_{F\to R}(1/2)\cdot
\operatorname{trace}_{R}\bigl(hR(R,\sigma,J)(x,x)\bigr).
$$

It is the quadratic form obtained from the Hermitian form, with the factor $1/2$ mapped from $F$ to $R$.

---

D15. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.gramR`

With explicit $R$, explicit $\sigma$, implicit $M,n$, explicit $J$, and explicit $X:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to R\otimes_F E$, the matrix `gramR R σ J X` is the $n\times n$ matrix over $R\otimes_F E$ with entries

$$
(\mathrm{gramR}\,R\,\sigma\,J\,X)_{a b}
=
hR(R,\sigma,J)(X_a,X_b).
$$

---

D16. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HermR`

With explicit $R$, explicit $\sigma:E\to_{\mathbb F}E$, and explicit $n:\mathbb N$, `HermR R σ n` is an additive subgroup of the additive group of $n\times n$ matrices over $R\otimes_F E$. Its carrier consists of matrices $S$ such that

$$
\forall a,b,\quad (\mathrm{sigR}\,R\,\sigma)(S_{b a})=S_{a b}.
$$

It is closed under zero, addition, and negation because `sigR R σ` is a ring homomorphism.

---

D17. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.pairHerm`

With explicit $R$, explicit $\sigma$, explicit $n$, and explicit $S,T\in \mathrm{HermR}(R,\sigma,n)$, the value `pairHerm R σ n S T` is

$$
\operatorname{algebraMap}_{F\to R}(1/2)\cdot
\operatorname{trace}_{R}\left(
\sum_{a}\sum_{b} S_{a b}\,T_{b a}
\right),
$$

where $S,T$ are regarded as matrices over $R\otimes_F E$.

---

D18. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.ratTup`

With explicit $R$, implicit $M,n$, and explicit $X:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to E$, the tuple

$$
\mathrm{ratTup}(R,X):\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to R\otimes_F E
$$

is defined entrywise by

$$
(\mathrm{ratTup}(R,X))_{a i}=\mathrm{inclR}(R)(X_{a i}).
$$

---

D19. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.actTup`

With explicit $R$, implicit $M,n$, explicit $g\in GL_M(R\otimes_F E)$, and explicit
$X:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to R\otimes_F E$, the tuple `actTup R g X` is defined componentwise by

$$
(\mathrm{actTup}\,R\,g\,X)_a = g\cdot X_a,
$$

where $g$ acts on the vector $X_a$ by matrix-vector multiplication.

---

D20. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.topTens`

This is a scoped instance. For implicit fields $F,E$ with $E$ an $F$-algebra, explicit commutative $F$-algebra $R$, and a topological-space structure on $R$, it gives $R\otimes_F E$ the module topology over $R$.

---

D21. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measTens`

This is a scoped instance. Under the same assumptions as D20, it gives $R\otimes_F E$ the Borel measurable space associated to that topology.

---

D22. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HA`

Parameters: explicit commutative $F$-algebra $R$, explicit $\sigma:E\to_{\mathbb F}E$, implicit $M$, explicit $J$. The type `HA R σ J` is defined to be the type `HR R σ J`. It is explicitly a `Type`.

---

D23. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instGroupHA`

With the same parameters, this instance gives `HA R σ J` the group structure inherited from the subgroup `HR R σ J`.

---

D24. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instTopologicalSpaceHA`

With the same parameters and an implicit topological-space structure on $R$, this instance gives `HA R σ J` the topological-space structure inherited from `HR R σ J`.

---

D25. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMeasurableSpaceHAOfTopologicalSpace`

With the same parameters and a topological-space structure on $R$, this instance gives `HA R σ J` the Borel measurable space associated to its inherited topology.

---

D26. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMulActionSubtypeGeneralLinearGroupFinTensorProductMemSubgroupHRHFinInHA`

With the same parameters, this instance is the left action of `HFinIn R σ J` on `HA R σ J` inherited from the left-multiplication action of `HFinIn R σ J` on the ambient subgroup `HR R σ J`. Concretely, an element $h$ acts by $g\mapsto hg$.

---

D27. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HA.mat`

With explicit $R$, explicit $\sigma$, implicit $M$, explicit $J$, and explicit $h:\mathrm{HA}(R,\sigma,J)$, the value `HA.mat h` is the underlying matrix in $GL_M(R\otimes_F E)$. It is the coercion of $h$ from the subgroup `HR R σ J` to the ambient general linear group.

---

D28. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.meanC`

For an implicit type $G$ with a measurable-space structure, explicit measure $\mu$ on $G$, explicit set $\mathfrak F\subseteq G$, and explicit $f:G\to\mathbb C$, the value `meanC μ 𝔉 f` is

$$
\bigl((\mu(\mathfrak F))_{\mathbb R}\bigr)^{-1}\bullet
\int_{h\in\mathfrak F} f(h)\,d\mu(h),
$$

where the real scalar acts on $\mathbb C$.

---

D29. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.meanL`

For an implicit type $G$ with a measurable-space structure, explicit $\mu$, explicit $\mathfrak F\subseteq G$, and explicit $f:G\to\mathbb R_{\ge0}^{\mathrm{ENN}}$, the value `meanL μ 𝔉 f` is

$$
(\mu(\mathfrak F))^{-1}\cdot
\int^-_{h\in\mathfrak F} f(h)\,d\mu(h)
$$

in the extended nonnegative reals.

---

D30. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SelfDual`

For an implicit type $V$ with additive-commutative-group, topological, and measurable structures, explicit measure $\mu$ on $V$, and explicit $\chi:V\to V\to\mathbb C$, the predicate `SelfDual μ χ` says:

1. $\mu$ is an additive Haar measure on $V$.
2. For every continuous compactly supported $\Phi:V\to\mathbb C$, if

$$
y\longmapsto \int_x \Phi(x)\chi(x,y)\,d\mu(x)
$$

is integrable with respect to $\mu$, then for every $z:V$,

$$
\int_y \left(\int_x \Phi(x)\chi(x,y)\,d\mu(x)\right)\chi(y,z)\,d\mu(y)
=
\Phi(-z).
$$

---

D31. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SelfDual.eq_of_test`

Parameters: implicit type $V$ with additive-commutative-group, topological-space, topological-additive-group, locally-compact, second-countable, measurable-space, and Borel-space structures. Also implicit measures $\mu,\nu$ on $V$ and implicit $\chi:V\to V\to\mathbb C$. The explicit hypotheses, in order, are:

1. $h_\mu:\mathrm{SelfDual}(\mu,\chi)$.
2. $h_\nu:\mathrm{SelfDual}(\nu,\chi)$.
3. $\Phi:V\to\mathbb C$.
4. $\Phi$ is continuous.
5. $\Phi$ has compact support.
6. The function $y\mapsto \int_x \Phi(x)\chi(x,y)\,d\mu(x)$ is integrable with respect to $\mu$.
7. $z:V$.
8. $\Phi(-z)\ne0$.

The conclusion is $\nu=\mu$.

Proof: from the first conjunct of $h_\mu$ and $h_\nu$, both $\mu$ and $\nu$ are additive Haar measures. The theorem `Measure.isAddLeftInvariant_eq_smul` writes $\nu$ as a nonnegative scalar multiple $c\cdot\mu$ of $\mu$, where $c$ is the Haar scalar factor of $\nu$ relative to $\mu$. This gives the $\nu$-inner integral as $c$ times the $\mu$-inner integral, and consequently the required integrability for the $\nu$-version. Applying the inversion identity from $h_\mu$ and $h_\nu$ at $z$, substituting $\nu=c\cdot\mu$, and simplifying gives

$$
c^2\Phi(-z)=\Phi(-z).
$$

Since $\Phi(-z)\ne0$, $c^2=1$. Since $c\ge0$, $c=1$. Hence $\nu=\mu$.

---

D32. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsContDensity`

For implicit types $V,X,Y$ with a measurable structure on $V$, topological and measurable structures on $X$, and explicit
$\mu:\mathrm{Measure}(V)$, $f:V\to Y$, $\iota:X\to Y$, $\nu:\mathrm{Measure}(X)$, $\Phi:V\to\mathbb C$, $g:X\to\mathbb C$, the predicate `IsContDensity μ f ι ν Φ g` says:

1. $g$ is continuous.
2. For every compact $S\subseteq X$,

$$
\int_{v\in f^{-1}(\iota(S))}\Phi(v)\,d\mu(v)
=
\int_{b\in S}g(b)\,d\nu(b).
$$

---

D33. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsContDensityOn`

This is the same kind of statement as D32, with an additional explicit set $B\subseteq X$. The parameters are $\mu,f,\iota,\nu,B,\Phi,g$. The predicate says:

1. $g$ is continuous on $B$.
2. For every compact $S\subseteq X$ with $S\subseteq B$,

$$
\int_{v\in f^{-1}(\iota(S))}\Phi(v)\,d\mu(v)
=
\int_{b\in S}g(b)\,d\nu(b).
$$

---

D34. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsFibreFamily`

For implicit $V,X,Y$ with topological and measurable structures on $V$ and $X$, and explicit
$\mu:\mathrm{Measure}(V)$, $f:V\to Y$, $\iota:X\to Y$, $U\subseteq V$, $\nu:\mathrm{Measure}(X)$, $B\subseteq X$, and $\mathrm{fib}:X\to\mathrm{Measure}(V)$, the predicate `IsFibreFamily μ f ι U ν B fib` is the conjunction:

1. For every $b:X$,

$$
\mathrm{fib}(b)\bigl(V\setminus (f^{-1}(\{\iota(b)\})\cap U)\bigr)=0.
$$

So $\mathrm{fib}(b)$ is concentrated on the fibre over $\iota(b)$ inside $U$.

2. For every measurable $\varphi:V\to\mathbb R_{\ge0}^{\mathrm{ENN}}$,

$$
\int^-_{v\in U}\varphi(v)\,d\mu(v)
=
\int^-_{b}\left(\int^-_{v}\varphi(v)\,d(\mathrm{fib}(b))(v)\right)d\nu(b).
$$

3. For every continuous compactly supported $\varphi:V\to\mathbb R$ whose topological support is contained in $U$:
   - for every $b\in B$, $\varphi$ is integrable with respect to $\mathrm{fib}(b)$;
   - the function

$$
b\longmapsto \int_v \varphi(v)\,d(\mathrm{fib}(b))(v)
$$

is continuous on $B$.

---

D35. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AF`

For explicit number field $F$, `AF F` is an abbreviation for the adele ring `AdeleRing (𝓞 F) F`.

---

D36. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Ainf`

For explicit number field $F$, `Ainf F` is an abbreviation for the infinite adele ring `InfiniteAdeleRing F`.

---

D37. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Af`

For explicit number field $F$, `Af F` is an abbreviation for the finite adele ring `FiniteAdeleRing (𝓞 F) F`.

---

D38. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Fv`

For explicit number field $F$ and explicit height-one place $v$ of $\mathfrak O_F$, `Fv F v` is an abbreviation for the $v$-adic completion of $F$.

---

D39. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAF`

For implicit number field $F$, this scoped instance gives `AF F` the Borel measurable space.

---

D40. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAinf`

For implicit number field $F$, this scoped instance gives `Ainf F` the Borel measurable space.

---

D41. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAf`

For implicit number field $F$, this scoped instance gives `Af F` the Borel measurable space.

---

D42. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measFv`

For implicit number field $F$ and explicit height-one place $v$, this scoped instance gives `Fv F v` the Borel measurable space.

---

D43. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.pairA`

For explicit number field $F$, explicit $x:Ainf(F)$, and explicit $y:Af(F)$, the value `pairA F x y` is the adele $(x,y)\in AF(F)$.

---

D44. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.fstA`

For explicit $F$, the map `fstA F` is the first projection

$$
AF(F)\longrightarrow Ainf(F)
$$

as an $F$-algebra homomorphism.

---

D45. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sndA`

For explicit $F$, the map `sndA F` is the second projection

$$
AF(F)\longrightarrow Af(F)
$$

as an $F$-algebra homomorphism.

---

D46. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.evalV`

For explicit $F$ and explicit height-one place $v$, the map `evalV F v` is the evaluation homomorphism

$$
Af(F)\longrightarrow Fv(F,v)
$$

of the finite restricted product at $v$, as an $F$-algebra homomorphism.

---

D47. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.singleV`

For explicit $F$, explicit $v$, and explicit $y:Fv(F,v)$, the finite adele `singleV F v y` is the restricted-product element which equals $y$ at the place $v$ and equals $0$ at all other places.

---

D48. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCharAF`

For explicit number field $F$ and explicit additive character $\psi:AF(F)\to\mathbb C$, the predicate `IsCharAF F ψ` is the conjunction:

1. $\psi$ is continuous.
2. For every $x:AF(F)$, $\|\psi(x)\|=1$.
3. For every $a:F$, $\psi(\mathrm{algebraMap}_{F\to AF(F)}(a))=1$.
4. There exists $x:AF(F)$ with $\psi(x)\ne1$.

Thus $\psi$ is a continuous unitary additive character trivial on principal adeles and nontrivial.

---

D49. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.psiInf`

For explicit $F$, explicit $\psi:AF(F)\to\mathbb C$, and explicit $x:Ainf(F)$, the value `psiInf F ψ x` is

$$
\psi(\mathrm{pairA}(F,x,0)).
$$

It is the restriction of $\psi$ to the infinite part, with finite part zero.

---

D50. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.psiV`

For explicit $F$, explicit $\psi$, explicit $v$, and explicit $y:Fv(F,v)$, the value `psiV F ψ v y` is

$$
\psi(\mathrm{pairA}(F,0,\mathrm{singleV}(F,v,y))).
$$

It is the local component of $\psi$ at $v$.

---

D51. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projInf`

For implicit $F,E$ with $F$ a number field and $E$ an $F$-algebra, implicit $M,n$, and explicit
$X:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to AF(F)\otimes_F E$, the tuple `projInf X` is

$$
\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Ainf(F)\otimes_F E
$$

defined entrywise by applying the first projection on the adele factor and the identity on $E$:

$$
(\mathrm{projInf}\,X)_{a i}
=
(\mathrm{fstA}\otimes \mathrm{id}_E)(X_{a i}).
$$

---

D52. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projFin`

Similarly, for explicit $X:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to AF(F)\otimes_F E$, the tuple `projFin X` is

$$
\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Af(F)\otimes_F E
$$

defined entrywise by applying the second projection on the adele factor and the identity on $E$.

---

D53. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projV`

For implicit $F,E$, explicit $v$, implicit $M,n$, and explicit
$X:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Af(F)\otimes_F E$, the tuple `projV v X` is

$$
\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Fv(F,v)\otimes_F E
$$

defined entrywise by applying `evalV F v` to the finite adele factor and the identity on $E$.

---

D54. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sizeInf`

For implicit $F,E$, implicit $d:\mathbb N$, explicit $F$-basis $b:\mathrm{Basis}(\mathrm{Fin}\,d,E)$, and explicit
$y:Ainf(F)\otimes_F E$, the real number `sizeInf b y` is

$$
\sum_{k\in\mathrm{Fin}\,d}\ \sum_{v:\mathrm{InfinitePlace}(F)}
\left\|a_{k,v}\right\|,
$$

where, in the tensor-product basis induced by $b$, the coefficient of the $k$-th basis element is an element $a_k:Ainf(F)$, and $a_{k,v}$ is its $v$-th infinite-place component.

---

D55. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sizeTup`

For implicit $F,E$, implicit $d,M,n$, explicit $b$, and explicit
$X:\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Ainf(F)\otimes_F E$, the real number `sizeTup b X` is

$$
\sum_{a\in\mathrm{Fin}\,n}\ \sum_{i\in\mathrm{Fin}\,M}
\mathrm{sizeInf}(b,X_{a i}).
$$

---

D56. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.RapidDecay`

For implicit $F,E$, implicit $d,M,n$, explicit $b$, and explicit
$\Phi:(\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Ainf(F)\otimes_F E)\to\mathbb C$, the predicate `RapidDecay b Φ` says:

$$
\forall N:\mathbb N,\ \exists C:\mathbb R,\ \forall X,\quad
\|\Phi(X)\|\,(1+\mathrm{sizeTup}(b,X))^N\le C.
$$

No nonnegativity condition is imposed on $C$.

---

D57. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.latV`

For implicit $F,E$, implicit $d,M,n$, explicit $b$, and explicit height-one place $v$, the set

$$
\mathrm{latV}(b,v)\subseteq
\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Fv(F,v)\otimes_F E
$$

consists of all tuples $Y$ such that for every $a,i,k$, the $k$-th coefficient of $Y_{a i}$ in the tensor-product basis induced by $b$ over $Fv(F,v)$ lies in the $v$-adic integer ring $v.\mathrm{adicCompletionIntegers}(F)$.

---

D58. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsSB`

For an implicit type $V$ with a topological-space structure and explicit $\Phi:V\to\mathbb C$, the predicate `IsSB Φ` is

$$
\mathrm{IsLocallyConstant}(\Phi)\ \wedge\ \mathrm{HasCompactSupport}(\Phi).
$$

---

D59. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsProdInfFin`

For implicit $F,E$, implicit $M,n$, and explicit functions

$$
\Phi:(\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to AF(F)\otimes_F E)\to\mathbb C,
$$

$$
\Phi_{\mathrm{inf}}:(\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Ainf(F)\otimes_F E)\to\mathbb C,
$$

$$
\Phi_f:(\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Af(F)\otimes_F E)\to\mathbb C,
$$

the predicate `IsProdInfFin Φ Φinf Φf` says:

$$
\forall X,\quad
\Phi(X)=\Phi_{\mathrm{inf}}(\mathrm{projInf}(X))\cdot \Phi_f(\mathrm{projFin}(X)).
$$

---

D60. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsPureFin`

For implicit $F,E$, implicit $d,M,n$, explicit basis $b$, explicit

$$
\Phi_f:(\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Af(F)\otimes_F E)\to\mathbb C,
$$

and explicit

$$
\Phi_v:\forall v,\ (\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to Fv(F,v)\otimes_F E)\to\mathbb C,
$$

the predicate `IsPureFin b Φf Φv` is the conjunction:

1. For every height-one place $v$, `IsSB (Φv v)`.
2. For all but finitely many $v$, $\Phi_v(v)$ equals the indicator function of $\mathrm{latV}(b,v)$ with value $1$ on that set and $0$ outside.
3. For every $X$,

$$
\Phi_f(X)=\prod\nolimits^{f}_{v}\Phi_v(v)(\mathrm{projV}(v,X)),
$$

where the product is the finitary product over all height-one places.

---

D61. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.map_mem_HermR`

Let $R$ be an explicit commutative $F$-algebra. Let $\sigma:E\to_{\mathbb F}E$, let $n:\mathbb N$, let $T$ be an $n\times n$ matrix over $E$, and suppose

$$
h_T:\forall a,b,\ \sigma(T_{b a})=T_{a b}.
$$

Then the matrix obtained by applying `inclR R` entrywise to $T$ belongs to the additive subgroup `HermR R σ n`.

Proof: for arbitrary $a,b$, one must show

$$
(\mathrm{sigR}\,R\,\sigma)\bigl(\mathrm{inclR}(R)(T_{b a})\bigr)
=
\mathrm{inclR}(R)(T_{a b}).
$$

The left side equals $\mathrm{inclR}(R)(\sigma(T_{b a}))$, which by $h_T(a,b)$ equals $\mathrm{inclR}(R)(T_{a b})$. That is exactly the required equality.

---

D62. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hermOf`

Under the same hypotheses as D61, `hermOf R σ T hT` is the element of `HermR R σ n` whose underlying matrix is $T$ with `inclR R` applied entrywise. Its membership proof is D61.

---

D63. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMulActionTup`

In the context with explicit $R$, explicit $\sigma$, implicit $M$, explicit $J$, and explicit $n:\mathbb N$, this instance is a left action of `HA R σ J` on

$$
\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to R\otimes_F E.
$$

For $h:\mathrm{HA}(R,\sigma,J)$ and a tuple $X$, the action is

$$
(h\bullet X)_a=(\mathrm{HA.mat}(h))\cdot X_a,
$$

where the dot is matrix-vector multiplication. The identity law uses the identity matrix, and the multiplication law uses associativity of matrix-vector multiplication.

---

D64. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Hstab`

In the same context, for explicit $x:\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to E$, the subgroup

$$
\mathrm{Hstab}(R,\sigma,J,x)\le \mathrm{HA}(R,\sigma,J)
$$

is the stabilizer in `HA R σ J` of the tuple `ratTup R x` under the action from D63 with $n=1$.

---

D65. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HstabFin`

For the same $x$, the subgroup

$$
\mathrm{HstabFin}(R,\sigma,J,x)\le \mathrm{Hstab}(R,\sigma,J,x)
$$

consists of elements of `Hstab R σ J x` that also belong to `HFinIn R σ J`. Formally it is the subgroup of `Hstab R σ J x` obtained by intersecting `HFinIn R σ J` with `Hstab R σ J x`.

---

D66. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measHerm`

In the context with explicit $R$, explicit $\sigma$, explicit $n:\mathbb N$, and a topological-space structure on $R$, this instance gives the additive subgroup `HermR R σ n` the Borel measurable space.

---

D67. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsHaarH`

In the `HMeasures` context, with explicit number field $F$, explicit field $E$ with an $F$-algebra structure, explicit $\sigma:E\to_{\mathbb F}E$, explicit $M:\mathbb N$, explicit $J$, and explicit $\mu:\mathrm{Measure}(\mathrm{HA}(AF(F),\sigma,J))$, the predicate `IsHaarH μ` is the assertion that $\mu$ is a Haar measure on `HA (AF F) σ J`.

---

D68. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsFDH`

In the same context, with explicit $\mu$ and explicit $\mathfrak F\subseteq \mathrm{HA}(AF(F),\sigma,J)$, the predicate `IsFDH μ 𝔉` says that $\mathfrak F$ is a fundamental domain for the action of `HFinIn (AF F) σ J` on `HA (AF F) σ J` with respect to $\mu$.

---

D69. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdW`

In the `HMeasures` context, let $R$ be an explicit commutative $F$-algebra with a topological-space structure, let $\psi_R:R\to\mathbb C$, let $n:\mathbb N$, and let $\mu$ be a measure on

$$
\mathrm{Fin}\,n\to\mathrm{Fin}\,M\to R\otimes_F E.
$$

The predicate `SdW R ψR n μ` is

$$
\mathrm{SelfDual}\Bigl(\mu,\ (X,Y)\mapsto \psi_R(\mathrm{BR}(R,\sigma,J,X,Y))\Bigr).
$$

Thus $\mu$ is self-dual with respect to the pairing obtained by applying $\psi_R$ to the pairing `BR`.

---

D70. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdR`

For explicit commutative ring $R$ with topological and measurable structures, explicit $\psi_R:R\to\mathbb C$, and explicit $\nu:\mathrm{Measure}(R)$, the predicate `SdR R ψR ν` is

$$
\mathrm{SelfDual}\Bigl(\nu,\ (s,t)\mapsto \psi_R(st)\Bigr).
$$

This declaration does not depend on the surrounding $F,E,\sigma,M,J$.

---

D71. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdHerm`

In the `HMeasures` context, let $R$ be an explicit commutative $F$-algebra with a topological-space structure, let $\psi_R:R\to\mathbb C$, let $n:\mathbb N$, and let $\nu$ be a measure on `HermR R σ n`. The predicate `SdHerm R ψR n ν` is

$$
\mathrm{SelfDual}\Bigl(\nu,\ (S,T)\mapsto \psi_R(\mathrm{pairHerm}(R,\sigma,n,S,T))\Bigr).
$$

This declaration uses $\sigma$ but not $M$ or $J$.

---

D72. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsXbetaMeasure`

In the `HMeasures` context, let $\psi:AF(F)\to\mathbb C$ be an additive character, let $\beta:F$, and let

$$
\nu_X:\mathrm{Measure}\bigl(\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to AF(F)\otimes_F E\bigr).
$$

The predicate `IsXbetaMeasure ψ β νX` is the conjunction of the following conditions.

First, the set of tuples $X$ such that

$$
\mathrm{qR}(AF(F),\sigma,J)(X_0)
\ne
\mathrm{algebraMap}_{F\to AF(F)}(\beta)
$$

has $\nu_X$-measure zero.

Second, the following nested existence-and-universal property holds, expressed using `AllSome`.

1. There exists a measure $\mu_{\mathrm{inf}}$ on

$$
\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to Ainf(F)\otimes_F E
$$

such that

$$
\mathrm{SdW}(Ainf(F),\mathrm{psiInf}(F,\psi),1,\mu_{\mathrm{inf}}).
$$

For every such $\mu_{\mathrm{inf}}$:

2. There exists a measure $\nu_{\mathrm{inf}}$ on $Ainf(F)$ such that

$$
\mathrm{SdR}(Ainf(F),\mathrm{psiInf}(F,\psi),\nu_{\mathrm{inf}}).
$$

For every such $\nu_{\mathrm{inf}}$:

3. There exists a family $\mu_v$, where for each height-one place $v$, $\mu_v(v)$ is a measure on

$$
\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to Fv(F,v)\otimes_F E,
$$

such that for every $v$,

$$
\mathrm{SdW}(Fv(F,v),\mathrm{psiV}(F,\psi,v),1,\mu_v(v)).
$$

For every such family $\mu_v$:

4. There exists a family $\nu_v$, where for each $v$, $\nu_v(v)$ is a measure on $Fv(F,v)$, such that for every $v$,

$$
\mathrm{SdR}(Fv(F,v),\mathrm{psiV}(F,\psi,v),\nu_v(v)).
$$

For every such family $\nu_v$:

5. There exists a function

$$
\mathrm{fib}_{\mathrm{inf}}:Ainf(F)\to
\mathrm{Measure}\bigl(\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to Ainf(F)\otimes_F E\bigr)
$$

such that

$$
\mathrm{IsFibreFamily}\bigl(
\mu_{\mathrm{inf}},
X\mapsto \mathrm{qR}(Ainf(F),\sigma,J)(X_0),
\mathrm{id},
\mathrm{Set.univ},
\nu_{\mathrm{inf}},
\{c:Ainf(F)\mid \forall w,\ c(w)\ne0\},
\mathrm{fib}_{\mathrm{inf}}
\bigr).
$$

For every such $\mathrm{fib}_{\mathrm{inf}}$:

6. There exists a family $\mathrm{fib}_v$, where for each $v$,

$$
\mathrm{fib}_v(v):Fv(F,v)\to
\mathrm{Measure}\bigl(\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to Fv(F,v)\otimes_F E\bigr),
$$

such that for every $v$,

$$
\mathrm{IsFibreFamily}\bigl(
\mu_v(v),
X\mapsto \mathrm{qR}(Fv(F,v),\sigma,J)(X_0),
\mathrm{id},
\mathrm{Set.univ},
\nu_v(v),
\{c\mid c\ne0\},
\mathrm{fib}_v(v)
\bigr).
$$

For every such family $\mathrm{fib}_v$:

7. For every $d:\mathbb N$, every $F$-basis $b:\mathrm{Basis}(\mathrm{Fin}\,d,E)$, every function

$$
\Phi:(\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to AF(F)\otimes_F E)\to\mathbb C,
$$

every

$$
\Phi_{\mathrm{inf}}:(\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to Ainf(F)\otimes_F E)\to\mathbb C,
$$

every

$$
\Phi_f:(\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to Af(F)\otimes_F E)\to\mathbb C,
$$

and every

$$
\Phi_v:\forall v,\ (\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to Fv(F,v)\otimes_F E)\to\mathbb C,
$$

if

- $\Phi_{\mathrm{inf}}$ is continuous,
- $\Phi_{\mathrm{inf}}$ has compact support,
- `IsPureFin b Φf Φv`,
- `IsProdInfFin Φ Φinf Φf`,

then:

- $\Phi$ is integrable with respect to $\nu_X$;
- the family

$$
v\longmapsto
\int_X \Phi_v(v)(X)\,
d\bigl(\mathrm{fib}_v(v)(\mathrm{algebraMap}_{F\to Fv(F,v)}(\beta))\bigr)
$$

is multipliable;
- and

$$
\int_X \Phi(X)\,d\nu_X
=
\left(
\int_X \Phi_{\mathrm{inf}}(X)\,
d\bigl(\mathrm{fib}_{\mathrm{inf}}(\mathrm{algebraMap}_{F\to Ainf(F)}(\beta))\bigr)
\right)
\cdot
\prod'_{v}
\int_X \Phi_v(v)(X)\,
d\bigl(\mathrm{fib}_v(v)(\mathrm{algebraMap}_{F\to Fv(F,v)}(\beta))\bigr).
$$

---

D73. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCompatible`

In the `HMeasures` context, let

$$
x:\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to E,
$$

let $\mu$ be a measure on $\mathrm{HA}(AF(F),\sigma,J)$, let $\mu'$ be a measure on

$$
\mathrm{Hstab}(AF(F),\sigma,J,x),
$$

and let $\nu_X$ be a measure on

$$
\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to AF(F)\otimes_F E.
$$

The predicate `IsCompatible x μ μ' νX` says:

For every measurable function $f:\mathrm{HA}(AF(F),\sigma,J)\to\mathbb R_{\ge0}^{\mathrm{ENN}}$ and every function

$$
s:(\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to AF(F)\otimes_F E)
\to
\mathrm{HA}(AF(F),\sigma,J)
$$

such that for every tuple $y$,

$$
\bigl(\exists g:\mathrm{HA}(AF(F),\sigma,J),\ g\bullet \mathrm{ratTup}(AF(F),x)=y\bigr)
\implies
s(y)\bullet \mathrm{ratTup}(AF(F),x)=y,
$$

one has

$$
\int^-_{g} f(g)\,d\mu(g)
=
\int^-_{y}
\int^-_{h'\in \mathrm{Hstab}(AF(F),\sigma,J,x)}
f(s(y)\cdot h')\,d\mu'(h')\,d\nu_X(y),
$$

where $h'$ is coerced from the stabilizer subgroup to $\mathrm{HA}(AF(F),\sigma,J)$, and multiplication is the group multiplication there.
