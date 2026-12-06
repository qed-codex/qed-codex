---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/PeelLead.lean"
declarations: ["Formalism.GradedWeylDivisibility.sliceLeading"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "21f054fde29503c5c0c38b754827a9bed1dc4c62ecdd565869f06da31095ae71", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and the `MonomialOrder` notation scope. The whole module is inside a `noncomputable section`; the listed declaration is a theorem, so this affects no computational data here.

There are no ambient variables declared once for all declarations. Every parameter is quantified inside the proposition `PeelLead`, whose proof is the theorem below. In `PeelLead`, the type `B` is quantified as `B : Type` (the ordinary `Type`, not a universe-polymorphic `Type u`), and it is equipped with `CommRing B` and `IsDomain B` instances.

The notation used includes `Fin n` and `Fin r` for finite index types, `Fin r × Fin n →₀ ℕ` for finitely supported exponent vectors, and `MvPolynomial (Fin r × Fin n) B` for polynomials in the variables `Fin r × Fin n` over `B`. The monomial order `colLex r n` is used to take `degree` and to compare exponents.

## D1. `Formalism.GradedWeylDivisibility.sliceLeading`

The theorem `Formalism.GradedWeylDivisibility.sliceLeading` proves the proposition `PeelLead`.

Unfolded, it states the following. Let `B` be a type in `Type` with a commutative ring structure and an integral domain structure. Let `r n : ℕ`, let `l j : Fin n` with `l < j`, let `a0 : Fin r`, let `ω : Fin r × Fin n →₀ ℕ`, let `g : MvPolynomial (Fin r × Fin n) B`, and let `K : ℕ`. Assume:

1. `g` is weighted homogeneous for the weight function `pairW l j` with weight `ω`.
2. For every `b : Fin r`, if `b < a0`, then `ω (b, l) = 0`.
3. `peel l j a0 K g ≠ 0`.
4. For every `k : ℕ`, if `K < k`, then `peel l j a0 k g = 0`.

Then

$$
(\mathrm{colLex}\ r\ n).\mathrm{degree}(g)
=
\mathrm{single}_{(a0,l)}(K)
+
\mathrm{single}_{(a0,j)}\bigl(\omega(a0,l)-K\bigr)
+
(\mathrm{colLex}\ r\ n).\mathrm{degree}\bigl(\mathrm{peel}\ l\ j\ a0\ K\ g\bigr).
$$

Here `single` denotes the finitely supported function which is `1` at the specified index and `0` elsewhere, with the displayed coefficient; addition is pointwise addition of finitely supported functions; subtraction is natural-number subtraction. The expression `(colLex r n).degree` is the leading exponent with respect to the column-lex monomial order.

### Proof description

The proof introduces all parameters and assumptions above. Put

$$
d = (\mathrm{colLex}\ r\ n).\mathrm{degree}\bigl(\mathrm{peel}\ l\ j\ a0\ K\ g\bigr).
$$

Because `peel l j a0 K g ≠ 0`, the exponent `d` lies in the support of `peel l j a0 K g`. By `lcplead_mem_support_peel`, there is an exponent `m0` in the support of `g` such that

$$
m0(a0,l)=K
\quad\text{and}\quad
d=\mathrm{erase}(a0,j)\bigl(\mathrm{erase}(a0,l)(m0)\bigr).
$$

Since `g` is weighted homogeneous for `pairW l j` with weight `ω`, applying `lcplead_recon` to `m0` gives

$$
m0
=
\mathrm{single}_{(a0,l)}(m0(a0,l))
+
\mathrm{single}_{(a0,j)}\bigl(\omega(a0,l)-m0(a0,l)\bigr)
+
\mathrm{erase}(a0,j)\bigl(\mathrm{erase}(a0,l)(m0)\bigr).
$$

Using `m0(a0,l)=K` and the expression for `d`, this becomes

$$
m0
=
\mathrm{single}_{(a0,l)}(K)
+
\mathrm{single}_{(a0,j)}\bigl(\omega(a0,l)-K\bigr)
+
d.
$$

Thus it remains to prove that the leading exponent of `g` is `m0`.

The proof first notes that `g ≠ 0`; otherwise `m0` could not belong to the support of `g`. Let `toSyn` be the order embedding associated with `colLex r n`. The central claim is:

$$
\forall m\in \operatorname{supp}(g),\qquad
\mathrm{toSyn}(m)\le \mathrm{toSyn}(m0).
$$

This is proved by splitting on the comparison between `m(a0,l)` and `K`.

- If `m(a0,l)<K`, the proof shows `m<m0` in the column-lex order. It uses `colLex_lt_iff` to reduce this to a lexicographic comparison of the transported exponent vectors. The private lexicographic comparison fact says that it suffices to have equality at all earlier indices and strict inequality at the index corresponding to `(a0,l)`. For an earlier index `(b,t)`, `lcplead_cmIdx_lt` gives either `t<l`, or `t=l` and `b<a0`. In the first case, `t≠l` and `t≠j`, so `lcplead_hom_off` shows that both `m` and `m0` have the same coordinate at `(b,t)` as prescribed by `ω`. In the second case, `lcplead_hom_row` gives
  

$$
m(b,l)+m(b,j)=\omega(b,l),\qquad
  m0(b,l)+m0(b,j)=\omega(b,l),
$$

  and the hypothesis `ω(b,l)=0` for `b<a0` forces both `m(b,l)` and `m0(b,l)` to be zero. At the index `(a0,l)` itself, one has `m(a0,l)<K=m0(a0,l)`. Hence `m<m0`.

- If `m(a0,l)=K`, then `lcplead_coeff_peel` says that the coefficient of
  

$$
\mathrm{erase}(a0,j)\bigl(\mathrm{erase}(a0,l)(m)\bigr)
$$

  in `peel l j a0 K g` equals the coefficient of `m` in `g`. Since `m` is in the support of `g`, this coefficient is nonzero, so the erased exponent lies in the support of `peel l j a0 K g`. The private support-degree bound gives
  

$$
\mathrm{toSyn}\bigl(\mathrm{erase}(a0,j)(\mathrm{erase}(a0,l)(m))\bigr)
  \le
  \mathrm{toSyn}(d).
$$

  Applying `lcplead_recon` to both `m` and `m0`, and using that `m(a0,l)=K=m0(a0,l)` and that `toSyn` is additive, yields `toSyn(m) ≤ toSyn(m0)`.

- If `m(a0,l)>K`, then `lcplead_coeff_peel` again shows that the erased exponent has nonzero coefficient in `peel l j a0 (m(a0,l)) g`. But the maximality hypothesis says `peel l j a0 k g = 0` for every `k>K`, so that coefficient must be zero. This contradiction rules out the case.

Thus every exponent in the support of `g` is bounded above by `m0` under `toSyn`. Since `g≠0`, the leading exponent of `g` lies in the support of `g`, so

$$
\mathrm{toSyn}\bigl((\mathrm{colLex}\ r\ n).\mathrm{degree}(g)\bigr)
\le
\mathrm{toSyn}(m0).
$$

Conversely, since `m0` is in the support of `g`, the private support-degree bound gives

$$
\mathrm{toSyn}(m0)
\le
\mathrm{toSyn}\bigl((\mathrm{colLex}\ r\ n).\mathrm{degree}(g)\bigr).
$$

Therefore these two `toSyn` values are equal. The map `toSyn` is injective, so

$$
(\mathrm{colLex}\ r\ n).\mathrm{degree}(g)=m0.
$$

Combining this with the earlier identity for `m0` gives exactly the claimed formula.
