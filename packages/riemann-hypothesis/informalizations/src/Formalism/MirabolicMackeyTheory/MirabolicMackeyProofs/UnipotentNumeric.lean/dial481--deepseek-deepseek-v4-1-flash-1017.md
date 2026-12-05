---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/UnipotentNumeric.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.depth_cases", "Formalism.EigenvalueLevelCeiling.unipotent_numeric", "Formalism.EigenvalueLevelCeiling.budget_numeric", "Formalism.EigenvalueLevelCeiling.share_numeric", "Formalism.EigenvalueLevelCeiling.level_pair", "Formalism.EigenvalueLevelCeiling.normaliser_pair", "Formalism.EigenvalueLevelCeiling.unit_change'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fcfc2795ab8cf0a2e3bc39ad3524ade983ff33d9c158f878a065182b4f822393", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.EigenvalueLevelCeiling`. It introduces no ambient variables, no notation, and no definitions, structures, classes, instances, or noncomputable declarations. Every listed declaration is a closed theorem whose conclusion is one of the propositions from the reference material: `DepthCases`, `UnipNum`, `BudgetNum`, `ShareNum`, `LevelPair`, `NormaliserPair`, or `UnitChange`. Thus the theorem declarations themselves have no explicit parameters.

The only universe restriction occurring in these conclusions is in `NormaliserPair`: the quantified field $K$ is a type in `Type` (universe $0$), equipped with field, number-field, and star-ring structures. All other quantified variables in the seven conclusions are real numbers, natural numbers, or integers, as specified below. No declaration is marked noncomputable.

D1. `Formalism.EigenvalueLevelCeiling.depth_cases`

This theorem has no parameters. Its conclusion is the proposition `Formalism.EigenvalueLevelCeiling.DepthCases`. Expanded, it asserts that for all real $e, ec, F$, the following five statements hold:

1. For every real $a$,
   

$$
e\le F+a+1 \implies ec\le F+a+1 \implies e+ec-2F\le 2a+2.
$$

2. If $e=0$, $ec=0$, and $0\le F$, then
   

$$
e+ec-2F\le 0.
$$

3. For all real $s,T,\beta$,
   

$$
e\le s+T+1 \implies ec\le s+T+1 \implies -2\beta\le F \implies F\le 0 \implies
   e+ec-2F\le 2(s+T+1)+4\beta.
$$

4. For all real $s,T$,
   

$$
e\le s+T+1 \implies ec\le s+T+1 \implies F=0 \implies
   e+ec-2F\le 2s+2T+2.
$$

5. For all real $T,nn,nnc,g2$,
   

$$
e\le 2T-nn \implies ec\le 2T-nnc \implies nn+nnc=-2F \implies
   e+ec-2F+2g2\le 4T+2g2.
$$

Proof: the proof unfolds `DepthCases`, introduces $e,ec,F$, and then proves each of the five conjuncts separately. In each conjunct it introduces the local variables and hypotheses shown in the statement and concludes by linear arithmetic. No earlier named result from this module is used.

D2. `Formalism.EigenvalueLevelCeiling.unipotent_numeric`

This theorem has no parameters. Its conclusion is the proposition `Formalism.EigenvalueLevelCeiling.UnipNum`. Expanded, it asserts that for all real $f,r,d,dK,\delta q$, if

$$
0\le f,\qquad 1\le r,\qquad 0\le d,\qquad \frac{dK}{\delta q}\le 3d,
$$

then

$$
\frac{f\,r\,(r-1)}{2}\left(d+\frac{dK}{\delta q}\right)
\le 2 f r^2 d.
$$

Proof: after unfolding `UnipNum` and introducing the variables and hypotheses, the proof sets $r_0=r-1$ and obtains $0\le r_0$ from $1\le r$. It shows that

$$
A=\frac{f\,r\,(r-1)}{2}
$$

is nonnegative. From $\frac{dK}{\delta q}\le 3d$ it obtains

$$
d+\frac{dK}{\delta q}\le 4d.
$$

Multiplying by the nonnegative $A$ gives

$$
\frac{f\,r\,(r-1)}{2}\left(d+\frac{dK}{\delta q}\right)
\le \frac{f\,r\,(r-1)}{2}(4d).
$$

It also records $0\le f r d$. Finally it uses the polynomial identity

$$
\frac{f\,r\,(r-1)}{2}(4d)=2f r^2 d-2(f r d)
$$

and linear arithmetic to finish.

D3. `Formalism.EigenvalueLevelCeiling.budget_numeric`

This theorem has no parameters. Its conclusion is the proposition `Formalism.EigenvalueLevelCeiling.BudgetNum`. Expanded, it asserts that for all real $dK,\delta q,D,B$, if

$$
0<\delta q,\qquad 0<D,\qquad 0\le B,\qquad \frac{dK}{\delta q}\le 3D,
$$

then

$$
\frac{2(2(dK\,B))}{\delta q\,D}\le 12B.
$$

Proof: after unfolding `BudgetNum` and introducing the variables and hypotheses, the proof multiplies the desired inequality by the positive quantity $\delta q\,D$. From $\frac{dK}{\delta q}\le 3D$ and $0<\delta q$ it obtains

$$
dK\le 3D\,\delta q.
$$

Multiplying by $B\ge 0$ gives

$$
dK\,B\le 3D\,\delta q\,B.
$$

Linear arithmetic then proves the multiplied inequality, hence the original one.

D4. `Formalism.EigenvalueLevelCeiling.share_numeric`

This theorem has no parameters. Its conclusion is the proposition `Formalism.EigenvalueLevelCeiling.ShareNum`. Expanded, it asserts that for all real $dK,d_0,d,U,\delta q,ep,y,del$, if

$$
0<U,\quad 0<\delta q,\quad 0\le dK,\quad 0\le d_0,\quad 0\le ep,\quad ep\le y,\quad y\le \frac18,
$$

$$
0\le del,\quad del\le \frac14,
$$

$$
(1-ep)dK\le U d_0,\qquad (1-y)U\le \delta q,\qquad (1-del)d_0\le d,
$$

then

$$
\frac{dK}{\delta q}\le 2d.
$$

Proof: after unfolding `ShareNum` and introducing all variables and hypotheses, the proof multiplies the goal by the positive number $\delta q$. It derives three lower bounds:

$$
\frac78 dK\le U d_0,
$$

because $ep\le y\le \frac18$ and $(1-ep)dK\le U d_0$;

$$
\frac78 U\le \delta q,
$$

because $y\le \frac18$ and $(1-y)U\le \delta q$;
and

$$
\frac34 d_0\le d,
$$

because $del\le \frac14$ and $(1-del)d_0\le d$.
It also obtains $0\le d$. Multiplying the second bound by $d\ge 0$ and the third bound by $U\ge 0$, it finishes by nonlinear arithmetic.

D5. `Formalism.EigenvalueLevelCeiling.level_pair`

This theorem has no parameters. Its conclusion is the proposition `Formalism.EigenvalueLevelCeiling.LevelPair`. Expanded, it asserts that for all real

$$
en,enc,T,vs,vsc,nn,nnc,frn,Dp,Dm,F,
$$

if

$$
en\le T+1,\qquad enc\le T+1,\qquad 1\le T,\qquad 0\le frn,
$$

$$
vs=nn+frn,\qquad vsc=nnc+frn,\qquad nn+nnc=Dp+Dm,\qquad F=-\frac{Dp+Dm}{2},
$$

then

$$
(en-vs\le 2T-nn)
$$

and

$$
(enc-vsc\le 2T-nnc)
$$

and

$$
nn+nnc=-2F
$$

and

$$
(en-vs)+(enc-vsc)-2F\le 4T.
$$

Proof: after unfolding `LevelPair` and introducing the variables and hypotheses, the proof substitutes the equalities $vs=nn+frn$, $vsc=nnc+frn$, and $F=-(Dp+Dm)/2$. Each of the four resulting conjuncts is then proved by linear arithmetic. The first two use $1\le T$ to get $en\le 2T$ and $enc\le 2T$, together with $0\le frn$. The third uses $nn+nnc=Dp+Dm$ and the relation between $F$ and $Dp+Dm$. The fourth cancels $nn+nnc$ against $Dp+Dm$ and uses the bounds on $en,enc$ and $0\le frn$.

D6. `Formalism.EigenvalueLevelCeiling.normaliser_pair`

This theorem has no parameters. Its conclusion is the proposition `Formalism.EigenvalueLevelCeiling.NormaliserPair`. Expanded, it asserts the following. Let $K$ be a type in `Type` equipped with field, number-field, and star-ring structures. Let $w$ be a height-one spectrum of the ring of integers of $K$, let $\pi\in K$ be nonzero, and let $D_p,D_m$ be natural numbers. Write $\overline w$ for `Formalism.DivisionValues.conjPl w` and $v_w(a)$ for `Formalism.DivisionValues.vw w a`, the integer valuation at $w$. Then

$$
v_w\bigl((\pi^*)^{D_p}\pi^{D_m}\bigr)
+
v_{\overline w}\bigl((\pi^*)^{D_p}\pi^{D_m}\bigr)
=
(D_p+D_m)\,v_w(\pi\pi^*),
$$

where $\pi^*$ denotes the star of $\pi$, and the right-hand side uses the natural numbers $D_p,D_m$ cast to integers.

Proof: after introducing $K$, its structures, $w$, $\pi$, the hypothesis $\pi\ne0$, and $D_p,D_m$, the proof invokes `Formalism.DivisionValues.valuation_basic_properties K w`. From these basic valuation properties it uses additivity of $v_w$ on products of nonzero elements, the conjugation identity relating $v_w$ on a star to $v_{\overline w}$, and $v_w(1)=0$. It first records that $\pi^*\ne0$.

Next it proves by induction on $n$ that for every nonzero $x$,

$$
v_w(x^n)=n\,v_w(x).
$$

The base case uses $v_w(1)=0$. The successor step writes $x^{n+1}=x^n x$, applies additivity of $v_w$ to the nonzero factors $x^n$ and $x$, and then uses the induction hypothesis.

The proof then rewrites the second summand $v_{\overline w}((\pi^*)^{D_p}\pi^{D_m})$ using the conjugation identity, so that it becomes a valuation at $w$ of the star of the argument. It simplifies stars of products and powers, so that the two summands become valuations of $(\pi^*)^{D_p}\pi^{D_m}$ and $(\pi^*)^{D_m}\pi^{D_p}$. It splits both products using additivity, rewrites $v_w(\pi\pi^*)$ using additivity, applies the power formula to $\pi$ and $\pi^*$ with exponents $D_p$ and $D_m$, and finishes by ring arithmetic.

D7. `Formalism.EigenvalueLevelCeiling.unit_change'`

This theorem has no parameters. Its conclusion is the proposition `Formalism.EigenvalueLevelCeiling.UnitChange`. Expanded, it asserts that for all real $\rho,x,y,d,r,k,\delta,\varepsilon$, if

$$
0<\rho,\qquad 0<\delta,
$$

then

$$
(x+y)d+\frac{r+ky}{\delta}+\varepsilon
=
\rho\left(
\left(\frac{x}{\rho}+\frac{y}{\rho}\right)d
+
\frac{\frac{r}{\rho}+k\frac{y}{\rho}}{\delta}
+
\frac{\varepsilon}{\rho}
\right).
$$

Proof: after unfolding `UnitChange` and introducing the variables and hypotheses, the proof records that $\rho\ne0$ and $\delta\ne0$. It then clears denominators using these nonzero hypotheses and simplifies the resulting field expression; the remaining algebraic identity is proved by ring arithmetic. No earlier named result from this module is used.
