---
module: "src/Formalism/QuotientMetricDivisors/ScalarLiftLowerBoundRows.lean"
declarations: ["Formalism.DivisionValues.LPrimeBound", "Formalism.DivisionValues.PhFactorialOne", "Formalism.DivisionValues.HookRowsLower"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3c2292854741238ef6870c1353b1c3387e68c7602d97b33842ed751c454e65d3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 4, "verified": 3, "wrong": 4}
---

# Setting

The module is in the namespace `Formalism.DivisionValues`, inside a noncomputable section, and it opens `Finset`, `NumberField`, and `IsDedekindDomain`. There are no ambient section variables. Every declaration listed below is a definition of a proposition; none is a structure, theorem, or instance. Hence each declaration has no explicit parameters, and all variables and typeclass assumptions described are universally quantified inside the proposition.

Whenever a type variable is introduced as `Type`, it is a type in `Type 0`, not a universe-polymorphic type. For a number field $K$, $\mathcal O_K$ denotes its ring of integers. All logarithms are real natural logarithms. A finite type or finite set is summed over with ordinary finite sums; cardinalities used in real formulas are coerced to $\mathbb R$. The function $\operatorname{ph}$ is `Formalism.LatticeIndexTer.ph`, defined by $\operatorname{ph}(u)=u\log u-u$. The functions `lw` and `vw` are the reference definitions with those names.

# D1. `Formalism.DivisionValues.LevelLogs`

This defines a closed proposition. It asserts that for all real numbers

$$
L,b,g_1,g_2,Y_g,T,DF,m,C_Y,C_T,
$$

if

$$
1\le L,\qquad b=\exp L,
$$

$$
0<g_1,\qquad g_1\le 2Y_g,\qquad 0<g_2,\qquad g_2\le 2Y_g,\qquad \log Y_g\le C_Y L,
$$

$$
0<T,\qquad T\le b^{C_T m},\qquad 0<DF,\qquad DF^2\le g_1,
$$

then

$$
\log(g_1g_2)\le (2C_Y+2)L,
$$

$$
\log T\le C_T m L,
$$

and

$$
\log DF\le \frac{C_Y+1}{2}L.
$$

These three inequalities are conjoined. The power $b^{C_T m}$ is real exponentiation.

# D2. `Formalism.DivisionValues.LPrimeBound`

This defines a closed proposition. It asserts that for all real numbers

$$
x,L,b,a,rd,La,g,n_V,L',C_g,C_n,
$$

if

$$
1\le x,\qquad 0\le L,\qquad b=\exp L,\qquad a=xb,\qquad 1\le rd,\qquad La=\log(a\,rd),
$$

$$
0<g,\qquad \log g\le C_g L,\qquad 0<n_V,\qquad \log n_V\le C_n\log x,\qquad 0\le C_g,\qquad 0\le C_n,
$$

and

$$
L'=\log(b\,rd\,g\,n_V),
$$

then

$$
L'\le (1+C_g+C_n)La
$$

and

$$
L\le La.
$$

# D3. `Formalism.DivisionValues.ReduceDi`

This defines a closed proposition. Let $J,Pl,Emb$ be types in `Type`, with `Fintype` instances for all three and a `Nonempty` instance for $Emb$. Let

$$
logK,mid:J\times Emb\to\mathbb R,\qquad
logOm\tau:Pl\times Emb\to\mathbb R,
$$

$$
hK:J\to\mathbb R,\qquad
ph\nu,n\nu:J\times Pl\to\mathbb R,
$$

and let

$$
logOm,f,m,N,L,La,dC,logg,logT,C_1,C_2,C_3,C_4\in\mathbb R.
$$

The proposition asserts that if all of the following hold:

1. For all $j\in J$, $s\in Emb$,

$$
logK(j,s)\le
\sum_{\rho\in Pl}\bigl(ph\nu(j,\rho)-n\nu(j,\rho)\,logOm\tau(\rho,s)\bigr)
+mid(j,s)
+C_1 f m^2 N^2\bigl(L+(logg+logT)\bigr).
$$

2. For all $j\in J$,

$$
hK(j)=\frac{1}{\#Emb}\sum_{s\in Emb} logK(j,s).
$$

3. For all $\rho\in Pl$,

$$
\frac{1}{\#Emb}\sum_{s\in Emb} logOm\tau(\rho,s)=logOm.
$$

4. For all $j\in J$,

$$
\frac{1}{\#Emb}\sum_{s\in Emb} mid(j,s)\le C_2 f N^2 L.
$$

5. $logg\le C_3 L$.

6. $logT\le C_4 m L$.

7. $0\le f$, $1\le m$, $0\le L$, $L\le La$, $0\le dC$, $0\le C_1$, $0\le C_2$, $0\le C_3$, and $0\le C_4$,

then there exists a function $eK:J\to\mathbb R$ such that for every $j\in J$,

$$
hK(j)\le
\sum_{\rho\in Pl}\bigl(ph\nu(j,\rho)-n\nu(j,\rho)\,logOm\bigr)+eK(j),
$$

and for every $j\in J$,

$$
eK(j)\le
\bigl(C_2+C_1(1+C_3+C_4)\bigr)
\Bigl(fN^2(La+dC)+f m^3N^2L\Bigr).
$$

# D4. `Formalism.DivisionValues.ScalarLiftLowerBound`

This defines a closed proposition. Let $J,Pl,Emb,Frm$ be types in `Type`, with `Fintype` instances for all four, and with `Nonempty` instances for $Emb$ and $Frm$. Let

$$
loglam:J\times Frm\times Emb\to\mathbb R,
$$

$$
Hp,Hm:J\times Pl\to\mathbb N,
$$

and let

$$
mlam,f,m,n_V,N,L',La,C_1,C_2\in\mathbb R.
$$

The proposition asserts that if all of the following hold:

1. For all $j\in J$, $\pi\in Frm$, $s\in Emb$,

$$
\sum_{\rho\in Pl}\log\bigl((Hp(j,\rho):\mathbb R)(Hm(j,\rho):\mathbb R)\bigr)
-C_1 f n_V^2 L'
\le loglam(j,\pi,s).
$$

2. For all $j\in J$, $\rho\in Pl$, $0<Hp(j,\rho)$.

3. For all $j\in J$, $\rho\in Pl$, $0<Hm(j,\rho)$.

4. $0\le n_V$, $n_V\le N$, $L'\le C_2La$, $0\le La$, $0\le f$, $0\le C_1$, $0\le C_2$.

5. $\#J=m$ as a real number.

6. 

$$
mlam=
\frac{1}{\#Emb}
\sum_{s\in Emb}\min_{\pi\in Frm}\sum_{j\in J} loglam(j,\pi,s),
$$

where the minimum is over the nonempty finite type $Frm$,

then both of the following hold:

(a) For all $j\in J$, $\pi\in Frm$, $s\in Emb$,

$$
\sum_{\rho\in Pl}\log(Hp(j,\rho):\mathbb R)
-C_1C_2 f N^2 La
\le loglam(j,\pi,s).
$$

(b)

$$
\sum_{j\in J}\sum_{\rho\in Pl}\log(Hp(j,\rho):\mathbb R)
-C_1C_2 m f N^2 La
\le mlam.
$$

# D5. `Formalism.DivisionValues.PhFactorialOne`

This defines a closed proposition. It asserts that for every natural number $n$, if $1\le n$, then

$$
\operatorname{ph}(n)+1\le \log(n!),
$$

where $n$ is viewed as a real number and $n!$ is the factorial, also viewed as a real number.

# D6. `Formalism.DivisionValues.HookRowsLower`

This defines a closed proposition. It asserts that for every natural number $n$, every function $r:\operatorname{Fin} n\to\mathbb N$, every function $c':\operatorname{Fin} n\to\mathbb R$, and all real numbers

$$
w,S,sh,A,logH,
$$

if

1. 

$$
\sum_{i\in\operatorname{Fin} n}\log\bigl((r_i)!:\mathbb R\bigr)\le logH,
$$

2. for every $i\in\operatorname{Fin} n$,

$$
1\le w+c'_i-sh,\qquad w+c'_i-sh\le (r_i:\mathbb R),\qquad c'_i\le S,
$$

3. $0\le sh$,

4. $w+S\le A$,

then

$$
\sum_{i\in\operatorname{Fin} n}\bigl(\operatorname{ph}(w+c'_i)+1\bigr)
-(n:\mathbb R)\,sh\,\log A
\le logH.
$$

# D7. `Formalism.DivisionValues.ScalarLiftLowerBoundRows`

This defines a closed proposition. Let $J,Pl,Emb,Frm$ be types in `Type`, with `Fintype` instances for all four, and with `Nonempty` instances for $Emb$ and $Frm$. Let $n\in\mathbb N$. Let

$$
loglam:J\times Frm\times Emb\to\mathbb R,
$$

$$
Hp,Hm:J\times Pl\to\mathbb N,
$$

$$
r:J\times Pl\to\operatorname{Fin} n\to\mathbb N,
$$

$$
c':J\times Pl\to\operatorname{Fin} n\to\mathbb R,
$$

$$
w:J\times Pl\to\mathbb R,
$$

and let

$$
mlam,f,m,n_V,N,L',La,A,Sc,cs,C_1,C_2\in\mathbb R.
$$

The proposition asserts that if all of the following hold:

1. For all $j\in J$, $\pi\in Frm$, $s\in Emb$,

$$
\sum_{\rho\in Pl}\log\bigl((Hp(j,\rho):\mathbb R)(Hm(j,\rho):\mathbb R)\bigr)
-C_1 f n_V^2 L'
\le loglam(j,\pi,s).
$$

2. For all $j\in J$, $\rho\in Pl$, $0<Hp(j,\rho)$.

3. For all $j\in J$, $\rho\in Pl$, $0<Hm(j,\rho)$.

4. $0\le n_V$, $n_V\le N$, $L'\le C_2La$, $0\le La$, $0\le f$, $0\le C_1$, $0\le C_2$.

5. $\#J=m$ as a real number.

6.

$$
mlam=
\frac{1}{\#Emb}
\sum_{s\in Emb}\min_{\pi\in Frm}\sum_{j\in J} loglam(j,\pi,s).
$$

7. For all $j\in J$, $\rho\in Pl$,

$$
\sum_{i\in\operatorname{Fin} n}\log\bigl((r(j,\rho,i))!:\mathbb R\bigr)
\le \log(Hp(j,\rho):\mathbb R).
$$

8. For all $j\in J$, $\rho\in Pl$, $i\in\operatorname{Fin} n$,

$$
1\le w(j,\rho)+c'(j,\rho,i)-cs\,N,
$$

$$
w(j,\rho)+c'(j,\rho,i)-cs\,N\le (r(j,\rho,i):\mathbb R),
$$

and

$$
c'(j,\rho,i)\le Sc.
$$

9. For all $j\in J$, $\rho\in Pl$,

$$
w(j,\rho)+Sc\le A.
$$

10. $La=\log A$.

11. $(n:\mathbb R)\le N$, $\#Pl\le f$ as real numbers, and $0\le cs$,

then

$$
\sum_{j\in J}\sum_{\rho\in Pl}\sum_{i\in\operatorname{Fin} n}
\bigl(\operatorname{ph}(w(j,\rho)+c'(j,\rho,i))+1\bigr)
-(C_1C_2+cs)\,m\,f\,N^2\,La
\le mlam.
$$

# D8. `Formalism.DivisionValues.ReduceDiii`

This defines a closed proposition. Let $Pl,Emb$ be types in `Type`, with `Fintype` instances and a `Nonempty` instance for $Emb$. Let $TT$ be a finite set of elements of $Pl$, with decidable membership. Let

$$
logP,orth:Emb\to\mathbb R,
$$

$$
aT,n\tau,D_1:Pl\to\mathbb R,
$$

and let

$$
hP,logT,La,L,m,f,N,S,\eta,b',C_1,C_2,C_3,C_4\in\mathbb R.
$$

The proposition asserts that if all of the following hold:

1. For all $s\in Emb$,

$$
logP(s)\le -\left(\sum_{\tau\in Pl}n\tau(\tau)\right)logT+orth(s).
$$

2. For all $s\in Emb$,

$$
orth(s)\le C_3\left(\sum_{\tau\in Pl}\bigl(N D_1(\tau)+N^2\bigr)\right)La.
$$

3. 

$$
hP=\frac{1}{\#Emb}\sum_{s\in Emb}logP(s).
$$

4. For all $\tau\in TT$,

$$
aT(\tau)-C_1\bigl(b'+S+m\eta+N\bigr)\le n\tau(\tau).
$$

5. For all $\tau\notin TT$,

$$
-C_1\bigl(S+m\eta+N\bigr)\le n\tau(\tau).
$$

6. For all $\tau\in Pl$,

$$
D_1(\tau)\le C_4(S+m\eta)+\bigl(\text{if }\tau\in TT\text{ then }C_4b'\text{ else }0\bigr).
$$

7. $0\le logT$, $logT\le C_2mL$, $0\le L$, $L\le La$, $0\le m$, $m\le N$, $0\le S$, $0\le\eta$, $0\le b'$, $\#Pl\le f$ as real numbers, $0\le C_1$, $0\le C_2$, $0\le C_3$, and $0\le C_4$,

then

$$
hP\le
-\sum_{t\in TT}aT(t)\,logT
+\bigl(C_1C_2+C_3(C_4+1)\bigr)
\Bigl((\#TT)\,b'\,N+f(m\eta+S)N+fN^2\Bigr)La.
$$

# D9. `Formalism.DivisionValues.PrimeLogSum`

This defines a closed proposition. It asserts that for every real number $Y$, if $1\le Y$, then for every finite set $s$ of natural numbers such that every $p\in s$ is prime and satisfies $p\le Y$ as a real number,

$$
\sum_{p\in s}\frac{\log p}{p}\le \log Y+\log 4.
$$

# D10. `Formalism.DivisionValues.PlaceLogSum`

This defines a closed proposition. It asserts that for every type $K$ in `Type` with field and number field instances, every function

$$
\ell:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb N,
$$

every finite set $S$ of height-one spectra of $\mathcal O_K$, and every real $Y$, if $1\le Y$ and if for every $w\in S$,

- $\ell(w)$ is a prime natural number,
- the natural number $\ell(w)$, viewed as an element of $\mathcal O_K$, belongs to the ideal $w.asIdeal$,
- $(\ell(w):\mathbb R)\le Y$,

then

$$
\sum_{w\in S}
lw(w)\cdot
\left(
\bigl(vw(w,(\ell(w):K)):\mathbb R\bigr)
\cdot
\frac{1}{(\ell(w):\mathbb R)}
\right)
\le \log Y+\log 4.
$$

Here $vw$ takes values in $\mathbb Z$ and is coerced to $\mathbb R$.

# D11. `Formalism.DivisionValues.OnCutoff`

This defines a closed proposition. Let $K$ be a type in `Type` with field and number field instances. Let

$$
\ell:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb N
$$

and let $S$ be a finite set of height-one spectra of $\mathcal O_K$. Let

$$
x,\varepsilon,L,b,B_0,x_e,m,f,k,W,Sc,\eta,w'',DF,C_d,C_D,C_0
$$

be real numbers. The proposition asserts that if all of the following hold:

1. For every $w\in S$, $\ell(w)$ is prime, the natural number $\ell(w)$, viewed as an element of $\mathcal O_K$, belongs to $w.asIdeal$, and

$$
(\ell(w):\mathbb R)\le C_d\,DF.
$$

2. $1\le C_d$.

3. $1\le DF$.

4. $\log DF\le C_D L$.

5. $L=x^\varepsilon$, with real exponentiation.

6. $1\le L$.

7. $B_0=f\,m\,b\,x^\varepsilon$.

8. $1\le m$, $0\le f$, $1\le k$, $0\le W$, $W\le 2fb$.

9. $0\le Sc$, $0\le\eta$, $kSc\le w''$, $w''\le b$, $k\eta\le b$.

10. $0\le C_0$.

11. $\log k+1\le x_e$,

then, setting

$$
\Sigma=
\sum_{w\in S}
lw(w)\cdot
\left(
\bigl(vw(w,(\ell(w):K)):\mathbb R\bigr)
\left(
\frac{C_0\log k\,m\,W}{(\ell(w):\mathbb R)}
+
\frac{C_0 f k(Sc+\eta)}{(\ell(w):\mathbb R)}
\right)
\right),
$$

both of the following inequalities hold:

$$
\Sigma\le
2C_0\bigl(\log C_d+C_D+\log 4\bigr)(\log k+1)B_0,
$$

and

$$
\Sigma\le
2C_0\bigl(\log C_d+C_D+\log 4\bigr)x_eB_0.
$$
