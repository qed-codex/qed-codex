---
module: "src/Formalism/LocalRingCardinality/DataJet.lean"
declarations: ["Formalism.BasicNotions.JetLoc", "Formalism.BasicNotions.JetLoc1", "Formalism.BasicNotions.ThetaJet"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "03145ba0fc8f4b7c8b59bbadc147b6fc4bd9408ef73fd17966fd2fbe1e563e2f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 3, "wrong": 1}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.BasicNotions`, with classical logic opened. There are no ambient variables or hypotheses declared once for the whole module. The definitions below are therefore noncomputable by virtue of the surrounding section. The coefficient field notation used is `ℂ_[l]`, with `l` a natural-number parameter.

The module refers to the structures `Formalism.BasicNotions.Ranks` and `Formalism.BasicNotions.Host`, to the function `Formalism.BasicNotions.Host.cls`, to the proposition `Formalism.BasicNotions.HNeZero`, and to the constructors `signal` and `inertClass` of `Formalism.BasicNotions.PrimeClass`. For `R : Ranks`, the natural number `R.m` and the function `R.N : ℕ → ℕ` are the reference data of `Ranks`.

Universe information: `JetTdeg` is polymorphic in an implicit type in any universe; `jetLogG` is polymorphic in an implicit type in any universe; `JetLoc` and `JetLoc1` lie in `Type`; and `ThetaJet R host` lies in `Type 1`, with its fields `Sit` and `Sit1` lying in `Type`.

---

## D1. `Formalism.BasicNotions.JetTdeg`

Let `σ` be an implicit type in any universe, and let `m` be an explicit finitely supported function from `σ` to the natural numbers. The definition `JetTdeg m` is the natural number obtained by summing the values of `m` over its support:

$$
\operatorname{JetTdeg}(m)=\sum_{a} m(a).
$$

Equivalently, if `m` is a finite formal sum of basis elements with multiplicities, then `JetTdeg m` is the sum of those multiplicities. It is the total degree of the finitely supported exponent vector `m`.

---

## D2. `Formalism.BasicNotions.jetLogG`

The definition has explicit parameters `l : ℕ` and `d : ℕ`, an implicit typeclass assumption that `l` is prime, an implicit type `β` in any universe, and an explicit element

$$
v \in (\mathbb Z/d\mathbb Z)\times \beta .
$$

It returns a multivariate formal power series

$$
\operatorname{jetLogG}(l,d,v)
\in \operatorname{MvPowerSeries}\bigl((\mathbb Z/d\mathbb Z)\times \beta,\ \mathbb C_l\bigr),
$$

where $\mathbb C_l$ is the coefficient field written `ℂ_[l]`.

For an exponent vector

$$
m : (\mathbb Z/d\mathbb Z)\times \beta \to_{\mathrm{fin}} \mathbb N,
$$

the coefficient of $\operatorname{jetLogG}(l,d,v)$ at `m` is defined as the finite sum over natural numbers `e` with

$$
0 \le e \le \operatorname{JetTdeg}(m)
$$

of the following term. If `m` is the finitely supported function which is zero everywhere except at the single variable

$$
(v_1-2e,\ v_2),
$$

where its value is $(l^2)^e$, then the term is the inverse in $\mathbb C_l$ of $(l:\mathbb C_l)^e$. Otherwise the term is zero. Here $v_1$ and $v_2$ are the two components of `v`, and the natural number `e` is also interpreted in $\mathbb Z/d\mathbb Z$ in the first coordinate. The sum over `e` is finite because it is bounded by `JetTdeg(m)`.

---

## D3. `Formalism.BasicNotions.JetLoc`

`JetLoc` is a structure in `Type` with no parameters. Its fields, in order, are:

1. `l`, a natural number.
2. `hl`, an instance field asserting that `l` is prime, i.e. a proof of `Fact l.Prime`.
3. `five_le_l`, a proof that $5 \le l$.
4. `d`, a natural number.
5. `hd`, an instance field asserting that `d` is nonzero, i.e. a proof of `NeZero d`.
6. `d_even`, a proof that `d` is even.
7. `two_le_d`, a proof that $2 \le d$.
8. `N0`, a natural number.
9. `N1`, a natural number.
10. `Th`, a multivariate formal power series whose variables are indexed by the right-associated product
    

$$
(\mathbb Z/d\mathbb Z)\times \bigl(\operatorname{Fin}(N_0)\times \operatorname{Fin}(N_1)\bigr),
$$

    and whose coefficients lie in `ℂ_[l]`.

The fields `hl` and `hd` are registered as typeclass instances.

---

## D4. `Formalism.BasicNotions.JetLoc1`

`JetLoc1` is a structure in `Type` with no parameters. Its fields, in order, are:

1. `l`, a natural number.
2. `hl`, an instance field asserting that `l` is prime, i.e. a proof of `Fact l.Prime`.
3. `five_le_l`, a proof that $5 \le l$.
4. `N0`, a natural number.
5. `N1`, a natural number.
6. `Th`, a multivariate formal power series whose variables are indexed by the right-associated product
    

$$
(\mathbb Z/1\mathbb Z)\times \bigl(\operatorname{Fin}(N_0)\times \operatorname{Fin}(N_1)\bigr),
$$

    and whose coefficients lie in `ℂ_[l]`.

The field `hl` is registered as a typeclass instance. Unlike `JetLoc`, this structure has no field `d`; the first modulus is fixed to $1$.

---

## D5. `Formalism.BasicNotions.ThetaJet`

Let `R : Ranks` and `host : Host R` be explicit parameters. The structure `ThetaJet R host` lies in `Type 1`. Its fields, in order, are:

1. `Sit`, a type in `Type`.
2. `loc`, a function from `Sit` to `JetLoc`.
3. `l_inert`, a proof that for every `i : Sit`, the prime class assigned by `host.cls` to the prime `(loc i).l` is either `signal` or `inertClass`.
4. `jOf`, a function from `Sit` to the natural numbers.
5. `j_mem`, a proof that for every `i : Sit`, $1 \le jOf(i)$ and $jOf(i) \le R.m$.
6. `N0_eq`, a proof that for every `i : Sit`,
    

$$
(loc i).N0 = R.N(jOf(i)-1).
$$

7. `N1_eq_exponentN1`, a proof that for every `i : Sit`,
    

$$
(loc i).N1 = R.N(jOf(i)).
$$

8. `Sit1`, a type in `Type`.
9. `loc1`, a function from `Sit1` to `JetLoc1`.
10. `l_inert1`, a proof that for every `i : Sit1`, the prime class assigned by `host.cls` to the prime `(loc1 i).l` is exactly `inertClass`, and the proposition `HNeZero host (loc1 i).l` is false.
11. `j1Of`, a function from `Sit1` to the natural numbers.
12. `firstJetIndex_mem_range`, a proof that for every `i : Sit1`, $1 \le j1Of(i)$ and $j1Of(i) \le R.m$.
13. `firstJet_lowerRank_eq`, a proof that for every `i : Sit1`,
    

$$
(loc1 i).N0 = R.N(j1Of(i)-1).
$$

14. `firstJet_upperRank_eq`, a proof that for every `i : Sit1`,
    

$$
(loc1 i).N1 = R.N(j1Of(i)).
$$

There is no finiteness assumption on `Sit` or `Sit1`.
