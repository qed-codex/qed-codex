---
module: "src/Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d98d87628f7b616c892f911a25c7a4ed3714a0ad91fa83d2007fa3c81f5de2a5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 10, "verified": 6, "wrong": 3}
---

# Setting

- The module lies inside a `noncomputable section` in the namespace `New.Variety`. It has two parts: "DividedPowerEnvelope" (D1–D13) and "DividedPowerLine" (D14–D19).
- The `CategoryTheory`/`CommAlgCat`/`Ideal`/`Quotient`/`Nat`/`Function`/`Algebra`/`TensorProduct`/`Perfection`/`WittVector` namespaces are open in the first part. `Module`, `Submodule`, `Nat`, `Polynomial`, `Function`, `Set`, `Algebra`, `LinearMap`, `TensorProduct` and similar are open in the second. These only affect notation and name resolution.
- Ambient variables of the first part:
  - $p\in\mathbb N$, with the class `ThePrime p` available (it says $p$ is prime).
  - $S:\mathrm{Type}$ and $T:\mathrm{Type}_u$ (any universe) are commutative rings, with $S\to T$ an algebra structure.
  - A point $x\in T$.
  - A type $M$ (any universe) that is a commutative monoid with `PerfectRing M p`, i.e. $m\mapsto m^p$ is bijective on $M$.
  - An explicit $E:\mathrm{CrysTest}\,S$. This is a $p$-torsion-free, $p$-adically complete commutative $S$-algebra, viewed as an object of the full subcategory `CrysTest S`.
  - Later in the first part, $S$ becomes an explicit argument and a set $J\subseteq T$ is an explicit argument.
  - Each declaration uses only those of these variables that it mentions.
- Ambient variables of the second part:
  - $p$ with `ThePrime p`.
  - $A:\mathrm{Type}$, a commutative ring.
  - An explicit $B:\mathrm{CrysTest}\,A$, whose underlying ring is also written $B$.
  - $T,I$ of arbitrary universe, with $T$ a commutative ring and an algebra over $B$.
- When $E:\mathrm{CrysTest}\,A$ is used as a ring or $A$-algebra, it means its underlying object (see D7). Natural-number casts $p$, $n!$ into rings are the usual ones.
- $\mathrm{End}_B E$ is the ring of $B$-linear endomorphisms of $E$.
- Scalars act on endomorphisms pointwise. Elements of $A$ or $B$ act by scalar multiplication. An element $v\in E$ acts by $f\mapsto (x\mapsto v\cdot f(x))$ when $E$ is a commutative $B$-algebra.

---

## D1. `New.Variety.frobModPd`

**Parameters.** $p$ and $S$ implicit, `ThePrime p`, and an assumption `Fact ¬IsUnit (p:S)`.

**Definition.** A ring homomorphism
$$S/\mathfrak d(S)\longrightarrow \mathrm{ModP}\,S\,p\ (=S/(p)),$$
where $\mathfrak d(S)=$ `pdIdeal S`. It is obtained by the universal property of the quotient from the composite $S\to S/(p)\xrightarrow{\text{Frobenius}}S/(p)$, i.e. $x\mapsto x^p \bmod p$.

**Well-definedness.** If $x\in\mathfrak d(S)$ then $p!\mid x^p$. Since $p\mid p!$, we get $p\mid x^p$, so $x^p=0$ in $S/(p)$.

## D2. `New.Variety.IsCompleteTorsionFree.p_mem_pdIdeal`

**Statement.** Let $S$ be a ring with `IsCompleteTorsionFree S` (hypothesis `h`). Then $p\in\mathfrak d(S)$, i.e. $n!\mid p^n$ in $S$ for all $n$.

**Proof.**
1. Fix $n$ and write $n!=p^{v}\cdot m$ with $v=v_p(n!)$ and $m=n!/p^v$ coprime to $p$.
2. Coprimality gives $a,b$ in $S$ with $pa+bm=1$ in $S$.
3. By completeness, $p$ lies in the Jacobson radical of $S$, so $p\cdot(-a)+1=bm$ is a unit.
4. Hence $m$ is a unit, and $n!\mid p^v$.
5. Since $v_p(n!)\le n$, we have $p^v\mid p^n$. Combine.

## D3. `New.Variety.IsCompleteTorsionFree.isLocalHom_pdQuotientMk`

**Statement.** If `IsCompleteTorsionFree S`, then the quotient map $S\to S/\mathfrak d(S)$ is a local homomorphism.

**Proof.** Use the criterion that a surjection whose kernel lies in the Jacobson radical is local.
1. Let $x\in\mathfrak d(S)$. Then $p!\mid x^p$ and $p\mid p!$, so $x^p\in(p)$.
2. By completeness $(p)\subseteq\mathrm{Jac}(S)$, so $x^p\in\mathrm{Jac}(S)$.
3. The Jacobson radical is a radical ideal, so $x\in\mathrm{Jac}(S)$.

## D4. `New.Variety.IsCompleteTorsionFree.monoidHom_lift_bijective`

**Statement.** Let $M$ be a commutative monoid with `PerfectRing M p`, and assume `IsCompleteTorsionFree S`. Then the map
$$(M\to^* S)\to (M\to^* S/\mathfrak d(S)),\qquad f\mapsto \mathrm{mk}\circ f$$
is bijective (here $\to^*$ means monoid homomorphisms).

**Proof.**
1. Reduce to $S$ nontrivial.
2. Build an equivalence $\mathrm{modP}:(M\to^*\mathrm{Perfection}\,S\,p)\simeq(M\to^* S/(p))$. It comes from the identification $\mathrm{Perfection}\,S\,p\simeq S/(p)$ as monoids and from the `liftMonoidHom` equivalence.
3. Since $(p)\le\mathfrak d(S)$ (D2), there is a reduction $\mathrm{red}:S/(p)\to S/\mathfrak d(S)$.
4. Check $\mathrm{frobModPd}(\mathrm{red}\,y)=y^p$ and $\mathrm{red}(\mathrm{frobModPd}\,y)=y^p$.
5. Define $\mathrm{modDp}:(M\to^* S/(p))\simeq(M\to^* S/\mathfrak d(S))$ as follows.
   - The forward map is $f\mapsto \mathrm{red}\circ f$.
   - The inverse is $x\mapsto \mathrm{frobModPd}\circ x\circ(\text{$p$-th root on }M)$.
   - The two compositions are the identity because $x(\sqrt[p]m)^p=x(m)$.
6. The `liftMonoidHom` equivalence $(M\to^*S)\simeq(M\to^*\mathrm{Perfection}\,S\,p)$, followed by $\mathrm{modP}$ and $\mathrm{modDp}$, equals the map in question. Hence the map is bijective.

## D5. `New.Variety.IsCompleteTorsionFree.existsUnique_witt_lift`

**Statement.** Assume `IsCompleteTorsionFree S`. Let $b$ be a commutative ring (any universe) with `PerfectRing b p`. Assume $(p:b)=0$ and let $f:b\to S/\mathfrak d(S)$ be a ring homomorphism. Then there is a unique ring homomorphism $g:W_p(b)\to S$ with
$$\mathrm{mk}(g(x))=f(x.\mathrm{coeff}\,0)\quad\text{for all }x\in W_p(b).$$

**Proof.**
1. If $S$ is a subsingleton, the unique map to $S$ works, by a direct check.
2. Otherwise $b$ is nontrivial, since $\mathrm{frobModPd}\circ f$ is a ring map out of $b$ into a nontrivial ring. Also $b$ has characteristic $p$.
3. **Existence.**
   - Put $\mathrm{toTilt}=\mathrm{pthRoot}\circ\mathrm{lift}(\mathrm{frobModPd}\circ f):b\to \mathrm{PreTilt}\,S\,p$.
   - Take $g=\theta\circ W(\mathrm{toTilt})$, where $\theta$ is `fontaineTheta`.
   - Use `mk_fontaineTheta` to compute $\mathrm{mk}(g x)$ as $\mathrm{red}(\mathrm{frobModPd}(f(r)))=f(r)^p=f(x.\mathrm{coeff}\,0)$, where $r=\mathrm{Frob}^{-1}(x.\mathrm{coeff}\,0)$.
4. **Uniqueness.** Two solutions $g,g'$ agree after composing with the Teichmüller map, by injectivity in D4. Then `wittVector_ringHom_ext_of_teichmuller` (with $S$ $p$-adically Hausdorff) gives $g=g'$.

## D6. `New.Variety.IsCompletionBijective.comp_bijective`

**Parameters.** $p:\mathbb N$ (no primality assumed), $S$, and $C,W,X$ commutative $S$-algebras.

**Statement.** Let $\kappa:C\to W$ be a morphism of $S$-algebras. Assume `IsCompletionBijective p κ.hom.toLinearMap`, i.e. $\kappa$ induces a bijection of $p$-adic completions. Assume $X$ is $(p)$-adically complete as a ring. Then precomposition
$$(W\to X)\to(C\to X),\quad g\mapsto\kappa\gg g$$
is bijective on morphisms of $S$-algebras.

**Proof.**
1. $X$ is $p$-adically complete over $S$ (`isAdicComplete_over_base`).
2. `IsCompletionBijective.linearMap_comp_bijective` gives that $G\mapsto G\circ\kappa$ is bijective on $S$-linear maps $W\to X\to$ maps $C\to X$.
3. Injectivity on algebra maps follows, since an algebra map is determined by its linear map.
4. Surjectivity: given $f$, take a linear $G$ with $G\circ\kappa=f$.
   - Multiplicativity is proved first for products $\kappa t\cdot\kappa u$.
   - Then $G(\kappa t\cdot y)=G(\kappa t)G(y)$ for all $y$, by injectivity of precomposition applied to the two linear maps $G\circ(\text{mul by }\kappa t)$ and $(\text{mul by }G\kappa t)\circ G$.
   - Then, using commutativity, $G(xy)=G(x)G(y)$ for all $x,y$.
   - Also $G(1)=G(\kappa 1)=1$.
   - So $G$ is an algebra map, and $\kappa\gg G=f$.

## D7. `New.Variety.instCoeSortCrysTestType`

**Statement.** An instance `CoeSort (CrysTest S) Type`. An object $E$ of `CrysTest S` is coerced to the underlying type of its `obj` (the commutative $S$-algebra).

## D8. `New.Variety.instHasUniqueDivCarrierObjCommAlgIsCompleteTorsionFree`

**Statement.** For $E:\mathrm{CrysTest}\,S$, an instance of `HasUniqueDiv E`. The field that is verified is that for every $n\ne 0$, $a\mapsto n\cdot a$ is injective on $E$.

**Proof.**
1. By D2, $n!\mid p^n$ in $E$.
2. Also $n!=n\cdot(n-1)!$.
3. $p$ is a non-zerodivisor in $E$, so $p^n$ is as well.
4. If $n x=n y$, then $n!(x-y)=0$, hence $p^n(x-y)=0$, so $x=y$.

## D9. `New.Variety.CrysTest.p_eq_zero_mod_pdIdeal`

**Statement.** For $E:\mathrm{CrysTest}\,S$ (explicit), the element $p\in E/\mathfrak d(E)$ is $0$.

**Proof.** The class is zero iff $p\in\mathfrak d(E)$, which is D2 applied to the property of $E$.

From here on, $S$ and a subset $J\subseteq T$ are explicit variables.

## D10. `New.Variety.preEnvelope`

**Parameters.** $T$ a commutative ring (any universe, implicit) and $J\subseteq T$ (explicit).

**Definition.** A $T$-subalgebra of $T\otimes_{\mathbb Z}\mathbb Q$: the $T$-subalgebra generated by the elements $x^n\otimes (n!)^{-1}$ with $x\in J$, $n\in\mathbb N$.

## D11. `New.Variety.Envelope`

**Parameters.** `ThePrime p`, $S$ explicit, $T$ (now necessarily in `Type`, so that the subalgebra lies in `Type`) with $S\to T$ an algebra, and $J\subseteq T$ explicit.

**Definition.** An abbreviation, an object of `CrysTest S`.
- Its underlying commutative $S$-algebra is the $p$-adic completion `PrincipalCompletion (preEnvelope J) p` of `preEnvelope J`. The $S$-algebra structure goes through $S\to T\to$ `preEnvelope J`.
- Its property (completeness and torsion-freeness) comes from `isCompleteTorsionFree_completion`. It remains to show $p$ is a non-zerodivisor on `preEnvelope J`. This holds because $1\otimes p$ is a unit of $T\otimes\mathbb Q$ (as $p$ is invertible in $\mathbb Q$). Hence multiplication by it is injective on elements of the subalgebra.

## D12. `New.Variety.Envelope.existsUnique_lift`

**Statement.** Let $B:\mathrm{CrysTest}\,S$ and let $h:T\to B$ be an $S$-algebra map. Assume that for all $x\in J$, $h(x)\in\mathfrak d(B)$. Then there exists a unique morphism $g:\mathrm{Envelope}\,S\,J\to B$ in `CrysTest S` with
$$g\circ(\text{structure map }T\to \mathrm{Envelope}\,S\,J)=h.$$

**Proof.**
1. Make $B$ a $T$-algebra via $h$.
2. Show that $\mathrm{rTensor}\,\mathbb Q(h)$ maps `preEnvelope J` into the image of $B\to B\otimes\mathbb Q$.
   - It suffices to check generators.
   - For $x\in J$, $h(x)^n=n!\,c$ in $B$, so $x^n\otimes(n!)^{-1}\mapsto c\otimes 1$.
3. $B\to B\otimes\mathbb Q$ is injective, so we get a $T$-algebra map $F:\mathrm{preEnvelope}\,J\to B$.
4. By `isCompletionBijective_completion` and D6, applied with $X=B$ (complete), there is a unique $S$-algebra map $G$ from the completion to $B$ extending $F$.
5. **Existence.** $G$ satisfies the required identity, using $F(\text{image of }t)=h(t)$.
6. **Uniqueness.** Suppose $G'$ also satisfies the identity.
   - To show $G'$ and $G$ agree on `preEnvelope J`, take $x$ there. By localization surjectivity, $n x=$ the image of some $t\in T$ for an integer $n\neq0$.
   - Apply $G'$ and use $G'(t)=h(t)$.
   - Since integer multiplication by $n\ne0$ is injective on $B$, $G'x=Fx$.
   - Then the uniqueness part of step 4 gives $G'=G$.

## D13. `New.Variety.Envelope.algebraMap_mem_pdIdeal`

**Statement.** For $x\in J$ (hypothesis `hx`), the image $\mathrm{algebraMap}(x)$ of $x$ in $\mathrm{Envelope}\,S\,J$ lies in $\mathfrak d(\mathrm{Envelope}\,S\,J)$.

**Proof.**
1. By `pdIdeal_le_comap` applied to the map `preEnvelope J` → Envelope, it suffices to prove that the image of $x$ lies in $\mathfrak d(\mathrm{preEnvelope}\,J)$.
2. For each $n$, the element $x^n\otimes(n!)^{-1}$ lies in `preEnvelope J` (it is a generator).
3. Multiplied by $n!$, it equals $x^n\otimes 1$, so $n!\mid x^n$.

---

## D14. `New.Variety.exists_preEnvelope_basis`

**Setting.** $B:\mathrm{CrysTest}\,A$, $T$ a $B$-algebra, and `preEnvelope {z}` regarded as a $B$-module through $T$.

**Statement.** Let $z\in T$. Let $b$ be a $B$-basis of $T$ indexed by $I\times\mathbb N$. Let $u:I\to T$, $v\in T$ and $t\in B$ satisfy
- $b(a,n)=u_a v^n$ for all $a,n$ (`hb`);
- $t-v=z$ (`hz`), where $t$ is mapped into $T$.

Then there exist $y:\mathbb N\to\mathrm{preEnvelope}\{z\}$ and a $B$-basis $c$ of $\mathrm{preEnvelope}\{z\}$ indexed by $I\times\mathbb N$ such that
- $c(a,n)=u_a\,y_n$ for all $a,n$;
- $z^n=n!\,y_n$ for all $n$, as elements of `preEnvelope {z}`.

**Proof.**
1. Define the $B$-linear map $F:T\to T$ by $F(u_a v^n)=u_az^n$.
2. $F\circ F=\mathrm{id}$.
   - On basis elements, $u_a(t-w)^n=\sum_i\mathrm{coeff}_i((C t-X)^n)\,u_aw^i$.
   - Evaluating at $w=v$ gives $F(u_az^n)=u_a(t-z)^n=u_av^n$.
3. Hence $b'=b\circ F$ is also a basis, with $b'(a,n)=u_az^n$.
4. Put $y_n=z^n\otimes(n!)^{-1}$.
   - Then $z^n=n!\,y_n$.
   - Also $y_ny_m=\binom{n+m}{n}y_{n+m}$.
5. Put $w(a,n)=u_a y_n$.
6. **Linear independence of $w$.** Map to $T\otimes\mathbb Q$ (injective), and apply the coordinate functional $b'.\mathrm{coord}\,i$ followed by multiplication by $i_2!$.
7. **Spanning.**
   - The span of the $w$ is shown to contain every $b'_i\cdot x$ for $x$ in the monoid generated by the $y_n$. This uses $y_ny_m=\binom{n+m}{n}y_{n+m}$ and induction on the monoid.
   - Using that $b'$ spans $T$ and that the generators span the subalgebra, this gives all of `preEnvelope {z}`.
8. Conclude with `Basis.mk`.

## D15. `New.Variety.exists_map_dividedPow_succ`

**Statement.** Let $E:\mathrm{CrysTest}\,A$ and let $\gamma:E\to E$ be a ring homomorphism. Let $x,z\in E$ and $y:\mathbb N\to E$ satisfy
- $x^n=n!\,y_n$ for all $n$ (`hy`);
- $\gamma(x)=x+p^3z$ (`hγ`).

Then for every $n$ there is $w\in E$ with
$$\gamma(y_{n+1})=y_{n+1}+p^3z\,(y_n+p\,w).$$

**Proof.**
1. In $E[X]$ the element $Cx+X\cdot Cp$ lies in $\mathfrak d(E[X])$. This uses `pdIdeal_le_comap` for $C$, the membership $p\in\mathfrak d(E)$ (D2), and closure of $\mathfrak d$ under sums and multiples.
2. So $(Cx+XCp)^{n+1}=(n+1)!\,P$ for some $P\in E[X]$.
3. Cancel $(n+1)!$ using injectivity of $(n+1)!\cdot$ on $E$ (D8).
   - $P(0)=y_{n+1}$.
   - $P'(0)=p\,y_n$ (differentiate the identity).
   - $P(p^2z)=\gamma(y_{n+1})$, since $(x+p^3z)^{n+1}=(n+1)!\,\gamma(y_{n+1})$ and also $=(n+1)!\,P(p^2z)$.
4. By the binomial expansion $P(0+h)=P(0)+P'(0)h+h^2k$ with $h=p^2z$, we get $\gamma(y_{n+1})=y_{n+1}+p^3z\,y_n+p^4z^2k$.
5. Take $w=zk$.

## D16. `New.Variety.IsCompleteTorsionFree.bijective_one_sub_smul`

**Statement.** Let $E$ be a $B$-algebra with `IsCompleteTorsionFree E`, and let $W\in\mathrm{End}_BE$. Then $1-p\cdot W$ is bijective on $E$.

**Proof.**
1. $E$ is derived $p$-complete, i.e. $\mathrm{shiftDiff}$ is bijective (`isDerivedComplete`).
2. **Injectivity.** If $(1-pW)x=(1-pW)z$, then the sequences $(W^ix)_i$ and $(W^iz)_i$ have the same image under $\mathrm{shiftDiff}$. Injectivity of $\mathrm{shiftDiff}$ gives equal sequences, and the $0$-th term gives $x=z$.
3. **Surjectivity.** Apply `exists_apply_eq_of_approx` with $f=1-pW$ and $g=\mathrm{id}$. The approximation hypothesis holds since $x=(1-pW)x+p\cdot Wx$.

## D17. `New.Variety.koszulExact_of_bijective_sub`

**Statement.** Let $K$ be a commutative ring and $M,N$ be $K$-modules. Let $m:N\to M$ and $\kappa,\kappa':M\to N$ be $K$-linear. Let $\gamma,S,G,V\in\mathrm{End}_KM$. Assume
- $\kappa\circ m=\mathrm{id}$;
- $\gamma\circ m=m$;
- $\gamma\circ S-S$ is bijective;
- $V$ is bijective;
- $m\circ\kappa'-V=S\circ G$.

Then `KoszulExact m γ` holds: $m$ is injective, every fixed point of $\gamma$ lies in the range of $m$, and $\gamma-\mathrm{id}$ is surjective.

**Proof.**
- $m$ is injective since $\kappa$ is a left inverse.
- **Fixed points.** Let $\gamma z=z$ and write $z=Vx$.
  - From $S(Gx)=m\kappa'x-Vx$ and $\gamma m\kappa'x=m\kappa'x$, we get $(\gamma S-S)(Gx)=0=(\gamma S-S)(0)$.
  - Hence $Gx=0$, so $m\kappa'x=Vx=z$.
- **Surjectivity.** Given $z$, pick $x$ with $(\gamma S-S)x=z$. Then $(\gamma-\mathrm{id})(Sx)=z$.

## D18. `New.Variety.koszulExact_baseChange_of_sub_comp_eq_smul`

**Parameters.**
- $K:\mathrm{Type}$, a commutative ring and $A$-algebra.
- $E:\mathrm{CrysTest}\,A$ with $E$ a $B$-algebra and `IsScalarTower A B E`.
- $v\in E$, $t\in B$, $q\in A$.
- Hypotheses: `hv_unit : IsUnit v` and `hq_unit : IsUnit (algebraMap A K q)`.
- $\gamma:E\to E$ a $B$-algebra map.
- $\kappa:E\to B$ $B$-linear, and $S,G,W\in\mathrm{End}_BE$.

**Hypotheses.** In order:
- $\kappa\circ\iota=\mathrm{id}$, where $\iota=\mathrm{Algebra.linearMap}\,B\,E:B\to E$.
- $\gamma\circ\iota=\iota$.
- $\gamma\circ S-S=q\cdot v\cdot(1-p\cdot W)$.
- $\iota\circ(q\cdot t\cdot\kappa)-q\cdot v\cdot 1=S\circ G$.

**Conclusion.** `KoszulExact` holds for $i=$ the map $\mathrm{ULift}(K\otimes_AB)\to\mathrm{ULift}(K\otimes_AE)$ induced by $\mathrm{id}_K\otimes\iota$ (with $\iota$ viewed $A$-linearly). Here $g=$ the map induced by $\mathrm{id}_K\otimes\gamma$ on $\mathrm{ULift}(K\otimes_AE)$. The ULifts are to universe 1.

**Proof.**
1. Write $\mathrm{bc}(f)=\mathrm{id}_K\otimes f$ for a $B$-linear $f$ regarded as $A$-linear.
2. For any $W'\in\mathrm{End}_BE$, $\mathrm{bc}(q v(1-pW'))$ is bijective.
   - $v\cdot(1-pW')$ is bijective, since $v$ is a unit and $1-pW'$ is bijective by D16. Tensoring a bijection with $\mathrm{id}_K$ keeps it bijective.
   - $\mathrm{bc}(q\cdots)$ is this map followed by multiplication by the unit $\mathrm{algebraMap}\,q$.
3. Apply D17 (over the ring $K$, with $N=K\otimes B$, $M=K\otimes E$). Take
   - $m=\mathrm{bc}\,\iota$;
   - $\kappa=\mathrm{bc}\,\kappa$ and $\kappa'=\mathrm{bc}(q t\kappa)$;
   - $\gamma=\mathrm{bc}\,\gamma$;
   - $S,G$ replaced by their $\mathrm{bc}$;
   - $V=\mathrm{bc}(qv\cdot 1)$.
4. The hypotheses of D17 hold:
   - the first two identities by functoriality of base change;
   - bijectivity of $\gamma S-S$ from the third hypothesis and step 2 with $W'=W$;
   - bijectivity of $V$ from step 2 with $W'=0$;
   - the last identity by applying $\mathrm{bc}$ to the fourth hypothesis.
5. Translate the conclusion through the ULift wrappers.

## D19. `New.Variety.koszulExact_pd_line`

**Parameters.**
- $K$, $E$ as in D18, with $E$ a $B$-algebra and `IsScalarTower A B E`.
- The index type $I$ has a zero element.
- $b$ is a $B$-basis of $T$ indexed by $I\times\mathbb N$.
- $j:T\to E$ is $B$-linear.
- $u:I\to E$, $y:\mathbb N\to E$, $v\in E$, $t\in B$, $q\in A$.
- $\gamma:E\to E$ is a $B$-algebra map.

**Hypotheses.** In order:
- `hj`: `IsCompletionBijective p j`.
- `hb`: $j(b(a,n))=u_ay_n$.
- `hy`: $(t-v)^n=n!\,y_n$ in $E$ (with $t$ mapped into $E$).
- `hv_unit`: $v$ is a unit.
- `hu_zero`: $u_0=1$.
- `hq_dvd`: $p^3\mid q$ in $A$.
- `hq_unit`: $q$ maps to a unit of $K$.
- `hγv`: $\gamma(v)=(q+1)\cdot v$.
- `hγu`: for each $a\ne0$ there is $\eta\in A$ with $\gamma(u_a)=(\eta+1)\cdot u_a$ and $p\eta\mid q$.

**Conclusion.** The same `KoszulExact` statement as in D18, for the base-changed structure map $B\to E$ and the base change of $\gamma$.

**Proof.**
1. Choose $\eta_a$ and $c_a$ with $q=p\,\eta_a\,c_a$ for $a\ne0$. Write $q=p^3d$.
2. $E$ and $B$ are $(p)$-adically complete. Also $y_0=1$.
3. **Taylor step.**
   - $\gamma(t-v)=(t-v)+p^3(-d)v$.
   - Apply D15 with $x=t-v$ and $z=-dv$.
   - This gives, for each $n$, a $w_n\in E$ with $\gamma(y_{n+1})=y_{n+1}-q v\,(y_n+p w_n)$.
4. **Extension.** Since precomposition with $j$ is bijective on linear maps $E\to E$ (`linearMap_comp_bijective`, $E$ complete), every function $g:I\times\mathbb N\to E$ gives a linear $F_g:E\to E$ with $F_g(jx)=b.\mathrm{constr}(g)(x)$. Likewise there is $\kappa:E\to B$ with $\kappa(jx)=b.\mathrm{repr}\,x\,(0,0)$.
5. Define endomorphisms of $E$ through this extension, by their values on $(a,n)$:
   - $S$: $-y_{n+1}$ if $a=0$; otherwise $p\cdot(c_a\cdot v)\cdot j(b(a,n))$.
   - $W$: the negative of the extension of the following. If $a=0$, take $w_n$. Otherwise take $(c_a\cdot\gamma(u_a))\cdot\bigl(y_n-\gamma(v)\cdot r_n\bigr)$, with $r_0=0$ and $r_{k+1}=y_k+p\,w_k$.
   - $G$: if $a=0$, take $-q\cdot j\bigl((n+1)\,b(a,n)-s_n\bigr)$, with $s_0=0$ and $s_{k+1}=t\cdot b(a,k)$. Otherwise take $-\eta_a\cdot j(b(a,n))$.
6. Verify the hypotheses of D18. Let $m=\mathrm{Algebra.linearMap}\,B\,E$.
   - $\gamma\circ m=m$, since $\gamma$ is a $B$-algebra map.
   - $\kappa\circ m=\mathrm{id}$, from the defining property of $\kappa$ applied to $b(0,0)$, using $u_0=1$ and $y_0=1$.
   - $\gamma S-S=qv(1-pW)$.
     - By injectivity of precomposition with $j$, it suffices to check on each $b(a,n)$.
     - The check uses the Taylor step, $\gamma$'s action on $u_a$ and $v$, and the relations $q=p^3d$ and $q=p\,\eta_a\,c_a$.
     - There are four cases: $a=0$ or not, and $n=0$ or successor.
   - $m\circ(q t\kappa)-qv\cdot1=S\circ G$.
     - The same injectivity applies. Check on each $b(a,n)$ after multiplying by $n!$, which is injective by D8.
     - Use $(t-v)^{n+1}=(n+1)\,n!\,y_{n+1}$.
7. Apply D18 to conclude.
