---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/RelevantZeroGramTerms.lean"
declarations: ["Formalism.MainNotions.S.umat", "Formalism.MainNotions.S.IsURepOn", "Formalism.MainNotions.S.IsIrredOn", "Formalism.MainNotions.S.CDom", "Formalism.MainNotions.S.vNormSq", "Formalism.MainNotions.S.UJset", "Formalism.MainNotions.S.allPos", "Formalism.MainNotions.S.blockW", "Formalism.MainNotions.S.IsFrameW", "Formalism.MainNotions.S.cOfDpsi", "Formalism.MainNotions.S.dimS_eq", "Formalism.MainNotions.S.lamS", "Formalism.MainNotions.S.epsS", "Formalism.MainNotions.S.lamSH", "Formalism.MainNotions.S.epsSH", "Formalism.MainNotions.S.IsSmoothVec", "Formalism.MainNotions.S.smoothVecs", "Formalism.MainNotions.S.ellA", "Formalism.MainNotions.S.psiGen", "Formalism.MainNotions.S.IsSPsiEquiv", "Formalism.MainNotions.S.leadMinor", "Formalism.MainNotions.S.Ml", "Formalism.MainNotions.S.vand", "Formalism.MainNotions.S.InLieHpk", "Formalism.MainNotions.S.dsig", "Formalism.MainNotions.S.eucl", "Formalism.MainNotions.S.lA", "Formalism.MainNotions.S.realifyFun", "Formalism.MainNotions.S.lieOf", "Formalism.MainNotions.S.Rset", "Formalism.MainNotions.S.psiS", "Formalism.MainNotions.S.rdM", "Formalism.MainNotions.S.ldM", "Formalism.MainNotions.S.rdWord", "Formalism.MainNotions.S.ldWord", "Formalism.MainNotions.S.IsCutS", "Formalism.MainNotions.S.ramCu"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2a9ea4c96c30dfe65db890591b8ff11cf3b50a7b1a61211911bab32d1679e1e5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 116, "undecided": 50, "verified": 37, "wrong": 29}
---

# Setting

The module lies in the namespace `Formalism.MainNotions.S` and is noncomputable. It uses the usual complex numbers $\mathbb C$, real numbers $\mathbb R$, natural numbers $\mathbb N$, and finite index types $\operatorname{Fin} n$. For $N\in\mathbb N$, let $M_N$ denote the type of complex $N\times N$ matrices. For $k,r\in\mathbb N$, put $N_{k,r}=2r+k+1$ and write $M_{k,r}=M_{N_{k,r}}$. For a normed complex vector space $H$, let $L(H)$ be the type of continuous complex-linear endomorphisms $H\to H$, and for normed complex spaces $W_p,W_q$, let $L(W_q,W_p)$ be the continuous complex-linear maps $W_q\to W_p$. The notation $\langle\cdot,\cdot\rangle_{\mathbb C}$ denotes the complex inner product, $\|\cdot\|$ a norm, $\star$ complex conjugation, and $X^{\mathsf H}$ conjugate transpose. Measures are denoted $\mu,\nu$; integrals are Bochner or extended-nonnegative integrals as indicated by context. The declaration `Formalism.QuantumDeterminants.Mt k r` is identified with $M_{k,r}$.

The ambient section variables are as follows. In the representation section, $n:\mathbb N$ and a normed complex inner-product space $H$ are implicit. In the $Hpk$ section, a normed complex inner-product space $H$ is implicit. In the Bessel and smooth sections, $k,r:\mathbb N$ and a normed complex inner-product space $H$ are implicit. In the cells section, a commutative ring $K$ is implicit. In the kernel section, the variables
$R:\mathrm{Ranks}$, fields $F,E$, a field extension $E/F$, a map $\sigma:E\to E$ over $F$, types $\mathrm{Word},\mathrm{Tau}$ with $\mathrm{Tau}$ finite, and $hc:\mathrm{Word}\to\mathrm{Tau}\to HCParam(R)$ are implicit; the data $s:SData(R,F,E,\sigma,\mathrm{Word},\mathrm{Tau},hc)$ is explicit when used. In the amplification section, $k,r:\mathbb N$ and a normed complex inner-product space $H$ are implicit. In the kernel-$D$ section, $D:D7$ is explicit. In the structure `LocBessel`, the fields $Hs,Wp,Wq$ are types in the lowest universe $\mathrm{Type}$, not arbitrary universes; the same is true for the type $H$ quantified in `dimPiU`.

---

## D1. `Formalism.MainNotions.S.umat`

For implicit $n:\mathbb N$ and $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, and explicit $g$ in the subgroup `Formalism.REAL.UJ ε`, this abbreviation is the underlying complex $n\times n$ matrix of $g$, forgetting the unit and subgroup structure.

## D2. `Formalism.MainNotions.S.IsURepOn`

Let $G$ be a set of complex $n\times n$ matrices and $\sigma:M_n\to L(H)$. The statement `IsURepOn G σ` says: the map $\sigma$ is a representation on $G$ in the sense of `Formalism.QuantumDeterminants.IsCRepOn`; for every $g\in G$ and $v\in H$, $\|\sigma(g)v\|=\|v\|$; and for every $v\in H$, the map $g\mapsto \sigma(g)v$ is continuous on $G$. The parameters $G$ and $\sigma$ are explicit.

## D3. `Formalism.MainNotions.S.IsIrredOn`

For $G\subseteq M_n$ and $\sigma:M_n\to L(H)$, the statement `IsIrredOn G σ` says that every closed complex submodule $S\le H$ which is invariant under all $\sigma(g)$ with $g\in G$ is either $0$ or the whole space $H$. The parameters $G,\sigma$ are explicit.

## D4. `Formalism.MainNotions.S.coefOn`

For implicit $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, explicit $\sigma:M_n\to L(H)$, and explicit $v,w\in H$, the coefficient function `coefOn σ v w` is the function on `Formalism.REAL.UJ ε` sending $g$ to

$$
\langle w,\sigma(\mathrm{umat}(g))v\rangle_{\mathbb C}.
$$

## D5. `Formalism.MainNotions.S.IsSqIntOn`

For implicit $\varepsilon$ and explicit $\sigma$, the statement `IsSqIntOn ε σ` says that for every $v,w\in H$, the coefficient function `coefOn σ v w` belongs to $L^2$ with respect to the Haar measure `Formalism.REAL.muG ε`.

## D6. `Formalism.MainNotions.S.IsFdeg`

For implicit $\varepsilon$, a measure $\mu$ on `Formalism.REAL.UJ ε`, a map $\sigma:M_n\to L(H)$, and a real number $d$, the statement `IsFdeg μ σ d` says $0<d$ and, for all $v,w,v',w'\in H$,

$$
g\mapsto \mathrm{coefOn}(\sigma,v,w)(g)\,\overline{\mathrm{coefOn}(\sigma,v',w')(g)}
$$

is $\mu$-integrable and its integral equals

$$
\frac{\langle v',v\rangle_{\mathbb C}\langle w,w'\rangle_{\mathbb C}}{d}.
$$

The parameters $\mu,\sigma,d$ are explicit.

## D7. `Formalism.MainNotions.S.fdegOf`

For implicit $\varepsilon$, explicit $\mu,\sigma,w$, the real number `fdegOf μ σ w` is

$$
\frac{\|w\|^4}{\int_g \|\mathrm{coefOn}(\sigma,w,w)(g)\|^2\,d\mu(g)}.
$$

## D8. `Formalism.MainNotions.S.IsWtOn`

For $G\subseteq M_n$, $\sigma:M_n\to L(H)$, $\mu:\operatorname{Fin} n\to\mathbb R$, and $v\in H$, the statement `IsWtOn G σ μ v` says: for every $\theta:\operatorname{Fin} n\to\mathbb R$, if the diagonal matrix with entries $\exp(i\theta_a)$ belongs to $G$, then

$$
\sigma(\operatorname{diag}(\exp(i\theta_a)))v
=
\exp\!\left(i\sum_a \mu_a\theta_a\right)v.
$$

The parameters $G,\sigma,\mu,v$ are explicit.

## D9. `Formalism.MainNotions.S.CDom`

For $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and $\mu,\Lambda:\operatorname{Fin} n\to\mathbb R$, the statement `CDom ε μ Λ` says there exists $c:\operatorname{Fin} n\to\operatorname{Fin} n\to\mathbb N$ such that every nonzero $c_{ab}$ has $a<b$ and $\varepsilon_a=\varepsilon_b$, and

$$
\Lambda-\mu=\sum_{a,b} c_{ab}\,\mathrm{root}(a,b),
$$

where `Formalism.REAL.root a b` is the standard root vector. The parameters $\varepsilon,\mu,\Lambda$ are explicit.

## D10. `Formalism.MainNotions.S.IsKStableOn`

For $\varepsilon$, $\sigma$, and a complex submodule $S\le H$, the statement `IsKStableOn ε σ S` says that for every $g\in \mathrm{Kset}(\varepsilon)$ and every $v\in S$, one has $\sigma(g)v\in S$. The parameters $\varepsilon,\sigma,S$ are explicit.

## D11. `Formalism.MainNotions.S.IsKTypeOf`

For $\varepsilon$, $\sigma$, $\Lambda:\operatorname{Fin} n\to\mathbb R$, and $S\le H$, the statement `IsKTypeOf ε σ Λ S` is the conjunction of: $S$ is finite-dimensional; $S$ is $K$-stable for $\varepsilon,\sigma$; the only $K$-stable submodules of $S$ are $0$ and $S$; there exists a nonzero $v\in S$ which is a weight vector of weight $\Lambda$ for the $K$-action; and every weight $\mu$ occurring on a nonzero vector of $S$ is dominated by $\Lambda$ in the sense `CDom ε μ Λ`. The parameters $\varepsilon,\sigma,\Lambda,S$ are explicit.

## D12. `Formalism.MainNotions.S.vNormSq`

For $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and $\mu:\operatorname{Fin} n\to\mathbb R$, the real number `vNormSq ε μ` is

$$
\mathrm{nsq}\bigl(\mu+2\rho_C(\varepsilon)\bigr),
$$

using `Formalism.REAL.nsq` and `Formalism.REAL.rhoC`. The parameters $\varepsilon,\mu$ are explicit.

## D13. `Formalism.MainNotions.S.UJset`

For $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, the set `UJset ε` is the set of complex $n\times n$ matrices $g$ satisfying `Formalism.REAL.inUJ ε g`. The parameter $\varepsilon$ is explicit.

## D14. `Formalism.MainNotions.S.IsDS`

For $\varepsilon$, $\lambda:\operatorname{Fin} n\to\mathbb R$, and $\sigma$, the statement `IsDS ε λ σ` says: $H$ is complete; $H$ is nontrivial; $\sigma$ is a unitary representation on `UJset ε`; $\sigma$ is irreducible on `UJset ε`; $\sigma$ is square-integrable in the sense `IsSqIntOn ε σ`; there exists a submodule $S$ satisfying `IsKTypeOf ε σ (lowK ε λ) S`; and for every $\mu$ and every submodule $S$ satisfying `IsKTypeOf ε σ μ S`, one has

$$
\mathrm{vNormSq}(\varepsilon,\mathrm{lowK}(\varepsilon,\lambda))
\le
\mathrm{vNormSq}(\varepsilon,\mu).
$$

The parameters $\varepsilon,\lambda,\sigma$ are explicit.

## D15. `Formalism.MainNotions.S.lowKSub`

For $\varepsilon,\lambda,\sigma$, the submodule `lowKSub ε λ σ` is the supremum of all submodules $S$ satisfying `IsKTypeOf ε σ (lowK ε λ) S`. The parameters $\varepsilon,\lambda,\sigma$ are explicit.

## D16. `Formalism.MainNotions.S.IsOrthProjOnto`

For $E\in L(H)$ and $S\le H$, the statement `IsOrthProjOnto E S` says: $E\circ E=E$; for all $x,y\in H$, $\langle Ex,y\rangle=\langle x,Ey\rangle$; and the range of $E$ is $S$. The parameters $E,S$ are explicit.

## D17. `Formalism.MainNotions.S.IsHighestUnit`

For $\varepsilon,\lambda,\sigma,w$, the statement `IsHighestUnit ε λ σ w` says $\|w\|=1$, $w\in \mathrm{lowKSub}(\varepsilon,\lambda,\sigma)$, and $w$ is a weight vector for the $K$-action with weight `lowK ε λ`. The parameters $\varepsilon,\lambda,\sigma,w$ are explicit.

## D18. `Formalism.MainNotions.S.IsLowUnit`

For $\varepsilon,\lambda,\sigma,w$, the statement `IsLowUnit ε λ σ w` says $\|w\|=1$ and $w\in \mathrm{lowKSub}(\varepsilon,\lambda,\sigma)$. The parameters $\varepsilon,\lambda,\sigma,w$ are explicit.

## D19. `Formalism.MainNotions.S.allPos`

For $k:\mathbb N$, the function `allPos k : Fin k → Bool` is the constant function with value true. The parameter $k$ is explicit.

## D20. `Formalism.MainNotions.S.IsHCTypeU`

For $k$, $u:\operatorname{Fin} k\to\mathbb R$, and $\pi:M_k\to L(H)$, the statement `IsHCTypeU k u π` says: $H$ is nontrivial; $H$ is finite-dimensional; $\pi$ is a unitary representation on `UJset (allPos k)`; and the whole space $H$ satisfies `IsKTypeOf (allPos k) π (lowK (allPos k) u)`. The parameters $k,u,\pi$ are explicit.

## D21. `Formalism.MainNotions.S.IsCayley`

For $k,r$, $\varepsilon:\operatorname{Fin} N_{k,r}\to\mathrm{Bool}$, and $P\in M_{k,r}$, the statement `IsCayley k r ε P` says $P$ is invertible and

$$
P^{\mathsf H}J_\varepsilon P=H_{k,r},
$$

where $J_\varepsilon$ is `Formalism.REAL.Jm ε` and $H_{k,r}$ is `Formalism.QuantumDeterminants.Hpk k r`. The parameters $k,r,\varepsilon,P$ are explicit.

## D22. `Formalism.MainNotions.S.IsCayleyU`

For $k,r,\varepsilon,P$, the statement `IsCayleyU k r ε P` says `IsCayley k r ε P` and $P$ is unitary. The parameters $k,r,\varepsilon,P$ are explicit.

## D23. `Formalism.MainNotions.S.IsDSHpk`

For $k,r,\varepsilon,\lambda,\sigma$, the statement `IsDSHpk k r ε λ σ` says there exists $P$ satisfying `IsCayleyU k r ε P` such that the conjugated representation

$$
g\mapsto \sigma(P^{-1}gP)
$$

satisfies `IsDS ε λ`. The parameters $k,r,\varepsilon,\lambda,\sigma$ are explicit.

## D24. `Formalism.MainNotions.S.IsLowUnitH`

For $k,r,\varepsilon,\lambda,\sigma,w$, the statement `IsLowUnitH k r ε λ σ w` says there exists $P$ satisfying `IsCayleyU k r ε P` such that `IsLowUnit ε λ` holds for the conjugated representation $g\mapsto\sigma(P^{-1}gP)$ at $w$. The parameters $k,r,\varepsilon,\lambda,\sigma,w$ are explicit.

## D25. `Formalism.MainNotions.S.IsHighestUnitH`

For $k,r,\varepsilon,\lambda,\sigma,w$, the statement `IsHighestUnitH k r ε λ σ w` says there exists $P$ satisfying `IsCayleyU k r ε P` such that `IsHighestUnit ε λ` holds for the conjugated representation $g\mapsto\sigma(P^{-1}gP)$ at $w$. The parameters $k,r,\varepsilon,\lambda,\sigma,w$ are explicit.

## D26. `Formalism.MainNotions.S.blockW`

For $k,r$ and $h\in M_k$, the matrix `blockW k r h` is the $N_{k,r}\times N_{k,r}$ matrix whose central block of rows and columns from $r$ to $r+k-1$ is $h$, whose entries outside the central block are zero when exactly one index is in the central block, and which is the identity on the complement of the central block. The parameters $k,r,h$ are explicit.

## D27. `Formalism.MainNotions.S.IsFrameW`

For $k,r$, $z:\operatorname{Fin} N_{k,r}\to\mathbb C$, and $g\in M_{k,r}$, the statement `IsFrameW k r z g` says: $g$ belongs to the unitary group preserving $H_{k,r}$; for every $a:\operatorname{Fin} r$, $g$ fixes both `bvec (eI k r a)` and `bvec (esI k r a)`; and

$$
g\bigl(\sqrt{\mathrm{Tz}(k,r,z)}\;\mathrm{bvec}(\mathrm{wI}(k,r,\mathrm{last}\,k))\bigr)=z.
$$

The parameters $k,r,z,g$ are explicit.

## D28. `Formalism.MainNotions.S.IsHCTypeW`

For $k,r,z,u,\pi$, the statement `IsHCTypeW k r z u π` says there exists $g$ satisfying `IsFrameW k r z g` such that the representation

$$
h\mapsto \pi(g\,\mathrm{blockW}(k,r,h)\,g^{-1})
$$

satisfies `IsHCTypeU k u`. The parameters $k,r,z,u,\pi$ are explicit.

## D29. `Formalism.MainNotions.S.IsHaarOn`

For $k,r$, a set $S\subseteq M_{k,r}$, and a measure $\mu$ on $M_{k,r}$, the statement `IsHaarOn S μ` says: $\mu$ is sigma-finite; $\mu\neq0$; $\mu$ is supported on $S$ (the complement has measure zero); and for every $s\in S$, the pushforward of $\mu$ under left multiplication by $s$ is $\mu$. The parameters $S,\mu$ are explicit.

## D30. `Formalism.MainNotions.S.hsInner`

For normed complex inner-product spaces $W_p,W_q$ with $W_q$ finite-dimensional and $A,B\in L(W_q,W_p)$, the complex number `hsInner A B` is

$$
\sum_i \langle B e_i,A e_i\rangle_{\mathbb C},
$$

where $(e_i)$ is the standard orthonormal basis of $W_q$. The parameters $A,B$ are explicit.

## D31. `Formalism.MainNotions.S.cOfDpsi`

For $s\in\mathbb C$, `cOfDpsi s` is $-2i s$. The parameter $s$ is explicit.

## D32. `Formalism.MainNotions.S.dimS_eq`

For every $R:\mathrm{Ranks}$,

$$
2R.rS+R.k+1=R.r.
$$

The proof writes $R.m=2j$ using the evenness of $R.m$, uses $2\le R.m$, rewrites the left side using the definitions of $R.rS$ and $R.r$, and finishes by natural-number arithmetic.

## D33. `Formalism.MainNotions.S.lamS`

For $R:\mathrm{Ranks}$ and $P:HCParam(R)$, the function `lamS R P : Fin R.r → ℝ` is defined as follows. If $i<R.k-1$, its value is $P.v_i$. If $R.k-1\le i$ and $i-(R.k-1)<R.m$, its value is $-P.b_{i-(R.k-1)}$. Otherwise its value is $0$. The parameters $R,P$ are explicit.

## D34. `Formalism.MainNotions.S.epsS`

For $R:\mathrm{Ranks}$, the function `epsS R : Fin R.r → Bool` is true when $i<R.k-1$, and otherwise is the truth value of the parity condition $(i-(R.k-1))\equiv0\pmod 2$. The parameter $R$ is explicit.

## D35. `Formalism.MainNotions.S.lamSH`

For $R:\mathrm{Ranks}$ and $P:HCParam(R)$, the function `lamSH R P : Fin (2R.rS+R.k+1) → ℝ` is obtained by transporting the index along the equality `dimS_eq R` and then applying `lamS R P`. The parameters $R,P$ are explicit.

## D36. `Formalism.MainNotions.S.epsSH`

For $R:\mathrm{Ranks}$, the function `epsSH R : Fin (2R.rS+R.k+1) → Bool` is obtained by transporting the index along `dimS_eq R` and applying `epsS R`. The parameter $R$ is explicit.

## D37. `Formalism.MainNotions.S.IsRowsDS`

For $D:D7$, $\tau:D.what₂.Tau$, and a representation map $\sigma$ on $M_{D.R.k,D.R.rS}$, the statement `IsRowsDS D τ σ` is

$$
\mathrm{IsDSHpk}(D.R.k,D.R.rS,\mathrm{epsSH}(D.R),\mathrm{lamSH}(D.R,D.hc(\tau)),\sigma).
$$

The parameters $D,\tau,\sigma$ are explicit.

## D38. `Formalism.MainNotions.S.IsColsType`

For $D:D7$, $u:D.what₂.Word$, $\tau:D.what₂.Tau$, $z:\operatorname{Fin} N_{D.R.k,D.R.rS}\to\mathbb C$, and $\pi$, the statement `IsColsType D u τ z π` is

$$
\mathrm{IsHCTypeW}(D.R.k,D.R.rS,z,
  i\mapsto (D.hcW(u,\tau).u)_i,\ \pi).
$$

The parameters $D,u,\tau,z,\pi$ are explicit.

## D39. `Formalism.MainNotions.S.IsSmoothVec`

For implicit $k,r,H$, a representation map $\sigma$, and $v\in H$, the statement `IsSmoothVec σ v` says that the function $g\mapsto\sigma(g)v$ is smooth on $H_{k,r}$ in the sense of `Formalism.QuantumDeterminants.SmoothOnH`. The parameters $\sigma,v$ are explicit.

## D40. `Formalism.MainNotions.S.smoothVecs`

For $\sigma$, the set `smoothVecs σ` is the set of all $v\in H$ satisfying `IsSmoothVec σ v`. The parameter $\sigma$ is explicit.

## D41. `Formalism.MainNotions.S.ellA`

For $k,r,z,g,a$ with $a:\operatorname{Fin} r$, the complex number `ellA k r z g a` is the matrix entry $g_{eI(a),eI(a+1)}$ if $a+1<r$, and otherwise it is the $eI(a)$-entry of the vector $gz$. The parameters $k,r,z,g,a$ are explicit.

## D42. `Formalism.MainNotions.S.psiGen`

For $k,r,z,c,g$, where $c:\operatorname{Fin} r\to\mathbb C$, the complex number `psiGen k r z c g` is

$$
\exp\!\left(i\,\Re\sum_{a:\operatorname{Fin} r} c_a\,\mathrm{ellA}(k,r,z,g,a)\right).
$$

The parameters $k,r,z,c,g$ are explicit.

## D43. `Formalism.MainNotions.S.IsQuotMeas`

For measures $\mu_G,\mu_S,\nu$ on $M_{k,r}$, the statement `IsQuotMeas μ_G μ_S ν` says that for every measurable function $f:M_{k,r}\to[0,\infty]$,

$$
\int f(x)\,d\mu_G(x)
=
\int_x \int_s f(sx)\,d\mu_S(s)\,d\nu(x),
$$

where $sx$ is matrix multiplication. The parameters $\mu_G,\mu_S,\nu$ are explicit.

## D44. `Formalism.MainNotions.S.IsSPsiEquiv`

For a normed complex space $W_p$, $z$, a function $\psi:M_{k,r}\to\mathbb C$, a map $\pi:M_{k,r}\to L(W_p)$, and $W:M_{k,r}\to W_p$, the statement `IsSPsiEquiv z ψ π W` says: for all $h\in\mathrm{UWset}(k,r,z)$, $m\in\mathrm{Nset}(k,r)$, and $g\in\mathrm{UH}(H_{k,r})$,

$$
W(hmg)=\psi(m)\,\pi(h)(W(g)).
$$

The parameters $z,\psi,\pi,W$ are explicit.

## D45. `Formalism.MainNotions.S.l2SG`

For a normed space $W_p$, a measure $\nu$ on $M_{k,r}$, and $W:M_{k,r}\to W_p$, the extended nonnegative number `l2SG ν W` is

$$
\int_x \|W(x)\|^2\,d\nu(x).
$$

The parameters $\nu,W$ are explicit.

## D46. `Formalism.MainNotions.S.rconv`

For a normed complex space $W_p$, a measure $\mu_G$ on $M_{k,r}$, $e:M_{k,r}\to\mathbb C$, and $W:M_{k,r}\to W_p$, the function `rconv μ_G e W` sends $x$ to

$$
\int_g e(g)\,W(xg)\,d\mu_G(g).
$$

The parameters $\mu_G,e,W$ are explicit.

## D47. `Formalism.MainNotions.S.ptHead`

For a type $K$ with zero and a list $bs$ of pairs $(t,s)\in K\times\mathbb N$, the list `ptHead bs` is the list obtained by deleting the last entry. The parameter $bs$ is explicit.

## D48. `Formalism.MainNotions.S.leadMinor`

For $N$, $A\in M_N$, $l\in\mathbb N$, and a proof $l\le N$, the complex number `leadMinor A l` is the determinant of the leading $l\times l$ submatrix of $A$. The parameters $A,l$ are explicit, with the inequality proof implicit in the definition.

## D49. `Formalism.MainNotions.S.Ml`

For $k,r,l\in\mathbb N$, `Ml k r l` is

$$
2(r+1-l)+k+1.
$$

The parameters $k,r,l$ are explicit.

## D50. `Formalism.MainNotions.S.ptWeightFrom`

For $k,r,T,T'$, this is a recursively defined real-valued function of a current index $a$ and a list of pairs $(t,s)$. On the empty list its value is $1$. On a nonempty list, it multiplies a factor determined by the first pair by the recursive value at index $a+s$ and tail. The factor is:
- if $s=1$ and $a+1=r+1$, then $(\|t\|^2-TT')^{k-1}$;
- otherwise, $\|t\|^{2s(\mathrm{Ml}(k,r,a+s)+s-3)}$.
The parameters $k,r,T,T'$ are explicit.

## D51. `Formalism.MainNotions.S.ptWeight`

For $k,r,T,T'$, implicit $i$, and a point $p$ of type `Point ℂ i`, `ptWeight k r T T' p` is `ptWeightFrom k r T T' 0` applied to the list underlying $p$. The parameters $k,r,T,T',p$ are explicit.

## D52. `Formalism.MainNotions.S.PtLastOk`

For $r,T,T'$ and a point $p:\mathrm{Point}(\mathbb C,r+1)$, the statement `PtLastOk r T T' p` says: if the last entry of the underlying list is $(t,1)$, then $TT'<\|t\|^2$. The parameters $r,T,T',p$ are explicit.

## D53. `Formalism.MainNotions.S.beS`

For $n,k$, $\kappa,r,T,T'\in\mathbb R$, $\lambda:\operatorname{Fin} n\to\mathbb R$, $u,u':\operatorname{Fin} k\to\mathbb R$, and $Y\in\mathbb R$, the real number `beS κ r λ T T' u u' Y` is

$$
\kappa^{-(1+2r)}
\sqrt{\left\|
\frac{\operatorname{capP}(\lambda,Y)\operatorname{capP}(\lambda,Y+1)}
{\operatorname{qPoly}(T,T',u,u',Y)}
\right\|},
$$

where `capP(λ,Y)` is the product $\prod_s(Y+\lambda_s)$ and `qPoly` is the reference polynomial. The parameters $\kappa,r,\lambda,T,T',u,u',Y$ are explicit.

## D54. `Formalism.MainNotions.S.InterlaceS`

For $k\le n$, $u:\operatorname{Fin} k\to\mathbb R$, and $\lambda:\operatorname{Fin} n\to\mathbb R$, the statement `InterlaceS` says: for every $i$ with $i+1<k$,

$$
\lambda_i<u_i\quad\text{and}\quad u_{i+1}<\lambda_i,
$$

and, if $k>0$, then $\lambda_{k-1}<u_{k-1}$. The parameters $k,n,u,\lambda$ are explicit, with the inequality $k\le n$ implicit.

## D55. `Formalism.MainNotions.S.vand`

For $k$ and $x:\operatorname{Fin} k\to\mathbb R$, `vand x` is the Vandermonde product

$$
\prod_{a<b}(x_a-x_b).
$$

The parameter $x$ is explicit.

## D56. `Formalism.MainNotions.S.InLieHpk`

For $k,r$ and $X\in M_{k,r}$, the statement `InLieHpk k r X` says

$$
X^{\mathsf H}H_{k,r}+H_{k,r}X=0.
$$

The parameters $k,r,X$ are explicit.

## D57. `Formalism.MainNotions.S.dsig`

For $k,r$, $\sigma$, $X\in M_{k,r}$, and $v\in H$, the vector `dsig σ X v` is the derivative at $t=0$ of

$$
t\mapsto \sigma(\exp(tX))v.
$$

The parameters $\sigma,X,v$ are explicit.

## D58. `Formalism.MainNotions.S.dsigW`

For $\sigma$, this is a recursively defined function from lists of matrices to endomaps of $H$. On the empty list it is the identity. On a list $X::w$, it sends $v$ to `dsig σ X (dsigW σ w v)`. The parameter $\sigma$ is explicit.

## D59. `Formalism.MainNotions.S.IsCWCont`

For a normed space $W_p$, $\sigma$, and $B:H\to W_p$, the statement `IsCWCont σ B` says there exist a real constant $C$ and a finite list of words of matrices, each matrix lying in `InLieHpk k r`, such that for every smooth vector $v$,

$$
\|Bv\|\le C\sum_{w}\|\mathrm{dsigW}(\sigma,w,v)\|.
$$

The parameters $\sigma,B$ are explicit.

## D60. `Formalism.MainNotions.S.IsBesselMapSm`

For a normed complex space $W_p$, $z$, $\psi$, $\sigma$, $\pi$, and $B:H\to W_p$, the statement `IsBesselMapSm z ψ σ π B` says: $B$ is additive on smooth vectors; $B$ is complex-homogeneous on smooth vectors; for all $h\in\mathrm{UWset}(k,r,z)$, $m\in\mathrm{Nset}(k,r)$, and smooth $v$,

$$
B(\sigma(hm)v)=\psi(m)\,\pi(h)(Bv);
$$

and `IsCWCont σ B` holds. The parameters $z,\psi,\sigma,\pi,B$ are explicit.

## D61. `Formalism.MainNotions.S.eucl`

For $N$ and $v:\operatorname{Fin} N\to\mathbb C$, `eucl v` is

$$
\sqrt{\sum_i \|v_i\|^2}.
$$

The parameter $v$ is explicit.

## D62. `Formalism.MainNotions.S.lA`

For $k,r,z,g,a$ with $a:\operatorname{Fin}(r+1)$, the real number `lA k r z g a` is the infimum of all real $t$ for which there exists $y$ in the complex span of the vectors `bvec(eI(k,r,b))` with $b:\operatorname{Fin} r$ and $b<a$, such that

$$
t=\mathrm{eucl}\bigl(g^{-1}(\mathrm{fvec}(k,r,z,a)-y)\bigr).
$$

The parameters $k,r,z,g,a$ are explicit.

## D63. `Formalism.MainNotions.S.IsLoUni`

For a commutative ring $K$, $N$, and $L\in M_N(K)$, the statement `IsLoUni L` says $L_{ij}=0$ whenever $i<j$, and $L_{ii}=1$. The parameter $L$ is explicit.

## D64. `Formalism.MainNotions.S.IsUpUni`

For $U\in M_N(K)$, the statement `IsUpUni U` says $U_{ij}=0$ whenever $j<i$, and $U_{ii}=1$. The parameter $U$ is explicit.

## D65. `Formalism.MainNotions.S.IsInCell`

For $N$, $Z\in M_N(K)$, and a point $p:\mathrm{Point}(K,N)$, the statement `IsInCell Z p` says there exist $L,U\in M_N(K)$ such that `IsLoUni L`, `IsUpUni U`, and

$$
Z=L\,\mathrm{ptMat}(p)\,U.
$$

The parameters $Z,p$ are explicit.

## D66. `Formalism.MainNotions.S.dimPiU`

For $k$ and $u:\operatorname{Fin} k\to\mathbb R$, `dimPiU k u` is the infimum of all natural $d$ for which there exist a type $H$ in the lowest universe, a normed additive group and complex inner-product-space structure on $H$, and a representation $\pi:M_k\to L(H)$, such that `IsHCTypeU k u π` and $\dim_{\mathbb C}H=d$. The parameters $k,u$ are explicit.

## D67. `Formalism.MainNotions.S.hsNormSq`

For normed complex inner-product spaces $W_p,W_q$ with $W_q$ finite-dimensional and $A\in L(W_q,W_p)$, the real number `hsNormSq A` is the real part of `hsInner A A`. The parameter $A$ is explicit.

## D68. `Formalism.MainNotions.S.dimPi`

For $R$, $\mathrm{Word},\mathrm{Tau}$ with $\mathrm{Tau}$ finite, $hc$, and $u:\mathrm{Word}$, the real number `dimPi u` is

$$
\prod_{\tau:\mathrm{Tau}} \mathrm{dimPiU}(R.k,\, i\mapsto (hc(u,\tau).u)_i),
$$

with the natural values coerced to real numbers. The parameter $u$ is explicit; the other data are implicit.

## D69. `Formalism.MainNotions.S.c0`

In the kernel section, for $s:SData$ and $u:\mathrm{Word}$, the real number `c0 s u` is

$$
\frac{s.volN(u)\,s.volH(u)}{\mathrm{dimPi}(u)}.
$$

The parameters $s,u$ are explicit.

## D70. `Formalism.MainNotions.S.Kmat`

For $s$ and $u,u':\mathrm{Word}$, the continuous linear map `Kmat s u u'` from $s.Cu(u')$ to $s.Cu(u)$ is

$$
(c0(s,u)c0(s,u'))^{-1/2}\,P_u^{*}P_{u'},
$$

where $P_u$ is $s.Pu(u)$, $P_u^*$ is its adjoint, and the scalar is the real scalar coerced to $\mathbb C$. The parameters $s,u,u'$ are explicit.

## D71. `Formalism.MainNotions.S.KExpansion`

For $s,u,u'$, the statement `KExpansion s u u'` says that the family $t\mapsto s.aTerm(u,u',t)$ has sum `Kmat s u u'`. The parameters $s,u,u'$ are explicit.

## D72. `Formalism.MainNotions.S.KAbsConv`

For $s,u,u'$, the statement `KAbsConv s u u'` says the family $t\mapsto\|s.aTerm(u,u',t)\|$ is summable. The parameters $s,u,u'$ are explicit.

## D73. `Formalism.MainNotions.S.KOf`

For $s,u,u'$ and a set $\Phi$ of terms $s.Term(u,u')$, the continuous linear map `KOf s u u' Φ` is the sum over all $t\in\Phi$ of $s.aTerm(u,u',t)$. The parameters $s,u,u',\Phi$ are explicit.

## D74. `Formalism.MainNotions.S.RelevantZeroGramTerms`

For $s$ and implicit $u,u'$, the set `RelevantZeroGramTerms s` consists of terms $t:s.Term(u,u')$ such that $t$ is relevant, $s.Gterm(t)=0$, and $t$ is not FeqF.

## D75. `Formalism.MainNotions.S.famNG`

For implicit $u,u'$, the set `famNG s` consists of terms $t$ such that $t$ is not an identity term, $s.Gterm(t)\neq0$, and $t$ is not generic.

## D76. `Formalism.MainNotions.S.famG`

For implicit $u,u'$, the set `famG s` consists of terms $t$ such that $t$ is not an identity term, $s.Gterm(t)\neq0$, and $t$ is generic.

## D77. `Formalism.MainNotions.S.loopP`

For a pair $p:s.Pair(u,u')$, the statement `loopP s p` says: both $s.Gterm$ values at the first and second term of $p$ are nonzero; and either $s.s0(p)\ge2$, or both terms are generic, $s.s0(p)=1$, and $p$ is not a scalar pair. The parameter $p$ is explicit.

## D78. `Formalism.MainNotions.S.scalarP`

For $p:s.Pair(u,u')$, the statement `scalarP s p` says both terms of $p$ are generic, $s.s0(p)=1$, and $p$ is a scalar pair.

## D79. `Formalism.MainNotions.S.pairsIn`

For $\Phi\subseteq s.Term(u,u')$, the set `pairsIn s Φ` consists of pairs $p:s.Pair(u,u')$ whose first and second terms both belong to $\Phi$. The parameter $\Phi$ is explicit.

## D80. `Formalism.MainNotions.S.K2`

For $s,u,u'$, the continuous linear map `K2 s u u'` is `KOf s u u'` applied to `RelevantZeroGramTerms s`. The parameters $s,u,u'$ are explicit.

## D81. `Formalism.MainNotions.S.Kgs`

For $s,u,u'$ and $w,w':\mathrm{Point}(E,R.rS+1)$, the complex number `Kgs s u u' w w'` is the sum over pairs $p$ satisfying `scalarP s p`, $s.ptOf(\mathrm{pfst}(p))=w$, and $s.ptOf(\mathrm{psnd}(p))=w'$ of

$$
s.massPair(p)\,s.cTerm(\mathrm{pfst}(p))\,\overline{s.cTerm(\mathrm{psnd}(p))}.
$$

The parameters $s,u,u',w,w'$ are explicit.

## D82. `Formalism.MainNotions.S.IdCellDiag`

For $s$ and $u:\mathrm{Word}$, the statement `IdCellDiag s u` says the sum over identity terms $t:s.Term(u,u)$ of $s.aTerm(u,u,t)$ is the identity map on $s.Cu(u)$. The parameters $s,u$ are explicit.

## D83. `Formalism.MainNotions.S.IdCellOff`

For $s,u,u'$, the statement `IdCellOff s u u'` says the sum over identity terms $t:s.Term(u,u')$ of $s.aTerm(u,u',t)$ is zero. The parameters $s,u,u'$ are explicit.

## D84. `Formalism.MainNotions.S.realifyFun`

For $m$ and $X\in M_m$, the function `realifyFun X` from triples $(i,j,b)\in\operatorname{Fin} m\times\operatorname{Fin} m\times\mathrm{Bool}$ to $\mathbb R$ returns the imaginary part of $X_{ij}$ if $b$ is true, and the real part if $b$ is false. The parameter $X$ is explicit.

## D85. `Formalism.MainNotions.S.unrealify`

For $m$ and a point $x$ in the real Euclidean space indexed by $\operatorname{Fin} m\times\operatorname{Fin} m\times\mathrm{Bool}$, the complex matrix `unrealify x` has $(i,j)$-entry whose real part is the coordinate $(i,j,\text{false})$ of $x$ and whose imaginary part is the coordinate $(i,j,\text{true})$. The parameter $x$ is explicit.

## D86. `Formalism.MainNotions.S.lieOf`

For $m$ and a set $S\subseteq M_m$, the set `lieOf S` consists of matrices $X$ such that $\exp(tX)\in S$ for every real $t$. The parameter $S$ is explicit.

## D87. `Formalism.MainNotions.S.lieE`

For $m$ and $S\subseteq M_m$, `lieE S` is the real submodule of the Euclidean space on $\operatorname{Fin} m\times\operatorname{Fin} m\times\mathrm{Bool}$ spanned by the realifications of all $X\in\mathrm{lieOf}(S)$. The parameter $S$ is explicit.

## D88. `Formalism.MainNotions.S.haarLie`

For $k,r$, a set $S\subseteq M_{k,r}$, and $\kappa:[0,\infty]$, the measure `haarLie S κ` on $M_{k,r}$ is $\kappa$ times the pushforward of Lebesgue volume under the map sending $x\in\mathrm{lieE}(S)$ to the matrix exponential of `unrealify x`. The parameters $S,\kappa$ are explicit.

## D89. `Formalism.MainNotions.S.Rset`

For $k,r$ and $\gamma\in M_{k,r}$, the set `Rset k r γ` consists of matrices $g$ such that $g\in\mathrm{Nset}(k,r)$ and $\gamma g\gamma^{-1}\in\mathrm{Nset}(k,r)$. The parameters $k,r,\gamma$ are explicit.

## D90. `Formalism.MainNotions.S.psiS`

For $D:D7$ and $z:\operatorname{Fin} N_{D.R.k,D.R.rS}\to\mathbb C$, the function `psiS D z` is the reference function `Formalism.QuantumDeterminants.psi` at parameters $D.R.k,D.R.rS,z$ and

$$
c=\frac{2D.host.ka}{D.host.g_0\,D.host.g_1}\in\mathbb C.
$$

The parameters $D,z$ are explicit.

## D91. `Formalism.MainNotions.S.ampJ`

For $k,r$, normed complex spaces $W_p,W_q$ with $W_p$ complete and $W_q$ inner-product, a measure $\nu$ on $M_{k,r}$, $c\in\mathbb R$, $\Phi:M_{k,r}\to W_p$, $\Phi':M_{k,r}\to W_q$, and $\gamma\in M_{k,r}$, the continuous linear map `ampJ ν c Φ Φ' γ : W_q → L(W_p)` is

$$
c^{-1}\int_x \bigl(y\mapsto \langle \Phi'(x),y\rangle_{W_q}\,\Phi(\gamma x)\bigr)\,d\nu(x).
$$

The parameters $\nu,c,\Phi,\Phi',\gamma$ are explicit.

## D92. `Formalism.MainNotions.S.fdegH`

For a measure $\mu_G$ on $M_{k,r}$, a representation map $\sigma$, and $w\in H$, the real number `fdegH μ_G σ w` is

$$
\frac{\|w\|^4}{\int_x \|\langle w,\sigma(x)w\rangle_{\mathbb C}\|^2\,d\mu_G(x)}.
$$

The parameters $\mu_G,\sigma,w$ are explicit.

## D93. `Formalism.MainNotions.S.eFun`

For $\mu_G,\sigma,w,g$, the complex number `eFun μ_G σ w g` is

$$
\mathrm{fdegH}(\mu_G,\sigma,w)\;\overline{\langle w,\sigma(g)w\rangle_{\mathbb C}}.
$$

The parameters $\mu_G,\sigma,w,g$ are explicit.

## D94. `Formalism.MainNotions.S.IsKFinHpk`

For $\sigma$ and $v\in H$, the statement `IsKFinHpk σ v` says there exists a finite-dimensional complex submodule $S\le H$ containing $v$ and stable under all $\sigma(g)$ for $g$ in the intersection of `Formalism.QuantumDeterminants.UH(Hpk k r)` and the unitary group on $M_{k,r}$. The parameters $\sigma,v$ are explicit.

## D95. `Formalism.MainNotions.S.IsKFin`

For $n$, $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, $\sigma$, and $v\in H$, the statement `IsKFin ε σ v` says there exists a finite-dimensional complex submodule $S\le H$ containing $v$ and satisfying `IsKStableOn ε σ S`. The parameters $\varepsilon,\sigma,v$ are explicit.

## D96. `Formalism.MainNotions.S.rdM`

For $m$, a real normed space $V$, $X\in M_m$, and $f:M_m\to V$, the function `rdM X f` sends $g$ to the derivative at $0$ of $t\mapsto f(g\exp(tX))$. The parameters $X,f$ are explicit.

## D97. `Formalism.MainNotions.S.ldM`

For $m,V,X,f$ as above, the function `ldM X f` sends $g$ to the derivative at $0$ of $t\mapsto f(\exp(tX)g)$. The parameters $X,f$ are explicit.

## D98. `Formalism.MainNotions.S.rdWord`

For $m$ and real normed $V$, this is a recursively defined operation on a list of matrices and a function $f:M_m\to V$. On the empty list it returns $f$. On $X::w$, it returns `rdM X` applied to `rdWord w f`. The list and function arguments are explicit.

## D99. `Formalism.MainNotions.S.ldWord`

For $m$ and real normed $V$, this is the analogous recursively defined operation using `ldM`. On the empty list it returns $f$, and on $X::w$ it returns `ldM X` applied to `ldWord w f`. The list and function arguments are explicit.

## D100. `Formalism.MainNotions.S.IsCutS`

For $k$, $u,u':\operatorname{Fin} k\to\mathbb R$, and $I\subseteq\mathbb R$, the statement `IsCutS u u' I` says there exist $l:\operatorname{Fin} k$ and $a,b\in\mathbb R$ such that $u_l\neq u'_l$, $a\le b$, $I=[a,b]$, $a>\min(-u_l,-u'_l)$, $b<\max(-u_l,-u'_l)$, and for every $y\in I$, both $|y+u_l|\ge2$ and $|y+u'_l|\ge2$. The parameters $u,u',I$ are explicit.

## D101. `Formalism.MainNotions.S.LocBessel`

For $k,r:\mathbb N$, `LocBessel k r` is a structure with fields in the following order.

1. $\varepsilon:\operatorname{Fin} N_{k,r}\to\mathrm{Bool}$.
2. $\lambda:\operatorname{Fin} N_{k,r}\to\mathbb R$.
3. A proof `hlam` that $\lambda$ satisfies `Formalism.QuantumDeterminants.IsHCParam`.
4. $z:\operatorname{Fin} N_{k,r}\to\mathbb C$.
5. $z':\operatorname{Fin} N_{k,r}\to\mathbb C$.
6. A proof `hz` that $z$ lies in `inWb k r` and $\mathrm{Tz}(k,r,z)>0$.
7. A proof `hz'` that $z'$ lies in `inWb k r` and $\mathrm{Tz}(k,r,z')>0$.
8. $u:\operatorname{Fin} k\to\mathbb R$.
9. $u':\operatorname{Fin} k\to\mathbb R$.
10. A type $Hs$ in the lowest universe.
11. A normed additive group structure on $Hs$.
12. A complex inner-product-space structure on $Hs$.
13. A completeness structure on $Hs$.
14. A representation map $\sigma:M_{k,r}\to L(Hs)$.
15. A proof `hσ` that `IsDSHpk k r ε λ σ`.
16. A type $Wp$ in the lowest universe.
17. A normed additive group structure on $Wp$.
18. A complex inner-product-space structure on $Wp$.
19. A finite-dimensionality structure on $Wp$.
20. A representation map $\pi:M_{k,r}\to L(Wp)$.
21. A proof `hπ` that `IsHCTypeW k r z u π`.
22. A type $Wq$ in the lowest universe.
23. A normed additive group structure on $Wq$.
24. A complex inner-product-space structure on $Wq$.
25. A finite-dimensionality structure on $Wq$.
26. A representation map $\pi':M_{k,r}\to L(Wq)$.
27. A proof `hπ'` that `IsHCTypeW k r z' u' π'`.
28. A complex number $c$.
29. A measure $\mu_W$ on $M_{k,r}$.
30. A measure $\mu_{W'}$ on $M_{k,r}$.
31. A proof `hμW` that `IsHaarOn (UWset k r z) μ_W` and $\mu_W$ has total mass $1$.
32. A proof `hμW'` that `IsHaarOn (UWset k r z') μ_{W'}` and $\mu_{W'}$ has total mass $1$.
33. An extended nonnegative real number $\kappa_N$.

The normed, inner-product, complete, and finite-dimensional fields are registered as instances.

## D102. `Formalism.MainNotions.S.LocBessel.μN`

For $k,r$ and $L:\mathrm{LocBessel}(k,r)$, the measure $L.\mu_N$ on $M_{k,r}$ is

$$
\mathrm{haarLie}\bigl(\mathrm{Nset}(k,r),L.\kappa_N\bigr).
$$

The parameter $L$ is explicit.

## D103. `Formalism.MainNotions.S.LocBessel.J`

For $k,r$, $L:\mathrm{LocBessel}(k,r)$, $F:M_{k,r}\to L(L.Wq,L.Wp)$, and $g\in M_{k,r}$, the continuous linear map $L.J(F,g):L.Wq\to L.Wp$ is

$$
\mathrm{besselJ}(k,r,L.z,L.z',L.c,L.\pi,L.\pi',L.\mu_W,L.\mu_N,L.\mu_{W'},F,g).
$$

The parameters $L,F,g$ are explicit.

## D104. `Formalism.MainNotions.S.KD`

For $D:D7$ and $u,u':D.what₂.Word$, the continuous linear map `KD D u u'` from $D.s.Cu(u')$ to $D.s.Cu(u)$ is `Kmat D.s u u'`. The parameters $D,u,u'$ are explicit.

## D105. `Formalism.MainNotions.S.ramCu`

For $D:D7$ and $u:D.what₂.Word$, the submodule `ramCu D u` of $D.s.Cu(u)$ is the preimage under the linear map $D.s\_Cu(u):D.s.Cu(u)\to (D.mem(u)).A.Mu0$ of the preimage under the inclusion $(D.mem(u)).A.Mu0\to$ the ambient column space of the ramified submodule $(D.mem(u)).A.Mram$. In symbols, it is

$$
(D.s\_Cu(u))^{-1}\bigl((D.mem(u)).A.Mram\bigr)
$$

inside $(D.mem(u)).A.Mu0$, pulled back to $D.s.Cu(u)$. The parameters $D,u$ are explicit.

## D106. `Formalism.MainNotions.S.PiU`

For $D:D7$ and $u:D.what₂.Word$, the continuous linear endomorphism `PiU D u` of $D.s.Cu(u)$ is the composition of the orthogonal projection onto `ramCu D u` with the inclusion of `ramCu D u` into $D.s.Cu(u)$. The parameters $D,u$ are explicit.

## D107. `Formalism.MainNotions.S.hsSqD`

For $D:D7$ and $u,u':D.what₂.Word$, the real number `hsSqD D u u'` is `hsNormSq` of `KD D u u'`. The parameters $D,u,u'$ are explicit.

## D108. `Formalism.MainNotions.S.hsDiagD`

For $D:D7$ and $u:D.what₂.Word$, the real number `hsDiagD D u` is `hsNormSq` of

$$
P\,(K_{u,u}-I)\,P,
$$

where $P$ is `PiU D u`, $K_{u,u}$ is `KD D u u`, and $I$ is the identity on $D.s.Cu(u)$. The parameters $D,u$ are explicit.

## D109. `Formalism.MainNotions.S.LocBessel.beta`

For $k,r$, $L:\mathrm{LocBessel}(k,r)$, $\mu_{\mathrm{sec}}:\mathbb C\to M_{k+1}$, and $F,F':M_{k,r}\to L(L.Wq,L.Wp)$, the complex number $L.\beta(\mu_{\mathrm{sec}},F,F')$ is

$$
\int_{p:(\operatorname{Fin} r\to\mathbb C)\times\mathbb C}
\mathrm{bcWeight}\bigl(k,r,\mathrm{Tz}(L.z),\mathrm{Tz}(L.z'),p\bigr)
\;\mathrm{hsInner}\bigl(L.J(F,\mathrm{bigCell}(k,r,p_1,\mu_{\mathrm{sec}}(p_2))),
L.J(F',\mathrm{bigCell}(k,r,p_1,\mu_{\mathrm{sec}}(p_2)))\bigr)\,dp.
$$

The parameters $L,\mu_{\mathrm{sec}},F,F'$ are explicit.

## D110. `Formalism.MainNotions.S.capC`

For $k,r$, a normed complex space $V$, $Y\in\mathbb C$, and $F:M_{k,r}\to V$, the function `capC Y F : M_{k,r} → V` is

$$
\mathrm{capelliH}\bigl(H_{k,r},\,Y+\tfrac{2r+k}{2},\,F\bigr).
$$

The parameters $Y,F$ are explicit.

## D111. `Formalism.MainNotions.S.capW`

For $k,r$, a normed complex space $V$, and a sign $sgn\in\mathbb R$, this is recursively defined on a list of complex numbers and a function $F:M_{k,r}\to V$. On the empty list it returns $F$. On $Y::w$, it returns the function

$$
g\mapsto sgn\cdot \mathrm{capC}(Y,\mathrm{capW}(sgn,w,F))(g).
$$

The parameter $sgn$ and the list/function arguments are explicit.

## D112. `Formalism.MainNotions.S.brkW`

For $n$, $\lambda:\operatorname{Fin} n\to\mathbb R$, and $Ys:\mathrm{List}(\mathbb R)$, the real number `brkW λ Ys` is

$$
\prod_{Y\in Ys}\left\|\prod_s(Y+\lambda_s)\right\|,
$$

where the inner product is over $s:\operatorname{Fin} n$. The parameters $\lambda,Ys$ are explicit.

## D113. `Formalism.MainNotions.S.IsCutoff`

For $\chi:\mathbb R\to\mathbb R$, the statement `IsCutoff χ` says: $\chi$ is smooth; $0\le\chi(x)\le1$ for all $x$; $\chi(x)=0$ for $x\le1/2$; and $\chi(x)=1$ for $x\ge1$. The parameter $\chi$ is explicit.

## D114. `Formalism.MainNotions.S.isCutoff_exists`

The theorem states that there exists $\chi:\mathbb R\to\mathbb R$ satisfying `IsCutoff χ`. The proof chooses $\chi(x)=\mathrm{smoothTransition}(2x-1)$. It obtains smoothness by composing the smooth transition function with the affine map $x\mapsto2x-1$; obtains $0\le\chi\le1$ from the corresponding properties of `smoothTransition`; obtains vanishing for $x\le1/2$ because then $2x-1\le0$; and obtains equality to $1$ for $x\ge1$ because then $2x-1\ge1$.

## D115. `Formalism.MainNotions.S.IsCC`

For a normed complex space $V$, $k,r$, $A\in\mathbb R$, $mm\in\mathbb N$, and $F:M_{k,r}\to V$, the statement `IsCC k r A mm F` says: $F$ is smooth on $H_{k,r}$; and for every list $w$ of matrices with length at most $mm$, if every $X\in w$ lies in `InLieHpk k r`, then there exists a real constant $C$ such that for every $g\in\mathrm{UH}(H_{k,r})$,

$$
\|\mathrm{rdWord}(w,F,g)\|
\le
C\bigl(1+\sqrt{\sum_{i,j}\|g_{ij}\|^2}\bigr)^{-A}.
$$

The parameters $k,r,A,mm,F$ are explicit.

## D116. `Formalism.MainNotions.S.IsKFinCoefH`

For $k,r$, a complete complex inner-product space $H$, complete complex inner-product spaces $W_p,W_q$, a representation map $\sigma:M_{k,r}\to L(H)$, and a function $f:M_{k,r}\to L(W_q,W_p)$, the statement `IsKFinCoefH σ f` says there exist continuous linear maps

$$
P:H\to W_p,\qquad Q:W_q\to H
$$

such that: for every $w\in W_q$, the vector $Qw$ is K-finite for $\sigma$ in the sense `IsKFinHpk σ`; for every $x\in W_p$, the adjoint $P^*x$ is K-finite for $\sigma$; and for every matrix $g$,

$$
f(g)=P\circ\sigma(g)\circ Q.
$$

The parameters $\sigma,f$ are explicit.
