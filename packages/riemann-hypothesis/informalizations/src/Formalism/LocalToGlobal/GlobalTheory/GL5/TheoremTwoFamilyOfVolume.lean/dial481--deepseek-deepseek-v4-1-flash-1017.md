---
module: "src/Formalism/LocalToGlobal/GlobalTheory/GL5/TheoremTwoFamilyOfVolume.lean"
declarations: ["Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.theorem_two_of_volume_ratio", "Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.landherrSmall_of_hasse"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7855f9540f6dd742aa026004171ed458396ffadd6ce0ced7b1fb2ecc1b080644", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 2, "wrong": 1}
---

# Setting

This module is a `noncomputable section` in the namespace `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes`. It opens `Formalism.BasicNotions` and `Formalism.MainNotions.StandardLattice`. Thus names such as `VolTie`, `Conclusion2`, `VolumeMass`, `LandherrSmall`, `OrthoFam`, `DefiniteVolumeEqMass`, and `FamilyMassVolumeBounds` refer to declarations in those opened namespaces, while `VolRatioTrue`, `VolRatioTrueF`, `TiedRealF`, `LandherrHasse`, and the three theorem names below belong to the module namespace. There are no module-level ambient variables or notation.

The structure `Formalism.BasicNotions.D7` lives in `Type 1`; the structure `Formalism.MainNotions.FamP eps` also lives in `Type 1`; and `Formalism.BasicNotions.HSpace E` lives in `Type 1`. For a term $D$ of type `D7`, the star-ring instance on $D.host.E$ used in `VolRatioTrue`, `VolTie`, `Conclusion2`, `LandherrHasse`, `LandherrSmall`, and `DefiniteVolumeEqMass` is `D.host.cmStar`. The module declares only theorems, not definitions, structures, classes, or instances.

## D1. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.theorem_two_of_volume_ratio`

Let $D$ be a term of type `Formalism.BasicNotions.D7`. Let $h_V$ be a proof of `VolRatioTrue D`, and let $h_T$ be a proof of `VolTie D`. The theorem concludes `Conclusion2 D`.

For clarity, with the star-ring instance on $D.host.E$:

- `VolRatioTrue D` says that for every `HSpace D.host.E` object $W$, every $P,Q:\mathbb N$, if $W.SigOK$, if every complex embedding $\tau$ satisfies $W.sig(\tau)=(P,Q)$, if $3\le W.rank$, and if for a Boolean value $s$ one has $1\le P$ when $s$ is true and $1\le Q$ when $s$ is false, then there exist $x\in W.V$ with $W.hT(x,x)=1$ when $s$ is true and $W.hT(x,x)=-1$ when $s$ is false, together with a subspace $W'$ and a $D.host.E$-linear map $\iota:W'.V\to W.V$ such that $\iota$ is an isometric embedding of $W'$ into $W$, the range of $\iota$ is the kernel of the linear functional $y\mapsto W.hT(x,y)$, $W'$ is `SigOK`, the signature of $W'$ is $(P-1,Q)$ when $s$ is true and $(P,Q-1)$ when $s$ is false, and for all measures and fundamental domains as in `IsVolMeas` for $W$ and $W'$, the quotient of the two measure volumes equals `massRatioRightSide D.host.E W.rank`.

- `VolTie D` says that for every $W$, $P,Q$ with $W.SigOK$ and $W.sig(\tau)=(P,Q)$ for all $\tau$, there exists a measure $\mu$ on the associated adelic space satisfying `IsVolMeas D W P Q`; and for every such $\mu$ there exists a fundamental domain $\mathcal F$ for the corresponding subgroup such that $\mu(\mathcal F)=\operatorname{ENNReal.ofReal}(D.vol W)$.

- `Conclusion2 D` has the same quantified existence statement as `VolRatioTrue D`, except that the final measure-volume quotient is replaced by the equality
  

$$
D.vol(W)/D.vol(W')=\text{massRatioRightSide}(D.host.E,W.rank).
$$

Proof. First introduce the local star-ring instance on $D.host.E$. To prove `Conclusion2 D`, fix $W$, $P$, $Q$, proofs that $W$ is `SigOK` and has signature $(P,Q)$, the rank bound $3\le W.rank$, a Boolean $s$, and the corresponding positivity condition on $P$ or $Q$. Apply $h_V$ to obtain $x$, $W'$, $\iota$, the isometric-embedding property, the range-kernel equality, `SigOK` for $W'$, the signature of $W'$, and the measure-ratio formula for all compatible measures and fundamental domains.

It remains to prove the real volume ratio $D.vol(W)/D.vol(W')$. Apply $h_T$ to $W,P,Q$. Its first `AllSome` component gives a measure $\mu$ satisfying `IsVolMeas D W P Q`, and the second component applied to $\mu$ gives a fundamental domain $\mathcal F_0$ with $\mu(\mathcal F_0)=\operatorname{ENNReal.ofReal}(D.vol W)$. Rewrite the signature of $W'$ to the pair $P'=\text{if }s\text{ then }P-1\text{ else }P$ and $Q'=\text{if }s\text{ then }Q\text{ else }Q-1$ by cases on $s$. Apply $h_T$ again to $W',P',Q'$, obtaining a measure $\mu'$ satisfying `IsVolMeas D W' P' Q'` and a fundamental domain $\mathcal F_1$ with $\mu'(\mathcal F_1)=\operatorname{ENNReal.ofReal}(D.vol W')$.

Apply the measure-ratio formula from $h_V$ to $\mu,\mathcal F_0,\mu',\mathcal F_1$ and the four compatibility hypotheses. This gives

$$
(\mu(\mathcal F_0)).toReal/(\mu'(\mathcal F_1)).toReal
=\text{massRatioRightSide}(D.host.E,W.rank).
$$

Using the two measure equalities and the positivity of $D.vol W$ and $D.vol W'$ from the fields of `D7`, the numerator and denominator rewrite to $D.vol W$ and $D.vol W'$. The result is exactly the final equality required by `Conclusion2 D`.

## D2. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.landherrSmall_of_hasse`

Let $D$ be a term of type `Formalism.BasicNotions.D7`, and let $h$ be a proof of `LandherrHasse D`. The theorem concludes `LandherrSmall D`.

Here, with the star-ring instance on $D.host.E$:

- `LandherrHasse D` says that for every `HSpace D.host.E` object $W$, if $W.SigOK$ and every complex embedding $\tau$ satisfies $W.sig(\tau)=(W.rank,0)$, then there exists a family $b:\operatorname{Fin}(W.rank)\to W.V$ which is linearly independent over $D.host.E$ and satisfies
  

$$
W.hT(b_i,b_j)=\begin{cases}1,&i=j,\\0,&i\ne j.\end{cases}
$$

- `LandherrSmall D` says that for every $W$ with $W.SigOK$, every complex embedding satisfying $W.sig(\tau)=(W.rank,0)$, and $W.rank\le 2$, one has `OrthoFam W W.rank`. By definition, `OrthoFam W W.rank` means that there exists a family $e:\operatorname{Fin}(W.rank)\to W.V$ satisfying
  

$$
W.hT(e_i,e_j)=\begin{cases}1,&i=j,\\0,&i\ne j.\end{cases}
$$

Proof. Introduce the local star-ring instance. To prove `LandherrSmall D`, fix $W$, assume $W.SigOK$, assume all signatures are $(W.rank,0)$, and assume the rank bound $W.rank\le 2$. Apply the hypothesis `LandherrHasse D` to $W$ and these two signature hypotheses. This produces a family $b$, a proof that $b$ is linearly independent, and the orthonormality condition for $b$. The conclusion `OrthoFam W W.rank` only asks for the existence of a family with the same orthonormality condition. Therefore the family $b$ witnesses `OrthoFam W W.rank`; the linear-independence component and the rank bound are unused.

## D3. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.theorem_two_family_of_volume`

Let $\varepsilon$ be a real number, treated as an implicit parameter. Let $Fm$ be a term of type `Formalism.MainNotions.FamP ε`. Let $h_R$ be a proof of `TiedRealF Fm`, let $h_V$ be a proof of `VolRatioTrueF Fm`, and let $v_0$ be a proof that for every $x:\mathbb R$ and every $i:Fm.Ix(x)$, the predicate `DefiniteVolumeEqMass (Fm.D x i)` holds. The theorem concludes `FamilyMassVolumeBounds Fm`.

For reference:

- `TiedRealF Fm` means that for every $x$ and $i:Fm.Ix(x)$, one has `RealTied (Fm.D x i)`.

- `VolRatioTrueF Fm` means that for every $x$ and $i:Fm.Ix(x)$, one has `VolRatioTrue (Fm.D x i)`.

- For a `D7` object $D$, `DefiniteVolumeEqMass D` says, with the star-ring instance on $D.host.E$, that for every `HSpace D.host.E` object $W$, if $W.SigOK$ and every complex embedding $\tau$ satisfies $W.sig(\tau)=(W.rank,0)$, then
  

$$
D.vol W = \text{massI}(D,W.rank).
$$

- `FamilyMassVolumeBounds Fm` means that for every $x$ and $i:Fm.Ix(x)$, the predicate `VolumeMass (Fm.D x i)` holds.

Proof. Fix $x$ and $i:Fm.Ix(x)$. The hypothesis $h_V$ gives `VolRatioTrue (Fm.D x i)`. The hypothesis $h_R x i$ is a term of `RealTied (Fm.D x i)`, whose `vol` field is a proof of `VolTieG (Fm.D x i)`. Apply `Formalism.L2.Theta.VolTieG.volTie` to this field to obtain `VolTie (Fm.D x i)`. Now apply the earlier theorem D1, `theorem_two_of_volume_ratio`, to $D=Fm.D x i$, the proof of `VolRatioTrue (Fm.D x i)`, and the just-obtained proof of `VolTie (Fm.D x i)`. This yields `Conclusion2 (Fm.D x i)`. Together with $v_0 x i$, which is a proof of `DefiniteVolumeEqMass (Fm.D x i)`, apply the reference theorem `Formalism.MainNotions.StandardLattice.volumeMass_of_definiteVolume` to obtain `VolumeMass (Fm.D x i)`. Since $x$ and $i$ were arbitrary, this proves `FamilyMassVolumeBounds Fm`.
