---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/LocalLanglandsGL.lean"
declarations: ["GlobalTheory.LocLanglands.cls", "GlobalTheory.LocLanglands.sumList", "GlobalTheory.LocLanglands.IsIrrWD", "GlobalTheory.LocLanglands.IsTameWD", "GlobalTheory.LocLanglands.FieldCompatible", "GlobalTheory.LocLanglands.lpChar_lpOfChar", "GlobalTheory.LocLanglands.resCard_eq_normV", "GlobalTheory.LocLanglands.IsLocalArtin.unrChar_comp", "GlobalTheory.LocLanglands.IsLocalArtin.absPow_comp"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c34d3e111a8b5294f9b0cb57ffc2a7cb11665ad36f10cdf2e685d48082206373", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 7, "verified": 9, "wrong": 0}
---

# Setting

The module is a `noncomputable section`. It works in the namespace `GlobalTheory.LocLanglands`, except for `GlobalTheory.Published.LocalLanglandsGL`, which is in `GlobalTheory.Published`. It opens the namespaces `NumberField`, `IsDedekindDomain`, `ValuativeRel`, `Matrix`, `Polynomial`, `Formalism.ConjugateSelfDual`, `ReciprocityTheory.Gal`, `GlobalTheory.PRep`, `GlobalTheory.SmGL`, `GlobalTheory.SplitWeil`, `GlobalTheory.LocGL`, and `GlobalTheory.WeilDeligne`. It registers the local instances `GlobalTheory.LocalData.complRel` and `GlobalTheory.LocalData.isLocalField`.

The ambient variables, all implicit unless explicitly made explicit later, are:

- $E,\Omega:\mathrm{Type}$ in Lean universe `Type` (universe 0), with instances `[Field E]`, `[NumberField E]`, `[Field Ω]`, `[Algebra E Ω]`, and `[IsAlgClosure E Ω]`.
- $A : \mathrm{ValuationSubring}(\Omega)$.
- $w : \mathrm{HeightOneSpectrum}(\mathcal O_E)$, where $\mathcal O_E$ is `NumberField.RingOfIntegers E`.
- $h : \mathrm{IsPlaceOver}(A,w)$, using `Formalism.ConjugateSelfDual.IsPlaceOver`.

Later, the module also uses implicit variables:

- $a : \mathrm{Weil}(h) \to^* (w.\mathrm{adicCompletion}(E))^\times$.
- $ha : \mathrm{IsLocalArtin}(h,a)$.
- $\varepsilon : \mathrm{EpsFamily}(A)$.
- $rc : \mathrm{IrrGL}(w.\mathrm{adicCompletion}(E)) \to \mathrm{WD}(h)$.

Here `WD h` is `GlobalTheory.WeilDeligne.WD h`, `Weil h` is `GlobalTheory.WeilDeligne.Weil h`, `IrrGL k` is `GlobalTheory.LocGL.IrrGL k`, and `IrrRep` is `GlobalTheory.SmGL.IrrRep`. The symbol $\mathcal O_E$ denotes the ring of integers of $E$, and `w.adicCompletion E` denotes the completion of $E$ at $w$. All type variables explicitly introduced in this module are taken in `Type` (universe 0).

---

D1. `GlobalTheory.LocLanglands.cls`

This is an abbreviation. For an implicit type $k:\mathrm{Type}$ with instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`, an implicit natural number $n$, and an explicit irreducible representation

$$
\pi : \mathrm{IrrRep}(\mathrm{GL}(\mathrm{Fin}\,n,k)),
$$

it returns an element of $\mathrm{IrrGL}(k)$. Its value is the pair

$$
\mathrm{cls}(\pi) = \langle n, \pi.\mathrm{cl}\rangle,
$$

where $\pi.\mathrm{cl}$ is the isomorphism class of the irreducible representation $\pi$. Thus it regards an irreducible representation of $\mathrm{GL}_n(k)$ as an element of the sigma-type of all irreducible $\mathrm{GL}_m(k)$-classes.

---

D2. `GlobalTheory.LocLanglands.sumList`

Under the ambient variables, for an explicit list

$$
l : \mathrm{List}(\mathrm{WD}(h)),
$$

this definition returns an element of $\mathrm{WD}(h)$. It is the right fold of the binary operation `WD.lpSum` over $l$, with initial value `WD.lpZero h`. Thus the empty list maps to `WD.lpZero h`, and a nonempty list $x :: xs$ maps to the sum of $x$ with the recursively summed tail.

---

D3. `GlobalTheory.LocLanglands.IsIrrWD`

For an explicit element $x : \mathrm{WD}(h)$, this defines a proposition. It says that there exist a natural number $n$ and a Weil–Deligne representation

$$
a : \mathrm{WDRep}(h,\mathrm{Fin}\,n \to \mathbb C)
$$

such that

$$
\mathrm{WD.mk}(a) = x
$$

and the underlying representation $a.\rho$ of $\mathrm{Weil}(h)$ on $\mathrm{Fin}\,n \to \mathbb C$ is irreducible.

---

D4. `GlobalTheory.LocLanglands.IsTameWD`

For an explicit element $x : \mathrm{WD}(h)$, this defines a proposition. It says that there exist $n:\mathbb N$ and

$$
a : \mathrm{WDRep}(h,\mathrm{Fin}\,n \to \mathbb C)
$$

such that $\mathrm{WD.mk}(a)=x$, and for every $\sigma:\mathrm{Weil}(h)$, if the image of $\sigma$ in $\mathrm{G}(E,\Omega)$ is wild with respect to $A$ in the sense of `Formalism.MainNotions.BlochKatoReduction.IsWild A`, then

$$
a.\rho(\sigma)=1.
$$

Thus the representation is required to be trivial on the wild inertia subgroup.

---

D5. `GlobalTheory.LocLanglands.Laws`

This is a structure whose type is a proposition. Its explicit parameters are:

- $a : \mathrm{Weil}(h) \to^* (w.\mathrm{adicCompletion}(E))^\times$,
- $ha : \mathrm{IsLocalArtin}(h,a)$,
- $\varepsilon : \mathrm{EpsFamily}(A)$,
- $rc : \mathrm{IrrGL}(w.\mathrm{adicCompletion}(E)) \to \mathrm{WD}(h)$.

The ambient variables $E,\Omega,A,w,h$ are implicit. The fields, in order, are:

1. `bij`: the function $rc$ is bijective.

2. `dim`: for every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$,
   

$$
(rc(x)).\mathrm{lpDim} = x.1.
$$

   Here $x.1$ is the first component of the sigma-type, namely the rank $n$.

3. `one`: for every smooth character
   

$$
\chi : (w.\mathrm{adicCompletion}(E))^\times \to^* \mathbb C^\times
$$

   with proof $h_\chi$ of smoothness,
   

$$
rc(\mathrm{IrrGL.ofChar}(\chi,h_\chi))
   =
   \mathrm{WD.lpOfChar}\bigl(h,\chi\circ a,\; ha.\mathrm{smooth}(h_\chi)\bigr).
$$

4. `eps`: for every additive character
   

$$
\psi : \mathrm{AddChar}(w.\mathrm{adicCompletion}(E),\mathrm{Circle}),
$$

   if $\psi$ is continuous and nontrivial, then for every $m:\mathbb N$, every irreducible representation $\pi$ of $\mathrm{GL}_{m+1}(w.\mathrm{adicCompletion}(E))$, and every irreducible representation $\tau$ of $\mathrm{GL}_m(w.\mathrm{adicCompletion}(E))$, if $\pi.\rho$ is cuspidal, then
   

$$
\mathrm{HasPairEps}\bigl(\psi,\pi.\rho,\tau.\rho,
   \uparrow \varepsilon(E,w,h,\psi,((rc(\mathrm{cls}\,\pi)).\mathrm{lpChar}(rc(\mathrm{cls}\,\tau))))\bigr)
$$

   holds. The value of $\varepsilon$ is a unit of $\mathbb C$ and is coerced to a complex number in `HasPairEps`.

5. `twist`: for every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$, every smooth character $\chi$, and proof $h_\chi$,
   

$$
rc(x.\mathrm{tw}(\chi,h_\chi))
   =
   (rc(x)).\mathrm{lpChar}(rc(\mathrm{IrrGL.ofChar}(\chi,h_\chi))).
$$

6. `central`: for every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$ and every character
   

$$
\omega : (w.\mathrm{adicCompletion}(E))^\times \to^* \mathbb C^\times,
$$

   if $x.\mathrm{rep}$ has central character $\omega$, then for every $\sigma:\mathrm{Weil}(h)$,
   

$$
((rc(x)).\mathrm{eig}(\sigma)).\mathrm{prod}
   =
   \uparrow(\omega(a(\sigma))).
$$

   The left side is the product of the multiset of eigenvalues of the characteristic polynomial.

7. `dual`: for every $n:\mathbb N$ and irreducible representations $\pi,\pi'$ of $\mathrm{GL}_n(w.\mathrm{adicCompletion}(E))$, if $\pi'$ is equivalent to the contragredient `contra π.ρ`, then
   

$$
rc(\mathrm{cls}\,\pi') = (rc(\mathrm{cls}\,\pi)).\mathrm{lpDual}.
$$

8. `cusp`: for every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$,
   

$$
x.\mathrm{IsCusp} \iff \mathrm{IsIrrWD}(rc(x)).
$$

9. `langlands`: for every list
   

$$
l : \mathrm{List}(\mathrm{Segment}(w.\mathrm{adicCompletion}(E)))
$$

   and every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$, if $x.\mathrm{rep}$ has Langlands data $l$ in the sense
   

$$
\mathrm{IsL}((l:\mathrm{Multiset}(\mathrm{Segment}(w.\mathrm{adicCompletion}(E)))),x.\mathrm{rep}),
$$

   then
   

$$
rc(x)
   =
   \mathrm{sumList}\Bigl(
     l.\mathrm{map}\bigl(\Delta \mapsto
       ((rc(\Delta.\mathrm{first})).\mathrm{lpTw}(((\Delta.\mathrm{len}:\mathbb R)-1)/2))
       .\mathrm{lpChar}(\mathrm{WD.lpSp}(h,\Delta.\mathrm{len}))\bigr)\Bigr).
$$

   Here $\Delta.\mathrm{first}$ is the first cuspidal irreducible class of the segment and $\Delta.\mathrm{len}$ is its length.

10. `det`: for every $t:\mathbb N$, every smooth character $\chi$, and proof $h_\chi$,
    

$$
rc(\mathrm{cls}(\mathrm{IrrRep.det}(\mathrm{Fin}\,t,\chi,h_\chi)))
    =
    \mathrm{sumList}\Bigl(
      (\mathrm{List.range}\,t).\mathrm{map}\bigl(
        j \mapsto (rc(\mathrm{IrrGL.ofChar}(\chi,h_\chi)))
          .\mathrm{lpTw}(((t:\mathbb R)-1)/2 - j)\bigr)\Bigr).
$$

11. `prod`: for every $r,t:\mathbb N$, irreducible representations $\sigma$ of $\mathrm{GL}_r$, $\tau$ of $\mathrm{GL}_t$, and $\pi$ of $\mathrm{GL}_{r+t}$, if $\pi$ is equivalent to the parabolic induction product `prod₂ σ.ρ τ.ρ`, then
    

$$
rc(\mathrm{cls}\,\pi)
    =
    (rc(\mathrm{cls}\,\sigma)).\mathrm{lpSum}(rc(\mathrm{cls}\,\tau)).
$$

12. `supp`: for every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$ and every multiset $s$ of irreducible $\mathrm{GL}$-classes, if $x.\mathrm{rep}$ has support $s$, then for every $\sigma:\mathrm{Weil}(h)$,
    

$$
(rc(x)).\mathrm{charPol}(\sigma)
    =
    \Bigl(s.\mathrm{map}(y \mapsto (rc(y)).\mathrm{charPol}(\sigma))\Bigr).\mathrm{prod}.
$$

13. `sph`: for every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$,
    

$$
\mathrm{IsSpherical}(x.\mathrm{rep}) \iff (rc(x)).\mathrm{unr}.
$$

14. `sat`: for every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$ and every family
    

$$
\alpha : \mathrm{Fin}(x.1) \to \mathbb C^\times,
$$

    if $x.\mathrm{rep}$ has Satake parameters $\alpha$, then
    

$$
rc(x) = \mathrm{WD.mk}(\mathrm{WDRep.diag}(h, i \mapsto (\alpha(i))^{-1})).
$$

15. `depth`: for every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$,
    

$$
\mathrm{fixed}(x.\mathrm{rep},\mathrm{KOne}(w.\mathrm{adicCompletion}(E),\mathrm{Fin}(x.1))) \ne \bot
    \iff
    \mathrm{IsTameWD}(rc(x)).
$$

---

D6. `GlobalTheory.LocLanglands.IsRec`

This definition has an explicit parameter $h:\mathrm{IsPlaceOver}(A,w)$ and an explicit parameter

$$
rc : \mathrm{IrrGL}(w.\mathrm{adicCompletion}(E)) \to \mathrm{WD}(h).
$$

It returns a proposition. It says that there exist

- $a : \mathrm{Weil}(h) \to^* (w.\mathrm{adicCompletion}(E))^\times$,
- $ha : \mathrm{IsLocalArtin}(h,a)$,
- $\varepsilon : \mathrm{EpsFamily}(A)$,

such that $\mathrm{IsDeligneEps}(\varepsilon)$ holds and $\mathrm{Laws}(a,ha,\varepsilon,rc)$ holds.

---

D7. `GlobalTheory.LocLanglands.FieldCompatible`

This definition has, in addition to the ambient variables, implicit parameters

- $E',\Omega':\mathrm{Type}$ with `[Field E']`, `[NumberField E']`, `[Field Ω']`, `[Algebra E' Ω']`, `[IsAlgClosure E' Ω']`,
- $A':\mathrm{ValuationSubring}(\Omega')$,
- $w':\mathrm{HeightOneSpectrum}(\mathcal O_{E'})$,
- $h':\mathrm{IsPlaceOver}(A',w')$,

and explicit parameters

$$
rc : \mathrm{IrrGL}(w.\mathrm{adicCompletion}(E)) \to \mathrm{WD}(h),
$$

$$
rc' : \mathrm{IrrGL}(w'.\mathrm{adicCompletion}(E')) \to \mathrm{WD}(h').
$$

It returns a proposition. It says: for every ring equivalence $\varphi:\Omega \simeq \Omega'$, every ring homomorphism $j:E \to E'$, and every ring equivalence

$$
i : w.\mathrm{adicCompletion}(E) \simeq w'.\mathrm{adicCompletion}(E'),
$$

if

- for all $z:\Omega$, $\varphi(z)\in A'$ iff $z\in A$;
- for all $x:E$, $\varphi(\mathrm{algebraMap}(E,\Omega,x)) = \mathrm{algebraMap}(E',\Omega',j(x))$;
- $i$ is continuous;
- for all $x:E$, $i(\mathrm{algebraMap}(E,w.\mathrm{adicCompletion}(E),x)) = \mathrm{algebraMap}(E',w'.\mathrm{adicCompletion}(E'),j(x))$;

then for every $n:\mathbb N$, every irreducible representation $\pi$ of $\mathrm{GL}_n(w.\mathrm{adicCompletion}(E))$, every irreducible representation $\pi'$ of $\mathrm{GL}_n(w'.\mathrm{adicCompletion}(E'))$, and every linear equivalence $e:\pi.V \simeq \pi'.V$, if for all $g$ and $v$,

$$
e(\pi.\rho(g)(v)) = \pi'.\rho(\mathrm{GeneralLinearGroup.map}(i)(g))(e(v)),
$$

then there exist

$$
b : \mathrm{WDRep}(h,\mathrm{Fin}\,n \to \mathbb C),\qquad
b' : \mathrm{WDRep}(h',\mathrm{Fin}\,n \to \mathbb C)
$$

such that

- $\mathrm{WD.mk}(b) = rc(\mathrm{cls}\,\pi)$,
- $\mathrm{WD.mk}(b') = rc'(\mathrm{cls}\,\pi')$,
- $b.N = b'.N$,
- for all $\sigma:\mathrm{Weil}(h)$ and $\sigma':\mathrm{Weil}(h')$, if for all $z:\Omega$,
  

$$
\varphi((\sigma:\mathrm{G}(E,\Omega))(z))
  =
  (\sigma':\mathrm{G}(E',\Omega'))(\varphi(z)),
$$

  then $b.\rho(\sigma)=b'.\rho(\sigma')$.

---

D8. `GlobalTheory.Published.LocalLanglandsGL`

This is a closed proposition, with no explicit parameters. It is the conjunction of two statements.

First, for every choice of $E,\Omega:\mathrm{Type}$ with `[Field E]`, `[NumberField E]`, `[Field Ω]`, `[Algebra E Ω]`, `[IsAlgClosure E Ω]`, every valuation subring $A:\mathrm{ValuationSubring}(\Omega)$, every $w:\mathrm{HeightOneSpectrum}(\mathcal O_E)$, and every $h:\mathrm{IsPlaceOver}(A,w)$, there exists a unique

$$
rc : \mathrm{IrrGL}(w.\mathrm{adicCompletion}(E)) \to \mathrm{WD}(h)
$$

such that $\mathrm{IsRec}(h,rc)$ holds.

Second, for every two such local-field/place data

$$
(E,\Omega,A,w,h),\qquad (E',\Omega',A',w',h')
$$

and every two maps

$$
rc : \mathrm{IrrGL}(w.\mathrm{adicCompletion}(E)) \to \mathrm{WD}(h),
$$

$$
rc' : \mathrm{IrrGL}(w'.\mathrm{adicCompletion}(E')) \to \mathrm{WD}(h'),
$$

if $\mathrm{IsRec}(h,rc)$ and $\mathrm{IsRec}(h',rc')$, then $\mathrm{FieldCompatible}(rc,rc')$ holds.

---

D9. `GlobalTheory.LocLanglands.lpChar_lpOfChar`

For every explicit $x:\mathrm{WD}(h)$, every smooth character

$$
\xi : \mathrm{Weil}(h) \to^* \mathbb C^\times
$$

with explicit proof $h_\xi:\mathrm{WeilDeligne.IsSmooth}(\xi)$,

$$
x.\mathrm{lpChar}(\mathrm{WD.lpOfChar}(h,\xi,h_\xi))
=
x.\mathrm{lpTwist}(\xi,h_\xi).
$$

That is, tensoring $x$ with the rank-one Weil–Deligne object attached to the smooth character $\xi$ is the same as twisting $x$ by $\xi$.

Proof: represent $x$ as $\mathrm{WD.mk}(b)$ for some $n$ and $b:\mathrm{WDRep}(h,\mathrm{Fin}\,n\to\mathbb C)$, using `WD.exists_rep`. Rewrite `WD.lpOfChar`, `WD.lpChar_mk`, and `WD.lpTwist_mk`. Then construct an isomorphism of Weil–Deligne representations between the tensor product with the one-dimensional object and the twist. The required linear equivalence is the composite of the tensor-product congr with the canonical identification of a tensor product with $\mathbb C$ in one factor and the right unitor. Its compatibility with the Weil action is checked by tensor-product induction: zero, pure tensors, and addition, using scalar commutativity. Its compatibility with the monodromy operator is checked similarly by tensor-product induction. Finally, `WD.sound` converts this isomorphism into equality in $\mathrm{WD}(h)$.

---

D10. `GlobalTheory.LocLanglands.resCard_eq_normV`

For every $E$ with `[Field E]` and `[NumberField E]`, and every explicit

$$
w:\mathrm{HeightOneSpectrum}(\mathcal O_E),
$$

one has

$$
\mathrm{resCard}(w.\mathrm{adicCompletion}(E)) = \mathrm{normV}(w).
$$

Here `resCard` is the cardinality of the residue field of the local field $w.\mathrm{adicCompletion}(E)$, and `normV` is the absolute norm of the height-one prime $w$.

Proof: first show that the compatible valuation on the adic completion is equivalent to the canonical valued valuation. Using this equivalence, prove that the integer ring of the adic completion equals the subring coming from the adic-completion integers. Then use `Formalism.UG.P.tjcosets_card_residue`, which identifies the cardinality of the residue field of the adic-completion integers with `Formalism.UG.qV E w`. The equality of integer rings gives an equivalence of residue fields via `IsLocalRing.ResidueField.mapEquiv` and `RingEquiv.subringCongr`; applying `Nat.card_congr` gives

$$
\mathrm{resCard}(w.\mathrm{adicCompletion}(E)) = \mathrm{Formalism.UG.qV}(E,w).
$$

The latter is definitionally the norm of $w$.

---

D11. `GlobalTheory.LocLanglands.IsLocalArtin.unrChar_comp`

Let $a:\mathrm{Weil}(h)\to^*(w.\mathrm{adicCompletion}(E))^\times$ be implicit, let $ha:\mathrm{IsLocalArtin}(h,a)$ be explicit, and let $c:\mathbb C^\times$ be explicit. Then

$$
\bigl(\mathrm{SmGL.unrChar}(w.\mathrm{adicCompletion}(E),c)\bigr)\circ a
=
\mathrm{WeilDeligne.unrChar}(h,c^{-1}).
$$

Both sides are monoid homomorphisms $\mathrm{Weil}(h)\to\mathbb C^\times$.

Proof: extend both sides to functions by `MonoidHom.ext` at an arbitrary $\sigma:\mathrm{Weil}(h)$. Rewrite composition, `SmGL.unrChar_apply`, the equality $ha.\mathrm{ord\_eq}$ that says

$$
\mathrm{ord}_{w.\mathrm{adicCompletion}(E)}(a(\sigma)) = -\deg(\sigma),
$$

and `WeilDeligne.unrChar_apply`. The final equality is the elementary identity $z^{-n}=(z^{-1})^n$, using `zpow_neg` and `inv_zpow`.

---

D12. `GlobalTheory.LocLanglands.IsLocalArtin.absPow_comp`

With $a$ implicit and $ha:\mathrm{IsLocalArtin}(h,a)$ explicit, for every $s:\mathbb R$,

$$
\bigl(\mathrm{absPow}(w.\mathrm{adicCompletion}(E),s)\bigr)\circ a
=
\mathrm{WeilDeligne.unrChar}(h,\mathrm{qPow}(w,s)).
$$

Both sides are monoid homomorphisms $\mathrm{Weil}(h)\to\mathbb C^\times$.

Proof: use `MonoidHom.ext` and then `Units.ext` to compare underlying complex numbers at an arbitrary $\sigma$. Let $h_q$ be the nonnegativity of $(\mathrm{normV}(w):\mathbb R)$. Rewrite the composition, `val_absPow_ofReal`, the formula `GlobalTheory.LGrp.nabs_eq_zpow`, the equality $ha.\mathrm{ord\_eq}$, and use `resCard_eq_normV` from D10 to replace the residue cardinality by $\mathrm{normV}(w)$. Rewrite `WeilDeligne.unrChar_apply`, unit powers, and `coe_qPow`. The remaining identity is an elementary manipulation of real and complex powers: convert integer powers to real powers, combine exponents with `Real.rpow_mul`, commute the exponents, and use `Complex.ofReal_zpow` and `Complex.ofReal_cpow`.

---

D13. `GlobalTheory.LocLanglands.Laws.tw_eq`

Assume implicit $a,ha,\varepsilon,rc$ and let

$$
H:\mathrm{Laws}(a,ha,\varepsilon,rc)
$$

be explicit. For every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$, every smooth character

$$
\chi : (w.\mathrm{adicCompletion}(E))^\times \to^* \mathbb C^\times
$$

with proof $h_\chi:\mathrm{IsSmoothChar}(\chi)$,

$$
rc(x.\mathrm{tw}(\chi,h_\chi))
=
(rc(x)).\mathrm{lpTwist}(\chi\circ a,\;ha.\mathrm{smooth}(h_\chi)).
$$

Thus twisting the $\mathrm{GL}$-object by $\chi$ corresponds to twisting the Weil–Deligne object by the transported character $\chi\circ a$.

Proof: rewrite using the `twist` field of $H$, which replaces the left side by

$$
(rc(x)).\mathrm{lpChar}(rc(\mathrm{IrrGL.ofChar}(\chi,h_\chi))).
$$

Then rewrite the `one` field of $H$, which identifies $rc(\mathrm{IrrGL.ofChar}(\chi,h_\chi))$ with

$$
\mathrm{WD.lpOfChar}(h,\chi\circ a,ha.\mathrm{smooth}(h_\chi)).
$$

Finally apply D9, `lpChar_lpOfChar`, to convert $\mathrm{lpChar}$ with $\mathrm{lpOfChar}$ into `lpTwist`.

---

D14. `GlobalTheory.LocLanglands.Laws.nu_eq`

Assume $H:\mathrm{Laws}(a,ha,\varepsilon,rc)$. For every $x:\mathrm{IrrGL}(w.\mathrm{adicCompletion}(E))$ and every $s:\mathbb R$,

$$
rc(x.\mathrm{nu}(s)) = (rc(x)).\mathrm{lpTw}(s).
$$

Here `IrrGL.nu` is twisting by the local character $\mathrm{absPow}(w.\mathrm{adicCompletion}(E),s)$, and `WD.lpTw` is the corresponding Weil–Deligne twist by $s$.

Proof: unfold `IrrGL.nu` as the twist by $\mathrm{absPow}$ with its smoothness proof. Apply D13, `Laws.tw_eq`, to reduce the statement to an equality of the transported character with the unramified Weil–Deligne character defining `WD.lpTw`. The required equality of characters is exactly D12, `ha.absPow_comp(s)`.

---

D15. `GlobalTheory.LocLanglands.Laws.eq_iff`

Assume $H:\mathrm{Laws}(a,ha,\varepsilon,rc)$. For every implicit $n:\mathbb N$ and every two explicit irreducible representations $\pi,\pi'$ of $\mathrm{GL}_n(w.\mathrm{adicCompletion}(E))$,

$$
rc(\mathrm{cls}\,\pi) = rc(\mathrm{cls}\,\pi')
\iff
\mathrm{Nonempty}(\pi.\rho.\mathrm{Equiv}(\pi'.\rho)).
$$

That is, $rc$ is injective on irreducible $\mathrm{GL}_n$-classes and equality of images is exactly isomorphism of the underlying irreducible representations.

Proof: use the bijectivity field $H.\mathrm{bij}$; in particular, injectivity gives

$$
rc(\mathrm{cls}\,\pi)=rc(\mathrm{cls}\,\pi')
\iff
\mathrm{cls}\,\pi = \mathrm{cls}\,\pi'.
$$

Then use `IrrGL.of_eq_of` with the underlying representations $\pi.\rho,\pi'.\rho$ and their smoothness and irreducibility proofs. This identifies equality of the corresponding irreducible classes with the existence of an equivalence between $\pi.\rho$ and $\pi'.\rho$.

---

D16. `GlobalTheory.LocLanglands.Laws.exists_rep`

Assume $H:\mathrm{Laws}(a,ha,\varepsilon,rc)$. For every explicit $y:\mathrm{WD}(h)$, there exists an irreducible representation

$$
\pi : \mathrm{IrrRep}(\mathrm{GL}_{y.\mathrm{lpDim}}(w.\mathrm{adicCompletion}(E)))
$$

such that

$$
rc(\mathrm{cls}\,\pi) = y.
$$

Thus every Weil–Deligne object is the image of an irreducible $\mathrm{GL}$-representation of dimension equal to its `lpDim`.

Proof: use surjectivity $H.\mathrm{bij}.2$ to write $y=rc(\langle n,c\rangle)$ for some $n:\mathbb N$ and some irreducible class $c$ of $\mathrm{GL}_n(w.\mathrm{adicCompletion}(E))$. For any $m$ with $m=n$, the representative $c.\mathrm{rep}$ gives an irreducible representation of $\mathrm{GL}_m$, and the identity $c.\mathrm{rep}.\mathrm{cl}=c$ shows

$$
rc(\mathrm{cls}(c.\mathrm{rep}))=rc(\langle n,c\rangle).
$$

Finally, the `dim` field of $H$ gives $(rc(\langle n,c\rangle)).\mathrm{lpDim}=n$, so after substituting $y=rc(\langle n,c\rangle)$ one has $y.\mathrm{lpDim}=n$. Applying the previous construction with $m=y.\mathrm{lpDim}$ yields the desired $\pi$.
