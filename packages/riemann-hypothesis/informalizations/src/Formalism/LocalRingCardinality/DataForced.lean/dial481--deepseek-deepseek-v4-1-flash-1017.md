---
module: "src/Formalism/LocalRingCardinality/DataForced.lean"
declarations: ["Formalism.BasicNotions.nP_neZero", "Formalism.BasicNotions.lpFeasible_shift_sub", "Formalism.BasicNotions.lpF_shift", "Formalism.BasicNotions.fockDeg", "Formalism.BasicNotions.cls_ramD", "Formalism.BasicNotions.addVal_natCast_nonneg", "Formalism.BasicNotions.resChar_conj", "Formalism.BasicNotions.SizeData₂.FockDegSize"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cdc743f6a5b3d4b18cbd8f37deed76157e73e2b787f98a2b79b15390cc04345b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 39, "undecided": 31, "verified": 8, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.BasicNotions`. It opens `Formalism.FrobeniusOrbits` and `Formalism.MainNotions.G`, and uses scoped `BigOperators`. All declarations below are noncomputable as part of that section.

The ambient objects are as follows. $D$ denotes an element of `Formalism.BasicNotions.D7`; this type lies in `Type 1`. $L$ denotes an element of `Formalism.BasicNotions.SizeData₂ D`; this type lies in `Type`. We write

$$
HH(D):=D.R.A,
$$

which is a type, and $z$ usually denotes an element of $\mathrm{Bool}\times HH(D)$. Also $j,p,e,c,a,b$ denote natural numbers, $w$ denotes an element of $D.what₂.places.Pl$, and $\tau$ denotes an element of $D.what₂.Tau$. The notation and earlier results such as $D.R.Psi$, $D.R.GG$, $D.R.tau1$, $D.R.tau2$, $D.eTau$, $wj$, $partner$, $hP$, $nP$, `Formalism.MainNotions.G.IsResidueClassZero`, `Formalism.MainNotions.G.IsSg`, `lpF`, `lpFeasible`, `Formalism.BasicNotions.SizeData₂.lifts`, and `Formalism.BasicNotions.SizeData₂.gTypes` are those of the reference material.

---

## D1. `Formalism.BasicNotions.plGG_mem_Psi`

For every $D:D7$ and every $z:\mathrm{Bool}\times HH(D)$,

$$
plGG(D,z)\in D.R.Psi.
$$

Here $plGG(D,z)$ is $D.R.tau2(z_2)$ if $z_1=\mathrm{true}$, and is $D.R.tau1(z_2)$ if $z_1=\mathrm{false}$. The proof unfolds $plGG$, splits on the Boolean coordinate, and uses `Formalism.HC.Frame.mem_Psi_iff`: both $D.R.tau1(t)$ and $D.R.tau2(t)$ have second component $1$ in $G_0$, hence lie in $D.R.Psi$.

---

## D2. `Formalism.BasicNotions.tauPl`

For $D:D7$ and $z:\mathrm{Bool}\times HH(D)$, this defines

$$
tauPl(D,z):D.what₂.Tau
$$

to be the inverse image under the equivalence

$$
D.eTau:D.what₂.Tau\simeq D.R.Psi
$$

of the element of $D.R.Psi$ with underlying element $plGG(D,z)$, using D1 as the membership proof. Thus $tauPl(D,z)$ is characterized by

$$
D.eTau(tauPl(D,z)) = plGG(D,z)
$$

as elements of $D.R.Psi$.

---

## D3. `Formalism.BasicNotions.wPl`

For $D:D7$, $j:\mathbb N$, and $z:\mathrm{Bool}\times HH(D)$, this defines

$$
wPl(D,j,z):\mathbb R
$$

by

$$
wPl(D,j,z):=wj(D,j,tauPl(D,z)).
$$

Here $wj(D,j,\tau)$ is the reference function which equals the $j-1$-st coordinate of $D.hc(\tau).e$ when $j-1<D.R.m$, and equals $0$ otherwise.

---

## D4. `Formalism.BasicNotions.posPl`

For $D:D7$, $p,e:\mathbb N$, and $z:\mathrm{Bool}\times HH(D)$, this defines

$$
posPl(D,p,z,e):\mathrm{Bool}\times HH(D).
$$

Using the reference definition

$$
partner(D,p,t,e)=\bigl(\mathrm{decide}(IsSg(D,p)\land \mathrm{Odd}(e)),\; t+e\cdot hP(D,p)\bigr),
$$

the definition is

$$
posPl(D,p,z,e)
=
\bigl(z_1\oplus \mathrm{decide}(IsSg(D,p)\land\mathrm{Odd}(e)),\;
z_2+e\cdot hP(D,p)\bigr),
$$

where $\oplus$ is Boolean exclusive or. In words, it changes the Boolean coordinate according to whether $p$ is a signal prime and $e$ is odd, and translates the $HH(D)$-coordinate by $e$ times $hP(D,p)$.

---

## D5. `Formalism.BasicNotions.positionPlace_conjugate_partner`

For every $D:D7$, $p:\mathbb N$, $t:HH(D)$, and $e:\mathbb N$,

$$
posPl(D,p,(\mathrm{false},t),e)=partner(D,p,t,e).
$$

The proof unfolds $posPl$ and simplifies the Boolean exclusive-or with `false`: the first coordinate of $posPl(D,p,(\mathrm{false},t),e)$ is exactly the first coordinate of $partner(D,p,t,e)$, and the second coordinates are identical by definition.

---

## D6. `Formalism.BasicNotions.posPl_zero`

For every $D:D7$, $p:\mathbb N$, and $z:\mathrm{Bool}\times HH(D)$,

$$
posPl(D,p,z,0)=z.
$$

Indeed, $partner(D,p,z_2,0)=(\mathrm{false},z_2)$, because $0$ is not odd and $0\cdot hP(D,p)=0$. Then Boolean exclusive-or with `false` leaves $z_1$ unchanged.

---

## D7. `Formalism.BasicNotions.posPl_add`

For every $D:D7$, $p,a,b:\mathbb N$, and $z:\mathrm{Bool}\times HH(D)$,

$$
posPl\bigl(D,p,posPl(D,p,z,a),b\bigr)
=
posPl(D,p,z,a+b).
$$

The proof splits into the two coordinates. For the Boolean coordinate it uses associativity of Boolean exclusive-or and the parity identity $\mathrm{Odd}(a+b)\leftrightarrow \mathrm{Odd}(a)\oplus\mathrm{Odd}(b)$, with a case distinction on $IsSg(D,p)$. For the $HH(D)$-coordinate it uses $a\cdot hP+b\cdot hP=(a+b)\cdot hP$, together with associativity of addition in $HH(D)$.

---

## D8. `Formalism.BasicNotions.nP_neZero`

This is an instance: for every $D:D7$ and $p:\mathbb N$,

$$
nP(D,p)\neq 0.
$$

The number $nP(D,p)$ is the reference quantity equal to

$$
\begin{cases}
2\cdot \operatorname{addOrderOf}(2\cdot hP(D,p)), & IsSg(D,p),\\
\operatorname{addOrderOf}(hP(D,p)), & \text{otherwise}.
\end{cases}
$$

The proof unfolds this definition and splits on $IsSg(D,p)$. In the first case it uses that $2>0$ and that every additive order is positive; in the second case it uses positivity of the additive order.

---

## D9. `Formalism.BasicNotions.posPl_period`

For every $D:D7$, $p:\mathbb N$, and $z:\mathrm{Bool}\times HH(D)$,

$$
posPl(D,p,z,nP(D,p))=z.
$$

The proof establishes two facts. First,

$$
\neg\bigl(IsSg(D,p)\land \mathrm{Odd}(nP(D,p))\bigr).
$$

Second,

$$
nP(D,p)\cdot hP(D,p)=0.
$$

If $IsSg(D,p)$ holds, then $nP(D,p)=2\cdot\operatorname{addOrderOf}(2\cdot hP(D,p))$ is even and $nP(D,p)\cdot hP(D,p)=0$ follows by rewriting multiplication by $2$. If not, then $nP(D,p)=\operatorname{addOrderOf}(hP(D,p))$, so the second fact is the defining property of additive order. These two facts make both coordinates of $posPl(D,p,z,nP(D,p))$ equal those of $z$.

---

## D10. `Formalism.BasicNotions.posPl_mul_period`

For every $D:D7$, $p:\mathbb N$, $z:\mathrm{Bool}\times HH(D)$, and $c:\mathbb N$,

$$
posPl(D,p,z,nP(D,p)\cdot c)=z.
$$

The proof is by induction on $c$. The zero case is D6. The successor case rewrites $nP(D,p)(c+1)$ as $nP(D,p)c+nP(D,p)$, uses D7 to split the iterated $posPl$, then applies the induction hypothesis and D9.

---

## D11. `Formalism.BasicNotions.posPl_mod`

For every $D:D7$, $p:\mathbb N$, $z:\mathrm{Bool}\times HH(D)$, and $e:\mathbb N$,

$$
posPl(D,p,z,e\bmod nP(D,p))=posPl(D,p,z,e).
$$

The proof writes $e$ as $(e/nP(D,p))\cdot nP(D,p)+e\bmod nP(D,p)$, uses D7 to combine the iterated action, and then uses D10 to remove the multiple of the period.

---

## D12. `Formalism.BasicNotions.lpFeasible_shift_sub`

Let $l,d:\mathbb N$ with $d\neq 0$, let $Ds:\mathbb Z/d\mathbb Z\to\mathbb R$, and let $c\in\mathbb Z/d\mathbb Z$. Then

$$
lpFeasible\bigl(l,d,s\mapsto Ds(s+c)\bigr)
\subseteq
lpFeasible(l,d,Ds).
$$

Equivalently, if $y$ is feasible for the shifted data $s\mapsto Ds(s+c)$, then $y$ is feasible for $Ds$. The proof takes a witness family $xs$ for the shifted problem and defines a new family by $xs'(s,i)=xs(s-c,i)$. Nonnegativity and the support condition are inherited. The capacity inequalities are checked after replacing $s$ by $s-c$, using $(s-(i))-c=(s-c)-i$. The final sum is reindexed by translation $s\mapsto s-c$.

---

## D13. `Formalism.BasicNotions.lpF_shift`

Let $l,d:\mathbb N$ with $d\neq 0$, $Ds:\mathbb Z/d\mathbb Z\to\mathbb R$, and $c\in\mathbb Z/d\mathbb Z$. Then

$$
lpF\bigl(l,d,s\mapsto Ds(s+c)\bigr)=lpF(l,d,Ds).
$$

The proof first proves equality of the two feasible sets by applying D12 in both directions, using shifts by $c$ and by $-c$. Then the total sum $\sum_s Ds(s+c)$ is reindexed by translation $s\mapsto s+c$. The definition of $lpF$ is then unfolded and these two equalities are substituted.

---

## D14. `Formalism.BasicNotions.FOrb`

For $D:D7$, $j,p:\mathbb N$, and $z:\mathrm{Bool}\times HH(D)$, this defines

$$
FOrb(D,j,p,z):\mathbb R
$$

by

$$
FOrb(D,j,p,z)
=
lpF\Bigl(p,\; nP(D,p),\;
s\mapsto ((D.R.k:\mathbb R)-1)\cdot wPl(D,j,posPl(D,p,z,s.\mathrm{val}))\Bigr),
$$

where $s$ runs over $\mathbb Z/nP(D,p)\mathbb Z$ and $s.\mathrm{val}$ is its natural representative. The required nonzero condition for $nP(D,p)$ is supplied by D8.

---

## D15. `Formalism.BasicNotions.FOrb_step`

For every $D:D7$, $j,p,e:\mathbb N$, and $z:\mathrm{Bool}\times HH(D)$,

$$
FOrb(D,j,p,posPl(D,p,z,e))=FOrb(D,j,p,z).
$$

The proof unfolds $FOrb$ and applies the shift-invariance D13 with shift $e$ modulo $nP(D,p)$. It then checks pointwise that the shifted argument is the same as applying $posPl$ first by $e$. This uses D7, reduction modulo the period via D11, and commutativity of addition of natural numbers in the index.

---

## D16. `Formalism.BasicNotions.FInert`

For $D:D7$ and $j,p:\mathbb N$, this defines

$$
FInert(D,j,p):\mathbb R.
$$

If

$$
IsResidueClassZero(D,p)\ \land\ hP(D,p)=0,
$$

then

$$
FInert(D,j,p)
=
\sum_{\tau:D.what₂.Tau}
\frac{((D.R.k:\mathbb R)-1)\,wj(D,j,\tau)}
     {(p:\mathbb R)^2-1}.
$$

Otherwise,

$$
FInert(D,j,p)
=
\frac{\sum_{z:\mathrm{Bool}\times HH(D)}FOrb(D,j,p,z)}
     {(nP(D,p):\mathbb R)}.
$$

The definition is made using classical logic.

---

## D17. `Formalism.BasicNotions.FRamD`

For $D:D7$ and $j:\mathbb N$,

$$
FRamD(D,j):\mathbb R
$$

is defined by

$$
FRamD(D,j)
=
-\frac{(D.R.k:\mathbb R)-1}{2}
\cdot
\sum_{t:HH(D)}
\min\bigl(wPl(D,j,(\mathrm{false},t)),\;
          wPl(D,j,(\mathrm{true},t))\bigr).
$$

---

## D18. `Formalism.BasicNotions.fockDeg`

For $D:D7$ and $j:\mathbb N$,

$$
fockDeg(D,j):\mathbb Z
$$

is defined by

$$
fockDeg(D,j)
=
\sum_{\tau:D.what₂.Tau}
\left(
\sum_{a\in \mathrm{Fin}((D.R.sigW\,j)_1)}
 |D.what₂.kaBig\,j\,\tau\,a|
+
\sum_{a\in \mathrm{Fin}((D.R.sigW\,j)_2)}
 |D.what₂.kaSmall\,j\,\tau\,a|
\right),
$$

where the absolute value is the integer absolute value and the sums are finite sums over the indicated `Fin` types.

---

## D19. `Formalism.BasicNotions.FTypeG`

For $D:D7$ and $j:\mathbb N$,

$$
FTypeG(D,j):\mathbb R
=
-\frac{(fockDeg(D,j):\mathbb R)}{2}.
$$

---

## D20. `Formalism.BasicNotions.FvalP`

For $D:D7$, $L:\mathrm{SizeData}_2(D)$, and $j,p:\mathbb N$,

$$
FvalP(L,j,p):\mathbb R
$$

is defined by the following nested case distinction:

$$
FvalP(L,j,p)=
\begin{cases}
FTypeG(D,j), & p\in L.gTypes,\\[2mm]
FRamD(D,j), & p\notin L.gTypes\ \text{and}\ D.host.cls(p)=ramD,\\[2mm]
FInert(D,j,p), &
\begin{array}{l}
p\notin L.gTypes,\ D.host.cls(p)\neq ramD,\\
\bigl(IsResidueClassZero(D,p)\lor IsSg(D,p)\bigr),\\
(p:\mathbb R)\le L.sc.X''(D.R.n),
\end{array}\\[4mm]
0, & \text{otherwise}.
\end{cases}
$$

---

## D21. `Formalism.BasicNotions.Fval`

For $D:D7$, $L:\mathrm{SizeData}_2(D)$, $j:\mathbb N$, and $w:D.what₂.places.Pl$,

$$
Fval(L,j,w):\mathbb R
=
FvalP\bigl(L,j,D.what₂.places.resChar(w)\bigr).
$$

---

## D22. `Formalism.BasicNotions.SizeData₂.FDef`

For $D:D7$ and $L:\mathrm{SizeData}_2(D)$, the predicate

$$
FDef(L)
$$

is the statement

$$
\forall j\in SizeData₂.lifts(D),\ \forall w:D.what₂.places.Pl,\quad
L.F(j,w)=Fval(L,j,w).
$$

Recall that $SizeData₂.lifts(D)=\{1,2,\dots,D.R.m\}$.

---

## D23. `Formalism.BasicNotions.posPl_fix`

For $D:D7$, $p,c:\mathbb N$, $y:\mathrm{Bool}\times HH(D)$, if

$$
posPl(D,p,y,c)=y,
$$

then

$$
nP(D,p)\mid c.
$$

The proof compares both coordinates. The Boolean coordinate implies

$$
\neg\bigl(IsSg(D,p)\land\mathrm{Odd}(c)\bigr).
$$

The $HH(D)$-coordinate gives $c\cdot hP(D,p)=0$. If $IsSg(D,p)$ holds, then $c$ is even, say $c=2a$; the last equality becomes $a\cdot(2\cdot hP(D,p))=0$, so the additive order of $2\cdot hP(D,p)$ divides $a$, and hence $nP(D,p)=2\cdot\operatorname{addOrderOf}(2\cdot hP(D,p))$ divides $c$. If $IsSg(D,p)$ fails, then $nP(D,p)=\operatorname{addOrderOf}(hP(D,p))$, which divides $c$ directly from $c\cdot hP(D,p)=0$.

---

## D24. `Formalism.BasicNotions.posPl_inj`

For $D:D7$, $p:\mathbb N$, $z:\mathrm{Bool}\times HH(D)$, and $a,b:\mathbb N$, if

$$
a<nP(D,p),\qquad b<nP(D,p),
$$

and

$$
posPl(D,p,z,a)=posPl(D,p,z,b),
$$

then

$$
a=b.
$$

The proof first proves the auxiliary statement: if $a\le b$, $b<nP(D,p)$, and $posPl(D,p,z,a)=posPl(D,p,z,b)$, then $a=b$. Write $b=a+c$; D7 gives

$$
posPl(D,p,posPl(D,p,z,a),c)=posPl(D,p,z,a).
$$

D23 then gives $nP(D,p)\mid c$. Since $c<nP(D,p)$, we get $c=0$, hence $a=b$. The general case follows by applying this to the smaller of $a,b$, according to whether $a\le b$ or $b\le a$.

---

## D25. `Formalism.BasicNotions.sum_orbits`

Let $D:D7$, $j,p:\mathbb N$, and let $T$ be a finite set of elements of $\mathrm{Bool}\times HH(D)$. Assume that every $z$ has a unique representative $r\in T$ lying in its orbit under $posPl(D,p,\cdot)$:

$$
\forall z,\ \exists! r,\quad
r\in T\ \land\ \exists e:\mathbb N,\ posPl(D,p,r,e)=z.
$$

Then

$$
\frac{\sum_{z:\mathrm{Bool}\times HH(D)}FOrb(D,j,p,z)}
     {(nP(D,p):\mathbb R)}
=
\sum_{r\in T}FOrb(D,j,p,r).
$$

The proof considers the finite product $T\times\{0,\dots,nP(D,p)-1\}$ and maps $(r,a)\mapsto posPl(D,p,r,a)$. This map is bijective onto all $z$: injectivity uses the uniqueness of the representative $r$ together with D24, and surjectivity uses D11 to replace an arbitrary exponent by its remainder modulo $nP(D,p)$. Therefore the sum over all $z$ equals the double sum over $T$ and the range of $nP(D,p)$. For each fixed $r$, D15 says every term in the inner sum is $FOrb(D,j,p,r)$, so the inner sum is $nP(D,p)$ copies of $FOrb(D,j,p,r)$. Dividing by $nP(D,p)\neq 0$ gives the claim.

---

## D26. `Formalism.BasicNotions.cls_ramD`

For $D:D7$ and $p:\mathbb N$, if

$$
D.host.cls(p)=ramD,
$$

then

$$
p=D.host.d.
$$

The proof unfolds `D.host.cls` and the reference definition of `primeClass`. That definition is a nested case distinction: first for primes in the small set, then for $p=q$, then for $p=d$, then according to a Jacobi symbol, then according to $psAt$. Splitting all these cases, the only branch in which the value is $ramD$ is the branch $p=d$; all other branch conditions contradict the assumed equality. Hence $p=D.host.d$.

---

## D27. `Formalism.BasicNotions.FvalP_g`

Let $D:D7$, $L:\mathrm{SizeData}_2(D)$, $j:\mathbb N$, $p:\mathbb N$, and assume

$$
p\in L.gTypes.
$$

Then

$$
FvalP(L,j,p)=FTypeG(D,j).
$$

This is the first branch of the definition D20, so the proof is immediate from the defining `if` condition.

---

## D28. `Formalism.BasicNotions.FvalP_d`

Let $D:D7$, $L:\mathrm{SizeData}_2(D)$, $j,p:\mathbb N$. Assume

$$
p\notin L.gTypes
$$

and

$$
D.host.cls(p)=ramD.
$$

Then

$$
FvalP(L,j,p)=FRamD(D,j).
$$

The proof unfolds D20, uses the first assumption to fail the first condition, and then uses the second assumption to enter the second branch.

---

## D29. `Formalism.BasicNotions.FvalP_inert`

Let $D:D7$, $L:\mathrm{SizeData}_2(D)$, $j,p:\mathbb N$. Assume

$$
p\notin L.gTypes,\qquad
IsResidueClassZero(D,p)\lor IsSg(D,p),
$$

and

$$
(p:\mathbb R)\le L.sc.X''(D.R.n).
$$

Then

$$
FvalP(L,j,p)=FInert(D,j,p).
$$

The proof first observes that $D.host.cls(p)\neq ramD$, because the class is either `inertClass` or `signal`, not `ramD`. Then D20 is unfolded and the first condition is negated, the second is negated, and the third is satisfied.

---

## D30. `Formalism.BasicNotions.FvalP_split`

Let $D:D7$, $L:\mathrm{SizeData}_2(D)$, $j,p:\mathbb N$. Assume

$$
p\notin L.gTypes
$$

and

$$
D.host.cls(p)=splitK\ \lor\
D.host.cls(p)=ram2\ \lor\
D.host.cls(p)=ramQ.
$$

Then

$$
FvalP(L,j,p)=0.
$$

The proof notes that the class is not $ramD$. It also notes that the third branch condition of D20 cannot hold: if the class were `inertClass` or `signal`, it would contradict being one of `splitK`, `ram2`, `ramQ`. Therefore all three nontrivial branches of D20 fail, and the result is $0$.

---

## D31. `Formalism.BasicNotions.FvalP_above`

Let $D:D7$, $L:\mathrm{SizeData}_2(D)$, $j,p:\mathbb N$. Assume

$$
L.sc.X''(D.R.n)<(p:\mathbb R),\qquad
p\notin L.gTypes,\qquad
p\neq D.host.d.
$$

Then

$$
FvalP(L,j,p)=0.
$$

The proof unfolds D20. The first branch fails by $p\notin L.gTypes$. The second branch would imply $D.host.cls(p)=ramD$, hence $p=D.host.d$ by D26, contradicting the third assumption. The third branch would imply $(p:\mathbb R)\le L.sc.X''(D.R.n)$, contradicting the first assumption. Hence the final branch $0$ is taken.

---

## D32. `Formalism.BasicNotions.addVal_natCast_nonneg`

Let $K$ be a field and let

$$
v:K\to \mathbb Z\cup\{+\infty\}
$$

be an additive valuation with values in `WithTop ℤ`. For every $n:\mathbb N$,

$$
0\le v(n),
$$

where $n$ is regarded as an element of $K$ by the natural cast. The proof is by induction on $n$. For $n=0$, the value is at least $0$. For the successor step, write $n+1=n+1$ in $K$. We have $v(n)\ge0$ by induction and $v(1)=0$. Hence $0\le \min(v(n),v(1))$. The additive valuation inequality for sums gives

$$
\min(v(n),v(1))\le v(n+1),
$$

so $0\le v(n+1)$.

---

## D33. `Formalism.BasicNotions.resChar_conj`

For every $D:D7$ and $w:D.what₂.places.Pl$,

$$
D.what₂.places.resChar(D.what₂.places.conj(w))
=
D.what₂.places.resChar(w).
$$

The proof is by contradiction. Put

$$
q=D.what₂.places.resChar(\mathrm{conj}(w)),\qquad
p=D.what₂.places.resChar(w),
$$

and let $v=D.what₂.places.val(\mathrm{conj}(w))$. If $q\neq p$, both are distinct primes. Using the residue-characteristic property of the valuation, $v(q)>0$. Using the conjugation compatibility of the valuation and the fact that conjugation fixes natural numbers, $v(p)>0$. Since $p$ and $q$ are distinct primes, choose $c$ with $pc\equiv1\pmod q$, and let $m=(pc)/q$. Then

$$
pc-qm=1
$$

as natural numbers. Both $v(pc)$ and $v(qm)$ are positive: their values are sums of a positive term with a nonnegative term, and nonnegativity of the valuation on natural numbers is D32. The valuation inequality for subtraction would give

$$
\min(v(pc),v(qm))\le v(1)=0,
$$

contradicting the positivity of the minimum. Hence $q=p$.

---

## D34. `Formalism.BasicNotions.Fval_conj`

For every $D:D7$, $L:\mathrm{SizeData}_2(D)$, $j:\mathbb N$, and $w:D.what₂.places.Pl$,

$$
Fval(L,j,\mathrm{conj}(w))=Fval(L,j,w).
$$

The proof unfolds $Fval$ and applies D33 to replace the residue characteristic of the conjugate place by that of the original place.

---

## D35. `Formalism.BasicNotions.SizeData₂.withFval`

Let $D:D7$, $L:\mathrm{SizeData}_2(D)$. Suppose

$$
hs:\quad \forall j,w,\quad w\notin L.supp\Rightarrow Fval(L,j,w)=0,
$$

and

$$
hu:\quad \forall w,\quad
D.what₂.muAt(w)=D.what₂.mu0\Rightarrow
\forall j,\ 1\le j\le D.R.m\Rightarrow Fval(L,j,w)=0.
$$

Then

$$
L.withFval(hs,hu)
$$

is a new `SizeData₂ D`. It is obtained from $L$ by replacing the field $F$ with

$$
(j,w)\mapsto Fval(L,j,w),
$$

and updating the associated proof fields as follows:
- `F_supp` is proved by $hs$;
- `untwisted` keeps the first component of the old untwisted conclusion, namely $D.what₂.Aj(j,w)=0$, and uses $hu$ for the new second component $Fval(L,j,w)=0$;
- `F_conj` is proved by D34;
- `F_above` is proved by D31.
All other fields of the `SizeData₂ D` structure are unchanged.

---

## D36. `Formalism.BasicNotions.SizeData₂.withFval_FDef`

With the same data $D,L,hs,hu$ as in D35,

$$
FDef\bigl(L.withFval(hs,hu)\bigr)
$$

holds. The proof is immediate by definition: the $F$-field of $L.withFval(hs,hu)$ is exactly $Fval(L,j,w)$, and the auxiliary data used in `Fval` are unchanged by this construction, so the defining equality of `FDef` holds for every $j$ and $w$.

---

## D37. `Formalism.BasicNotions.SizeData₂.FockDegSize`

For $D:D7$, $L:\mathrm{SizeData}_2(D)$, and $C:\mathbb R$, the predicate

$$
FockDegSize(L,C)
$$

is the statement

$$
\forall j\in SizeData₂.lifts(D),
$$

$$
\left|
(fockDeg(D,j):\mathbb R)
-
\sum_{\tau:D.what₂.Tau}
\bigl((D.R.k:\mathbb R)-1\bigr)wj(D,j,\tau)
\right|
\le
C\cdot (D.R.f:\mathbb R)\cdot
\left(
(D.R.k:\mathbb R)L.Sc+(D.R.m:\mathbb R)L.etaSz
\right).
$$

---

## D38. `Formalism.BasicNotions.SizeData₂.FRamDSize`

For $D:D7$ and $L:\mathrm{SizeData}_2(D)$, the predicate

$$
FRamDSize(L)
$$

is the statement

$$
\forall j\in SizeData₂.lifts(D),\quad
|FRamD(D,j)|
\le
(D.R.f:\mathbb R)\cdot D.R.k\cdot L.sc.b'.
$$

---

## D39. `Formalism.BasicNotions.FInertGe`

For $D:D7$, the predicate

$$
FInertGe(D)
$$

is the statement: for every $j\in SizeData₂.lifts(D)$, every prime $p:\mathbb N$, if

$$
IsResidueClassZero(D,p)\lor IsSg(D,p)
$$

and

$$
\forall \tau:D.what₂.Tau,\quad 0\le wj(D,j,\tau),
$$

then

$$
\sum_{\tau:D.what₂.Tau}
\frac{\bigl((D.R.k:\mathbb R)-1\bigr)wj(D,j,\tau)}
     {(p:\mathbb R)^2-1}
\le
FInert(D,j,p).
$$
