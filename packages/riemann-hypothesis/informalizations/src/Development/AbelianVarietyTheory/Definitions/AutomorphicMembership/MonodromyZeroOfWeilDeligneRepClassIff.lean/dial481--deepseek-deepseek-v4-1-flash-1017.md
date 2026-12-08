---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/MonodromyZeroOfWeilDeligneRepClassIff.lean"
declarations: ["GlobalTheory.WeilDeligne.IsSmooth", "GlobalTheory.WeilDeligne.IsSmooth.of_open", "GlobalTheory.WeilDeligne.IsSmooth.of_le", "GlobalTheory.WeilDeligne.IsSmooth.of_le₂", "GlobalTheory.WeilDeligne.IsSmooth.of_trivial", "GlobalTheory.WeilDeligne.WDRep.spEig", "GlobalTheory.WeilDeligne.WD.unitOf", "GlobalTheory.WeilDeligne.WD.coe_unitOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "aea72f1ee35c54d8c645c9ede9bed43dd09084c8c047a60915ea9dddfef52eb6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 121, "undecided": 7, "verified": 8, "wrong": 106}
---

# Setting

This is a noncomputable module in the namespace `GlobalTheory.WeilDeligne`. Throughout, `E` and `Ω` are fields, `E` is a number field, and `Ω` is an `E`-algebra:

$$
[Field E],\ [NumberField E],\ [Field Ω],\ [Algebra E Ω].
$$

Also `A` is a valuation subring of `Ω`, and `w` is a height-one spectrum of the ring of integers of `E`:

$$
A : ValuationSubring(Ω),\qquad w : HeightOneSpectrum(\mathcal O_E).
$$

Unless otherwise noted, these ambient variables are implicit. The subgroup `Weil h` of the absolute Galois-type group `G E Ω` is the one from the earlier reference material, and `ineIncl h : Ine A →* Weil h` is its inertia inclusion. Also `deg : Weil h → ℤ` is the degree homomorphism, and `frob h` is the chosen degree-one element from the reference material. Write

$$
q_{\mathbb C}=((\operatorname{normV} w:\mathbb N):\mathbb C),\qquad
q_{\mathbb R}=((\operatorname{normV} w:\mathbb N):\mathbb R),
$$

and recall from the reference material that $q_{\mathbb R}>1$.

The declarations D1–D5 do not assume that `Ω` is an algebraic closure of `E`. D6 has `[IsAlgClosure E Ω]` as a structure parameter. From D7 onward, `[IsAlgClosure E Ω]` is an active ambient instance assumption. The concrete types `ℂ`, `ℂˣ`, `ℂ[X]`, `Multiset ℂ`, and the coordinate spaces `Fin n → ℂ` lie in the usual Lean universes; the general type variables are universe-polymorphic as in the source. All definitions are noncomputable.

---

## D1. `GlobalTheory.WeilDeligne.IsSmooth`

For an implicit place $h:IsPlaceOver(A,w)$, an implicit monoid $M$, and an explicit monoid homomorphism

$$
f:Weil(h)\to M,
$$

the proposition `IsSmooth f` is defined to mean that the set

$$
\{\sigma\in Ine(A)\mid f(\operatorname{ineIncl}_h(\sigma))=1\}
$$

is open in $Ine(A)$ (with the topology used on this subgroup).

---

## D2. `GlobalTheory.WeilDeligne.IsSmooth.of_open`

Let $h:IsPlaceOver(A,w)$ be implicit, $M$ a monoid, and $f:Weil(h)\to M$. Let $U\subseteq Ine(A)$. If

1. $U$ is open,
2. $1\in U$,
3. for every $\sigma\in U$, $f(\operatorname{ineIncl}_h(\sigma))=1$,

then `IsSmooth f`.

Proof: the kernel of $f\circ \operatorname{ineIncl}_h$ contains the open neighbourhood $U$ of $1$, so it is open. This is exactly the defining openness condition.

---

## D3. `GlobalTheory.WeilDeligne.IsSmooth.of_le`

Let $M,M'$ be monoids, $f:Weil(h)\to M$, $g:Weil(h)\to M'$. If `IsSmooth f` and

$$
\forall \sigma,\quad f(\sigma)=1\implies g(\sigma)=1,
$$

then `IsSmooth g`.

Proof: apply D2 to the open identity set of $f$; on that set $f$ is $1$, hence $g$ is $1$.

---

## D4. `GlobalTheory.WeilDeligne.IsSmooth.of_le₂`

Let $M,M',M''$ be monoids and let

$$
f:Weil(h)\to M,\quad f':Weil(h)\to M',\quad g:Weil(h)\to M''.
$$

If `IsSmooth f`, `IsSmooth f'`, and

$$
\forall \sigma,\quad f(\sigma)=1\implies f'(\sigma)=1\implies g(\sigma)=1,
$$

then `IsSmooth g`.

Proof: take the intersection of the two open identity sets; it is open, contains $1$, and on it both $f$ and $f'$ are $1$, so $g$ is $1$. Apply D2.

---

## D5. `GlobalTheory.WeilDeligne.IsSmooth.of_trivial`

Let $f:Weil(h)\to M$. If

$$
\forall \sigma\in Ine(A),\quad f(\operatorname{ineIncl}_h(\sigma))=1,
$$

then `IsSmooth f`.

Proof: apply D2 with $U=Ine(A)$, the whole space.

---

## D6. `GlobalTheory.WeilDeligne.WDRep`

Assume `[IsAlgClosure E Ω]`. A `WDRep h V` is a structure with parameters:

- an explicit place $h:IsPlaceOver(A,w)$;
- an explicit complex vector space $V$ with `AddCommGroup V`, `Module ℂ V`, and `FiniteDimensional ℂ V`.

Its fields, in order, are:

1. `ρ : Representation ℂ (Weil h) V`, a representation of `Weil h` on $V$ over $\mathbb C$.
2. `N : End ℂ V`, a complex-linear endomorphism of $V$.
3. `smooth : IsSmooth ρ`, where `ρ` is viewed as a monoid homomorphism $Weil(h)\to End_{\mathbb C}(V)$.
4. `semisimple : ∀ σ, End.IsSemisimple (ρ σ)`, i.e. every operator `ρ σ` is semisimple.
5. `nilpotent : IsNilpotent N`, i.e. some power of $N$ is zero.
6. `comm : ∀ σ, ρ σ * N = q_{\mathbb C}^{\deg σ} • (N * ρ σ)`, where the product is composition and the exponent is integer zpow.

---

## D7. `GlobalTheory.WeilDeligne.IsSmooth.finite_range`

Assume `[IsAlgClosure E Ω]`. Let $M$ be a monoid, $f:Weil(h)\to M$, and suppose `IsSmooth f`. Then the set

$$
\{f(\operatorname{ineIncl}_h(\sigma))\mid \sigma\in Ine(A)\}
$$

is finite.

Proof: by the reference result `compactSpace_Ine`, the group $Ine(A)$ is compact. The open kernel of $f\circ \operatorname{ineIncl}_h$ gives a finite quotient by that kernel, and the range is the image of this quotient.

---

## D8. `GlobalTheory.WeilDeligne.isSmooth_unrChar`

Assume `[IsAlgClosure E Ω]`. For an explicit place $h:IsPlaceOver(A,w)$ and an explicit complex unit $c:\mathbb C^\times$, the unramified character

$$
\operatorname{unrChar}_h(c):Weil(h)\to \mathbb C^\times
$$

is smooth in the sense of D1.

Proof: on the inertia subgroup, the degree is zero, so the character value is $c^0=1$. Thus it is trivial on $Ine(A)$, and D5 applies.

---

## D9. `GlobalTheory.WeilDeligne.WDRep.comm_apply`

For $a:WDRep(h,V)$, $\sigma:Weil(h)$, and $v:V$,

$$
a.\rho(\sigma)\bigl(a.N(v)\bigr)
=
q_{\mathbb C}^{\deg\sigma}\bullet a.N\bigl(a.\rho(\sigma)(v)\bigr).
$$

This is the pointwise form of the commutation field of D6.

---

## D10. `GlobalTheory.WeilDeligne.WDRep.conj_N`

For $a:WDRep(h,V)$ and $\sigma:Weil(h)$,

$$
a.\rho(\sigma)\circ a.N\circ a.\rho(\sigma)^{-1}
=
q_{\mathbb C}^{\deg\sigma}\bullet a.N.
$$

Equivalently, the operator $N$ is conjugated by $\rho(\sigma)$ up to the scalar $q^{\deg\sigma}$. This follows from the commutation field and group inverse identities.

---

## D11. `GlobalTheory.WeilDeligne.WDRep.Iso`

For $a:WDRep(h,V)$ and $b:WDRep(h,V')$, `Iso a b` is the proposition that there exists a complex-linear equivalence

$$
e:V\simeq V'
$$

such that

1. for all $\sigma:Weil(h)$ and $v:V$,
   

$$
e(a.\rho(\sigma)(v))=b.\rho(\sigma)(e(v)),
$$

2. for all $v:V$,
   

$$
e(a.N(v))=b.N(e(v)).
$$

So it is an isomorphism of the representations intertwining both the action and the monodromy operator.

---

## D12. `GlobalTheory.WeilDeligne.WDRep.Iso.refl`

For every $a:WDRep(h,V)$, one has `Iso a a`. The witness is the identity linear equivalence; both intertwining conditions are reflexivity.

---

## D13. `GlobalTheory.WeilDeligne.WDRep.Iso.symm`

If `Iso a b`, then `Iso b a`. The witness is the inverse linear equivalence; the intertwining identities are inverted.

---

## D14. `GlobalTheory.WeilDeligne.WDRep.Iso.trans`

If `Iso a b` and `Iso b c`, then `Iso a c`. The witness is the composite linear equivalence; the two intertwining properties compose.

---

## D15. `GlobalTheory.WeilDeligne.WDRep.transport`

Given $a:WDRep(h,V)$ and an explicit linear equivalence $e:V\simeq V'$, `transport a e` is a `WDRep h V'` defined as follows:

- the representation is the conjugate of $a.\rho$ by $e$, i.e.
  

$$
\sigma\mapsto e\circ a.\rho(\sigma)\circ e^{-1};
$$

- the operator is $e\circ a.N\circ e^{-1}$;
- smoothness follows from smoothness of $a$ by D3;
- semisimplicity follows because conjugation by an algebra equivalence preserves semisimplicity;
- nilpotence follows by transporting a nilpotence exponent;
- the commutation relation follows by applying the algebra conjugation to the commutation relation of $a$.

---

## D16. `GlobalTheory.WeilDeligne.WDRep.iso_transport`

For $a:WDRep(h,V)$ and $e:V\simeq V'$, one has `Iso a (transport a e)`. The witnessing linear equivalence is exactly $e$.

---

## D17. `GlobalTheory.WeilDeligne.WDRep.sum`

Given $a:WDRep(h,V)$ and $b:WDRep(h,V')$, `sum a b` is a `WDRep h (V × V')` with:

- representation $\sigma\mapsto a.\rho(\sigma)\times b.\rho(\sigma)$ on the product;
- monodromy operator $a.N\times b.N$;
- smoothness by D4 from smoothness of $a$ and $b$;
- semisimplicity from the reference result `isSemisimple_prodMap`;
- nilpotence: if $a.N^m=0$ and $b.N^n=0$, then $(a.N\times b.N)^{m+n}=0$;
- commutation checked componentwise.

---

## D18. `GlobalTheory.WeilDeligne.WDRep.sum_ρ`

For $a,b,\sigma$,

$$
(a.\text{sum }b).\rho(\sigma)
=
(a.\rho(\sigma))\times(b.\rho(\sigma))
$$

as an endomorphism of $V\times V'$. This is definitional.

---

## D19. `GlobalTheory.WeilDeligne.WDRep.sum_N`

For $a,b$,

$$
(a.\text{sum }b).N=a.N\times b.N.
$$

This is definitional.

---

## D20. `GlobalTheory.WeilDeligne.WDRep.Iso.sum`

If $a$ is isomorphic to $a'$ and $b$ is isomorphic to $b'$, then $a.\text{sum }b$ is isomorphic to $a'.\text{sum }b'$. The witnessing equivalence is the product of the two witnessing equivalences.

---

## D21. `GlobalTheory.WeilDeligne.WDRep.twist`

Given $a:WDRep(h,V)$, an explicit character $\chi:Weil(h)\to\mathbb C^\times$, and an explicit proof `hχ : IsSmooth χ`, the twist $a.\text{twist}(\chi,hχ)$ is a `WDRep h V` with:

- representation
  

$$
\sigma\mapsto (\chi(\sigma):\mathbb C)\bullet a.\rho(\sigma);
$$

- monodromy operator unchanged, $N_{\text{twist}}=a.N$;
- smoothness by D4 using smoothness of $a$ and `hχ`;
- semisimplicity because a nonzero scalar multiple of a semisimple operator is semisimple;
- nilpotence unchanged;
- commutation because the scalar $\chi(\sigma)$ is central.

---

## D22. `GlobalTheory.WeilDeligne.WDRep.twist_ρ`

For $a,\chi,hχ,\sigma$,

$$
(a.\text{twist}(\chi,hχ)).\rho(\sigma)
=
(\chi(\sigma):\mathbb C)\bullet a.\rho(\sigma).
$$

This is definitional.

---

## D23. `GlobalTheory.WeilDeligne.WDRep.twist_N`

For $a,\chi,hχ$,

$$
(a.\text{twist}(\chi,hχ)).N=a.N.
$$

This is definitional.

---

## D24. `GlobalTheory.WeilDeligne.WDRep.Iso.twist`

If $a$ is isomorphic to $b$, then $a.\text{twist}(\chi,hχ)$ is isomorphic to $b.\text{twist}(\chi,hχ)$. The same witnessing linear equivalence works, since the scalar twist is applied to both representations.

---

## D25. `GlobalTheory.WeilDeligne.WDRep.tw`

For $a:WDRep(h,V)$ and an explicit real number $s:\mathbb R$, define

$$
a.\text{tw}(s)
=
a.\text{twist}\bigl(\operatorname{unrChar}_h(\operatorname{qPow}_w(s)),\ \text{D8}\bigr).
$$

Thus it is the twist by the unramified character with value $q^s$.

---

## D26. `GlobalTheory.WeilDeligne.WDRep.tw_ρ`

For $a,s,\sigma$,

$$
(a.\text{tw}(s)).\rho(\sigma)
=
\left(q_{\mathbb C}^{(s:\mathbb C)}\right)^{\deg\sigma}
\bullet a.\rho(\sigma).
$$

Equivalently, the scalar is the $\deg\sigma$-th power of the complex unit `qPow w s`. This is obtained by unfolding D25, D22, and the formula for `unrChar`.

---

## D27. `GlobalTheory.WeilDeligne.WDRep.tw_N`

For $a,s$,

$$
(a.\text{tw}(s)).N=a.N.
$$

This is definitional.

---

## D28. `GlobalTheory.WeilDeligne.WDRep.tensor`

Given $a:WDRep(h,V)$ and $b:WDRep(h,V')$, the tensor product $a.\text{tensor}\,b$ is a `WDRep h (V\otimes_{\mathbb C}V')` with:

- representation
  

$$
\sigma\mapsto a.\rho(\sigma)\otimes b.\rho(\sigma);
$$

- monodromy operator
  

$$
a.N\otimes 1 + 1\otimes b.N,
$$

  written in the source as `a.N.rTensor V' + b.N.lTensor V`;
- smoothness by D4;
- semisimplicity from the reference result `isSemisimple_tensorMap`;
- nilpotence: the two summands commute and are nilpotent, so their sum is nilpotent;
- commutation checked on pure tensors.

---

## D29. `GlobalTheory.WeilDeligne.WDRep.tensor_ρ`

For $a,b,\sigma$,

$$
(a.\text{tensor}\,b).\rho(\sigma)
=
a.\rho(\sigma)\otimes b.\rho(\sigma).
$$

This is definitional.

---

## D30. `GlobalTheory.WeilDeligne.WDRep.tensor_N`

For $a,b$,

$$
(a.\text{tensor}\,b).N
=
a.N\otimes 1 + 1\otimes b.N.
$$

This is definitional.

---

## D31. `GlobalTheory.WeilDeligne.WDRep.Iso.tensor`

If $a$ is isomorphic to $a'$ and $b$ is isomorphic to $b'$, then $a.\text{tensor}\,b$ is isomorphic to $a'.\text{tensor}\,b'$. The witness is the tensor product of the two linear equivalences, and the intertwining properties are checked on pure tensors.

---

## D32. `GlobalTheory.WeilDeligne.WDRep.dual`

Given $a:WDRep(h,V)$, let $V^*=\operatorname{Dual}_{\mathbb C}(V)$. Then $a.\text{dual}$ is a `WDRep h V^*` with:

- representation
  

$$
\sigma\mapsto (a.\rho(\sigma^{-1}))^*,
$$

  the transpose/dual map of the inverse operator;
- monodromy operator
  

$$
-a.N^*,
$$

  the negative transpose of $a.N$;
- smoothness follows because inertia is closed under inverse and $a$ is trivial there;
- semisimplicity from semisimplicity of $a.\rho(\sigma^{-1})$ and the reference result on dual maps;
- nilpotence because the negative transpose of a nilpotent map is nilpotent;
- commutation uses $q_{\mathbb C}\neq0$.

---

## D33. `GlobalTheory.WeilDeligne.WDRep.dual_ρ`

For $a,\sigma$,

$$
a.\text{dual}.\rho(\sigma)
=
(a.\rho(\sigma^{-1}))^*.
$$

This is definitional.

---

## D34. `GlobalTheory.WeilDeligne.WDRep.dual_N`

For $a$,

$$
a.\text{dual}.N=-a.N^*.
$$

This is definitional.

---

## D35. `GlobalTheory.WeilDeligne.WDRep.Iso.dual`

If $a$ is isomorphic to $b$, then $a.\text{dual}$ is isomorphic to $b.\text{dual}$. The witness is the dual of the inverse linear equivalence; the intertwining identities are checked by extensionality on linear functionals.

---

## D36. `GlobalTheory.WeilDeligne.WDRep.ofChars`

Let $h:IsPlaceOver(A,w)$ be explicit, let $\iota$ be a finite type, let

$$
\chi:\iota\to(Weil(h)\to\mathbb C^\times)
$$

be an explicit family of characters, and let `hχ` be an explicit proof that every $\chi_i$ is smooth. Then `ofChars h χ hχ` is a `WDRep h (\iota\to\mathbb C)` with:

- representation $\sigma\mapsto$ the diagonal operator `diagEnd` with diagonal entries $(\chi_i(\sigma):\mathbb C)$;
- monodromy operator $0$;
- smoothness: the intersection over the finite index set of the open identity sets of the $\chi_i$ is open, contains $1$, and D2 applies;
- semisimplicity because diagonal operators are semisimple;
- nilpotence of $0$;
- commutation is trivial since $N=0$.

---

## D37. `GlobalTheory.WeilDeligne.WDRep.ofChars_ρ`

For `χ`, `hχ`, and $\sigma$,

$$
(\text{ofChars }h\ \chi\ hχ).\rho(\sigma)
=
\operatorname{diagEnd}\bigl(i\mapsto(\chi_i(\sigma):\mathbb C)\bigr).
$$

This is definitional.

---

## D38. `GlobalTheory.WeilDeligne.WDRep.ofChars_N`

For `χ` and `hχ`,

$$
(\text{ofChars }h\ \chi\ hχ).N=0.
$$

This is definitional.

---

## D39. `GlobalTheory.WeilDeligne.WDRep.diag`

Let $h:IsPlaceOver(A,w)$ be explicit, let $\iota$ be finite, and let $c:\iota\to\mathbb C^\times$ be explicit. Then `diag h c` is the `WDRep h (\iota\to\mathbb C)` obtained from `ofChars` by using the characters

$$
\chi_i=\operatorname{unrChar}_h(c_i).
$$

Thus it is the diagonal representation with unramified diagonal characters $c_i$.

---

## D40. `GlobalTheory.WeilDeligne.WDRep.diag_ρ`

For $c,\sigma$,

$$
(\text{diag }h\ c).\rho(\sigma)
=
\operatorname{diagEnd}\bigl(i\mapsto(c_i:\mathbb C)^{\deg\sigma}\bigr).
$$

The exponent is integer zpow. This follows from D37 and the formula for `unrChar`.

---

## D41. `GlobalTheory.WeilDeligne.WDRep.diag_N`

For $c$,

$$
(\text{diag }h\ c).N=0.
$$

This is definitional.

---

## D42. `GlobalTheory.WeilDeligne.WDRep.spEig`

For an explicit height-one spectrum $w$, an explicit natural number $n$, and an explicit index $i:Fin(n)$, define

$$
\operatorname{spEig}_w(n,i)
=
\operatorname{qPow}_w\left(
(i:\mathbb R)-\frac{(n:\mathbb R)-1}{2}
\right)
\in\mathbb C^\times.
$$

So it is the complex unit $q^{(i-(n-1)/2)}$.

---

## D43. `GlobalTheory.WeilDeligne.WDRep.sp`

For explicit $h:IsPlaceOver(A,w)$ and $n:\mathbb N$, the special representation `sp h n` is a `WDRep h (Fin n → ℂ)` with:

- representation equal to the diagonal representation `diag h (spEig w n)`;
- monodromy operator equal to the shift endomorphism `shiftEnd n`;
- smoothness and semisimplicity inherited from the diagonal representation;
- nilpotence from the reference result `isNilpotent_shiftEnd`;
- commutation checked using the relation
  

$$
\operatorname{spEig}_i=q_{\mathbb C}\cdot \operatorname{spEig}_{i-1}
$$

  for $i\ge 1$, together with integer powers of this relation.

---

## D44. `GlobalTheory.WeilDeligne.WDRep.sp_ρ`

For $n,\sigma$,

$$
(\text{sp }h\ n).\rho(\sigma)
=
\operatorname{diagEnd}\bigl(i\mapsto(\operatorname{spEig}_w(n,i):\mathbb C)^{\deg\sigma}\bigr).
$$

This follows from the definition of `sp` and D40.

---

## D45. `GlobalTheory.WeilDeligne.WDRep.sp_N`

For $n$,

$$
(\text{sp }h\ n).N=\operatorname{shiftEnd}(n).
$$

This is definitional.

---

## D46. `GlobalTheory.WeilDeligne.WDRep.ofMatrix`

Let $\iota$ be a finite type with decidable equality. Given an explicit matrix representation

$$
\rho:Weil(h)\to GL(\iota,\mathbb C),
$$

an explicit matrix $N:Matrix_{\iota\times\iota}(\mathbb C)$, and explicit hypotheses:

1. `smooth : IsSmooth ρ`,
2. `semisimple : ∀σ, End.IsSemisimple(Matrix.toLin' (ρ σ))`,
3. `nilpotent : IsNilpotent N`,
4. `comm : ∀σ, (ρ σ:N) = q_{\mathbb C}^{\deg\sigma} • (N * ρ σ)` as matrices,

then `ofMatrix ρ N ...` is a `WDRep h (\iota\to\mathbb C)` whose:

- representation is obtained from the matrix representation by converting matrices to linear endomorphisms of the coordinate space;
- monodromy operator is the linear map associated to the matrix $N$;
- smoothness, semisimplicity, nilpotence, and commutation are transported from the matrix data.

---

## D47. `GlobalTheory.WeilDeligne.WDRep.ofMatrix_ρ`

For $\rho,N$, the hypotheses, and $\sigma$,

$$
(\text{ofMatrix }\rho\ N\ldots).\rho(\sigma)
=
\operatorname{Matrix.toLin}'(\rho(\sigma)).
$$

This is definitional.

---

## D48. `GlobalTheory.WeilDeligne.WDRep.ofMatrix_N`

For $\rho,N$ and the hypotheses,

$$
(\text{ofMatrix }\rho\ N\ldots).N
=
\operatorname{Matrix.toLin}'(N).
$$

This is definitional.

---

## D49. `GlobalTheory.WeilDeligne.WDRep.toGL`

For a finite type $\iota$ with decidable equality and $a:WDRep(h,\iota\to\mathbb C)$, `toGL a` is the monoid homomorphism

$$
Weil(h)\to GL(\iota,\mathbb C)
$$

obtained by sending $\sigma$ to the matrix of the endomorphism $a.\rho(\sigma)$ and then viewing it as a unit.

---

## D50. `GlobalTheory.WeilDeligne.WDRep.coe_toGL`

For $a,\sigma$,

$$
((a.\text{toGL})(\sigma):Matrix_{\iota\times\iota}(\mathbb C))
=
\operatorname{LinearMap.toMatrix}'(a.\rho(\sigma)).
$$

This is definitional.

---

## D51. `GlobalTheory.WeilDeligne.WDRep.Mono0`

For $a:WDRep(h,V)$, `Mono0 a` is the proposition

$$
a.N=0.
$$

It says the monodromy operator is zero.

---

## D52. `GlobalTheory.WeilDeligne.WDRep.Unr`

For $a:WDRep(h,V)$, `Unr a` is the proposition

$$
a.N=0\ \wedge\
\forall \sigma\in Ine(A),\quad
a.\rho(\operatorname{ineIncl}_h(\sigma))=1.
$$

Thus it is monodromy-zero and trivial on the inertia subgroup.

---

## D53. `GlobalTheory.WeilDeligne.WDRep.Tempered`

For $a:WDRep(h,V)$, `Tempered a` is the proposition

$$
\forall \varphi:Weil(h),\quad
\deg(\varphi)=1\implies
\operatorname{IsPurePair}\bigl(q_{\mathbb R}, a.\rho(\varphi), a.N\bigr).
$$

Here `IsPurePair` is the reference purity predicate.

---

## D54. `GlobalTheory.WeilDeligne.WDRep.Iso.finrank_eq`

If `Iso a b`, then

$$
\dim_{\mathbb C} V = \dim_{\mathbb C} V'.
$$

Proof: choose the linear equivalence from the isomorphism and use invariance of finite dimension under linear equivalence.

---

## D55. `GlobalTheory.WeilDeligne.WDRep.Iso.charpoly_eq`

If `Iso a b`, then for every $\sigma:Weil(h)$,

$$
\operatorname{charpoly}(a.\rho(\sigma))
=
\operatorname{charpoly}(b.\rho(\sigma)).
$$

Proof: the witnessing linear equivalence conjugates $a.\rho(\sigma)$ to $b.\rho(\sigma)$, and characteristic polynomials are invariant under conjugation.

---

## D56. `GlobalTheory.WeilDeligne.WDRep.Iso.mono0`

If `Iso a b` and `Mono0 a`, then `Mono0 b`. Proof: transport $a.N=0$ across the intertwining equivalence.

---

## D57. `GlobalTheory.WeilDeligne.WDRep.Iso.ρ_eq_one`

If `Iso a b` and for some $\sigma$, $a.\rho(\sigma)=1$, then $b.\rho(\sigma)=1$. Proof: use the intertwining equivalence and surjectivity of the linear equivalence.

---

## D58. `GlobalTheory.WeilDeligne.WDRep.Iso.unr`

If `Iso a b` and `Unr a`, then `Unr b`. Proof: use D56 for the monodromy-zero part and D57 for triviality on inertia.

---

## D59. `GlobalTheory.WeilDeligne.WDRep.Iso.tempered`

If `Iso a b` and `Tempered a`, then `Tempered b`. Proof: apply the reference result `IsPurePair.of_equiv` using the witnessing linear equivalence, which intertwines both the representation and the monodromy operator.

---

## D60. `GlobalTheory.WeilDeligne.WDRep.map_N_eigenspace`

Let $a:WDRep(h,V)$, let $\varphi:Weil(h)$ with $\deg\varphi=1$, let $\alpha:\mathbb C$, and let $v\in V$. If $v$ lies in the eigenspace of $a.\rho(\varphi)$ for eigenvalue $\alpha$, then $a.N(v)$ lies in the eigenspace of $a.\rho(\varphi)$ for eigenvalue

$$
q_{\mathbb C}\alpha.
$$

Proof: use D9, the assumption $\deg\varphi=1$, and the eigenspace equation.

---

## D61. `GlobalTheory.WeilDeligne.WDRep.unr_diag`

For finite $\iota$ and $c:\iota\to\mathbb C^\times$, the diagonal representation `diag h c` is unramified:

$$
\text{Unr}(\text{diag }h\ c).
$$

Proof: its $N$ is zero, and on inertia the degree is zero, so every diagonal character `unrChar h (c i)` evaluates to $1$.

---

## D62. `GlobalTheory.WeilDeligne.WDRep.tempered_sp`

For every $n:\mathbb N$, the special representation `sp h n` is tempered:

$$
\text{Tempered}(\text{sp }h\ n).
$$

Proof: for $\varphi$ of degree $1$, the representation value is the diagonal operator with entries $\operatorname{spEig}_i$, and the monodromy operator is `shiftEnd n`. The reference result `isPurePair_diagEnd_shiftEnd` applies after checking, using `norm_qPow`, that the norm of $\operatorname{spEig}_i$ is $q^{i-(n-1)/2}$, and using $q_{\mathbb R}>1$.

---

## D63. `GlobalTheory.WeilDeligne.isoSetoid`

Assume `[IsAlgClosure E Ω]`. For an explicit $h:IsPlaceOver(A,w)$, `isoSetoid h` is the setoid on the sigma-type

$$
\sum_{n:\mathbb N} WDRep(h, Fin(n)\to\mathbb C)
$$

whose relation identifies $a$ and $b$ when $a.2$ is isomorphic to $b.2$ in the sense of D11. The equivalence laws are D12, D13, and D14.

---

## D64. `GlobalTheory.WeilDeligne.WD`

For explicit $h:IsPlaceOver(A,w)$, `WD h` is the quotient type of the sigma-type by the setoid `isoSetoid h`. Thus elements of `WD h` are isomorphism classes of Weil–Deligne representations represented on some finite coordinate space.

---

## D65. `GlobalTheory.WeilDeligne.WD.std`

For $a:WDRep(h,V)$, `std a` is the sigma-type element

$$
\bigl(\dim_{\mathbb C}V,\ \text{transport of }a\text{ along }V\simeq(Fin(\dim V)\to\mathbb C)\bigr).
$$

The equivalence used is the coordinate equivalence induced by the finite basis `finBasis`.

---

## D66. `GlobalTheory.WeilDeligne.WD.iso_std`

For $a:WDRep(h,V)$, $a$ is isomorphic to the second component of `std a`. This follows from D16 applied to the basis coordinate equivalence.

---

## D67. `GlobalTheory.WeilDeligne.WD.mk`

For $a:WDRep(h,V)$, `mk a` is the quotient class of `std a` in `WD h`. It is the isomorphism class represented by $a$.

---

## D68. `GlobalTheory.WeilDeligne.WD.mk_eq_mk`

For $a:WDRep(h,V)$ and $b:WDRep(h,V')$,

$$
\operatorname{mk}(a)=\operatorname{mk}(b)
\iff
\text{Iso}(a,b).
$$

Proof: quotient equality reduces to the setoid relation; use `iso_std` in both directions to compare arbitrary representatives with their standard forms.

---

## D69. `GlobalTheory.WeilDeligne.WD.sound`

If `Iso a b`, then `mk a = mk b`. This is the forward implication of D68.

---

## D70. `GlobalTheory.WeilDeligne.WD.quotientMk_eq`

For

$$
a:\sum_{n:\mathbb N}WDRep(h,Fin(n)\to\mathbb C),
$$

the quotient class of $a$ in `WD h` is equal to `mk a.2`. Proof: apply quotient soundness using `iso_std a.2`.

---

## D71. `GlobalTheory.WeilDeligne.WD.exists_rep`

Every $x:WD h$ has a representative of the form `mk a`, where $n:\mathbb N$ and $a:WDRep(h,Fin(n)\to\mathbb C)$. Proof: choose a quotient representative and use D70.

---

## D72. `GlobalTheory.WeilDeligne.WD.ind`

This is the induction/elimination principle for `WD h`. If a predicate $P$ on `WD h` holds for every `mk a` with $a:WDRep(h,Fin(n)\to\mathbb C)$, then $P x$ holds for all $x:WD h$. Proof: use `exists_rep` to reduce $x$ to such a representative.

---

## D73. `GlobalTheory.WeilDeligne.WD.exists_ofMatrix`

For every $x:WD h$, there exist:

- $n:\mathbb N$;
- a matrix representation $\rho:Weil(h)\to GL(Fin(n),\mathbb C)$;
- a matrix $N:Matrix_{Fin(n)\times Fin(n)}(\mathbb C)$;
- proofs $h_1,h_2,h_3,h_4$ exactly as the hypotheses of D46, namely smoothness of $\rho$, semisimplicity of the associated linear maps, nilpotence of $N$, and the matrix commutation relation;

such that

$$
\operatorname{mk}(\operatorname{ofMatrix}\rho N h_1h_2h_3h_4)=x.
$$

Proof: start from a representative on `Fin n → ℂ`, convert its representation to matrices using `toGL`, convert $N$ using `LinearMap.toMatrix'`, verify the four hypotheses, and use D69.

---

## D74. `GlobalTheory.WeilDeligne.WD.lpDim`

For $x:WD h$, `lpDim x` is the quotient-lift to $\mathbb N$ of the function sending a representative to the dimension of its vector space. It is well-defined by D54.

---

## D75. `GlobalTheory.WeilDeligne.WD.lpDim_mk`

For $a:WDRep(h,V)$,

$$
\operatorname{lpDim}(\operatorname{mk} a)=\dim_{\mathbb C}V.
$$

Proof: compare $a$ with its standard representative using D66 and use D54.

---

## D76. `GlobalTheory.WeilDeligne.WD.lpSum`

For $x,y:WD h$, `lpSum x y` is the quotient-lift of the sum construction D17:

$$
(a,b)\mapsto \operatorname{mk}(a.\text{sum }b).
$$

It is well-defined by D20.

---

## D77. `GlobalTheory.WeilDeligne.WD.lpSum_mk`

For $a:WDRep(h,V)$ and $b:WDRep(h,V')$,

$$
\operatorname{lpSum}(\operatorname{mk} a)(\operatorname{mk} b)
=
\operatorname{mk}(a.\text{sum }b).
$$

Proof: use D20 and the standard representatives.

---

## D78. `GlobalTheory.WeilDeligne.WD.lpTwist`

For $x:WD h$, a character $\chi:Weil(h)\to\mathbb C^\times$, and a proof `hχ : IsSmooth χ`, `lpTwist x χ hχ` is the quotient-lift of the twist construction D21. It is well-defined by D24.

---

## D79. `GlobalTheory.WeilDeligne.WD.lpTwist_mk`

For $a:WDRep(h,V)$, $\chi$, and `hχ`,

$$
\operatorname{lpTwist}(\operatorname{mk} a)\ \chi\ hχ
=
\operatorname{mk}(a.\text{twist}(\chi,hχ)).
$$

Proof: use D24 and standard representatives.

---

## D80. `GlobalTheory.WeilDeligne.WD.lpTw`

For $x:WD h$ and $s:\mathbb R$,

$$
\operatorname{lpTw}(x,s)
=
\operatorname{lpTwist}\bigl(x,\operatorname{unrChar}_h(\operatorname{qPow}_w(s)),\text{D8}\bigr).
$$

It is the twist by the unramified character $q^s$.

---

## D81. `GlobalTheory.WeilDeligne.WD.lpTw_mk`

For $a:WDRep(h,V)$ and $s:\mathbb R$,

$$
\operatorname{lpTw}(\operatorname{mk} a,s)
=
\operatorname{mk}(a.\text{tw}(s)).
$$

Proof: combine D79 with the definitions of `lpTw` and `tw`.

---

## D82. `GlobalTheory.WeilDeligne.WD.lpChar`

For $x,y:WD h$, `lpChar x y` is the quotient-lift of the tensor product construction D28:

$$
(a,b)\mapsto \operatorname{mk}(a.\text{tensor}\,b).
$$

It is well-defined by D31.

---

## D83. `GlobalTheory.WeilDeligne.WD.lpChar_mk`

For $a:WDRep(h,V)$ and $b:WDRep(h,V')$,

$$
\operatorname{lpChar}(\operatorname{mk} a)(\operatorname{mk} b)
=
\operatorname{mk}(a.\text{tensor}\,b).
$$

Proof: use D31 and standard representatives.

---

## D84. `GlobalTheory.WeilDeligne.WD.lpDual`

For $x:WD h$, `lpDual x` is the quotient-lift of the dual construction D32:

$$
a\mapsto \operatorname{mk}(a.\text{dual}).
$$

It is well-defined by D35.

---

## D85. `GlobalTheory.WeilDeligne.WD.lpDual_mk`

For $a:WDRep(h,V)$,

$$
\operatorname{lpDual}(\operatorname{mk} a)=\operatorname{mk}(a.\text{dual}).
$$

Proof: use D35 and standard representatives.

---

## D86. `GlobalTheory.WeilDeligne.WD.lpZero`

For explicit $h:IsPlaceOver(A,w)$, `lpZero h` is the class represented by the diagonal representation on the empty index type $Fin(0)$. Thus it is the zero-dimensional object:

$$
\operatorname{lpZero}(h)
=
\operatorname{mk}\bigl(\text{diag }h\ (\varnothing\to\mathbb C^\times)\bigr).
$$

---

## D87. `GlobalTheory.WeilDeligne.WD.lpOfChar`

For explicit $h$, a character $\chi:Weil(h)\to\mathbb C^\times$, and `hχ : IsSmooth χ`, `lpOfChar h χ hχ` is the class of the one-dimensional character representation:

$$
\operatorname{mk}\bigl(\text{ofChars }h\ (\text{constant }\chi\text{ on }Fin(1))\bigr).
$$

---

## D88. `GlobalTheory.WeilDeligne.WD.unitOf`

This is a noncomputable definition (using classical choice). For $z:\mathbb C$, `unitOf z` is the complex unit equal to $1$ if $z=0$, and otherwise the unit whose underlying complex number is $z$.

---

## D89. `GlobalTheory.WeilDeligne.WD.coe_unitOf`

If $z:\mathbb C$ and $z\neq0$, then

$$
(\operatorname{unitOf} z:\mathbb C)=z.
$$

Proof: unfold `unitOf` and use the nonzero hypothesis.

---

## D90. `GlobalTheory.WeilDeligne.WD.lpUnr`

For explicit $h$ and a multiset $m:\operatorname{Multiset}(\mathbb C)$, `lpUnr h m` is the class of the diagonal representation indexed by the occurrences of $m$, with character at occurrence $i$ equal to

$$
\operatorname{unrChar}_h(\operatorname{unitOf}(i:\mathbb C)).
$$

Thus each multiset entry is interpreted as a complex unit, with $0$ sent to $1$, and one takes the diagonal unramified representation with those characters.

---

## D91. `GlobalTheory.WeilDeligne.WD.lpSp`

For explicit $h$ and $n:\mathbb N$, `lpSp h n` is the class of the special representation:

$$
\operatorname{lpSp}(h,n)=\operatorname{mk}(\text{sp }h\ n).
$$

---

## D92. `GlobalTheory.WeilDeligne.WD.mono0`

For $x:WD h$, `mono0 x` is the quotient-lift of the predicate `WDRep.Mono0`, i.e. of “the monodromy operator is zero.” It is well-defined because D56 and its symmetric version show that `Mono0` is invariant under isomorphism.

---

## D93. `GlobalTheory.WeilDeligne.WD.monodromyZero_ofWeilDeligneRepClass_iff`

For $a:WDRep(h,V)$,

$$
\operatorname{mono0}(\operatorname{mk} a)
\iff
a.N=0.
$$

Proof: compare $a$ with its standard representative via D66 and use D56.

---

## D94. `GlobalTheory.WeilDeligne.WD.unr`

For $x:WD h$, `unr x` is the quotient-lift of `WDRep.Unr`, i.e. “monodromy zero and trivial on inertia.” It is well-defined by D58.

---

## D95. `GlobalTheory.WeilDeligne.WD.unr_mk`

For $a:WDRep(h,V)$,

$$
\operatorname{unr}(\operatorname{mk} a)\iff \text{Unr}(a).
$$

Proof: compare $a$ with its standard representative and use D58.

---

## D96. `GlobalTheory.WeilDeligne.WD.tempered`

For $x:WD h$, `tempered x` is the quotient-lift of `WDRep.Tempered`. It is well-defined by D59.

---

## D97. `GlobalTheory.WeilDeligne.WD.tempered_mk`

For $a:WDRep(h,V)$,

$$
\operatorname{tempered}(\operatorname{mk} a)\iff \text{Tempered}(a).
$$

Proof: compare $a$ with its standard representative and use D59.

---

## D98. `GlobalTheory.WeilDeligne.WD.charPol`

For $x:WD h$ and $\sigma:Weil(h)$, `charPol x σ` is the quotient-lift of the function

$$
a\mapsto \operatorname{charpoly}(a.\rho(\sigma)).
$$

It is well-defined by D55.

---

## D99. `GlobalTheory.WeilDeligne.WD.charPol_mk`

For $a:WDRep(h,V)$ and $\sigma:Weil(h)$,

$$
\operatorname{charPol}(\operatorname{mk} a,\sigma)
=
\operatorname{charpoly}(a.\rho(\sigma)).
$$

Proof: compare with the standard representative and use D55.

---

## D100. `GlobalTheory.WeilDeligne.WD.eig`

For $x:WD h$ and $\sigma:Weil(h)$,

$$
\operatorname{eig}(x,\sigma)
=
\operatorname{roots}(\operatorname{charPol}(x,\sigma)),
$$

as a multiset of complex numbers.

---

## D101. `GlobalTheory.WeilDeligne.WD.eig_mk`

For $a:WDRep(h,V)$ and $\sigma:Weil(h)$,

$$
\operatorname{eig}(\operatorname{mk} a,\sigma)
=
\operatorname{roots}(\operatorname{charpoly}(a.\rho(\sigma))).
$$

This follows immediately from D99.

---

## D102. `GlobalTheory.WeilDeligne.WD.frobEig`

For $x:WD h$, `frobEig x` is the multiset of eigenvalues at the chosen Frobenius element:

$$
\operatorname{frobEig}(x)=\operatorname{eig}(x,\operatorname{frob}(h)).
$$

---

## D103. `GlobalTheory.WeilDeligne.WD.frobEig_mk`

For $a:WDRep(h,V)$,

$$
\operatorname{frobEig}(\operatorname{mk} a)
=
\operatorname{roots}(\operatorname{charpoly}(a.\rho(\operatorname{frob}(h)))).
$$

This follows from D101.

---

## D104. `GlobalTheory.WeilDeligne.WD.inePol`

Using classical choice, for $x:WD h$ and $\sigma:G(E,Ω)$, define

$$
\operatorname{inePol}(x,\sigma)
=
\begin{cases}
\operatorname{charPol}(x,\sigma), & \sigma\in Weil(h),\\
1, & \sigma\notin Weil(h).
\end{cases}
$$

Here the first case views $\sigma$ as an element of `Weil h`.

---

## D105. `GlobalTheory.WeilDeligne.WD.inePol_of_mem`

If $\sigma\in Weil(h)$, then

$$
\operatorname{inePol}(x,\sigma)
=
\operatorname{charPol}(x,\sigma).
$$

Proof: unfold D104 and use the positive branch.

---

## D106. `GlobalTheory.WeilDeligne.WD.inePol_of_not_mem`

If $\sigma\notin Weil(h)$, then

$$
\operatorname{inePol}(x,\sigma)=1.
$$

Proof: unfold D104 and use the negative branch.

---

## D107. `GlobalTheory.WeilDeligne.WD.inePol_of_mem_Ine`

If $\sigma\in Ine(A)$, then

$$
\operatorname{inePol}(x,\sigma)
=
\operatorname{charPol}\bigl(x,\operatorname{ineIncl}_h(\sigma)\bigr).
$$

Proof: use that $Ine(A)\le Weil(h)$, then apply D105.

---

## D108. `GlobalTheory.WeilDeligne.WD.charPol_monic`

For $x:WD h$ and $\sigma:Weil(h)$, the polynomial `charPol x σ` is monic. Proof: use induction on $x$ via D72; for a representative $a$, D99 reduces the statement to the characteristic polynomial of a linear endomorphism, which is monic.

---

## D109. `GlobalTheory.WeilDeligne.WD.charPol_natDegree`

For $x:WD h$ and $\sigma:Weil(h)$,

$$
\operatorname{natDegree}(\operatorname{charPol}(x,\sigma))
=
\operatorname{lpDim}(x).
$$

Proof: use induction via D72; D99 and D75 reduce to the fact that the characteristic polynomial of an endomorphism of a finite-dimensional space has natural degree equal to the dimension.

---

## D110. `GlobalTheory.WeilDeligne.WD.charPol_eq_prod`

For $x:WD h$ and $\sigma:Weil(h)$,

$$
\operatorname{charPol}(x,\sigma)
=
\prod_{\alpha\in \operatorname{eig}(x,\sigma)}
(X-C_\alpha),
$$

where the product is over the multiset of roots, with multiplicities. Proof: over $\mathbb C$ the polynomial splits; by D108 it is monic, so it equals the product of its linear root factors.

---

## D111. `GlobalTheory.WeilDeligne.WD.card_eig`

For $x:WD h$ and $\sigma:Weil(h)$,

$$
\operatorname{card}(\operatorname{eig}(x,\sigma))
=
\operatorname{lpDim}(x).
$$

Proof: use D109 and the fact that for a split polynomial, its natural degree equals the number of roots counted with multiplicity.

---

## D112. `GlobalTheory.WeilDeligne.WD.charPol_eq_of_unr`

If $x:WD h$ is unramified and $\sigma,\tau:Weil(h)$ have equal degree, then

$$
\operatorname{charPol}(x,\sigma)=\operatorname{charPol}(x,\tau).
$$

Proof: reduce to a representative via D72. Since $\deg(\sigma^{-1}\tau)=0$, the reference result `deg_eq_zero_iff` puts $\sigma^{-1}\tau$ in inertia. Unramifiedness says the representative acts trivially there, hence $\rho(\tau)=\rho(\sigma)$, and the characteristic polynomials agree.

---

## D113. `GlobalTheory.WeilDeligne.WD.eig_eq_frobEig`

If $x:WD h$ is unramified and $\varphi:Weil(h)$ has degree $1$, then

$$
\operatorname{eig}(x,\varphi)=\operatorname{frobEig}(x).
$$

Proof: both $\varphi$ and `frob h` have degree $1$, so D112 gives equality of characteristic polynomials at $\varphi$ and `frob h`; take roots.

---

## D114. `GlobalTheory.WeilDeligne.WD.frobEig_diag`

For finite $\iota$ and $c:\iota\to\mathbb C^\times$,

$$
\operatorname{frobEig}(\operatorname{mk}(\text{diag }h\ c))
=
\text{the multiset of the complex numbers }(c_i:\mathbb C).
$$

Proof: use D103, D40, and the reference result `charpoly_diagEnd`. Since `frob h` has degree $1$, the diagonal entries are just $c_i$. The roots of $\prod_i(X-c_i)$ are exactly the multiset of the $c_i$.

---

## D115. `GlobalTheory.WeilDeligne.WD.lpDim_lpSp`

For $n:\mathbb N$,

$$
\operatorname{lpDim}(\operatorname{lpSp}(h,n))=n.
$$

Proof: `lpSp h n` is `mk (sp h n)`, and D75 identifies its dimension with the dimension of `Fin n → ℂ`, namely $n$.

---

## D116. `GlobalTheory.WeilDeligne.WD.tempered_lpSp`

For every $n:\mathbb N$, the class `lpSp h n` is tempered. Proof: apply D97 to the representative `sp h n` and use D62.

---

## D117. `GlobalTheory.WeilDeligne.WD.not_mono0_lpSp`

If $2\le n$, then `lpSp h n` does not satisfy `mono0`. Proof: if it did, D93 would give that the monodromy operator of `sp h n`, namely `shiftEnd n`, is zero. But the reference result `shiftEnd_ne_zero` says this is nonzero for $n\ge2$.

---

## D118. `GlobalTheory.WeilDeligne.WDRep.Tempered.norm_eq_one`

Let $a:WDRep(h,V)$. Suppose `Tempered a` and $a.N=0$. Let $\varphi:Weil(h)$ with $\deg\varphi=1$. Then

$$
\operatorname{absSpace}(a.\rho(\varphi),1)=\top.
$$

Thus all of $V$ is the sum of eigenspaces of $a.\rho(\varphi)$ whose eigenvalues have absolute value $1$.

Proof: temperedness gives the purity condition for $(a.\rho(\varphi),a.N)$. Since $a.N=0$, for every nonzero integer power $N^k$, the corresponding weight components are forced to be zero: for positive $k$, surjectivity onto the positive-weight component makes it zero; for negative $k$, injectivity from the negative-weight component makes it zero. Hence only the weight-zero component remains, and that component is exactly `absSpace` at radius $1$.

---

## D119. `GlobalTheory.WeilDeligne.WD.tempered_diag_iff`

For finite $\iota$ and $c:\iota\to\mathbb C^\times$,

$$
\text{Tempered}(\text{diag }h\ c)
\iff
\forall i:\iota,\quad \|(c_i:\mathbb C)\|=1.
$$

Proof:

- Forward: use D118 with the diagonal representation, whose $N$ is zero, and with $\varphi=\text{frob }h$. The basis vector at $i$ lies in the radius-$1$ spectral subspace. By the description of `absSpace` for diagonal operators, if $\|c_i\|\neq1$ then that basis vector would be zero, contradiction.
- Reverse: assume all $\|c_i\|=1$. For any degree-one $\varphi$, the operator is diagonal with entries $c_i$, all of absolute value $1$. Thus the radius-$1$ spectral subspace is the whole space. Since $N=0$, for every nonzero power of $N$ the map is zero, and the two relevant spectral subspaces at nonzero half-integer powers vanish; the required bijections reduce to the identity on the radius-$1$ space and to zero maps between zero spaces. Hence the purity condition holds.

---

## D120. `GlobalTheory.WeilDeligne.sp_two_spec`

Let $h:IsPlaceOver(A,w)$. Then

$$
(\operatorname{lpSp} h 2).\operatorname{lpDim}=2,
$$

the class `lpSp h 2` is tempered, it is not `mono0`, and it is not `unr`.

Proof: the dimension is D115. Temperedness is D116. Non-`mono0` is D117 with $n=2$. If it were unramified, D95 and D58 would force its monodromy operator to be zero, contradicting the non-`mono0` statement (equivalently `shiftEnd 2 ≠ 0`).

---

## D121. `GlobalTheory.WeilDeligne.not_tempered_diag_spEig`

Let $h:IsPlaceOver(A,w)$. The class

$$
\operatorname{mk}\bigl(\text{diag }h\ (\operatorname{spEig}_w(2))\bigr)
$$

is not tempered.

Proof: suppose it were tempered. By D119, every norm $\|\operatorname{spEig}_w(2,i)\|$ would be $1$. For $i=0$,

$$
\operatorname{spEig}_w(2,0)
=
\operatorname{qPow}_w\left(0-\frac{2-1}{2}\right)
=
\operatorname{qPow}_w\left(-\frac12\right),
$$

whose norm is $q^{-1/2}$. Since $q>1$, this is not $1$, contradiction.
