---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CrystallinePeriods/ExistsFactorialMulEqPow.lean"
declarations: ["Reformulated.AutPerF.exists_factorial_mul_eq_pow", "Reformulated.AutPerF.tateModule.map", "Reformulated.AutPerF.PFlat.map", "Reformulated.AutPerF.tateModule.coe_map", "Reformulated.AutPerF.tateModule.map_id", "Reformulated.AutPerF.tateModule.map_map", "Reformulated.AutPerF.PFlat.coe_map", "Reformulated.AutPerF.PFlat.map_id", "Reformulated.AutPerF.PFlat.map_map", "Reformulated.AutPerF.PFlat.map_twist", "Reformulated.AutPerF.IsPrimitive.map", "Reformulated.AutPerF.AinfInv.map_gamma", "Reformulated.AutPerF.AinfInv.factorial_mul_gamma", "Reformulated.AutPerF.AinfInv.eq_gamma", "Reformulated.AutPerF.AcrisZero.gamma_p_mul_mem", "Reformulated.AutPerF.Acris.extend", "Reformulated.AutPerF.Acris.extend_algebraMap", "Reformulated.AutPerF.Acris.extend_log", "Reformulated.AutPerF.BcrisPlus.lift", "Reformulated.AutPerF.BcrisPlus.lift_algebraMap", "Reformulated.AutPerF.BcrisPlus.hom_ext", "Reformulated.AutPerF.BcrisPlus.algebraMap_padicInt", "Reformulated.AutPerF.Bcris.lift", "Reformulated.AutPerF.Bcris.lift_algebraMap", "Reformulated.AutPerF.Bcris.hom_ext", "Reformulated.AutPerF.Bst.induction_on", "Reformulated.AutPerF.Bst.monodromy_algebraMap"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a99d019cee06b9998706ce62e3a9eb15c74fa1f5cc0077b4ef8df67a2679b420", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 94, "undecided": 62, "verified": 27, "wrong": 5}
---

# Setting

The module is noncomputable. It works in the namespace `Reformulated.AutPerF`, with universes `u`, `v`, `w`. Let $p$ be a natural number with `Fact p.Prime`. Let $R,S,U$ be commutative rings in `Type u`, `Type v`, `Type w`, respectively, each satisfying `Fact ¬IsUnit (p : R)` and `IsAdicComplete (span {(p : R)}) R` (and similarly for $S,U$). Some declarations explicitly omit the adic-completeness assumptions, as noted below.

We use the reference types and constructions `Tilt`, `PreTilt`, `tateModule`, `PFlat`, `Ainf`, `AinfInv`, `acrisZero`, `AcrisZero`, `Acris`, `BcrisPlus`, `Bcris`, `Bst`, `IsPrimitive`, `log`, `logTeich`, `logFlat`, `monodromy`, `mk`, `eval`, and the maps `Tilt.map`, `Ainf.map`, `Ainf.frob`, `AinfInv.map`, `AinfInv.frob`, `Acris.log`, `Acris.logTeich`, etc., as in the reference material. We write $p$ also for its image under the relevant algebra maps. Explicit and implicit parameters are stated in each declaration; typeclass arguments are implicit.

---

### D1. `Reformulated.AutPerF.exists_factorial_mul_eq_pow`

Arguments: $p$ explicit, $n:\mathbb N$ explicit. Assumptions: $p$ is prime.

Statement: For every $n$, there exists $a:\mathbb Z_p$ such that

$$
(n!)a=p^n
$$

in $\mathbb Z_p$.

Proof: Write $n!=p^v m$ with $p\nmid m$. One shows $v\le n$ using `padicValNat_dvd_iff_le` and `padicValNat_factorial_le`. Since $p\nmid m$, the image of $m$ in $\mathbb Z_p$ is a unit. Let $w$ be its inverse and write $n=v+d$. Then $a=w p^d$ satisfies the required identity.

---

### D2. `Reformulated.AutPerF.tateModule.map`

Definition. Arguments: $p$ explicit, $f:R\to S$ explicit. It defines a monoid hom

$$
\mathrm{tateModule}\,p\,R \longrightarrow \mathrm{tateModule}\,p\,S.
$$

On an element $\eta$ of the source submonoid, the underlying element of `Tilt p S` is `Tilt.map p f η.1`. The proof that it lies in `tateModule` uses `Tilt.untilt_map`, the fact that $\eta$ lies in `tateModule`, and `map_one`. The monoid structure is inherited from the subtype: `map_one` and `map_mul` are proved by subtype extensionality and the corresponding `map_one`/`map_mul` for `Tilt.map`.

---

### D3. `Reformulated.AutPerF.PFlat.map`

Definition. Arguments: $p$ explicit, $f:R\to S$ explicit, $\varpi:\mathrm{PFlat}\,p\,R$ explicit. It defines

$$
\mathrm{PFlat}\,p\,R \longrightarrow \mathrm{PFlat}\,p\,S,
$$

sending $\varpi$ to the subtype element with underlying `Tilt.map p f ϖ.1`. The proof of the defining condition `PreTilt.untilt = p` uses `Tilt.untilt_map`, the condition for $\varpi$, and `map_natCast`.

---

### D4. `Reformulated.AutPerF.tateModule.coe_map`

Arguments: $p$ implicit, $f:R\to S$, $\eta:\mathrm{tateModule}\,p\,R$. Statement:

$$
(\mathrm{tateModule.map}\,p\,f\,\eta).1 = \mathrm{Tilt.map}\,p\,f\,\eta.1.
$$

Proof: definitional equality (`rfl`).

---

### D5. `Reformulated.AutPerF.tateModule.map_id`

Arguments: $p$ implicit, $\eta:\mathrm{tateModule}\,p\,R$. Statement:

$$
\mathrm{tateModule.map}\,p\,(\mathrm{id}_R)\,\eta=\eta.
$$

Proof: subtype extensionality, using `Tilt.map_id`.

---

### D6. `Reformulated.AutPerF.tateModule.map_map`

Arguments: $p$ implicit, $f:R\to S$, $g:S\to U$, $\eta:\mathrm{tateModule}\,p\,R$. Statement:

$$
\mathrm{tateModule.map}\,p\,g\,(\mathrm{tateModule.map}\,p\,f\,\eta)
=
\mathrm{tateModule.map}\,p\,(g\circ f)\,\eta.
$$

Proof: subtype extensionality, using `Tilt.map_map`.

---

### D7. `Reformulated.AutPerF.PFlat.coe_map`

Arguments: $p$ implicit, $f:R\to S$, $\varpi:\mathrm{PFlat}\,p\,R$. Statement:

$$
(\mathrm{PFlat.map}\,p\,f\,\varpi).1=\mathrm{Tilt.map}\,p\,f\,\varpi.1.
$$

Proof: definitional equality.

---

### D8. `Reformulated.AutPerF.PFlat.map_id`

Arguments: $p$ implicit, $\varpi:\mathrm{PFlat}\,p\,R$. Statement:

$$
\mathrm{PFlat.map}\,p\,(\mathrm{id}_R)\,\varpi=\varpi.
$$

Proof: subtype extensionality, using `Tilt.map_id`.

---

### D9. `Reformulated.AutPerF.PFlat.map_map`

Arguments: $p$ implicit, $f:R\to S$, $g:S\to U$, $\varpi:\mathrm{PFlat}\,p\,R$. Statement:

$$
\mathrm{PFlat.map}\,p\,g\,(\mathrm{PFlat.map}\,p\,f\,\varpi)
=
\mathrm{PFlat.map}\,p\,(g\circ f)\,\varpi.
$$

Proof: subtype extensionality, using `Tilt.map_map`.

---

### D10. `Reformulated.AutPerF.PFlat.map_twist`

Arguments: $p$ implicit, $f:R\to S$, $\eta:\mathrm{tateModule}\,p\,R$, $\varpi:\mathrm{PFlat}\,p\,R$. Statement:

$$
\mathrm{PFlat.map}\,p\,f\,(\varpi.\mathrm{twist}\,\eta)
=
(\mathrm{PFlat.map}\,p\,f\,\varpi).\mathrm{twist}\,
(\mathrm{tateModule.map}\,p\,f\,\eta).
$$

Proof: subtype extensionality; the underlying equality is `map_mul (Tilt.map p f)`.

---

### D11. `Reformulated.AutPerF.IsPrimitive.map`

Arguments: $p$ implicit, $\varepsilon:\mathrm{tateModule}\,p\,R$, hypothesis $h:\mathrm{IsPrimitive}\,\varepsilon$, $f:R\to S$, hypothesis $hf:\mathrm{Injective}\,f$. Conclusion:

$$
\mathrm{IsPrimitive}\,(\mathrm{tateModule.map}\,p\,f\,\varepsilon).
$$

Proof: unfold `IsPrimitive`. Rewrite using `tateModule.coe_map`, `RingHom.map_frobeniusEquiv_symm`, and `Tilt.untilt_map`. If the mapped element had untilt $1$, injectivity of $f$ and the equality for the mapped element would imply the original element had untilt $1$, contradicting $h$.

---

### D12. `Reformulated.AutPerF.AinfInv.map_gamma`

Assumptions: no adic-completeness assumptions on $R$ or $S$ are used. Arguments: $p$ implicit, $f:\mathrm{AinfInv}\,p\,R\to\mathrm{AinfInv}\,p\,S$, $n:\mathbb N$, $x:\mathrm{AinfInv}\,p\,R$. Statement:

$$
f(\mathrm{AinfInv.gamma}\,n\,x)=\mathrm{AinfInv.gamma}\,n\,(f x).
$$

Proof: unfold `AinfInv.gamma` and use preservation of rational scalar multiplication by a ring hom.

---

### D13. `Reformulated.AutPerF.AinfInv.factorial_mul_gamma`

Assumptions: no adic-completeness assumption on $R$ is used. Arguments: $p$ implicit, $n:\mathbb N$, $x:\mathrm{AinfInv}\,p\,R$. Statement:

$$
(n!)\,\mathrm{AinfInv.gamma}\,n\,x=x^n.
$$

Proof: expand `AinfInv.gamma`, rewrite the rational scalar action as multiplication by the image of $(n!)^{-1}$ in the $\mathbb Q$-algebra, and cancel $n!\neq0$.

---

### D14. `Reformulated.AutPerF.AinfInv.eq_gamma`

Assumptions: no adic-completeness assumption on $R$ is used. Arguments: $p$ implicit, $n:\mathbb N$ implicit, $x,y:\mathrm{AinfInv}\,p\,R$, hypothesis $h:(n!)y=x^n$. Conclusion:

$$
\mathrm{AinfInv.gamma}\,n\,x=y.
$$

Proof: $n!$ is a unit in the $\mathbb Q$-algebra. Use `AinfInv.factorial_mul_gamma` and cancel $n!$ on the left using $h$.

---

### D15. `Reformulated.AutPerF.AcrisZero.extend_mem`

Arguments: $p$ implicit, $\psi:\mathrm{Ainf}\,p\,R\to\mathrm{Ainf}\,p\,S$, hypothesis

$$
h:\ \forall n\,x,\quad
\mathrm{Ainf.theta}\,p\,R\,x=0\Longrightarrow
\mathrm{AinfInv.gamma}\,n\,(\mathrm{algebraMap}\,(\psi x))\in\mathrm{acrisZero}\,p\,S,
$$

element $y:\mathrm{AinfInv}\,p\,R$, hypothesis $hy:y\in\mathrm{acrisZero}\,p\,R$. Conclusion:

$$
\mathrm{AinfInv.extend}\,p\,\psi\,y\in\mathrm{acrisZero}\,p\,S.
$$

Proof: induction on membership in the algebra-adjoin generating `acrisZero p R`. On generators, use the given hypothesis together with `AinfInv.map_gamma` and `AinfInv.extend_algebraMap`. On algebra-map elements, use `AinfInv.extend_algebraMap` and closure under algebra maps. On sums and products, use `map_add`/`map_mul` and closure under addition and multiplication.

---

### D16. `Reformulated.AutPerF.AcrisZero.extend`

Definition. Arguments: $p$ implicit, $\psi:\mathrm{Ainf}\,p\,R\to\mathrm{Ainf}\,p\,S$, and the same hypothesis $h$ as in D15. It defines a ring hom

$$
\mathrm{AcrisZero}\,p\,R\longrightarrow\mathrm{AcrisZero}\,p\,S.
$$

On an element $y$, its underlying element of `AinfInv p S` is

$$
\mathrm{AinfInv.extend}\,p\,\psi\,y.1.
$$

The proof that it lies in `AcrisZero p S` is D15. The ring-hom axioms are proved by subtype extensionality, using the corresponding map laws for `AinfInv.extend`.

---

### D17. `Reformulated.AutPerF.AcrisZero.gamma_map_mem`

Arguments: $p$ implicit, $f:R\to S$, $n:\mathbb N$, $x:\mathrm{Ainf}\,p\,R$, hypothesis $hx:\mathrm{Ainf.theta}\,p\,R\,x=0$. Conclusion:

$$
\mathrm{AinfInv.gamma}\,n\,
\bigl(\mathrm{algebraMap}\,(\mathrm{Ainf.map}\,p\,f\,x)\bigr)
\in\mathrm{acrisZero}\,p\,S.
$$

Proof: apply `AcrisZero.gamma` to $n$, the element `Ainf.map p f x`, and the theta-zero condition obtained from `Ainf.theta_map`, $hx$, and `map_zero`. The result lies in `acrisZero` by definition.

---

### D18. `Reformulated.AutPerF.AcrisZero.p_dvd_frob`

Arguments: $p$ implicit, $x:\mathrm{Ainf}\,p\,R$, hypothesis $hx:\mathrm{Ainf.theta}\,p\,R\,x=0$. Conclusion:

$$
(p:\mathrm{AcrisZero}\,p\,R)
\mid
\mathrm{algebraMap}\,(\mathrm{Ainf.frob}\,p\,R\,x).
$$

Proof: use `Ainf.p_dvd_frob_sub_pow` to write $\mathrm{frob}(x)=x^p+p y$. Map to `AcrisZero`. Rewrite $x^p$ using `AcrisZero.factorial_mul_gamma` with $n=p$ and $hx$. Since $p\mid p!$, the term $p!\cdot\gamma_p(x)$ is divisible by $p$. The remaining term $p y$ is also divisible by $p$, so the sum is divisible by $p$.

---

### D19. `Reformulated.AutPerF.AcrisZero.gamma_p_mul_mem`

Arguments: $p$ implicit, $n:\mathbb N$, $z:\mathrm{AcrisZero}\,p\,R$. Conclusion:

$$
\mathrm{AinfInv.gamma}\,n\bigl((p:\mathrm{AinfInv}\,p\,R)\cdot z.1\bigr)
\in\mathrm{acrisZero}\,p\,R.
$$

Proof: use D1 to choose $a:\mathbb Z_p$ with $n!\,a=p^n$. Applying the natural map to `AinfInv` gives $n!\,a'=p^n$. Then apply `AinfInv.eq_gamma` with

$$
y=\mathrm{algebraMap}(a')\cdot z.1^n.
$$

The equality needed for `eq_gamma` follows from $(p z)^n=p^n z^n$. The resulting element is a product of an algebra-map element and a power of $z$, both in `acrisZero`.

---

### D20. `Reformulated.AutPerF.AcrisZero.gamma_frob_mem`

Arguments: $p$ implicit, $n:\mathbb N$, $x:\mathrm{Ainf}\,p\,R$, hypothesis $hx:\mathrm{Ainf.theta}\,p\,R\,x=0$. Conclusion:

$$
\mathrm{AinfInv.gamma}\,n
\bigl(\mathrm{algebraMap}\,(\mathrm{Ainf.frob}\,p\,R\,x)\bigr)
\in\mathrm{acrisZero}\,p\,R.
$$

Proof: by D18, write the algebra-map image of $\mathrm{frob}(x)$ as $p z$ with $z\in\mathrm{AcrisZero}\,p\,R$. Then apply D19 with $z$.

---

### D21. `Reformulated.AutPerF.AcrisZero.map`

Definition. Arguments: $p$ explicit, $f:R\to S$ explicit. It defines a ring hom

$$
\mathrm{AcrisZero}\,p\,R\longrightarrow\mathrm{AcrisZero}\,p\,S
$$

as

$$
\mathrm{AcrisZero.extend}\,(\mathrm{Ainf.map}\,p\,f)\,
(\mathrm{AcrisZero.gamma\_map\_mem}\,f).
$$

Thus it extends `Ainf.map p f` and sends `gamma`-generators correctly by D17.

---

### D22. `Reformulated.AutPerF.AcrisZero.frob`

Definition. Arguments: $p$ explicit, $R$ explicit. It defines a ring hom

$$
\mathrm{AcrisZero}\,p\,R\longrightarrow\mathrm{AcrisZero}\,p\,R
$$

as

$$
\mathrm{AcrisZero.extend}\,(\mathrm{Ainf.frob}\,p\,R)\,
(\mathrm{AcrisZero.gamma\_frob\_mem}).
$$

Thus it extends Frobenius on `Ainf` and preserves the `gamma`-generators by D20.

---

### D23. `Reformulated.AutPerF.AcrisZero.coe_map`

Arguments: $p$ implicit, $f:R\to S$, $x:\mathrm{AcrisZero}\,p\,R$. Statement:

$$
(\mathrm{AcrisZero.map}\,p\,f\,x:\mathrm{AinfInv}\,p\,S)
=
\mathrm{AinfInv.map}\,p\,f\,x.
$$

Proof: definitional equality.

---

### D24. `Reformulated.AutPerF.AcrisZero.coe_frob`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{AcrisZero}\,p\,R$. Statement:

$$
(\mathrm{AcrisZero.frob}\,p\,R\,x:\mathrm{AinfInv}\,p\,R)
=
\mathrm{AinfInv.frob}\,p\,R\,x.
$$

Proof: definitional equality.

---

### D25. `Reformulated.AutPerF.AcrisZero.map_algebraMap`

Arguments: $p$ implicit, $f:R\to S$, $x:\mathrm{Ainf}\,p\,R$. Statement:

$$
\mathrm{AcrisZero.map}\,p\,f
(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Ainf.map}\,p\,f\,x).
$$

Proof: subtype extensionality, using `AinfInv.map_algebraMap`.

---

### D26. `Reformulated.AutPerF.AcrisZero.frob_algebraMap`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{Ainf}\,p\,R$. Statement:

$$
\mathrm{AcrisZero.frob}\,p\,R(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Ainf.frob}\,p\,R\,x).
$$

Proof: subtype extensionality, using `AinfInv.frob_algebraMap`.

---

### D27. `Reformulated.AutPerF.AcrisZero.map_id`

Arguments: $p$ implicit, $x:\mathrm{AcrisZero}\,p\,R$. Statement:

$$
\mathrm{AcrisZero.map}\,p\,(\mathrm{id}_R)\,x=x.
$$

Proof: subtype extensionality, using `AinfInv.map_id`.

---

### D28. `Reformulated.AutPerF.AcrisZero.map_map`

Arguments: $p$ implicit, $f:R\to S$, $g:S\to U$, $x:\mathrm{AcrisZero}\,p\,R$. Statement:

$$
\mathrm{AcrisZero.map}\,p\,g\,(\mathrm{AcrisZero.map}\,p\,f\,x)
=
\mathrm{AcrisZero.map}\,p\,(g\circ f)\,x.
$$

Proof: subtype extensionality, using `AinfInv.map_map`.

---

### D29. `Reformulated.AutPerF.AcrisZero.map_frob`

Arguments: $p$ implicit, $f:R\to S$, $x:\mathrm{AcrisZero}\,p\,R$. Statement:

$$
\mathrm{AcrisZero.map}\,p\,f\,(\mathrm{AcrisZero.frob}\,p\,R\,x)
=
\mathrm{AcrisZero.frob}\,p\,S\,(\mathrm{AcrisZero.map}\,p\,f\,x).
$$

Proof: subtype extensionality, using `AinfInv.map_frob`.

---

### D30. `Reformulated.AutPerF.Acris.extend`

Definition. Arguments: $p$ implicit, $g:\mathrm{AcrisZero}\,p\,R\to\mathrm{AcrisZero}\,p\,S$. It defines a ring hom

$$
\mathrm{Acris}\,p\,R\longrightarrow\mathrm{Acris}\,p\,S
$$

by applying `adicMap` to the ideal `span {p}` in both `AcrisZero` rings:

$$
g\longmapsto
\mathrm{adicMap}\,
(\mathrm{span}\{(p:\mathrm{AcrisZero}\,p\,R)\})\,
(\mathrm{span}\{(p:\mathrm{AcrisZero}\,p\,S)\})\,
g\,
(\mathrm{span\_natCast\_le\_comap}\,p\,g).
$$

---

### D31. `Reformulated.AutPerF.Acris.extend_algebraMap`

Arguments: $p$ implicit, $g:\mathrm{AcrisZero}\,p\,R\to\mathrm{AcrisZero}\,p\,S$, $a:\mathrm{AcrisZero}\,p\,R$. Statement:

$$
\mathrm{Acris.extend}\,g\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,(g a).
$$

Proof: apply `adicMap_algebraMap`.

---

### D32. `Reformulated.AutPerF.Acris.eval_extend`

Arguments: $p$ implicit, $g:\mathrm{AcrisZero}\,p\,R\to\mathrm{AcrisZero}\,p\,S$, $n:\mathbb N$, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{Acris.eval}\,p\,S\,n\,(\mathrm{Acris.extend}\,g\,x)
=
\mathrm{Ideal.quotientMap}\,
g\,
(\mathrm{pow\_le\_comap\_pow}\,(\mathrm{span\_natCast\_le\_comap}\,p\,g)\,n)
\,
(\mathrm{Acris.eval}\,p\,R\,n\,x).
$$

Here the quotient map is induced by $g$ on the quotients by the $n$-th powers of the ideals `span {p}`. Proof: apply `evalₐ_adicMap`.

---

### D33. `Reformulated.AutPerF.Acris.extend_log`

Arguments: $p$ implicit, $g:\mathrm{AcrisZero}\,p\,R\to\mathrm{AcrisZero}\,p\,S$, $u:\mathrm{Ainf}\,p\,R$, $v:\mathrm{Ainf}\,p\,S$, hypotheses

$$
hu:\mathrm{Ainf.theta}\,p\,R\,u=1,\qquad
hv:\mathrm{Ainf.theta}\,p\,S\,v=1,
$$

and

$$
h:g(\mathrm{algebraMap}\,u)=\mathrm{algebraMap}\,v.
$$

Conclusion:

$$
\mathrm{Acris.extend}\,g\,(\mathrm{Acris.log}\,u\,hu)
=
\mathrm{Acris.log}\,v\,hv.
$$

Proof: use `Acris.ext_eval`. For each $n$, use `Acris.exists_quot` to choose $l$ with

$$
p^n l=(\mathrm{algebraMap}\,u)^{p^n}-1
$$

and $\mathrm{eval}_n(\log u)=\mathrm{mk}(l)$. Rewrite with D32 and the quotient-map computation. Then apply `Acris.eval_log_of_mul_eq` to $v$ and $g(l)$. The required equality follows by applying $g$ to the equation for $l$, using $h$, `map_natCast`, `map_pow`, `map_mul`, `map_sub`, and `map_one`.

---

### D34. `Reformulated.AutPerF.Acris.map`

Definition. Arguments: $p$ explicit, $f:R\to S$ explicit. It defines a ring hom

$$
\mathrm{Acris}\,p\,R\longrightarrow\mathrm{Acris}\,p\,S
$$

by

$$
\mathrm{Acris.extend}\,(\mathrm{AcrisZero.map}\,p\,f).
$$

---

### D35. `Reformulated.AutPerF.Acris.frob`

Definition. Arguments: $p$ explicit, $R$ explicit. It defines a ring hom

$$
\mathrm{Acris}\,p\,R\longrightarrow\mathrm{Acris}\,p\,R
$$

by

$$
\mathrm{Acris.extend}\,(\mathrm{AcrisZero.frob}\,p\,R).
$$

---

### D36. `Reformulated.AutPerF.Acris.map_algebraMap_zero`

Arguments: $p$ implicit, $f:R\to S$, $x:\mathrm{AcrisZero}\,p\,R$. Statement:

$$
\mathrm{Acris.map}\,p\,f\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{AcrisZero.map}\,p\,f\,x).
$$

Proof: apply D31.

---

### D37. `Reformulated.AutPerF.Acris.frob_algebraMap_zero`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{AcrisZero}\,p\,R$. Statement:

$$
\mathrm{Acris.frob}\,p\,R\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{AcrisZero.frob}\,p\,R\,x).
$$

Proof: apply D31.

---

### D38. `Reformulated.AutPerF.Acris.map_algebraMap`

Arguments: $p$ implicit, $f:R\to S$, $x:\mathrm{Ainf}\,p\,R$. Statement:

$$
\mathrm{Acris.map}\,p\,f\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Ainf.map}\,p\,f\,x).
$$

Proof: rewrite the algebra map through the scalar tower `Ainf → AcrisZero → Acris`, apply D36, then `AcrisZero.map_algebraMap`, and rewrite back through the scalar tower.

---

### D39. `Reformulated.AutPerF.Acris.frob_algebraMap`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{Ainf}\,p\,R$. Statement:

$$
\mathrm{Acris.frob}\,p\,R\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Ainf.frob}\,p\,R\,x).
$$

Proof: same scalar-tower argument, using D37 and `AcrisZero.frob_algebraMap`.

---

### D40. `Reformulated.AutPerF.Acris.map_algebraMap_padicInt`

Arguments: $p$ implicit, $f:R\to S$, $a:\mathbb Z_p$. Statement:

$$
\mathrm{Acris.map}\,p\,f\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,a.
$$

Proof: rewrite through the scalar tower `ℤ_p → Ainf → Acris`, apply D38, then `Ainf.map_algebraMap`, and rewrite back.

---

### D41. `Reformulated.AutPerF.Acris.frob_algebraMap_padicInt`

Arguments: $p$ implicit, $R$ implicit, $a:\mathbb Z_p$. Statement:

$$
\mathrm{Acris.frob}\,p\,R\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,a.
$$

Proof: same scalar-tower argument, using D39 and `Ainf.frob_algebraMap`.

---

### D42. `Reformulated.AutPerF.Acris.map_id`

Arguments: $p$ implicit, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{Acris.map}\,p\,(\mathrm{id}_R)\,x=x.
$$

Proof: use `Acris.hom_ext` with the identity map; the equality on `AcrisZero` is handled by simplification.

---

### D43. `Reformulated.AutPerF.Acris.map_map`

Arguments: $p$ implicit, $f:R\to S$, $g:S\to U$, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{Acris.map}\,p\,g\,(\mathrm{Acris.map}\,p\,f\,x)
=
\mathrm{Acris.map}\,p\,(g\circ f)\,x.
$$

Proof: use `Acris.hom_ext`; on `AcrisZero`, simplify using `AcrisZero.map_map`.

---

### D44. `Reformulated.AutPerF.Acris.map_frob`

Arguments: $p$ implicit, $f:R\to S$, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{Acris.map}\,p\,f\,(\mathrm{Acris.frob}\,p\,R\,x)
=
\mathrm{Acris.frob}\,p\,S\,(\mathrm{Acris.map}\,p\,f\,x).
$$

Proof: use `Acris.hom_ext`; on `AcrisZero`, simplify using `AcrisZero.map_frob`.

---

### D45. `Reformulated.AutPerF.Acris.map_log`

Arguments: $p$ implicit, $f:R\to S$, $u:\mathrm{Ainf}\,p\,R$, $hu:\mathrm{Ainf.theta}\,p\,R\,u=1$, $hv:\mathrm{Ainf.theta}\,p\,S\,(\mathrm{Ainf.map}\,p\,f\,u)=1$. Statement:

$$
\mathrm{Acris.map}\,p\,f\,(\mathrm{Acris.log}\,u\,hu)
=
\mathrm{Acris.log}\,(\mathrm{Ainf.map}\,p\,f\,u)\,hv.
$$

Proof: apply D33 to $g=\mathrm{AcrisZero.map}\,p\,f$ and the equality supplied by `AcrisZero.map_algebraMap`.

---

### D46. `Reformulated.AutPerF.Acris.frob_log`

Arguments: $p$ implicit, $R$ implicit, $u:\mathrm{Ainf}\,p\,R$, $hu:\mathrm{Ainf.theta}\,p\,R\,u=1$, $hv:\mathrm{Ainf.theta}\,p\,R\,(\mathrm{Ainf.frob}\,p\,R\,u)=1$. Statement:

$$
\mathrm{Acris.frob}\,p\,R\,(\mathrm{Acris.log}\,u\,hu)
=
\mathrm{Acris.log}\,(\mathrm{Ainf.frob}\,p\,R\,u)\,hv.
$$

Proof: apply D33 to $g=\mathrm{AcrisZero.frob}\,p\,R$ and the equality supplied by `AcrisZero.frob_algebraMap`.

---

### D47. `Reformulated.AutPerF.Acris.map_logTeich`

Arguments: $p$ implicit, $f:R\to S$, $\eta:\mathrm{tateModule}\,p\,R$. Statement:

$$
\mathrm{Acris.map}\,p\,f\,(\mathrm{Acris.logTeich}\,\eta)
=
\mathrm{Acris.logTeich}\,(\mathrm{tateModule.map}\,p\,f\,\eta).
$$

Proof: apply D33 with the equality obtained from `AcrisZero.map_algebraMap`, `Ainf.map_teich`, and the defining relation between `logTeich` and `log`.

---

### D48. `Reformulated.AutPerF.Acris.frob_logTeich`

Arguments: $p$ implicit, $R$ implicit, $\eta:\mathrm{tateModule}\,p\,R$. Statement:

$$
\mathrm{Acris.frob}\,p\,R\,(\mathrm{Acris.logTeich}\,\eta)
=
p\,\mathrm{Acris.logTeich}\,\eta.
$$

Proof: rewrite the right side using `Acris.logTeich_pow` as $\mathrm{logTeich}(\eta^p)$. Then apply D33 with the equality obtained from `AcrisZero.frob_algebraMap`, `Ainf.frob_teich`, and `map_pow`.

---

### D49. `Reformulated.AutPerF.BcrisPlus.lift`

Definition. Arguments: $p$ implicit, a commutative ring $B$, $g:\mathrm{Acris}\,p\,R\to B$, hypothesis $h:\mathrm{IsUnit}\,(p:B)$. It defines the ring hom

$$
\mathrm{BcrisPlus}\,p\,R\longrightarrow B
$$

by the localization-away lift `IsLocalization.Away.lift` along the map $g$ and the unit condition $h$.

---

### D50. `Reformulated.AutPerF.BcrisPlus.lift_algebraMap`

Arguments: $p$ implicit, $B$, $g$, $h$, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{BcrisPlus.lift}\,g\,h\,(\mathrm{algebraMap}\,x)=g x.
$$

Proof: `IsLocalization.Away.lift_eq`.

---

### D51. `Reformulated.AutPerF.BcrisPlus.hom_ext`

Arguments: $p$ implicit, $B$, $f,g:\mathrm{BcrisPlus}\,p\,R\to B$, hypothesis

$$
h:\forall x:\mathrm{Acris}\,p\,R,\quad
f(\mathrm{algebraMap}\,x)=g(\mathrm{algebraMap}\,x).
$$

Conclusion: $f=g$.
Proof: `IsLocalization.ringHom_ext` for the submonoid of powers of $p$, together with the pointwise equality $h$.

---

### D52. `Reformulated.AutPerF.BcrisPlus.algebraMap_padicInt`

Arguments: $p$ implicit, $a:\mathbb Z_p$. Statement:

$$
\mathrm{algebraMap}_{\mathbb Q_p}^{\mathrm{BcrisPlus}}\,
(\mathrm{algebraMap}_{\mathbb Z_p}^{\mathbb Q_p}\,a)
=
\mathrm{algebraMap}_{\mathrm{Acris}}^{\mathrm{BcrisPlus}}\,
(\mathrm{algebraMap}_{\mathbb Z_p}^{\mathrm{Acris}}\,a).
$$

Proof: `padicLift_algebraMap`.

---

### D53. `Reformulated.AutPerF.BcrisPlus.map`

Definition. Arguments: $p$ explicit, $f:R\to S$ explicit. It defines a ring hom

$$
\mathrm{BcrisPlus}\,p\,R\longrightarrow\mathrm{BcrisPlus}\,p\,S
$$

as

$$
\mathrm{BcrisPlus.lift}\,
\bigl((\mathrm{algebraMap}_{\mathrm{Acris}\,p\,S}^{\mathrm{BcrisPlus}\,p\,S})
\circ(\mathrm{Acris.map}\,p\,f)\bigr)
(\mathrm{isUnit\_p}\,p\,S).
$$

---

### D54. `Reformulated.AutPerF.BcrisPlus.frob`

Definition. Arguments: $p$ explicit, $R$ explicit. It defines a ring hom

$$
\mathrm{BcrisPlus}\,p\,R\longrightarrow\mathrm{BcrisPlus}\,p\,R
$$

as

$$
\mathrm{BcrisPlus.lift}\,
\bigl((\mathrm{algebraMap}_{\mathrm{Acris}\,p\,R}^{\mathrm{BcrisPlus}\,p\,R})
\circ(\mathrm{Acris.frob}\,p\,R)\bigr)
(\mathrm{isUnit\_p}\,p\,R).
$$

---

### D55. `Reformulated.AutPerF.BcrisPlus.map_algebraMap`

Arguments: $p$ implicit, $f:R\to S$, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{BcrisPlus.map}\,p\,f\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Acris.map}\,p\,f\,x).
$$

Proof: apply D50.

---

### D56. `Reformulated.AutPerF.BcrisPlus.frob_algebraMap`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{BcrisPlus.frob}\,p\,R\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Acris.frob}\,p\,R\,x).
$$

Proof: apply D50.

---

### D57. `Reformulated.AutPerF.BcrisPlus.map_algebraMap_padic`

Arguments: $p$ implicit, $f:R\to S$, $a:\mathbb Q_p$. Statement:

$$
\mathrm{BcrisPlus.map}\,p\,f\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,a.
$$

Proof: use `padic_hom_ext`. On $\mathbb Z_p$-elements, rewrite via D52, D55, and `Acris.map_algebraMap_padicInt`.

---

### D58. `Reformulated.AutPerF.BcrisPlus.frob_algebraMap_padic`

Arguments: $p$ implicit, $R$ implicit, $a:\mathbb Q_p$. Statement:

$$
\mathrm{BcrisPlus.frob}\,p\,R\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,a.
$$

Proof: use `padic_hom_ext`. On $\mathbb Z_p$-elements, rewrite via D52, D56, and `Acris.frob_algebraMap_padicInt`.

---

### D59. `Reformulated.AutPerF.BcrisPlus.map_id`

Arguments: $p$ implicit, $x:\mathrm{BcrisPlus}\,p\,R$. Statement:

$$
\mathrm{BcrisPlus.map}\,p\,(\mathrm{id}_R)\,x=x.
$$

Proof: use D51 `BcrisPlus.hom_ext`; the equality on `Acris` is handled by simplification.

---

### D60. `Reformulated.AutPerF.BcrisPlus.map_map`

Arguments: $p$ implicit, $f:R\to S$, $g:S\to U$, $x:\mathrm{BcrisPlus}\,p\,R$. Statement:

$$
\mathrm{BcrisPlus.map}\,p\,g\,(\mathrm{BcrisPlus.map}\,p\,f\,x)
=
\mathrm{BcrisPlus.map}\,p\,(g\circ f)\,x.
$$

Proof: use D51; on `Acris`, simplify using `Acris.map_map`.

---

### D61. `Reformulated.AutPerF.BcrisPlus.map_frob`

Arguments: $p$ implicit, $f:R\to S$, $x:\mathrm{BcrisPlus}\,p\,R$. Statement:

$$
\mathrm{BcrisPlus.map}\,p\,f\,(\mathrm{BcrisPlus.frob}\,p\,R\,x)
=
\mathrm{BcrisPlus.frob}\,p\,S\,(\mathrm{BcrisPlus.map}\,p\,f\,x).
$$

Proof: use D51; on `Acris`, simplify using `Acris.map_frob`.

---

### D62. `Reformulated.AutPerF.Bcris.lift`

Definition. Arguments: $p$ implicit, a commutative ring $B$, $g:\mathrm{BcrisPlus}\,p\,R\to B$, and hypothesis

$$
h:\forall \varepsilon:\mathrm{tateModule}\,p\,R,\quad
\mathrm{IsPrimitive}\,\varepsilon\Longrightarrow
\mathrm{IsUnit}\bigl(g(\mathrm{algebraMap}\,(\mathrm{Acris.logTeich}\,\varepsilon))\bigr).
$$

It defines a ring hom

$$
\mathrm{Bcris}\,p\,R\longrightarrow B
$$

by localizing `BcrisPlus p R` at the period submonoid `BcrisPlus.periods p R`. The condition that $g$ sends periods to units is proved by closure induction: generators of the period submonoid are of the form $\mathrm{algebraMap}(\mathrm{logTeich}\,\varepsilon)$ with $\varepsilon$ primitive, where $h$ applies; $1$ is a unit; products of units are units.

---

### D63. `Reformulated.AutPerF.Bcris.lift_algebraMap`

Arguments: $p$ implicit, $B$, $g$, $h$, $x:\mathrm{BcrisPlus}\,p\,R$. Statement:

$$
\mathrm{Bcris.lift}\,g\,h\,(\mathrm{algebraMap}\,x)=g x.
$$

Proof: `IsLocalization.lift_eq`.

---

### D64. `Reformulated.AutPerF.Bcris.hom_ext`

Arguments: $p$ implicit, $B$, $f,g:\mathrm{Bcris}\,p\,R\to B$, hypothesis

$$
h:\forall x:\mathrm{BcrisPlus}\,p\,R,\quad
f(\mathrm{algebraMap}\,x)=g(\mathrm{algebraMap}\,x).
$$

Conclusion: $f=g$.
Proof: `IsLocalization.ringHom_ext` for the period submonoid.

---

### D65. `Reformulated.AutPerF.Bcris.map`

Definition. Arguments: $p$ explicit, $f:R\to S$ explicit, $hf:\mathrm{Injective}\,f$ explicit. It defines a ring hom

$$
\mathrm{Bcris}\,p\,R\longrightarrow\mathrm{Bcris}\,p\,S
$$

as the `Bcris.lift` of

$$
g=(\mathrm{algebraMap}_{\mathrm{BcrisPlus}\,p\,S}^{\mathrm{Bcris}\,p\,S})
\circ(\mathrm{BcrisPlus.map}\,p\,f).
$$

The required unit condition is verified as follows: for a primitive $\varepsilon$, rewrite the argument using `BcrisPlus.map_algebraMap` and `Acris.map_logTeich`; it becomes the image in `Bcris` of `logTeich` of the mapped primitive element. By D11, the mapped element is primitive, so `isUnit_logTeich` applies.

---

### D66. `Reformulated.AutPerF.Bcris.frob`

Definition. Arguments: $p$ explicit, $R$ explicit. It defines a ring hom

$$
\mathrm{Bcris}\,p\,R\longrightarrow\mathrm{Bcris}\,p\,R
$$

as the `Bcris.lift` of

$$
g=(\mathrm{algebraMap}_{\mathrm{BcrisPlus}\,p\,R}^{\mathrm{Bcris}\,p\,R})
\circ(\mathrm{BcrisPlus.frob}\,p\,R).
$$

The unit condition follows by rewriting with `BcrisPlus.frob_algebraMap`, `Acris.frob_logTeich`, and `map_mul`/`map_natCast`; the result is the product of $p$ (a unit in `Bcris`) and `logTeich` of a primitive element (also a unit).

---

### D67. `Reformulated.AutPerF.Bcris.map_algebraMap`

Arguments: $p$ implicit, $f:R\to S$, $hf:\mathrm{Injective}\,f$, $x:\mathrm{BcrisPlus}\,p\,R$. Statement:

$$
\mathrm{Bcris.map}\,p\,f\,hf\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{BcrisPlus.map}\,p\,f\,x).
$$

Proof: apply D63.

---

### D68. `Reformulated.AutPerF.Bcris.frob_algebraMap`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{BcrisPlus}\,p\,R$. Statement:

$$
\mathrm{Bcris.frob}\,p\,R\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{BcrisPlus.frob}\,p\,R\,x).
$$

Proof: apply D63.

---

### D69. `Reformulated.AutPerF.Bcris.map_algebraMap_acris`

Arguments: $p$ implicit, $f:R\to S$, $hf:\mathrm{Injective}\,f$, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{Bcris.map}\,p\,f\,hf\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Acris.map}\,p\,f\,x).
$$

Proof: rewrite the algebra map through the scalar tower `Acris → BcrisPlus → Bcris`, apply D67, then D55, and rewrite back.

---

### D70. `Reformulated.AutPerF.Bcris.frob_algebraMap_acris`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{Acris}\,p\,R$. Statement:

$$
\mathrm{Bcris.frob}\,p\,R\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Acris.frob}\,p\,R\,x).
$$

Proof: same scalar-tower argument, using D68 and D56.

---

### D71. `Reformulated.AutPerF.Bcris.map_algebraMap_padic`

Arguments: $p$ implicit, $f:R\to S$, $hf:\mathrm{Injective}\,f$, $a:\mathbb Q_p$. Statement:

$$
\mathrm{Bcris.map}\,p\,f\,hf\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,a.
$$

Proof: rewrite through the scalar tower `ℚ_p → BcrisPlus → Bcris`, apply D67, then D57, and rewrite back.

---

### D72. `Reformulated.AutPerF.Bcris.frob_algebraMap_padic`

Arguments: $p$ implicit, $R$ implicit, $a:\mathbb Q_p$. Statement:

$$
\mathrm{Bcris.frob}\,p\,R\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,a.
$$

Proof: same scalar-tower argument, using D68 and D58.

---

### D73. `Reformulated.AutPerF.Bcris.map_id`

Arguments: $p$ implicit, $h:\mathrm{Injective}\,(\mathrm{id}_R)$, $x:\mathrm{Bcris}\,p\,R$. Statement:

$$
\mathrm{Bcris.map}\,p\,(\mathrm{id}_R)\,h\,x=x.
$$

Proof: use D64 `Bcris.hom_ext`; the equality on `BcrisPlus` is handled by simplification.

---

### D74. `Reformulated.AutPerF.Bcris.map_map`

Arguments: $p$ implicit, $f:R\to S$, $hf$, $g:S\to U$, $hg$, $hgf:\mathrm{Injective}\,(g\circ f)$, $x:\mathrm{Bcris}\,p\,R$. Statement:

$$
\mathrm{Bcris.map}\,p\,g\,hg\,(\mathrm{Bcris.map}\,p\,f\,hf\,x)
=
\mathrm{Bcris.map}\,p\,(g\circ f)\,hgf\,x.
$$

Proof: use D64; on `BcrisPlus`, simplify using `BcrisPlus.map_map`.

---

### D75. `Reformulated.AutPerF.Bcris.map_congr`

Arguments: $p$ implicit, $f,g:R\to S$, $hf:\mathrm{Injective}\,f$, $hg:\mathrm{Injective}\,g$, hypothesis $h:f=g$. Conclusion:

$$
\mathrm{Bcris.map}\,p\,f\,hf=\mathrm{Bcris.map}\,p\,g\,hg.
$$

Proof: substitute $h$ and use reflexivity.

---

### D76. `Reformulated.AutPerF.Bcris.map_frob`

Arguments: $p$ implicit, $f:R\to S$, $hf:\mathrm{Injective}\,f$, $x:\mathrm{Bcris}\,p\,R$. Statement:

$$
\mathrm{Bcris.map}\,p\,f\,hf\,(\mathrm{Bcris.frob}\,p\,R\,x)
=
\mathrm{Bcris.frob}\,p\,S\,(\mathrm{Bcris.map}\,p\,f\,hf\,x).
$$

Proof: use D64; on `BcrisPlus`, simplify using `BcrisPlus.map_frob`.

---

### D77. `Reformulated.AutPerF.Bcris.map_logTeich`

Arguments: $p$ implicit, $f:R\to S$, $hf:\mathrm{Injective}\,f$, $\eta:\mathrm{tateModule}\,p\,R$. Statement:

$$
\mathrm{Bcris.map}\,p\,f\,hf\,(\mathrm{Bcris.logTeich}\,\eta)
=
\mathrm{Bcris.logTeich}\,(\mathrm{tateModule.map}\,p\,f\,\eta).
$$

Proof: unfold `Bcris.logTeich` as the algebra-map image of `Acris.logTeich`; use D69 and `Acris.map_logTeich`.

---

### D78. `Reformulated.AutPerF.Bcris.frob_logTeich`

Arguments: $p$ implicit, $R$ implicit, $\eta:\mathrm{tateModule}\,p\,R$. Statement:

$$
\mathrm{Bcris.frob}\,p\,R\,(\mathrm{Bcris.logTeich}\,\eta)
=
p\,\mathrm{Bcris.logTeich}\,\eta.
$$

Proof: unfold `Bcris.logTeich`; use D68 and `Acris.frob_logTeich`.

---

### D79. `Reformulated.AutPerF.Bst.map`

Definition. Arguments: $p$ explicit, $f:R\to S$ explicit, $hf:\mathrm{Injective}\,f$ explicit. It defines a ring hom

$$
\mathrm{Bst}\,p\,R\longrightarrow\mathrm{Bst}\,p\,S
$$

using the reference `Bst.lift` with:
- base map $B\to$ target equal to
  

$$
(\mathrm{algebraMap}_{\mathrm{Bcris}\,p\,S}^{\mathrm{Bst}\,p\,S})
  \circ(\mathrm{Bcris.map}\,p\,f\,hf);
$$

- map on generators $l:\mathrm{PFlat}\,p\,R\to\mathrm{Bst}\,p\,S$ given by
  

$$
l(\varpi)=\mathrm{Bst.logFlat}\,(\mathrm{PFlat.map}\,p\,f\,\varpi).
$$

The required compatibility condition is proved by `PFlat.map_twist`, `Bst.logFlat_twist`, the definition of composition, and `Bcris.map_logTeich`.

---

### D80. `Reformulated.AutPerF.Bst.frob`

Definition. Arguments: $p$ explicit, $R$ explicit. It defines a ring hom

$$
\mathrm{Bst}\,p\,R\longrightarrow\mathrm{Bst}\,p\,R
$$

using `Bst.lift` with:
- base map
  

$$
(\mathrm{algebraMap}_{\mathrm{Bcris}\,p\,R}^{\mathrm{Bst}\,p\,R})
  \circ(\mathrm{Bcris.frob}\,p\,R);
$$

- map on generators
  

$$
l(\varpi)=p\,\mathrm{Bst.logFlat}\,\varpi.
$$

The compatibility condition is proved by `Bst.logFlat_twist`, `Bcris.frob_logTeich`, `map_mul`, `map_natCast`, and distributivity.

---

### D81. `Reformulated.AutPerF.Bst.map_algebraMap`

Arguments: $p$ implicit, $f:R\to S$, $hf$, $x:\mathrm{Bcris}\,p\,R$. Statement:

$$
\mathrm{Bst.map}\,p\,f\,hf\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Bcris.map}\,p\,f\,hf\,x).
$$

Proof: apply `Bst.lift_algebraMap`.

---

### D82. `Reformulated.AutPerF.Bst.frob_algebraMap`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{Bcris}\,p\,R$. Statement:

$$
\mathrm{Bst.frob}\,p\,R\,(\mathrm{algebraMap}\,x)
=
\mathrm{algebraMap}\,(\mathrm{Bcris.frob}\,p\,R\,x).
$$

Proof: apply `Bst.lift_algebraMap`.

---

### D83. `Reformulated.AutPerF.Bst.map_logFlat`

Arguments: $p$ implicit, $f:R\to S$, $hf$, $\varpi:\mathrm{PFlat}\,p\,R$. Statement:

$$
\mathrm{Bst.map}\,p\,f\,hf\,(\mathrm{Bst.logFlat}\,\varpi)
=
\mathrm{Bst.logFlat}\,(\mathrm{PFlat.map}\,p\,f\,\varpi).
$$

Proof: apply `Bst.lift_logFlat`.

---

### D84. `Reformulated.AutPerF.Bst.frob_logFlat`

Arguments: $p$ implicit, $R$ implicit, $\varpi:\mathrm{PFlat}\,p\,R$. Statement:

$$
\mathrm{Bst.frob}\,p\,R\,(\mathrm{Bst.logFlat}\,\varpi)
=
p\,\mathrm{Bst.logFlat}\,\varpi.
$$

Proof: apply `Bst.lift_logFlat`.

---

### D85. `Reformulated.AutPerF.Bst.map_algebraMap_padic`

Arguments: $p$ implicit, $f:R\to S$, $hf$, $a:\mathbb Q_p$. Statement:

$$
\mathrm{Bst.map}\,p\,f\,hf\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,a.
$$

Proof: rewrite through the scalar tower `ℚ_p → Bcris → Bst`, apply D81, then `Bcris.map_algebraMap_padic`, and rewrite back.

---

### D86. `Reformulated.AutPerF.Bst.frob_algebraMap_padic`

Arguments: $p$ implicit, $R$ implicit, $a:\mathbb Q_p$. Statement:

$$
\mathrm{Bst.frob}\,p\,R\,(\mathrm{algebraMap}\,a)
=
\mathrm{algebraMap}\,a.
$$

Proof: same scalar-tower argument, using D82 and `Bcris.frob_algebraMap_padic`.

---

### D87. `Reformulated.AutPerF.Bst.map_id`

Arguments: $p$ implicit, $h:\mathrm{Injective}\,(\mathrm{id}_R)$, $x:\mathrm{Bst}\,p\,R$. Statement:

$$
\mathrm{Bst.map}\,p\,(\mathrm{id}_R)\,h\,x=x.
$$

Proof: use `Bst.hom_ext`. The equality on `Bcris` follows by simplification, and the equality on `logFlat` generators follows by simplification.

---

### D88. `Reformulated.AutPerF.Bst.map_map`

Arguments: $p$ implicit, $f:R\to S$, $hf$, $g:S\to U$, $hg$, $hgf:\mathrm{Injective}\,(g\circ f)$, $x:\mathrm{Bst}\,p\,R$. Statement:

$$
\mathrm{Bst.map}\,p\,g\,hg\,(\mathrm{Bst.map}\,p\,f\,hf\,x)
=
\mathrm{Bst.map}\,p\,(g\circ f)\,hgf\,x.
$$

Proof: use `Bst.hom_ext`. On `Bcris`, simplify using `Bcris.map_map`; on `logFlat` generators, simplify using `PFlat.map_map`.

---

### D89. `Reformulated.AutPerF.Bst.map_congr`

Arguments: $p$ implicit, $f,g:R\to S$, $hf:\mathrm{Injective}\,f$, $hg:\mathrm{Injective}\,g$, hypothesis $h:f=g$. Conclusion:

$$
\mathrm{Bst.map}\,p\,f\,hf=\mathrm{Bst.map}\,p\,g\,hg.
$$

Proof: substitute $h$ and use reflexivity.

---

### D90. `Reformulated.AutPerF.Bst.map_frob`

Arguments: $p$ implicit, $f:R\to S$, $hf$, $x:\mathrm{Bst}\,p\,R$. Statement:

$$
\mathrm{Bst.map}\,p\,f\,hf\,(\mathrm{Bst.frob}\,p\,R\,x)
=
\mathrm{Bst.frob}\,p\,S\,(\mathrm{Bst.map}\,p\,f\,hf\,x).
$$

Proof: use `Bst.hom_ext`. On `Bcris`, simplify using `Bcris.map_frob`; on `logFlat` generators, simplify using the definitions.

---

### D91. `Reformulated.AutPerF.Bst.induction_on`

Arguments: $p$ implicit, a predicate $P$ on $\mathrm{Bst}\,p\,R$, an element $x:\mathrm{Bst}\,p\,R$, hypotheses:
1. $h_1:\forall a:\mathrm{Bcris}\,p\,R,\ P(\mathrm{algebraMap}\,a)$;
2. $h_2:\forall x\,y,\ P(x)\to P(y)\to P(x+y)$;
3. $h_3:\forall x\,\varpi,\ P(x)\to P(x\cdot\mathrm{logFlat}\,\varpi)$.
Conclusion: $P(x)$.

Proof: use `Bst.mk_surjective` to write $x=\mathrm{mk}(f)$ for a multivariate polynomial $f$. Induct on $f$ using `MvPolynomial.induction_on`. Constants are handled by $h_1$ (after rewriting `mk` with the algebra map); sums by $h_2$; multiplication by a variable $X_\varpi$ by $h_3$ and the definition of `logFlat`.

---

### D92. `Reformulated.AutPerF.Bst.monodromy_algebraMap`

Arguments: $p$ implicit, $R$ implicit, $a:\mathrm{Bcris}\,p\,R$. Statement:

$$
\mathrm{Bst.monodromy}\,p\,R\,(\mathrm{algebraMap}\,a)=0.
$$

Proof: apply `Derivation.map_algebraMap`.

---

### D93. `Reformulated.AutPerF.Bst.monodromy_frob`

Arguments: $p$ implicit, $R$ implicit, $x:\mathrm{Bst}\,p\,R$. Statement:

$$
\mathrm{Bst.monodromy}\,p\,R\,(\mathrm{Bst.frob}\,p\,R\,x)
=
p\,\mathrm{Bst.frob}\,p\,R\,(\mathrm{Bst.monodromy}\,p\,R\,x).
$$

Proof: use D91 `Bst.induction_on`. For algebra-map elements, both sides vanish by D92 and the algebra-map compatibility of Frobenius. For sums, use additivity and the induction hypotheses. For products $x\cdot\mathrm{logFlat}\,\varpi$, use `map_mul`, the Leibniz rule for the derivation `monodromy`, `Bst.frob_logFlat`, `Bst.monodromy_logFlat` (which gives $-1$), the induction hypothesis, and a ring identity.

---

### D94. `Reformulated.AutPerF.Bst.monodromy_map`

Arguments: $p$ implicit, $f:R\to S$, $hf:\mathrm{Injective}\,f$, $x:\mathrm{Bst}\,p\,R$. Statement:

$$
\mathrm{Bst.monodromy}\,p\,S\,(\mathrm{Bst.map}\,p\,f\,hf\,x)
=
\mathrm{Bst.map}\,p\,f\,hf\,(\mathrm{Bst.monodromy}\,p\,R\,x).
$$

Proof: use D91 `Bst.induction_on`. For algebra-map elements, both sides simplify using D92 and the algebra-map compatibility of `Bst.map`. For sums, use additivity and the induction hypotheses. For products $x\cdot\mathrm{logFlat}\,\varpi$, use `Bst.map_logFlat`, the Leibniz rule, `Bst.monodromy_logFlat` (which gives $-1$), the induction hypothesis, and the fact that `Bst.map` preserves $-1$ and $1$.
