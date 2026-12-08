---
module: "src/Formalism/LocalRingCardinality/HostCls.lean"
declarations: ["Formalism.BasicNotions.primeClass_eq_ramified_iff", "Formalism.BasicNotions.primeClass_eq_ramQ_iff", "Formalism.BasicNotions.primeClass_eq_ramD_iff", "Formalism.BasicNotions.primeClass_eq_splitK_iff", "Formalism.BasicNotions.primeClass_eq_signal_iff", "Formalism.BasicNotions.primeClass_eq_inert_iff", "Formalism.BasicNotions.primeClass_two", "Formalism.BasicNotions.primeClass_q", "Formalism.BasicNotions.primeClass_d", "Formalism.BasicNotions.dvd_condN_iff_primeClass", "Formalism.BasicNotions.not_dvd_condN_iff_primeClass", "Formalism.BasicNotions.not_dvd_of_splitK", "Formalism.BasicNotions.not_dvd_of_signal", "Formalism.BasicNotions.not_dvd_conductor_of_inert", "Formalism.BasicNotions.jacobi_d_eq_one_or", "Formalism.BasicNotions.primeClass_eq_splitK_iff'", "Formalism.BasicNotions.primeClass_eq_signal_iff'", "Formalism.BasicNotions.primeClass_eq_inert_iff_symbols", "Formalism.BasicNotions.Ranks.n_eq_ord", "Formalism.BasicNotions.Ranks.f_eq_ord", "Formalism.BasicNotions.Ranks.n_pos'", "Formalism.BasicNotions.Ranks.two_pow_le_n", "Formalism.BasicNotions.Ranks.baseRank_le_rank", "Formalism.BasicNotions.Host.four_le_two_pow", "Formalism.BasicNotions.Host.four_le_n'", "Formalism.BasicNotions.Host.psAt_prime", "Formalism.BasicNotions.Host.MuCond.even_im_hermitian_sub", "Formalism.BasicNotions.Host.finrank_E'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cb27ac6f744041f30536572042c6ca039cb8b4d76f0d88b9dc95d5832db89763", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 28, "undecided": 0, "verified": 28, "wrong": 0}
---

# Setting

This module is contained in the namespace `Formalism.BasicNotions` and opens `NumberField`, `Formalism.FrobeniusOrbits`, and `Formalism.HC`. It introduces no new definitions, structures, classes, or instances; all listed declarations are theorems. Consequently there is no new computability status to record, although some reference objects used in the statements, such as `primeClass`, are noncomputable.

The first block works with an implicit `φ : Formalism.HC.Frame`, an explicit `H : Formalism.HC.HostRaw φ`, and an implicit `p : ℕ`. After D11, the parameter `H` is made implicit for D12–D18. The `Ranks` block has an explicit parameter `R : Formalism.BasicNotions.Ranks`. The `Host` block has implicit `R : Formalism.BasicNotions.Ranks` and explicit `H : Formalism.BasicNotions.Host R`, except D27 where `H` is implicit. D27 also quantifies over an implicit type `ι : Type` with a `Fintype ι` instance, implicit functions `g : ι → R.GG` and `e : ι → ℚ`.

The types `Formalism.HC.Frame`, `Formalism.BasicNotions.Ranks`, and `Formalism.BasicNotions.PrimeClass` lie in `Type`. The structures `Formalism.HC.HostRaw φ` and `Formalism.BasicNotions.Host R` lie in `Type 1`. The type `ι` in D27 is a term of `Type`, not a universe-polymorphic variable.

The notation `H.condN`, `H.small`, and `H.psAt` is the reference notation attached to `HostRaw`; the module only states theorems about these objects.

---

## D1. `Formalism.BasicNotions.primeClass_eq_ramified_iff`

For an implicit frame `φ`, an explicit `H : HostRaw φ`, and an implicit `p : ℕ`, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{ram2}
\quad\Longleftrightarrow\quad
p\in H.\mathrm{small}.
$$

There are no additional hypotheses.

Proof: unfold the defining case split of `primeClass`. If the first condition holds, the value is `ram2`; if it fails, the value is not `ram2`. The remaining cases are handled by splitting on all the subsequent conditions.

---

## D2. `Formalism.BasicNotions.primeClass_eq_ramQ_iff`

With the same implicit/explicit parameters as D1, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{ramQ}
\quad\Longleftrightarrow\quad
p=H.q.
$$

There are no additional hypotheses.

Proof: one first uses an internal auxiliary fact that if $p\in H.\mathrm{small}$, then $p\neq H.q$ and $p\neq H.d$. This follows from $H.QS\_coprime$ and membership in the prime factors of `H.QS`: if $p=H.q$ or $p=H.d$, then that prime would divide both `H.QS` and `H.q * H.d`, contradicting coprimality. Then one unfolds the case split for `primeClass` and checks that the `ramQ` branch is exactly the branch $p=H.q$.

---

## D3. `Formalism.BasicNotions.primeClass_eq_ramD_iff`

With the same implicit/explicit parameters as D1, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{ramD}
\quad\Longleftrightarrow\quad
p=H.d.
$$

There are no additional hypotheses.

Proof: again use the auxiliary fact that membership in `H.small` excludes both $H.q$ and $H.d$. Also use that $H.q\neq H.d$, derived from the prime and congruence conditions in `HostHyp` (in particular $q\%8=3$ and $d\%16=7$). Unfolding the defining case split then identifies the `ramD` branch exactly with $p=H.d$.

---

## D4. `Formalism.BasicNotions.primeClass_eq_splitK_iff`

With the same implicit/explicit parameters as D1, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{splitK}
$$

if and only if all of the following hold:

$$
p\notin H.\mathrm{small},\qquad
p\neq H.q,\qquad
p\neq H.d,\qquad
\operatorname{jacobiSym}(-(H.d),p)=1.
$$

There are no additional hypotheses.

Proof: unfold the definition of `primeClass` and split on its successive conditions. The `splitK` branch is precisely reached after the first three exceptional cases fail and the Jacobi symbol equals $1$.

---

## D5. `Formalism.BasicNotions.primeClass_eq_signal_iff`

With the same implicit/explicit parameters as D1, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{signal}
$$

if and only if

$$
p\notin H.\mathrm{small},\quad
p\neq H.q,\quad
p\neq H.d,\quad
\operatorname{jacobiSym}(-(H.d),p)\neq 1,\quad
H.\mathrm{psAt}(p)=1.
$$

There are no additional hypotheses.

Proof: unfold `primeClass` and split on its defining conditions. The `signal` branch is reached after the first three exceptional cases and the Jacobi-symbol branch fail, and exactly when `H.psAt p = 1`.

---

## D6. `Formalism.BasicNotions.primeClass_eq_inert_iff`

With the same implicit/explicit parameters as D1, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{inertClass}
$$

if and only if

$$
p\notin H.\mathrm{small},\quad
p\neq H.q,\quad
p\neq H.d,\quad
\operatorname{jacobiSym}(-(H.d),p)\neq 1,\quad
H.\mathrm{psAt}(p)\neq 1.
$$

There are no additional hypotheses.

Proof: unfold `primeClass` and split on its defining conditions. The final `inertClass` branch is exactly the case in which all previous exceptional branches fail.

---

## D7. `Formalism.BasicNotions.primeClass_two`

For an implicit frame `φ` and explicit `H : HostRaw φ`,

$$
\operatorname{primeClass}(H,2)=\mathrm{ram2}.
$$

Proof: apply D1 and prove $2\in H.\mathrm{small}$. Since `H.small` is the set of prime factors of `H.QS`, it suffices to show that $2$ is prime, divides `H.QS`, and `H.QS ≠ 0`. The divisibility $2\mid H.QS$ follows from `H.tower_dvd`, which gives $2^{e+2}\mid H.QS$, using that the exponent is positive. Positivity/nonzeroness of `H.QS` is `H.QS_pos`.

---

## D8. `Formalism.BasicNotions.primeClass_q`

For an implicit frame `φ` and explicit `H : HostRaw φ`,

$$
\operatorname{primeClass}(H,H.q)=\mathrm{ramQ}.
$$

Proof: apply D2 to the equality $H.q=H.q$.

---

## D9. `Formalism.BasicNotions.primeClass_d`

For an implicit frame `φ` and explicit `H : HostRaw φ`,

$$
\operatorname{primeClass}(H,H.d)=\mathrm{ramD}.
$$

Proof: apply D3 to the equality $H.d=H.d$.

---

## D10. `Formalism.BasicNotions.dvd_condN_iff_primeClass`

For an implicit frame `φ`, explicit `H : HostRaw φ`, implicit `p : ℕ`, and explicit hypothesis `hp : p.Prime`, the theorem states

$$
p\mid H.\mathrm{condN}
\quad\Longleftrightarrow\quad
\operatorname{primeClass}(H,p)=\mathrm{ram2}
\ \lor\ 
\operatorname{primeClass}(H,p)=\mathrm{ramQ}
\ \lor\ 
\operatorname{primeClass}(H,p)=\mathrm{ramD}.
$$

Proof: use `H.hyp` to obtain that $H.q$ and $H.d$ are prime, and use `H.QS_pos` for nonzeroness of `H.QS`. Since $H.\mathrm{condN}=H.QS\cdot H.q\cdot H.d$, the prime $p$ divides `H.condN` exactly when $p$ is in the prime factors of `H.QS`, or $p=H.q$, or $p=H.d$. This uses the prime-divisibility facts for products and `Nat.prime_dvd_prime_iff_eq`. Combining this with D1, D2, and D3 gives the stated equivalence.

---

## D11. `Formalism.BasicNotions.not_dvd_condN_iff_primeClass`

For an implicit frame `φ`, explicit `H : HostRaw φ`, implicit `p : ℕ`, and explicit hypothesis `hp : p.Prime`, the theorem states

$$
\neg\, p\mid H.\mathrm{condN}
\quad\Longleftrightarrow\quad
\operatorname{primeClass}(H,p)=\mathrm{splitK}
\ \lor\ 
\operatorname{primeClass}(H,p)=\mathrm{signal}
\ \lor\ 
\operatorname{primeClass}(H,p)=\mathrm{inertClass}.
$$

Proof: rewrite the divisibility condition using D10, then unfold the definition of `primeClass` and split on its cases. The negation of the three ramified cases is exactly the disjunction of the three remaining cases.

---

## D12. `Formalism.BasicNotions.not_dvd_of_splitK`

For implicit `φ`, `H`, and `p`, with explicit hypotheses

$$
hp : p.\mathrm{Prime},\qquad h : \operatorname{primeClass}(H,p)=\mathrm{splitK},
$$

the theorem concludes

$$
\neg\, p\mid H.\mathrm{condN}.
$$

Proof: apply D11 to `hp`, then choose the first disjunct `splitK` using `h`.

---

## D13. `Formalism.BasicNotions.not_dvd_of_signal`

For implicit `φ`, `H`, and `p`, with explicit hypotheses

$$
hp : p.\mathrm{Prime},\qquad h : \operatorname{primeClass}(H,p)=\mathrm{signal},
$$

the theorem concludes

$$
\neg\, p\mid H.\mathrm{condN}.
$$

Proof: apply D11 to `hp`, then choose the second disjunct `signal` using `h`.

---

## D14. `Formalism.BasicNotions.not_dvd_conductor_of_inert`

For implicit `φ`, `H`, and `p`, with explicit hypotheses

$$
hp : p.\mathrm{Prime},\qquad h : \operatorname{primeClass}(H,p)=\mathrm{inertClass},
$$

the theorem concludes

$$
\neg\, p\mid H.\mathrm{condN}.
$$

Proof: apply D11 to `hp`, then choose the third disjunct `inertClass` using `h`.

---

## D15. `Formalism.BasicNotions.jacobi_d_eq_one_or`

For implicit `φ` and `H`, implicit `p : ℕ`, and explicit hypotheses

$$
hp : p.\mathrm{Prime},\qquad hd : p\neq H.d,
$$

the theorem states

$$
\operatorname{jacobiSym}(-(H.d),p)=1
\quad\lor\quad
\operatorname{jacobiSym}(-(H.d),p)=-1.
$$

Proof: `H.hyp` gives that $H.d$ is prime. Since $p$ is prime and $p\neq H.d$, $p$ and $H.d$ are coprime, so the relevant Jacobi symbol is defined as a unit sign. Apply the reference result `jacobiSym.eq_one_or_neg_one` to conclude that the value is either $1$ or $-1$.

---

## D16. `Formalism.BasicNotions.primeClass_eq_splitK_iff'`

For implicit `φ`, `H`, and `p`, with explicit hypothesis `hp : p.Prime`, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{splitK}
\quad\Longleftrightarrow\quad
\neg\, p\mid H.\mathrm{condN}
\ \land\
\operatorname{jacobiSym}(-(H.d),p)=1.
$$

Proof: start from D4. Use the internal auxiliary equivalence, valid for prime $p$,

$$
\neg\, p\mid H.\mathrm{condN}
\ \Longleftrightarrow\
p\notin H.\mathrm{small}\land p\neq H.q\land p\neq H.d.
$$

This auxiliary equivalence is obtained from D10 together with D1, D2, and D3. Substituting it into D4 and simplifying gives the stated form.

---

## D17. `Formalism.BasicNotions.primeClass_eq_signal_iff'`

For implicit `φ`, `H`, and `p`, with explicit hypothesis `hp : p.Prime`, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{signal}
\quad\Longleftrightarrow\quad
\neg\, p\mid H.\mathrm{condN}
\ \land\
\operatorname{jacobiSym}(-(H.d),p)=-1
\ \land\
H.\mathrm{psAt}(p)=1.
$$

Proof: start from D5. Replace the condition $p\notin H.\mathrm{small}\land p\neq H.q\land p\neq H.d$ by $\neg p\mid H.\mathrm{condN}$, using the same auxiliary equivalence as in D16. For prime $p$ with $p\neq H.d$, D15 gives that the Jacobi symbol is either $1$ or $-1$, so the condition “not equal to $1$” is equivalent to “equal to $-1$.” Rearranging yields the stated equivalence.

---

## D18. `Formalism.BasicNotions.primeClass_eq_inert_iff_symbols`

For implicit `φ`, `H`, and `p`, with explicit hypothesis `hp : p.Prime`, the theorem states

$$
\operatorname{primeClass}(H,p)=\mathrm{inertClass}
\quad\Longleftrightarrow\quad
\neg\, p\mid H.\mathrm{condN}
\ \land\
\operatorname{jacobiSym}(-(H.d),p)=-1
\ \land\
H.\mathrm{psAt}(p)=-1.
$$

Proof: start from D6. Again replace the conjunction $p\notin H.\mathrm{small}\land p\neq H.q\land p\neq H.d$ by $\neg p\mid H.\mathrm{condN}$, using the same auxiliary equivalence as in D16. As in D17, D15 converts “Jacobi symbol not equal to $1$” into “Jacobi symbol equal to $-1$” under the relevant non-equality. Finally use the internal fact that if $p$ is prime and $p\nmid H.\mathrm{condN}$, then $p$ is coprime to `H.condN`; in the definition of `H.psAt`, the value comes from an element of the unit group $\mathbb{Z}^\times$, hence is either $1$ or $-1$. Therefore `H.psAt p ≠ 1` is equivalent to `H.psAt p = -1`.

---

## D19. `Formalism.BasicNotions.Ranks.n_eq_ord`

For explicit `R : Ranks`,

$$
R.n=R.\mathrm{ord}.
$$

Proof: by definition, `R.n` is defined to be `R.ord`.

---

## D20. `Formalism.BasicNotions.Ranks.f_eq_ord`

For explicit `R : Ranks`,

$$
R.f=2\cdot R.\mathrm{ord}.
$$

Proof: by definition `R.f=2\cdot R.n`, and D19 gives `R.n=R.ord`.

---

## D21. `Formalism.BasicNotions.Ranks.n_pos'`

For explicit `R : Ranks`,

$$
0<R.n.
$$

Proof: it suffices to show $0<R.\mathrm{ord}$. The structure `Ranks` supplies $2\le R.m$ and $R.m\le R.f=2\cdot R.\mathrm{ord}$. Hence $2\le 2\cdot R.\mathrm{ord}$, so $R.\mathrm{ord}>0$. Since `R.n = R.ord`, the result follows.

---

## D22. `Formalism.BasicNotions.Ranks.two_pow_le_n`

For explicit `R : Ranks`,

$$
2^{R.e}\le R.n.
$$

Proof: use D21 to know $R.n>0$. The frame part of `R` gives

$$
2^{R.e}\mid R.\mathrm{ord}.
$$

Since `R.n=R.ord`, the divisibility becomes $2^{R.e}\mid R.n$. A positive divisor of a positive natural number is at most it, so $2^{R.e}\le R.n$.

---

## D23. `Formalism.BasicNotions.Ranks.baseRank_le_rank`

For explicit `R : Ranks`,

$$
R.n_0\le R.n.
$$

Proof: the frame part of `R` gives `R.toFrame.cyclic_order_le_exponent`, namely $R.n_0\le R.\mathrm{ord}$. Since `R.n=R.ord`, this is exactly $R.n_0\le R.n$.

---

## D24. `Formalism.BasicNotions.Host.four_le_two_pow`

For implicit `R : Ranks` and explicit `H : Host R`, the theorem states

$$
4\le 2^{R.e}.
$$

The parameter `H` is explicit even though it does not occur in the conclusion.

Proof: the host structure supplies `H.two_le_e : 2 ≤ R.e`. Since $4=2^2$, monotonicity of powers of $2$ gives $2^2\le 2^{R.e}$.

---

## D25. `Formalism.BasicNotions.Host.four_le_n'`

For implicit `R : Ranks` and explicit `H : Host R`, the theorem states

$$
4\le R.n.
$$

The parameter `H` is explicit even though it does not occur in the conclusion.

Proof: apply D24 to get $4\le 2^{R.e}$, and apply D22 to get $2^{R.e}\le R.n$. Transitivity gives $4\le R.n$.

---

## D26. `Formalism.BasicNotions.Host.psAt_prime`

For implicit `R : Ranks`, explicit `H : Host R`, implicit `p : ℕ`, and explicit hypotheses

$$
hp : p.\mathrm{Prime},\qquad h : \neg\, p\mid H.\mathrm{condN},
$$

the theorem states

$$
H.\mathrm{psAt}(p)
=
\operatorname{jacobiSym}(-(H.q),p).
$$

Proof: from `h` and primality of $p$, $p$ is coprime to `H.condN`. Use `H.hyp` to get that $H.q$ is prime and $H.q\%8=3$, hence $H.q\%4=3$. Since `2` divides `H.QS` via `H.tower_dvd`, if $p=2$ then $p$ would divide `H.condN`, contradicting `h`; thus $p\neq2$, and $p$ is odd. Also $H.q$ is odd.

Using the definition of `H.psAt` and the reference property `flPS` (the `PsQ` property of `HostRaw`), rewrite $H.\mathrm{psAt}(p)$ as

$$
\operatorname{jacobiSym}(p,H.q).
$$

The coprimality with `H.condN` permits reducing $p$ modulo `H.condN`; because $H.q$ divides `H.condN`, this reduces the first argument modulo $H.q$. Since $p$ is odd, $p\bmod 4$ is either $1$ or $3$. In the two cases, use the formulas for $\chi_4$, the multiplicativity/sign rule for the Jacobi symbol at negative arguments, and quadratic reciprocity for the relevant residue classes of $p$ and $H.q$ modulo $4$. This yields

$$
\operatorname{jacobiSym}(p,H.q)
=
\operatorname{jacobiSym}(-(H.q),p).
$$

---

## D27. `Formalism.BasicNotions.Host.MuCond.even_im_hermitian_sub`

Let `R : Ranks` and `H : Host R` be implicit. Let `ι : Type` be an implicit type with a `Fintype ι` instance. Let

$$
g:\iota\to R.GG,\qquad e:\iota\to\mathbb{Q}
$$

be implicit. The theorem has explicit hypotheses

$$
h : H.\mathrm{MuCond}(g,e),
$$

meaning that for every root of unity $\zeta$ in $H.E$,

$$
\prod_{\tau\in\iota} H.\mathrm{emb}(g(\tau))(\zeta)^{(e(\tau)).\mathrm{num}}=1,
$$

and

$$
he : \forall \tau:\iota,\ \exists z:\mathbb{Z},\ e(\tau)=z.
$$

It concludes

$$
\exists z:\mathbb{Z},\quad
\sum_{\tau\in\iota} e(\tau)=2z.
$$

Thus the sum of the integer-valued exponents $e(\tau)$ is even.

Proof: evaluate the `MuCond` hypothesis at the root of unity $\zeta=-1$. Each embedding $H.\mathrm{emb}(g(\tau))$ is a ring homomorphism, so it sends $-1$ to $-1$. Hence

$$
\prod_{\tau\in\iota} (-1)^{(e(\tau)).\mathrm{num}}=1
$$

in a characteristic-zero field. Use the internal lemma that if a finite product of powers of $-1$ equals $1$, then the sum of the integer exponents is even. Applying this to the exponents $(e(\tau)).\mathrm{num}$ gives an integer $w$ such that

$$
\sum_{\tau\in\iota} (e(\tau)).\mathrm{num}=2w.
$$

Because `he` says every $e(\tau)$ is an integer, the numerator $(e(\tau)).\mathrm{num}$ equals $e(\tau)$ as a rational number. Casting the integer equality to $\mathbb{Q}$ and replacing each numerator by $e(\tau)$ yields

$$
\sum_{\tau\in\iota} e(\tau)=2w.
$$

---

## D28. `Formalism.BasicNotions.Host.finrank_E'`

For implicit `R : Ranks` and explicit `H : Host R`,

$$
\operatorname{finrank}_{\mathbb{Q}}(H.E)=2\cdot R.f.
$$

Proof: the `HostDer` part of `H` gives the reference field `H.der.finrank_E`, namely

$$
\operatorname{finrank}_{\mathbb{Q}}(H.E)=4\cdot R.\mathrm{ord}.
$$

By definition, $R.f=2\cdot R.n=2\cdot R.\mathrm{ord}$. Therefore

$$
4\cdot R.\mathrm{ord}=2\cdot(2\cdot R.\mathrm{ord})=2\cdot R.f,
$$

which gives the stated equality.
