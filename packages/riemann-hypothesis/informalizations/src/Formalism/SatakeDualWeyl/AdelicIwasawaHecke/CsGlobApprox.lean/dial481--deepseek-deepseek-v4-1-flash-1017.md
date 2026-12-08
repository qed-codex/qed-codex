---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsGlobApprox.lean"
declarations: ["Formalism.UG.P.csGlobApprox_vD", "Formalism.UG.P.csGlobApprox_local", "Formalism.UG.P.csGlob_intAdApprox"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9a3e68fb8e1555a41d6d05c91b88f4875ee4faec35c73859ac5f1e41202ab904", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. It opens the namespaces `NumberField` and `IsDedekindDomain`, works inside the namespace `Formalism.UG.P`, and opens `Formalism.UG`.

The ambient number field variable is a type `F : Type` (i.e. in universe `Type 0`) equipped with `Field F` and `NumberField F`. In D1 and D2 this `F` is an implicit section variable. In D3 the statement is the proposition `Formalism.UG.CS.IntAdApprox`, which itself quantifies over `F : Type` with the same field and number-field structures.

Notation used below: $\mathcal O_F$ is the ring of integers of $F$. For a height-one spectrum $v$ of $\mathcal O_F$, $F_v$ denotes `v.adicCompletion F`, and $\iota_v:\mathcal O_F\to F_v$ denotes the algebra map. The symbol $\operatorname{Val}_v$ denotes `Valued.v` on $F_v$, and $v.\mathrm{intValuation}$ denotes `v.intValuation` on $\mathcal O_F$. The finite adele ring is $\mathbb A_{F,\mathrm{fin}}$, and $\iota:\mathcal O_F\to \mathbb A_{F,\mathrm{fin}}$ is the algebra map. The subring `Formalism.UG.intAd F` is used as in the reference material.

D1 and D2 are theorems with implicit `F`. D3 has no explicit parameters; its type is a closed proposition. D3 uses classical choice in its proof. No definitions are introduced in this module.

---

## D1. `Formalism.UG.P.csGlobApprox_vD` (theorem)

**Statement.** Let $F$ be a number field. For every height-one spectrum $v$ of $\mathcal O_F$ and every $r\in\mathcal O_F$,

$$
\operatorname{Val}_v\bigl(\iota_v(r)\bigr)
=
v.\mathrm{intValuation}(r).
$$

The explicit arguments are $v$ and $r$, in that order; $F$ is implicit.

**Proof.** The proof rewrites the valuation on the completion by the place valuation. It uses the equality between `Valued.v` on the adic completion and the height-one valuation (`HeightOneSpectrum.valuedAdicCompletion_eq_valuation`) together with the evaluation of the place valuation on the image of an integral element (`HeightOneSpectrum.valuation_of_algebraMap`). If needed, it first applies the scalar-tower identity for the map $\mathcal O_F\to F\to F_v$, then uses the primed form of the completion-valuation equality. These alternatives give the same equality, so the theorem is immediate by rewriting.

---

## D2. `Formalism.UG.P.csGlobApprox_local` (theorem)

**Statement.** Let $F$ be a number field, let $v$ be a height-one spectrum of $\mathcal O_F$, let $D\in\mathcal O_F$ with $D\neq0$, and let $x\in F_v$. Assume $x$ lies in the valuation ring of $F_v$ at $v$, i.e. $x\in$ `v.adicCompletionIntegers F`. Then there exists $r\in\mathcal O_F$ such that

$$
\operatorname{Val}_v\bigl(x-\iota_v(r)\bigr)
\le
\operatorname{Val}_v\bigl(\iota_v(D)\bigr).
$$

The explicit arguments are $v$, $D$, the hypothesis $D\neq0$, $x$, and the hypothesis $x\in$ the completion’s integer ring, in that order. $F$ is implicit.

**Proof.** Put $D_v=\iota_v(D)$. Since $D\neq0$, the image $D_v$ is nonzero (`Formalism.UG.P.levelaf_algebraMap_ne_zero`), hence its valuation is nonzero. Also $D_v$ is integral, so $\operatorname{Val}_v(D_v)\le1$, using `Formalism.UG.P.levelaf_int_mem_v` and the characterization of the completion’s integer ring. The hypothesis on $x$ gives $\operatorname{Val}_v(x)\le1$.

Consider the open set

$$
U=\{\,y\in F_v:\operatorname{Val}_v((y-x)D_v^{-1})\le1\,\}.
$$

It is open because the valuation ring is open and the map $y\mapsto(y-x)D_v^{-1}$ is continuous. Since $F$ is dense in its completion at $v$ (`HeightOneSpectrum.denseRange_algebraMap`), choose $f\in F$ with $\iota_v(f)\in U$. Thus

$$
\operatorname{Val}_v(\iota_v(f)-x)\le \operatorname{Val}_v(D_v).
$$

The triangle inequality and $\operatorname{Val}_v(x)\le1$ give $v.\mathrm{valuation}(f)\le1$, using `Formalism.UG.P.levelaf_valued_algebraMap` to identify the completion valuation of $\iota_v(f)$ with the place valuation of $f$.

Because $D$ has nonzero $v$-adic integer valuation (transferred from $D_v$ using D1), the approximation theorem `HeightOneSpectrum.exists_valuation_sub_lt_of_integer` gives an element $a\in\mathcal O_F$ with

$$
\operatorname{Val}_v(\iota_v(a)-\iota_v(f))
<
\operatorname{Val}_v(D_v)
$$

(hence also with $\le$). Finally,

$$
x-\iota_v(a)
=
-(\iota_v(f)-x)-(\iota_v(a)-\iota_v(f)).
$$

The nonarchimedean triangle inequality bounds its valuation by the maximum of the two displayed valuations, both of which are at most $\operatorname{Val}_v(D_v)$. Taking $r=a$ proves the claim.

---

## D3. `Formalism.UG.P.csGlob_intAdApprox` (theorem)

**Statement.** This theorem has no explicit parameters. Its statement is the proposition `Formalism.UG.CS.IntAdApprox`. Unfolded, it says:

For every number field $F$, every nonzero $D\in\mathcal O_F$, and every $a\in$ `Formalism.UG.intAd F`, there exist $r\in\mathcal O_F$ and $y\in$ `Formalism.UG.intAd F` such that

$$
a=\iota(r)+\iota(D)\,y,
$$

where $\iota:\mathcal O_F\to \mathbb A_{F,\mathrm{fin}}$ is the algebra map into the finite adele ring.

**Proof.** The proof uses D2 for local approximation, D1 to compare completion valuations with integer valuations, the finiteness of the prime divisors of a nonzero element of a Dedekind domain, and the Chinese-remainder/approximation theorem for ideals in a Dedekind domain. It also uses three private auxiliary facts proved in the module:

1. For a nonzero $z\in\mathcal O_F$ and any height-one spectrum $w$, there is an exponent $n$ such that $z\notin w^n$.
2. If $D\notin w^n$ and $z\in w^n$, then $w.\mathrm{intValuation}(z)<w.\mathrm{intValuation}(D)$.
3. For $k\in F$, $\operatorname{Val}_w(\operatorname{alg}_F(k))=w.\mathrm{valuation}(k)$.

Now let $F$, $D\neq0$, and $a\in$ `Formalism.UG.intAd F` be given. The proof proceeds as follows.

1. **Finitely many places divide $D$.** Let
   

$$
S=\{w: D\in w.\mathrm{asIdeal}\}.
$$

   This set is finite, because the prime ideals containing the principal ideal generated by nonzero $D$ are finite (`Ideal.finite_factors`).

2. **Local approximations at each place.** For every place $w$, apply D2 to $D$, $w$, and the coordinate $a(w)$ of $a$, which is integral at $w$ by membership of $a$ in `Formalism.UG.intAd F`. Obtain $r_w\in\mathcal O_F$ with
   

$$
\operatorname{Val}_w(a(w)-\iota_w(r_w))
   \le
   \operatorname{Val}_w(\iota_w(D)).
$$

3. **Choose congruence exponents.** For every place $w$, choose $e_w$ such that
   

$$
D\notin w^{e_w},
$$

   using the first private auxiliary fact.

4. **Chinese remainder step.** Apply `IsDedekindDomain.exists_forall_sub_mem_ideal` to the finite set $S$, the ideals $w^{e_w}$, and the elements $r_w$. This produces $r_0\in\mathcal O_F$ which is congruent to each $r_w$ modulo $w^{e_w}$ for $w\in S$.

5. **A global bound at every place.** One proves
   

$$
\operatorname{Val}_w(a(w)-\iota_w(r_0))
   \le
   w.\mathrm{intValuation}(D)
$$

   for every place $w$.
   - If $w\in S$, then $D\in w$. The congruence $r_w\equiv r_0\pmod{w^{e_w}}$, together with $D\notin w^{e_w}$, gives
     

$$
w.\mathrm{intValuation}(r_w-r_0)
     <
     w.\mathrm{intValuation}(D)
$$

     by the second private auxiliary fact. D1 identifies the completion valuations with these integer valuations. Combining the local bound from step 2 with the triangle inequality gives the desired bound.
   - If $w\notin S$, then $D\notin w$, so $w.\mathrm{intValuation}(D)=1$. Both $a(w)$ and $\iota_w(r_0)$ have valuation at most $1$: the first by integrality of $a$, the second because $r_0\in\mathcal O_F$ and D1. The triangle inequality gives the bound.

6. **Construct the integral adele $y$.** Since $D\neq0$, its image in $F$ is nonzero, and the scalar-tower identity gives
   

$$
\iota(D)=\operatorname{alg}_F(\operatorname{alg}_{\mathcal O_F\to F}(D)).
$$

   Hence $\iota(D)$ is invertible in the finite adele ring. Define
   

$$
y=(a-\iota(r_0))\,\operatorname{alg}_F(\operatorname{alg}_{\mathcal O_F\to F}(D))^{-1}.
$$

   At each place $w$, the third private auxiliary fact and D1 give
   

$$
\operatorname{Val}_w(y(w))
   \le
   w.\mathrm{intValuation}(D)\cdot
   \bigl(w.\mathrm{intValuation}(D)\bigr)^{-1}
   =1.
$$

   The integer valuation of $D$ is nonzero at every place, so the inverse is legitimate. Thus $y(w)$ lies in the completion’s integer ring for every $w$, i.e. $y\in$ `Formalism.UG.intAd F`.

7. **Recover $a$.** By the definition of $y$ and cancellation of the inverse of $\iota(D)$,
   

$$
\iota(D)y=a-\iota(r_0),
$$

   hence
   

$$
a=\iota(r_0)+\iota(D)y.
$$

   Therefore the required $r=r_0$ and $y\in$ `Formalism.UG.intAd F` exist.
