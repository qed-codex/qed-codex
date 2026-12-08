---
module: "src/Formalism/LocalToGlobal/GlobalTheory/GL5/Statement.lean"
declarations: ["Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.TiedRealF", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.FrameTied", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.TiedFrameF", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.WeilSiegelCM", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.WeilSiegelGauge", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.MassRatioStd", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LandherrHasse", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.GenusMassStd", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LinkTies", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SiegelWeilPartOneFromWeil", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SiegelWeilFamilyFromWeil", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link2All", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link4p", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SplitTiedF", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Mu0TieF"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b4dfbcaf9b454c508c8489e610e86c26a7c75cbae5d55afa7999d09196a4df0c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 27, "undecided": 11, "verified": 15, "wrong": 1}
---

# Setting

This module is a `noncomputable section` in the namespace
`Formalism.L2.GlobalTheoryTheory.GenusMassVolumes`. It opens
`NumberField`, `IsDedekindDomain`, `MeasureTheory`, `Formalism.BasicNotions`, and the scoped notation for tensor products. There are no ambient variables declared once for the whole module; each declaration has its own parameters and hypotheses. All declarations listed below are definitions whose type is a proposition. No new structures, classes, instances, or theorems occur in the declaration list.

When a definition says “under the local star-ring instance $D.host.cmStar$”, it means the definition begins by installing the star-ring structure `D.host.cmStar` on $D.host.E$; this is needed for imported notions such as `HSpace` and `mass`. The explicit type parameters written as `Type` in the signatures below are Lean `Type`-valued parameters.

## D1. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.TiedRealF`

The real parameter $\varepsilon$ is implicit, and the family parameter
$Fm : \texttt{Formalism.MainNotions.FamP}(\varepsilon)$ is explicit. The definition states that for every $x$ and every $i \in Fm.Ix(x)$, the associated $D7$-object $Fm.D(x,i)$ satisfies
`Formalism.L2.Theta.RealTied`.

## D2. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.FrameTied`

This takes explicit parameters $D : D7$ and $Lv : \texttt{LevelData}(D)$. Under the local instance $D.host.cmStar$, it says that for every word $u$ of $D.what_2.Word$, every $i : \mathrm{Fin}\,2$, every finite place $v$ of $D.host.F$, every proof

$$
h : ((D.host.g_i : \mathbb N) : \mathcal O_{D.host.F}) \in v.asIdeal,
$$

and every vector

$$
t : \mathrm{Fin}\,D.R.k \to v.adicCompletion(D.host.F),
$$

the following two statements are equivalent:

1. There exists $y \in \texttt{Formalism.L2.Herm.locL}(v,(Lv\,u).Lb)$ such that for every index $a$,

$$
((Lv\,u).splitG(i,v,h)(y_a))_1 = t_a.
$$

2. For every index $a$, the $a$-th coordinate of

$$
((Lv\,u).frG(i,v,h))^{-1} \cdot t
$$

lies in $v.adicCompletionIntegers(D.host.F)$.

Here `splitG`, `frG`, and `Lb` are the fields of the level object $Lv\,u$.

## D3. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.TiedFrameF`

The real parameter $\varepsilon$ is implicit and the family parameter $Fm : \texttt{FamP}(\varepsilon)$ is explicit. The definition says that for every $x$, every proof $hx : Fm.x1 < x$, and every $i \in Fm.Ix(x)$, the object

$$
Fm.D(x,i)
$$

satisfies `FrameTied` with level data $(Fm.ex(x,hx,i)).lev$.

## D4. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.WeilSiegelCM`

This is the proposition: for every pair of types $F,E$, with field and number-field structures on both and an algebra structure $F \to E$, for every $F$-algebra homomorphism $\sigma : E \to E$, if
`Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCMExt(F,E,\sigma)` holds, then for every natural number $M$ and every matrix

$$
J : \mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E),
$$

if `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsHermND(\sigma,J)` holds, then the following conjunction holds in this exact order:

$$
\begin{aligned}
&\texttt{Formalism.MainNotions.StandardLattice.SW1a1}(F,E,\sigma,M,J) \land\\
&\texttt{Formalism.MainNotions.StandardLattice.SW1a2}(F,E,\sigma,M,J) \land\\
&\texttt{Formalism.MainNotions.StandardLattice.SW1b1}(F,E,\sigma,M,J) \land\\
&\texttt{Formalism.MainNotions.StandardLattice.SW1b2}(F,E,\sigma,M,J) \land\\
&\texttt{Formalism.MainNotions.StandardLattice.SW1c1}(F,E,\sigma,M,J) \land\\
&\texttt{Formalism.MainNotions.StandardLattice.SW1c2}(F,E,\sigma,M,J) \land\\
&\texttt{Formalism.MainNotions.StandardLattice.SW1c3}(F,E,\sigma,M,J).
\end{aligned}
$$

## D5. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.WeilSiegelGauge`

This is the conjunction of the seven statements

$$
\begin{aligned}
&\texttt{Formalism.MainNotions.UnusedSlot34.ForAllCM}(\texttt{SWa1}) \land\\
&\texttt{Formalism.MainNotions.UnusedSlot34.ForAllCM}(\texttt{SWa2}) \land\\
&\texttt{Formalism.MainNotions.UnusedSlot34.ForAllCM}(\texttt{SWb1}) \land\\
&\texttt{Formalism.MainNotions.UnusedSlot34.ForAllCM}(\texttt{SWb2}) \land\\
&\texttt{Formalism.MainNotions.UnusedSlot34.ForAllCM}(\texttt{SWc1}) \land\\
&\texttt{Formalism.MainNotions.UnusedSlot34.ForAllCM}(\texttt{SWc2}) \land\\
&\texttt{Formalism.MainNotions.UnusedSlot34.ForAllCM}(\texttt{SWc3}).
\end{aligned}
$$

Each occurrence is the `ForAllCM` quantifier over CM extension data applied to the indicated predicate.

## D6. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.MassRatioStd`

This states: for every type $K$ with field, number-field, and star-ring structures, if
`Formalism.HermitianLatticesTheory.IsCMUnram(K)` holds, then for every natural number $M$ with $3 \le M$,

$$
\frac{
\texttt{Formalism.HermitianLatticesTheory.mass}
(\texttt{stdForm}(K,M))(\texttt{stdLat}(K,M))
}{
\texttt{Formalism.HermitianLatticesTheory.mass}
(\texttt{stdForm}(K,M-1))(\texttt{stdLat}(K,M-1))
}
=
\texttt{Formalism.HermitianLatticesTheory.massRatioRightSide}(K,M).
$$

## D7. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.VolRatioTrue`

This takes explicit parameter $D : D7$. Under the local instance $D.host.cmStar$, it states that for every $HSpace$-object $W$ over $D.host.E$, every pair of natural numbers $P,Q$, every proof of $W.SigOK$, and every proof that $W.sig(\tau)=(P,Q)$ for all embeddings $\tau$, if $3 \le W.rank$, then for every Boolean $s$, assuming

$$
(\text{if }s\text{ then }1\le P\text{ else }1\le Q),
$$

there exist $x \in W.V$ and data

$$
W' : HSpace(D.host.E), \qquad \iota : W'.V \to_{\!D.host.E} W.V
$$

such that:

- $W.hT(x,x)=1$ if $s$ is true, and $W.hT(x,x)=-1$ if $s$ is false;
- `HSpace.IsIsomEmb(W',W,\iota)`;
- the range of $\iota$ is the kernel of the linear map $W.hT(x)$;
- $W'.SigOK$;
- for every embedding $\tau$,

$$
W'.sig(\tau)=
\begin{cases}
(P-1,Q), & s\text{ true},\\
(P,Q-1), & s\text{ false};
\end{cases}
$$

- for every measure $\mu$ on
  $\texttt{HA}(\texttt{AF}(D.host.F),D.sp.cm.sig,W.gram)$, every set $\mathcal F$ in the same space, every measure $\mu'$ on
  $\texttt{HA}(\texttt{AF}(D.host.F),D.sp.cm.sig,W'.gram)$, and every set $\mathcal F'$ in that second space, if
  

$$
\texttt{IsVolMeas}(D,W,P,Q,\mu),
$$

  

$$
\texttt{IsFundamentalDomain}(\texttt{HFinIn}(\texttt{AF}(D.host.F),D.sp.cm.sig,W.gram),\mathcal F,\mu),
$$

  

$$
\texttt{IsVolMeas}(D,W',\text{if }s\text{ then }P-1\text{ else }P,
  \text{if }s\text{ then }Q\text{ else }Q-1,\mu'),
$$

  and
  

$$
\texttt{IsFundamentalDomain}(\texttt{HFinIn}(\texttt{AF}(D.host.F),D.sp.cm.sig,W'.gram),\mathcal F',\mu'),
$$

  then
  

$$
\frac{(\mu(\mathcal F)).toReal}{(\mu'(\mathcal F')).toReal}
  =
  \texttt{Formalism.HermitianLatticesTheory.massRatioRightSide}(D.host.E,W.rank).
$$

## D8. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.HCFormalDegree`

This takes explicit parameter $D : D7$. It states: if `cdScaleTie(D)` holds, then for every natural number $N$, every $\varepsilon : \mathrm{Fin}\,N \to \mathrm{Bool}$, and every $\lambda : \mathrm{Fin}\,N \to \mathbb R$, if

$$
\texttt{Formalism.QuantumDeterminants.IsHCParam}(\lambda)
$$

holds, then for every type $H$ with a normed additive commutative group structure and an inner-product-space structure over $\mathbb C$, every map

$$
\sigma : \mathrm{Matrix}(\mathrm{Fin}\,N,\mathrm{Fin}\,N,\mathbb C)
\to (H \to_L[\mathbb C] H),
$$

and every $w \in H$, if

$$
\texttt{Formalism.MainNotions.S.IsDS}(\varepsilon,\lambda,\sigma)
$$

and $w \ne 0$, then

$$
\texttt{Formalism.MainNotions.S.fdegOf}
\bigl((D.s.cdScale(N,\varepsilon) : \mathbb R_{\ge0}^{\mathrm{ENN}})\cdot \texttt{Formalism.REAL.muG}(\varepsilon)\bigr)
(\sigma,w)
=
\texttt{Formalism.QuantumDeterminants.fdegHC}(\lambda).
$$

Here the nonnegative real $D.s.cdScale(N,\varepsilon)$ is regarded as an extended nonnegative real and scales the measure `muG`.

## D9. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LandherrHasse`

This takes explicit parameter $D : D7$. Under the local instance $D.host.cmStar$, it states: for every $W : HSpace(D.host.E)$, if $W.SigOK$ and if for every embedding $\tau$,

$$
W.sig(\tau)=(W.rank,0),
$$

then there exists

$$
b : \mathrm{Fin}\,W.rank \to W.V
$$

such that $b$ is linearly independent over $D.host.E$, and for every $a,c : \mathrm{Fin}\,W.rank$,

$$
W.hT(b_a,b_c)=
\begin{cases}
1, & a=c,\\
0, & a\ne c.
\end{cases}
$$

## D10. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.GenusMassStd`

This takes explicit parameter $D : D7$. Under the local instance $D.host.cmStar$, it states: for every $W : HSpace(D.host.E)$, if $W.SigOK$ and if for every embedding $\tau$,

$$
W.sig(\tau)=(W.rank,0),
$$

then

$$
\texttt{Formalism.HermitianLatticesTheory.mass}(W.hT,W.L0)
=
\texttt{Formalism.MainNotions.StandardLattice.massI}(D,W.rank).
$$

## D11. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.HostInputsF`

The real parameter $\varepsilon$ is implicit and the family parameter $Fm : \texttt{FamP}(\varepsilon)$ is explicit. The definition states that for every $x$ and every $i \in Fm.Ix(x)$, the following conjunction holds:

$$
\texttt{HCFormalDegree}(Fm.D(x,i))
\land
\texttt{LandherrHasse}(Fm.D(x,i))
\land
\texttt{GenusMassStd}(Fm.D(x,i)).
$$

## D12. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.VolRatioTrueF`

The real parameter $\varepsilon$ is implicit and $Fm : \texttt{FamP}(\varepsilon)$ is explicit. It states that for every $x$ and every $i \in Fm.Ix(x)$,

$$
\texttt{VolRatioTrue}(Fm.D(x,i))
$$

holds.

## D13. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LinkTies`

This states: for every real $\varepsilon$ and every $Fm : \texttt{FamP}(\varepsilon)$, if

$$
\texttt{TiedRealF}(Fm)
$$

holds, then

$$
\texttt{Formalism.MainNotions.StandardLattice.TiesF}(Fm)
$$

holds.

## D14. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SiegelWeilPartOneFromWeil`

This states: for every real $\varepsilon$ and every $Fm : \texttt{FamP}(\varepsilon)$, if `WeilSiegelCM` holds, then

$$
\texttt{Formalism.MainNotions.StandardLattice.FamilyPartOne}(Fm)
$$

holds.

## D15. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SiegelWeilFamilyFromWeil`

This states: for every real $\varepsilon$ and every $Fm : \texttt{FamP}(\varepsilon)$, if `WeilSiegelGauge` holds, then

$$
\texttt{Formalism.MainNotions.UnusedSlot34.KudlaFamilyStatement}(Fm)
$$

holds. This is the `UnusedSlot34` version of the family statement, which has no extra constant parameter.

## D16. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link2All`

This states:

$$
\texttt{MassRatioStd} \to
\texttt{Formalism.MainNotions.StandardLattice.MassVolumeBoundsAll}.
$$

## D17. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link2`

This states: for every real $\varepsilon$ and every $Fm : \texttt{FamP}(\varepsilon)$, if

$$
\texttt{TiedRealF}(Fm),\quad
\texttt{MassRatioStd},\quad
\texttt{HostInputsF}(Fm),\quad
\texttt{VolRatioTrueF}(Fm)
$$

all hold, then

$$
\texttt{Formalism.MainNotions.StandardLattice.FamilyMassVolumeBounds}(Fm)
$$

holds.

## D18. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link3All`

This states that there exists a real constant $C$ with $0<C$ such that for every real $C_3$ with $C \le C_3$, for every real $\varepsilon$ and every $Fm : \texttt{FamP}(\varepsilon)$, if

$$
\texttt{TiedRealF}(Fm),
$$

and if

$$
\forall x\, \forall i\in Fm.Ix(x),\ \texttt{HCFormalDegree}(Fm.D(x,i)),
$$

and if

$$
\texttt{Formalism.MainNotions.StandardLattice.FamilyTheoremThreeAdmitted}(Fm),
$$

then

$$
\texttt{Formalism.MainNotions.StandardLattice.FamilyTheoremThreeGeneral}(Fm,C_3)
$$

holds.

## D19. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link3`

This is the same constant structure as `Link3All`: there exists $C>0$ such that for every $C_3 \ge C$, every real $\varepsilon$, and every $Fm : \texttt{FamP}(\varepsilon)$, under the hypotheses

$$
\texttt{TiedRealF}(Fm),
$$

$$
\forall x\, \forall i\in Fm.Ix(x),\ \texttt{HCFormalDegree}(Fm.D(x,i)),
$$

$$
\texttt{Formalism.MainNotions.StandardLattice.FamilyTheoremThreeAdmitted}(Fm),
$$

the conclusion is now

$$
\texttt{Formalism.MainNotions.StandardLattice.FamilyTheoremThree}(Fm,C_3).
$$

## D20. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link4p`

This states: for every $D : D7$ and every $Lv : \texttt{LevelData}(D)$,

$$
\texttt{Formalism.MainNotions.StandardLattice.Conclusion4p}(D,Lv)
$$

holds.

## D21. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Link4`

This states that there exists $C>0$ such that for every $C_3 \ge C$, every real $\varepsilon$, and every $Fm : \texttt{FamP}(\varepsilon)$, the implications

$$
\begin{aligned}
&\texttt{TiedRealF}(Fm)\to
\texttt{TiedFrameF}(Fm)\to
\texttt{MassRatioStd}\to\\
&\texttt{HostInputsF}(Fm)\to
\texttt{VolRatioTrueF}(Fm)\to
\texttt{Formalism.MainNotions.StandardLattice.AdmF}(Fm)\to\\
&\texttt{Formalism.MainNotions.StandardLattice.FamilyPartFour}(Fm,C_3)
\end{aligned}
$$

hold.

## D22. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.FamilyBoundWithConstant`

This states that there exists $C>0$ such that for every $C_3 \ge C$, every real $\varepsilon$, and every $Fm : \texttt{FamP}(\varepsilon)$, the chain of hypotheses

$$
\begin{aligned}
&\texttt{TiedRealF}(Fm)\to
\texttt{TiedFrameF}(Fm)\to
\texttt{WeilSiegelCM}\to
\texttt{MassRatioStd}\to\\
&\texttt{HostInputsF}(Fm)\to
\texttt{VolRatioTrueF}(Fm)\to
\texttt{Formalism.MainNotions.StandardLattice.AdmF}(Fm)
\end{aligned}
$$

implies

$$
\texttt{Formalism.MainNotions.StandardLattice.ConclusionOnFamily}(Fm,C_3).
$$

## D23. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.FamilyBoundWithConstantLiteral`

This has exactly the same constant structure and hypotheses as `FamilyBoundWithConstant`: there exists $C>0$ such that for every $C_3 \ge C$, every real $\varepsilon$, and every $Fm : \texttt{FamP}(\varepsilon)$, the hypotheses

$$
\begin{aligned}
&\texttt{TiedRealF}(Fm)\to
\texttt{TiedFrameF}(Fm)\to
\texttt{WeilSiegelCM}\to
\texttt{MassRatioStd}\to\\
&\texttt{HostInputsF}(Fm)\to
\texttt{VolRatioTrueF}(Fm)\to
\texttt{Formalism.MainNotions.StandardLattice.AdmF}(Fm)
\end{aligned}
$$

imply the `StandardLattice` version

$$
\texttt{Formalism.MainNotions.StandardLattice.KudlaFamilyStatement}(Fm,C_3).
$$

## D24. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.SplitTiedF`

The real parameter $\varepsilon$ is implicit and $Fm : \texttt{FamP}(\varepsilon)$ is explicit. The definition states: for every $x$, every proof $hx : Fm.x1<x$, and every $i \in Fm.Ix(x)$, writing $D=Fm.D(x,i)$,

- for every $j : \mathrm{Fin}\,2$,

$$
\texttt{Formalism.MainNotions.StandardLattice.SplitsF}(D,D.host.g_j)
$$

holds;

- and for every word $u$ of $D.what_2.Word$,

$$
\texttt{Formalism.MainNotions.StandardLattice.SplitsF}(D,(D.mem\,u).A.T)
$$

holds.

## D25. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.Mu0TieF`

The real parameter $\varepsilon$ is implicit and $Fm : \texttt{FamP}(\varepsilon)$ is explicit. The definition states: for every $x$, every proof $hx : Fm.x1<x$, every $i \in Fm.Ix(x)$, and every word

$$
u : (Fm.D(x,i)).what_2.Word,
$$

the proposition

$$
\texttt{Formalism.MainNotions.StandardLattice.Mu0Tie}(Fm.D(x,i),u)
$$

holds.

## D26. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LinkCount5`

This states: for every real $\varepsilon$ and every $Fm : \texttt{FamP}(\varepsilon)$, the chain of hypotheses

$$
\begin{aligned}
&\texttt{TiedRealF}(Fm)\to
\texttt{TiedFrameF}(Fm)\to
\texttt{MassRatioStd}\to\\
&\texttt{HostInputsF}(Fm)\to
\texttt{VolRatioTrueF}(Fm)\to
\texttt{Formalism.MainNotions.StandardLattice.AdmF}(Fm)
\end{aligned}
$$

implies

$$
\texttt{Formalism.MainNotions.Lnk.CountF}(Fm).
$$

## D27. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.LinkProviso`

This states: for every real $\varepsilon$ and every $Fm : \texttt{FamP}(\varepsilon)$, the chain of hypotheses

$$
\begin{aligned}
&\texttt{TiedRealF}(Fm)\to
\texttt{TiedFrameF}(Fm)\to
\texttt{SplitTiedF}(Fm)\to
\texttt{Mu0TieF}(Fm)\to\\
&\texttt{MassRatioStd}\to
\texttt{HostInputsF}(Fm)\to
\texttt{VolRatioTrueF}(Fm)\to
\texttt{Formalism.MainNotions.StandardLattice.AdmF}(Fm)
\end{aligned}
$$

implies that there exists a real constant $C_0$ with $1 \le C_0$ such that

$$
\texttt{Formalism.MainNotions.ChosenProviso}(Fm,C_0)
$$

holds.
