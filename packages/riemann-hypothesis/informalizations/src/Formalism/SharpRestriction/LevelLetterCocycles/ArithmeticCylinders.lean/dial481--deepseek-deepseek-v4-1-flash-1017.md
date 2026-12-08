---
module: "src/Formalism/SharpRestriction/LevelLetterCocycles/ArithmeticCylinders.lean"
declarations: ["Formalism.MainNotions.ArithmeticCylinders.admissiblePrimesDyadic", "Formalism.MainNotions.ArithmeticCylinders.MrayRay", "Formalism.MainNotions.ArithmeticCylinders.admissiblePrimesLE", "Formalism.MainNotions.ArithmeticCylinders.adm2", "Formalism.MainNotions.ArithmeticCylinders.IsLabel", "Formalism.MainNotions.ArithmeticCylinders.dualLab", "Formalism.MainNotions.ArithmeticCylinders.Tup", "Formalism.MainNotions.ArithmeticCylinders.Tup2", "Formalism.MainNotions.ArithmeticCylinders.cyl", "Formalism.MainNotions.ArithmeticCylinders.wtOf", "Formalism.MainNotions.ArithmeticCylinders.AllRows", "Formalism.MainNotions.ArithmeticCylinders.AllRows.dimT", "Formalism.MainNotions.ArithmeticCylinders.DimEqTotalCount", "Formalism.MainNotions.ArithmeticCylinders.DimEqGoodCount", "Formalism.MainNotions.ArithmeticCylinders.LabelCountGoodInjective", "Formalism.MainNotions.ArithmeticCylinders.TieAdmG", "Formalism.MainNotions.ArithmeticCylinders.VecAt", "Formalism.MainNotions.ArithmeticCylinders.lawL", "Formalism.MainNotions.ArithmeticCylinders.lawAt", "Formalism.MainNotions.ArithmeticCylinders.goodAt", "Formalism.MainNotions.ArithmeticCylinders.locShare", "Formalism.MainNotions.ArithmeticCylinders.PlaceLawIdempotents"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "04a65c98632420492d3846f1ea8e23f149a3a1543baf30b6856924d2a78f1568", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 53, "undecided": 27, "verified": 22, "wrong": 4}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.MainNotions.ArithmeticCylinders`. It opens the namespaces `Formalism.BasicNotions`, `Formalism.MainNotions`, `Formalism.ConjugateSelfDual`, `ReciprocityTheory.Gal`, `NumberField`, `IsDedekindDomain`, `Polynomial`, `Filter`, and `Topology`, and uses the scoped notation `ComplexOrder`. All definitions and abbreviations below are elaborated in noncomputable mode.

The declarations use the reference structures and definitions cited in the reference material, especially `Formalism.BasicNotions.D7`, `Formalism.BasicNotions.Rows.Data`, `Formalism.BasicNotions.NData`, `Formalism.BasicNotions.NAut`, `Formalism.BasicNotions.NTw`, `Formalism.BasicNotions.NExp`, `Formalism.BasicNotions.NTypes`, and `Formalism.BasicNotions.Part`.

After D6, a fixed ambient object $D$ of type `Formalism.BasicNotions.D7` is introduced. Some declarations take this $D$ explicitly, and some take it implicitly; this is noted below. In several places the prime fact for $D.\texttt{host}.g(k)$ is supplied locally from `D.host.g_prime`. For readability, when $D$ is fixed, $g_k$ denotes $D.\texttt{host}.g(k)$, $\mathrm{cond}$ denotes $D.\texttt{ntypes}.\texttt{cond}$, and $BB(N,g)$ denotes `Formalism.CyclotomicNorms.BB N g`.

---

## D1. `Formalism.MainNotions.ArithmeticCylinders.Conclusion2`

For $D:\texttt{D7}$ and real numbers $C,c,o$, the proposition `Conclusion2 D C c o` states

$$
D.\texttt{what₂.delp}
\le
C\left(
\sum_{i:\mathrm{Fin}\,2}
 (D.R.f:\mathbb R)(D.R.r:\mathbb R)^5
 \log(D.\texttt{host}.g(i))
 (D.\texttt{host}.g(i):\mathbb R)^{-1/2}
\right.
$$

$$
\qquad\qquad
+\frac{(D.R.f:\mathbb R)D.R.m}
 {((\min D.\texttt{host}.q\,D.\texttt{host}.d):\mathbb N):\mathbb R}
+(D.R.r:\mathbb R)(7/8+o)^{D.R.f}
+\exp\left(-\frac{c\,D.R.f}{\log D.R.r}\right)
\left.\vphantom{\sum_{i:\mathrm{Fin}\,2}}\right).
$$

Here $\log$ and $\exp$ are real logarithm and real exponential.

---

## D2. `Formalism.MainNotions.ArithmeticCylinders.ExpDeficitBound`

For $D:\texttt{D7}$ and $x,\varepsilon:\mathbb R$, the proposition `ExpDeficitBound D x eps` states

$$
D.\texttt{what₂.delp}\le \exp\bigl(-x^{\varepsilon/7}\bigr).
$$

---

## D3. `Formalism.MainNotions.ArithmeticCylinders.br2`

For $D:\texttt{D7}$ and $c,o:\mathbb R$, the real number `br2 D c o` is

$$
\sum_{i:\mathrm{Fin}\,2}
 (D.R.f:\mathbb R)(D.R.r:\mathbb R)^5
 \log(D.\texttt{host}.g(i))
 (D.\texttt{host}.g(i):\mathbb R)^{-1/2}
$$

$$
+\frac{(D.R.f:\mathbb R)D.R.m}
 {((\min D.\texttt{host}.q\,D.\texttt{host}.d):\mathbb N):\mathbb R}
+(D.R.r:\mathbb R)(7/8+o)^{D.R.f}
+\exp\left(-\frac{c\,D.R.f}{\log D.R.r}\right).
$$

Thus `Conclusion2 D C c o` is exactly $D.\texttt{what₂.delp}\le C\cdot \texttt{br2}(D,c,o)$.

---

## D4. `Formalism.MainNotions.ArithmeticCylinders.eigSp`

Let $O$ be a commutative ring, $K$ a field, $O\to K$ an algebra structure, $V$ an additive commutative group with $K$-module and $O$-module structures forming a scalar tower over $O\to K$. Let $X$ be a type, $T$ a subalgebra of $O^{(X)}=X\to O$, let

$$
\mathrm{act}:T\to \operatorname{End}_K(V)
$$

be an $O$-algebra homomorphism, and let $\pi:X$. Then `eigSp T act π` is the $K$-submodule of $V$ consisting of all $v\in V$ such that for every $t\in T$,

$$
\mathrm{act}(t)(v)
=
\bigl((t:X\to O)(\pi)\bigr)\cdot v,
$$

where the scalar is the image of $(t(\pi))$ under $O\to K$. The submodule axioms are checked using additivity, zero, and scalar commutation.

---

## D5. `Formalism.MainNotions.ArithmeticCylinders.Conclusion5`

For $D:\texttt{D7}$, `Conclusion5 D` is the following proposition. For every choice of types $O,K,V,X$ with

$$
[\mathrm{CommRing}\,O],\quad [\mathrm{IsDomain}\,O],\quad
[\mathrm{IsDiscreteValuationRing}\,O],\quad
[\mathrm{Field}\,K],\quad [\mathrm{Algebra}\,O\,K],
$$

$$
[\mathrm{IsFractionRing}\,O\,K],\quad
[\mathrm{AddCommGroup}\,V],\quad [\mathrm{Module}\,K\,V],\quad
[\mathrm{Module}\,O\,V],
$$

$$
[\mathrm{IsScalarTower}\,O\,K\,V],\quad
[\mathrm{FiniteDimensional}\,K\,V],\quad
[\mathrm{Fintype}\,X],\quad [\mathrm{DecidableEq}\,X],
$$

and for

$$
T:\mathrm{Subalgebra}\,O\,(X\to O),\quad
\mathrm{act}:T\to \operatorname{End}_K(V),\quad
M:\mathrm{Submodule}\,O\,V,
$$

$$
Z,Zg:\mathrm{Finset}\,X,\quad
\mathrm{prZ},e_0:V\to_K V,\quad nG:\mathbb N,
$$

if the following hypotheses hold, in order:

1. $T$ is a local ring;
2. for all distinct $x,y:X$, there is $t:T$ with $t(x)\ne t(y)$;
3. $M$ is finitely generated over $O$;
4. the $K$-span of $M$ is all of $V$;
5. $M$ is stable under every $t:T$;
6. $\bigsqcup_{\pi:X}\operatorname{eigSp}(T,\mathrm{act},\pi)=V$;
7. $\mathrm{prZ}$ is the identity on each $\operatorname{eigSp}(T,\mathrm{act},\pi)$ for $\pi\in Z$;
8. $\mathrm{prZ}$ is zero on each $\operatorname{eigSp}(T,\mathrm{act},\pi)$ for $\pi\notin Z$;
9. $Zg\subseteq Z$;
10. $e_0\circ e_0=e_0$;
11. $e_0$ commutes with every $\mathrm{act}(t)$;
12. $(nG:O)\ne 0$;
13. for every $m\in M$, $(nG:O)\cdot e_0(m)\in M$;
14. $e_0$ is the identity on each $\operatorname{eigSp}(T,\mathrm{act},\pi)$ for $\pi\in Zg$;
15. $e_0$ is zero on each $\operatorname{eigSp}(T,\mathrm{act},\pi)$ for $\pi\in Z$ with $\pi\notin Zg$,

then, with the following abbreviations:

$$
MZ:=M\text{ mapped by }\mathrm{prZ},
$$

$$
VZ:=\bigsqcup_{\pi\in Z}\operatorname{eigSp}(T,\mathrm{act},\pi),\qquad
\mathrm{MatZ}:=M\cap VZ,
$$

$$
VZg:=\bigsqcup_{\pi\in Zg}\operatorname{eigSp}(T,\mathrm{act},\pi),\qquad
\mathrm{MatZg}:=M\cap VZg,
$$

$$
L:=MZ\text{ mapped by }e_0,
$$

$$
\mathrm{ccAt}(\pi):=\operatorname{Ideal.span}\{a:O\mid
\exists t:T,\ (\forall y\in MZ,\ \mathrm{act}(t)(y)\in \mathrm{MatZ})
\ \text{and}\ a=t(\pi)\},
$$

the conclusion is

$$
\operatorname{length}_O\bigl(L/\operatorname{comap}_{L\to V}(\mathrm{MatZg})\bigr)
\le
\sum_{\pi\in Zg}
\bigl(\operatorname{finrank}_K(\operatorname{eigSp}(T,\mathrm{act},\pi)):\mathbb N_\infty\bigr)
\Bigl(
\operatorname{length}_O(O/\mathrm{ccAt}(\pi))
+
\operatorname{length}_O(O/(nG:O))
\Bigr).
$$

---

## D6. `Formalism.MainNotions.ArithmeticCylinders.Conclusion6`

For $D:\texttt{D7}$, `Conclusion6 D` is the following proposition. For every $n:\mathbb N$, every complex $n\times n$ matrices $Q,\Pi$, and reals $\delta,\mathrm{Dstar},\eta,s$, if

1. $Q$ is positive semidefinite;
2. $\Pi$ is Hermitian;
3. $\Pi^2=\Pi$;
4. $0\le \delta$;
5. $2\delta<1$;
6. $0<\mathrm{Dstar}$;
7. $(\operatorname{rank}\Pi:\mathbb R)\le \delta\,\mathrm{Dstar}$;
8. $(n:\mathbb R)\le (1+s)\mathrm{Dstar}$;
9. $\eta\le 1$;
10. $(Q^2)_{\mathrm{trace}}\in\mathbb R$ satisfies

$$
\operatorname{Re}\operatorname{tr}(Q^2)
\le
(1+\eta)\frac{(\operatorname{Re}\operatorname{tr}Q)^2}{\mathrm{Dstar}},
$$

then, setting $Q_0=(1-\Pi)Q(1-\Pi)$, one has

$$
\operatorname{Re}\operatorname{tr}(Q_0^2)
\le
(1+\eta)\frac{1+s}{(1-\sqrt{2\delta})^2}
\frac{(\operatorname{Re}\operatorname{tr}Q_0)^2}{(\operatorname{rank}(1-\Pi):\mathbb R)},
$$

$$
(1-\sqrt{2\delta})\operatorname{Re}\operatorname{tr}Q
\le
\operatorname{Re}\operatorname{tr}Q_0,
$$

$$
\operatorname{Re}\operatorname{tr}(Q_0^2)\le \operatorname{Re}\operatorname{tr}(Q^2),
$$

and for every $m:\mathbb N$, $B:\mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,m,\mathbb C)$, $Kk:\mathrm{Matrix}(\mathrm{Fin}\,m,\mathrm{Fin}\,m,\mathbb C)$, and $c:\mathbb R$ with $0\le c$, if

$$
Kk-c\,(B^*B)
$$

is positive semidefinite, then

$$
Kk-c\,(B^*(1-\Pi)B)
$$

is positive semidefinite.

---

## D7. `Formalism.MainNotions.ArithmeticCylinders.admissiblePrimesDyadic`

For fixed $D:\texttt{D7}$ and $Y:\mathbb R$, `admissiblePrimesDyadic D Y` is the natural number

$$
\operatorname{Nat.card}\{p:\mathbb N \mid
D.\texttt{ntypes}.\texttt{admissible}(p)\ \wedge\
Y\le p\ \wedge\ (p:\mathbb R)\le 2Y\}.
$$

---

## D8. `Formalism.MainNotions.ArithmeticCylinders.MrayRay`

For fixed $D:\texttt{D7}$ and $a:\mathbb N$, `MrayRay D a` is the proposition: for every prime $p:\mathbb N$, if there exists $\pi:\mathcal O_{D.\texttt{host}.E}$ such that

1. $\pi$, viewed in $D.\texttt{host}.E$, lies in $D.\texttt{host}.K$;
2. $\pi\cdot D.\texttt{host}.\mathrm{conj}(\pi)=p$ in $D.\texttt{host}.E$;
3. $\pi-1$ lies in the ideal of $\mathcal O_{D.\texttt{host}.E}$ generated by $(D.\texttt{ntypes}.\texttt{cond}^{a}:\mathbb N)$,

then

$$
\operatorname{ncard}(\operatorname{placesOver}(D.\texttt{ntypes}.Mray,p))
=
\operatorname{finrank}_{\mathbb Q}(D.\texttt{ntypes}.Mray).
$$

---

## D9. `Formalism.MainNotions.ArithmeticCylinders.admissiblePrimesLE`

For fixed $D:\texttt{D7}$ and $X:\mathbb R$, `admissiblePrimesLE D X` is

$$
\operatorname{Nat.card}\{p:\mathbb N \mid
D.\texttt{ntypes}.\texttt{admissible}(p)\ \wedge\ (p:\mathbb R)\le X\}.
$$

---

## D10. `Formalism.MainNotions.ArithmeticCylinders.adm2`

For fixed $D:\texttt{D7}$ and reals $c_0,c_2$, `adm2 D c₀ c₂` is the proposition

$$
\texttt{MrayRay D 1}
\Longrightarrow
c_2\le (D.\texttt{host}.d:\mathbb R)
\Longrightarrow
\forall X:\mathbb R,\quad
(D.\texttt{ntypes}.\texttt{cond}:\mathbb R)^{1737}\le X
\Longrightarrow
$$

$$
\frac{c_0}{2}\left((4(D.\texttt{ntypes}.\texttt{cond}:\mathbb R)^3)^5\right)^{-1}
\frac{X}{(D.\texttt{ntypes}.\texttt{cond}:\mathbb R)^3\log X}
\le
(\texttt{admissiblePrimesLE D X}:\mathbb R).
$$

---

## D11. `Formalism.MainNotions.ArithmeticCylinders.Conclusion1`

For fixed $D:\texttt{D7}$ and $c_1:\mathbb R$, `Conclusion1 D c₁` is the proposition: for every $X:\mathbb R$, if

1. $0<X$;
2. $c_1\le (D.\texttt{ntypes}.\texttt{cond}:\mathbb R)$;
3. $c_1\le (D.\texttt{host}.d:\mathbb R)$;
4. $21\le D.R.r$;
5. $(D.R.r:\mathbb R)^4(D.\texttt{ntypes}.\texttt{cond}:\mathbb R)^{500} \le (X(D.\texttt{ntypes}.\texttt{cond}:\mathbb R)^{-20})^{1/4}$;
6. $\log X\le (D.\texttt{ntypes}.\texttt{cond}:\mathbb R)$,

then there exists $Y:\mathbb R$ such that

$$
X(D.\texttt{ntypes}.\texttt{cond}:\mathbb R)^{-20}\le Y,
\qquad
Y\le X/2,
$$

and there exist $g_1,g_2:\mathbb N$ such that

$$
D.\texttt{ntypes}.\texttt{admissible}(g_1),\quad
D.\texttt{ntypes}.\texttt{admissible}(g_2),
$$

$$
Y\le g_1,\quad (g_1:\mathbb R)\le 2Y,\quad
Y\le g_2,\quad (g_2:\mathbb R)\le 2Y,
$$

$$
g_1\ne g_2,\quad
\operatorname{Disjoint}\bigl(BB(D.R.r,g_1),BB(D.R.r,g_2)\bigr),
$$

and

$$
Y(D.\texttt{ntypes}.\texttt{cond}:\mathbb R)^{-20}
\le
(\texttt{admissiblePrimesDyadic D Y}:\mathbb R).
$$

---

## D12. `Formalism.MainNotions.ArithmeticCylinders.TwoPrimes`

For fixed $D:\texttt{D7}$ and reals $k,b,C$, `TwoPrimes D k b C` is the proposition that there exists $Y:\mathbb R$ such that

$$
(kb)^8\le Y,\qquad
(D.R.r:\mathbb R)^4(D.\texttt{ntypes}.\texttt{cond}:\mathbb R)^C
\le Y^{1/4},\qquad
2Y\le b^9,
$$

and there exist $g_1,g_2:\mathbb N$ such that

$$
D.\texttt{ntypes}.\texttt{admissible}(g_1),\quad
D.\texttt{ntypes}.\texttt{admissible}(g_2),
$$

$$
Y\le g_1,\quad (g_1:\mathbb R)\le 2Y,\quad
Y\le g_2,\quad (g_2:\mathbb R)\le 2Y,
$$

$$
g_1\ne g_2,\quad
\operatorname{Disjoint}\bigl(BB(D.R.r,g_1),BB(D.R.r,g_2)\bigr).
$$

---

## D13. `Formalism.MainNotions.ArithmeticCylinders.PointsLemma`

For fixed $D:\texttt{D7}$, `PointsLemma D` is the proposition: assume

$$
\operatorname{Disjoint}\bigl(BB(D.R.r,D.\texttt{host}.g(0)),BB(D.R.r,D.\texttt{host}.g(1))\bigr).
$$

Then for every $\sigma:D.\texttt{what₂}.FT$, if $D.\texttt{nd}.\texttt{goodRow}(\sigma)$ and if for every $k:\mathrm{Fin}\,2$ and $v:D.\texttt{nd}.PlG(k)$,

$$
\texttt{TameGen}(D.\texttt{nd},D.\texttt{nd}.\texttt{plOm}.1(D.\texttt{naut}.\texttt{plGw}(k,v)),D.\texttt{ntypes}.\texttt{tg}(k,v)),
$$

then

1. $D.\texttt{ntypes}.\texttt{cuspidal}(\sigma)$;
2. for every $w:D.\texttt{what₂}.\texttt{places}.Pl$, with the prime instance for $D.\texttt{what₂}.\texttt{places}.\texttt{resChar}(w)$,
   

$$
\texttt{IrredOn}(D.\texttt{ntypes}.\texttt{rbar}(\sigma,w),\top),
$$

   and
   - for every $k:\mathrm{Fin}\,2$, if
     

$$
D.\texttt{what₂}.\texttt{places}.\texttt{resChar}(w)\notin
     BB(D.R.r,D.\texttt{host}.g(k)),
$$

     then for every normal subgroup $H_s\le G(D.\texttt{host}.E,D.\texttt{nd}.Om)$ that is open and has solvable quotient $G/H_s$, and that contains $\mathrm{Ine}$ at every place over $D.\texttt{host}.g(k)$, one has
     

$$
\texttt{IrredOn}(D.\texttt{ntypes}.\texttt{rbar}(\sigma,w),H_s);
$$

   - for every $k:\mathrm{Fin}\,2$, if
     

$$
D.\texttt{what₂}.\texttt{places}.\texttt{resChar}(w)\ne D.\texttt{host}.g(k),
$$

     then for every $v:D.\texttt{nd}.PlG(k)$, every $j:\mathrm{Fin}(D.R.m)$, and every unit $u:(\mathbb Z/D.\texttt{host}.g(k))^\times$, if
     

$$
u=D.\texttt{nd}.\texttt{chiT}(k,v,j)
     \quad\text{or}\quad
     u=D.\texttt{nd}.\texttt{chiT}(k,v,j)^{-1},
$$

     then the characteristic polynomial of the matrix underlying
     $D.\texttt{ntypes}.\texttt{rbar}(\sigma,w)(D.\texttt{ntypes}.\texttt{tg}(k,v))$
     does not have as a root the element
     

$$
D.\texttt{ntypes}.\texttt{iota}(k,v,w)\Bigl(
       \texttt{primeToPart}\bigl(D.\texttt{what₂}.\texttt{places}.\texttt{resChar}(w)\bigr)
       \bigl(\mathrm{algebraMap}_{\mathbb Z/\mathbb Z}
       (\mathbb Z/D.\texttt{host}.g(k))
       (\overline{\mathbb F}_{D.\texttt{host}.g(k)})(u)\bigr)
     \Bigr).
$$

---

## D14. `Formalism.MainNotions.ArithmeticCylinders.TheoremThreePrime`

For fixed $D:\texttt{D7}$, `TheoremThreePrime D` is the proposition: assume

$$
\operatorname{Disjoint}\bigl(BB(D.R.r,D.\texttt{host}.g(0)),BB(D.R.r,D.\texttt{host}.g(1))\bigr).
$$

Then for every $i:D.\texttt{nd}.Loc$ and every list

$$
\mathrm{Sig}:\mathrm{List}(\texttt{Part}(D.\texttt{naut}.CG)),
$$

if

1. there exists $x$ such that
   

$$
\texttt{HasParamX}(D.\texttt{nd},D.\texttt{naut},i,x,\mathrm{Sig}),
$$

2. for every $k:\mathrm{Fin}\,2$ and $v:D.\texttt{nd}.PlG(k)$,
   

$$
\deg\bigl(D.\texttt{naut}.\texttt{items₂}(k,D.\texttt{naut}.\texttt{plGw}(k,v),
   \texttt{isoLoc}(D.\texttt{nd},D.\texttt{naut},\mathrm{Sig},D.\texttt{naut}.\texttt{plGw}(k,v)))\bigr)
   =
   D.\texttt{naut}.\texttt{lpDim}\bigl(
   \texttt{isoLoc}(D.\texttt{nd},D.\texttt{naut},\mathrm{Sig},D.\texttt{naut}.\texttt{plGw}(k,v))\bigr),
$$

3. $\texttt{goodSig}(D.\texttt{nd},D.\texttt{naut},\mathrm{Sig})$,

then

$$
\texttt{IsCuspIso}(D.\texttt{nd},D.\texttt{naut},\mathrm{Sig})
$$

and for every representation

$$
\rho:G(D.\texttt{host}.E,D.\texttt{nd}.Om)\to GL(D.R.r,D.\texttt{nd}.O(i)),
$$

if $\texttt{IsRepOfSig}(D.\texttt{nd},D.\texttt{naut},i,\mathrm{Sig},\rho)$, then, writing

$$
\rho_{\mathrm{red}}
:=
\texttt{mapRep}\bigl(
(D.\texttt{naut}.\texttt{kFbar}(i))\circ \operatorname{residue}_{D.\texttt{nd}.O(i)}
\bigr)(\rho),
$$

one has

1. $\texttt{IrredOn}(\rho_{\mathrm{red}},\top)$;
2. for every $k:\mathrm{Fin}\,2$, if
   

$$
D.\texttt{nd}.l(i)\notin BB(D.R.r,D.\texttt{host}.g(k)),
$$

   then for every normal open subgroup $H_s\le G(D.\texttt{host}.E,D.\texttt{nd}.Om)$ with solvable quotient, and containing $\mathrm{Ine}$ at every place over $D.\texttt{host}.g(k)$, one has
   

$$
\texttt{IrredOn}(\rho_{\mathrm{red}},H_s);
$$

3. for every $k:\mathrm{Fin}\,2$, if
   

$$
D.\texttt{nd}.l(i)\ne D.\texttt{host}.g(k),
$$

   then for every $w\in\operatorname{placesOver}(D.\texttt{host}.E,D.\texttt{host}.g(k))$, if
   

$$
\texttt{TameGen}(D.\texttt{nd},D.\texttt{nd}.\texttt{plOm}.1(w),D.\texttt{nd}.\texttt{gam0}(i,w)),
$$

   then the characteristic polynomial of the matrix underlying
   $\rho_{\mathrm{red}}(D.\texttt{nd}.\texttt{gam0}(i,w))$
   does not have as a root
   

$$
D.\texttt{naut}.\texttt{kFbar}(i)\Bigl(
   \operatorname{residue}_{D.\texttt{nd}.O(i)}
   \bigl(\texttt{chi1}(D.\texttt{nd},i,D.\texttt{nd}.\texttt{gam0}(i,w))\bigr)
   \Bigr).
$$

---

## D15. `Formalism.MainNotions.ArithmeticCylinders.atPlace`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$, $v:D.\texttt{nd}.PlG(k)$, and

$$
a:\mathrm{MonoidAlgebra}\,\mathbb C\,(GL(D.R.r,\mathbb Z/D.\texttt{host}.g(k))),
$$

the element

$$
\texttt{atPlace}(D,k,v,a):
\mathrm{MonoidAlgebra}\,\mathbb C\,(G0g(D.\texttt{nd}))
$$

is obtained by mapping the coefficient function of $a$ along the map on group elements

$$
h\longmapsto
\operatorname{Pi.mulSingle}_{\langle k,v\rangle}(h),
$$

i.e. the global tuple in $G0g(D.\texttt{nd})$ which has $h$ in the $(k,v)$-component and identity in all other components. The construction is classical.

---

## D16. `Formalism.MainNotions.ArithmeticCylinders.Conclusion4`

For fixed $D:\texttt{D7}$, `Conclusion4 D` is the conjunction of the following five statements.

1. For every $g:G0g(D.\texttt{nd})$,
   

$$
D.\texttt{ntypes}.\texttt{e0}.\mathrm{coeff}(g)
   \in D.\texttt{ntypes}.\texttt{Qchi}.
$$

2. For every $g:G0g(D.\texttt{nd})$,
   

$$
\operatorname{IsIntegral}_{\mathbb Z}
   \bigl((\operatorname{Nat.card}(G0g(D.\texttt{nd})):\mathbb C)
   \cdot D.\texttt{ntypes}.\texttt{e0}.\mathrm{coeff}(g)\bigr).
$$

3. For every $a:\mathrm{MonoidAlgebra}\,\mathbb C\,(G0g(D.\texttt{nd}))$,
   

$$
D.\texttt{ntypes}.\texttt{e0}\,a=a\,D.\texttt{ntypes}.\texttt{e0}.
$$

4. For every complex representation
   

$$
\rho:\mathrm{Representation}\,\mathbb C\,(G0g(D.\texttt{nd}))\,V
$$

   and every additive subgroup $MM\subseteq V$, if $MM$ is closed under all integral complex scalars and stable under $\rho$, then, with
   

$$
e:=\rho.\mathrm{asAlgebraHom}(D.\texttt{ntypes}.\texttt{e0})
   \quad\text{and}\quad
   c:=(\operatorname{Nat.card}(G0g(D.\texttt{nd})):\mathbb C),
$$

   one has:
   - for every $x\in MM$, $c\,e(x)\in MM$ and $c\,e(x)\in \operatorname{range}(e)$;
   - for every $y\in MM$, if $y\in \operatorname{range}(e)$, then there exists $x\in MM$ with $e(x)=y$;
   - for every $x\in MM$, there exist $u,z\in MM$ such that
     $u\in\operatorname{range}(e)$,
     $z\in\operatorname{range}(\mathrm{id}-e)$,
     and $c\,x=u+z$.
5. For every $\mu$, every $j:\mathbb N$ with $1\le j\le D.R.m$, every parameter $\sigma':D.\texttt{ntypes}.Par$, and every $F\in D.\texttt{ntypes}.\texttt{MtPar}(\mu,j,\sigma')$,
   

$$
D.\texttt{ntypes}.\texttt{goodPar}(\sigma')
   \Longrightarrow
   D.\texttt{ntypes}.\texttt{onMt}(\mu,j,D.\texttt{ntypes}.\texttt{e0})(F)=F,
$$

   and
   

$$
\neg D.\texttt{ntypes}.\texttt{goodPar}(\sigma')
   \Longrightarrow
   D.\texttt{ntypes}.\texttt{onMt}(\mu,j,D.\texttt{ntypes}.\texttt{e0})(F)=0.
$$

6. For every $\mu$, every $\sigma':D.\texttt{ntypes}.Par$, and every
   $F\in D.\texttt{ntypes}.\texttt{AmbPar}(\mu,\sigma')$,
   

$$
D.\texttt{ntypes}.\texttt{goodPar}(\sigma')
   \Longrightarrow
   D.\texttt{ntypes}.\texttt{onAmb}(\mu,D.\texttt{ntypes}.\texttt{e0})(F)=F,
$$

   and
   

$$
\neg D.\texttt{ntypes}.\texttt{goodPar}(\sigma')
   \Longrightarrow
   D.\texttt{ntypes}.\texttt{onAmb}(\mu,D.\texttt{ntypes}.\texttt{e0})(F)=0.
$$

---

## D17. `Formalism.MainNotions.ArithmeticCylinders.labAct`

For fixed $D:\texttt{D7}$, a ring automorphism $\tau:\mathbb C\to\mathbb C$, $k:\mathrm{Fin}\,2$, and a polynomial

$$
f\in(\mathbb Z/D.\texttt{host}.g(k))[X],
$$

the polynomial

$$
\texttt{labAct}(D,\tau,k,f)
\in(\mathbb Z/D.\texttt{host}.g(k))[X]
$$

is chosen classically by `Classical.epsilon` among polynomials $f'$ satisfying:

- $f'$ is monic;
- the root multiset of $f'$ is the image, under the map
  

$$
x\longmapsto
  \operatorname{invFun}(D.\texttt{ntypes}.\texttt{teichC}(k))
  \bigl(\tau(D.\texttt{ntypes}.\texttt{teichC}(k)(x))\bigr),
$$

  of the root multiset of $f$.

Here `invFun` is the chosen inverse function from `Function.invFun`. The definition supplies the local prime fact for $D.\texttt{host}.g(k)$.

---

## D18. `Formalism.MainNotions.ArithmeticCylinders.IsLabel`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$, and a polynomial
$f\in(\mathbb Z/D.\texttt{host}.g(k))[X]$,
`IsLabel D k f` is the proposition

$$
f\text{ is monic}
\quad\wedge\quad
\deg(f)=D.R.r
\quad\wedge\quad
f(0)\ne 0.
$$

Equivalently, the constant coefficient of $f$ is nonzero.

---

## D19. `Formalism.MainNotions.ArithmeticCylinders.dualLab`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$, and
$f\in(\mathbb Z/D.\texttt{host}.g(k))[X]$,
`dualLab D k f` is the polynomial

$$
(\operatorname{coeff}_0(f))^{-1}\cdot f^{\mathrm{rev}},
$$

where $f^{\mathrm{rev}}$ is the reverse polynomial of $f$.

---

## D20. `Formalism.MainNotions.ArithmeticCylinders.adm3`

For fixed $D:\texttt{D7}$, `adm3 D` is the conjunction of three statements.

1. For every $\tau:\mathbb C\to\mathbb C$, every $k:\mathrm{Fin}\,2$, and every polynomial $f$ over $\mathbb Z/D.\texttt{host}.g(k)$, if $\texttt{IsLabel}(D,k,f)$, then the coefficient function of
   

$$
D.\texttt{ntypes}.\texttt{eSer}(k,f)
$$

   transformed coefficientwise by $\tau$ equals the coefficient function of
   

$$
D.\texttt{ntypes}.\texttt{eSer}(k,\texttt{labAct}(D,\tau,k,f)).
$$

2. For every $\mu$, every $j$ with $1\le j\le D.R.m$, every $\sigma':D.\texttt{ntypes}.Par$, every $k:\mathrm{Fin}\,2$, every $v:D.\texttt{nd}.PlG(k)$, and every polynomial $f$ over $\mathbb Z/D.\texttt{host}.g(k)$, if
   

$$
F\in D.\texttt{ntypes}.\texttt{MtPar}(\mu,j,\sigma')
$$

   and
   

$$
D.\texttt{ntypes}.\texttt{onMt}\bigl(\mu,j,
   \texttt{atPlace}(D,k,v,D.\texttt{ntypes}.\texttt{eSer}(k,f))\bigr)(F)\ne 0,
$$

   then
   

$$
f=D.\texttt{ntypes}.\texttt{labPar}(k,\sigma',v).
$$

3. For every $\mu$, every $\sigma':D.\texttt{ntypes}.Par$, every $k:\mathrm{Fin}\,2$, every $v:D.\texttt{nd}.PlG(k)$, and every polynomial $f$ over $\mathbb Z/D.\texttt{host}.g(k)$, if
   

$$
F\in D.\texttt{ntypes}.\texttt{AmbPar}(\mu,\sigma')
$$

   and
   

$$
D.\texttt{ntypes}.\texttt{onAmb}\bigl(\mu,
   \texttt{atPlace}(D,k,v,D.\texttt{ntypes}.\texttt{eSer}(k,f))\bigr)(F)\ne 0,
$$

   then
   

$$
f=\texttt{dualLab}(D,k,D.\texttt{ntypes}.\texttt{labPar}(k,\sigma',v)).
$$

---

## D21. `Formalism.MainNotions.ArithmeticCylinders.ArchimedeanSignatureMatching`

For fixed $D:\texttt{D7}$, `ArchimedeanSignatureMatching D` is the proposition: for every $\sigma:D.\texttt{what₂}.FT$, every $k:\mathrm{Fin}\,2$, and every $v:D.\texttt{nd}.PlG(k)$, with the prime instance for $D.\texttt{host}.g(k)$, the following two statements hold.

First, there exists a list

$$
L:\mathrm{List}\bigl(\mathbb N\times\mathbb N\times\mathrm{Multiset}(\overline{\mathbb F}_{g_k})\bigr)
$$

such that

1. the multiset of pairs obtained from $L$ by projecting to the first two coordinates equals $D.\texttt{ntypes}.\texttt{bc}(\sigma)$;
2. for every $p\in L$, the cardinality of the third component is the first component of $p$, and the third component is stable under raising to the $g_k$-th power;
3. the root multiset of $D.\texttt{nd}.\texttt{lab}(k,\sigma,v)$ equals the sum over $p\in L$ of the third component multiplied by the first component.

Second, if $D.\texttt{ntypes}.\texttt{cuspidal}(\sigma)$ and

$$
\texttt{TameGen}(D.\texttt{nd},D.\texttt{nd}.\texttt{plOm}.1(D.\texttt{naut}.\texttt{plGw}(k,v)),
D.\texttt{ntypes}.\texttt{tg}(k,v)),
$$

then for every place $w:D.\texttt{what₂}.\texttt{places}.Pl$ with

$$
D.\texttt{what₂}.\texttt{places}.\texttt{resChar}(w)\ne g_k,
$$

and with the prime instance for $\texttt{resChar}(w)$, the characteristic polynomial of the matrix underlying

$$
D.\texttt{ntypes}.\texttt{rbar}(\sigma,w)(D.\texttt{ntypes}.\texttt{tg}(k,v))
$$

equals

$$
\prod_{x\in \operatorname{rootsBar}(D.\texttt{nd}.\texttt{lab}(k,\sigma,v))}
(X-\texttt{primeToPart}(\texttt{resChar}(w))(x)),
$$

and there exists $\varphi:G(D.\texttt{host}.E,D.\texttt{nd}.Om)$ such that

$$
D.\texttt{ntypes}.\texttt{rbar}(\sigma,w)
(\varphi\,D.\texttt{ntypes}.\texttt{tg}(k,v)\,\varphi^{-1})
=
\bigl(D.\texttt{ntypes}.\texttt{rbar}(\sigma,w)
(D.\texttt{ntypes}.\texttt{tg}(k,v))\bigr)^{g_k}.
$$

---

## D22. `Formalism.MainNotions.ArithmeticCylinders.Tup`

For fixed $D:\texttt{D7}$ and $k:\mathrm{Fin}\,2$, the abbreviation `Tup D k` is the type

$$
D.\texttt{nd}.PlG(k)\longrightarrow
(\mathbb Z/D.\texttt{host}.g(k))[X].
$$

---

## D23. `Formalism.MainNotions.ArithmeticCylinders.Tup2`

For fixed $D:\texttt{D7}$, the abbreviation `Tup2 D` is the type

$$
\forall k:\mathrm{Fin}\,2,\quad
D.\texttt{nd}.PlG(k)\longrightarrow
(\mathbb Z/D.\texttt{host}.g(k))[X].
$$

Thus an element of `Tup2 D` is a family of polynomials indexed by $k$ and by $D.\texttt{nd}.PlG(k)$.

---

## D24. `Formalism.MainNotions.ArithmeticCylinders.cyl`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$, and a set

$$
S\subseteq \texttt{Tup}(D,k),
$$

the set

$$
\texttt{cyl}(D,k,S)\subseteq \texttt{Tup2}(D)
$$

is

$$
\{t:\texttt{Tup2}(D)\mid t(k)\in S\}.
$$

---

## D25. `Formalism.MainNotions.ArithmeticCylinders.wtOf`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$,

$$
a:\mathrm{MonoidAlgebra}\,\mathbb C\,(GL(D.R.r,\mathbb Z/D.\texttt{host}.g(k))),
$$

and $f\in(\mathbb Z/D.\texttt{host}.g(k))[X]$, the real number `wtOf D k a f` is

$$
\frac{\operatorname{Re}\bigl((a\cdot D.\texttt{ntypes}.\texttt{eSer}(k,f)).\mathrm{coeff}(1)\bigr)}
{\operatorname{Re}\bigl(a.\mathrm{coeff}(1)\bigr)}.
$$

Here $1$ denotes the identity element of the finite group $GL(D.R.r,\mathbb Z/D.\texttt{host}.g(k))$.

---

## D26. `Formalism.MainNotions.ArithmeticCylinders.AllRows`

For $D:\texttt{D7}$, `AllRows D` is a structure in `Type 1` with the following fields, in order.

1. `B` : an element of `Formalism.MainNotions.S.RowsAut`.
2. `n_eq` : $B.I.n=D.R.r$.
3. `f_eq` : $B.I.f=D.R.f$.
4. `labAll` : for every $k:\mathrm{Fin}\,2$,
   

$$
\mathrm{Fin}(D.\texttt{what₂}.Dall)\to
   D.\texttt{nd}.PlG(k)\to
   (\mathbb Z/D.\texttt{host}.g(k))[X].
$$

5. `labAll_label` : for every $k,\sigma,v$,
   $\texttt{IsLabel}(D,k,\texttt{labAll}(k,\sigma,v))$.
6. `inc` : $\mathrm{Fin}(D.\texttt{what₂}.Drows)\to \mathrm{Fin}(D.\texttt{what₂}.Dall)$.
7. `eVec` : for every $k:\mathrm{Fin}\,2$,
   

$$
D.\texttt{nd}.PlG(k)\to
   \mathrm{MonoidAlgebra}\,\mathbb C\,
   (GL(D.R.r,\mathbb Z/D.\texttt{host}.g(k))).
$$

8. `eVec_idem` : for every $k,v$,
   $\texttt{eVec}(k,v)\cdot \texttt{eVec}(k,v)=\texttt{eVec}(k,v)$.
9. `eT` : a function
   

$$
\mathrm{Set}(\texttt{Tup2}(D))\to B.I.Gf\to\mathbb C.
$$

10. `ReT` : a function
    

$$
\mathrm{Set}(\texttt{Tup2}(D))\to
    \bigl(B.I.L2(B.\mu f,B.\texttt{fund})\to_L[\mathbb C]
    B.I.L2(B.\mu f,B.\texttt{fund})\bigr).
$$

11. `ReT_spec` : for every set $S$,
    

$$
B.I.\texttt{IsRConvF}(B.\mu f,B.\texttt{fund},B.R,
    \texttt{eT}(S),\texttt{ReT}(S)).
$$

12. `eT_univ` : $\texttt{eT}(\mathrm{Set.univ})=B.e$.
13. `ReT_univ` : $\texttt{ReT}(\mathrm{Set.univ})=B.Re$.
14. `eT_one` : for every $k:\mathrm{Fin}\,2$ and every finite set
    $S:\mathrm{Finset}(\texttt{Tup}(D,k))$,
    

$$
\operatorname{Re}\bigl(\texttt{eT}(\texttt{cyl}(D,k,S))(1)\bigr)
    =
    \operatorname{Re}(B.e(1))
    \sum_{t\in S}\prod_{v}
    \texttt{wtOf}(D,k,\texttt{eVec}(k,v),t(v)).
$$

---

## D27. `Formalism.MainNotions.ArithmeticCylinders.AllRows.dimT`

Here $D:\texttt{D7}$ is an implicit parameter. For $A:\texttt{AllRows}(D)$ and
$S:\mathrm{Set}(\texttt{Tup2}(D))$, `AllRows.dimT A S` is the natural number

$$
A.B.I.\texttt{Dcount}
(A.B.\sigma s,A.B.\mu f,A.B.\texttt{fund},A.B.R,A.\texttt{ReT}(S)).
$$

Equivalently, it is the dimension count attached to the right-regular representation cut down by the convolution idempotent `A.ReT S`.

---

## D28. `Formalism.MainNotions.ArithmeticCylinders.DimEqTotalCount`

Here $D:\texttt{D7}$ is implicit. For $A:\texttt{AllRows}(D)$, the proposition `DimEqTotalCount A` states

$$
D.\texttt{what₂}.Dall=A.B.D,
$$

where $A.B.D$ is the `RowsAut.D` count attached to $A.B$, i.e. the dimension count for the full representation.

---

## D29. `Formalism.MainNotions.ArithmeticCylinders.DimEqGoodCount`

Here $D:\texttt{D7}$ is implicit. For $A:\texttt{AllRows}(D)$, `DimEqGoodCount A` states

$$
D.\texttt{what₂}.Drows
=
A.\texttt{dimT}\{t:\texttt{Tup2}(D)\mid
D.\texttt{ntypes}.\texttt{goodTuple}(t)\}.
$$

Thus the number of rows equals the dimension count of the good tuple set.

---

## D30. `Formalism.MainNotions.ArithmeticCylinders.LabelCountGoodInjective`

Here $D:\texttt{D7}$ is implicit. For $A:\texttt{AllRows}(D)$, `LabelCountGoodInjective A` is the conjunction of four statements.

1. For every $S:\mathrm{Set}(\texttt{Tup2}(D))$,
   

$$
A.\texttt{dimT}(S)
   =
   \operatorname{Nat.card}\{\tau:\mathrm{Fin}(D.\texttt{what₂}.Dall)\mid
   (k\mapsto A.\texttt{labAll}(k,\tau))\in S\}.
$$

2. The map $A.\texttt{inc}$ is injective.
3. For every $k:\mathrm{Fin}\,2$ and $\sigma:\mathrm{Fin}(D.\texttt{what₂}.Drows)$,
   

$$
A.\texttt{labAll}(k,A.\texttt{inc}(\sigma))
   =
   D.\texttt{nd}.\texttt{lab}(k,D.\texttt{what₂}.\texttt{ft}(\sigma)).
$$

4. For every $\tau:\mathrm{Fin}(D.\texttt{what₂}.Dall)$,
   

$$
D.\texttt{ntypes}.\texttt{goodTuple}(k\mapsto A.\texttt{labAll}(k,\tau))
   \iff
   \tau\in\operatorname{range}(A.\texttt{inc}).
$$

---

## D31. `Formalism.MainNotions.ArithmeticCylinders.TieAdmG`

For fixed $D:\texttt{D7}$, `TieAdmG D` is

$$
\forall k:\mathrm{Fin}\,2,\quad
D.\texttt{ntypes}.\texttt{admissible}(D.\texttt{host}.g(k)).
$$

---

## D32. `Formalism.MainNotions.ArithmeticCylinders.VecAt`

For fixed $D:\texttt{D7}$, the abbreviation `VecAt D` is the type

$$
\forall k:\mathrm{Fin}\,2,\quad
D.\texttt{nd}.PlG(k)\to
\mathrm{MonoidAlgebra}\,\mathbb C\,
(GL(D.R.r,\mathbb Z/D.\texttt{host}.g(k))).
$$

---

## D33. `Formalism.MainNotions.ArithmeticCylinders.lawL`

For fixed $D:\texttt{D7}$, $\mathrm{eV}:\texttt{VecAt}(D)$, and $CL:\mathbb R$, `lawL D eV CL` is the proposition: for every $k:\mathrm{Fin}\,2$ and $v:D.\texttt{nd}.PlG(k)$,

1. for every polynomial $f$,
   

$$
0\le \texttt{wtOf}(D,k,\mathrm{eV}(k,v),f);
$$

2. for every polynomial $f$, if $\texttt{IsLabel}(D,k,f)$ and $f$ is squarefree, then, writing $g=D.\texttt{host}.g(k)$,
   

$$
\frac{1-1/g}{g^{D.R.r}}
   \le
   \texttt{wtOf}(D,k,\mathrm{eV}(k,v),f)
   \le
   \frac{1+CL\cdot D.R.r/g}{g^{D.R.r}};
$$

3. for every finite set $S$ of polynomials over $\mathbb Z/g$, if every $f\in S$ is not squarefree, then
   

$$
\sum_{f\in S}\texttt{wtOf}(D,k,\mathrm{eV}(k,v),f)
   \le
   \frac{3}{g}.
$$

---

## D34. `Formalism.MainNotions.ArithmeticCylinders.entN`

For a type $A$ with zero, $N:\mathbb N$, a matrix
$M:\mathrm{Matrix}(\mathrm{Fin}\,N,\mathrm{Fin}\,N,A)$, and $a,b:\mathbb N$, the element
$\texttt{entN}(M,a,b):A$ is defined by

$$
\texttt{entN}(M,a,b)
=
\begin{cases}
M_{a,b}, & \text{if }a<N\text{ and }b<N,\\
0, & \text{otherwise}.
\end{cases}
$$

The indices in the first case are taken with the proofs of $a<N$ and $b<N$.

---

## D35. `Formalism.MainNotions.ArithmeticCylinders.IsUniUp`

For a type $A$ with zero and one, $N:\mathbb N$, and
$M:\mathrm{Matrix}(\mathrm{Fin}\,N,\mathrm{Fin}\,N,A)$,
`IsUniUp M` is the proposition: for every $a,b:\mathrm{Fin}\,N$,

$$
b<a\implies M_{a,b}=0,
$$

and

$$
a=b\implies M_{a,b}=1.
$$

Thus $M$ is upper unitriangular.

---

## D36. `Formalism.MainNotions.ArithmeticCylinders.eDat`

For natural numbers $g,N$ with a nonzero instance for $g$, a predicate

$$
P:\mathrm{Matrix}(\mathrm{Fin}\,N,\mathrm{Fin}\,N,\mathbb Z/g)\to\mathrm{Prop},
$$

a function

$$
\varphi:\mathrm{Matrix}(\mathrm{Fin}\,N,\mathrm{Fin}\,N,\mathbb Z/g)\to\mathbb Z/g,
$$

and an additive character

$$
\psi_0:\mathrm{AddChar}(\mathbb Z/g,\mathbb C),
$$

the element

$$
\texttt{eDat}(g,N,P,\varphi,\psi_0)
\in
\mathrm{MonoidAlgebra}\,\mathbb C\,(GL(N,\mathbb Z/g))
$$

is defined classically as follows. Let

$$
U=\{u\in GL(N,\mathbb Z/g)\mid P(u)\},
$$

where $u$ is identified with its underlying matrix. Then

$$
\texttt{eDat}(g,N,P,\varphi,\psi_0)
=
|U|^{-1}
\sum_{u\in U}
[u]\,(\psi_0(\varphi(u)))^{-1},
$$

where $[u]$ is the basis element of the monoid algebra at $u$, and $|U|^{-1}$ is the inverse in $\mathbb C$ of the cardinality of $U$ cast to $\mathbb C$.

---

## D37. `Formalism.MainNotions.ArithmeticCylinders.eU`

For natural numbers $g,N$ with a nonzero instance for $g$, and an additive character

$$
\psi_0:\mathrm{AddChar}(\mathbb Z/g,\mathbb C),
$$

`eU g N ψ₀` is

$$
\texttt{eDat}(g,N,\texttt{IsUniUp},
M\mapsto \sum_{i=0}^{N-2}\texttt{entN}(M,i,i+1),\psi_0).
$$

Thus it is the idempotent attached to the unipotent upper-triangular condition, with phase given by the sum of the first superdiagonal entries.

---

## D38. `Formalism.MainNotions.ArithmeticCylinders.phiJ`

For $g:\mathbb N$, $kk,s:\mathbb N$, $N:\mathbb N$, and
$M:\mathrm{Matrix}(\mathrm{Fin}\,N,\mathrm{Fin}\,N,\mathbb Z/g)$,
the element `phiJ kk s M` of $\mathbb Z/g$ is

$$
\sum_{i=0}^{s-2}\texttt{entN}(M,i,i+1)
+
\begin{cases}
\texttt{entN}(M,s-1,s+kk)+\texttt{entN}(M,s+kk,s+kk+1),
& 1\le s,\\
0,& \text{otherwise},
\end{cases}
$$

$$
+\sum_{i=0}^{s-2}\texttt{entN}(M,s+kk+1+i,s+kk+2+i)
+\sum_{a=0}^{kk-2}\texttt{entN}(M,s+a,s+a+1).
$$

All indices are natural numbers, and `entN` is zero when an index is out of range.

---

## D39. `Formalism.MainNotions.ArithmeticCylinders.eJ`

For natural numbers $g,N$ with a nonzero instance for $g$, $kk,s:\mathbb N$, and an additive character

$$
\psi_0:\mathrm{AddChar}(\mathbb Z/g,\mathbb C),
$$

`eJ g N kk s ψ₀` is

$$
\texttt{eDat}\Bigl(
g,N,
M\mapsto
\bigl(\texttt{IsUniUp}(M)\wedge
\forall a,\ s\le a\to a<s+kk\to \texttt{entN}(M,a,s+kk)=0\bigr),
\texttt{phiJ}(kk,s),\psi_0
\Bigr).
$$

Thus it is the idempotent for upper unitriangular matrices with an additional vanishing condition, with phase `phiJ`.

---

## D40. `Formalism.MainNotions.ArithmeticCylinders.lawAt`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$,

$$
a:\mathrm{MonoidAlgebra}\,\mathbb C\,
(GL(D.R.r,\mathbb Z/D.\texttt{host}.g(k))),
$$

and $CL:\mathbb R$, `lawAt D k a CL` is the proposition:

1. for every polynomial $f$,
   

$$
0\le \texttt{wtOf}(D,k,a,f);
$$

2. for every polynomial $f$, if $\texttt{IsLabel}(D,k,f)$ and $f$ is squarefree, then, writing $g=D.\texttt{host}.g(k)$,
   

$$
\frac{1-1/g}{g^{D.R.r}}
   \le
   \texttt{wtOf}(D,k,a,f)
   \le
   \frac{1+CL\cdot D.R.r/g}{g^{D.R.r}};
$$

3. for every finite set $S$ of polynomials over $\mathbb Z/g$, if every $f\in S$ is not squarefree, then
   

$$
\sum_{f\in S}\texttt{wtOf}(D,k,a,f)\le \frac{3}{g}.
$$

---

## D41. `Formalism.MainNotions.ArithmeticCylinders.eUk`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$, and an additive character

$$
\psi_0:\mathrm{AddChar}(\mathbb Z/D.\texttt{host}.g(k),\mathbb C),
$$

`eUk D k ψ₀` is `eU` specialized to

$$
g=D.\texttt{host}.g(k),\qquad N=D.R.r.
$$

The required nonzero instance for $D.\texttt{host}.g(k)$ is obtained from the fact that it is prime.

---

## D42. `Formalism.MainNotions.ArithmeticCylinders.eJk`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$, and an additive character

$$
\psi_0:\mathrm{AddChar}(\mathbb Z/D.\texttt{host}.g(k),\mathbb C),
$$

`eJk D k ψ₀` is `eJ` specialized to

$$
g=D.\texttt{host}.g(k),\qquad N=D.R.r,\qquad
kk=D.R.k,\qquad s=D.R.m/2-1.
$$

The nonzero instance for $D.\texttt{host}.g(k)$ is obtained from primality.

---

## D43. `Formalism.MainNotions.ArithmeticCylinders.ConclusionL`

For fixed $D:\texttt{D7}$, `ConclusionL D` is the proposition: for every $k:\mathrm{Fin}\,2$ and every additive character

$$
\psi_0:\mathrm{AddChar}(\mathbb Z/D.\texttt{host}.g(k),\mathbb C),
$$

if

$$
\psi_0\ne 1
\quad\text{and}\quad
2D.R.r\le D.\texttt{host}.g(k),
$$

then

$$
\texttt{lawAt}(D,k,\texttt{eUk}(D,k,\psi_0),6)
\quad\wedge\quad
\texttt{lawAt}(D,k,\texttt{eJk}(D,k,\psi_0),6).
$$

---

## D44. `Formalism.MainNotions.ArithmeticCylinders.admLq`

For fixed $D:\texttt{D7}$, `admLq D` is the proposition: for every $k:\mathrm{Fin}\,2$ and every nontrivial additive character

$$
\psi_0:\mathrm{AddChar}(\mathbb Z/D.\texttt{host}.g(k),\mathbb C),
$$

with the local prime instance for $D.\texttt{host}.g(k)$, the following hold.

1. For every polynomial $f$,
   

$$
0\le \texttt{wtOf}(D,k,\texttt{eUk}(D,k,\psi_0),f)
   \quad\wedge\quad
   0\le \texttt{wtOf}(D,k,\texttt{eJk}(D,k,\psi_0),f).
$$

2. For every polynomial $f$, if $\texttt{IsLabel}(D,k,f)$ and $f$ is squarefree, then, writing $g=D.\texttt{host}.g(k)$,
   

$$
\texttt{wtOf}(D,k,\texttt{eUk}(D,k,\psi_0),f)
   =
   \left(
   \prod_{P\in\operatorname{normalizedFactors}(f)}
   (g^{\deg P}-1)
   \right)^{-1}.
$$

3. For every polynomial $f$, if $\texttt{IsLabel}(D,k,f)$, then
   

$$
\left(1-\frac1g\right)
   \texttt{wtOf}(D,k,\texttt{eUk}(D,k,\psi_0),f)
   \le
   \texttt{wtOf}(D,k,\texttt{eJk}(D,k,\psi_0),f).
$$

4. For every polynomial $f$, if $\texttt{IsLabel}(D,k,f)$ and $f$ is squarefree, then
   

$$
\texttt{wtOf}(D,k,\texttt{eJk}(D,k,\psi_0),f)
   \le
   \left(1+\frac1g\right)^{D.R.r}
   \texttt{wtOf}(D,k,\texttt{eUk}(D,k,\psi_0),f).
$$

---

## D45. `Formalism.MainNotions.ArithmeticCylinders.LiftingLemmasStatement`

For fixed $D:\texttt{D7}$, `LiftingLemmasStatement D` is the implication

$$
\texttt{admLq}(D)\Longrightarrow \texttt{ConclusionL}(D).
$$

---

## D46. `Formalism.MainNotions.ArithmeticCylinders.goodAt`

For fixed $D:\texttt{D7}$, $k:\mathrm{Fin}\,2$, and
$t:\texttt{Tup}(D,k)$, `goodAt D k t` is defined using the local prime instance for $D.\texttt{host}.g(k)$: it is the conjunction

$$
\texttt{IsGood}(D.R.r,D.\texttt{host}.g(k),t,D.\texttt{nd}.\texttt{chiT}(k))
$$

and

$$
\texttt{IsGood}\bigl(D.R.r,D.\texttt{host}.g(k),t,
(v,j)\mapsto (D.\texttt{nd}.\texttt{chiT}(k,v,j))^{-1}\bigr).
$$

---

## D47. `Formalism.MainNotions.ArithmeticCylinders.locShare`

For fixed $D:\texttt{D7}$, $\mathrm{eV}:\texttt{VecAt}(D)$, $k:\mathrm{Fin}\,2$, and a finite set
$S:\mathrm{Finset}(\texttt{Tup}(D,k))$, the real number `locShare D eV k S` is

$$
\sum_{t\in S}\prod_{v}
\texttt{wtOf}(D,k,\mathrm{eV}(k,v),t(v)).
$$

---

## D48. `Formalism.MainNotions.ArithmeticCylinders.LocalShareBound`

For fixed $D:\texttt{D7}$, $\mathrm{eV}:\texttt{VecAt}(D)$, and reals $C,c,o$, `LocalShareBound D eV C c o` is the proposition: for every $k:\mathrm{Fin}\,2$ and every finite set $S:\mathrm{Finset}(\texttt{Tup}(D,k))$, if every $t\in S$ is not good, i.e.

$$
\forall t\in S,\quad \neg \texttt{goodAt}(D,k,t),
$$

then

$$
\texttt{locShare}(D,\mathrm{eV},k,S)
\le
C\cdot \texttt{br2}(D,c,o).
$$

---

## D49. `Formalism.MainNotions.ArithmeticCylinders.LocalShareExpBound`

For fixed $D:\texttt{D7}$, $\mathrm{eV}:\texttt{VecAt}(D)$, and reals $x,\varepsilon$, `LocalShareExpBound D eV x eps` is the proposition: for every $k:\mathrm{Fin}\,2$ and every finite set $S:\mathrm{Finset}(\texttt{Tup}(D,k))$, if every $t\in S$ is not good, then

$$
\texttt{locShare}(D,\mathrm{eV},k,S)
\le
\exp\bigl(-x^{\varepsilon/7}\bigr).
$$

---

## D50. `Formalism.MainNotions.ArithmeticCylinders.PlaceLawIdempotents`

Here $D:\texttt{D7}$ is implicit. For $A:\texttt{AllRows}(D)$ and $CL:\mathbb R$, `PlaceLawIdempotents A CL` is

$$
\texttt{lawL}(D,A.\texttt{eVec},CL).
$$

---

## D51. `Formalism.MainNotions.ArithmeticCylinders.place_law_of_statement`

For $A:\texttt{AllRows}(D)$, `hL : ConclusionL D`, `hg : ∀ k, 2*D.R.r ≤ D.host.g(k)`, and

$$
hV:\forall k\,v,\ \exists \psi_0:\mathrm{AddChar}(\mathbb Z/D.\texttt{host}.g(k),\mathbb C),
\ \psi_0\ne 1\ \wedge\
\bigl(A.\texttt{eVec}(k,v)=\texttt{eUk}(D,k,\psi_0)
\ \vee\
A.\texttt{eVec}(k,v)=\texttt{eJk}(D,k,\psi_0)\bigr),
$$

the theorem `place_law_of_statement A hL hg hV` proves

$$
\texttt{PlaceLawIdempotents}(A,6).
$$

Proof. Unfolding `PlaceLawIdempotents` means proving `lawL D A.eVec 6`. Introduce $k$ and $v$. Apply $hV(k,v)$ to obtain $\psi_0$, the nontriviality hypothesis $h\psi$, and the disjunction that $A.\texttt{eVec}(k,v)$ is either `eUk D k ψ₀` or `eJk D k ψ₀`. In the first case, use the first conjunct of

$$
hL(k,\psi_0,h\psi,hg(k)),
$$

which gives `lawAt D k (eUk D k ψ₀) 6`, and rewrite by the equality from the disjunction. In the second case, use the second conjunct of the same result, which gives `lawAt D k (eJk D k ψ₀) 6`, and again rewrite. Thus all conditions of `lawL` are verified for every $k,v$.

---

## D52. `Formalism.MainNotions.ArithmeticCylinders.admitted`

For fixed $D:\texttt{D7}$ and reals $c_0,c_2$, `admitted D c₀ c₂` is the conjunction

$$
\texttt{MrayRay}(D,1)
\wedge
\texttt{adm2}(D,c_0,c_2)
\wedge
\texttt{adm3}(D)
\wedge
\texttt{ArchimedeanSignatureMatching}(D).
$$

---

## D53. `Formalism.MainNotions.ArithmeticCylinders.Stmt`

For fixed $D:\texttt{D7}$ and reals $c_0,c_2,c_1$, `Stmt D c₀ c₂ c₁` is the proposition

$$
0<c_0
\Longrightarrow
\frac{2^{14}}{c_0}\le c_1
\Longrightarrow
c_2\le c_1
\Longrightarrow
\texttt{admitted}(D,c_0,c_2)
\Longrightarrow
$$

$$
\texttt{Conclusion1}(D,c_1)
\wedge
\texttt{PointsLemma}(D)
\wedge
\texttt{Conclusion4}(D)
\wedge
\texttt{Conclusion5}(D)
\wedge
\texttt{Conclusion6}(D).
$$
