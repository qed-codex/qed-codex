---
module: "src/Lib/Analytic/ZeroSymmetry.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f520775a21c97d8eb03406b7b559dd043977fc1b47493a3adde15fd64c2c8f29", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 3, "wrong": 1}
---

# Setting

- The namespaces `Complex`, `DirichletCharacter`, `CharZero` and `Nat.Prime` are open.
- The module declares variables $N:\mathbb N$ (implicit), an instance `NeZero N`, and a Dirichlet character $\chi$ of level $N$ with values in $\mathbb C$ (explicit). A declaration includes these variables only if its statement uses them.
- For a prime $p$, $\chi(p)$ means $\chi$ applied to the image of $p$ in $\mathbb Z/N\mathbb Z$.
- No definitions are made, so noncomputability plays no role.
- All types here are `Type`-level objects ($\mathbb N$, $\mathbb C$, `ZMod`), and no universe issues arise.
- For D1 the instance `NeZero N` is explicitly omitted.
- For D3 neither $N$ nor $\chi$ occurs.
- D2 and D4 use $N$, `NeZero N` and $\chi$.

## D1. `New.prod_euler_factor_ne_zero`

Implicit arguments: $N$, then $M:\mathbb N$ and $s:\mathbb C$. Explicit argument: $\chi:\text{DirichletCharacter }\mathbb C\ N$. There is no `NeZero N` hypothesis. The hypothesis is `h_re`: $\operatorname{Re}s\neq 0$.

Conclusion:
$$\prod_{p\in \text{primeFactors}(M)}\bigl(1-\chi(p)\,p^{-s}\bigr)\neq 0,$$
where $p^{-s}$ is the complex power of $(p:\mathbb C)$.

Proof. It suffices to show that each factor is nonzero. Suppose some prime $p\mid M$ has $1-\chi(p)p^{-s}=0$.

1. Then $\chi(p)=p^{s}$. This uses `cpow_neg` and the fact that $p\ne0$.
2. Since $\chi$ is a character with values in $\mathbb C$, $\overline{\chi(p)}=\chi(p)^{-1}$. This uses `star_apply'` and `inv_apply_eq_inv'`.
3. By `norm_natCast_cpow_of_pos`, $\|\chi(p)\|=p^{\operatorname{Re}s}$ (real power).
4. Hence $p^{\operatorname{Re}s}=\|\chi(p)\|=\|\chi(p)^{-1}\|=\|\overline{\chi(p)}\|$. This equals $\|\chi(p)\|^{-1}=p^{-\operatorname{Re}s}$, so $p^{\operatorname{Re}s}=p^{-\operatorname{Re}s}$.
5. Injectivity of $x\mapsto p^x$ for $p>0$, $p\neq1$ (`Real.rpow_right_inj`) gives $\operatorname{Re}s=-\operatorname{Re}s$.
6. So $\operatorname{Re}s=0$ (`self_eq_neg`), contradicting `h_re`.

## D2. `New.exists_isPrimitive_changeLevel_eq`

Uses $N$, the instance `NeZero N`, and $\chi$ (explicit). Statement: there exist $M:\mathbb N$, a proof $hM: M\mid N$, and a Dirichlet character $\psi$ of level $M$ over $\mathbb C$ such that all of the following hold:
- `NeZero M`;
- $\psi$ is primitive;
- `changeLevel hM ψ` $=\chi$.

Proof. Take $M$ to be the conductor of $\chi$.
- `conductor_dvd_level` gives $M\mid N$.
- $\psi$ is `χ.primitiveCharacter`.
- `conductor_ne_zero` gives `NeZero M`.
- `primitiveCharacter_isPrimitive` gives primitivity.
- `changeLevel_primitiveCharacter` gives that changing the level of $\psi$ back to $N$ returns $\chi$.

## D3. `New.gammaFactor_changeLevel`

Implicit: $M,L:\mathbb N$. Explicit: `hM`: $M\mid L$, $\psi$: a Dirichlet character of level $M$ over $\mathbb C$, and $s:\mathbb C$.

Conclusion: `(changeLevel hM ψ).gammaFactor s = ψ.gammaFactor s`.

Proof.
1. First show that the changed character takes the same value at $-1$: $(\text{changeLevel }hM\ \psi)(-1)=\psi(-1)$. This follows by simplification from `changeLevel_eq_cast_of_dvd`, applied at $-1$.
2. Unfold `gammaFactor` on both sides. It depends on the character only through `DirichletCharacter.Even`, i.e. through the value at $-1$.
3. Rewrite with the equality from step 1, which makes both sides identical.

## D4. `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`

Uses $N$, `NeZero N` and $\chi$ (explicit). Explicit hypotheses in order:
- $s:\mathbb C$;
- `h_re`: $\operatorname{Re}s\ne0$;
- `h_ne_one`: $s\neq1$;
- `hs`: $L(\chi,s)=0$.

Conclusion: $\chi.\text{gammaFactor}(s)=0$ or $L(\chi^{-1},1-s)=0$.

Proof.
1. By D2, write $\chi=\text{changeLevel}(hM,\psi)$ with $\psi$ primitive of level $M\mid N$ and $M\neq 0$, and substitute for $\chi$.
2. From `LFunction_changeLevel` (applicable since $s\ne1$), $L(\chi,s)$ equals a product of the Euler-factor product over the prime factors of $N$ with $L(\psi,s)$. By D1 (using `h_re`) the Euler-factor product is nonzero. So `hs` gives $L(\psi,s)=0$.
3. Assume $\psi.\text{gammaFactor}(s)\ne0$, and prove the second disjunct.
   - Rewrite the assumption using D3, so it concerns $\psi$ instead of $\chi$.
   - Note $s\ne0$, since $s=0$ would give $\operatorname{Re}s=0$.
4. Using `LFunction_eq_completed_div_gammaFactor` at $s$ (valid since $s\ne0$), $L(\psi,s)=\Lambda(\psi,s)/\Gamma_\psi(s)=0$ with nonzero denominator, so the completed $L$-function $\Lambda(\psi,s)=0$.
5. $\psi^{-1}$ is primitive. This holds because the conductor of $\psi^{-1}$ equals that of $\psi$ (`conductor_inv`), via `isPrimitive_def`.
6. The functional equation for primitive characters, `completedLFunction_one_sub` applied to $\psi^{-1}$, together with $\Lambda(\psi,s)=0$, gives $\Lambda(\psi^{-1},1-s)=0$.
7. Since $1-s\neq0$ (from $s\ne1$), `LFunction_eq_completed_div_gammaFactor` for $\psi^{-1}$ at $1-s$ gives $L(\psi^{-1},1-s)=0/\Gamma=0$.
8. Finally, $\chi^{-1}=\text{changeLevel}(hM,\psi^{-1})$ (using `map_inv`). Apply `LFunction_changeLevel` to $\psi^{-1}$ at $1-s$, which is valid since $1-s\ne1$ because $s\neq0$. Then $L(\chi^{-1},1-s)$ is an Euler product times $L(\psi^{-1},1-s)=0$, hence is $0$.
