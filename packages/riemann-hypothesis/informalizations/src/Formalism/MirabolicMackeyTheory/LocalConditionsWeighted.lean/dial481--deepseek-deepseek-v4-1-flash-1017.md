---
module: "src/Formalism/MirabolicMackeyTheory/LocalConditionsWeighted.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.TwistSetDouble", "Formalism.EigenvalueLevelCeiling.EnlargeInitialLattice", "Formalism.EigenvalueLevelCeiling.TwChain", "Formalism.EigenvalueLevelCeiling.ScalarLevel", "Formalism.EigenvalueLevelCeiling.CeilShift", "Formalism.EigenvalueLevelCeiling.LevelCeil", "Formalism.EigenvalueLevelCeiling.LevelPlace", "Formalism.EigenvalueLevelCeiling.ConstB", "Formalism.EigenvalueLevelCeiling.BlockType", "Formalism.EigenvalueLevelCeiling.GapNum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "19252d507eb71ce96b3d3186f374619ab000fcf0ba3bc05cdd1faa6b15ccc695", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 6, "verified": 10, "wrong": 1}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.EigenvalueLevelCeiling`. It opens the namespaces `Module`, `NumberField`, `IsDedekindDomain`, and `Formalism.DivisionValues`. All types quantified below live in Lean’s `Type`, not in a higher universe. For a number field $K$, write $\mathcal O_K$ for its ring of integers and $H_K$ for the type of height-one spectra of $\mathcal O_K$. The notation $\operatorname{conjPl}(w)$ is the conjugate height-one spectrum; $\operatorname{vw}_w(a)$ is the integer valuation; $\operatorname{lw}(w)$ is real; $\operatorname{plc}(w)$ is a natural number; $\operatorname{ramw}(w)$ is an integer; $\operatorname{ellw}(w)$ is real; $\operatorname{lix}_w(A,B)$ and $\operatorname{idx}_w(A,B)$ are integers; $\operatorname{matLat}(\theta)(T)$ is a lattice obtained by applying the matrix $\theta$. For a submodule $A$, $\operatorname{cut}_W A$ denotes the intersection with $W$ after restriction of scalars, and $\operatorname{sc}_a A$ denotes the image of $A$ under multiplication by $a$. The term $\operatorname{eig}(\rho,U,\psi)$ denotes the common eigenspace submodule built from a representation $\rho$, subgroup $U$, and function $\psi$. The predicate $\operatorname{IsLatIn}(W,A)$ says that $A$ is finitely generated and spans $W$ over $K$. The predicate $\operatorname{IsMackey}(U,\psi)$ is the Mackey condition from the reference material. All declarations in this module are closed definitions of propositions, with no external parameters; each is a `def` whose body is a proposition. The definitions `TwistSetDouble` and `OnExportSet` use classical logic for equality tests inside conditionals.

---

D1. `Formalism.EigenvalueLevelCeiling.OnLocalJ`

This defines a proposition. For every number field $K$ with a star-ring structure, every finite-dimensional $K$-vector space $Z$ that is also an $\mathcal O_K$-module compatibly with the scalar tower, every $w\in H_K$, every finite group $P$, every representation $\rho$ of $P$ on $Z$ over $K$, every subgroup $U\le P$, and every $\psi:P\to\mathcal O_K$, assume $\operatorname{IsMackey}(U,\psi)$. Then for every $K$-submodule $V_0\le Z$ and every $K$-linear endomorphism $e:Z\to Z$ with $e\circ e=e$ and $\operatorname{range}(e)=V_0$, and for every $\mathcal O_K$-submodules

$$
M,\ Th,\ Th_K,\ Th_0,\ Th_J,\ X_3,\ X_4 \le Z,
$$

assume in order:

1. $\operatorname{IsLatIn}(\top,M)$;
2. $\operatorname{IsLatIn}(\top,Th)$;
3. $\operatorname{IsLatIn}(\top,Th_K)$;
4. $Th\le M$;
5. $Th_0$ is finitely generated;
6. $Th_0\le \operatorname{eig}(\rho,U,\psi)$ after restriction of scalars to $\mathcal O_K$;
7. for every $g\in P$, $M$ is invariant under $\rho(g)$, i.e. $\rho(g)(M)\le M$;
8. for every $g\in P$, $Th$ is invariant under $\rho(g)$;
9. for every nonzero $\sigma\in K$, $Th\le \operatorname{sc}_\sigma Th_K$;
10. $\operatorname{sc}_{|U|}\bigl(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)} Th_K\bigr)\le Th_0$;
11. for $a\in K$, $E\in\mathbb N$, $r\in\mathbb R$, with $a\ne0$ and $\operatorname{vw}_w(a)=E$, one has for every $K$-submodule $W\le Z$

$$
(\operatorname{lix}_w(\operatorname{cut}_W M,\operatorname{cut}_W Th):\mathbb R)
\le E\,\dim_K(W)+r;
$$

12. $\operatorname{IsLatIn}\bigl(\operatorname{eig}(\rho,U,\psi)\cap V_0,\ e(Th_0)\bigr)$;
13. $\operatorname{IsLatIn}\bigl(\operatorname{eig}(\rho,U,\psi)\cap V_0,\ e(Th_J)\bigr)$;
14. $Th_0\le Th_J$;
15. $\operatorname{IsLatIn}\bigl(\operatorname{eig}(\rho,U,\psi)\cap V_0,\ X_3\bigr)$;
16. $\operatorname{IsLatIn}\bigl(\operatorname{eig}(\rho,U,\psi)\cap V_0,\ X_4\bigr)$;
17. $X_3\le X_4$;
18. for every $\varepsilon\in\mathbb R$,

$$
(\operatorname{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0} M,\ X_3):\mathbb R)
\le
(\operatorname{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0} M,\ e(Th_J)):\mathbb R)
+\varepsilon;
$$

19. for $d\in\mathbb N$ and a $K$-linear map $\varphi:(K^d)\to Z$, with $\varphi$ injective and $\operatorname{range}(\varphi)=\operatorname{eig}(\rho,U,\psi)\cap V_0$, and for $\mathcal O_K$-submodules $M_j,T_j\le K^d$ satisfying

$$
\varphi(M_j)=\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0} M,
\qquad
\varphi(T_j)=X_4,
$$

the conclusion is

$$
(\operatorname{idx}_w(M_j,T_j):\mathbb R)
\le
\bigl(E-\operatorname{vw}_w(\sigma)+\operatorname{vw}_w(|U|)\bigr)d
+\frac{r+\dim_K(Z)\,\operatorname{vw}_w(|U|)}
       {\operatorname{index}(U)}
+\varepsilon.
$$

D2. `Formalism.EigenvalueLevelCeiling.TwistSetDouble`

This defines a proposition. For every number field $K$ with star-ring structure, every finite index type $J$, every function

$$
\varepsilon_0:H_K\to J\to\mathbb R,
$$

and every $w\in H_K$, if

$$
\sum_{j\in J}\left(
\varepsilon_0(w,j)+
\begin{cases}
0,&\text{if }\operatorname{conjPl}(w)=w,\\
\varepsilon_0(\operatorname{conjPl}(w),j),&\text{otherwise}
\end{cases}
\right)
\le
\frac{1}{(\operatorname{plc}(w))^2},
$$

then

$$
\sum_{j\in J}\bigl(\varepsilon_0(w,j)+\varepsilon_0(\operatorname{conjPl}(w),j)\bigr)
\le
\frac{2}{(\operatorname{plc}(w))^2}.
$$

D3. `Formalism.EigenvalueLevelCeiling.OnExportSet`

This defines a proposition. For every number field $K$ with star-ring structure, every positive natural number $D$, every type $Tup$, every function $\mu:H_K\to Tup$, every finite index type $J$, and every $d:J\to\mathbb N$ such that $d(j)=D$ for all $j$, let, for $j\in J$ and $t:Tup$,

$$
M_j\le K^{d(j)},\qquad T_j(t)\le K^{d(j)},\qquad
\theta_j(t)\in M_{d(j)}(K)
$$

be $\mathcal O_K$-submodules and a matrix. Let $S\subseteq H_K$ be finite, and let

$$
e_0,r_0,\varepsilon_0,F_0,\operatorname{errl},J_x:H_K\to J\to\mathbb R,
$$

$$
vU_0,gq:H_K\to\mathbb R,\qquad dK,EA,Rb,EJ:J\to\mathbb R,
$$

and $\delta q,E_3\in\mathbb R$ with $\delta q>0$. Write

$$
T\theta(w,j)=\operatorname{matLat}\bigl(\theta_j(\mu(w))\bigr)\bigl(T_j(\mu(w))\bigr).
$$

Assume in order:

1. For every $w\in S$ and $j\in J$,

$$
(\operatorname{idx}_w(M_j,T\theta(w,j)):\mathbb R)
\le
\operatorname{ramw}(w)\left(
(e_0(w,j)+vU_0(w))\,d(j)
+\frac{r_0(w,j)+dK(j)\,vU_0(w)}{\delta q}
+\varepsilon_0(w,j)
\right).
$$

2. The same inequality with $w$ replaced by $\operatorname{conjPl}(w)$:

$$
(\operatorname{idx}_{\operatorname{conjPl}(w)}(M_j,T\theta(w,j)):\mathbb R)
\le
\operatorname{ramw}(\operatorname{conjPl}(w))\left(
(e_0(\operatorname{conjPl}(w),j)+vU_0(\operatorname{conjPl}(w)))\,d(j)
+\frac{r_0(\operatorname{conjPl}(w),j)+dK(j)\,vU_0(\operatorname{conjPl}(w))}{\delta q}
+\varepsilon_0(\operatorname{conjPl}(w),j)
\right).
$$

3. For every $j\in J$, $dK(j)/\delta q\le 3D$.
4. For every $w\in S$,

$$
0\le vU_0(w),\qquad vU_0(\operatorname{conjPl}(w))=vU_0(w),\qquad
4vU_0(w)\le gq(w).
$$

5. For every $w\in S$ and $j\in J$,

$$
e_0(w,j)+e_0(\operatorname{conjPl}(w),j)-2F_0(w,j)+2gq(w)\le \operatorname{errl}(w,j).
$$

6. For every $w\in S$,

$$
\sum_j\left(
\varepsilon_0(w,j)+
\begin{cases}
0,&\text{if }\operatorname{conjPl}(w)=w,\\
\varepsilon_0(\operatorname{conjPl}(w),j),&\text{otherwise}
\end{cases}
\right)
\le \frac{1}{(\operatorname{plc}(w))^2}.
$$

7. For every $j\in J$,

$$
\sum_{w\in S}\operatorname{lw}(w)\,\operatorname{ramw}(w)\,\operatorname{errl}(w,j)\le EA(j).
$$

8. For every $j\in J$ and every finite $S'\subseteq H_K$,

$$
\sum_{w\in S'}\operatorname{lw}(w)\,\operatorname{ramw}(w)\,r_0(w,j)\le Rb(j).
$$

9. For every $j\in J$,

$$
\sum_{w\in S}\operatorname{lw}(w)\,J_x(w,j)\le EJ(j).
$$

10. 

$$
\sum_{w\in S}\operatorname{lw}(w)\,\operatorname{ramw}(w)\frac{2}{(\operatorname{plc}(w))^2}\le E_3.
$$

The conclusion is the conjunction of four statements:

$$
\forall w\in S,\quad
\sum_j\left(
(\operatorname{idx}_w(M_j,T\theta(w,j)):\mathbb R)
+(\operatorname{idx}_{\operatorname{conjPl}(w)}(M_j,T\theta(w,j)):\mathbb R)
\right)
\le
\left(
\sum_j\left(
2\operatorname{ramw}(w)F_0(w,j)
+\operatorname{ramw}(w)\left(
\operatorname{errl}(w,j)+\frac{r_0(w,j)+r_0(\operatorname{conjPl}(w),j)}
{\delta q\,D}
\right)
\right)
\right)D
+\frac{2}{\operatorname{ellw}(w)^2};
$$

$$
\forall w\in S,\quad
\sum_j\left(
(\operatorname{idx}_w(M_j,T\theta(w,j)):\mathbb R)
+(\operatorname{idx}_{\operatorname{conjPl}(w)}(M_j,T\theta(w,j)):\mathbb R)
\right)
\le
\left(
\sum_j\left(
2\operatorname{ramw}(w)F_0(w,j)
+\operatorname{ramw}(w)\left(
\operatorname{errl}(w,j)+\frac{r_0(w,j)+r_0(\operatorname{conjPl}(w),j)}
{\delta q\,D}
\right)
\right)
+\frac{2}{\operatorname{ellw}(w)^2}
\right)D;
$$

$$
\forall j\in J,\quad
\sum_{w\in S}\operatorname{lw}(w)\left(
\operatorname{ramw}(w)\left(
\operatorname{errl}(w,j)+\frac{r_0(w,j)+r_0(\operatorname{conjPl}(w),j)}
{\delta q\,D}
\right)
+J_x(w,j)
\right)
\le
EA(j)+\frac{2Rb(j)}{\delta q\,D}+EJ(j);
$$

$$
\sum_{w\in S}\operatorname{lw}(w)\frac{2}{\operatorname{ellw}(w)^2}\le E_3.
$$

In these formulas the natural number $D$ is regarded as a real number.

D4. `Formalism.EigenvalueLevelCeiling.ThetaIdentity`

This defines a proposition. For every commutative ring $R$, every $R$-modules $X,Y$, every $R$-linear map $\theta:X\to Y$, every $R$-linear endomorphisms $e_X,\operatorname{pr}:X\to X$, and every $R$-linear endomorphism $e:Y\to Y$, if

$$
\theta\circ e_X=e\circ\theta
$$

and for every $x\in \operatorname{range}(e_X)$ one has $x-\operatorname{pr}(x)\in\ker\theta$, then for every $R$-submodule $M_t\le X$,

$$
\theta\bigl(\operatorname{pr}(e_X(M_t))\bigr)
=
e(\theta(M_t)).
$$

Equivalently, $((M_t\mapsto e_X)\mapsto \operatorname{pr})\mapsto\theta = (M_t\mapsto\theta)\mapsto e$.

D5. `Formalism.EigenvalueLevelCeiling.ThetaIdentityOrth`

This defines a proposition. For every commutative ring $R$, every $R$-modules $X,Y$, every type $A$ with a zero element, every $R$-linear map $\theta:X\to Y$, every $R$-linear endomorphisms $e_X,p:X\to X$, every $R$-linear endomorphism $e:Y\to Y$, and every function $h:X\to X\to A$, assume in order:

1. $\theta\circ e_X=e\circ\theta$;
2. for all $x,y\in X$, $h(e_X x,y)=h(x,e_X y)$;
3. $p\circ p=p$;
4. $\ker p=\ker\theta$;
5. for every $x\in X$,

$$
x\in\operatorname{range}(p)
\iff
\forall k\in\ker\theta,\ h(k,x)=0.
$$

Then the conclusion is the conjunction:

1. $p\circ e_X=e_X\circ p$;
2. for every $x\in\operatorname{range}(e_X)$, one has $p(x)\in\operatorname{range}(e_X)$, $x-p(x)\in\ker\theta$, and for every $k\in\ker\theta$, $h(k,p(x))=0$;
3. for every $R$-submodule $M_t\le X$,

$$
\theta\bigl(e_X(p(M_t))\bigr)=e(\theta(M_t)).
$$

D6. `Formalism.EigenvalueLevelCeiling.EnlargeInitialLattice`

This defines a proposition. For every number field $K$ with star-ring structure, every finite-dimensional $K$-vector space $Z$ that is an $\mathcal O_K$-module compatibly with the scalar tower, every $w\in H_K$, and every $\mathcal O_K$-submodules $M,Th_1,Th\le Z$, if

1. $\operatorname{IsLatIn}(\top,M)$;
2. $\operatorname{IsLatIn}(\top,Th_1)$;
3. $\operatorname{IsLatIn}(\top,Th)$;
4. $Th_1\le Th$;
5. $Th\le M$;

then for every $E,r\in\mathbb R$, if for every $K$-submodule $W\le Z$

$$
(\operatorname{lix}_w(\operatorname{cut}_W M,\operatorname{cut}_W Th_1):\mathbb R)
\le E\dim_K(W)+r,
$$

then for every $K$-submodule $W\le Z$,

$$
(\operatorname{lix}_w(\operatorname{cut}_W M,\operatorname{cut}_W Th):\mathbb R)
\le E\dim_K(W)+r.
$$

D7. `Formalism.EigenvalueLevelCeiling.TwChain`

This defines a proposition. For every number field $K$ with star-ring structure, every finite-dimensional $K$-vector space $Z$ that is an $\mathcal O_K$-module compatibly with the scalar tower, every $w\in H_K$, every $K$-submodule $W\le Z$, every $K$-linear endomorphism $e:Z\to Z$, and every $\mathcal O_K$-submodules $A,Th_0,Th_J,X_3\le Z$, assume:

1. $\operatorname{IsLatIn}(W,A)$;
2. $\operatorname{IsLatIn}(W,e(Th_0))$;
3. $\operatorname{IsLatIn}(W,e(Th_J))$;
4. $Th_0\le Th_J$.

Then for every $\varepsilon\in\mathbb R$, if

$$
(\operatorname{lix}_w(A,X_3):\mathbb R)
\le
(\operatorname{lix}_w(A,e(Th_J)):\mathbb R)+\varepsilon,
$$

then

$$
(\operatorname{lix}_w(A,X_3):\mathbb R)
\le
(\operatorname{lix}_w(A,e(Th_0)):\mathbb R)+\varepsilon.
$$

D8. `Formalism.EigenvalueLevelCeiling.ScalarLevel`

This defines a proposition. For every number field $K$ with star-ring structure, every $w\in H_K$, every $nnL,nnF,q,Z_1,Z_2\in K$, and every $T,c\in\mathbb N$, assume

$$
nnL\ne0,\quad nnF\ne0,\quad q\ne0,\quad Z_1\ne0,\quad Z_2\ne0,
$$

and

$$
\operatorname{vw}_w(Z_1)=0,\qquad \operatorname{vw}_w(Z_2)=0.
$$

Then

$$
\operatorname{vw}_w\bigl((nnL\cdot Z_1)^T\cdot(nnF\cdot q^c\cdot Z_2)\bigr)
=
\operatorname{vw}_w(nnL^T\cdot nnF)+c\,\operatorname{vw}_w(q).
$$

D9. `Formalism.EigenvalueLevelCeiling.CeilShift`

This defines a proposition. For every integers $\rho,v_S\in\mathbb Z$, every $T\in\mathbb N$, and every $\nu,\beta\in\mathbb R$, if $\rho>0$, then

$$
\left\lceil
\rho\left(T\left(\nu-\frac{v_S}{\rho}+\beta\right)\right)
\right\rceil
=
\left\lceil
\rho\bigl(T(\nu+\beta)\bigr)
\right\rceil
-T\,v_S.
$$

D10. `Formalism.EigenvalueLevelCeiling.LevelCeil`

This defines a proposition. For every $\rho\in\mathbb Z$, $T\in\mathbb N$, and $DL,Dk,g\in\mathbb R$, if

$$
0\le\rho,\qquad 0\le DL,\qquad T\,DL\le Dk,\qquad 2Dk+2<g,
$$

then

$$
\left\lceil
\rho\left(T\left(\frac{DL}{g-1}+1\right)\right)
\right\rceil
\le
\rho(T+1).
$$

D11. `Formalism.EigenvalueLevelCeiling.LevelPlace`

This defines a proposition. For every number field $K$ with star-ring structure, every $w\in H_K$, every $nnL,nnF,q,Z_1,Z_2\in K$, every $T,c\in\mathbb N$, and every $DL,Dk,g\in\mathbb R$, assume in order:

$$
nnL\ne0,\quad nnF\ne0,\quad q\ne0,\quad Z_1\ne0,\quad Z_2\ne0,
$$

$$
\operatorname{vw}_w(Z_1)=0,\quad \operatorname{vw}_w(Z_2)=0,\quad 0\le \operatorname{vw}_w(q),
$$

$$
1\le T,\quad 0\le DL,\quad T\,DL\le Dk,\quad 2Dk+2<g.
$$

Then

$$
\left\lceil
\operatorname{ramw}(w)\left(T\left(\frac{DL}{g-1}+1\right)\right)
\right\rceil
-\operatorname{vw}_w\bigl((nnL\cdot Z_1)^T\cdot(nnF\cdot q^c\cdot Z_2)\bigr)
\le
\operatorname{ramw}(w)\,(2T)
-\operatorname{vw}_w(nnL^T\cdot nnF).
$$

D12. `Formalism.EigenvalueLevelCeiling.TraceClass`

This defines a proposition. For every commutative ring $R$, every $R$-modules $N,Y$, every finite group $\Gamma$, every representation $\rho:\Gamma\to\operatorname{End}_R(N)$, every monoid homomorphism $\lambda:\Gamma\to R$ (with $R$ viewed multiplicatively), and every $R$-linear map $\theta:N\to Y$, if

$$
\forall \gamma\in\Gamma,\ \forall P\in N,\qquad
\theta(P)=\lambda(\gamma)\cdot\theta(\rho_\gamma P),
$$

then for every $P\in N$, the following conjunction holds:

1. for every $\gamma'\in\Gamma$,

$$
\rho_{\gamma'}\left(\sum_{\gamma\in\Gamma}\lambda(\gamma)\rho_\gamma P\right)
=
\lambda(\gamma'^{-1})\sum_{\gamma\in\Gamma}\lambda(\gamma)\rho_\gamma P;
$$

2.

$$
\theta\left(\sum_{\gamma\in\Gamma}\lambda(\gamma)\rho_\gamma P\right)
=
|\Gamma|\,\theta(P);
$$

3. for every additive subgroup $N_0\le N$, if $N_0$ is invariant under all $\rho_\gamma$, invariant under multiplication by all $\lambda(\gamma)$, and $P\in N_0$, then

$$
\sum_{\gamma\in\Gamma}\lambda(\gamma)\rho_\gamma P\in N_0.
$$

D13. `Formalism.EigenvalueLevelCeiling.ConstB`

This defines a proposition. For every real numbers $RR,PP,DF,d',n_1,n_W,g',q_{\min}$, if

$$
0\le RR,\quad 1\le DF,\quad 0\le d',\quad 0\le n_1,\quad n_1\le n_W,
\quad 0<q_{\min},\quad q_{\min}\le g',
$$

and

$$
d'^4 n_W+2d'^3\le PP,
$$

then

$$
\frac{n_1\,d'\,(RR\,d'^3)}{4g'}
+
\frac{2(RR\,d'^3)DF^2}{g'}
\le
\frac{RR\,PP\,DF^2}{q_{\min}}.
$$

D14. `Formalism.EigenvalueLevelCeiling.LocalConditionsWeighted`

This defines a proposition. For every number field $K$ with star-ring structure, every finite-dimensional $K$-vector space $Z$ that is an $\mathcal O_K$-module compatibly with the scalar tower, every $w\in H_K$, every finite group $P$, every representation $\rho$ of $P$ on $Z$, every subgroup $U\le P$, and every $\psi:P\to\mathcal O_K$, assume $\operatorname{IsMackey}(U,\psi)$. For every $K$-submodule $V_0\le Z$ and every $K$-linear endomorphism $e:Z\to Z$ with $e\circ e=e$ and $\operatorname{range}(e)=V_0$, and for every $\mathcal O_K$-submodules

$$
M,\ Th_1,\ Th,\ Th_K,\ Th_0,\ Th_J,\ X_3\le Z,
$$

assume in order:

1. $\operatorname{IsLatIn}(\top,M)$;
2. $\operatorname{IsLatIn}(\top,Th_1)$;
3. $\operatorname{IsLatIn}(\top,Th)$;
4. $\operatorname{IsLatIn}(\top,Th_K)$;
5. $Th_1\le Th$;
6. $Th\le M$;
7. $Th_0$ is finitely generated;
8. $Th_0\le\operatorname{eig}(\rho,U,\psi)$;
9. for every $g\in P$, $\rho(g)(M)\le M$;
10. for every $g\in P$, $\rho(g)(Th)\le Th$;
11. for every nonzero $\sigma\in K$, $Th\le\operatorname{sc}_\sigma Th_K$;
12. $\operatorname{sc}_{|U|}\bigl(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)} Th_K\bigr)\le Th_0$;
13. for $a\in K$, $E\in\mathbb N$, $r\in\mathbb R$, with $a\ne0$ and $\operatorname{vw}_w(a)=E$, one has for every $K$-submodule $W\le Z$

$$
(\operatorname{lix}_w(\operatorname{cut}_W M,\operatorname{cut}_W Th_1):\mathbb R)
\le E\dim_K(W)+r;
$$

14. $\operatorname{IsLatIn}\bigl(\operatorname{eig}(\rho,U,\psi)\cap V_0,\ e(Th_0)\bigr)$;
15. $\operatorname{IsLatIn}\bigl(\operatorname{eig}(\rho,U,\psi)\cap V_0,\ e(Th_J)\bigr)$;
16. $Th_0\le Th_J$;
17. $\operatorname{IsLatIn}\bigl(\operatorname{eig}(\rho,U,\psi)\cap V_0,\ X_3\bigr)$.

Next, for every $K$-vector space $X$ that is an $\mathcal O_K$-module compatibly with the scalar tower, every $K$-linear map $\theta':X\to Z$, every $K$-linear endomorphisms $e_X,\operatorname{pr}:X\to X$, and every $\mathcal O_K$-submodule $M_t\le X$, assume:

18. $\theta'\circ e_X=e\circ\theta'$;
19. for every $x\in\operatorname{range}(e_X)$, $x-\operatorname{pr}(x)\in\ker\theta'$;
20. $\operatorname{IsLatIn}\bigl(\operatorname{eig}(\rho,U,\psi)\cap V_0,\ e(\theta'(M_t))\bigr)$;
21. $X_3\le e(\theta'(M_t))$;
22. for every $\varepsilon\in\mathbb R$,

$$
(\operatorname{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0} M,\ X_3):\mathbb R)
\le
(\operatorname{lix}_w(\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0} M,\ e(Th_J)):\mathbb R)
+\varepsilon;
$$

23. for $d\in\mathbb N$ and a $K$-linear map $\varphi:K^d\to Z$, with $\varphi$ injective and $\operatorname{range}(\varphi)=\operatorname{eig}(\rho,U,\psi)\cap V_0$, and for $\mathcal O_K$-submodules $M_j,T_j\le K^d$ satisfying

$$
\varphi(M_j)=\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)\cap V_0} M,
$$

$$
\varphi(T_j)=\theta'\bigl(\operatorname{pr}(e_X(M_t))\bigr),
$$

the conclusion is

$$
(\operatorname{idx}_w(M_j,T_j):\mathbb R)
\le
\bigl(E-\operatorname{vw}_w(\sigma)+\operatorname{vw}_w(|U|)\bigr)d
+\frac{r+\dim_K(Z)\,\operatorname{vw}_w(|U|)}
       {\operatorname{index}(U)}
+\varepsilon.
$$

D15. `Formalism.EigenvalueLevelCeiling.BlockType`

This defines a proposition. For every commutative ring $R$, every ideal $I\le R$, every $r,t\in\mathbb N$, and matrices

$$
A,A'\in M_r(R),\quad B,B'\in M_{r\times t}(R),\quad
C,C'\in M_{t\times r}(R),\quad D,D'\in M_t(R),
$$

if

$$
\begin{pmatrix}A&B\\C&D\end{pmatrix}
\begin{pmatrix}A'&B'\\C'&D'\end{pmatrix}=1
$$

on the block index, and if every entry of $B$ lies in $I$, then the following conjunction holds:

1. $\det\begin{pmatrix}A&B\\C&D\end{pmatrix}-\det(A)\det(D)\in I$;
2. every entry of $AA'-1$ lies in $I$;
3. every entry of $A'A-1$ lies in $I$;
4. every entry of $B'$ lies in $I$.

D16. `Formalism.EigenvalueLevelCeiling.GapNum`

This defines a proposition. For every real numbers $T,D,n_W,r,t,h_0,c$, if

$$
0\le D,\quad 0\le r,\quad 0\le t,\quad 2\le n_W,\quad (D+2)n_W+2r\le T,
$$

then the conjunction holds:

1.

$$
(T+D+2)(T+D+2+2r)\le 3.75\,T^2;
$$

2. if $4T^2+2t\le h_0$ and $h_0\le c+1$, then

$$
(T+D+2)(T+D+2+2r)\le c+2.
$$

D17. `Formalism.EigenvalueLevelCeiling.PrimitiveLine`

This defines a proposition. For every commutative ring $R$, field $K$, and $R$-algebra structure on $K$ whose algebra map $R\to K$ is injective, for every multivariate polynomials $Del,Q\in R[\sigma]$, every finitely supported exponent vector $m:\sigma\to\mathbb N$, and every $c\in K$, if

1. the coefficient of $Del$ at $m$ is $1$;
2. $c\cdot \operatorname{map}_{R\to K}(Del)=\operatorname{map}_{R\to K}(Q)$ in $K[\sigma]$,

then there exists $a\in R$ such that

$$
\operatorname{algebraMap}(a)=c
\quad\text{and}\quad
Q=a\cdot Del.
$$
