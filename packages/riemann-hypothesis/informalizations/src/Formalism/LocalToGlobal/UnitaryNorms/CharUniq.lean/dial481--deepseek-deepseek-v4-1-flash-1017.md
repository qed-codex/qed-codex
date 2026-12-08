---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/CharUniq.lean"
declarations: ["Formalism.L2.Host.HChar.resFin_apply", "Formalism.L2.Host.HChar.resInf_apply", "Formalism.L2.Host.HChar.resFin_mul", "Formalism.L2.Host.HChar.resFin_inv", "Formalism.L2.Host.HChar.resInf_mul", "Formalism.L2.Host.HChar.resInf_inv", "Formalism.L2.Host.HChar.TrivOn.mul", "Formalism.L2.Host.HChar.TrivOn.inv", "Formalism.L2.Host.HChar.ResEta.mul", "Formalism.L2.Host.HChar.ResEta.div", "Formalism.L2.Host.HChar.LevelLe.mul", "Formalism.L2.Host.HChar.LevelLe.inv", "Formalism.L2.Host.HChar.UnrAt.mul", "Formalism.L2.Host.HChar.UnrAt.inv", "Formalism.L2.Host.HChar.IsUnitary.mul", "Formalism.L2.Host.HChar.IsUnitary.inv", "Formalism.L2.Host.HChar.HasInf.mul_triv", "Formalism.L2.Host.HChar.HasInf.div", "Formalism.L2.Host.HChar.HasInfQ.mul_triv", "Formalism.L2.Host.HChar.HasInfQ.div", "Formalism.L2.Host.isClsF_one", "Formalism.L2.Host.IsEtaT.mul_cls", "Formalism.L2.Host.IsEtaT.div_cls", "Formalism.L2.Host.IsChiPsi.mul_cls", "Formalism.L2.Host.IsChiPsi.div_cls", "Formalism.L2.Host.IsEtaT.sq_chiPsi", "Formalism.L2.Host.PiBar.overP", "Formalism.L2.Host.IsMu0.mul_cls", "Formalism.L2.Host.IsMu0.div_cls", "Formalism.L2.Host.Mu0Unique", "Formalism.L2.Host.isPsi_one", "Formalism.L2.Host.HChar.isUnitary_of_order", "Formalism.L2.Host.IsDelta.unitary"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cdf8e23700a8eefd68c07fd1504cd906d04d79e57d97d78ff4b49c20932b498e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 35, "undecided": 2, "verified": 33, "wrong": 0}
---

# Setting

This module is taken in a `noncomputable` section. It is contained in the namespace `Formalism.L2.Host`, with the namespaces `Formalism.BasicNotions`, `Formalism.FrobeniusOrbits`, `NumberField`, `IsDedekindDomain`, `Neutral.B1`, and `ReciprocityTheory.Neutral.Bridge.HCFR` opened.

For the first group of declarations, D1–D21, the ambient data are implicit variables

$$
L : \mathrm{Type},\quad [\mathrm{Field}\ L],\quad [\mathrm{NumberField}\ L],
$$

and

$$
F : \mathrm{Type},\quad [\mathrm{Field}\ F],\quad [\mathrm{NumberField}\ F],\quad [\mathrm{Algebra}\ F\ L].
$$

These declarations live in the namespace `Formalism.L2.Host.HChar`. We write $F^\times$ for the units of $F$, $\operatorname{HeightOneSpectrum}(\mathcal O_F)$ for the finite places of $F$, and $\operatorname{InfinitePlace}(F)$ for the infinite places of $F$. The symbols $\operatorname{aboveF}_F(v)$ and $\operatorname{aboveInf}_F(w)$ denote the finite and infinite places of $L$ above $v$ and $w$, respectively, and $\operatorname{upF}_F : F^\times \to L^\times$ is induced by the algebra map $F \to L$. For a Hecke character $\chi$ of $L$, the notation $\chi.\mathrm{resFin}_v$, $\chi.\mathrm{resInf}_w$, $\chi.\mathrm{locK}_v$, $\chi.\mathrm{locInf}_w$, $\chi.\mathrm{TrivOn}_F$, and $\chi.\mathrm{ResEta}_F$ is as in the reference material.

For the second group, D22–D35, the ambient data are implicit variables

$$
R : \texttt{Formalism.BasicNotions.Ranks},\qquad
H : \texttt{Formalism.BasicNotions.Host}\ R.
$$

The field $H.E$ is the number field attached to $H$, and $H.F$ is the maximal real subfield of $H.E$. We use the structures `IsClsF`, `IsEtaT`, `IsChiPsi`, `IsMu0`, `IsDelta`, `IsPsi`, `PiBar`, and `Omg` from the reference material. The symbols $H.g : \mathrm{Fin}\,2 \to \mathbb N$, $R.\Psi$, and $\operatorname{OverP}_H(p,v)$ have their reference meanings. All products and inverses of Hecke characters are taken in the group structure of Hecke characters, i.e. pointwise on ideles.

---

## D1. `Formalism.L2.Host.HChar.resFin_apply`

Let $\chi$ be a Hecke character of $L$, let $v$ be a finite place of $F$, and let $k \in F^\times$. Then

$$
\chi.\mathrm{resFin}_v(k)
=
\prod_{P \in \operatorname{aboveF}_F(v)}
\chi.\mathrm{locK}_P\bigl(\operatorname{upF}_F(k)\bigr).
$$

The proof is by unfolding the definition of $\mathrm{resFin}$ and simplifying.

---

## D2. `Formalism.L2.Host.HChar.resInf_apply`

Let $\chi$ be a Hecke character of $L$, let $w$ be an infinite place of $F$, and let $k \in F^\times$. Then

$$
\chi.\mathrm{resInf}_w(k)
=
\prod_{w' \in \operatorname{aboveInf}_F(w)}
\chi.\mathrm{locInf}_{w'}\bigl(\operatorname{atInf}_{w'}(\operatorname{upF}_F(k))\bigr).
$$

The proof is by unfolding the definition of $\mathrm{resInf}$ and simplifying.

---

## D3. `Formalism.L2.Host.HChar.resFin_mul`

Let $\chi,\chi'$ be Hecke characters of $L$, let $v$ be a finite place of $F$, and let $k \in F^\times$. Then

$$
(\chi\chi').\mathrm{resFin}_v(k)
=
\chi.\mathrm{resFin}_v(k)\cdot \chi'.\mathrm{resFin}_v(k).
$$

The proof rewrites the three occurrences of $\mathrm{resFin}$ using D1 and then uses distributivity of finite products over multiplication.

---

## D4. `Formalism.L2.Host.HChar.resFin_inv`

Let $\chi$ be a Hecke character of $L$, let $v$ be a finite place of $F$, and let $k \in F^\times$. Then

$$
(\chi^{-1}).\mathrm{resFin}_v(k)
=
\bigl(\chi.\mathrm{resFin}_v(k)\bigr)^{-1}.
$$

The proof rewrites D1 twice and uses the fact that finite products commute with inversion.

---

## D5. `Formalism.L2.Host.HChar.resInf_mul`

Let $\chi,\chi'$ be Hecke characters of $L$, let $w$ be an infinite place of $F$, and let $k \in F^\times$. Then

$$
(\chi\chi').\mathrm{resInf}_w(k)
=
\chi.\mathrm{resInf}_w(k)\cdot \chi'.\mathrm{resInf}_w(k).
$$

The proof rewrites the three occurrences of $\mathrm{resInf}$ using D2 and then uses distributivity of finite products over multiplication.

---

## D6. `Formalism.L2.Host.HChar.resInf_inv`

Let $\chi$ be a Hecke character of $L$, let $w$ be an infinite place of $F$, and let $k \in F^\times$. Then

$$
(\chi^{-1}).\mathrm{resInf}_w(k)
=
\bigl(\chi.\mathrm{resInf}_w(k)\bigr)^{-1}.
$$

The proof rewrites D2 twice and uses the fact that finite products commute with inversion.

---

## D7. `Formalism.L2.Host.HChar.TrivOn.mul`

Let $\chi,\chi'$ be Hecke characters of $L$. Assume $\chi.\mathrm{TrivOn}_F$ and $\chi'.\mathrm{TrivOn}_F$. Then

$$
(\chi\chi').\mathrm{TrivOn}_F.
$$

The proof treats the finite and infinite parts separately. On the finite part it uses D3, the two triviality hypotheses, and multiplication by $1$; on the infinite part it uses D5, the two triviality hypotheses, and multiplication by $1$.

---

## D8. `Formalism.L2.Host.HChar.TrivOn.inv`

Let $\chi$ be a Hecke character of $L$. Assume $\chi.\mathrm{TrivOn}_F$. Then

$$
(\chi^{-1}).\mathrm{TrivOn}_F.
$$

The proof treats the finite and infinite parts separately. It uses D4 and D6 together with the corresponding triviality hypotheses and the identity $1^{-1}=1$.

---

## D9. `Formalism.L2.Host.HChar.ResEta.mul`

Let $\chi,\xi$ be Hecke characters of $L$. Assume $\chi.\mathrm{ResEta}_F$ and $\xi.\mathrm{TrivOn}_F$. Then

$$
(\chi\xi).\mathrm{ResEta}_F.
$$

The proof treats finite and infinite parts separately. On the finite part it uses D3, the equality of $\chi.\mathrm{resFin}$ with the eta factor, and the triviality of $\xi.\mathrm{resFin}$; on the infinite part it uses D5 and the corresponding infinite identities. In both cases the factor $1$ from $\xi$ is removed by multiplication by one.

---

## D10. `Formalism.L2.Host.HChar.ResEta.div`

Let $\chi,\chi'$ be Hecke characters of $L$. Assume $\chi.\mathrm{ResEta}_F$ and $\chi'.\mathrm{ResEta}_F$. Then

$$
(\chi' \chi^{-1}).\mathrm{TrivOn}_F.
$$

The proof treats finite and infinite parts separately. On the finite part it uses D3 and D4 to reduce to $\eta\eta^{-1}=1$, where both factors are the same eta factor from the two `ResEta` hypotheses; on the infinite part it uses D5 and D6 similarly.

---

## D11. `Formalism.L2.Host.HChar.LevelLe.mul`

Let $\chi,\chi'$ be Hecke characters of $L$, let $v$ be a finite place of $L$, and let $n \in \mathbb N$. Assume $\chi.\mathrm{LevelLe}_v(n)$ and $\chi'.\mathrm{LevelLe}_v(n)$. Then

$$
(\chi\chi').\mathrm{LevelLe}_v(n).
$$

The proof takes an arbitrary local unit $x$ at $v$ satisfying the unit and valuation conditions for level $n$. It rewrites the local value of the product using the local multiplication formula, applies the two level hypotheses to obtain $1$ and $1$, and concludes that the product is $1$.

---

## D12. `Formalism.L2.Host.HChar.LevelLe.inv`

Let $\chi$ be a Hecke character of $L$, let $v$ be a finite place of $L$, and let $n \in \mathbb N$. Assume $\chi.\mathrm{LevelLe}_v(n)$. Then

$$
(\chi^{-1}).\mathrm{LevelLe}_v(n).
$$

The proof applies the local inversion formula and the level hypothesis to get $1^{-1}=1$.

---

## D13. `Formalism.L2.Host.HChar.UnrAt.mul`

Let $\chi,\chi'$ be Hecke characters of $L$, and let $v$ be a finite place of $L$. Assume $\chi.\mathrm{UnrAt}_v$ and $\chi'.\mathrm{UnrAt}_v$. Then

$$
(\chi\chi').\mathrm{UnrAt}_v.
$$

The proof takes an arbitrary local unit $x$ at $v$, rewrites the local value of the product, applies the two unramified hypotheses to obtain $1$ and $1$, and concludes that the product is $1$.

---

## D14. `Formalism.L2.Host.HChar.UnrAt.inv`

Let $\chi$ be a Hecke character of $L$, and let $v$ be a finite place of $L$. Assume $\chi.\mathrm{UnrAt}_v$. Then

$$
(\chi^{-1}).\mathrm{UnrAt}_v.
$$

The proof applies the local inversion formula and the unramified hypothesis to get $1^{-1}=1$.

---

## D15. `Formalism.L2.Host.HChar.UnrAt.levelLe`

Let $\chi$ be a Hecke character of $L$, let $v$ be a finite place of $L$, and let $n \in \mathbb N$. Assume $\chi.\mathrm{UnrAt}_v$. Then

$$
\chi.\mathrm{LevelLe}_v(n).
$$

The proof ignores the valuation condition in the definition of level $n$ and uses the unramified hypothesis directly to show that every local unit has local value $1$.

---

## D16. `Formalism.L2.Host.HChar.IsUnitary.mul`

Let $\chi,\chi'$ be Hecke characters of $L$. Assume $\chi.\mathrm{IsUnitary}$ and $\chi'.\mathrm{IsUnitary}$. Then

$$
(\chi\chi').\mathrm{IsUnitary}.
$$

The proof evaluates at an arbitrary idele $x$, writes the complex unit of the product as the product of the two complex units, and uses multiplicativity of the complex norm and the two unitarity hypotheses to obtain $1\cdot 1=1$.

---

## D17. `Formalism.L2.Host.HChar.IsUnitary.inv`

Let $\chi$ be a Hecke character of $L$. Assume $\chi.\mathrm{IsUnitary}$. Then

$$
(\chi^{-1}).\mathrm{IsUnitary}.
$$

The proof evaluates at an arbitrary idele, rewrites the complex unit of the inverse as the inverse of the complex unit, uses multiplicativity of the norm and the unitarity hypothesis, and concludes $1^{-1}=1$.

---

## D18. `Formalism.L2.Host.HChar.HasInf.mul_triv`

Let $I$ be a finite type, let $\varphi : I \to (L \to_{\mathbb Q} \mathbb C)$ be a finite family of complex embeddings, and let $n : I \to \mathbb Z$. Let $\chi,\xi$ be Hecke characters of $L$. Assume $\chi.\mathrm{HasInf}(\varphi,n)$ and $\xi.\mathrm{inf}(k)=1$ for every $k \in L^\times$. Then

$$
(\chi\xi).\mathrm{HasInf}(\varphi,n).
$$

The proof evaluates at an arbitrary $k \in L^\times$, rewrites the infinity component of the product, uses the triviality of $\xi.\mathrm{inf}(k)$, and then applies the hypothesis for $\chi$.

---

## D19. `Formalism.L2.Host.HChar.HasInf.div`

Let $I$ be a finite type, let $\varphi : I \to (L \to_{\mathbb Q} \mathbb C)$, and let $n : I \to \mathbb Z$. Let $\chi,\chi'$ be Hecke characters of $L$. Assume $\chi.\mathrm{HasInf}(\varphi,n)$ and $\chi'.\mathrm{HasInf}(\varphi,n)$. Then for every $k \in L^\times$,

$$
(\chi' \chi^{-1}).\mathrm{inf}(k)=1.
$$

The proof rewrites the infinity component of $\chi'\chi^{-1}$, uses the two `HasInf` formulas to see that the complex values of $\chi'.\mathrm{inf}(k)$ and $\chi.\mathrm{inf}(k)$ are equal, and concludes equality of units.

---

## D20. `Formalism.L2.Host.HChar.HasInfQ.mul_triv`

Let $I$ be a finite type, let $\varphi : I \to (L \to_{\mathbb Q} \mathbb C)$, and let $a : I \to \mathbb Q$. Let $\chi,\xi$ be Hecke characters of $L$. Assume $\chi.\mathrm{HasInfQ}(\varphi,a)$ and $\xi.\mathrm{inf}(k)=1$ for every $k \in L^\times$. Then

$$
(\chi\xi).\mathrm{HasInfQ}(\varphi,a).
$$

The proof extracts an integer-valued function $n$ witnessing $\chi.\mathrm{HasInfQ}(\varphi,a)$, uses the same $n$, and applies D18.

---

## D21. `Formalism.L2.Host.HChar.HasInfQ.div`

Let $I$ be a finite type, let $\varphi : I \to (L \to_{\mathbb Q} \mathbb C)$, and let $a : I \to \mathbb Q$. Let $\chi,\chi'$ be Hecke characters of $L$. Assume $\chi.\mathrm{HasInfQ}(\varphi,a)$ and $\chi'.\mathrm{HasInfQ}(\varphi,a)$. Then for every $k \in L^\times$,

$$
(\chi' \chi^{-1}).\mathrm{inf}(k)=1.
$$

The proof extracts integer witnesses $n$ and $n'$ for the two `HasInfQ` hypotheses. Since both cast to $2a$, the functions $n$ and $n'$ are equal; after substituting, D19 gives the claim.

---

## D22. `Formalism.L2.Host.isClsF_one`

Let $R$ be a rank datum and $H$ a host over $R$. The identity Hecke character of $H.E$ satisfies

$$
\mathrm{IsClsF}_H(1).
$$

The proof constructs the four components of `IsClsF`. Unitarity is immediate because the complex unit is $1$. The local unramified condition and the trivial infinity condition are immediate for the identity character. For triviality on $H.F$, the finite part is evaluated using D1, where each factor is the local value of the identity character and hence $1$; the finite product is $1$. The infinite part is evaluated similarly using D2.

---

## D23. `Formalism.L2.Host.IsEtaT.mul_cls`

Let $\chi,\xi$ be Hecke characters of $H.E$. Assume $\mathrm{IsEtaT}_H(\chi)$ and $\mathrm{IsClsF}_H(\xi)$. Then

$$
\mathrm{IsEtaT}_H(\chi\xi).
$$

The proof builds the `IsEtaT` structure componentwise. Unitarity follows from D16. The unramified condition follows from D13. The `ResEta` condition follows from D9, using the `ResEta` hypothesis for $\chi$ and the triviality hypothesis for $\xi$. The infinity condition follows from D18, using the triviality of $\xi.\mathrm{inf}$.

---

## D24. `Formalism.L2.Host.IsEtaT.div_cls`

Let $\chi,\chi'$ be Hecke characters of $H.E$. Assume $\mathrm{IsEtaT}_H(\chi)$ and $\mathrm{IsEtaT}_H(\chi')$. Then

$$
\mathrm{IsClsF}_H(\chi' \chi^{-1}).
$$

The proof builds the `IsClsF` structure componentwise. Unitarity follows from D16 and D17. The unramified condition follows from D13 and D14. The triviality of the infinity component follows from D19. The triviality on $H.F$ follows from D10, applied to the two `ResEta` hypotheses.

---

## D25. `Formalism.L2.Host.IsChiPsi.mul_cls`

Let $\chi,\xi$ be Hecke characters of $H.E$. Assume $\mathrm{IsChiPsi}_H(\chi)$ and $\mathrm{IsClsF}_H(\xi)$. Then

$$
\mathrm{IsChiPsi}_H(\chi\xi).
$$

The proof builds the `IsChiPsi` structure componentwise. Unitarity follows from D16. The unramified condition follows from D13. Triviality on $H.F$ follows from D7. The infinity condition follows from D18, using the triviality of $\xi.\mathrm{inf}$.

---

## D26. `Formalism.L2.Host.IsChiPsi.div_cls`

Let $\chi,\chi'$ be Hecke characters of $H.E$. Assume $\mathrm{IsChiPsi}_H(\chi)$ and $\mathrm{IsChiPsi}_H(\chi')$. Then

$$
\mathrm{IsClsF}_H(\chi' \chi^{-1}).
$$

The proof builds the `IsClsF` structure componentwise. Unitarity follows from D16 and D17. The unramified condition follows from D13 and D14. The infinity component is trivial by D19. Triviality on $H.F$ follows from D7 applied to the triviality of $\chi'$ and D8 applied to the triviality of $\chi$.

---

## D27. `Formalism.L2.Host.IsEtaT.sq_chiPsi`

Let $\chi$ be a Hecke character of $H.E$. Assume $\mathrm{IsEtaT}_H(\chi)$. Then

$$
\mathrm{IsChiPsi}_H(\chi\chi).
$$

The proof builds the `IsChiPsi` structure componentwise. Unitarity follows from D16, and the unramified condition follows from D13.

For triviality on $H.F$, the finite part is computed using D3 and the `ResEta` hypothesis for $\chi$. The eta factor is either $1$ or $-1$, so its square is $1$. More explicitly, if the number of places above the finite place is one, the eta value is $(-1)^{\operatorname{ord}}$, and squaring doubles the exponent, giving $1$; otherwise the eta value is already $1$. The infinite part is similar using D5 and the definition of the infinite eta factor, whose values are $\pm1$, so its square is $1$.

For the infinity condition, the proof uses the infinity formula for $\chi$, rewrites the infinity component of $\chi\chi$, and observes that the product of the two identical exponential factors has exponent $1+1=2$. Thus $\chi\chi$ has the required `HasInf` condition with constant exponent $2$.

---

## D28. `Formalism.L2.Host.PiBar.overP`

Let $P$ be a `PiBar` for $H$, let $k : \mathrm{Fin}\,2$, and let $w$ be a finite place of $H.E$. Assume

$$
P.\mathrm{Div}(k,w),
$$

i.e. the place of $H.K$ below $w$ is $P.pb(k)$. Then

$$
\operatorname{OverP}_H(H.g(k),w),
$$

i.e. the image of $H.g(k)$ in $\mathcal O_{H.E}$ lies in the prime ideal of $w$.
The proof uses the field `P.pb_over`, which says that $H.g(k)$ lies in the prime ideal $P.pb(k)$, rewrites $P.pb(k)$ as the place below $w$, and then uses compatibility of the algebra map with natural numbers to move the element into the ideal of $w$.

---

## D29. `Formalism.L2.Host.isUnitAt_nat`

Let $p,a \in \mathbb N$, let $w$ be a finite place of $H.E$, and let $x \in H.E^\times$. Assume

$$
\operatorname{OverP}_H(p,w),\qquad \gcd(a,p)=1,\qquad x=a
$$

inside $H.E$. Then

$$
\mathrm{IsUnitAt}_w(\operatorname{atFin}_w(x)).
$$

The proof first shows that the natural number $a$, regarded as an element of $\mathcal O_{H.E}$, is not in the prime ideal of $w$. If it were, then a Bézout relation $ua+vp=1$ and the hypothesis that $p$ lies in the ideal of $w$ would force $1$ into that prime ideal, contradicting properness. Therefore the valuation of $a$ at $w$ is $1$, by the reference result `valued_algebraMap_eq_one`. Rewriting $x=a$ in the completion gives the desired unit value.

---

## D30. `Formalism.L2.Host.IsMu0.mul_cls`

Let $P$ be a `PiBar`, $W$ an `Omg`, $e : R.\Psi \to \mathbb Q$, and $j \in \mathbb N$. Let $\chi,\xi$ be Hecke characters of $H.E$. Assume

$$
\mathrm{IsMu0}(P,W,e,j,\chi)
$$

and

$$
\mathrm{IsClsF}_H(\xi).
$$

Then

$$
\mathrm{IsMu0}(P,W,e,j,\chi\xi).
$$

The proof builds the `IsMu0` structure componentwise. Unitarity follows from D16, triviality on $H.F$ from D7, and the infinity condition from D18. The unramified condition away from the $H.g(k)$ follows from D13. The tameness condition follows from D11: the tameness of $\chi$ gives level $1$, and the unramifiedness of $\xi$ gives level $1$ by D15; their product is level $1$.

For the local condition at places dividing a $P.pb(k)$, let $w$ be such a place, let $a$ be coprime to $H.g(k)$, and let $x \in H.E^\times$ have value $a$ in $H.E$. D28 and D29 show that $\xi.\mathrm{locK}_w(x)=1$. Therefore the local value of $\chi\xi$ reduces to that of $\chi$, and the hypothesis for $\chi$ gives the required formula.

---

## D31. `Formalism.L2.Host.IsMu0.div_cls`

Let $P$ be a `PiBar`, $W$ an `Omg`, $e : R.\Psi \to \mathbb Q$, and $j \in \mathbb N$. Let $\chi,\chi'$ be Hecke characters of $H.E$. Assume

$$
\mathrm{IsMu0}(P,W,e,j,\chi),\qquad
\mathrm{IsMu0}(P,W,e,j,\chi'),
$$

and the additional hypothesis

$$
\forall k\ \forall v,\quad
\operatorname{OverP}_H(H.g(k),v)\Rightarrow
(\chi'\chi^{-1}).\mathrm{UnrAt}_v.
$$

Then

$$
\mathrm{IsClsF}_H(\chi'\chi^{-1}).
$$

The proof builds the `IsClsF` structure componentwise. Unitarity follows from D16 and D17. The infinity component is trivial by D19. Triviality on $H.F$ follows from D7 and D8.

For the unramified condition, the proof splits on whether $v$ lies over any of the $H.g(k)$. If not, the unramified hypotheses for $\chi'$ and $\chi$ apply and D13 and D14 give unramifiedness of the quotient. If $v$ does lie over some $H.g(k)$, the additional hypothesis gives the claim directly.

---

## D32. `Formalism.L2.Host.Mu0Unique` (definition)

For fixed ambient $R$ and $H$, this is a proposition-valued definition with explicit parameters

$$
P : \mathrm{PiBar}_H,\qquad
W : \mathrm{Omg}_H,\qquad
e : R.\Psi \to \mathbb Q,\qquad
j : \mathbb N.
$$

The proposition $\mathrm{Mu0Unique}(P,W,e,j)$ says:

$$
\Bigl(\forall k : \mathrm{Fin}\,2,\ 
\#\{v : \operatorname{HeightOneSpectrum}(\mathcal O_{H.E})
\mid \operatorname{OverP}_H(H.g(k),v)\}
=
\dim_{\mathbb Q} H.E\Bigr)
$$

implies that for all Hecke characters $\chi,\chi'$ of $H.E$, if

$$
\mathrm{IsMu0}(P,W,e,j,\chi)
\quad\text{and}\quad
\mathrm{IsMu0}(P,W,e,j,\chi'),
$$

then

$$
\mathrm{IsClsF}_H(\chi'\chi^{-1}).
$$

Thus the “uniqueness” is stated as uniqueness up to a class function, under the cardinality condition on the places above the two chosen $H.g(k)$.

---

## D33. `Formalism.L2.Host.isPsi_one`

Let $l \in \mathbb N$. The identity Hecke character of $H.E$ satisfies

$$
\mathrm{IsPsi}_H(l,\varnothing,1).
$$

The proof constructs the `IsPsi` structure. For the order condition, it chooses exponent $0$, using that $l^0=1$ and the identity character to any power is $1$. Triviality on $H.F$ is the triviality part of D22. Tameness is immediate because the identity character has local value $1$. The ramification equivalence for the empty set reduces to the true statement that the identity character is unramified everywhere and no place belongs to $\varnothing$. The condition at places over $l$ is immediate for the identity character. The splitting condition for places in $\varnothing$ is vacuous.

---

## D34. `Formalism.L2.Host.HChar.isUnitary_of_order`

Let $L$ be a field with number-field structure, let $\chi$ be a Hecke character of $L$, and let $n \in \mathbb N$. Assume $0<n$ and

$$
\chi.\mathrm{OrderDvd}(n),
$$

i.e. $\chi^n=1$. Then

$$
\chi.\mathrm{IsUnitary}.
$$

The proof evaluates the equality $\chi^n=1$ at an arbitrary idele $x$, obtaining $(\chi(x))^n=1$ in $\mathbb C^\times$. Taking complex norms gives

$$
\|\chi(x)\|^n=1.
$$

Since $\|\chi(x)\|\ge 0$ and $n>0$, the only nonnegative real number whose $n$-th power is $1$ is $1$. Hence $\|\chi(x)\|=1$ for every idele $x$, which is exactly unitarity.

---

## D35. `Formalism.L2.Host.IsDelta.unitary`

Let $p \in \mathbb N$ and let $\chi$ be a Hecke character of $H.E$. Assume

$$
\mathrm{IsDelta}_H(p,\chi).
$$

Then

$$
\chi.\mathrm{IsUnitary}.
$$

The proof extracts from the `fin` field of `IsDelta` a natural number $n$ with $0<n$ and $\chi.\mathrm{OrderDvd}(n)$, and then applies D34.
