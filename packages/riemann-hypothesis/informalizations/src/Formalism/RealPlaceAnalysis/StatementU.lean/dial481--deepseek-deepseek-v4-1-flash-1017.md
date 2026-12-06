---
module: "src/Formalism/RealPlaceAnalysis/StatementU.lean"
declarations: ["Formalism.REAL.LamOf", "Formalism.REAL.cvalR", "Formalism.REAL.KindA", "Formalism.REAL.Regime", "Formalism.REAL.coinv", "Formalism.REAL.Arr", "Formalism.REAL.CasOnCyc", "Formalism.REAL.Mult1", "Formalism.REAL.Coinv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f3ddba928a95a3d173588a5900f68a442c6e7db654b38f222c8e03f9cfa69407", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 42, "undecided": 22, "verified": 9, "wrong": 11}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.REAL`, with the scoped inner-product notation and `Finset` notation available. All finite sums below are over the indicated finite index types, usually `Fin n` or functions between them. `Fin n` is the type of natural numbers less than `n`, with its usual order. Submodules are complex submodules when the ambient type is a complex module.

Several declarations use universe-polymorphic types written `Type*`. In the propositions D23–D42, the quantified types such as `V` and `V'` are explicitly small types `Type`, not arbitrary-universe types, unless stated otherwise. The type `Arr V n j` is a type synonym in the universe of `V`, built as a PiLp type.

The account below cites reference declarations such as `rhoC`, `rhoN`, `nsq`, `kSpan`, `KHight`, `KStable`, `ew`, `isoPart`, `cyc`, `ckv`, `sgn`, `GlRel`, `IsUnitary`, `Cas`, `CasK`, and `KUnit` without redefining them.

---

## D1. `Formalism.REAL.LamOf`

For `n` implicit, and `ε : Fin n → Bool` and `lam : Fin n → ℝ` explicit, `LamOf ε lam` is the function `Fin n → ℝ` defined pointwise by

$$
(\mathrm{LamOf}\,\varepsilon\,\lambda)(a)
= \lambda(a) + \mathrm{rhoN}(\varepsilon)(a) - \mathrm{rhoC}(\varepsilon)(a).
$$

All operations are pointwise on functions.

---

## D2. `Formalism.REAL.cvalR`

For `n` implicit, and `ε : Fin n → Bool`, `lam : Fin n → ℝ` explicit, `cvalR ε lam` is the real number

$$
\mathrm{cvalR}(\varepsilon,\lambda)
= \mathrm{nsq}(\lambda) - \mathrm{nsq}(\mathrm{rhoC}(\varepsilon)+\mathrm{rhoN}(\varepsilon)).
$$

---

## D3. `Formalism.REAL.KindA`

Let `V` be an implicit universe-polymorphic type with implicit assumptions `[AddCommGroup V]` and `[Module ℂ V]`. Let `n` be implicit. The explicit parameters are

$$
\varepsilon : Fin n → Bool,\quad
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad
\lambda : Fin n → ℝ,\quad
u : V.
$$

`KindA ε E lam u` is the proposition

$$
\mathrm{KHight}\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,u
\ \wedge\
\mathrm{Cas}(E)(u) = (\mathrm{cvalR}(\varepsilon,\lambda):\mathbb C)\bullet u
\ \wedge\
\mathrm{FiniteDimensional}_{\mathbb C}(\mathrm{kSpan}\,\varepsilon\,E\,u).
$$

Here `Cas E` is applied to the vector `u`.

---

## D4. `Formalism.REAL.Regime`

For `n` implicit and explicit parameters `ε : Fin n → Bool`, `lam : Fin n → ℝ`, `g : ℝ`, the proposition `Regime ε lam g` states:

$$
\begin{aligned}
&\forall a\,b:Fin n,\quad a<b \to \varepsilon(a)\ne\varepsilon(b) \to g \le \lambda(a)-\lambda(b),\\
&(n:\mathbb R)^3+2 < 2g,\\
&2(n:\mathbb R) < g.
\end{aligned}
$$

---

## D5. `Formalism.REAL.pfil`

Let `V` be an implicit universe-polymorphic type with implicit `[AddCommGroup V]` and `[Module ℂ V]`; let `n` be implicit. The explicit parameters are

$$
\varepsilon : Fin n → Bool,\quad
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad
u : V,\quad
j : \mathbb N.
$$

`pfil ε E u j` is the complex submodule of `V` spanned by all vectors `x` for which there exist a list

$$
w : \mathrm{List}(Fin n \times Fin n)
$$

and a vector `y` such that:
- the length of `w` is at most `j`;
- every pair `p` in `w` satisfies `ε(p.1) ≠ ε(p.2)`;
- `y ∈ kSpan ε E u`;
- `x = ew E w y`.

Thus it is the span of vectors obtained from `kSpan ε E u` by words of length at most `j` using only pairs whose two `ε`-values differ.

---

## D6. `Formalism.REAL.coinv`

With `V` implicit universe-polymorphic, `[AddCommGroup V]`, `[Module ℂ V]`, and `n` implicit, the explicit parameters are

$$
\varepsilon : Fin n → Bool,\quad
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad
\Lambda : Fin n → ℝ,\quad
U : \mathrm{Submodule}_{\mathbb C}(V).
$$

`coinv ε E Λ U` is the complex submodule spanned by the union of the following two sets:

$$
\{y \mid \exists a\,b,\ a<b \wedge \varepsilon(a)=\varepsilon(b)
\wedge \exists x\in U,\ y=E(b,a)(x)\}
$$

and

$$
\{y \mid \exists a,\ \exists x\in U,\ 
y=E(a,a)(x)-(\Lambda(a):\mathbb C)\bullet x\}.
$$

---

## D7. `Formalism.REAL.Arr`

For explicit `V : Type*` and `n j : ℕ`, `Arr V n j` is the PiLp type

$$
\mathrm{PiLp}_2\bigl(\lambda \alpha : Fin j \to Fin n \times Fin n,\ V\bigr).
$$

Concretely, it is the type of functions from `Fin j → Fin n × Fin n` to `V`, equipped with the `2`-PiLp structure. It is an abbreviation, not a new inductive type.

---

## D8. `Formalism.REAL.arrOf`

For explicit `V : Type*`, implicit `[AddCommGroup V]` and `[Module ℂ V]`, and explicit `n j : ℕ`, `arrOf V n j` is the complex-linear map

$$
Arr(V,n,j) \longrightarrow (Fin j \to Fin n \times Fin n) \to V
$$

underlying the canonical `WithLp` linear equivalence from the `2`-PiLp type to the ordinary function type. It forgets the PiLp packaging and returns the underlying function.

---

## D9. `Formalism.REAL.arrTo`

Under the same assumptions and explicit parameters as D8, `arrTo V n j` is the inverse complex-linear map

$$
((Fin j \to Fin n \times Fin n) \to V) \longrightarrow Arr(V,n,j).
$$

It is the inverse of `arrOf V n j`, packaged as a linear map.

---

## D10. `Formalism.REAL.factorAction`

Let `V` be implicit universe-polymorphic with `[AddCommGroup V]` and `[Module ℂ V]`; let `n,j` be implicit. The explicit parameters are

$$
i : Fin j,\quad c,d : Fin n.
$$

`factorAction i c d` is a complex endomorphism of `Arr V n j`. For an array `F` and a tuple

$$
\alpha : Fin j \to Fin n \times Fin n,
$$

write `α_i = (r,s)`. Then the `α`-coordinate of `factorAction i c d F` is

$$
\begin{cases}
F(\alpha[i\mapsto(d,s)]) & \text{if } r=c,\\
0 & \text{if } r\ne c,
\end{cases}
-
\begin{cases}
F(\alpha[i\mapsto(r,c)]) & \text{if } s=d,\\
0 & \text{if } s\ne d.
\end{cases}
$$

Here `α[i↦...]` means updating the `i`-th coordinate and leaving all other coordinates fixed. Thus it changes the first entry of the `i`-th pair from `c` to `d`, and subtracts the change of the second entry from `d` to `c`.

---

## D11. `Formalism.REAL.ptE`

Let `V` be implicit universe-polymorphic with `[AddCommGroup V]` and `[Module ℂ V]`; let `n,j` be implicit. The explicit parameters are

$$
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad c,d : Fin n.
$$

`ptE E c d` is the endomorphism of `Arr V n j` acting pointwise by `E c d`: for every array `F` and every tuple `α`,

$$
(\mathrm{ptE}\,E\,c\,d\,F)(\alpha)=E(c,d)(F(\alpha)).
$$

---

## D12. `Formalism.REAL.arrE`

Let `V` be implicit universe-polymorphic with `[AddCommGroup V]` and `[Module ℂ V]`; let `n` be implicit. The explicit parameters are

$$
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad j : \mathbb N.
$$

`arrE E j` is the family of endomorphisms

$$
Fin n → Fin n → \mathrm{End}_{\mathbb C}(Arr V n j)
$$

defined by

$$
(\mathrm{arrE}\,E\,j)(c,d)
=
\sum_{i:Fin j} \mathrm{factorAction}(i,c,d)
+
\mathrm{ptE}(E,c,d).
$$

So it combines all position-changing factor actions with a pointwise action of `E c d`.

---

## D13. `Formalism.REAL.positionsE`

For explicit `V : Type*`, implicit `[AddCommGroup V]` and `[Module ℂ V]`, and explicit `n,j : ℕ`, `positionsE V n j` is the family

$$
Fin n → Fin n → \mathrm{End}_{\mathbb C}(Arr V n j)
$$

defined by

$$
(\mathrm{positionsE}\,V\,n\,j)(c,d)
=
\sum_{i:Fin j} \mathrm{factorAction}(i,c,d).
$$

It is the position-changing part of `arrE`, without the pointwise `ptE` term.

---

## D14. `Formalism.REAL.OmS`

Let `V` be implicit universe-polymorphic with `[AddCommGroup V]` and `[Module ℂ V]`; let `n,j` be implicit. The explicit parameters are

$$
\varepsilon : Fin n → Bool,\quad
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad
i : Fin j.
$$

`OmS ε E i` is the endomorphism of `Arr V n j`

$$
\sum_{c:Fin n}\sum_{d:Fin n}
\begin{cases}
\mathrm{factorAction}(i,c,d)\circ \mathrm{ptE}(E,d,c), & \text{if }\varepsilon(c)=\varepsilon(d),\\
0, & \text{if }\varepsilon(c)\ne\varepsilon(d).
\end{cases}
$$

Here composition is endomorphism multiplication: first apply `ptE E d c`, then `factorAction i c d`.

---

## D15. `Formalism.REAL.thetaA`

Let `V` be implicit universe-polymorphic with `[AddCommGroup V]` and `[Module ℂ V]`; let `n` be implicit. The explicit parameters are

$$
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad j : \mathbb N.
$$

`thetaA E j` is the complex-linear map

$$
Arr V n j \longrightarrow V
$$

defined by

$$
\Theta_j(F)
=
\sum_{\alpha : Fin j \to Fin n\times Fin n}
\mathrm{ew}\bigl(E,\,(\mathrm{List.ofFn}\,\alpha)^{\mathrm{rev}}\bigr)\bigl(F(\alpha)\bigr).
$$

Thus, for each tuple `α`, it takes the `α`-coordinate of `F` and applies the word obtained from `α` in reverse order, then sums over all tuples.

---

## D16. `Formalism.REAL.permArr`

For explicit `V : Type*`, implicit `[AddCommGroup V]` and `[Module ℂ V]`, explicit `n : ℕ`, implicit `j : ℕ`, and explicit `σ : Equiv.Perm (Fin j)`, `permArr V n σ` is the endomorphism of `Arr V n j` whose action is

$$
(\mathrm{permArr}\,V\,n\,\sigma\,F)(\alpha)
=
F(\alpha\circ \sigma).
$$

So it permutes the `j` coordinates of an array by precomposing the tuple `α` with the permutation `σ`.

---

## D17. `Formalism.REAL.symSub`

For explicit `V : Type*`, implicit `[AddCommGroup V]` and `[Module ℂ V]`, and explicit `n,j : ℕ`, `symSub V n j` is the complex submodule of `Arr V n j`

$$
\bigcap_{\sigma : \mathrm{Equiv.Perm}(Fin j)}
\ker(\mathrm{permArr}\,V\,n\,\sigma - 1).
$$

Thus it consists exactly of arrays fixed by every permutation of their `j` positions.

---

## D18. `Formalism.REAL.arrV0`

Let `V` be implicit universe-polymorphic with `[AddCommGroup V]` and `[Module ℂ V]`; let `n` be implicit. The explicit parameters are

$$
\varepsilon : Fin n → Bool,\quad
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad
u : V,\quad
j : \mathbb N.
$$

`arrV0 ε E u j` is the complex submodule of `Arr V n j` defined as

$$
\bigcap_{\alpha : Fin j \to Fin n\times Fin n}
\mathrm{comap}\bigl(S_\alpha,\, \alpha\text{-projection}\bigr),
$$

where

$$
S_\alpha=
\begin{cases}
\mathrm{kSpan}\,\varepsilon\,E\,u, & 
\text{if for all }i,\ \varepsilon((\alpha_i)_1)\ne \varepsilon((\alpha_i)_2),\\
\bot, & \text{otherwise}.
\end{cases}
$$

Equivalently, an array `F` belongs to `arrV0 ε E u j` iff for every tuple `α`:
- if every pair in `α` has unequal `ε`-values, then `F(α) ∈ kSpan ε E u`;
- if some pair in `α` has equal `ε`-values, then `F(α)=0`.

---

## D19. `Formalism.REAL.sliceLin`

For explicit `V : Type*`, implicit `[AddCommGroup V]` and `[Module ℂ V]`, explicit `n : ℕ`, implicit `j : ℕ`, and explicit

$$
\alpha' : Fin j \to Fin n\times Fin n,
$$

`sliceLin V n α'` is the complex-linear map

$$
Arr V n (j+1) \longrightarrow Arr V n 1.
$$

For an array `F` and a one-entry tuple `β : Fin 1 → Fin n×Fin n`, its value is

$$
(\mathrm{sliceLin}\,V\,n\,\alpha'\,F)(\beta)
=
F(\mathrm{Fin.cons}(\beta(0),\alpha')).
$$

So it fixes the suffix `α'` of length `j` and varies only the first entry.

---

## D20. `Formalism.REAL.Vplus`

Let `V` be implicit universe-polymorphic with `[AddCommGroup V]` and `[Module ℂ V]`; let `n` be implicit. The explicit parameters are

$$
\varepsilon : Fin n → Bool,\quad
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad
\Lambda : Fin n → ℝ,\quad
u : V.
$$

`Vplus ε E Λ u` is the submodule of `Arr V n 1`

$$
\mathrm{isoPart}\bigl(\varepsilon,\ \mathrm{arrE}\,E\,1,\ T_+,\ \mathrm{arrV0}\,\varepsilon\,E\,u\,1\bigr),
$$

where

$$
T_+ =
\{\mu : Fin n→ℝ \mid \exists a\,b,\ a<b,\ \varepsilon(a)\ne\varepsilon(b),\ 
\mu = \Lambda + \mathrm{root}(a,b)\}.
$$

Thus it is the part of `arrV0 ε E u 1` whose highest weights lie in the set of `Λ + root a b` with `a<b` and `ε(a)≠ε(b)`.

---

## D21. `Formalism.REAL.Vminus`

Under the same assumptions and explicit parameters as D20, `Vminus ε E Λ u` is defined by the same `isoPart` construction but with

$$
T_- =
\{\mu : Fin n→ℝ \mid \exists a\,b,\ b<a,\ \varepsilon(a)\ne\varepsilon(b),\
\mu = \Lambda + \mathrm{root}(a,b)\}.
$$

So it uses the opposite order condition `b<a`.

---

## D22. `Formalism.REAL.Nset`

Let `V` be implicit universe-polymorphic with `[AddCommGroup V]` and `[Module ℂ V]`; let `n` be implicit. The explicit parameters are

$$
\varepsilon : Fin n → Bool,\quad
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad
\Lambda : Fin n → ℝ,\quad
u : V,\quad
j : \mathbb N.
$$

`Nset ε E Λ u j` is the submodule of `Arr V n (j+1)`

$$
\mathrm{arrV0}\,\varepsilon\,E\,u\,(j+1)
\cap
\mathrm{symSub}\,V\,n\,(j+1)
\cap
\bigcap_{\alpha' : Fin j \to Fin n\times Fin n}
\mathrm{comap}\bigl(Vplus\,\varepsilon\,E\,\Lambda\,u,\ \mathrm{sliceLin}\,V\,n\,\alpha'\bigr).
$$

Thus an array `F` lies in `Nset ε E Λ u j` iff it lies in `arrV0`, is symmetric under all permutations of its `j+1` positions, and every one-entry slice obtained by fixing a suffix `α'` lies in `Vplus ε E Λ u`.

---

## D23. `Formalism.REAL.CasOnCyc`

`CasOnCyc` is the proposition:
For every small type `V` with `[AddCommGroup V]` and `[Module ℂ V]`, for every `n`, every

$$
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),
$$

every `c : ℂ`, and every `u : V`, if `GlRel E` holds and

$$
\mathrm{Cas}(E)(u)=c\bullet u,
$$

then for every `x ∈ cyc E u`,

$$
\mathrm{Cas}(E)(x)=c\bullet x.
$$

So an eigenvector of `Cas E` with eigenvalue `c` forces every vector in its cyclic module for `E` to be an eigenvector with the same eigenvalue.

---

## D24. `Formalism.REAL.PfilFacts`

`PfilFacts` is the proposition: for every small type `V` with `[AddCommGroup V]` and `[Module ℂ V]`, every `n`, every `ε`, every

$$
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),
$$

and every `u : V`, if `GlRel E` holds, then all of the following hold:
1. $\mathrm{pfil}\,\varepsilon\,E\,u\,0 = \mathrm{kSpan}\,\varepsilon\,E\,u$.
2. For every `j`, $\mathrm{pfil}\,\varepsilon\,E\,u\,j \le \mathrm{pfil}\,\varepsilon\,E\,u\,(j+1)$.
3. For every `j`, the submodule $\mathrm{pfil}\,\varepsilon\,E\,u\,j$ is `KStable` for `ε` and `E`.
4. For every `j`, every `a,b : Fin n`, and every $x∈\mathrm{pfil}\,\varepsilon\,E\,u\,j$,
   

$$
E(a,b)(x)∈\mathrm{pfil}\,\varepsilon\,E\,u\,(j+1).
$$

5. For every `j`, $\mathrm{pfil}\,\varepsilon\,E\,u\,j \le \mathrm{cyc}\,E\,u$.
6. For every $x∈\mathrm{cyc}\,E\,u$, there exists `j` such that $x∈\mathrm{pfil}\,\varepsilon\,E\,u\,j$.
7. If $\mathrm{kSpan}\,\varepsilon\,E\,u$ is finite-dimensional over `ℂ`, then for every `j`, $\mathrm{pfil}\,\varepsilon\,E\,u\,j$ is finite-dimensional over `ℂ`.

---

## D25. `Formalism.REAL.ArrModule`

`ArrModule` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every

$$
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),
$$

and every `j`, the following conjunction holds:
1. If `GlRel E`, then both `GlRel (arrE E j)` holds and for every `c,d : Fin n` and every $F : Arr V n j$,
   

$$
\Theta_j((\mathrm{arrE}\,E\,j)(c,d)(F))
   =
   E(c,d)(\Theta_j(F)),
$$

   where $\Theta_j=\mathrm{thetaA}\,E\,j$.
2. If `IsUnitary ε E`, then `KUnit ε (arrE E j)` holds.

---

## D26. `Formalism.REAL.ThetaFil`

`ThetaFil` is the proposition: for every small type `V` with `[AddCommGroup V]` and `[Module ℂ V]`, every `n`, every `ε`, every

$$
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),
$$

and every `u : V`, if `GlRel E` holds, then:
1. For every `j` and every $F∈\mathrm{arrV0}\,\varepsilon\,E\,u\,j$,
   

$$
\Theta_j(F)∈\mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

2. For every `j`,
   

$$
\mathrm{pfil}\,\varepsilon\,E\,u\,(j+1)
   \le
   \bigl(\mathrm{arrV0}\,\varepsilon\,E\,u\,(j+1)\bigr).\mathrm{map}(\Theta_{j+1})
   \sqcup
   \mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

3. For every `j`, every $F∈\mathrm{arrV0}\,\varepsilon\,E\,u\,(j+1)$, and every permutation $\sigma : \mathrm{Equiv.Perm}(Fin(j+1))$,
   

$$
\Theta_{j+1}(\mathrm{permArr}\,V\,n\,\sigma\,F)-\Theta_{j+1}(F)
   ∈
   \mathrm{pfil}\,\varepsilon\,E\,u\,j.
$$

---

## D27. `Formalism.REAL.HVCoeff`

`HVCoeff` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `Λ,μ : Fin n → ℝ`, every `u : V`, and every `F : Arr V n 1`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{KHight}\,\varepsilon\,E\,\Lambda\,u,\quad
F∈\mathrm{arrV0}\,\varepsilon\,E\,u\,1,\quad
\mathrm{KHight}\,\varepsilon\,(\mathrm{arrE}\,E\,1)\,\mu\,F,\quad
F\ne 0,
$$

then there exist `a,b : Fin n` such that

$$
\varepsilon(a)\ne\varepsilon(b)
\quad\text{and}\quad
\mu=\Lambda+\mathrm{root}(a,b).
$$

---

## D28. `Formalism.REAL.TypesSplit`

`TypesSplit` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `Λ : Fin n → ℝ`, and every `u : V`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{KHight}\,\varepsilon\,E\,\Lambda\,u,\quad
\mathrm{FiniteDimensional}_{\mathbb C}(\mathrm{kSpan}\,\varepsilon\,E\,u),
$$

then
1. for every $F∈Vplus\,\varepsilon\,E\,\Lambda\,u$ and every $G∈Vminus\,\varepsilon\,E\,\Lambda\,u$,
   

$$
\langle F,G\rangle_{\mathbb C}=0;
$$

2. 

$$
Vplus\,\varepsilon\,E\,\Lambda\,u
   \sqcup
   Vminus\,\varepsilon\,E\,\Lambda\,u
   =
   \mathrm{arrV0}\,\varepsilon\,E\,u\,1.
$$

Here the inner product is the one on `Arr V n 1`.

---

## D29. `Formalism.REAL.ThetaMinus`

`ThetaMinus` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `lam : Fin n → ℝ`, every `g : ℝ`, and every `u : V`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{Regime}\,\varepsilon\,\lambda\,g,\quad
\mathrm{KindA}\,\varepsilon\,E\,\lambda\,u,
$$

then for every

$$
F∈Vminus\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,u,
$$

one has

$$
\Theta_1(F)=0,
$$

where $\Theta_1=\mathrm{thetaA}\,E\,1$.

---

## D30. `Formalism.REAL.OmPlus`

`OmPlus` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `lam : Fin n → ℝ`, every `g : ℝ`, and every `u : V`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{KHight}\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,u,\quad
\mathrm{FiniteDimensional}_{\mathbb C}(\mathrm{kSpan}\,\varepsilon\,E\,u),
$$

and for all `a<b` with `ε(a)≠ε(b)` one has $g\le \lambda(a)-\lambda(b)$, then for every

$$
F∈Vplus\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,u,
$$

the inequality

$$
(g-2(n:\mathbb R))\,\|F\|^2
\le
\operatorname{Re}\bigl(\langle F,\, \mathrm{OmS}\,\varepsilon\,E\,0\,F\rangle_{\mathbb C}\bigr)
$$

holds, where `0 : Fin 1`.

---

## D31. `Formalism.REAL.CasArr`

`CasArr` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `Λ : Fin n → ℝ`, every `u : V`, and every `j`, the following two statements hold.

1. If `GlRel E` and $\mathrm{KHight}\,\varepsilon\,E\,\Lambda\,u$, then for every $F∈\mathrm{arrV0}\,\varepsilon\,E\,u\,j$,

$$
\begin{aligned}
&\mathrm{CasK}\,\varepsilon\,(\mathrm{arrE}\,E\,j)\,(F)\\
&=
\mathrm{CasK}\,\varepsilon\,(\mathrm{positionsE}\,V\,n\,j)\,(F)
+
((\mathrm{ckv}\,\varepsilon\,\Lambda):\mathbb C)\bullet F
+
(2:\mathbb C)\bullet
\sum_{i:Fin j} \mathrm{OmS}\,\varepsilon\,E\,i\,(F).
\end{aligned}
$$

2. For every $F : Arr V n j$,

$$
0\le
\operatorname{Re}\bigl(\langle F,\,
\mathrm{CasK}\,\varepsilon\,(\mathrm{positionsE}\,V\,n\,j)\,(F)
\rangle_{\mathbb C}\bigr).
$$

---

## D32. `Formalism.REAL.OmSymSlice`

`OmSymSlice` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `j`, and every $F : Arr V n (j+1)$, the following two statements hold.

1. If $F∈\mathrm{symSub}\,V\,n\,(j+1)$, then for every $i:Fin(j+1)$,
   

$$
\langle F,\mathrm{OmS}\,\varepsilon\,E\,i\,F\rangle_{\mathbb C}
   =
   \langle F,\mathrm{OmS}\,\varepsilon\,E\,0\,F\rangle_{\mathbb C}.
$$

2. 

$$
\langle F,\mathrm{OmS}\,\varepsilon\,E\,0\,F\rangle_{\mathbb C}
   =
   \sum_{\alpha' : Fin j \to Fin n\times Fin n}
   \langle
   \mathrm{sliceLin}\,V\,n\,\alpha'\,F,\,
   \mathrm{OmS}\,\varepsilon\,E\,0\,
   (\mathrm{sliceLin}\,V\,n\,\alpha'\,F)
   \rangle_{\mathbb C}.
$$

---

## D33. `Formalism.REAL.NStable`

`NStable` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `Λ : Fin n → ℝ`, every `u : V`, and every `j`,

$$
\mathrm{KStable}\,\varepsilon\,(\mathrm{arrE}\,E\,(j+1))\,
(\mathrm{Nset}\,\varepsilon\,E\,\Lambda\,u\,j)
$$

holds. Explicitly, for all `a,b : Fin n` with `ε(a)=ε(b)`, the endomorphism $(\mathrm{arrE}\,E\,(j+1))(a,b)$ maps `Nset ε E Λ u j` into itself.

---

## D34. `Formalism.REAL.NPos`

`NPos` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `lam : Fin n → ℝ`, every `g : ℝ`, every `u : V`, and every `j`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{KHight}\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,u,\quad
\mathrm{FiniteDimensional}_{\mathbb C}(\mathrm{kSpan}\,\varepsilon\,E\,u),
$$

and for all `a<b` with `ε(a)≠ε(b)` one has $g\le \lambda(a)-\lambda(b)$, then for every

$$
F∈\mathrm{Nset}\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,u\,j,
$$

the inequality

$$
\bigl(\mathrm{ckv}\,\varepsilon\,(\mathrm{LamOf}\,\varepsilon\,\lambda)
+
2((j:\mathbb R)+1)(g-2(n:\mathbb R))\bigr)\|F\|^2
\le
\operatorname{Re}\bigl(
\langle F,\,
\mathrm{CasK}\,\varepsilon\,(\mathrm{arrE}\,E\,(j+1))\,F
\rangle_{\mathbb C}
\bigr)
$$

holds.

---

## D35. `Formalism.REAL.ThetaOntoN`

`ThetaOntoN` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `lam : Fin n → ℝ`, every `g : ℝ`, every `u : V`, and every `j`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{Regime}\,\varepsilon\,\lambda\,g,\quad
\mathrm{KindA}\,\varepsilon\,E\,\lambda\,u,
$$

then for every $F∈\mathrm{arrV0}\,\varepsilon\,E\,u\,(j+1)$, there exists

$$
F'∈\mathrm{Nset}\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,u\,j
$$

such that

$$
\Theta_{j+1}(F)-\Theta_{j+1}(F')
∈
\mathrm{pfil}\,\varepsilon\,E\,u\,j,
$$

where $\Theta_{j+1}=\mathrm{thetaA}\,E\,(j+1)$.

---

## D36. `Formalism.REAL.Mult1`

`Mult1` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `lam : Fin n → ℝ`, every `g : ℝ`, and every `u : V`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{Regime}\,\varepsilon\,\lambda\,g,\quad
\mathrm{KindA}\,\varepsilon\,E\,\lambda\,u,
$$

then for every $x∈\mathrm{cyc}\,E\,u$, if

$$
\mathrm{KHight}\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,x,
$$

then there exists `c : ℂ` such that $x=c\bullet u$.

---

## D37. `Formalism.REAL.Coinv`

`Coinv` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `lam : Fin n → ℝ`, every `g : ℝ`, and every `u : V`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{Regime}\,\varepsilon\,\lambda\,g,\quad
\mathrm{KindA}\,\varepsilon\,E\,\lambda\,u,
$$

then for every $x∈\mathrm{cyc}\,E\,u$, there exists `c : ℂ` such that

$$
x-c\bullet u
∈
\mathrm{coinv}\,\varepsilon\,E\,(\mathrm{LamOf}\,\varepsilon\,\lambda)\,(\mathrm{cyc}\,E\,u).
$$

---

## D38. `Formalism.REAL.CoinvFun`

`CoinvFun` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `lam : Fin n → ℝ`, every `g : ℝ`, every `u : V`, and every complex-linear functional

$$
\ell : V \to_{\mathbb C} \mathbb C,
$$

if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{Regime}\,\varepsilon\,\lambda\,g,\quad
\mathrm{KindA}\,\varepsilon\,E\,\lambda\,u,
$$

and if

$$
\forall a\,b,\ a<b \to \varepsilon(a)=\varepsilon(b) \to
\forall x∈\mathrm{cyc}\,E\,u,\ \ell(E(b,a)(x))=0,
$$

and if

$$
\forall a,\ \forall x∈\mathrm{cyc}\,E\,u,\ 
\ell(E(a,a)(x))
=
((\mathrm{LamOf}\,\varepsilon\,\lambda)(a):\mathbb C)\,\ell(x),
$$

then for every $x∈\mathrm{cyc}\,E\,u$,

$$
\ell(x)\,((\|u\|^2:\mathbb R):\mathbb C)
=
\ell(u)\,\langle u,x\rangle_{\mathbb C}.
$$

---

## D39. `Formalism.REAL.InvFormUniq`

`InvFormUniq` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `lam : Fin n → ℝ`, every `g : ℝ`, every `u : V`, and every map

$$
B : V \to_{\mathbb C}^{\star} (V \to_{\mathbb C}\mathbb C),
$$

i.e. a form conjugate-linear in the first variable and linear in the second, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{Regime}\,\varepsilon\,\lambda\,g,\quad
\mathrm{KindA}\,\varepsilon\,E\,\lambda\,u,
$$

and if for all `a,b : Fin n` and all $x,y∈\mathrm{cyc}\,E\,u$,

$$
B(E(a,b)(x),y)
=
(\mathrm{sgn}\,\varepsilon\,a\,b:\mathbb C)\,
B(x,E(b,a)(y)),
$$

then for all $x,y∈\mathrm{cyc}\,E\,u$,

$$
B(x,y)\,((\|u\|^2:\mathbb R):\mathbb C)
=
B(u,u)\,\langle x,y\rangle_{\mathbb C}.
$$

---

## D40. `Formalism.REAL.UnivGram`

`UnivGram` is the proposition: for every two small types `V,V'` with `[NormedAddCommGroup V]`, `[InnerProductSpace ℂ V]`, `[NormedAddCommGroup V']`, `[InnerProductSpace ℂ V']`, every `n`, every `ε`, every

$$
E : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V),\quad
E' : Fin n → Fin n → \mathrm{End}_{\mathbb C}(V'),
$$

every `lam : Fin n → ℝ`, every `g : ℝ`, every `u : V`, and every `u' : V'`, if

$$
\begin{aligned}
&\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{GlRel}\,E',\quad
\mathrm{IsUnitary}\,\varepsilon\,E',\\
&\mathrm{Regime}\,\varepsilon\,\lambda\,g,\quad
\mathrm{KindA}\,\varepsilon\,E\,\lambda\,u,\quad
\mathrm{KindA}\,\varepsilon\,E'\,\lambda\,u',\quad
\|u\|=\|u'\|,
\end{aligned}
$$

then for every list $w : \mathrm{List}(Fin n \times Fin n)$,

$$
\langle u,\mathrm{ew}\,E\,w\,u\rangle_{\mathbb C}
=
\langle u',\mathrm{ew}\,E'\,w\,u'\rangle_{\mathbb C}.
$$

---

## D41. `Formalism.REAL.UIso`

`UIso` is the proposition: under the same quantified assumptions and hypotheses as in D40, there exists a complex-linear map

$$
T : V \to_{\mathbb C} V'
$$

such that:
1. $T(u)=u'$.
2. For every $x∈\mathrm{cyc}\,E\,u$, one has $T(x)∈\mathrm{cyc}\,E'\,u'$, and for every `a,b : Fin n`,
   

$$
T(E(a,b)(x))=E'(a,b)(T(x)).
$$

3. For every $x,y∈\mathrm{cyc}\,E\,u$,
   

$$
\langle T(x),T(y)\rangle_{\mathbb C}
   =
   \langle x,y\rangle_{\mathbb C}.
$$

4. 

$$
\mathrm{cyc}\,E'\,u'
   \le
   (\mathrm{cyc}\,E\,u).\mathrm{map}(T).
$$

So `T` sends the first cyclic vector to the second, intertwines the two families on the cyclic submodule, is an isometry there, and has image containing the second cyclic submodule.

---

## D42. `Formalism.REAL.UGrowth`

`UGrowth` is the proposition: for every small type `V` with `[NormedAddCommGroup V]` and `[InnerProductSpace ℂ V]`, every `n`, every `ε`, every `E`, every `μ : Fin n → ℝ`, every real `c`, and every `u : V`, if

$$
\mathrm{GlRel}\,E,\quad
\mathrm{IsUnitary}\,\varepsilon\,E,\quad
\mathrm{KHight}\,\varepsilon\,E\,\mu\,u,\quad
\mathrm{Cas}(E)(u)=(c:\mathbb C)\bullet u,\quad
\mathrm{FiniteDimensional}_{\mathbb C}(\mathrm{kSpan}\,\varepsilon\,E\,u),
$$

then for every `j : ℕ` and every $x∈\mathrm{pfil}\,\varepsilon\,E\,u\,j$,

$$
\sum_{a:Fin n}\sum_{b:Fin n}\|E(a,b)(x)\|^2
\le
\left(
2(n:\mathbb R)\left(\sqrt{\mathrm{ckv}\,\varepsilon\,\mu}+j+n\right)^2
+
|c|
\right)\|x\|^2.
$$
