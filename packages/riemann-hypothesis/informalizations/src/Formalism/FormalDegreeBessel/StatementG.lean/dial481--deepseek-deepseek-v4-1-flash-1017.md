---
module: "src/Formalism/FormalDegreeBessel/StatementG.lean"
declarations: ["Formalism.QuantumDeterminants.herm", "Formalism.QuantumDeterminants.UH", "Formalism.QuantumDeterminants.eI", "Formalism.QuantumDeterminants.wI", "Formalism.QuantumDeterminants.esI", "Formalism.QuantumDeterminants.Hpk", "Formalism.QuantumDeterminants.bvec", "Formalism.QuantumDeterminants.inWb", "Formalism.QuantumDeterminants.Tz", "Formalism.QuantumDeterminants.Nset", "Formalism.QuantumDeterminants.UWset", "Formalism.QuantumDeterminants.Sset", "Formalism.QuantumDeterminants.ell", "Formalism.QuantumDeterminants.psi", "Formalism.QuantumDeterminants.cStd", "Formalism.QuantumDeterminants.fvec", "Formalism.QuantumDeterminants.Zhat", "Formalism.QuantumDeterminants.Dmin", "Formalism.QuantumDeterminants.cmin", "Formalism.QuantumDeterminants.zeta", "Formalism.QuantumDeterminants.GGf", "Formalism.QuantumDeterminants.Gf", "Formalism.QuantumDeterminants.gramVec", "Formalism.QuantumDeterminants.gramM", "Formalism.QuantumDeterminants.UHConj", "Formalism.QuantumDeterminants.UWNormal", "Formalism.QuantumDeterminants.DInv", "Formalism.QuantumDeterminants.GInv", "Formalism.QuantumDeterminants.GFactor", "Formalism.QuantumDeterminants.RevCS", "Formalism.QuantumDeterminants.GGram", "Formalism.QuantumDeterminants.GNonneg"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "038295a6e6dc7dbfdf64e8b9f5e81f76f40ef953721208db35dd06fafeaaa5f4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 38, "undecided": 6, "verified": 32, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.QuantumDeterminants`, opens the `Matrix` namespace, and lies in a noncomputable section. All matrices are over $\mathbb C$. For a matrix $g$, $g^H$ denotes conjugate transpose and $g^{-1}$ matrix inverse. For a vector $z$, $g z$ denotes matrix-vector multiplication. For a complex number $w$, $\operatorname{normSq}(w)=|w|^2$. For $n=2r+k+1$, $\operatorname{Fin}(n)$ denotes the index set $\{0,\dots,n-1\}$, and inequalities between elements of such sets are inequalities of their underlying natural numbers. The identity matrix and zero vector are denoted $1$ and $0$ as appropriate.

The only universe-polymorphic ambient type occurs in D1 and D2: there $\iota$ is an arbitrary type in any universe, with a `Fintype` instance; D2 also assumes `DecidableEq ι`. For D3 onward, all types are concrete finite types $\operatorname{Fin}(n)$ or disjoint unions of them. Parameters written in parentheses below are explicit unless stated otherwise; D1 and D2 have implicit type and typeclass parameters, and D7 has an implicit natural-number parameter $m$.

---

## D1. `Formalism.QuantumDeterminants.herm`

Implicit parameters: a universe-polymorphic type $\iota$ with `Fintype ι`. Explicit parameters: a matrix $H:\operatorname{Matrix}(\iota,\iota,\mathbb C)$, and vectors $v,w:\iota\to\mathbb C$. It defines the complex number

$$
\operatorname{herm}(H,v,w)=\sum_{i\in\iota}\overline{w_i}\,(Hv)_i
=\sum_{i\in\iota}\sum_{j\in\iota}\overline{w_i}\,H_{ij}v_j.
$$

No symmetry or invertibility assumptions are made on $H$.

---

## D2. `Formalism.QuantumDeterminants.UH`

Implicit parameters: a universe-polymorphic type $\iota$ with `Fintype ι` and `DecidableEq ι`. Explicit parameter: $H:\operatorname{Matrix}(\iota,\iota,\mathbb C)$. It defines the set of matrices

$$
UH(H)=\{g\mid g^H H g=H\}.
$$

No invertibility condition on $g$ is included in the definition.

---

## D3. `Formalism.QuantumDeterminants.eI`

Explicit parameters: natural numbers $k,r$ and $a:\operatorname{Fin}(r)$. It defines

$$
eI(k,r,a)=\langle a\rangle\in\operatorname{Fin}(2r+k+1),
$$

the embedding of the first $r$ indices into $\operatorname{Fin}(2r+k+1)$.

---

## D4. `Formalism.QuantumDeterminants.wI`

Explicit parameters: natural numbers $k,r$ and $j:\operatorname{Fin}(k+1)$. It defines

$$
wI(k,r,j)=r+j\in\operatorname{Fin}(2r+k+1),
$$

so the image is the middle block of indices from $r$ through $r+k$.

---

## D5. `Formalism.QuantumDeterminants.esI`

Explicit parameters: natural numbers $k,r$ and $a:\operatorname{Fin}(r)$. It defines

$$
esI(k,r,a)=2r+k-a\in\operatorname{Fin}(2r+k+1),
$$

where the subtraction is natural-number subtraction. Thus the first $r$ indices are mapped in reverse order to the right block $2r+k,2r+k-1,\dots,r+k+1$.

---

## D6. `Formalism.QuantumDeterminants.Hpk`

Explicit parameters: natural numbers $k,r$. Let $n=2r+k+1$. It defines an $n\times n$ complex matrix $Hpk_{k,r}$ by the following ordered cases for entries $i,j\in\operatorname{Fin}(n)$:

1. if $i<r$ and $i+j=2r+k$, the entry is $1$;
2. otherwise, if $j<r$ and $i+j=2r+k$, the entry is $1$;
3. otherwise, if $r\le i\le r+k$ and $i=j$, the entry is $-1$ when $i=r+k$, and $1$ otherwise;
4. otherwise the entry is $0$.

The conditions are checked in this order.

---

## D7. `Formalism.QuantumDeterminants.bvec`

Implicit parameter: $m:\mathbb N$. Explicit parameter: $i:\operatorname{Fin}(m)$. It defines the standard basis vector

$$
bvec(i):\operatorname{Fin}(m)\to\mathbb C,\qquad bvec(i)(j)=\delta_{ij}.
$$

Thus $bvec(i)$ has value $1$ at $i$ and $0$ elsewhere.

---

## D8. `Formalism.QuantumDeterminants.inWb`

Explicit parameters: natural numbers $k,r$ and a vector $v:\operatorname{Fin}(2r+k+1)\to\mathbb C$. It defines the proposition

$$
\operatorname{inWb}(k,r,v):\quad
\forall i\in\operatorname{Fin}(2r+k+1),\quad
(i<r\ \text{or}\ r+k<i)\implies v_i=0.
$$

Thus $v$ is required to vanish on the first $r$ coordinates and on all coordinates greater than $r+k$, so it is supported in the middle block $r,\dots,r+k$.

---

## D9. `Formalism.QuantumDeterminants.Tz`

Explicit parameters: natural numbers $k,r$ and a vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$. It defines the real number

$$
T_z=-\operatorname{Re}\!\left(\operatorname{herm}(Hpk_{k,r},z,z)\right).
$$

---

## D10. `Formalism.QuantumDeterminants.Nset`

Explicit parameters: natural numbers $k,r$. Let $n=2r+k+1$. It defines the set $Nset_{k,r}$ of $n\times n$ complex matrices $g$ satisfying all of:

1. $g\in UH(Hpk_{k,r})$;
2. for every $a:\operatorname{Fin}(r)$ and every $i:\operatorname{Fin}(n)$, if $a\le i$, then
   

$$
g_{i,eI(k,r,a)}=\delta_{i,eI(k,r,a)};
$$

3. for every $i,j:\operatorname{Fin}(n)$, if $r\le j\le r+k$ and $r\le i$, then
   

$$
g_{i,j}=\delta_{i,j}.
$$

---

## D11. `Formalism.QuantumDeterminants.UWset`

Explicit parameters: natural numbers $k,r$ and a vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$. It defines the set $UWset_{k,r}(z)$ of $n\times n$ complex matrices $g$, where $n=2r+k+1$, satisfying:

1. $g\in UH(Hpk_{k,r})$;
2. for every $a:\operatorname{Fin}(r)$,
   

$$
g\,bvec(eI(k,r,a))=bvec(eI(k,r,a))
   \quad\text{and}\quad
   g\,bvec(esI(k,r,a))=bvec(esI(k,r,a));
$$

3. $g z=z$.

---

## D12. `Formalism.QuantumDeterminants.Sset`

Explicit parameters: natural numbers $k,r$ and a vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$. It defines

$$
Sset_{k,r}(z)=\{s\mid \exists h\in UWset_{k,r}(z),\ \exists m\in Nset_{k,r},\ s=h m\}.
$$

Thus $Sset_{k,r}(z)$ is the product set $UWset_{k,r}(z)\cdot Nset_{k,r}$.

---

## D13. `Formalism.QuantumDeterminants.ell`

Explicit parameters: natural numbers $k,r$, a vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$, and a matrix $g:\operatorname{Matrix}(\operatorname{Fin}(2r+k+1),\operatorname{Fin}(2r+k+1),\mathbb C)$. It defines

$$
\ell(k,r,z,g)
=
\sum_{a:\operatorname{Fin}(r)}
\begin{cases}
g_{eI(k,r,a),\,eI(k,r,a+1)}, & \text{if } a+1<r,\\
(gz)_{eI(k,r,a)}, & \text{otherwise}.
\end{cases}
$$

In the first case $a+1$ is understood as the element of $\operatorname{Fin}(r)$ with value $a+1$. When $r=0$, this is the empty sum, equal to $0$.

---

## D14. `Formalism.QuantumDeterminants.psi`

Explicit parameters: natural numbers $k,r$, a vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$, a complex number $c$, and a matrix $g$. It defines

$$
\psi(k,r,z,c,g)
=
\exp\!\left(i\cdot \operatorname{Re}\!\left(c\,\ell(k,r,z,g)\right)\right),
$$

where the real part is viewed as a complex number before multiplication by $i$ and exponentiation.

---

## D15. `Formalism.QuantumDeterminants.cStd`

No parameters. It defines the complex constant

$$
cStd=-2i.
$$

---

## D16. `Formalism.QuantumDeterminants.fvec`

Explicit parameters: natural numbers $k,r$, a vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$, and $a:\operatorname{Fin}(r+1)$. It defines the vector $fvec(k,r,z,a):\operatorname{Fin}(2r+k+1)\to\mathbb C$ by

$$
fvec(k,r,z,a)=
\begin{cases}
bvec(eI(k,r,a)), & \text{if } a<r,\\
z, & \text{otherwise}.
\end{cases}
$$

Since $a:\operatorname{Fin}(r+1)$, the “otherwise” case is $a=r$.

---

## D17. `Formalism.QuantumDeterminants.Zhat`

Explicit parameters: natural numbers $k,r$, vectors $z,z':\operatorname{Fin}(2r+k+1)\to\mathbb C$, and a matrix $g:\operatorname{Matrix}(\operatorname{Fin}(2r+k+1),\operatorname{Fin}(2r+k+1),\mathbb C)$. It defines the $(r+1)\times(r+1)$ complex matrix

$$
\widehat Z_{a,b}
=
\operatorname{herm}\!\left(
Hpk_{k,r},
\,g\,fvec(k,r,z',b),
\,fvec(k,r,z,a)
\right),
\qquad a,b:\operatorname{Fin}(r+1).
$$

---

## D18. `Formalism.QuantumDeterminants.Dmin`

Explicit parameters: natural numbers $k,r$, vectors $z,z'$, a matrix $g$, and an index $l:\operatorname{Fin}(r+2)$. Let $t=l$ be the underlying natural number, so $0\le t\le r+1$. It defines

$$
Dmin(k,r,z,z',g,l)
=
\det\!\left(
(\widehat Z_{a,b})_{0\le a,b<t}
\right),
$$

the determinant of the leading $t\times t$ principal submatrix of $\widehat Z$, using the first $t$ indices of $\operatorname{Fin}(r+1)$. For $t=0$, this is the determinant of the empty matrix.

---

## D19. `Formalism.QuantumDeterminants.cmin`

Explicit parameters: natural numbers $k,r$, vectors $z,z'$, a matrix $g$, and $a:\operatorname{Fin}(r)$. It defines

$$
cmin(k,r,z,z',g,a)
=
\frac{
Dmin(k,r,z,z',g,\text{index }a+1)
}{
Dmin(k,r,z,z',g,\text{index }a)
},
$$

where both indices are regarded as elements of $\operatorname{Fin}(r+2)$.

---

## D20. `Formalism.QuantumDeterminants.zeta`

Explicit parameters: natural numbers $k,r$, vectors $z,z'$, and a matrix $g$. It defines

$$
\zeta(k,r,z,z',g)
=
\frac{
Dmin(k,r,z,z',g,\text{index }r+1)
}{
Dmin(k,r,z,z',g,\text{index }r)
},
$$

where the numerator index is the last element of $\operatorname{Fin}(r+2)$, with value $r+1$, and the denominator index has value $r$.

---

## D21. `Formalism.QuantumDeterminants.GGf`

Explicit parameters: natural numbers $k,r$, vectors $z,z'$, and a matrix $g$. It defines the real number

$$
GGf(k,r,z,z',g)
=
|\zeta(k,r,z,z',g)|^2
-
T_z\,T_{z'}.
$$

---

## D22. `Formalism.QuantumDeterminants.Gf`

Explicit parameters: natural numbers $k,r$, vectors $z,z'$, and a matrix $g$. It defines the real number

$$
Gf(k,r,z,z',g)
=
|Dmin(k,r,z,z',g,\text{index }r+1)|^2
-
T_z\,T_{z'}\,
|Dmin(k,r,z,z',g,\text{index }r)|^2.
$$

---

## D23. `Formalism.QuantumDeterminants.gramVec`

Explicit parameters: natural numbers $k,r$, vectors $z,z'$, and a matrix $g$. It defines a function

$$
gramVec(k,r,z,z',g):
\operatorname{Fin}(r+1)\sqcup\operatorname{Fin}(r+1)
\to
(\operatorname{Fin}(2r+k+1)\to\mathbb C)
$$

by

$$
gramVec(k,r,z,z',g)(\mathrm{inl}\,a)=fvec(k,r,z,a),
\qquad
gramVec(k,r,z,z',g)(\mathrm{inr}\,b)=g\,fvec(k,r,z',b).
$$

---

## D24. `Formalism.QuantumDeterminants.gramM`

Explicit parameters: natural numbers $k,r$, vectors $z,z'$, and a matrix $g$. It defines the complex matrix indexed by
$\operatorname{Fin}(r+1)\sqcup\operatorname{Fin}(r+1)$ by

$$
gramM(k,r,z,z',g)_{i,j}
=
\operatorname{herm}\!\left(
Hpk_{k,r},
\,gramVec(k,r,z,z',g)(j),
\,gramVec(k,r,z,z',g)(i)
\right).
$$

This is the Gram matrix of the family $gramVec$ with respect to the form `herm`.

---

## D25. `Formalism.QuantumDeterminants.UHGroup`

This defines the proposition: for every natural number $m$ and every $m\times m$ complex matrix $H$, if $\det H$ is a unit, then

1. the identity matrix belongs to $UH(H)$;
2. $UH(H)$ is closed under multiplication: if $g,h\in UH(H)$, then $gh\in UH(H)$;
3. every $g\in UH(H)$ has $\det g$ a unit and $g^{-1}\in UH(H)$.

---

## D26. `Formalism.QuantumDeterminants.UHConj`

This defines the proposition: for every natural number $m$, every $\varepsilon:\operatorname{Fin}(m)\to\mathrm{Bool}$, and every $m\times m$ complex matrices $H,P$, if $\det P$ is a unit and

$$
P^H\,J_m(\varepsilon)\,P=H,
$$

where $J_m(\varepsilon)$ is `Formalism.REAL.Jm`, then for every $g$,

$$
g\in UH(H)
\iff
\operatorname{inUJ}_\varepsilon(PgP^{-1}),
$$

where $\operatorname{inUJ}_\varepsilon$ is `Formalism.REAL.inUJ`.

---

## D27. `Formalism.QuantumDeterminants.HpkFacts`

This defines the proposition: for every natural numbers $k,r$, all of the following hold:

1. $(Hpk_{k,r})^H=Hpk_{k,r}$;
2. $Hpk_{k,r}\,Hpk_{k,r}=1$;
3. for all $a,b:\operatorname{Fin}(r)$,
   

$$
\operatorname{herm}\!\left(
   Hpk_{k,r},
   bvec(eI(k,r,a)),
   bvec(esI(k,r,b))
   \right)
   =
   \begin{cases}
   1,&a=b,\\
   0,&a\ne b;
   \end{cases}
$$

4. there exists $\varepsilon:\operatorname{Fin}(2r+k+1)\to\mathrm{Bool}$ such that the number of indices $i$ with $\varepsilon(i)=\text{true}$ is $k+r$, and there exists a matrix $P$ with $\det P$ a unit such that
   

$$
P^H\,J_{2r+k+1}(\varepsilon)\,P=Hpk_{k,r},
$$

   with $J$ as in `Formalism.REAL.Jm`.

---

## D28. `Formalism.QuantumDeterminants.NSubgroup`

This defines the proposition: for every natural numbers $k,r$,

1. the identity matrix belongs to $Nset_{k,r}$;
2. $Nset_{k,r}$ is closed under multiplication: if $g,h\in Nset_{k,r}$, then $gh\in Nset_{k,r}$;
3. $Nset_{k,r}$ is closed under inverses: if $g\in Nset_{k,r}$, then $g^{-1}\in Nset_{k,r}$.

---

## D29. `Formalism.QuantumDeterminants.EllAdd`

This defines the proposition: for every natural numbers $k,r$ and every vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$, if $\operatorname{inWb}(k,r,z)$, then for all $g,h\in Nset_{k,r}$,

$$
\ell(k,r,z,gh)
=
\ell(k,r,z,g)+\ell(k,r,z,h).
$$

---

## D30. `Formalism.QuantumDeterminants.PsiChar`

This defines the proposition: for every natural numbers $k,r$, vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$, and complex number $c$, if $\operatorname{inWb}(k,r,z)$, then for every $g\in Nset_{k,r}$,

1. for every $h\in Nset_{k,r}$,
   

$$
\psi(k,r,z,c,gh)=\psi(k,r,z,c,g)\,\psi(k,r,z,c,h);
$$

2. $|\psi(k,r,z,c,g)|=1$.

---

## D31. `Formalism.QuantumDeterminants.UWNormal`

This defines the proposition: for every natural numbers $k,r$ and vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$, if $\operatorname{inWb}(k,r,z)$, then for every $h\in UWset_{k,r}(z)$ and every $g\in Nset_{k,r}$,

$$
h g h^{-1}\in Nset_{k,r}
$$

and

$$
\ell(k,r,z,hgh^{-1})=\ell(k,r,z,g).
$$

---

## D32. `Formalism.QuantumDeterminants.SGroup`

This defines the proposition: for every natural numbers $k,r$ and vector $z:\operatorname{Fin}(2r+k+1)\to\mathbb C$, if $\operatorname{inWb}(k,r,z)$, then

1. the identity matrix belongs to $Sset_{k,r}(z)$;
2. $Sset_{k,r}(z)$ is closed under multiplication: if $s,t\in Sset_{k,r}(z)$, then $st\in Sset_{k,r}(z)$;
3. $Sset_{k,r}(z)$ is closed under inverses: if $s\in Sset_{k,r}(z)$, then $s^{-1}\in Sset_{k,r}(z)$.

---

## D33. `Formalism.QuantumDeterminants.DInv`

This defines the proposition: for every natural numbers $k,r$ and vectors $z,z':\operatorname{Fin}(2r+k+1)\to\mathbb C$, if $\operatorname{inWb}(k,r,z)$ and $\operatorname{inWb}(k,r,z')$, then for every $s\in Sset_{k,r}(z)$, every $s'\in Sset_{k,r}(z')$, every matrix $g:\operatorname{Matrix}(\operatorname{Fin}(2r+k+1),\operatorname{Fin}(2r+k+1),\mathbb C)$, and every $l:\operatorname{Fin}(r+2)$,

$$
Dmin(k,r,z,z',s g s',l)
=
Dmin(k,r,z,z',g,l).
$$

---

## D34. `Formalism.QuantumDeterminants.GInv`

This defines the proposition: for every natural numbers $k,r$ and vectors $z,z'$, if $\operatorname{inWb}(k,r,z)$ and $\operatorname{inWb}(k,r,z')$, then for every $s\in Sset_{k,r}(z)$, every $s'\in Sset_{k,r}(z')$, and every matrix $g$,

$$
Gf(k,r,z,z',s g s')
=
Gf(k,r,z,z',g).
$$

---

## D35. `Formalism.QuantumDeterminants.GFactor`

This defines the proposition: for every natural numbers $k,r$, vectors $z,z'$, and matrix $g$, if

$$
Dmin(k,r,z,z',g,\text{index }r)\ne 0,
$$

then

$$
Gf(k,r,z,z',g)
=
|Dmin(k,r,z,z',g,\text{index }r)|^2
\cdot
GGf(k,r,z,z',g).
$$

---

## D36. `Formalism.QuantumDeterminants.RevCS`

This defines the proposition: for every natural numbers $k,r$ and vectors $z,z'$, if $\operatorname{inWb}(k,r,z)$, $\operatorname{inWb}(k,r,z')$,

$$
\operatorname{Re}\bigl(\operatorname{herm}(Hpk_{k,r},z,z)\bigr)<0,
\qquad
\operatorname{Re}\bigl(\operatorname{herm}(Hpk_{k,r},z',z')\bigr)<0,
$$

then

$$
T_z\,T_{z'}
\le
|\operatorname{herm}(Hpk_{k,r},z',z)|^2.
$$

---

## D37. `Formalism.QuantumDeterminants.GGram`

This defines the proposition: for every natural numbers $k,r$ and vectors $z,z'$, if $\operatorname{inWb}(k,r,z)$ and $\operatorname{inWb}(k,r,z')$, then for every $g\in UH(Hpk_{k,r})$,

$$
\bigl(Gf(k,r,z,z',g)\bigr)_{\mathbb C}
=
(-1)^{r+1}\,
\det\bigl(gramM(k,r,z,z',g)\bigr),
$$

where the real number $Gf$ is viewed as a complex number on the left side.

---

## D38. `Formalism.QuantumDeterminants.GNonneg`

This defines the proposition: for every natural numbers $k,r$ and vectors $z,z'$, if $\operatorname{inWb}(k,r,z)$, $\operatorname{inWb}(k,r,z')$, $0<T_z$, and $0<T_{z'}$, then for every $g\in UH(Hpk_{k,r})$,

$$
0\le Gf(k,r,z,z',g).
$$
