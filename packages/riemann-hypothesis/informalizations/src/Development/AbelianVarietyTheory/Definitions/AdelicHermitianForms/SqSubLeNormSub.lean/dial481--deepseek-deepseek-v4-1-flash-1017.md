---
module: "src/Development/AbelianVarietyTheory/Definitions/AdelicHermitianForms/SqSubLeNormSub.lean"
declarations: ["GlobalTheory.QNorm.sqSub", "GlobalTheory.QNorm.normSub", "GlobalTheory.QNorm.mem_sqSub", "GlobalTheory.QNorm.mem_normSub", "GlobalTheory.QNorm.sqSub_le_normSub", "GlobalTheory.QNorm.hiUnits", "GlobalTheory.QNorm.EvenNorms", "GlobalTheory.QNorm.tFin", "GlobalTheory.QNorm.admitted", "GlobalTheory.QNorm.admitted.mono", "GlobalTheory.QNorm.IsQuad"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a672725a874c6bfcc074bb7ca02ce5dc92010f4720882e32a8c85ea318ad1d60", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 7, "verified": 11, "wrong": 0}
---

# Setting

The module is contained in the namespace `GlobalTheory.QNorm`, with `NumberField` and `IsDedekindDomain` opened, and with the scoped notation `WithZero` open. The whole section is noncomputable. All type parameters occurring in the declarations are Lean types in `Type` (i.e. universe level 0).

For a field $F$, write $F^\times$ for its unit group. “Is a square” means: there exists $y$ with $y^2$ equal to the given element. The valuation value monoid is written `ℤᵐ⁰`; `WithZero.exp` denotes the canonical map from $\mathbb Z$ to this value monoid, so `WithZero.exp(k)` is the valuation value attached to the integer $k$.

From D9 onward, $F$ is an explicit section variable of type `Type` with instances `[Field F]` and `[NumberField F]`. For a height-one prime $v$ of the ring of integers $\mathcal O_F$, write $F_v$ for `v.adicCompletion F`, write $\iota_v : F \to F_v$ for the algebra map, and write $v_F$ for `v.valuation F`. A `Finset (HeightOneSpectrum (𝓞 F))` is treated as a finite set of height-one primes. D17 redeclares its field parameter $F$ as an implicit type with the same `Field` and `NumberField` assumptions. D18 is independent of the number-field section variable.

## D1. `GlobalTheory.QNorm.sqSub`

For implicit types $F,L$ in `Type` with `[Field F]` and `[Field L]`, and for an explicit ring homomorphism $\varphi : F \to L$, the subgroup `sqSub φ` of $F^\times$ is defined by the carrier

$$
\{x \in F^\times \mid \varphi(x) \text{ is a square in } L\},
$$

where $x$ on the right is the underlying element of $F$. Its subgroup structure is proved using that $1$ is a square, that a product of squares is a square, and that the inverse of a square is a square.

## D2. `GlobalTheory.QNorm.normSub`

For implicit types $F,L$ in `Type` with `[Field F]` and `[Field L]`, and for explicit $\varphi : F \to L$ and $\delta : F$, the subgroup `normSub φ δ` of $F^\times$ has carrier

$$
\{x \in F^\times \mid \exists a,b\in L,\ \varphi(x)=a^2-\varphi(\delta)b^2\}.
$$

The subgroup closure is proved as follows. The identity uses $1=1^2-\varphi(\delta)0^2$. For multiplication, if

$$
\varphi(x)=a^2-\varphi(\delta)b^2,\qquad
\varphi(y)=c^2-\varphi(\delta)d^2,
$$

then

$$
\varphi(xy)= (ac+\varphi(\delta)bd)^2-\varphi(\delta)(ad+bc)^2.
$$

For inversion, if $\varphi(x)=a^2-\varphi(\delta)b^2$, then $\varphi(x)\ne 0$, and using $a/\varphi(x)$ and $b/\varphi(x)$ gives the required representation of $\varphi(x^{-1})$.

## D3. `GlobalTheory.QNorm.mem_sqSub`

For implicit fields $F,L$ in `Type`, explicit $\varphi : F \to L$, and explicit $x\in F^\times$,

$$
x\in \operatorname{sqSub}\varphi
\quad\Longleftrightarrow\quad
\operatorname{IsSquare}(\varphi(x)).
$$

The proof is immediate from the defining carrier of `sqSub`.

## D4. `GlobalTheory.QNorm.mem_normSub`

For implicit fields $F,L$ in `Type`, explicit $\varphi : F \to L$, explicit $\delta:F$, and explicit $x\in F^\times$,

$$
x\in \operatorname{normSub}\varphi\,\delta
\quad\Longleftrightarrow\quad
\exists a,b\in L,\ \varphi(x)=a^2-\varphi(\delta)b^2.
$$

The proof is immediate from the defining carrier of `normSub`.

## D5. `GlobalTheory.QNorm.sqSub_le_normSub`

For implicit fields $F,L$ in `Type` and explicit $\varphi:F\to L$, $\delta:F$,

$$
\operatorname{sqSub}\varphi \le \operatorname{normSub}\varphi\,\delta.
$$

The proof takes $x\in\operatorname{sqSub}\varphi$, so $\varphi(x)=r^2$ for some $r\in L$, and shows $x\in\operatorname{normSub}\varphi\,\delta$ using the representation

$$
\varphi(x)=r^2-\varphi(\delta)\cdot 0^2.
$$

## D6. `GlobalTheory.QNorm.sqs`

For an implicit type $G$ in `Type` with `[CommGroup G]` and an explicit subgroup $U\le G$, `sqs U` is the image of $U$ under the squaring homomorphism $g\mapsto g^2$. Equivalently,

$$
\operatorname{sqs}(U)=\{g\in G\mid \exists u\in U,\ u^2=g\}.
$$

## D7. `GlobalTheory.QNorm.hiUnits`

For an implicit field $K$ in `Type`, an explicit valuation $w:K\to \mathbb Z^{m0}$, and an explicit natural number $n$, the subgroup `hiUnits w n` of $K^\times$ has carrier

$$
\{x\in K^\times \mid w(x)=1 \ \text{and}\ w(x-1)\le \operatorname{WithZero.exp}(-n)\}.
$$

Here $n$ is regarded as an integer in $-n$. The subgroup structure is proved as follows. The element $1$ satisfies both conditions. For multiplication, if $x,y$ satisfy them, then $w(xy)=w(x)w(y)=1$, and

$$
xy-1=x(y-1)+(x-1),
$$

so the valuation bound follows from the ultrametric inequality and $w(x)=1$. For inversion, if $x$ satisfies them, then $w(x^{-1})=1$, and

$$
x^{-1}-1=-x^{-1}(x-1),
$$

so the same valuation bound holds.

## D8. `GlobalTheory.QNorm.EvenNorms`

For an implicit field $K$ in `Type`, an explicit valuation $w:K\to \mathbb Z^{m0}$, and an explicit $\Delta:K$, `EvenNorms w Δ` is the proposition

$$
\forall a,b\in K,\quad (a\ne 0\ \text{or}\ b\ne 0)
\ \Rightarrow\
\exists n\in\mathbb Z,\quad
w(a^2-\Delta b^2)=\operatorname{WithZero.exp}(2n).
$$

Thus for every pair $(a,b)$ not both zero, the value of $a^2-\Delta b^2$ is an even valuation value.

## D9. `GlobalTheory.QNorm.sUnits`

With the explicit section variable $F$ of type `Type` satisfying `[Field F]` and `[NumberField F]`, and with an explicit finite set $S$ of height-one primes of $\mathcal O_F$, the subgroup `sUnits F S` of $F^\times$ is defined by applying the standard `unit` subgroup construction to $S$ regarded as a set of height-one primes, with coefficient field $F$:

$$
\text{sUnits}_F(S)=(S:\operatorname{Set}(\operatorname{HeightOneSpectrum}(\mathcal O_F))).\operatorname{unit} F.
$$

Concretely, by D10, it is the subgroup of $F^\times$ consisting of those $x$ such that $v_F(x)=1$ for every height-one prime $v\notin S$.

## D10. `GlobalTheory.QNorm.mem_sUnits`

With the explicit section variable $F$ satisfying `[Field F]` and `[NumberField F]`, for an explicit finite set $S$ of height-one primes of $\mathcal O_F$ and explicit $x\in F^\times$,

$$
x\in \operatorname{sUnits}_F(S)
\quad\Longleftrightarrow\quad
\forall v:\operatorname{HeightOneSpectrum}(\mathcal O_F),\quad
v\notin S \Rightarrow v_F(x)=1.
$$

The proof is immediate from the definition of `sUnits`.

## D11. `GlobalTheory.QNorm.finSq`

With the explicit section variable $F$ satisfying `[Field F]` and `[NumberField F]`, and an explicit finite set $S$ of height-one primes of $\mathcal O_F$, the subgroup `finSq F S` of $F^\times$ is

$$
\operatorname{finSq}_F(S)
=
\bigcap_{v\in S}\operatorname{sqSub}(\iota_v),
$$

where $\iota_v:F\to F_v$ is the algebra map into the adic completion. Thus $x\in \operatorname{finSq}_F(S)$ exactly when, for every $v\in S$, the image of $x$ in $F_v$ is a square in $F_v$.

## D12. `GlobalTheory.QNorm.locSq`

With the explicit section variable $F$ satisfying `[Field F]` and `[NumberField F]`, and an explicit finite set $S$ of height-one primes of $\mathcal O_F$, the subgroup `locSq F S` of $F^\times$ is

$$
\operatorname{locSq}_F(S)
=
\operatorname{finSq}_F(S)
\cap
\bigcap_{\sigma:F\to \mathbb R}\operatorname{sqSub}(\sigma),
$$

where the second intersection is over all ring homomorphisms $\sigma:F\to\mathbb R$. Thus $x$ belongs exactly when its image is a square at every $v\in S$ and under every real embedding $\sigma:F\to\mathbb R$.

## D13. `GlobalTheory.QNorm.locNorm`

With the explicit section variable $F$ satisfying `[Field F]` and `[NumberField F]`, an explicit $\delta:F$, and an explicit finite set $S$ of height-one primes of $\mathcal O_F$, the subgroup `locNorm F δ S` of $F^\times$ is

$$
\operatorname{locNorm}_F(\delta,S)
=
\left(\bigcap_{v\in S}\operatorname{normSub}(\iota_v,\delta)\right)
\cap
\left(\bigcap_{\sigma:F\to\mathbb R}\operatorname{normSub}(\sigma,\delta)\right),
$$

where the second intersection is over all ring homomorphisms $\sigma:F\to\mathbb R$. Hence $x$ belongs exactly when, for every $v\in S$, there exist $a,b\in F_v$ with

$$
\iota_v(x)=a^2-\iota_v(\delta)b^2,
$$

and, for every real embedding $\sigma:F\to\mathbb R$, there exist $a,b\in\mathbb R$ with

$$
\sigma(x)=a^2-\sigma(\delta)b^2.
$$

## D14. `GlobalTheory.QNorm.tFin`

With the explicit section variable $F$ satisfying `[Field F]` and `[NumberField F]`, explicit $\delta:F$, and explicit finite set $S$ of height-one primes of $\mathcal O_F$, the natural number `tFin F δ S` is the `Set.ncard` of the set

$$
\{v:\operatorname{HeightOneSpectrum}(\mathcal O_F)\mid
v\in S\ \text{and}\ \neg\,\operatorname{IsSquare}(\iota_v(\delta))\}.
$$

Thus it is the cardinality of the set of primes in $S$ at which $\delta$ is not a square in the adic completion $F_v$.

## D15. `GlobalTheory.QNorm.tReal`

With the explicit section variable $F$ satisfying `[Field F]` and `[NumberField F]`, and explicit $\delta:F$, the natural number `tReal F δ` is the `Set.ncard` of the set

$$
\{\sigma:F\to\mathbb R \mid \sigma(\delta)<0\},
$$

where $\sigma$ ranges over ring homomorphisms. Thus it counts, via `Set.ncard`, the real embeddings at which $\delta$ has negative image.

## D16. `GlobalTheory.QNorm.admitted`

With the explicit section variable $F$ satisfying `[Field F]` and `[NumberField F]`, and an explicit finite set $S$ of height-one primes of $\mathcal O_F$, `admitted F S` is the proposition:
for every height-one prime $v$ of $\mathcal O_F$ with $v\notin S$,

$$
v_F(2)=1
$$

and there exists $\pi:F$ such that

$$
v_F(\pi)=\operatorname{WithZero.exp}(-1)
$$

and, for every height-one prime $w$ of $\mathcal O_F$ with $w\notin S$ and $w\ne v$,

$$
w_F(\pi)=1.
$$

The existential quantifier over $\pi$ and the inner universal quantifier over $w$ both occur inside the conclusion for the fixed $v$.

## D17. `GlobalTheory.QNorm.admitted.mono`

For an implicit type $F$ in `Type` with `[Field F]` and `[NumberField F]`, implicit finite sets $S,T$ of height-one primes of $\mathcal O_F$, explicit $h:\operatorname{admitted}_F(S)$, and explicit $h_{ST}:S\subseteq T$,

$$
\operatorname{admitted}_F(T).
$$

The proof fixes $v\notin T$. Since $S\subseteq T$, also $v\notin S$. Applying $h$ to $v$ gives $v_F(2)=1$, a witness $\pi:F$, the equality $v_F(\pi)=\operatorname{WithZero.exp}(-1)$, and the condition that $w_F(\pi)=1$ for every $w\notin S$ with $w\ne v$. The same data work for $T$: if $w\notin T$, then $w\notin S$, so the original condition applies. Hence `admitted F T`.

## D18. `GlobalTheory.QNorm.IsQuad`

For implicit types $F,E$ in `Type` with `[Field F]`, `[Field E]`, and `[Algebra F E]`, and for explicit $\delta:F$, $\theta:E$, and an $F$-algebra automorphism $\sigma:E\simeq_{\mathrm{Alg}[F]}E$, the structure `IsQuad δ θ σ` is a proposition with the following fields, in order:

1. `nonsq`: $\delta$ is not a square in $F$, i.e. $\neg\,\operatorname{IsSquare}(\delta)$.
2. `sq`: $\theta^2=\operatorname{algebraMap}(F,E)(\delta)$ in $E$.
3. `conj`: $\sigma(\theta)=-\theta$.
4. `span`: for every $x:E$, there exist $a,b:F$ such that
   

$$
x=\operatorname{algebraMap}(F,E)(a)+\operatorname{algebraMap}(F,E)(b)\cdot \theta.
$$

   Thus every element of $E$ is an $F$-linear combination of $1$ and $\theta$.
