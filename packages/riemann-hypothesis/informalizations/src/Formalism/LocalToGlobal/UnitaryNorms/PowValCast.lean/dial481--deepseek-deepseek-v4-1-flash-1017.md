---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/PowValCast.lean"
declarations: ["Formalism.L2.Host.mus_mono", "Formalism.L2.Host.cycQ_mono", "Formalism.L2.Host.cycQplus_le", "Formalism.L2.Host.sqQ_le_cycQ", "Formalism.L2.Host.EQ_le_cycQ"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0a403f4b8c3e038db1c784c0afdfc8f2e8749e540bd39cbe5f28c4d7b8c6cb86", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 3, "verified": 5, "wrong": 2}
---

# Setting

The module is written in a noncomputable section, in the namespace `Formalism.L2.Host`. It opens `IntermediateField` and `NumberField`, and inside the namespace it opens `Formalism.FrobeniusOrbits` and `Formalism.TwoAdicCyclotomicDecomposition`.

The ambient types are the reference abbreviations `Formalism.L2.Host.Qb`, the algebraic closure of `ℚ`, and `Formalism.L2.Host.Fld`, the type of intermediate fields `ℚ ≤ Qb`. Both are abbreviations at ordinary `Type`, not universe-polymorphic. Thus all elements of `Qb`, all intermediate fields in `Fld`, all sets of elements of `Qb`, and all character types occurring below are at `Type`.

The notation used below is the reference notation: for a natural number `N`, `mus N` is the set of `N`-th roots of unity in `Qb`; `cycQ N` is the field obtained by adjoining `mus N` to `ℚ`; `cycQplus N` is obtained by adjoining all elements `z + z⁻¹` with `z ∈ mus N`; and `sqQ m` is obtained by adjoining the square roots of the integer `m`. Also `condN e q d` is the natural number `2^(e+2) * q * d`.

Most declarations have no global ambient variables. In the “Gauss” section, one fixes a natural number `q` and an implicit assumption that `q` is prime, recorded as a `Fact q.Prime` instance. In that section `q` is explicit for D4–D6; after the local command making `q` implicit, it is implicit for D7–D9. D10 is outside that section.

## D1. `Formalism.L2.Host.mus_mono`

For natural numbers `M` and `N` (both implicit parameters), if `M` divides `N`, then

$$
\operatorname{mus} M \subseteq \operatorname{mus} N.
$$

Here `mus M = { z ∈ Qb \mid z^M = 1 }`.

The proof takes `z ∈ mus M`, writes `N = M c` from the divisibility hypothesis, and computes

$$
z^N = z^{M c} = (z^M)^c = 1^c = 1.
$$

Thus `z ∈ mus N`.

## D2. `Formalism.L2.Host.cycQ_mono`

For natural numbers `M` and `N` (both implicit parameters), if `M` divides `N`, then

$$
\operatorname{cycQ} M \le \operatorname{cycQ} N,
$$

as intermediate fields of `Qb` over `ℚ`.

The proof applies monotonicity of the field-adjoin operation to the inclusion `mus M ⊆ mus N` proved in D1. Since `cycQ M` is the adjoin of `ℚ` and `mus M`, and `cycQ N` is the adjoin of `ℚ` and `mus N`, the inclusion of generating sets gives the inclusion of generated intermediate fields.

## D3. `Formalism.L2.Host.cycQplus_le`

For every natural number `N` (explicit parameter),

$$
\operatorname{cycQplus} N \le \operatorname{cycQ} N.
$$

Recall that `cycQplus N` is the intermediate field generated over `ℚ` by all elements `z + z⁻¹` with `z ∈ mus N`.

The proof uses the universal property of the generated intermediate field: it suffices to show every generator `z + z⁻¹`, with `z ∈ mus N`, lies in `cycQ N`. For such a `z`, the element `z` lies in `cycQ N` because `mus N` is contained in the field it generates. Since `cycQ N` is a field, it contains `z⁻¹`, and then it contains `z + z⁻¹` by closure under addition.

## D4. `Formalism.L2.Host.chiQb`

Let `q` be a natural number, given as an explicit parameter, together with an implicit assumption that `q` is prime. The definition is a multiplicative character

$$
\chi_q : \mathbb Z/q\mathbb Z \longrightarrow Qb,
$$

defined by composing the quadratic character of the finite field `ZMod q` with the cast from the integers into `Qb`. Thus, for an element `a` of `ZMod q`, `chiQb q a` is the image in `Qb` of the integer-valued quadratic character value at `a`.

The definition is noncomputable, as the whole section is noncomputable. The parameter `q` is explicit; the primality assumption is an implicit instance.

## D5. `Formalism.L2.Host.psiQb`

Let `q` be an explicit natural number with an implicit prime assumption. Let `w` be an implicit element of `Qb`, and let `hw` be an explicit hypothesis that `w` is a primitive `q`-th root of unity. The definition gives an additive character

$$
\psi_{q,w} : \mathbb Z/q\mathbb Z \longrightarrow Qb.
$$

It is the standard additive character attached to `w`, using the fact `w^q = 1` supplied by the primitive-root hypothesis. Concretely, on a residue class it sends a representative `a` to `w^a`.

The parameters are: `q` explicit, the primality assumption implicit, `w` implicit, and `hw` explicit. The definition is noncomputable.

## D6. `Formalism.L2.Host.gaussQb`

With the same parameters as in D5 — `q` an explicit natural number with an implicit prime assumption, `w` an implicit element of `Qb`, and `hw` an explicit proof that `w` is a primitive `q`-th root — the definition is the quadratic Gauss sum

$$
\operatorname{gaussQb}(q,w)
=
\sum_{a \in \mathbb Z/q\mathbb Z}
\chi_q(a)\,\psi_{q,w}(a)
\in Qb.
$$

Here `χ_q` is D4 and `ψ_{q,w}` is D5. The definition is noncomputable.

## D7. `Formalism.L2.Host.gaussQb_mem`

For this and the next two declarations, `q` is an implicit natural number with an implicit prime assumption. Let `w` be an implicit element of `Qb`, and let `hw` be an explicit proof that `w` is a primitive `q`-th root of unity. Then

$$
\operatorname{gaussQb}(q,w) \in \operatorname{cycQ} q.
$$

The proof unfolds the Gauss sum as a finite sum over `ZMod q`. Each summand is a product of the character value `χ_q(a)` and the additive character value `ψ_{q,w}(a)`. The first factor is an integer cast into `Qb`, hence belongs to every intermediate field by `intCast_mem`. The second factor is a power of `w`; since `hw.pow_eq_one` gives `w^q = 1`, one has `w ∈ mus q`, hence `w ∈ cycQ q` by the defining property of the adjoin. Therefore all powers of `w` lie in `cycQ q`. The sum is then in `cycQ q` because intermediate fields are closed under finite sums.

## D8. `Formalism.L2.Host.gaussQb_sq`

Let `q` be an implicit natural number with an implicit prime assumption. Let `hq` be an explicit hypothesis that

$$
q \bmod 4 = 3.
$$

Let `w` be an implicit element of `Qb`, and let `hw` be an explicit proof that `w` is a primitive `q`-th root of unity. Then

$$
\operatorname{gaussQb}(q,w)^2
=
(-(q):Qb),
$$

i.e. the square of the Gauss sum is the image in `Qb` of the integer `-q`.

The proof proceeds as follows. Since `q` is prime and `q ≡ 3 mod 4`, in particular `q` is odd, so the characteristic of `ZMod q` is not `2`. Using the existence of an element whose quadratic character is `-1`, one shows that the character `χ_q = chiQb q` is not the trivial multiplicative character. Next, `χ_q` is quadratic because it is obtained by composing the quadratic character of `ZMod q` with the integer cast into `Qb`. The additive character `ψ_{q,w} = psiQb q hw` is primitive by the standard theorem for `AddChar.zmodChar` attached to a primitive root. Applying the Gauss-sum square formula `gaussSum_sq` to the nontrivial quadratic character `χ_q` and the primitive additive character `ψ_{q,w}` gives

$$
\operatorname{gaussQb}(q,w)^2 = \chi_q(-1)\, q
$$

inside `Qb`, where the `q` on the right is the cardinality of `ZMod q`. Finally, the standard formula for the quadratic character at `-1`, together with the congruence `q ≡ 3 mod 4`, gives `χ_q(-1) = -1`; hence the right-hand side is `-q`.

## D9. `Formalism.L2.Host.sqQ_le_cycQ`

Let `q` be an implicit natural number with an implicit prime assumption. Let `hq` be an explicit hypothesis that `q mod 4 = 3`. Then

$$
\operatorname{sqQ} (-(q:\mathbb Z)) \le \operatorname{cycQ} q.
$$

That is, the quadratic field obtained by adjoining the square roots of `-q` is contained in the cyclotomic field generated by the `q`-th roots of unity.

The proof chooses a primitive `q`-th root of unity `w` in `Qb`, using `HasEnoughRootsOfUnity.exists_primitiveRoot Qb q`. By D8,

$$
\operatorname{gaussQb}(q,w)^2 = -(q).
$$

The reference theorem `sqQ_eq` then identifies `sqQ (-(q:ℤ))` with the simple field extension `ℚ⟮gaussQb(q,w)⟯`. To show this simple extension is contained in `cycQ q`, it suffices by `adjoin_simple_le_iff` to show that the generator `gaussQb(q,w)` lies in `cycQ q`. This is exactly D7.

## D10. `Formalism.L2.Host.EQ_le_cycQ`

Let `e` be an explicit natural number. Let `q` and `d` be implicit natural numbers. Assume explicitly that `q` is prime, that `d` is prime, that `q mod 4 = 3`, and that `d mod 4 = 3`. Then

$$
\operatorname{EQ} e q d \le \operatorname{cycQ}(\operatorname{condN} e q d).
$$

Here

$$
\operatorname{EQ} e q d
=
\operatorname{biquadraticField} q d \sqcup \operatorname{realCyclotomicTwoPower} e,
$$

with

$$
\operatorname{biquadraticField} q d
=
\operatorname{sqQ}(-(q:\mathbb Z)) \sqcup \operatorname{sqQ}(-(d:\mathbb Z)),
$$

and

$$
\operatorname{realCyclotomicTwoPower} e
=
\operatorname{cycQplus}(2^{e+2}).
$$

Also

$$
\operatorname{condN} e q d = 2^{e+2} q d.
$$

The proof first installs the primality of `q` and `d` as local prime instances, so that D9 can be applied. The target is an upper bound for a supremum of three components: `sqQ(-(q))`, `sqQ(-(d))`, and `cycQplus(2^(e+2))`.

For the first component, D9 with `hq4` gives

$$
\operatorname{sqQ}(-(q:\mathbb Z)) \le \operatorname{cycQ} q.
$$

Since `q` divides `condN e q d` by `q_dvd_condN`, D2 gives

$$
\operatorname{cycQ} q \le \operatorname{cycQ}(\operatorname{condN} e q d).
$$

Thus the first component is contained in the target.

For the second component, the same argument uses D9 with `hd4` and D2 with `d_dvd_condN` to get

$$
\operatorname{sqQ}(-(d:\mathbb Z))
\le \operatorname{cycQ} d
\le \operatorname{cycQ}(\operatorname{condN} e q d).
$$

For the cyclotomic-plus component, D3 gives

$$
\operatorname{cycQplus}(2^{e+2}) \le \operatorname{cycQ}(2^{e+2}),
$$

and since `2^(e+2)` divides `condN e q d` by `two_pow_dvd_condN`, D2 gives

$$
\operatorname{cycQ}(2^{e+2}) \le \operatorname{cycQ}(\operatorname{condN} e q d).
$$

Thus this third component is also contained in the target.

Finally, these three containments are combined by applying the supremum-elimination rule twice: first to combine the two quadratic components into the biquadratic field, and then to combine that biquadratic field with the real cyclotomic component. This yields the stated inclusion.
