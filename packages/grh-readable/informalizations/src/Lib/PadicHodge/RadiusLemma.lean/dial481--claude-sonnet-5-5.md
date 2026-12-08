---
module: "src/Lib/PadicHodge/RadiusLemma.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ea03294087b3120edb886418c719ccf45fe9dfb792338ef667beab46c08bd92a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 11, "verified": 8, "wrong": 0}
---

# Setting

Everything lies in the namespace `New.Lift.Chart`. The namespaces Period, BPlus, Matrix, Algebra, PowerSeries, WittVector, Ideal, Function, NeZero, RingHom, Finset and Nat are open. Nothing is declared noncomputable.

**Ambient variables.**
- A prime $p$, supplied by the class `ThePrime p`.
- An implicit chart $c$.
- A finite type $d$ with decidable equality. It lies in `Type`, not in a higher universe.
- An implicit element $t$ of the absolute Galois group $G_p=\mathrm{Gal}(\overline{\mathbb Q}_p/\mathbb Q_p)$.

**Notation.**
- $\iota:A_{\inf}\to B^+$ is the structure ring map `ainfToBPlus`. $\tau$, $\mu$ and $\xi$ are the elements `tau`, `mu` and `xi` of $A_{\inf}$.
- $S=c.S\subseteq A_{\inf}$ is the image of the chart's series map. $z$, $E$ and $c.\varphi$ are the chart's elements and map on $S$. $e=c.e$ is the chart's exponent. Elements of $S$ are coerced to $A_{\inf}$ or $B^+$ when needed.
- $\mathrm{Fr}$ is the Frobenius endomorphism `frobEnd` of $B^+$. $\mathrm{Fr}^l$ is its $l$-th power, and $\mathrm{Fr}^{[l]}$ is the $l$-fold iterate of the underlying function.
- $S[[X]]$ is the power-series ring over $S$. An $S$-algebra map out of it sends a constant $s$ to the image of $s$.
- $G_p$ acts on $B^+$ and on matrices entrywise. Natural numbers are cast into rings.
- "Bicommutant" means $c.\mathrm{bicommutant}$, a subalgebra of $B^+$ over $S$.
- $\mathrm{FixesThetaZ}(g)$ means that $g$ fixes $\Lambda$ pointwise and $g\cdot\theta(z)=\theta(z)$.
- $\varepsilon$ denotes `epsTilt` and $[\varepsilon]$ its Teichmüller lift.
- $\mathrm{ext}_0$ denotes `extendedCoord` at `oneIndex`, an $S$-linear map $B^+\to B^+$. $\mathrm{coord}_0$ is the coordinate $A_{\inf}\to S$ at `oneIndex`.

**Private helpers used by proofs.**
- (H1) There is $b\in A_{\inf}$ with $E\mid \xi-pb$; one may take $b=0$, because $E$ is associated to $\xi$.
- (H2) For every $n$: $n-v_p(n!)+2=(n+1)-v_p((n+1)!)+v_p(n+1)+1$.
- (H3) $z=\text{seriesMap}(X)$ as elements of $A_{\inf}$, by definition.
- (H4) If $3e\le p^l$, there is an $S$-algebra map $ev_0:S[[X]]\to A_{\max}$ with $z^{p^l}=p^2\cdot ev_0(X)$ in $B^+$. Proof: D10 with $n=3$ and $N=p^l$ gives $z^{p^l}=p^3T$. Then `exists_algHom_X_eq` over $A_{\max}$ with the ideal $(p)$ gives $ev_0$ with $ev_0(X)=pT$.
- (H5) `exists_mul_eq_one_add_z_smul`, described under D19.

---

## D1. `New.Lift.Chart.tau_dvd_of_dvd_E_pow_mul`

Implicit: $h\in\mathbb N$, $a\in A_{\inf}$. Hypothesis: $\iota(\tau)\mid\iota(E^h a)$ in $B^+$. Conclusion: $\tau\mid a$ in $A_{\inf}$.

Proof: apply `Chart.dvd_of_dvd_E_pow_mul` with $y=\tau$. Its three side conditions are $p\nmid\tau$ (`not_p_dvd_tau`), $\exists b,\ \tau\mid\xi-pb$ (`exists_tau_dvd_xi_sub_p_mul`), and $\theta(\tau)\ne0$ (`theta_tau_ne_zero`).

## D2. `New.Lift.Chart.tau_pow_mul_z_pow_dvd_of_dvd_E_pow_mul`

Implicit: $m,n,h\in\mathbb N$, $a\in A_{\inf}$. Hypothesis: $\iota(\tau^m z^n)\mid\iota(E^h a)$. Conclusion: $\tau^m z^n\mid a$.

Proof:
1. Show $\tau^m\mid a$ by `New.pow_dvd_of_map` with the additive-multiplicative map $T(x)=\iota(E^hx)$ and $\varpi=\iota(\tau)$. The required checks are:
   - $T(\tau x)=\varpi T(x)$, by commutativity;
   - $\varpi$ is a non-zero-divisor;
   - $\varpi\mid T(a')\Rightarrow\tau\mid a'$, which is D1;
   - $\varpi^m\mid T(a)$, since $\varpi^m=\iota(\tau^m)$ divides $\iota(\tau^mz^n)$, which divides $T(a)$.
2. Write $a=\tau^m b$.
3. Apply `pow_dvd_of_map` again with $\varpi=\iota(z)$ to get $z^n\mid b$.
   - The one-step implication is `z_dvd_of_dvd_E_pow_mul`.
   - Non-zero-divisor status comes from `theta_z_ne_zero`.
   - The power divisibility comes from the hypothesis after cancelling the nonzero factor $\iota(\tau^m)$.
4. Conclude with `mul_dvd_mul_left`.

## D3. `New.Lift.Chart.tau_mul_z_pow_dvd_of_dvd_E_pow_mul`

Implicit: $n,h\in\mathbb N$, $a\in A_{\inf}$. Hypothesis: $\iota(\tau z^n)\mid\iota(E^ha)$. Conclusion: $\tau z^n\mid a$.

Proof: replace $\tau$ by $\tau^1$ and apply D2 with $m=1$.

## D4. `New.Lift.Chart.tau_pow_dvd_of_dvd_E_pow_mul`

Implicit: $m,h\in\mathbb N$, $a\in A_{\inf}$. Hypothesis: $\iota(\tau^m)\mid\iota(E^ha)$. Conclusion: $\tau^m\mid a$.

Proof: write $\tau^m=\tau^mz^0$ and apply D2 with $n=0$.

## D5. `New.Lift.Chart.mem_S_of_E_pow_mul_mem_bicommutant`

Implicit: $h\in\mathbb N$, $a\in A_{\inf}$. Hypothesis: $\iota(E^ha)\in$ bicommutant. Conclusion: $a\in S$.

Proof:
1. $\iota(E)^h\ne0$, by `E_ne_zero'`.
2. $\iota(E)^h$ is in the bicommutant, by `ainfToBPlus_mem_bicommutant` and closure under powers.
3. By `mem_bicommutant_of_mul`, $\iota(a)$ is in the bicommutant.
4. By `extendToBPlus_ainfToBPlus` and `extendedCoord_oneIndex_eq_self`, $\iota(\mathrm{coord}_0(a))=\mathrm{ext}_0(\iota(a))=\iota(a)$.
5. $\iota$ is injective, because $A_{\inf}$ acts faithfully on $B^+$. So $a=\mathrm{coord}_0(a)\in S$.

## D6. `New.Lift.Chart.exists_E_pow_mul_eq_tau_pow_mul_iff`

Implicit: $m\in\mathbb N$, $a\in A_{\inf}$. The following are equivalent:
- there exist $h\in\mathbb N$ and $y$ in the bicommutant with $\iota(E^ha)=\iota(\tau^m)\,y$;
- there exists $s\in S$ with $a=\tau^m s$.

Proof:
- ($\Leftarrow$) Take $h=0$ and $y=\iota(s)$, which is in the bicommutant by `ainfToBPlus_mem_bicommutant`.
- ($\Rightarrow$)
  1. The equation gives $\iota(\tau^m)\mid\iota(E^ha)$, so $\tau^m\mid a$ by D4. Write $a=\tau^mb$.
  2. Cancelling the nonzero $\iota(\tau^m)$ gives $\iota(E^hb)=y$.
  3. This lies in the bicommutant, so $b\in S$ by D5.
  4. Take $s=b$.

## D7. `New.Lift.Chart.frobEnd_pow_ainfToBPlus`

Explicit: $l\in\mathbb N$, $s\in S$. Statement: $\mathrm{Fr}^l(\iota(s))=\iota\big((c.\varphi^l)(s)\big)$.

Proof: rewrite with `coe_phi_pow` (the coercion of $(\varphi^l)s$ is the $l$-th iterate of Frobenius of $A_{\inf}$ on $s$), then `coe_pow`, then `BPlus.iterate_frobEnd_algebraMap`.

## D8. `New.Lift.Chart.frobEnd_pow_ainfToBPlus_z` (simp lemma)

Explicit: $l\in\mathbb N$. Statement: $\mathrm{Fr}^l(\iota(z))=\iota(z)^{p^l}$.

Proof: $z$ is a Teichmüller lift (`z_eq_teichmuller`), and Frobenius iterates raise Teichmüller lifts to the power $p^l$. This is done by simp.

## D9. `New.Lift.Chart.tau_mul_z_dvd_smul_sub`

Hypotheses: `ht_fixes` ($\mathrm{FixesThetaZ}(t)$) and $y\in$ bicommutant, with $y\in B^+$ implicit. Conclusion: $\iota(\tau z)\mid t\cdot y-y$.

Proof:
1. By `z_dvd_sub` and `FixesLambda`, write $t y-y=\iota(z)\,b$.
2. Show $\iota(\tau)\mid b$ by `BPlus.dvd_of_thetaBPlus_frobEnd_eq_zero`, with $\nu=\tau$, $s(j)=j+1$, and hypothesis `tau_dvd_of_theta_frobEnd`. It remains to show $\theta_{B^+}(\mathrm{Fr}^{[i+1]}b)=0$ for all $i$.
3. First show $\theta_{B^+}(\mathrm{Fr}^{[i+1]}(ty-y))=0$.
   - By `BPlus.exists_p_pow_mul_eq_amax`, choose $k$ and $a\in A_{\max}$ with $p^k\mathrm{Fr}^{[i+1]}y$ equal to the image of $a$.
   - Apply `exists_pow_mul_extendedCoord_eq_add` with $\nu=E$ (using H1) and $M=1$. This gives $p\cdot\mathrm{ext}_0(\text{image of }a)=\iota(s)+\iota(E)w$ with $w$ in the bicommutant.
   - $\mathrm{Fr}^{[i+1]}y$ is in the bicommutant by `frobEnd_mem_bicommutant`, so $\mathrm{ext}_0$ fixes it (`extendedCoord_oneIndex_eq_self`). Together with `map_p_pow_mul`, this turns the previous equation into one involving $\mathrm{Fr}^{[i+1]}y$ itself.
   - Apply $x\mapsto\theta_{B^+}(t x-x)$ to it. Use `smul_theta_of_fixesThetaZ` for the element of $S$, `theta_E`, and the commutation of $t$ with Frobenius. After cancelling the unit $p$ this gives the claim.
4. Now $\mathrm{Fr}^{[i+1]}(ty-y)=\iota(z)^{p^{i+1}}\mathrm{Fr}^{[i+1]}b$, since $z$ is a Teichmüller lift of `varpiFlat`. Also $\theta_{B^+}(z)\ne0$ by `theta_z_ne_zero`. Hence $\theta_{B^+}(\mathrm{Fr}^{[i+1]}b)=0$.
5. Finally $\iota(\tau z)=\iota(\tau)\iota(z)$ divides $\iota(z)b=ty-y$.

## D10. `New.Lift.Chart.exists_z_pow_eq`

Implicit: $n,N\in\mathbb N$. Hypothesis: $e\,n\le N$. Conclusion: there is $y\in A_{\max}$ with $\iota(z)^N=p^n\cdot(\text{image of }y\text{ in }B^+)$.

Proof:
1. In $A_{\max}$, $p\mid\xi$, since $\xi=p\cdot\mathrm{xiDivP}$ (`p_mul_X`).
2. $\xi$ divides the image of $z^eA+p$, by the association of the chart. The factor $A$ is a unit.
3. Hence $p\mid z^e$ in $A_{\max}$.
4. Then $p^n\mid z^{en}\mid z^N$ in $A_{\max}$.
5. Push forward to $B^+$ by the scalar-tower property.

## D11. `New.Lift.Chart.exists_p_pow_mul_ev_eq_add_z_pow_mul`

Implicit: $N\in\mathbb N$ and an $S$-algebra map $ev:S[[X]]\to B^+$. Hypothesis: $\iota(z)^N=p^2\,ev(X)$. Explicit: $D\in\mathbb N$ and $G\in S[[X]]$. Conclusion: there exist $s\in S$ and $G'\in S[[X]]$ with
$$p^{2D}ev(G)=\iota(s)+\iota(z)^{ND}ev(G').$$

Proof: induction on $D$.
- $D=0$: take $s=0$ and $G'=G$.
- Step: write $G'=\mathrm{const}(G')+X\cdot\mathrm{shift}(G')$. Multiply the inductive identity by $p^2$ and use $\iota(z)^N=p^2ev(X)$. The new data are $s_{\text{new}}=p^2(s+\mathrm{const}(G')z^{ND})$ and $G'_{\text{new}}=\sum_i \mathrm{coeff}_{i+1}(G')X^i$. The identity follows by ring manipulation.

## D12. `New.Lift.Chart.extendedCoord_oneIndex_ev`

Implicit: $N$ and $ev$ as in D11. Hypotheses: $0<N$ and $\iota(z)^N=p^2ev(X)$. Explicit: $G\in S[[X]]$. Conclusion: $\mathrm{ext}_0(ev(G))=ev(G)$.

Proof:
1. By `eq_zero_of_z_pow_dvd` it suffices to show that for every $n$, $\iota(z)^n$ divides $\mathrm{ext}_0(ev G)-ev(G)$.
2. Take $s,G'$ from D11 with $D=n$.
3. Since $n\le Nn$ and $p^{2n}$ is a unit, it suffices to show that $\iota(z)^{Nn}$ divides $p^{2n}$ times the difference.
4. Apply $\mathrm{ext}_0$ to $p^{2n}ev(G)=\iota(s)+\iota(z)^{Nn}ev(G')$. Use `map_p_pow_mul`, `extendedCoord_oneIndex_eq_self` for $\iota(s)$, and `extendToBPlus_mul` for the factor $\iota(z)^{Nn}$ (in the bicommutant). The two sides then differ by a multiple of $\iota(z)^{Nn}$.

## D13. `New.Lift.Chart.natCongruentSet` (def)

Explicit parameters: a chart $c$, a matrix $M\in\mathrm{Mat}_d(B^+)$, and $A\in\mathbb N$. The ambient `Fintype d` and `DecidableEq d` are in scope.

Value: the subset of $S^d$ consisting of vectors $y$ for which there is $r\in\mathbb N^d$ such that, for every index $i$, $\iota(E)^A$ divides $\big(M\cdot\iota(y)\big)_i-r_i$ in $B^+$. Here $\iota(y)$ is the vector of images of the coordinates. In words, $M\iota(y)$ is congruent mod $\iota(E)^A$ to a vector of natural numbers.

## D14. `New.Lift.Chart.mem_natCongruentSet`

The `DecidableEq d` assumption is omitted here. Implicit: $M$, $A$ and $y\in S^d$. Statement: $y\in$ `natCongruentSet` $c\,M\,A$ if and only if the condition in D13 holds. This is true by definition (`Iff.rfl`).

## D15. `New.Lift.Chart.pow_smul_mem_span_of_unit`

Data and hypotheses in order:
- $N\in\mathbb N$ with $0<N$.
- Implicit $S$-algebra maps $ev_0:S[[X]]\to A_{\max}$ and $ev:S[[X]]\to B^+$, with `h_ev`: $ev(G)$ is the image of $ev_0(G)$ for every $G$.
- `hX`: $\iota(z)^N=p^2ev(X)$.
- $V$, a unit of $\mathrm{Mat}_d(S[[X]])$.
- Implicit $A,\delta\in\mathbb N$ with $e\,A\le N\delta$.
- $x\in S^d$.

Conclusion: $p^{4\delta}x$ lies in the $S$-span of `natCongruentSet` $c\,(V.\mathrm{map}\ ev)\,A$.

Proof:
1. **Approximation.** For each $G\in S[[X]]$ there is $s\in S$ with $\iota(E)^A\mid\iota(s)-p^{2\delta}ev(G)$.
   - By D10 there is $y\in A_{\max}$ with $\iota(z)^{N\delta}=p^A\cdot\mathrm{image}(y)$.
   - By D11 with $D=\delta$ there are $s_0,G'$.
   - Apply `exists_pow_mul_extendedCoord_eq_add` with $\nu=E$, $b=y\,ev_0(G')$ and exponent $A$. Using D12 and `extendToBPlus_mul`, this gives $\iota(z)^{N\delta}ev(G')=\iota(a)+\iota(E)^Aw$ with $a\in S$.
   - Take $s=s_0+a$.
2. **Matrix step.** Choose such an $s$ for each $G$ (the choice of $s$ for $G=F_{ij}$ is applied entrywise).
   - Let $L$ be any $S$-submodule containing the congruence set.
   - Let $f$ be the matrix ring map $\mathrm{Mat}_d(S[[X]])\to\mathrm{Mat}_d(B^+/(\iota(E)^A))$ induced by $ev$. Let $g=f\circ(\text{constants})$ on $\mathrm{Mat}_d(S)$. Then $g(F.\mathrm{map}\,s)=p^{2\delta}f(F)$.
   - **Claim.** If $M\in\mathrm{Mat}_d(S)$ and $f(V)g(M)=r\cdot 1$ for a natural number $r$, then $My\in L$ for all $y$. Indeed, the columns of $M$ lie in the congruence set with congruence vector the matching column of $r\cdot1$, hence in $L$, and the range of $M$ is spanned by its columns.
   - Put $M=(V^{-1}).\mathrm{map}\,s$ and $M'=V.\mathrm{map}\,s$. Then $f(V)g(M)=p^{2\delta}$ and $f(V)g(p^{4\delta}1-MM')=0$.
   - Write $p^{4\delta}x=(p^{4\delta}1-MM')x+M(M'x)$. Both terms lie in $L$ by the claim, with $r=0$ and $r=p^{2\delta}$ respectively.
3. So $p^{4\delta}x$ lies in every such $L$, hence in the span.

## D16. `New.Lift.Chart.exists_ainfToBPlus_eq_p_pow_mul_sub_z_mul`

Hypotheses in order:
- `ht_fixes`: $\mathrm{FixesThetaZ}(t)$.
- `ht_z`: $t\cdot z=[\varepsilon]\,z$ in $A_{\inf}$.
- Implicit $G\in\mathrm{Mat}_d(A_{\inf})$ and $Y\in\mathrm{Mat}_d(B^+)$ with `hY`: $t\cdot Y=Y\cdot\iota(G)$.
- `hG`: every entry of $G-1$ is divisible by $\tau z$ in $A_{\inf}$.
- Implicit $i\in d$, $n,q\in\mathbb N$, $A:d\to A_{\inf}$, $W:d\to B^+$.
- `hW`: every $W_j$ is in the bicommutant.
- `hA`: $\iota(A_j)=q\,Y_{ij}-\iota(z)^{n+1}W_j$ for all $j$.
- Explicit $j\in d$.

Conclusion: there are $s\in S$ and $W'$ in the bicommutant with $\iota(s)=p^{v+1}W_j-\iota(z)W'$, where $v=v_p(n+1)$.

Proof:
1. From `exists_tau_mul_E_eq_mul_epsTilt_pow_sub_one` (with $n+1\ne0$) get $\alpha,\beta\in A_{\inf}$ with $\tau E(p^v+\beta z)=\alpha([\varepsilon]^{n+1}-1)$.
2. From `z_dvd_E_sub_p` write $E-p=zr$.
3. By D9 and `hG`, obtain $D$ with
   $$\iota(\tau z)D=\sum_lW_l\,\iota((G-1)_{lj})-\iota(\mu+1)^{n+1}(tW_j-W_j).$$
4. Set $W''=\iota(\alpha)D-\iota(p^vr+\beta E)W_j$.
5. Combine three ingredients linearly:
   - the relation of step 1 together with $E-p=zr$;
   - the identity `hY` at entry $(i,j)$;
   - `hA`, `ht_z` and $\mu=[\varepsilon]-1$.

   This gives
   $$\iota\Big(\alpha\big(\textstyle\sum_lA_lG_{lj}-t A_j\big)\Big)=\iota(\tau z^{n+1})\big(p^{v+1}W_j-\iota(z)W''\big).$$
6. By D3 with $h=0$, $\alpha(\sum_lA_lG_{lj}-tA_j)=\tau z^{n+1}x$ for some $x\in A_{\inf}$.
7. Cancelling the nonzero $\iota(\tau z^{n+1})$ gives $\iota(x)=p^{v+1}W_j-\iota(z)W''$.
8. Apply $\mathrm{ext}_0$, using `extendToBPlus_ainfToBPlus`, `map_p_pow_mul`, `extendedCoord_oneIndex_eq_self` for $W_j$, and `extendToBPlus_mul` for the factor $\iota(z)$.
9. Take $s=\mathrm{coord}_0(x)$ and $W'=\mathrm{ext}_0(W'')$. The latter is in the bicommutant by `extendedCoord_mem_bicommutant`.

## D17. `New.Lift.Chart.exists_ev_eq_frobEnd_pow`

Hypotheses in order:
- `ht_fixes` and `ht_z`, as in D16.
- Implicit $l\in\mathbb N$ and $ev:S[[X]]\to B^+$ an $S$-algebra map.
- `hX`: $\iota(z)^{p^l}=p^2ev(X)$.
- `hz`: $\iota(z)\mid ev(X)$.
- Implicit $G\in\mathrm{Mat}_d(A_{\inf})$ and $Y,W\in\mathrm{Mat}_d(B^+)$.
- `hY`: $tY=Y\iota(G)$.
- `hG`: all entries of $G-1$ are divisible by $\tau z$.
- `hW`: all entries of $W$ are in the bicommutant.
- `hYW`: $Y=1+\iota(z)W$.
- Explicit $i,j\in d$.

Conclusion: there is $f\in S[[X]]$ with $ev(f)=p^2\,\mathrm{Fr}^l(W_{ij})$.

Proof:
1. $B^+$ is Hausdorff for the ideal $(ev(X))$. By `eq_zero_of_z_pow_dvd` and $\iota(z)\mid ev(X)$, any element congruent to $0$ modulo all powers of $ev(X)$ is $0$.
2. Let `Row` be the type of pairs $(n,w)$ with $n\in\mathbb N$ and $w:d\to B^+$ such that:
   - all $w_j$ lie in the bicommutant;
   - there are $q\in\mathbb N$ and $A:d\to A_{\inf}$ with $\iota(A_j)=qY_{ij}-\iota(z)^{n+1}w_j$ for all $j$.
3. Define $g(n,w)=p^{\,n-v_p(n!)+2}\,\mathrm{Fr}^l(w_j)$ for the fixed $j$.
4. The row $(0,W_{i\cdot})$ lies in `Row`, with $q=1$ and $A=$ the $i$-th row of the identity. This uses `hYW`.
5. **Step claim.** For every $x\in$ `Row` there are $f\in S[[X]]$ and $x'\in$ `Row` with $g(x)=ev(f)+ev(X)g(x')$.
   - Apply D16 to get $s_k\in S$ and $W'_k$ for every $k$.
   - Take the new row $(n+1,W')$ with $q'=p^{v+1}q$ and $A'=p^{v+1}A+z^{n+1}s$, where $v=v_p(n+1)$.
   - Take $f$ to be the constant $p^a\,(c.\varphi^l)(s_j)$, where $a=n+1-v_p((n+1)!)$.
   - The identity follows from D7, `hX`, (H2) (in the form $n-v_p(n!)+2=a+v+1$) and ring manipulation.
6. Apply `New.mem_range_of_approx` with $\pi=X$, $\pi'=ev(X)$ and the additive map $ev$, using $ev(XF)=ev(X)ev(F)$. This gives $f$ with $ev(f)=g(\text{start row})=p^2\mathrm{Fr}^l(W_{ij})$.

## D18. `New.Lift.Chart.IsRadiusFactorization` (structure, a `Prop`)

Explicit parameters, with the ambient $d$ in scope: a chart $c$; $Z\in\mathrm{Mat}_d(B^+)$; $l,b\in\mathbb N$; $V$, a unit of $\mathrm{Mat}_d(A_{\max})$; and $C\in\mathrm{Mat}_d(B^+)$.

Fields in order:
1. `smul_C_eq`: for every $g\in G_p$ that fixes $\Lambda$ pointwise (`FixesLambda c.f g`), $g\cdot C=C$.
2. `map_frobEnd_eq`: applying $\mathrm{Fr}^{[l]}$ entrywise to $Z$ gives $\big(c.\mathrm{frobE}\,l\big)^b$ times $C\cdot V$. Here $V$ is mapped entrywise from $A_{\max}$ to $B^+$, and $(c.\mathrm{frobE}\,l)^b\in A_{\inf}$ acts as a scalar on matrices.
3. `pow_smul_mem_span`: for all $A,\delta\in\mathbb N$ with $e\,A\le p^l\delta$ and all $x\in S^d$, the vector $p^{4\delta}x$ lies in the $S$-span of `natCongruentSet` $c\,(V.\mathrm{map}(\text{algebra map }A_{\max}\to B^+))\,A$.

## D19. `New.Lift.Chart.radius_lemma`

Hypotheses in order:
- `ht_fixes`: $\mathrm{FixesThetaZ}(t)$.
- `ht_z`: $t\cdot z=[\varepsilon]z$.
- Implicit $Z,Z'\in\mathrm{Mat}_d(B^+)$ and $h\in\mathbb N$.
- `hZ`: all entries of $Z$ lie in the bicommutant.
- `hZ'`: $Z'Z=E^h\cdot 1$.
- Implicit $G\in\mathrm{Mat}_d(A_{\inf})$ with `hG`: $tZ=Z\,\iota(G)$.
- Implicit $l\in\mathbb N$ with `hl`: $3e\le p^l$.
- Explicit $b\in\mathbb N$.

Conclusion: there exist a unit $V$ of $\mathrm{Mat}_d(A_{\max})$ and $C\in\mathrm{Mat}_d(B^+)$ such that `IsRadiusFactorization` $c\,Z\,l\,b\,V\,C$ holds.

**Private helper (H5).** Under `hZ` and `hZ'`, there exist $B,W\in\mathrm{Mat}_d(B^+)$ such that:
- every $g$ fixing $\Lambda$ fixes $B$ entrywise;
- all entries of $W$ lie in the bicommutant;
- $BZ=1+\iota(z)W$.

Its proof runs as follows.
- Take $u$ in the bicommutant with $up=1$ (`exists_bicommutant_mul_p_eq_one`). It is fixed by every $g$.
- Write $E^h-p^h=zq'$.
- For each entry apply `eventually_exists_pow_mul_eq_add_z_mul` to $\mathrm{ext}_0(u^hZ'_{ij})$. This gives $m_{ij},w_{ij},y_{ij}$ with $p^{m_{ij}}\mathrm{ext}_0(u^hZ'_{ij})=\iota(w_{ij})+\iota(z)\,y_{ij}$, with $y_{ij}$ in the bicommutant.
- Put $B_{ij}=u^{m_{ij}}\iota(w_{ij})$ and $W=u^h\iota(q')\cdot1-(u^{m_{ij}}y_{ij})Z$.
- Verify the identity using `hZ'` and the relation for $E^h-p^h$.

**Proof of `radius_lemma`.**
1. By (H4) obtain $ev_0:S[[X]]\to A_{\max}$ with $z^{p^l}=p^2ev_0(X)$ in $B^+$. Let $ev$ be $ev_0$ followed by $A_{\max}\to B^+$.
   - Then $\iota(z)^{p^l}=p^2ev(X)$.
   - Also $\iota(z)\mid ev(X)$, because $\iota(z)\mid\iota(z)^{p^l}$ and $p^2$ is a unit.
2. Write $E-p=zr$.
3. Take $B,W$ from (H5).
4. $t(BZ)=BZ\,\iota(G)$. Rewrite $BZ$ using `hG`, and use that $t$ fixes $B$ because $t$ fixes $\Lambda$.
5. Each entry of $G-1$ is divisible by $\tau z$.
   - By D9 applied to each $Z_{kj}$, $\iota(\tau z)$ divides $\big(Z'(tZ-Z)\big)_{ij}$.
   - By `hZ'` and `hG` this entry equals $\iota\big(E^h(G-1)_{ij}\big)$.
   - D3 then yields $\tau z\mid(G-1)_{ij}$.
6. Apply D17 to each entry, with $Y=BZ$. This gives $F_{ij}\in S[[X]]$ with $ev(F_{ij})=p^2\,\mathrm{Fr}^l(W_{ij})$.
7. $1+X\cdot F$ is a unit in $\mathrm{Mat}_d(S[[X]])$, because its determinant has constant coefficient $1$. Call it $V'$.
8. $1+X\cdot(p\,(c.\varphi^l)(r))$ is a unit $\varepsilon'$ of $S[[X]]$, because its constant coefficient is $1$.
9. $\mathrm{Fr}^l(B)\,\mathrm{Fr}^l(Z)=ev(V')$ entrywise. This follows by applying $\mathrm{Fr}^l$ to $BZ=1+\iota(z)W$ and using D8, `hX` and the $F_{ij}$.
10. $\iota(c.\mathrm{frobE}\,l)=p\cdot ev(\varepsilon')$. This follows from the definition of `frobE`, $E-p=zr$, D7 and `hX`.
11. $\mathrm{Fr}^l(B)\mathrm{Fr}^l(Z)$ is a unit. So $p^b\cdot\mathrm{Fr}^l(B)$ is a left factor of a unit, hence a unit $D$ of $\mathrm{Mat}_d(B^+)$.
12. Write $V'=\varepsilon'^b\cdot V$ for a unit $V$ of $\mathrm{Mat}_d(S[[X]])$, by surjectivity of the scalar action of the unit $\varepsilon'^b$.
13. Take the output unit to be $V$ mapped entrywise by $ev_0$, a unit of $\mathrm{Mat}_d(A_{\max})$. Take $C=D^{-1}$.
14. The three fields hold:
    - `smul_C_eq`: $g$ fixes $D=p^b\mathrm{Fr}^l(B)$, because $g$ fixes $B$ (H5) and commutes with Frobenius. So $g$ fixes $D^{-1}$.
    - `map_frobEnd_eq`: from $D=p^b\mathrm{Fr}^l(B)$ and step 9, $D\cdot\mathrm{Fr}^l(Z)=p^b\,ev(V')$. Using step 10 and $V'=\varepsilon'^bV$, this equals $\iota(\mathrm{frobE}\,l)^b\cdot ev(V)$. So $\mathrm{Fr}^l(Z)=\iota(\mathrm{frobE}\,l)^b\,D^{-1}\,ev(V)$.
    - `pow_smul_mem_span`: apply D15 with $N=p^l$. Positivity of $N$ comes from $p^l\ne0$. The compatibility of $ev$ with $ev_0$ holds by construction. The inequality $e\,A\le p^l\delta$ is the hypothesis.
