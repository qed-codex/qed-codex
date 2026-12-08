---
module: "src/Lib/LocalGL/Shintani/CosetRootChoice.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e72918a7d57465157aa49d3da45e6677dfe13ac00b636bad0c4b9f9a87cb7e71", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 13, "verified": 2, "wrong": 2}
---

# Account of the module `CosetRoots` (namespace `New`)

## Setting

Everything lies in the namespace `New`, inside one section `CosetRoots`.

- Open namespaces: `Finset`, `Function`, `Subgroup`, `ComplexConjugate`, `SemidirectProduct`, `AddMonoidAlgebra`, `ZMod`. The notation $\overline{z}$ means complex conjugation.
- A low-priority local instance makes any finite type a `Fintype`, so sums over finite types are allowed.
- Section variables:
  - Types $E, E', \Gamma, G, G'$ live in arbitrary universes (`Type*`). None is required to lie in `Type`.
  - Each carries a group structure.
  - $E, E', G, G'$ are finite. A declaration has these finiteness assumptions available when it mentions the relevant type.
  - $\pi : E \to* \Gamma$ and $\sigma \in \Gamma$ are explicit for the first four declarations. Afterwards they become implicit.
  - Later implicit variables: $j : G \to* E$, $r : G \to E$, $\rho : E' \to* E$, $h : E' \to \mathbb C$, $g : E \to \mathbb C$, $\alpha : \Gamma \to* \mathrm{Aut}(G)$, $Y : G \to \mathbb C$.
- `conjCount` and `induceClassFn` are noncomputable.
- Notions from the reference material:
  - $\mathrm{finMean}$ is the average of a function over a finite type.
  - $\langle f, h\rangle = \mathrm{classInner}(f,h)$ is the average of $\overline{f(g)}\,h(g)$.
  - `IsClassFunction`, `IsChar`, `IsIrreducibleChar` and $\mathrm{virtualChars}_S(G)$ are as in the reference material.
  - $G \rtimes_\alpha \Gamma$ is the semidirect product, with the maps `inl`, `left`, `right`, `rightHom` and `equivProd`.

## D1. `New.DescendsOnCoset`

A definition of a proposition. The parameters, all explicit, are $\pi : E\to*\Gamma$, $\sigma\in\Gamma$, $j : G \to E$ (a bare function), $h : E\to\mathbb C$ and $f : G\to\mathbb C$.

It states: for all $s\in E$ and $\gamma\in G$, if $\pi(s)=\sigma$ and $s^{\operatorname{ord}(\sigma)} = j(\gamma)$, then $h(s)=f(\gamma)$.

## D2. `New.conjCount`

A noncomputable definition, using classical decidability. The parameters are the explicit $\pi : E \to* \Gamma$ and $s,t\in E$, with $E$ finite. Its value in $\mathbb C$ is
$$\operatorname{conjCount}_\pi(s,t)=\sum_{x\in E} [\,\pi(x)=1 \text{ and } x t x^{-1}=s\,],$$
where $[\cdot]$ is $1$ if the condition holds and $0$ otherwise. It counts the elements of $\ker\pi$ that conjugate $t$ to $s$.

## D3. `New.induceClassFn`

A noncomputable definition. The explicit parameters are $\pi : E\to*\Gamma$, $\rho : E'\to* E$, $f : E'\to\mathbb C$ and $s\in E$. The value in $\mathbb C$ is
$$\operatorname{induceClassFn}_\pi(\rho,f)(s)=[E' : \ker(\pi\circ\rho)]\cdot\big\langle\, t\mapsto \operatorname{conjCount}_\pi(s,\rho(t)),\ f\,\big\rangle .$$
The index of the kernel of $\pi\circ\rho$ in $E'$ is cast into $\mathbb C$.

## D4. `New.IsRootChoice`

A structure whose fields are all propositions. It carries a local `grind` attribute. The explicit parameters are $\pi$, $\sigma$, $j : G\to* E$ and $r : G\to E$. The fields, in order, are:
1. `injective`: $j$ is injective.
2. `map_apply`: $\pi(r(\gamma))=\sigma$ for all $\gamma\in G$.
3. `pow_orderOf`: $r(\gamma)^{\operatorname{ord}(\sigma)}=j(\gamma)$ for all $\gamma\in G$.
4. `map_conj`: $r(v\gamma v^{-1}) = j(v)\,r(\gamma)\,j(v)^{-1}$ for all $v,\gamma\in G$.
5. `mem_range_of_conj`: for $x\in E$ and $\gamma,\delta\in G$, if $\pi(x)=1$ and $x\,r(\delta)\,x^{-1}=r(\gamma)$, then $x$ lies in the range of $j$.

## D5. `New.conjCount_conj`

Statement. Let $u,y\in E$ with $\pi(u)=\pi(y)$, and let $s,t\in E$ (with $E$ finite). Then
$$\operatorname{conjCount}_\pi(ysy^{-1},\,utu^{-1})=\operatorname{conjCount}_\pi(s,t).$$

Proof. Reindex the sum defining the right-hand side along the bijection $x\mapsto y x u^{-1}$ of $E$ (left multiplication by $y$ composed with right multiplication by $u^{-1}$). The summands agree, by two equivalences.
- $\pi(yxu^{-1})=1\iff \pi(x)=1$, since $\pi(u)=\pi(y)$.
- $(yxu^{-1})(utu^{-1})(yxu^{-1})^{-1}=y(xtx^{-1})y^{-1}$ by a group identity. So this equals $ysy^{-1}$ iff $xtx^{-1}=s$.

## D6. `New.classInner_induceClassFn_of_surjective`

Statement. Assume $\Gamma$ is finite and $\pi\circ\rho$ is surjective. Let $h : E'\to\mathbb C$ be arbitrary and let $\chi : E\to\mathbb C$ be a class function. Then
$$\langle \chi,\ \operatorname{induceClassFn}_\pi(\rho,h)\rangle=\langle \chi\circ\rho,\ h\rangle.$$

Proof.
1. Both $\pi\circ\rho$ and $\pi$ are surjective, so each kernel has index equal to the order of $\Gamma$. Hence $[E':\ker(\pi\circ\rho)]=[E:\ker\pi]$.
2. For each $t\in E$, $\sum_s\overline{\chi(s)}\operatorname{conjCount}_\pi(s,t)=|\ker\pi|\,\overline{\chi(t)}$. Swap the sums and use that $\chi$ is a class function.
3. `conjCount` is real-valued, so it equals its own conjugate.
4. Unfold the inner product, the mean and `induceClassFn`. Interchange the two summations.
5. For fixed $t\in E'$, pull out $\sum_s\overline{\chi(s)}\operatorname{conjCount}_\pi(s,\rho t)$ and replace it by $|\ker\pi|\,\overline{\chi(\rho t)}$.
6. Use $[E:\ker\pi]\cdot|\ker\pi|=|E|$ to cancel the cardinalities, giving $\overline{\chi(\rho t)}h(t)/|E'|$.

## D7. `New.induceClassFn_mem_virtualChars`

Statement. Let $\Gamma$ be finite. Let $Z$ be a commutative semiring (in any universe) with $\mathbb C$ a $Z$-algebra. Assume $\pi\circ\rho$ is surjective and $h\in\mathrm{virtualChars}_Z(E')$. Then $\operatorname{induceClassFn}_\pi(\rho,h)\in\mathrm{virtualChars}_Z(E)$.

Proof. Write $F=\operatorname{induceClassFn}_\pi(\rho,h)$.
1. $F$ is a class function. Given $s,y\in E$, pick $u\in E'$ with $\pi(\rho u)=\pi(y)$. By D5 and since $h$ is a class function, the summand at $t$ for $ysy^{-1}$ equals the summand at $utu^{-1}$ for $s$. Conclude by reindexing the mean along conjugation by $u$ (`finMean_equiv`).
2. The second conjunct of `isIrreducibleChar_and_mem_virtualChars_and_exists_mul` (for $F$ and $Z$) says: $F$ lies in $\mathrm{virtualChars}_Z(E)$ provided $\langle\chi,F\rangle$ lies in the image of $Z$ for every character $\chi$ of $E$.
3. For such $\chi$, D6 gives $\langle\chi,F\rangle=\langle\chi\circ\rho,h\rangle$. This lies in the image of $Z$ by `IsChar.exists_classInner_eq`, since $\chi\circ\rho$ is a character (`IsChar.comp`) and $h$ is virtual.

## D8. `New.exists_isRootChoice`

Data and hypotheses:
- $G$ is the ambient finite group.
- $k,k',S$ are types; $k,k'$ are fields with $k'$ a $k$-algebra and $k'$ finite; $S$ is a ring and a $k'$-algebra.
- $\beta:\mathrm{Gal}(k'/k)\to*\mathrm{Aut}(S^\times)$ and $\sigma\in\mathrm{Gal}(k'/k)$ are implicit.
- $\tau:S\to+* S$ is explicit.
- `hβ`: $\beta(\sigma)(u)=\tau(u)$ for every unit $u$.
- `hτ`: $\tau\circ\mathrm{algebraMap}_{k'\to S}=\mathrm{algebraMap}_{k'\to S}\circ\sigma$.
- $j:G\to*S^\times$ is implicit, and `hj` says $j$ is injective.
- `h_range`: for a unit $u$, $u\in\operatorname{range}(j)\iff\beta(\sigma)(u)=u$.

Conclusion. There is $r:G\to S^\times\rtimes_\beta\mathrm{Gal}(k'/k)$ such that:
- (i) $r$ is a root choice for the projection `rightHom` onto $\mathrm{Gal}(k'/k)$, the element $\sigma$, and the map $\gamma\mapsto\mathrm{inl}(j\gamma)$ (`IsRootChoice`); and
- (ii) for every $k'$-subalgebra $B$ of $S$ and every $\gamma\in G$, if $j\gamma\in B$ then the left component of $r\gamma$, viewed in $S$, lies in $B$.

Proof.
1. Let $C=\mathbb Z/|G|$. Let $k'[C]$ be the group algebra. Let $s$ be the ring endomorphism of $k'[C]$ that applies $\sigma$ to coefficients.
2. For each $\gamma$, let $\mathrm{ev}_\gamma:k'[C]\to S$ be the $k'$-algebra map sending the basis element $c$ to $j(\gamma^{\mathrm{val}\,c})$. It is well defined because $\gamma^{|G|}=1$.
3. $\beta(\sigma)$ fixes $j\gamma$ by `h_range`. With `hβ` and `hτ`, this gives $\tau(\mathrm{ev}_\gamma z)=\mathrm{ev}_\gamma(sz)$, by linear induction on $z$.
4. `isTameAtLevel_gal σ` and `IsTameAtLevel.of_semiconj`, along $k'\to k'[C]$, show that $s$ acts tamely at level $1$ with $p=\operatorname{ord}(\sigma)$. This uses $s^{\operatorname{ord}\sigma}=1$.
5. Apply `IsTameAtLevel.exists_prod_range_pow_apply_eq`.
   - Finiteness of $k'[C]$ comes from `Module.finite_of_finite`.
   - The element used is the unit $x$ given by the generator $1\in C$. It is fixed by $s$, and $m=1$.
   - This produces a unit $z$ of $k'[C]$ with $\prod_{i<\operatorname{ord}\sigma}s^i(z)=x$.
6. Put $r\gamma=\langle \mathrm{ev}_\gamma(z),\sigma\rangle$.
7. By induction on $m$, $r(\gamma)^m=\langle\mathrm{ev}_\gamma(\prod_{i<m}s^i z),\sigma^m\rangle$. At $m=\operatorname{ord}\sigma$, the left part is $\mathrm{ev}_\gamma(x)=j\gamma$ and the right part is $1$. So $r(\gamma)^{\operatorname{ord}\sigma}=\mathrm{inl}(j\gamma)$.
8. If $j\gamma=u\,j\delta\,u^{-1}$ then $\mathrm{ev}_\gamma z=u\,\mathrm{ev}_\delta z\,u^{-1}$. This holds because $\mathrm{ev}$ is a sum of multiples of powers of $j$-values.
9. Root-choice fields:
   - `injective` follows from injectivity of $j$ and of `inl`.
   - `map_apply` holds by construction.
   - `map_conj` follows from step 8 with $u=jv$, using that $\beta(\sigma)$ fixes $jv$.
   - `mem_range_of_conj`:
     - Let $x=\langle u,\cdot\rangle$ conjugate $r\delta$ to $r\gamma$. Take $\operatorname{ord}\sigma$-th powers and left parts to get $j\gamma=u\,j\delta\,u^{-1}$.
     - Compare left parts of the conjugation relation, using step 8, to get $\beta(\sigma)u=u$.
     - By `h_range`, $u=j(a)$ for some $a$, so $x=\mathrm{inl}(ja)$.
10. For (ii), $\mathrm{ev}_\gamma z$ is a finite $k'$-linear combination of powers of $j\gamma$, so it lies in $B$ when $j\gamma$ does.

## D9. `New.instFiniteSemidirectProduct_lib`

An instance. For groups $G,\Gamma$ that are both finite and a homomorphism $\alpha:\Gamma\to*\mathrm{Aut}(G)$, the semidirect product $G\rtimes_\alpha\Gamma$ is finite. The proof transports finiteness along the bijection `equivProd` between the semidirect product and $G\times\Gamma$.

## D10. `New.finMean_ite`

A simp lemma, with classical decidability. Assume $G$ and $\Gamma$ are finite, and let $u,w:G\rtimes_\alpha\Gamma\to\mathbb C$. Then
$$\mathrm{finMean}\big(x\mapsto u(x)\text{ if }x.\mathrm{right}=1,\ w(x)\text{ otherwise}\big)=\mathrm{finMean}(w)+\frac{\mathrm{finMean}_{g\in G}u(\mathrm{inl}\,g)-\mathrm{finMean}_{g\in G}w(\mathrm{inl}\,g)}{|\Gamma|}.$$

Proof. Move the mean to $G\times\Gamma$ along `equivProd.symm` (`finMean_equiv`). Write both sides as finite sums over the product and split the conditional. Elements with trivial right component are exactly $\mathrm{inl}\,g$, since `equivProd.symm (g,1)` is `inl g`. Then simplify and clear the denominators.

## D11. `New.IsIrreducibleChar.extend_semidirect`

Hypotheses, in order ($G$ and $\Gamma$ finite; classical decidability):
- `hY`: $Y$ is an irreducible character of $G$.
- `h_stable`: $Y(\alpha_\sigma g)=Y(g)$ for all $\sigma\in\Gamma$ and $g\in G$.
- $\Phi:G\rtimes_\alpha\Gamma\to\mathbb C$, with `hΦ`: $\Phi\in\mathrm{virtualChars}_{\mathbb Z}(G\rtimes_\alpha\Gamma)$.
- `h_self`: $|\Gamma|\langle\Phi,\Phi\rangle=\langle\Phi\circ\mathrm{inl},\Phi\circ\mathrm{inl}\rangle+(|\Gamma|-1)$.
- $m\in\mathbb Z$, with `h_pair`: $\langle Y,\Phi\circ\mathrm{inl}\rangle=1+|\Gamma|\,m$.

Conclusion. The function $f$ on $G\rtimes_\alpha\Gamma$ defined by $f(x)=Y(x.\mathrm{left})$ if $x.\mathrm{right}=1$ and $f(x)=\Phi(x)$ otherwise is an irreducible character.

Proof. Let $I$ be the same function with $0$ in place of $\Phi$.
1. Both $f$ and $I$ are class functions. $Y$ and $\Phi$ are class functions, and $Y$ is $\alpha$-invariant.
2. Apply the first conjunct of `isIrreducibleChar_and_mem_virtualChars_and_exists_mul` (with $Z=\mathbb Z$) to $f$ and $I$. Four items remain to be checked.
3. $\langle I,f\rangle\neq0$ is a direct computation.
4. Norm condition: $\langle f,f\rangle=\langle\Phi,\Phi\rangle+(\langle Y,Y\rangle-\langle\Phi\circ\mathrm{inl},\Phi\circ\mathrm{inl}\rangle)/|\Gamma|$. This equals $1$ by $\langle Y,Y\rangle=1$ and `h_self`.
5. $0\le\mathrm{Re}\,f(1)$: here $f(1)=Y(1)$, which is the degree of a character.
6. Integrality. Let $\chi$ be a character with $\langle\chi,I\rangle\ne0$ satisfying the translate identity for $I$.
   - First, $\chi(\mathrm{inl}\,g)=\frac{\chi(1)}{Y(1)}Y(g)$ for all $g\in G$.
     - Compare the translate identity of $\chi$ at $\mathrm{inl}\,g$ with that of $Y$ (the irreducibility clause of `hY`) applied to the class function $\chi\circ\mathrm{inl}$.
     - Cancel the nonzero pairing $\langle\chi\circ\mathrm{inl},Y\rangle$.
     - $Y(1)\ne0$, since otherwise $Y$ would vanish identically, contradicting norm $1$.
   - By `IsChar.exists_classInner_eq`, obtain integers $N,M$ with $\langle\chi\circ\mathrm{inl},Y\rangle=N$ and $\langle\chi,\Phi\rangle=M$.
   - Then $\langle\chi,f\rangle=\langle\chi,\Phi\rangle+(\langle\chi\circ\mathrm{inl},Y\rangle-\langle\chi\circ\mathrm{inl},\Phi\circ\mathrm{inl}\rangle)/|\Gamma|$.
   - Proportionality gives $\langle\chi\circ\mathrm{inl},\psi\rangle=\overline{\chi(1)/Y(1)}\langle Y,\psi\rangle$. With $\langle Y,Y\rangle=1$, $\overline{\chi(1)/Y(1)}=N$. With `h_pair`, $\langle\chi\circ\mathrm{inl},\Phi\circ\mathrm{inl}\rangle=N(1+|\Gamma|m)$.
   - Hence $\langle\chi,f\rangle=M-Nm\in\mathbb Z$.

## D12. `New.IsRootChoice.apply_emb_eq_one`

No finiteness is needed. If $R$ is a root choice (`IsRootChoice`) for $\pi,\sigma,j,r$ and $\gamma\in G$, then $\pi(j\gamma)=1$.

Proof. By `pow_orderOf`, $j\gamma=r(\gamma)^{\operatorname{ord}\sigma}$. So $\pi(j\gamma)=\pi(r\gamma)^{\operatorname{ord}\sigma}=\sigma^{\operatorname{ord}\sigma}=1$, using `map_apply`.

## D13. `New.IsRootChoice.exists_conj_eq_of_map_eq`

Statement. Let $E$ and $G$ be finite, $R$ a root choice, and $s\in E$ with $\pi(s)=\sigma$. Then there are $x\in E$ and $\gamma\in G$ with $\pi(x)=1$ and $x\,r(\gamma)\,x^{-1}=s$.

Proof, via private helpers.
- By D12, $j$ maps $G$ into $\ker\pi$. Let $\mathrm{rangeInKer}$ be the image of $G$ in $\ker\pi$.
- Define `conjRoot` on $(\ker\pi/\mathrm{rangeInKer})\times G$ by $(c,\gamma)\mapsto\tilde c\,r(\gamma)\,\tilde c^{-1}$, where $\tilde c$ is the chosen representative. It lands in the fibre $\pi^{-1}\{\sigma\}$.
- The fibre has cardinality $|\ker\pi|$, because all fibres of $\pi$ are in bijection with the kernel.
- `conjRoot` is injective.
  - If two values agree, then $\tilde y^{-1}\tilde x$ conjugates $r\gamma$ to $r\delta$.
  - By `mem_range_of_conj` it lies in the range of $j$, so the cosets agree.
  - Then $r\delta=r\gamma$, so $j\delta=j\gamma$ by `pow_orderOf`, so $\delta=\gamma$.
- Cardinality: $|\text{fibre}|=|\ker\pi|=\text{index}\cdot|\mathrm{rangeInKer}|\le\text{index}\cdot|G|=|\text{domain}|$. So the injection is bijective.
- Take the preimage of $s$ under `conjRoot`. Use its representative and its $G$-component.

## D14. `New.IsRootChoice.index_mul_finMean_eq_classInner`

Statement. Let $E,G,\Gamma$ be finite, let $R$ be a root choice, let $h,g:E\to\mathbb C$ and $f,f':G\to\mathbb C$. Assume:
- `hh`: `DescendsOnCoset` for $h$ and $f$;
- `hg`: `DescendsOnCoset` for $g$ and $f'$;
- `hh_conj`: $h(xsx^{-1})=h(s)$ whenever $\pi x=1$;
- `hg_conj`: $g(xsx^{-1})=g(s)$ whenever $\pi x=1$.

Then, with classical decidability,
$$[E:\ker\pi]\cdot\mathrm{finMean}\big(s\mapsto\overline{h(s)}\,g(s)\text{ if }\pi(s)=\sigma,\ 0\text{ otherwise}\big)=\langle f,f'\rangle.$$

Proof.
1. Express the mean as a sum over $E$ divided by $|E|$. Restrict the sum to the fibre $\pi^{-1}\{\sigma\}$.
2. Reindex the fibre sum along the bijection `conjRoot` of D13.
3. Use $[E:\ker\pi]\cdot|\ker\pi|=|E|$ and the fibre cardinality $|\ker\pi|$ to cancel the cardinalities. The index is nonzero because $E$ is finite.
4. The summand at $(c,\gamma)$ is $\overline{h(\tilde c\,r\gamma\,\tilde c^{-1})}\,g(\tilde c\,r\gamma\,\tilde c^{-1})$. By the two conjugation invariances this is $\overline{h(r\gamma)}\,g(r\gamma)$. By the two descent hypotheses this is $\overline{f(\gamma)}\,f'(\gamma)$.
5. The sum over the quotient factor is constant, contributing a factor $|\ker\pi/\mathrm{rangeInKer}|$. After simplification the result is $\langle f,f'\rangle$.

## D15. `New.IsRootChoice.restrict_subgroup`

No finiteness is needed.

Statement. Let $R$ be a root choice for $(\pi,\sigma,j,r)$. Let $H\le E$ and $H_0\le G$ be subgroups with $j^{-1}(H)=H_0$ (`h_comap`). Assume `h_mem`: $r\gamma\in H$ for all $\gamma\in H_0$. Then the following data form a root choice, with $H_0$ in the role of $G$:
- the projection is $\pi$ restricted to $H$;
- the element is $\sigma$;
- the embedding is $j$ restricted to a homomorphism $H_0\to H$;
- the root function is $\gamma\mapsto r(\gamma)$, viewed as an element of $H$.

Proof. `injective`, `map_apply`, `pow_orderOf` and `map_conj` are inherited from $R$, because equality in subtypes is equality of underlying values. For `mem_range_of_conj`, let $u\in H$ with $\pi u=1$ conjugate $r\delta$ to $r\gamma$. Then $R$ gives $a\in G$ with $ja=u$. Since $u\in H$, $a\in j^{-1}(H)=H_0$. So $u$ is in the range of the restricted embedding.

## D16. `New.IsRootChoice.descendsOnCoset_comp`

Statement. Let $E,G$ be finite, $R$ a root choice, and $g:E\to\mathbb C$ with `h_inv`: $g(xsx^{-1})=g(s)$ whenever $\pi x=1$. Then `DescendsOnCoset` holds for $\pi,\sigma,j$, the function $g$, and the function $g\circ r$ on $G$.

Proof. Let $\pi s=\sigma$ and $s^{\operatorname{ord}\sigma}=j\gamma$.
1. Let $C$ be the centralizer of $j\gamma$ in $E$. Then $s\in C$, since $s$ commutes with its own power $j\gamma$.
2. For $\delta\in j^{-1}(C)$, $r\delta\in C$, by `map_conj` and injectivity of $j$.
3. Apply D15 with $H=C$ and $H_0=j^{-1}(C)$, then D13, to $s\in C$. This gives $x\in C$ and $\delta\in j^{-1}(C)$ with $\pi x=1$ and $x\,r\delta\,x^{-1}=s$.
4. Raising to the $\operatorname{ord}\sigma$-th power gives $x\,j\delta\,x^{-1}=j\gamma$.
5. $x$ commutes with $j\gamma$, so $j\delta=j\gamma$, hence $\delta=\gamma$ by injectivity.
6. Therefore $g(s)=g(x\,r\delta\,x^{-1})=g(r\delta)=g(r\gamma)$, using `h_inv`.

## D17. `New.DescendsOnCoset.induce`

Hypotheses, in order:
- $\Gamma$ finite.
- $R$: a root choice for $(\pi,\sigma,j,r)$.
- `h_class`: $h$ is a class function on $E'$.
- A function $\rho_0:G'\to G$.
- A homomorphism $j':G'\to* E'$ (implicit), with `h_comm`: $\rho(j'\gamma)=j(\rho_0\gamma)$ for all $\gamma\in G'$.
- $f:G'\to\mathbb C$ and $r':G'\to E'$ (implicit).
- $R'$: a root choice for $(\pi\circ\rho,\sigma,j',r')$.
- `h_lift`: `DescendsOnCoset` for $\pi\circ\rho,\sigma,j'$, with the pair $(h,f)$.
- $F:G\to\mathbb C$, with `hF_class`: $F$ is a class function.
- `hF`: for every class function $\chi$ on $G$, $\langle F,\chi\rangle=\langle f,\chi\circ\rho_0\rangle$.

Conclusion. `DescendsOnCoset` holds for $\pi,\sigma,j$ with the pair $(\operatorname{induceClassFn}_\pi(\rho,h),\,F)$.

Proof. Fix $s,\gamma$ with $\pi s=\sigma$ and $s^{\operatorname{ord}\sigma}=j\gamma$. Write $c(t)=\operatorname{conjCount}_\pi(s,t)$.
1. By D5, $c$ is unchanged when its argument is conjugated by an element of $\ker\pi$. By D5 again, $\operatorname{conjCount}_\pi(\cdot,t)$ is unchanged when its first argument is conjugated by an element of $\ker\pi$.
2. The function $t\mapsto\overline{c(\rho t)}\,h(t)$ on $E'$ equals the same expression cut off to $\pi\rho t=\sigma$. This holds because $c(t)=0$ unless $\pi t=\pi s=\sigma$.
3. `DescendsOnCoset` holds for $\pi\circ\rho$, $\sigma$, $j'$, the pair $(c\circ\rho,\ c\circ r\circ\rho_0)$. Given $t,\delta$ with $\rho(t)^{\operatorname{ord}\sigma}=j(\rho_0\delta)$ (by `h_comm`), apply D16 to $c$, at $\rho t$ and $\rho_0\delta$.
4. Apply D14 to $R'$ with this and `h_lift`. The result is $\operatorname{induceClassFn}_\pi(\rho,h)(s)=\langle c\circ r\circ\rho_0,\ f\rangle$.
5. For every $\delta\in G$, $c(r\delta)=\operatorname{conjCount}_\pi(r\gamma,r\delta)$. This is D16 applied to $t\mapsto\operatorname{conjCount}_\pi(t,r\delta)$, with the first-argument invariance from step 1.
6. A private helper shows that $\operatorname{conjCount}_\pi(r\gamma,r\delta)$ is the number of $v\in G$ with $\delta=v^{-1}\gamma v$. It reindexes the sum over $E$ along the injection $j$. It uses D12, `map_conj`, `mem_range_of_conj`, and injectivity of $r$ (which follows from `pow_orderOf` and injectivity of $j$).
7. $c\circ r$ is a class function on $G$.
8. By steps 5–6 and since $F$ is a class function, $\sum_\delta\overline{c(r\delta)}\,F(\delta)=|G|\,F(\gamma)$. So $\langle c\circ r,F\rangle=F(\gamma)$.
9. Conclude with the chain
   $$\operatorname{induceClassFn}_\pi(\rho,h)(s)=\langle c\circ r\circ\rho_0,f\rangle=\overline{\langle f,c\circ r\circ\rho_0\rangle}=\overline{\langle F,c\circ r\rangle}=\langle c\circ r,F\rangle=F(\gamma).$$
   - The first equality is step 4.
   - The second and fourth are conjugate symmetry of the inner product, using that $c$ is real-valued.
   - The third is `hF` applied to the class function $c\circ r$ (step 7).
   - The last is step 8.
