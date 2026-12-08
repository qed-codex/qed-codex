---
module: "src/Lib/CM/Integrality/IsogenyIntegrality.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2505e691dfc8a31e3c9d1a35fbf71a728dc6942a2563e69dd1cb46e2391853b5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

All declarations lie in the namespace `New.CMLattice`, with `PowerSeries` and `ComplexConjugate` opened. The latter gives the notation $\overline{z}$ (`conj`) for complex conjugation.

The module declares these variables once for all declarations:
- $d\in\mathbb N$, with the instance assumption `PrimeSevenModEight d` ($d$ is a prime with $d\equiv 7 \pmod 8$).
- An explicit `C : CMLattice d`.
- $p\in\mathbb N$ with `Fact p.Prime` and an instance `PadicPlace p`. The latter supplies a ring homomorphism $\iota_p:\mathbb C\to\mathbb C_p$, written `ιₚ`.

Notation used below:
- $\mathrm{taylorVia}\ \iota_p\ f$ is the Taylor series of $f$ at $0$ with $\iota_p$ applied to its coefficients. It lies in $\mathbb C_p[[X]]$.
- `rescale a` is the ring endomorphism of $\mathbb C_p[[X]]$ sending $X$ to $aX$. In particular $f\mapsto f(aX)$ on coefficients.
- $\mathfrak o[[y]]$ denotes `C.integralSeriesRing`, the subring of $\mathbb C_p[[X]]$ of integral power series in the Taylor series of $y=$ `C.translatedY`.

Nothing here is a definition, so the noncomputable question does not arise. No universe constraints are needed: all types are in `Type`, and $\mathbb C_p$ is a concrete type. In every lemma, $p$ is determined by the data via the instance and is implicit. The hypotheses mentioning $C'$ fix $p$ through the explicit annotation `(p := p)`.

---

## D1. `New.CMLattice.exists_rescale_eq_theta_pow_mul`

**Statement.** Let $C'$ be a `CMLattice d`, $a\in\mathbb C$, $N,n\in\mathbb N$ and $G:\mathbb C\to\mathbb C$, all implicit. Assume:
1. `h_isog`: $C$.`IsIsogeny` $C'.$`periodPair` $a$ $N$, i.e. $a\Lambda\subseteq\Lambda'$ and $a\bar a\,\mathrm{area}(\Lambda)=N\,\mathrm{area}(\Lambda')$.
2. `hG_mem`: $G\in C'.\mathrm{sections}\ n$.
3. `hG_int`: $C'$.`HasIntegralValues` $n$ $G$ (at the place $p$).

Then there exists $u\in C.\mathfrak o[[y]]$ such that
$$\mathrm{rescale}(\iota_p a)\big(\mathrm{taylorVia}\ \iota_p\ G\big)=\big(\mathrm{taylorVia}\ \iota_p\ C.\theta^{\,N}\big)^{n}\cdot u .$$

**Proof.**
1. Put $G_a(z)=G(az)$. By `HasIntegralValues.comp_isogeny` applied to `h_isog` and `hG_int`, $C$ has integral values of degree $n N$ for $G_a$.
2. By `comp_mul_mem_sections`, $G_a\in C.\mathrm{sections}(nN)$.
3. Apply `exists_taylorVia_eq_theta_pow_mul` to $G_a$ with these two facts. This gives $u\in C.\mathfrak o[[y]]$ with $\mathrm{taylorVia}\,\iota_p\,G_a=(\mathrm{taylorVia}\,\iota_p\,C.\theta)^{nN}u$.
4. Rewrite the left side using `taylorAtZero_comp_mul` and `rescale_map`: $\mathrm{taylorAtZero}(G(a\,\cdot))=\mathrm{rescale}(a)(\mathrm{taylorAtZero}\,G)$, and rescaling commutes with mapping coefficients by $\iota_p$.
5. Rewrite the right side with `pow_mul'`, turning $T^{nN}$ into $(T^N)^n$.

---

## D2. `New.CMLattice.exists_rescale_theta_eq_theta_pow_mul`

**Statement.** Let $C'$, $a$, $N$ be implicit and assume `h_isog`: $C$.`IsIsogeny` $C'.$`periodPair` $a$ $N$. Then there exists $v\in C.\mathfrak o[[y]]$ with
$$\mathrm{rescale}(\iota_p a)\big(\mathrm{taylorVia}\ \iota_p\ C'.\theta\big)=\mathrm{taylorVia}\ \iota_p\ C.\theta^{\,N}\cdot v.$$

**Proof.** Apply D1 (`exists_rescale_eq_theta_pow_mul`) with $G=C'.\theta$ and $n=1$. The hypotheses are `C'.theta_mem` ($\theta\in C'.\mathrm{sections}\ 1$) and `C'.hasIntegralValues_theta`. Then simplify the exponent $(\cdot)^1$ with `pow_one`.

---

## D3. `New.CMLattice.rescale_translatedY_mem_integralSeriesRing`

**Statement.** Let $C'$, $a$, $N$ be implicit and assume `h_isog`: $C$.`IsIsogeny` $C'.$`periodPair` $a$ $N$. Then
$$\mathrm{rescale}(\iota_p a)\big(\mathrm{taylorVia}\ \iota_p\ C'.\mathrm{translatedY}\big)\in C.\mathfrak o[[y]].$$

**Proof.** Write $G'=C'.\mathrm{translatedYThetaCube}$, $T_\theta=\mathrm{taylorVia}\ \iota_p\ C.\theta$, $y'=\mathrm{taylorVia}\ \iota_p\ C'.\mathrm{translatedY}$ and $\sigma_a=\mathrm{rescale}(\iota_p a)$.

1. **Membership.** $G'\in C'.\mathrm{sections}\ 3$. This is `monomialSection_mem` for the exponent triple $(0,0,1)$, after unfolding `monomialSection` and `monomialDeg` and simplifying: the monomial is $G'$ and its degree is $3$.
2. **Theta.** D2 gives $R_1\in C.\mathfrak o[[y]]$ with $\sigma_a(\mathrm{taylorVia}\ \iota_p\ C'.\theta)=T_\theta^N R_1$.
3. **Cube.** D1 with $G=G'$, $n=3$, using step 1 and `hasIntegralValues_translatedYThetaCube`, gives $R_3\in C.\mathfrak o[[y]]$ with $\sigma_a(\mathrm{taylorVia}\ \iota_p\ G')=(T_\theta^N)^3R_3$.
4. **Factorisation.** $\mathrm{taylorVia}\ \iota_p\ G'=y'\cdot(\mathrm{taylorVia}\ \iota_p\ C'.\theta)^3$. This uses `taylorAtZero_congr`: off $t+\Lambda'$ the two functions agree by `translatedYThetaCube_eq_translatedY_mul_theta_cube`. It also uses multiplicativity and power-compatibility of the Taylor series (`taylorAtZero_mul`, `taylorAtZero_pow`), whose analyticity side conditions are discharged automatically.
5. **Unit.** The constant coefficient of $\mathrm{taylorVia}\ \iota_p\ D.\theta$ is $1$ for every $D$, by `constantCoeff_taylorVia` and `theta_zero`. From step 2 and `constantCoeff_rescale`, $\mathrm{constantCoeff}\,R_1=1$.
6. **Inverse.** By `IsSeriesGenerator.exists_mul_eq_one`, applied to `C.isSeriesGenerator_translatedY` with $\|{\rm constantCoeff}\,R_1\|=1$, there is $S\in C.\mathfrak o[[y]]$ with $R_1S=1$.
7. **Cancellation.** $T_\theta^N$ is a power of a series with constant coefficient $1$, hence nonzero. Rewrite step 3 using steps 4 and 2 to obtain $(T_\theta^N)^3\,\sigma_a(y')R_1^3=(T_\theta^N)^3R_3$. Cancelling gives $\sigma_a(y')R_1^3=R_3$.
8. **Conclusion.** $\sigma_a(y')=\sigma_a(y')(R_1S)^3=R_3S^3$. This lies in $C.\mathfrak o[[y]]$ because the ring is closed under products and powers, and $R_3,S\in C.\mathfrak o[[y]]$.

---

## D4. `New.CMLattice.rescale_translatedY_mem_and_rescale_theta_eq`

**Statement.** Under the same implicit $C',a,N$ and hypothesis `h_isog`: $C$.`IsIsogeny` $C'.$`periodPair` $a$ $N$, both of the following hold:
- $\mathrm{rescale}(\iota_p a)(\mathrm{taylorVia}\ \iota_p\ C'.\mathrm{translatedY})\in C.\mathfrak o[[y]]$.
- There exists $v\in C.\mathfrak o[[y]]$ with $\mathrm{rescale}(\iota_p a)(\mathrm{taylorVia}\ \iota_p\ C'.\theta)=\mathrm{taylorVia}\ \iota_p\ C.\theta^{N}\cdot v$.

**Proof.** This is the pair (D3, D2) applied to `h_isog`.

---

## D5. `New.CMLattice.norm_le_one_of_mapsTo_lattice`

**Statement.** Let $C'$ be a `CMLattice d` and $a\in\mathbb C$, both implicit. Assume `h_maps`: for all $x\in C.\Lambda$, $a x\in C'.\Lambda$. Then $\|\iota_p a\|\le 1$.

**Proof.**
1. By `exists_isIsogeny_of_mul_mem_lattice` applied to `h_maps`, there is $N$ with $C$.`IsIsogeny` $C'.$`periodPair` $a$ $N$.
2. By D3, $\mathrm{rescale}(\iota_p a)(\mathrm{taylorVia}\ \iota_p\ C'.\mathrm{translatedY})\in C.\mathfrak o[[y]]$.
3. By `IsSeriesGenerator.norm_coeff_one_le_one`, applied to `C.isSeriesGenerator_translatedY`, its linear coefficient has norm $\le 1$.
4. Compute that coefficient. By `coeff_rescale`, it is $(\iota_p a)^1$ times the linear coefficient of $\mathrm{taylorVia}\ \iota_p\ C'.\mathrm{translatedY}$. That linear coefficient is $1$ by `C'.isSeriesGenerator_translatedY.coeff_one`. So the coefficient equals $\iota_p a$, which gives $\|\iota_p a\|\le1$.

---

## D6. `New.CMLattice.exists_rescale_twistedTranslate_eq_theta_pow_mul`

**Statement.** Let $\delta,v\in\mathbb C$ and $N\in\mathbb N$, all implicit. Assume:
1. `h_isog`: $C$.`IsIsogeny` $C.$`periodPair` $\bar\delta$ $N$.
2. `hδ₀`: $\delta\ne0$.
3. `hv`: $\delta v\in C.\Lambda$.

Then there exists $R\in C.\mathfrak o[[y]]$ with
$$\mathrm{rescale}(\iota_p\bar\delta)\big(\mathrm{taylorVia}\ \iota_p\ (C.\mathrm{twistedTranslate}\ 1\ v\ C.\theta)\big)=\mathrm{taylorVia}\ \iota_p\ C.\theta^{N}\cdot R.$$

**Proof.**
1. Unfold `h_isog`: $\bar\delta\Lambda\subseteq\Lambda$ and $\bar\delta\,\overline{\bar\delta}\,\mathrm{area}=N\,\mathrm{area}$.
2. **Norm identity.** Since $\mathrm{area}(C)>0$ (`area_pos`), it is nonzero as a complex number. Cancelling it and using $\overline{\bar\delta}=\delta$ gives $\bar\delta\delta=N$.
3. **Torsion.** $N\ne0$: otherwise $\bar\delta\delta=0$, contradicting $\delta\ne0$. Then $N v=\bar\delta(\delta v)\in C.\Lambda$, using the lattice-mapping property applied to $\delta v$ and the identity of step 2. Hence $v$ is `IsTorsion`.
4. **Integrality.** By `HasIntegralValues.translate`, using `hasIntegralValues_theta` and the torsion property of $v$, $C.\mathrm{twistedTranslate}\ 1\ v\ C.\theta$ has integral values of degree $1$. Then `HasIntegralValues.comp_isogeny` with `h_isog` shows that $z\mapsto C.\mathrm{twistedTranslate}\ 1\ v\ C.\theta(\bar\delta z)$ has integral values of degree $N$. The degree $1\cdot N$ is simplified to $N$.
5. **Membership.** By `twistedTranslate_comp_mem` with `h_isog` and `hv`, this same function lies in $C.\mathrm{sections}\ N$.
6. **Conclusion.** Apply `exists_taylorVia_eq_theta_pow_mul` to this function, with the membership from step 5 and the integrality from step 4. This gives $R\in C.\mathfrak o[[y]]$ with its Taylor series equal to $T_\theta^{N}R$. Rewrite the left side with `taylorAtZero_comp_mul` and `rescale_map` into the stated rescaled form.
