---
module: "src/Lib/Adelic/Landherr.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "aea9ab7a7feb33f0b46580f0a501ba779a29d76753421b3e6cfeff075afd5842", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 8, "verified": 2, "wrong": 4}
---

# Setting

The module has three parts.

* **Part 1.** A section `SumOfTwoSquares` containing D1–D4. It opens the namespaces `Algebra`, `QuadraticAlgebra`, `Set` and `NumberField`. The declarations are written with the prefix `New.`, so they live in namespace `New` and unqualified names of that namespace resolve in their bodies.
* **Part 2.** A block in `namespace New` containing D5–D10. It opens `NumberField`, `Matrix`, `Cohomology`, `Complex`, `Set` and `Function`. Its ambient variables are:
  * `E : Type` (in `Type`, not a higher universe) with `[Field E]` and `[CMType E]`, so `E` is a CM number field with a chosen embedding `Φ w` for each infinite place `w`;
  * `n : Type*`, `s : n → ℤˣ`, `[Fintype n]` and `[DecidableEq n]`.

  Before D8 the further variable `[HasPrimitiveRoot5040 E]` is added; it applies to D8, D9 and D10. D7 states this hypothesis explicitly. Only the variables occurring in a statement are part of it (together with instances depending only on those).
* **Part 3.** A section `UnitaryHassePrinciple` with `namespace New`, containing D11–D14. It opens `NumberField`, `Matrix`, `Polynomial`, `UniqueFactorizationMonoid`, `ComplexOrder`, `ComplexEmbedding`, `Module`, `Function` and `IsGalois`. Its variables are `E E' n : Type` (all in `Type`), with `Field` and `NumberField` on `E` and `E'`, `[Algebra E E']`, `[IsGalois E E']`, `[Fintype n]`, `[DecidableEq n]` and `σ : Gal(E'/E)` implicit.

No declaration is a definition; all are theorems, and nothing is marked noncomputable. D11 is tagged `@[simp]` and is preceded by `open scoped Classical in`, which provides the decidability needed to form `radical`.

Notation used below:
* $E^+$ is `maximalRealSubfield E`.
* $\bar x$ is `star x`, which is complex conjugation on a CM field and on its finite adeles $\mathbb A_f$.
* $\mathbb A(E)=(\text{InfinitePlace}\,E\to\mathbb C)\times\mathbb A_f(E)$.
* `toAdele` is the diagonal embedding of $E$ into $\mathbb A(E)$.
* $M^H$ is the conjugate transpose.
* `QuadraticAlgebra R a b` is $R\oplus R\omega$ with $\omega^2=a+b\omega$. Its elements are written $\langle re,im\rangle$, and its norm is $re^2+b\,re\,im-a\,im^2$. For $(a,b)=(-1,0)$ the norm is $re^2+im^2$.

---

## D1. `New.exists_norm_eq_of_forall_mem_closure`

**Statement.** Let $M$ be a number field (in `Type`) and $x\in M$. Assume:
* $x$ is totally positive (`IsTotallyPositive x`: $\varphi(x)>0$ for every ring homomorphism $\varphi:M\to\mathbb R$);
* for every finite place $w$ of $M$, the image of $x$ in the completion `LocField w` lies in the topological closure of the set $\{\text{image of } z.\mathrm{norm} : z\in \mathrm{QuadraticAlgebra}\,M\,(-1)\,0\}$.

Then there is $z\in\mathrm{QuadraticAlgebra}\,M\,(-1)\,0$ with $z.\mathrm{norm}=x$.

**Proof.**
1. Case split on whether $-1$ is a square $r^2=-1+0\cdot r$ in $M$.
   * If so, take $z=\langle x+\tfrac14,(x-\tfrac14)r\rangle$. Then $z.\mathrm{norm}=(x+\frac14)^2+(x-\frac14)^2r^2=x$, by the linear combination $(x-\frac14)^2\cdot hr$.
2. If not, and $x=0$, take $z=0$.
3. Otherwise $x\ne0$ and there is no square root of $-1$.
   * The algebra $L=\mathrm{QuadraticAlgebra}\,M\,(-1)\,0$ is then a number field, being finite over $M$.
   * It is a quadratic extension, because its $M$-rank is $2$.
   * The field norm `Algebra.norm M` agrees with `QuadraticAlgebra.norm`, as the determinant of left multiplication.
4. Apply `New.hasse_norm` to the unit $x$. Its local hypothesis is `h_local`, rewritten via the norm identification, and its positivity hypothesis is `hx_pos`. This gives a unit $z$ of $L$ whose field norm is $x$.
5. Convert back to `QuadraticAlgebra.norm`.

---

## D2. `New.exists_norm_eq_sq_add_sq`

**Statement.** Let $E$ be a number field (in `Type`) that is CM and has a primitive 5040-th root of unity (`HasPrimitiveRoot5040`). For every $x\in E$ there are $a,b\in E^+$ with $N_{E/E^+}(x)=a^2+b^2$.

**Proof.**
1. `HasPrimitiveRoot5040.exists_mul_self_eq_neg_one` gives $I\in\mathcal O_E$ with $I^2=-1$ and $\bar I=-I$. Map it into $E$.
2. Let $T(y)=\mathrm{tr}_{E^+}(y/2)\in E^+$. Then $T(y)=(y+\bar y)/2$, by `New.trace_maximalRealSubfield_eq_add_star`.
3. Take $a=T(x)$ and $b=T(xI)$.
4. By `New.norm_maximalRealSubfield_eq_mul_star`, the norm is $x\bar x$.
5. Using $\overline{xI}=-\bar x I$, the identity $x\bar x=\big(\tfrac{x+\bar x}2\big)^2+\big(\tfrac{(x-\bar x)I}2\big)^2$ follows from $I^2=-1$. This is the linear combination $-\frac{(x-\bar x)^2}{4}\cdot hI_{sq}$.

---

## D3. `New.mem_closure_range_norm_of_apply_eq`

**Statement.** Let $E$ be CM with `HasPrimitiveRoot5040`. Let $a\in\mathbb A_f(E)$ with:
* $\bar a=a$;
* $|a_w|_w=1$ (`Valued.v (a w) = 1`) for every finite place $w$ of $E$.

Let $u$ be a finite place of $E$ and $v$ a finite place of $E^+$ with `u.comap (algebraMap E⁺ E) = v`. Let $s\in E^+$ satisfy $a_u=$ the image of $s$ in $E_u$ (that is, `algebraMap E (u.adicCompletion E)` applied to `algebraMap E⁺ E s`). Then the image of $s$ in `LocField v` lies in the closure of $\{\text{image of }N_{E/E^+}(x): x\in E\}$ in `LocField v`.

**Proof.**
1. `New.exists_unit_star_mul_self_eq` applied to $a$ gives $y$ with $\bar y\,y=a$.
2. Claim: $\mathrm{adeleNorm}(E^+,E)(\bar y)_v$ equals the image of $s$ in $E^+_v$. Both sides have the same image under `locMap _ hu`, which is injective, so this follows from the hypotheses.
   * The computation uses $y\bar y=a$, `ha_u`, `New.adeleMap_apply`, and `New.Cohomology.finAdeleIncl_adeleNorm_eq_mul_star`.
3. Rewrite the goal with this claim and conclude with `New.adeleNorm_mem_closure`.

---

## D4. `New.exists_sq_add_sq_quadraticAlgebra`

**Statement.** Let $E$ be a `CMType` field with `HasPrimitiveRoot5040`. Let $p,q,B\in E^+$ and $S$ a set of finite places of $E$. Assume:
* $p$ is totally positive;
* $w(p)=1$ (`w.valuation E p = 1`) for every $w\notin S$;
* $w(q)=1$ for every $w\in S.\mathrm{conjClosure}=S\cup\bar S$.

Put $\mu=qp-B^2\in E^+$. Then there is $z$ in $\mathrm{QuadraticAlgebra}\,(\mathrm{QuadraticAlgebra}\,E^+\,\mu\,0)\,(-1)\,0$ with $z.\mathrm{norm}=\langle p,0\rangle$, the element of the inner algebra with real part $p$ and imaginary part $0$.

**Proof.** Uses classical logic.

*Key claim.* For every number field $M$, ring map $i:E^+\to M$ and $m\in M$ with $m^2=i(\mu)$, there is $z\in\mathrm{QuadraticAlgebra}\,M\,(-1)\,0$ with $z.\mathrm{norm}=i(p)$.

*The statement from the key claim.* Case split on whether $\mu$ is a square $r^2$ in $E^+$.
* If so, apply the claim with $M=E^+$, $i=\mathrm{id}$, $m=r$. From the resulting $z$ over $E^+$ build $\langle C(z.re),C(z.im)\rangle$, where $C$ is the constant embedding. Extensionality and the norm formula give the norm $\langle p,0\rangle$.
* Otherwise the inner algebra $E^+(\sqrt\mu)$ is a number field. Apply the claim with $M$ the inner algebra, $i$ its structure map and $m=\omega$, using $\omega\cdot\omega=\langle\mu,0\rangle$.

*Proof of the key claim.* Apply D1 to $M$ and $x=i(p)$. Total positivity holds because each $\sigma:M\to\mathbb R$ gives $\sigma\circ i$, a real embedding of $E^+$. It remains to verify the local condition at a place $w$ of $M$.
1. By `New.FinPlace.comap_surjective`, choose a place $u$ of $E$ above `w.comap i`.
2. Define the finite adele $a=(q^{-1}-p)\cdot\mathrm{idem}(S.\mathrm{conjClosure})+p$. Then $\bar a=a$, and all components have valuation $1$. This uses the hypotheses on $q$ inside $S.\mathrm{conjClosure}$ and on $p$ outside $S$, and a case split on whether $v\in S.\mathrm{conjClosure}$.
3. Let $s=q^{-1}$ if $u\in S.\mathrm{conjClosure}$ and $s=p$ otherwise. Then $a_u$ is the image of $s$.
4. Find $z\in\mathrm{QuadraticAlgebra}\,M\,(-1)\,0$ with $z.\mathrm{norm}\cdot i(s)=i(p)$.
   * If $u\in S.\mathrm{conjClosure}$, then $i(q)\neq0$ because $u(q)=1$. Take $z=\langle i(B),m\rangle$. Its norm is $i(B)^2+i(\mu)=i(qp)$.
   * Otherwise take $z=1$.
5. Let $f(t)=\mathrm{image}(z.\mathrm{norm})\cdot\mathrm{locMap}\,i\,t$, a continuous map `LocField (w.comap i) → LocField w`. Then $f(\text{image of } t)=\text{image of }(z.\mathrm{norm}\cdot i(t))$.
6. Rewrite the goal as the image of $f(\text{image of }s)$. D3 places the image of $s$ in the closure of local norms from $E$, and `map_mem_closure` transfers this through $f$. It remains to show that $f$ maps each local norm $N(x)$ into the range of norms from $\mathrm{QuadraticAlgebra}\,M\,(-1)\,0$.
7. By D2, $N(x)=b^2+c^2$ with $b,c\in E^+$. Then $z\cdot\langle i(b),i(c)\rangle$ has norm $z.\mathrm{norm}\cdot i(N(x))$. This is the required element of the range.

---

## D5. `New.Core.exists_norm_eq_norm_one_add_mul`

**Statement.** For any $1\times1$ matrix $\sigma$ over $\mathbb A(E)$, there are $1\times1$ matrices $a,b$ over $\mathbb A(E)$ with $1+\sigma a=b$ and $a^Ha=b^Hb$.

**Proof.**
1. *Complex case.* For $x\in\mathbb C$ there are $a,b\in\mathbb C$ with $1+xa=b$ and $\bar aa=\bar bb$.
   * If $x=1$, take $a=-\frac12$, $b=\frac12$.
   * Otherwise take $a=b=(1-x)^{-1}$.
2. *Finite adelic case.* For $x\in\mathbb A_f(E)$ there are $a,b$ with $1+xa=b$ and $\bar aa=\bar bb$.
   1. Apply `New.isValuationPair_Ô` to $x(1-x)$ and $1+x$. This gives an idempotent $e$, and $d,p,q$, with $d=x(1-x)-e\,(x(1-x)-(1+x))$, $x(1-x)=dp$ and $1+x=dq$.
   2. Since $2$ is a unit of the finite adeles, pick $t$ with $2t=1$ (`New.isUnit_natCast_finAdele`).
   3. Set $z=t((2-x)q-p)$. Then $zd=1$.
   4. Take $a=z(x(1-e)-\bar e)$ and $b=z(x(1-\bar e)+e)$.
   5. The first identity follows from $zd=1$ and the definition of $d$. The second follows using $\bar e^2=\bar e$.
3. *Assembly.* Choose the complex solutions $a(x),b(x)$ for each $x\in\mathbb C$. Write $\sigma$'s unique entry as $(\sigma_\infty,\sigma_f)$. Take $a,b$ whose entries are $(w\mapsto a(\sigma_\infty(w)),\,a')$ and $(w\mapsto b(\sigma_\infty(w)),\,b')$, where $a',b'$ solve the finite problem for $\sigma_f$. Both identities hold componentwise.

---

## D6. `New.Core.exists_form_pos_and_unit`

**Statement.** Let $K$ be an $n\times n$ matrix over $E$ and $z$ an $n\times1$ matrix over $\mathbb A(E)$ with $z^H K^{\mathrm{toAdele}}z=1$. Let $S$ be a finite set of finite places of $E$. Then there is an $n\times 1$ matrix $u$ over $E$ such that:
* for every infinite place $w$, $\mathrm{Re}\,\Phi_w\big((u^H(Ku))_{()()}\big)>0$;
* for every $w\in S.\mathrm{conjClosure}$, the valuation $w\big((u^H(Ku))_{()()}\big)=1$.

**Proof.**
1. Let $U\subset\mathbb A(E)$ be the set of adeles with positive real part at every infinite place and finite-component valuation exactly $1$ at each $w\in S.\mathrm{conjClosure}$. It is open: the infinite part is a finite product of open half-planes, and the finite conditions are a finite intersection of preimages of valuation spheres under the continuous evaluation maps.
2. The complement of $S.\mathrm{conjClosure}$ is nonempty because it is infinite.
3. By `New.Exchange.denseRange_rat_matrix_add` (taking $x=1$ and this complement as $S$), the map $(u,y)\mapsto u^{\mathrm{toAdele}}+\mathrm{idemAdele}(\text{complement})\cdot y$ has dense range.
4. The set of $x$ with $(x^HK^{\mathrm{toAdele}}x)_{()()}\in U$ is open, and it contains $z$ since the value is $1$. So it meets the range at some $(u,y)$.
5. Read off the conclusions.
   * At infinite places the idempotent adele vanishes, so the value is $\Phi_w$ of the rational quantity.
   * At $w\in S.\mathrm{conjClosure}$ the idempotent vanishes at $w$ and at $\bar w$, which also lies in the conjugate closure.

---

## D7. `New.Core.exists_form_eq_one`

**Statement.** Assume `HasPrimitiveRoot5040 E`. Let $K$ be an $n\times n$ matrix over $E$ with $K^H=K$, and $z$ an $n\times1$ matrix over $\mathbb A(E)$ with $z^HK^{\mathrm{toAdele}}z=1$. Then there is an $n\times1$ matrix $w$ over $E$ with $w^HKw=1$.

**Proof.**
1. Let $N(u)=(u^H(Ku))_{()()}$. It lies in $E^+$, by `New.star_dotProduct_mulVec_comm`, and `New.mem_maximalRealSubfield_iff_star_eq`.
2. Apply D6 with $S=\emptyset$ to get $u$ with positive $N(u)$ at every infinite place. In particular $N(u)\neq0$.
3. Let $S=\{w: w(N(u))\neq1\}$. It is finite, by `New.finite_setOf_valued_val_ne_one` applied to the principal idele of $N(u)$.
4. Apply D6 with this $S$ to get $v$ with $w(N(v))=1$ for all $w\in S.\mathrm{conjClosure}$.
5. $N(u)$ is totally positive. Given $\varphi:E^+\to\mathbb R$, `New.Cohomology.bijective_cmType_restrict` gives an infinite place $w$ with $\Phi_w|_{E^+}=\iota\circ\varphi$, where $\iota:\mathbb R\to\mathbb C$ is the inclusion. Then positivity at $w$ gives $\varphi(N(u))>0$.
6. Put $B=(N(u+v)-N(u)-N(v))/2$ and $\mu=N(v)N(u)-B^2$.
7. Apply D4 with $p=N(u)$, $q=N(v)$ and this $B$. The hypothesis on $p$ outside $S$ holds by the definition of $S$. The hypothesis on $q$ is the property of $v$. This yields $x,y$ in the inner quadratic algebra with $x^2+y^2=\langle N(u),0\rangle$.
8. Taking real and imaginary parts gives $p,q,r,s\in E^+$ with $p^2+q^2+\mu(r^2+s^2)=N(u)$ and $pr+qs=0$. Here $p=x.re$, $q=y.re$, $r=x.im$, $s=y.im$.
9. Take $i$ with $i^2=-1$, $\bar i=-i$, as in D2. Let $\alpha=p+qi$ and $\beta=ri-s$. Then:
   * $\bar\alpha\alpha=p^2+q^2$;
   * $\bar\beta\beta=r^2+s^2$;
   * $\bar\beta\alpha=\bar\alpha\beta$, using $pr+qs=0$.
10. Let $\mathrm{form}(x,y)=x^HKy$. Expand $\mathrm{form}(au+bv,au+bv)$ and use $\mathrm{form}(u,v)+\mathrm{form}(v,u)=2B$.
11. Set $w=\frac{\alpha-\beta B}{N(u)}u+\beta v$. A direct computation, using all the identities above, shows $\mathrm{form}(w,w)=1$.

---

## D8. `New.Core.exists_rat_frame_of_adelic`

**Statement.** Assume `HasPrimitiveRoot5040 E`. Let `t : Finset n`, let $J$ be an $n\times n$ matrix over $E$ with $J^H=J$, and let $X$ be an $n\times n$ matrix over $\mathbb A(E)$ with
$$X^H J^{\mathrm{toAdele}}X=\sum_{i\in t}E_{ii}\,(s_i:\mathbb A(E)).$$
Then there is an $n\times n$ matrix $A$ over $E$ with $A^HJA=\sum_{i\in t}E_{ii}\,(s_i:E)$. Here $E_{ii}$ is the matrix unit and $s_i$ is cast as an integer.

**Proof.** Induction on $t$, generalizing $J$ and $X$.

*Base case.* For $t=\emptyset$ take $A=0$.

*Step.* Let $t'=\mathrm{insert}\ j\ t$ with $j\notin t$. The proof is in four steps.

1. **Setup.**
   * Let $c=s_j\in E$, $u=E_{j,()}(\mathrm{toAdele}\,c)$ (a column vector) and $D=\sum_{i\in t'}E_{ii}s_i$.
   * Then $Du=cu$, $u^Hu=1$ and $(Xu)^H(cJ)^{\mathrm{toAdele}}(Xu)=1$.
   * By D7, there is $w$ over $E$ with $w^H(cJ)w=1$.

2. **Shear.**
   * Let $v=(w^HJ)^{\mathrm{toAdele}}$ and $r=vX(1-uu^H)$.
   * By D5 applied to $vXu$, get $a,b$ with $1+(vXu)a=b$ and $a^Ha=b^Hb$.
   * Let $\rho=ar-u^H$ and $X'=X+Xu\rho$. Then $vX'=br$.

3. **Gram matrix of the sheared frame.**
   * The private lemma `conjTranspose_one_add_mul_mul_self` states that if $u^Hu=1$, $Du=cu$ and $u^HD=cu^H$, then $(1+u\rho)^HD(1+u\rho)=D+c(u\rho+(u\rho)^H+\rho^H\rho)$.
   * With $D=\sum_{i\in t}E_{ii}s_i+c\,uu^H$, it gives $X'^HJ^{\mathrm{toAdele}}X'=\sum_{i\in t}E_{ii}s_i+c\,r^H(a^Ha)r$.

4. **Reduction to $t$.**
   * Put $J'=J-cJww^HJ$. Using $vX'=br$ and $a^Ha=b^Hb$, we get $X'^HJ'^{\mathrm{toAdele}}X'=\sum_{i\in t}E_{ii}s_i$.
   * $J'$ is hermitian, so the induction hypothesis gives $A$ with $A^HJ'A=\sum_{i\in t}E_{ii}s_i$.
   * The private lemma `exists_gram_eq_gram_compl_add_single` says: if $J^H=J$, $c=\bar c$, $c^2=1$ and $w^H(cJ)w=1$, then for every $A$ and $j$ there is $A'$ with $A'^HJA'=A^H(J-cJww^HJ)A+E_{jj}c$. Applying it gives the required matrix for $t'$.
   * The final rewrite uses `Finset.sum_insert` and commutativity of addition.

---

## D9. `New.Space.landherr`

**Statement.** Assume `HasPrimitiveRoot5040 E`. For any two `Space E n s` structures $V,W$ (each a hermitian matrix $J$ over $E$ with an adelic point $x$ giving the standard form), there is $a\in GL_n(E)$ with $a^H V.J\,a=W.J$.

**Proof.**
1. *Reduction to the diagonal space.* For any $Y$, find $a\in GL_n(E)$ with $a^HY.J\,a=(\text{signedSpace }E\ s).J=\mathrm{diag}(s)$.
   1. Let $X=Y.x\cdot(\text{signedSpace }E\ s).x^{-1}\in GL_n(\mathbb A(E))$. By `gram_mul_of_gram_eq` and `gram_inv_of_gram_eq`, $X^H Y.J^{\mathrm{toAdele}}X=\mathrm{diag}(s)^{\mathrm{toAdele}}$.
   2. Apply D8 with $t=$ all of $n$ (hermitian by `Space.isHermitian_J`, and sums of matrix units equal diagonal matrices). This gives a matrix $A$ over $E$ with $A^HY.JA=\mathrm{diag}(s)$.
   3. $A$ is invertible because $A^HY.J\cdot A$ is a unit, so $A$ is a right factor of a unit.
2. For $V$ and $W$ obtain $a,b$. Then $ab^{-1}$ works, by `gram_mul_of_gram_eq` and `gram_inv_of_gram_eq`.

---

## D10. `New.Space.exists_x_eq_and_ratEmbed_conj_eq`

**Statement.** Assume `HasPrimitiveRoot5040 E`. For `Space E n s` structures $V,W$ there exist $a\in GL_n(E)$, $g$ in the adelic unitary group `G E s`, and a proof $h$ of $a^HV.J\,a=W.J$, such that:
* $W.x=(a^{\mathrm{toAdele}})^{-1}\,V.x\,\cdot g.\mathrm{toUnitary}$, where $g.\mathrm{toUnitary}$ is viewed as an element of $GL_n(\mathbb A(E))$;
* for every $\gamma\in U(W.J)$, $V.\mathrm{ratEmbed}(U.\mathrm{conj}\ a\ h\ \gamma)=g\cdot W.\mathrm{ratEmbed}(\gamma)\cdot g^{-1}$.

**Proof.**
1. Take $a$ from D9 with $a^HV.Ja=W.J$.
2. The element $V.x^{-1}(a^{\mathrm{toAdele}}W.x)$ lies in $U(\mathrm{stdForm}\ E\ s)$, by the Gram-matrix lemmas applied to `V.gram_point`, the relation $h$ and `W.gram_point`.
3. Let $g=$ `G.toUnitary.symm` of this element.
4. The first identity then holds by simplification: $g.\mathrm{toUnitary}=V.x^{-1}a W.x$.
5. The second identity follows by unfolding `ratEmbed`, `toRatCoords` and `U.map`, and the characterisation of `symm_apply`.

---

## D11. `New.aeval_radical_charpoly`

**Statement.** Let $E$ be a number field that is CM, let $n$ be a finite type with decidable equality, and let $M$ be an $n\times n$ matrix over $E$ that is star-normal (`IsStarNormal M`, meaning $M$ commutes with $M^H$). Then evaluating the radical of the characteristic polynomial of $M$ at $M$ gives $0$: $\mathrm{aeval}\,M\,(\mathrm{radical}\,\mathrm{charpoly}\,M)=0$. Registered as a simp lemma.

**Proof.**
1. Let $N=\mathrm{aeval}\,M(\mathrm{rad}\,\chi)$ with $\chi=\mathrm{charpoly}\,M$.
2. $\chi\neq 0$ since it is monic, so some $k$ satisfies $\chi\mid(\mathrm{rad}\,\chi)^k$. Evaluating at $M$ and using Cayley–Hamilton (`aeval_self_charpoly`) gives $N^k=0$.
3. By `New.commute_conjTranspose_aeval`, $N^H$ commutes with $N$. So $N^HN$ is nilpotent, and its trace is $0$ (`isNilpotent_trace_of_isNilpotent`).
4. Apply $\Phi_w$ for some infinite place $w$, taken via `Classical.ofNonempty`. This turns $\mathrm{tr}(N^HN)=0$ into a statement about a complex matrix. Using `New.map_star_complex` to commute conjugation with $\Phi_w$ and `trace_conjTranspose_mul_self_eq_zero_iff`, the complex image of $N$ vanishes entrywise.
5. $\Phi_w$ is injective, so $N=0$.

---

## D12. `New.mem_range_algebraMap_of_fixed_of_prime`

**Statement.** Let $E'/E$ be a Galois extension of number fields (in `Type`) with $[E':E]$ prime (`Fact (finrank E E').Prime`). Let $\sigma\in\mathrm{Gal}(E'/E)$ with $\sigma\ne1$ and $x\in E'$ with $\sigma x=x$. Then $x$ lies in the image of $E\to E'$.

**Proof.**
1. Rewrite membership in the range of `algebraMap` as being fixed by the whole Galois group (`mem_range_algebraMap_iff_fixed`).
2. By `New.bijective_pow_of_ne_one_of_prime_finrank`, every element of the group is $\sigma^i$ for some $i$.
3. Reduce to $\sigma^ix=x$, which follows from `iterate_fixed hx`.

---

## D13. `New.mem_range_finAdeleIncl_of_adeleMap_eq`

**Statement.** Under the same hypotheses on $E'/E$, $\sigma\neq 1$ and prime degree, let $x\in\mathbb A_f(E')$ with $\mathrm{adeleMap}\ \sigma\ x=x$. Then $x$ lies in the range of `finAdeleIncl E E'`.

**Proof.**
1. Use `New.mem_range_finAdeleIncl_iff`: it suffices that $x$ is fixed by $\mathrm{adeleMap}$ of every Galois element.
2. By bijectivity of $i\mapsto\sigma^i$, reduce to $\mathrm{adeleMap}(\sigma^i)x=x$.
3. This holds by `New.adeleMap_gal_pow` (which says $\mathrm{adeleMap}\,\sigma^i=\mathrm{adeleMap}(\sigma^i)$) and `iterate_fixed`.

---

## D14. `New.U.hasse_principle_coboundary`

**Statement.** Let $E'$ be a CM number field (in `Type`) and $n$ a finite type with decidable equality (in `Type`). Let $E$ be a field in `Type` with `[CMType E]`, `[Algebra E E']`, `[IsGalois E E']` and `[HasPrimitiveRoot5040 E]`. Let $\sigma\in\mathrm{Gal}(E'/E)$ with $\sigma\ne1$, and assume $[E':E]$ is prime. Let $s\in U(1)$ be a unitary matrix over $E'$ (element of $U(1:\mathrm{Matrix}\ n\ n\ E')$), and let $u\in G_f(E',n)$ (the finite adelic unitary group). Assume:
* **hs.** The image of $s$ in $G_f(E',n)$ under the entrywise map `U.map` along $E'\to\mathbb A_f(E')$ equals $u\cdot(\mathrm{galoisGf}\ \sigma\ u)^{-1}$, where $\mathrm{galoisGf}\ \sigma$ applies $\mathrm{adeleMap}\ \sigma$ entrywise.
* **hs_norm.** The twisted norm of $s$ of length $[E':E]$ under `U.mapEnd` (entrywise $\sigma$) is $1$. That is, $s\cdot\tau(s)\cdots\tau^{p-1}(s)=1$ with $p=[E':E]$.

Conclusion: there is $g\in U(1:\mathrm{Matrix}\ n\ n\ E')$ with $\tau(g)=s^{-1}g$, where $\tau=\mathrm{mapEnd}(\sigma)$ is the entrywise action of $\sigma$.

**Proof.**
1. **Norm in $GL$.** $\sigma$ has order exactly $p=[E':E]$, because $|\mathrm{Aut}|=\mathrm{finrank}$ is prime and $\sigma\ne1$ (`orderOf_eq_prime`). By `New.map_twistedNorm` along the subtype map $U(1)\to GL_n(E')$, hs_norm gives that the twisted norm of $s$ in $GL_n(E')$ under entrywise $\sigma$, of length `orderOf σ`, is $1$.
2. **Hilbert 90.** Apply `New.IsTameAtLevel.hilbert90_gl`, with tameness from `New.isTameAtLevel_gal`, level $m=1$, $R=E'$ (Artinian) and $Y=s-1$. This gives $g\in GL_n(E')$ with $s\cdot\sigma(g)=g$ (entrywise).
3. **Adelic descent.**
   * From hs, $u^{-1}\cdot g$ (with $g$ mapped to $\mathbb A_f(E')$) is fixed by $\mathrm{adeleMap}\,\sigma$.
   * By `New.exists_gl_map_eq_of_fixed`, with injectivity from `New.adeleMap_injective` and fixed-point descent from D13, there is $y\in GL_n(\mathbb A_f(E))$ whose image in $GL_n(\mathbb A_f(E'))$ is $u^{-1}\cdot g$.
4. **Rational form.**
   * $g^Hg$ is fixed by $\sigma$: apply $(\cdot)^H(\cdot)$ to $s\,\sigma(g)=g$, using `New.U.inv_val_eq_conjTranspose` and `New.map_star_CM`.
   * By D12 and `New.exists_gl_map_eq_of_fixed`, there is $J\in GL_n(E)$ whose image in $E'$ is $g^Hg$.
5. **Local conditions.**
   * At each infinite place $w$ of $E$, applying $\Phi_w$ (extended to $E'$) shows $g^H g=J^{\Phi_w}$.
   * Over $\mathbb A_f(E')$, the Gram matrix of $g$ is $J$ mapped along $E'\to\mathbb A_f(E')$.
   * Over $\mathbb A_f(E)$, $y^Hy=J^{\mathrm{algebraMap}}$: this holds by injectivity of $\mathrm{adeleMap}$ for $E\to E'$, using the unitarity of $u^{-1}$ and $\mathrm{adeleMap}\circ\mathrm{star}$ compatibility.
6. **A space.**
   * Using `New.gram_mkAdelicGL` with the inverses of the local frames and $y^{-1}$, build a `Space E n 1` structure $V$ with matrix $J$ and adelic point $\mathrm{mkAdelicGL}$ of these frames.
   * By D9 (`Space.landherr`) applied to $V$ and `stdSpace E n`, there is $l\in GL_n(E)$ with $l^HJl=1$.
7. **Conclusion.**
   * Take $g'=g\cdot l^{\mathrm{algebraMap}}$. It is unitary: $g^Hg=J$ and $(l^{\mathrm{map}})^HJ\,l^{\mathrm{map}}=1$, by `gram_mul_of_gram_eq`.
   * $\sigma$ fixes $l^{\mathrm{algebraMap}}$, since $l$ has entries in $E$. So $s\cdot\tau(g')=g'$, i.e. $\tau(g')=s^{-1}g'$, via `eq_inv_mul_of_mul_eq`.
