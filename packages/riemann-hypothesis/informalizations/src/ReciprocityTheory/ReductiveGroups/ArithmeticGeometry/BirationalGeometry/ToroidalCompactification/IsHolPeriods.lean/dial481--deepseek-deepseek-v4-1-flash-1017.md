---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/IsHolPeriods.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsDerivAt0"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "54911810f73812f0d1e20ed4d6852333377917812000ac267e5738b3647003a2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 5, "verified": 1, "wrong": 2}
---

# Setting

This is a noncomputable section in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`.

The ambient variables are

$$
E:\mathrm{Type},\quad [\mathrm{Field}\ E],\quad [\mathrm{NumberField}\ E],\quad [\mathrm{NumberField.IsCMField}\ E],\quad H:\mathrm{Host}\ E.
$$

Here $E$ lies in $\mathrm{Type}$ (universe $0$); schemes written $\mathrm{Scheme}.{0}$ also lie in $\mathrm{Type}$. The reference structures `Datum H` and `Moduli D l` lie in $\mathrm{Type}\,1$, so the new structure `FamilyUnif` below also lies in $\mathrm{Type}\,1$. For $S:\mathrm{Scheme}.{0}$ and $G:\mathrm{Over}\ S$, the reference type `RigLB G` lies in $\mathrm{Type}\,1$.

The namespaces `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi` are open. We write $\mathrm{Sp}(R)$ for `Sp R`, $\mathrm{spMap}$ for `spMap`, $\mathrm{valAt}'$ for `valAt'`, $\mathrm{hermForm}$ for `hermForm`, $\mathrm{thetaChar}$ for `thetaChar`, $\mathrm{omegaStd}$ for `omegaStd`, $\mathrm{WeilIs}$ for `Out.WeilIs`, $\mathrm{unitOn}$ for `unitOn`, and $\mathrm{toUnit}$ for the evident unit morphism.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTypeFn`

This defines a proposition. It takes an explicit host parameter $H:\mathrm{Host}\ E$, explicit natural numbers $p,q$, an implicit natural number $g$, and an explicit family

$$
ty:\mathrm{Fin}\ g\to (E\to^{+*}\mathbb C).
$$

The proposition `IsTypeFn H p q ty` says that for every ring homomorphism $\tau:E\to^{+*}\mathbb C$,

$$
\tau(H.rt)=\tau_0
\implies
\operatorname{Nat.card}\{i:\mathrm{Fin}\ g\mid ty(i)=\tau\}=p,
$$

and

$$
\tau(H.rt)\neq \tau_0
\implies
\operatorname{Nat.card}\{i:\mathrm{Fin}\ g\mid ty(i)=\tau\}=q,
$$

where $H.rt$ is viewed in $E$, and $\tau_0$ is the complex number `H.rt0`.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsPeriod`

This defines a proposition. It takes an explicit datum $D:\mathrm{Datum}\ H$, an implicit natural number $g$, an explicit family

$$
ty:\mathrm{Fin}\ g\to (E\to^{+*}\mathbb C),
$$

and an explicit additive homomorphism

$$
P:D.La\to^{+}(\mathrm{Fin}\ g\to\mathbb C).
$$

The proposition `IsPeriod D ty P` is the conjunction of five conditions.

1. For every $a:\mathfrak O_E$, $x:D.La$, and $i:\mathrm{Fin}\ g$,
   

$$
P(a\cdot x)_i=ty_i(a_E)\,P(x)_i,
$$

   where $a_E$ is $a$ viewed in $E$.

2. The map $P$ is injective.

3. The range of $P$ is discrete as a subset of $\mathrm{Fin}\ g\to\mathbb C$.

4. The real span of the range of $P$ is the whole space:
   

$$
\operatorname{span}_{\mathbb R}(\operatorname{range}P)=\top.
$$

5. There exists a matrix $Hm:\mathrm{Matrix}\,(\mathrm{Fin}\ g)\,(\mathrm{Fin}\ g)\,\mathbb C$ such that $Hm$ is Hermitian, for every nonzero $z:\mathrm{Fin}\ g\to\mathbb C$ the real part of $\mathrm{hermForm}(Hm,z,z)$ is positive, and for all $x,y:D.La$,
   

$$
\operatorname{Im}\bigl(\mathrm{hermForm}(Hm,Px,Py)\bigr)=D.EF(x,y),
$$

   with the integer $D.EF(x,y)$ coerced to $\mathbb R$.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsHolTo`

This defines a proposition. It takes an implicit type $V$ with a normed additive commutative group structure and a complex normed vector-space structure, an implicit scheme $X:\mathrm{Scheme}.{0}$, an explicit set $B\subseteq V$, and an explicit map

$$
y:V\to(\mathrm{Sp}\,\mathbb C\to X).
$$

The proposition `IsHolTo B y` says: for every open subset $U$ of $X$ and every section $f\in\Gamma(X,U)$, the set

$$
\{b\in B\mid \top\le y(b)^{-1}U\}
$$

is open in $V$, and the function

$$
b\mapsto \mathrm{valAt}'(y(b),U,f)
$$

is complex differentiable on that set.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsHolPeriods`

This defines a proposition. It takes an explicit datum $D:\mathrm{Datum}\ H$, implicit natural numbers $g,m$, an explicit family

$$
ty:\mathrm{Fin}\ g\to(E\to^{+*}\mathbb C),
$$

an explicit set $B\subseteq(\mathrm{Fin}\ m\to\mathbb C)$, and an explicit map

$$
P:(\mathrm{Fin}\ m\to\mathbb C)\to\bigl(D.La\to^{+}(\mathrm{Fin}\ g\to\mathbb C)\bigr).
$$

The proposition `IsHolPeriods D ty B P` says:

1. for every $b\in B$, the map $P(b)$ is a period, i.e. `IsPeriod D ty (P b)`;

2. for every $x:D.La$, the function
   

$$
b\mapsto P(b)(x)
$$

   is complex differentiable on $B$.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsDerivAt0`

This defines a proposition. It takes an implicit natural number $g$, an implicit scheme $X:\mathrm{Scheme}.{0}$, an explicit map

$$
e:(\mathrm{Fin}\ g\to\mathbb C)\to(\mathrm{Sp}\,\mathbb C\to X),
$$

an explicit vector $w:\mathrm{Fin}\ g\to\mathbb C$, and an explicit morphism

$$
v:\mathrm{Sp}(\mathrm{DualNumber}\,\mathbb C)\to X.
$$

The proposition `IsDerivAt0 e w v` says:

1. composing $v$ with the morphism induced by the first projection $\mathrm{DualNumber}\,\mathbb C\to\mathbb C$ gives $e(0)$;

2. for every open $U\subseteq X$, every proof $h:\top\le v^{-1}U$, and every section $f\in\Gamma(X,U)$, the second component of the dual number obtained from $f$ by applying $v$ over $U$ equals the derivative at $0$ in direction $w$ of
   

$$
z\mapsto \mathrm{valAt}'(e(z),U,f).
$$

   Equivalently, if that dual number is $a+b\varepsilon$, then
   

$$
b=\operatorname{fderiv}_{\mathbb C}\bigl(z\mapsto \mathrm{valAt}'(e(z),U,f)\bigr)(0)(w).
$$

---

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsThetaFrame`

This defines a proposition. It takes implicit natural numbers $g,m$, an implicit scheme $S:\mathrm{Scheme}.{0}$, an implicit object $G:\mathrm{Over}\ S$ with a group-object structure, an explicit `RigLB` object $L:\mathrm{RigLB}\ G$, an explicit set $B\subseteq(\mathrm{Fin}\ m\to\mathbb C)$, and explicit maps

$$
y:(\mathrm{Fin}\ m\to\mathbb C)\to(\mathrm{Sp}\,\mathbb C\to S),
$$

$$
e:(\mathrm{Fin}\ m\to\mathbb C)\to(\mathrm{Fin}\ g\to\mathbb C)\to(\mathrm{Sp}\,\mathbb C\to G.left),
$$

$$
\theta:(\mathrm{Fin}\ m\to\mathbb C)\to(\mathrm{Fin}\ g\to\mathbb C)\to\mathbb C.
$$

The proposition `IsThetaFrame L B y e θ` says that there exists a function

$$
fr:L.L.\iota\to\bigl((\mathrm{Fin}\ m\to\mathbb C)\times(\mathrm{Fin}\ g\to\mathbb C)\to\mathbb C\bigr)
$$

such that, writing $U_j=L.L.U_j$ and $g_{jj'}=L.L.g(j,j')$, the following five conditions hold.

1. For every $j:L.L.\iota$, the function $fr(j)$ is complex differentiable on
   

$$
\{(b,z)\mid b\in B,\ \top\le e(b,z)^{-1}U_j\}.
$$

2. For every $j,b,z$, if $b\in B$ and $\top\le e(b,z)^{-1}U_j$, then
   

$$
fr(j)(b,z)\neq 0.
$$

3. For every $j,j',b,z$, if $b\in B$ and $\top\le e(b,z)^{-1}(U_j\sqcap U_{j'})$, then
   

$$
fr(j)(b,z)
   =
   \mathrm{valAt}'(e(b,z),U_j\sqcap U_{j'},g_{jj'})\cdot fr(j')(b,z).
$$

4. For every $j,b$, if $b\in B$ and $\top\le e(b,0)^{-1}U_j$, then
   

$$
fr(j)(b,0)
   =
   \mathrm{valAt}'\Bigl(y(b),\,(L.L.\mathrm{pull}(\mathrm{eSec}\,G)).U(\lambda\_\mapsto j),\,(L.rig.s(\lambda\_\mapsto j))\Bigr).
$$

5. For every $b\in B$, there exists a section $s$ of
   

$$
L.L.\mathrm{pull}\bigl(\mathrm{pullback.fst}(G.hom,y(b))\bigr)
$$

   such that for every $j,z$ and every morphism
   

$$
x:\mathrm{Sp}\,\mathbb C\to \mathrm{pullback}(G.hom,y(b)),
$$

   if
   

$$
x\gg \mathrm{pullback.fst}=e(b,z),\qquad
   x\gg \mathrm{pullback.snd}=\mathrm{id},\qquad
   \top\le e(b,z)^{-1}U_j,
$$

   then
   

$$
\mathrm{valAt}'\Bigl(x,\,(L.L.\mathrm{pull}(\mathrm{pullback.fst}(G.hom,y(b)))).U(\lambda\_\mapsto j),\,s.f(\lambda\_\mapsto j)\Bigr)
   =
   \theta(b,z)\,fr(j)(b,z).
$$

---

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.FamilyUnif`

This is a structure. It takes implicit parameters $D:\mathrm{Datum}\ H$ and $l:\mathrm{Level}\ H$, explicit parameters $Xo:\mathrm{Moduli}\ D\ l$ and $\sigma:\mathrm{KA}\ l\to^{+*}\mathbb C$, an implicit natural number $g$, and an explicit family

$$
ty:\mathrm{Fin}\ g\to(E\to^{+*}\mathbb C).
$$

It lies in $\mathrm{Type}\,1$. Its fields, in order, are as follows. Here $l.M'$ denotes `Level.M' l`, the least common multiple of $l.M$ and $l.A$.

1. `n`: a natural number.

2. `n_pos`: the assertion $0<n$.

3. `Di`: a function $\mathrm{Fin}\ n\to\mathrm{Datum}\ H$.

4. `sig`: for every $i:\mathrm{Fin}\ n$,
   

$$
(Di\,i).p=D.p \quad\text{and}\quad (Di\,i).q=D.q.
$$

5. `t`: for every $i:\mathrm{Fin}\ n$, an $\mathfrak O_E$-linear map
   

$$
t_i:D.La\to (Di\,i).La.
$$

6. `t_inj`: for every $i$ and $a:D.La$, the assertion that there exists $b:(Di\,i).La$ with $t_i(a)=l.M'\cdot b$ if and only if there exists $b:D.La$ with $a=l.M'\cdot b$.

7. `t_surj`: for every $i$ and $b:(Di\,i).La$, there exist $a:D.La$ and $e:(Di\,i).La$ such that
   

$$
b=t_i(a)+l.M'\cdot e.
$$

8. `u`: for every $i$ and every additive homomorphism
   

$$
P:(Di\,i).La\to^{+}(\mathrm{Fin}\ g\to\mathbb C),
$$

   a morphism $u_i(P):\mathrm{Sp}\,\mathbb C\to Xo.X$.

9. `ex`: for every $i$, $P$, and $z:\mathrm{Fin}\ g\to\mathbb C$, a morphism
   

$$
ex_i(P,z):\mathrm{Over.mk}(u_i(P))\to Xo.univ.t.G.
$$

10. `over_σ`: for every $i$ and $P$, if $P$ is a period `IsPeriod (Di i) ty P`, then
    

$$
u_i(P)\gg Xo.s=\mathrm{spMap}(\sigma).
$$

11. `ex_add`: for every $i$ and period $P$, and all $z,w:\mathrm{Fin}\ g\to\mathbb C$,
    

$$
ex_i(P,z+w)=ex_i(P,z)\cdot ex_i(P,w)
$$

    in the group of morphisms.

12. `ex_onto`: for every $i$ and period $P$, the map $z\mapsto ex_i(P,z)$ is surjective.

13. `ex_ker`: for every $i$ and period $P$, and every $z$,
    

$$
ex_i(P,z)=1
    \iff
    z\in \operatorname{range}(P),
$$

    where $1$ is the unit morphism in the group of morphisms.

14. `ex_lin`: for every $i$, period $P$, $a:\mathfrak O_E$, and $z:\mathrm{Fin}\ g\to\mathbb C$,
    

$$
ex_i\!\left(P,\ \lambda k.\,ty_k(a_E)\,z_k\right)
    =
    ex_i(P,z)\gg Xo.univ.t.act.act(a).
$$

15. `ex_weil`: for every $i$, period $P$, natural number $k>0$, elements $a,b:(Di\,i).La$, and unit $c\in\mathbb C^\times$, if
    

$$
c=\exp\!\left(-(2\pi i)\frac{(Di\,i).EF(a,b)}{k}\right),
$$

    then
    

$$
\mathrm{WeilIs}\bigl(Xo.univ.t.G,\ Xo.univ.t.PP.L,\ k,\ 
    ex_i(P,k^{-1}\cdot P(a)),\ 
    ex_i(P,k^{-1}\cdot P(b)),\ 
    \mathrm{unitOn}(c)\bigr).
$$

16. `ex_eta`: for every $i$, period $P$, and every $a$ in the submodule of $D.La$ obtained by applying the map induced by $H.bar$ to the ideal $l.Mb$ and acting on the top submodule,
    

$$
\mathrm{toUnit}\gg Xo.univ.eta(a)
    =
    ex_i\!\left(P,\ (l.M)^{-1}\cdot P(t_i(a))\right).
$$

17. `ex_etaA`: for every $i$, period $P$, and every $a:D.La$,
    

$$
\mathrm{toUnit}\gg Xo.univ.etaA(a)
    =
    ex_i\!\left(P,\ (l.A)^{-1}\cdot P(t_i(a))\right).
$$

18. `onto`: for every morphism $y:\mathrm{Sp}\,\mathbb C\to Xo.X$ with
    

$$
y\gg Xo.s=\mathrm{spMap}(\sigma),
$$

    there exist $i$ and a period $P$ such that $u_i(P)=y$.

19. `disj`: for all $i,j$, periods $P$ for $Di\,i$ and $P'$ for $Di\,j$, if $u_i(P)=u_j(P')$, then $i=j$.

20. `fibre`: for every $i$ and periods $P,P'$ for $Di\,i$, the equality $u_i(P)=u_i(P')$ holds if and only if there exist an $\mathfrak O_E$-linear equivalence
    

$$
\gamma:(Di\,i).La\simeq (Di\,i).La
$$

    and a complex-linear equivalence
    

$$
h:(\mathrm{Fin}\ g\to\mathbb C)\simeq(\mathrm{Fin}\ g\to\mathbb C)
$$

    such that:
    - for all $a,b:(Di\,i).La$,
      

$$
(Di\,i).EF(\gamma a,\gamma b)=(Di\,i).EF(a,b);
$$

    - for every $a$ in the same submodule of $(Di\,i).La$ described in field 16, there exists $e$ with
      

$$
\gamma a=a+l.M\cdot e;
$$

    - for every $a:(Di\,i).La$, there exists $e$ with
      

$$
\gamma a=a+l.A\cdot e;
$$

    - for every $a:(Di\,i).La$,
      

$$
P'(\gamma a)=h(P(a)).
$$

21. `hol`: for every $i$, natural number $m$, open set $B\subseteq(\mathrm{Fin}\ m\to\mathbb C)$, and family
    

$$
P:(\mathrm{Fin}\ m\to\mathbb C)\to\bigl((Di\,i).La\to^{+}(\mathrm{Fin}\ g\to\mathbb C)\bigr),
$$

    if $B$ is open and `IsHolPeriods (Di i) ty B P`, then both
    

$$
\mathrm{IsHolTo}\bigl(B,\ b\mapsto u_i(P(b))\bigr)
$$

    and
    

$$
\mathrm{IsHolTo}\bigl(B\times \top,\ (b,z)\mapsto (ex_i(P(b),z)).left\bigr)
$$

    hold.

22. `ex_diff`: for every $i$ and period $P$, two assertions hold:
    - for every $w:\mathrm{Fin}\ g\to\mathbb C$, there exists a unique morphism
      

$$
v:\mathrm{epsPt}(u_i(P))\to Xo.univ.t.G
$$

      such that
      

$$
\mathrm{IsDerivAt0}\bigl(z\mapsto (ex_i(P,z)).left,\ w,\ v.left\bigr);
$$

    - for every morphism $v:\mathrm{epsPt}(u_i(P))\to Xo.univ.t.G$, if the composition of $v.left$ with the first projection is $(ex_i(P,0)).left$, then there exists a unique $w:\mathrm{Fin}\ g\to\mathbb C$ such that
      

$$
\mathrm{IsDerivAt0}\bigl(z\mapsto (ex_i(P,z)).left,\ w,\ v.left\bigr).
$$

23. `theta`: for every $i$, natural number $m$, open preconnected set $B\subseteq(\mathrm{Fin}\ m\to\mathbb C)$, family
    

$$
P:(\mathrm{Fin}\ m\to\mathbb C)\to\bigl((Di\,i).La\to^{+}(\mathrm{Fin}\ g\to\mathbb C)\bigr),
$$

    $\mathbb Z$-linear equivalence
    

$$
\mathrm{bas}:(\mathrm{Fin}\ g\oplus\mathrm{Fin}\ g\to\mathbb Z)\simeq (Di\,i).La,
$$

    unit $sgn\in\mathbb Z^\times$, and families of matrices
    

$$
h,\tau:(\mathrm{Fin}\ m\to\mathbb C)\to\mathrm{Matrix}\,(\mathrm{Fin}\ g)\,(\mathrm{Fin}\ g)\,\mathbb C,
$$

    if $B$ is open and preconnected, `IsHolPeriods (Di i) ty B P`, for all $a,b$,
    

$$
(Di\,i).EF(\mathrm{bas}(a),\mathrm{bas}(b))=sgn\cdot \mathrm{omegaStd}(a,b),
$$

    and for every $b\in B$, the matrix $(\tau(b)).map(\operatorname{Im})$ is positive definite and for every $k$,
    

$$
h(b)\cdot P(b)(\mathrm{bas}(\mathrm{single}(\mathrm{inl}(k),1)))=\mathrm{single}(k,1),
$$

    

$$
h(b)\cdot P(b)(\mathrm{bas}(\mathrm{single}(\mathrm{inr}(k),1)))=\tau(b)\cdot \mathrm{single}(k,1),
$$

    then there exist $c_1,c_2:\mathrm{Fin}\ g\to\mathbb C$ such that every coordinate of each is either $0$ or $1/2$, and
    

$$
\mathrm{IsThetaFrame}\Bigl(
      Xo.univ.t.PP,\ B,\ b\mapsto u_i(P(b)),\ (b,z)\mapsto (ex_i(P(b),z)).left,\ 
      (b,z)\mapsto \mathrm{thetaChar}(\tau(b),c_1,c_2,h(b)\cdot z)
    \Bigr).
$$

24. `lift`: for every natural number $m$, open set $B\subseteq(\mathrm{Fin}\ m\to\mathbb C)$, and map
    

$$
y:(\mathrm{Fin}\ m\to\mathbb C)\to(\mathrm{Sp}\,\mathbb C\to Xo.X),
$$

    if $B$ is open, every $y(b)$ lies over $\sigma$, and `IsHolTo B y`, then for every $b_0\in B$ there exist an open set $B'\subseteq(\mathrm{Fin}\ m\to\mathbb C)$, an index $i$, and a family
    

$$
P:(\mathrm{Fin}\ m\to\mathbb C)\to\bigl((Di\,i).La\to^{+}(\mathrm{Fin}\ g\to\mathbb C)\bigr)
$$

    such that $B'$ is open, $b_0\in B'$, $B'\subseteq B$, `IsHolPeriods (Di i) ty B' P`, and for every $b\in B'$,
    

$$
u_i(P(b))=y(b).
$$

---

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.N1c`

This defines a proposition `N1c`. It says: for every type $E$ in $\mathrm{Type}$ equipped with the structures of a field, a number field, and a CM field, every host $H:\mathrm{Host}\ E$, every datum $D:\mathrm{Datum}\ H$, every level $l:\mathrm{Level}\ H$, every moduli object $Xo:\mathrm{Moduli}\ D\ l$, every homomorphism $\sigma:\mathrm{KA}\ l\to^{+*}\mathbb C$, every natural number $g$, and every family

$$
ty:\mathrm{Fin}\ g\to(E\to^{+*}\mathbb C),
$$

if

$$
1\le D.p+D.q,
$$

and

$$
\sigma((\mathrm{baseKA}\ l).\rho)=H.rt0,
$$

and `IsTypeFn H D.p D.q ty` holds, then

$$
\mathrm{Nonempty}\,(\mathrm{FamilyUnif}\ Xo\ \sigma\ ty).
$$

Here `baseKA l` is the reference base structure on $\mathrm{KA}\ l$, and its field $\rho$ is an element of $\mathrm{KA}\ l$.
