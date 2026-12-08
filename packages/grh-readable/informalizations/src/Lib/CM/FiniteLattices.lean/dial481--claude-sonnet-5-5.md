---
module: "src/Lib/CM/FiniteLattices.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e66edfcc2529ea08b38b2c4324885916a8fbf2c8f25149a7fdfed45c542dd741", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 5, "verified": 4, "wrong": 0}
---

# Setting

- The module opens the namespaces `NumberField`, `PeriodPair`, `ComplexConjugate` and `nonZeroDivisors`. The last gives the notation `𝓞 K⁰` for non-zero-divisors. `conj` denotes complex conjugation. Everything lives in the namespace `New`, and most results sit in `New.CMLattice`.
- Nothing in the module is marked noncomputable, and every declaration is a theorem. `CMLattice d` is a structure in `Type`, not in a general universe.
- In the `CMLattice` namespace, the ambient variables are `d : ℕ` and `C D : CMLattice d`, all implicit.
- After D2, the instance `[PrimeSevenModEight d]` is added. It says $d$ is a prime with $d\equiv 7 \pmod 8$. It is in force for D3 through D9.
- For D9 the variable $d$ is made explicit.
- Notation from the reference material:
  - $C.\Lambda$ is the lattice of $C$.
  - $C.t$ is its 2‑torsion point.
  - $C.\theta$ is its normalised theta function.
  - $C.\text{area}$ is its area.
  - `latticeModule` is the lattice viewed as an $\mathcal O_K$‑submodule of $\mathbb C$.
  - `sumInvPow` is the lattice sum $\sum_{l}(l-w)^{-n}$, written with `L.sumInvPow w n`.

## D1. `New.sumInvPow_four_of_mul_mem_iff`

**Statement.** Let $L, L'$ be period pairs. Let $c,y,z\in\mathbb C$ be implicit, with $c\ne0$. Assume:
- (hL') for all $x$, $c x\in L'.\text{lattice}\iff x\in L.\text{lattice}$;
- (hz) $c y - z\in L'.\text{lattice}$.

Then
$$L'.\text{sumInvPow}\ z\ 4 = \frac{L.\text{sumInvPow}\ y\ 4}{c^4}.$$

**Proof.**
1. For a period pair $M$ and $w\in\mathbb C$, let $\text{term}_{M,w}$ be the function equal to $(l-w)^{-4}$ on $M.\text{lattice}$ and $0$ elsewhere.
2. By `PeriodPair.hasSum_sumInvPow` (exponent $4$), the lattice sum converges. Converting the subtype sum to an indicator sum gives $\text{term}_{M,w}$ summing to $M.\text{sumInvPow}\ w\ 4$. Translating by $w$ gives: $x\mapsto \text{term}_{M,w}(w+x)$ has sum $M.\text{sumInvPow}\ w\ 4$.
3. For every $x$, $z+cx\in L'.\text{lattice}\iff y+x\in L.\text{lattice}$. This follows from (hL'), (hz) and cancellation in the lattice. Hence $\text{term}_{L',z}(z+cx)=\text{term}_{L,y}(y+x)/c^4$, checked by cases on membership.
4. Re‑indexing the sum for $L'$ by the bijection $x\mapsto cx$ (valid since $c\neq0$) gives that $x\mapsto\text{term}_{L',z}(z+cx)$ has sum $L'.\text{sumInvPow}\ z\ 4$.
5. By step 3, the same function also has sum $L.\text{sumInvPow}\ y\ 4/c^4$. Uniqueness of sums finishes the proof.

## D2. `New.CMLattice.six_mul_sumInvPow_t`

**Statement.** For $C:\text{CMLattice}\ d$ (explicit; no primality assumption needed),
$$6\cdot C.\text{sumInvPow}\ C.t\ 4 = 2.$$

**Proof.**
1. Rewrite backwards with `PeriodPair.deriv_derivWeierstrassP_eq_sumInvPow`, using `t_notMem`. This gives $6\,\text{sumInvPow}=\wp''(t)$.
2. By `New.deriv_derivWeierstrassP`, $\wp''(t)=6\wp(t)^2-g_2/2$.
3. Substitute the structure field `g₂_eq`: $g_2=12\wp(t)^2-4$. Then $6\wp(t)^2-(12\wp(t)^2-4)/2=2$ by ring arithmetic.

## D3. `New.CMLattice.mul_t_sub_t_mem`

**Statement.** Let $C,D$ be implicit and $c\in\mathbb C$ implicit. Assume (h_mem) for all $x$, $c x\in D.\Lambda\iff x\in C.\Lambda$. Then $c\,C.t - D.t\in D.\Lambda$.

**Proof.**
1. First, $cC.t+cC.t\in D.\Lambda$. This uses `two_t_mem` of $C$ and (h_mem).
2. Claim: if $a=\omega$ or $a=\bar\omega$ with $\omega=$ `quadGen d`, and $aC.t\notin C.\Lambda$, then $a(cC.t-D.t)\in D.\Lambda$.
   - Apply `mul_mem_or_mul_sub_t_mem` for $D$ with $x=cC.t$. The hypothesis $x+x\in D.\Lambda$ is step 1.
   - The alternative $a\cdot cC.t\in D.\Lambda$ is excluded. By (h_mem) it would give $aC.t\in C.\Lambda$.
3. The structure field `quadGen_mul_t_notMem` of $C$ gives $\omega C.t\notin C.\Lambda$ and $\bar\omega C.t\notin C.\Lambda$. The claim therefore applies to both $a=\omega$ and $a=\bar\omega$.
4. Adding the two memberships gives $(\omega+\bar\omega)(cC.t-D.t)\in D.\Lambda$. By `New.conj_quadGen`, $\omega+\bar\omega=1$, so the result follows.

## D4. `New.CMLattice.pow_four_eq_one_of_mul_mem_iff`

**Statement.** Let $c\ne0$ with (h_mem) $\forall x,\ cx\in D.\Lambda\iff x\in C.\Lambda$. Then $c^4=1$.

**Proof.**
1. D1, with $L=C$, $L'=D$, $y=C.t$, $z=D.t$, and hypothesis D3, gives $D.\text{sumInvPow}\ D.t\ 4=C.\text{sumInvPow}\ C.t\ 4/c^4$. Clear the denominator, using $c^4\ne0$.
2. D2 gives $6S_C=2$ and $6S_D=2$, where $S_C=C.\text{sumInvPow}\ C.t\ 4$ and $S_D=D.\text{sumInvPow}\ D.t\ 4$.
3. A linear combination of these relations yields $c^4=1$. The combination used is $3\times$(step 1) $+\tfrac12\,(6S_C-2) - \tfrac{c^4}{2}\,(6S_D-2)$.

## D5. `New.CMLattice.IsInClass.exists_pow_four_eq_one_and_eq_scaledIdeal_mul`

**Statement.** Let $\mathcal C$ be a class in $\text{ClassGroup}(\mathcal O_{K})$, with $K=$ `QuadField d`. Assume $C.\text{IsInClass}\ \mathcal C$ and $D.\text{IsInClass}\ \mathcal C$. Then there is a unit $c\in\mathbb C^\times$ with $c^4=1$ and
$$C.\text{latticeModule}=\text{scaledIdeal}_d(c,1)\cdot D.\text{latticeModule}.$$

**Proof.**
1. Apply `IsInClass.exists_eq_scaledIdeal_mul` with $\mathfrak b=1$. The hypothesis that $D$ lies in class $[1]\cdot\mathcal C$ is $\mathcal C$ itself, since `map_one` and `one_mul` apply. This yields $c$ with the displayed module identity.
2. From $D.\text{IsInClass}\ \mathcal C$, write $D.\text{latticeModule}=\text{scaledIdeal}_d(v,\mathfrak a)$.
3. Show $cx\in C.\Lambda\iff x\in D.\Lambda$ for all $x$.
   - Using the module identity, rewrite $C.\text{latticeModule}$ as $\text{scaledIdeal}(c,1)\cdot\text{scaledIdeal}(v,\mathfrak a)=\text{scaledIdeal}(cv,\mathfrak a)$.
   - Then use `mem_scaledIdeal` and cancellation of the unit $c$.
4. By D4 (with the roles of $C,D$ swapped; $c\ne0$), $c^4=1$ in $\mathbb C$. Hence it holds in the unit group.

## D6. `New.CMLattice.finite_range_latticeModule`

**Statement.** The set $\{C.\text{latticeModule}: C:\text{CMLattice}\ d\}$, a set of $\mathcal O_K$‑submodules of $\mathbb C$, is finite.

**Proof.**
1. Get some CM lattice $C_0$ from `QuadField.exists_cmLattice_latticeModule_eq_scaledIdeal` with the ideal $1$.
2. From `exists_forall_isInClass`, get a family $B$ indexed by the class group with $(B\,\mathcal C).\text{IsInClass}\ \mathcal C$ for all $\mathcal C$.
3. The set $\{c\in\mathbb C^\times: c^4=1\}$ is finite, since the group of 4th roots of unity is finite.
4. Define $\text{multiple}(c,\mathcal C)=\text{scaledIdeal}_d(c,1)\cdot(B\,\mathcal C).\text{latticeModule}$. The image of the finite set (roots)×(class group) under `multiple` is finite.
5. Every $C.\text{latticeModule}$ lies in this image.
   - By `exists_latticeModule_eq_scaledIdeal`, write $C.\text{latticeModule}=\text{scaledIdeal}(u,\mathfrak b)$. So $C$ is in the class of $\mathfrak b$.
   - Apply D5 to $C$ and $B(\text{class of }\mathfrak b)$. This gives $c$ with $c^4=1$ and $C.\text{latticeModule}=\text{multiple}(c,[\mathfrak b])$.

## D7. `New.CMLattice.area_eq_of_latticeModule_eq`

**Statement.** If $C.\text{latticeModule}=D.\text{latticeModule}$, then $C.\text{area}=D.\text{area}$.

**Proof.** Write $D.\text{latticeModule}=\text{scaledIdeal}\ x$ by `exists_latticeModule_eq_scaledIdeal`. Then `QuadField.area_eq_of_eq_scaledIdeal` applies to both $D$ and $C$, the latter with the hypothesis transported along $h$. Both areas equal $\|x_1\|^2\,N(x_2)\sqrt d/2$, so they agree.

## D8. `New.CMLattice.theta_eq_of_latticeModule_eq`

**Statement.** If $C.\text{latticeModule}=D.\text{latticeModule}$, then $C.\theta=D.\theta$.

**Proof.**
1. Build an isogeny $C.\text{IsIsogeny}\ D.\text{periodPair}\ 1\ 1$. Multiplication by $1$ maps $C.\Lambda$ into $D.\Lambda$ because the modules are equal. The area condition $1\cdot\bar1\cdot C.\text{area}=1\cdot D.\text{area}$ follows from D7.
2. By `comp_mul_mem_sections` applied to `D.theta_mem`, the function $z\mapsto D.\theta(1\cdot z)$ lies in $C.\text{sections}(1\cdot1)$. So $D.\theta\in C.\text{sections}\ 1$.
3. $C.\theta\neq0$, since $C.\theta(0)=1$.
4. By `finrank_thetaSpace_nsmul`, $C.\text{sections}\ 1$ has dimension $1$. Since it contains the nonzero element $C.\theta$ (`C.theta_mem`), it equals $\mathbb C\cdot C.\theta$.
5. So $D.\theta=c\cdot C.\theta$ for some $c\in\mathbb C$. Evaluating at $0$ with `theta_zero` gives $c=1$.

## D9. `New.CMLattice.exists_norm_twistedTranslate_theta_le`

**Statement.** Here $d$ is explicit and `[PrimeSevenModEight d]` holds. There is a real $M$ such that for all $C:\text{CMLattice}\ d$ and all $u\in\mathbb C$,
$$\|C.\text{twistedTranslate}\ 1\ u\ C.\theta\ (0)\|\le M.$$

**Proof.**
1. Let $\text{values}(C)=\{\|C.\text{twistedTranslate}\ 1\ u\ C.\theta\ 0\|: u\in\mathbb C\}$. It is compact by `IsAppellHumbert.isCompact_range_norm_thetaShift` applied to `C.theta_mem`.
2. If $C.\text{latticeModule}=D.\text{latticeModule}$, then $\text{values}(C)=\text{values}(D)$. Unfold `thetaShift_apply` and `hermitianForm_apply`. The formula depends only on $\theta$ and the area, which agree by D8 and D7.
3. The set of lattice modules is finite by D6. Choose a representative CM lattice $B(x)$ for each such module $x$.
4. A finite union of compact sets is compact, hence bounded above. So $\bigcup_x\text{values}(B(x))$ has an upper bound $M$.
5. For an arbitrary $C$, take $x=C.\text{latticeModule}$. By step 2, $\text{values}(C)=\text{values}(B(x))$. Every value for $C$ is therefore at most $M$.
