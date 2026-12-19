---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/HasArcDataIff.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module reformulates the boundary arc-data property `Model.HasArcData` as the nonemptiness of a type-valued witness structure `ArcWit`, introduces supporting algebraic and complex-analytic predicates (evaluation of local sections at ring-valued points, transition relations for line-bundle generators over commutative rings, rigidified line-bundle isomorphisms, exponential evaluation and power-series summation, theta frames at a single point, restricted theta constants, and torus-fibre points), defines the complex-analytic uniformization structure `HolArc` along a formal power-series arc into an integral toroidal model, and states the proposition `ToroidalArchimedeanCondition` asserting the existence of such a holomorphic arc uniformization whenever the algebraic and complex uniformization hypotheses hold. Its sole proved theorem is `Model.hasArcData_iff`, while `ToroidalArchimedeanCondition` is a defined proposition with no proof in this module.

## Background and Notation

Throughout, morphism composition is written in standard right-to-left order as \(h\circ g\) (meaning “first \(g\), then \(h\)”). Finite index sets `Fin n` are \(0\)-indexed, i.e. \(\operatorname{Fin} n = \{0,1,\dots,n-1\}\). For a formal power series ring over \(\mathbb{C}\), we write \(\mathbb{C}\llbracket T\rrbracket\) with indeterminate \(T\), and \(\operatorname{coeff}_n(s)\in\mathbb{C}\) for the coefficient of \(T^n\) in \(s\in\mathbb{C}\llbracket T\rrbracket\). For a commutative ring \(A\), its dual-number ring is denoted \(A[\varepsilon]/(\varepsilon^2)\), with elements \(\operatorname{inl}(r_0)+\operatorname{inr}(r_1)\) (\(r_0,r_1\in A\)), \(\varepsilon=\operatorname{inr}(1)\), augmentation \(\operatorname{fst}(r_0+r_1\varepsilon)=r_0\), and dual-part projection \(\operatorname{snd}(r_0+r_1\varepsilon)=r_1\). For a commutative ring \(A\) and a morphism \(\alpha:A\to A'\) of commutative rings, we write \(\operatorname{Sp}(A)=\operatorname{Spec}(A)\) and \(\operatorname{spMap}(\alpha):\operatorname{Sp}(A')\to\operatorname{Sp}(A)\) for the induced morphism of affine schemes.

### 1. Schemes, local evaluation, derivatives, and holomorphicity

- **Presheaf restriction and pullback of units.** For a scheme \(Z\) and opens \(V\le U\subseteq Z\), we write \(\operatorname{resG}_Z(V\le U):\Gamma(Z,U)\to\Gamma(Z,V)\) for the restriction ring homomorphism, and \(\operatorname{res}(V\le U):\Gamma(Z,U)^\times\to\Gamma(Z,V)^\times\) for its restriction to unit groups. For a morphism \(\psi:Z'\to Z\), we write \(\operatorname{pullU}(\psi,U):\Gamma(Z,U)^\times\to\Gamma(Z',\psi^{-1}(U))^\times\) for the pullback homomorphism on units.
- **Constant sections.** For a morphism \(\psi:Z\to\operatorname{Sp}(A)\), an open \(U\subseteq Z\), and \(a\in A\), \(\operatorname{constFn}(\psi,U,a)\in\Gamma(Z,U)\) is the image of \(a\) under the canonical map \(A\cong\Gamma(\operatorname{Sp}(A),\top)\xrightarrow{\psi^*}\Gamma(Z,\top)\to\Gamma(Z,U)\). Similarly, \(\operatorname{scal}(\psi,a)=\operatorname{constFn}(\psi,\top,a)\in\Gamma(Z,\top)\).
- **Local evaluation at field- and \(\mathbb{C}\)-valued points.** For a field \(F\), a morphism \(x:\operatorname{Sp}(F)\to Z\), an open \(U\subseteq Z\), and \(s\in\Gamma(Z,U)\), the total evaluation \(\operatorname{val}_F(x,U,s)\in F\) equals the image of \(s\) under \(\Gamma(Z,U)\to\Gamma(\operatorname{Sp}(F),\top)\cong F\) when \(\top\le x^{-1}(U)\) (i.e. the image of \(x\) lies in \(U\)), and equals \(0\) otherwise. When \(F=\mathbb{C}\), the same function is written \(\operatorname{val}_{\mathbb{C}}(x,U,s)\in\mathbb{C}\).
- **Projective, quasi-projective, and normal schemes.** Writing \(\mathbb{P}^N_A=\operatorname{Proj}(A[t_0,\dots,t_N])\), a morphism \(\psi:Z\to\operatorname{Sp}(A)\) is projective (`IsProjOver`) if it factors as a closed immersion \(Z\hookrightarrow\mathbb{P}^N_A\) followed by the structure map, and quasi-projective (`IsQProjOver`) if it factors as a quasi-compact immersion into \(\mathbb{P}^N_A\). A scheme \(Z\) is normal (`IsNormalScheme`) if every stalk \(\mathcal{O}_{Z,z}\) is an integrally closed domain.
- **Holomorphic maps to schemes.** For a complex normed space \(V\) and a subset \(B_0\subseteq V\), a map \(\eta:V\to\operatorname{Hom}(\operatorname{Sp}(\mathbb{C}),Z)\) satisfies `IsHolTo B₀ η` if for every open \(U\subseteq Z\) and every \(s\in\Gamma(Z,U)\), the locus \(\{b\in B_0:\top\le \eta(b)^{-1}(U)\}\) is open in \(V\) and \(b\mapsto\operatorname{val}_{\mathbb{C}}(\eta(b),U,s)\) is complex-differentiable (`DifferentiableOn ℂ`) on that locus.
- **Infinitesimal tangent vectors and derivatives.** For a commutative ring \(A\), let \(\operatorname{epsR}(A)\) be the object \(\operatorname{Sp}(A[\varepsilon]/(\varepsilon^2))\to\operatorname{Sp}(A)\) induced by \(a\mapsto\operatorname{inl}(a)\). For a morphism \(\eta:\mathbb{C}^g\to\operatorname{Hom}(\operatorname{Sp}(\mathbb{C}),Z)\), a vector \(z_0\in\mathbb{C}^g\), and a morphism \(v:\operatorname{Sp}(\mathbb{C}[\varepsilon]/(\varepsilon^2))\to Z\), the predicate `IsDerivAt0 η z₀ v` states that:
  1. pulling \(v\) back along \(\operatorname{fst}:\mathbb{C}[\varepsilon]/(\varepsilon^2)\to\mathbb{C}\) gives \(\eta(0)\);
  2. for every open \(U\subseteq Z\) with \(\top\le v^{-1}(U)\) and every \(s\in\Gamma(Z,U)\), the dual part \(\operatorname{snd}\) of the image of \(s\) in \(\mathbb{C}[\varepsilon]/(\varepsilon^2)\) under \(v^*\) equals the Fréchet derivative \((D(\operatorname{val}_{\mathbb{C}}(\eta(\cdot),U,s)))_0(z_0)\).
- **Eigen-multiplicities on Lie algebras.** For a field \(k_0\), a point \(x:\operatorname{Sp}(k_0)\to S_0\), a group object \(G\to S_0\), a ring action `act` of a commutative ring \(O_0\) on \(G\), and a ring homomorphism \(\tau_0:O_0\to k_0\), let \(\operatorname{epsPt}(x)\) be \(\operatorname{Sp}(k_0[\varepsilon]/(\varepsilon^2))\to\operatorname{Sp}(k_0)\xrightarrow{x}S_0\), and for \(a\in k_0\) let \(\operatorname{epsScale}(a)\) be the endomorphism \(r_0+r_1\varepsilon\mapsto r_0+(ar_1)\varepsilon\). A morphism \(v:\operatorname{epsPt}(x)\to G\) is a \(\tau_0\)-eigenvector (`IsLieEigen`) if its reduction modulo \(\varepsilon\) is the identity section over \(x\) and \(\operatorname{act}(a)\circ v = v\circ\operatorname{spMap}(\operatorname{epsScale}(\tau_0(a)))\) for all \(a\in O_0\). The predicate `LieMult act x τ₀ n` says that the \(\tau_0\)-eigenspace admits a basis \(v_0,\dots,v_{n-1}\) in the sense that every \(\tau_0\)-eigenvector is uniquely a product \(\prod_{r=0}^{n-1}(v_r\circ\operatorname{spMap}(\operatorname{epsScale}(c_r)))\) for \((c_0,\dots,c_{n-1})\in k_0^n\).

### 2. Line bundles, generators, rigidifications, and cubical structures

- **Line-bundle presentations (`LB`).** A line bundle \(L\) on a scheme \(Z\) consists of an index type \(L.\iota\), an open family \(L.U:L.\iota\to\operatorname{Opens}(Z)\), and transition units \(L.g(i,j)\in\Gamma(Z,L.U(i)\cap L.U(j))^\times\). It satisfies `L.IsLB` if \(\bigcup_i L.U(i)=Z\), \(L.g(i,i)=1\), and the cocycle identity \(L.g(i,j)\cdot L.g(j,k)=L.g(i,k)\) holds on triple overlaps.
- **Generators and sections.** A generator `t : LB.Gen L` assigns a unit \(t.s(i)\in\Gamma(Z,L.U(i))^\times\) to each \(i\in L.\iota\); it is coherent (`t.IsGen`) if \(t.s(i)=L.g(i,j)\cdot t.s(j)\) on \(L.U(i)\cap L.U(j)\). A global section `s : LB.Sec L` assigns \(s.f(i)\in\Gamma(Z,L.U(i))\) satisfying \(s.f(i)=L.g(i,j)\cdot s.f(j)\) on overlaps. For an open \(V\subseteq Z\), `secOn L V` is the set of families \(s\in\prod_i\Gamma(Z,V\cap L.U(i))\) satisfying the same cocycle compatibility on \(V\cap L.U(i)\cap L.U(j)\).
- **Quotients and isomorphisms.** For line bundles \(M,L\) on \(Z\), `LB.div M L` has index type \(M.\iota\times L.\iota\), opens \(M.U(i_1)\cap L.U(i_2)\), and transition units \(M.g(i_1,j_1)\cdot L.g(i_2,j_2)^{-1}\). An isomorphism datum is `LB.Iso L M := LB.Gen (LB.div M L)`, and `LBIso L M` states that there exists \(w:\operatorname{LB.Iso}(L,M)\) with `w.IsGen`. For \(w:\operatorname{LB.Iso}(A_1,B_1)\), \(a_1:\operatorname{LB.Gen}(A_1)\), and \(b_1:\operatorname{LB.Gen}(B_1)\), the predicate `LB.Gen.Maps w a₁ b₁` states that for every \((i_B,i_A)\in B_1.\iota\times A_1.\iota\), on \(B_1.U(i_B)\cap A_1.U(i_A)\) one has \(b_1.s(i_B)=w.s(i_B,i_A)\cdot a_1.s(i_A)\).
- **Linear combinations and pullbacks.** For a finite type \(K\), morphisms \(\psi:K\to\operatorname{Hom}(Z',Z)\), and weights \(\delta:K\to\mathbb{Z}\), the weighted chart for \(j:K\to L.\iota\) is
  \[\operatorname{wchart}_L(\psi,j)=\bigcap_{k\in K}\psi_k^{-1}(L.U(j_k))\subseteq Z'.\]
  The line bundle `LB.LinComb L ψ δ` on \(Z'\) has index type \(K\to L.\iota\), opens \(\operatorname{wchart}_L(\psi,j)\), and transition units \(\prod_{k\in K}\psi_k^*(L.g(j_k,j'_k))^{\delta_k}\). Its pullback along a single morphism \(\psi_0:Z'\to Z\) is `L.pull ψ₀ := LB.LinComb L (fun _ : PUnit => ψ₀) (fun _ => 1)`. One has induced operations `pullGen` (pulling a generator back along \(Z''\to Z'\)), `mulGen` (concatenating index sets \(K\sqcup K'\)), `invGen` (inverting units and negating weights), `oneGen` (empty index set, unit \(1\)), and `linCombIso` (inducing `LB.Iso (LinComb L ψ δ) (LinComb M ψ δ)` from `w : LB.Iso L M` by taking the \(\delta_k\)-weighted product of pullbacks of `w.s`). A tuple \(j:K\to L.\iota\) is coherent for \(\psi\) (`LB.Coh L ψ j`) if \(\psi_{k_1}=\psi_{k_2}\implies j_{k_1}=j_{k_2}\). Two generators \(t,t'\) satisfy `LB.Gen.Corr L ψ δ ψ' δ' t t'` if for all coherent \(j,j'\) with \(\psi_k=\psi'_{k'}\implies j_k=j'_{k'}\), the restrictions of \(t.s(j)\) and \(t'.s(j')\) agree on \(\operatorname{wchart}_L(\psi,j)\cap\operatorname{wchart}_L(\psi',j')\).
- **Group operations and rigidified bundles.** For a commutative group object \(G\to S_0\) (in the Cartesian monoidal category `Over S₀`), write `padd`, `pzero`, `psum` for addition, zero, and subset sums; `G2 = G⊗G`, `G3 = G⊗G⊗G`, `G4 = G⊗G⊗G⊗G` with coordinate projections `x2`, `x3`, `x4`; and `eSec G : S₀ → G.left` for the identity section. A morphism \(\varphi:G'.\mathrm{left}\to G.\mathrm{left}\) over \(\psi_0:S'\to S_0\) is a group pullback (`IsGrpPullback G' G ψ₀ φ`) if the square commutes as a pullback in schemes and \(\varphi\) respects the group law on all \(S'\)-points.
- **Rigidifications and cubical structures.** A rigidified line bundle `RigLB G` consists of a line bundle \(L\) on \(G.\mathrm{left}\) (`L.IsLB`) together with a coherent generator `rig : LB.Gen (L.pull (eSec G))`. For morphisms \(x_0,\dots,x_{n-1}:T_0\to G\), the cube bundle `cubeLB G x L` is `LB.LinComb L` indexed by subsets \(I\subseteq\{0,\dots,n-1\}\), with maps \(\sum_{r\in I}x_r\) and signs \((-1)^{n-|I|}\). For \(n=2\) and \(x=\operatorname{x2}(G)\) this is `abelian₂ G L`; for \(n=3\) and \(x=\operatorname{x3}(G)\) this is `Theta G L` (with index set `thK`, maps `thφ`, weights `thε`). A cubical structure `CubicalStr G L` is a coherent generator `t : LB.Gen (Theta G L.L)` that is trivial on the three coordinate faces, symmetric under swapping the first two and last two coordinates, and satisfies the 4-variable cubical cocycle identity. A `CubeMap G' G` consists of `F : G'.left → G.left`, `F3 : (G3 G').left → (G3 G).left`, and `e : S' → S₀` commuting with `eSec` and all 3-variable subset sums. It induces `rigPullOf F e he L r` (and `m.rigPull L r`) on rigidifications and `m.thetaPull L t` on `Theta`. A `CubeMap` respects cubical structures (`m.IsPullCubical c' c`) if there is a coherent `w : LB.Iso L'.L (L.L.pull m.F)` mapping `L'.rig` to `m.rigPull L.L L.rig` and `c'.t` to `m.thetaPull L.L c.t`. A `RigLB G` is symmetric (`IsSymmetric`) if there is a coherent isomorphism between `L.L` and its pullback along inversion preserving `L.rig`.

### 3. Semiabelian schemes, abelian schemes, split extensions, and polarizations

- **Split tori and characters.** For a scheme \(S_0\) and an abelian group \(X_0\), `splitTorus S₀ X₀` is the base change to \(S_0\) of \(\operatorname{Spec}(\mathbb{Z}[X_0])\). For each \(\chi\in X_0\), `charUnit S₀ X₀ χ` is the global unit on `splitTorus S₀ X₀` corresponding to the basis element \([\chi]\in\mathbb{Z}[X_0]^\times\).
- **Abelian and semiabelian schemes.** A group object \(A\to S_0\) is an abelian scheme (`IsAbelianScheme A`) if it is commutative, smooth, proper, and geometrically connected over \(S_0\). A group object \(G\to S_0\) is a semiabelian scheme (`IsSemiAbelian G`) if it is commutative, smooth, separated, quasi-compact, and geometrically connected over \(S_0\), and every geometric fibre over an algebraically closed field \(\Omega\) sits in a short exact sequence (`TorusExtension`) \(1\to T_\Omega\to G_\Omega\to B_\Omega\to 1\) with \(T_\Omega\) a split torus of finite free rank and \(B_\Omega\) an abelian scheme. The abelian locus `abLocus G ⊆ S₀` is the set of points \(s\in S_0\) such that every geometric fibre over an algebraically closed field containing \(s\) is proper.
- **Ring actions and Rosati adjointness.** For a commutative group object \(A\to S_0\) and a commutative ring \(O_0\), `OAct O₀ A` assigns group endomorphisms \(\operatorname{act}(a)\) preserving \(1\), multiplication (\(\operatorname{act}(ab)=\operatorname{act}(b)\circ\operatorname{act}(a)\)), and addition; `RingAct A O₀` is the same with opposite multiplication convention (\(\operatorname{act}(ab)=\operatorname{act}(a)\circ\operatorname{act}(b)\)), and the two convert via `toRingAct` and `ofRingAct`. Given a `StarRing` structure on \(O_0\) and a line bundle \(L\) on \(A.\mathrm{left}\), `RosatiAdj A L f g` asserts Zariski-locally on \(S_0\) the existence of a coherent generator of the 6-term line bundle \(\operatorname{LinComb} L\) with maps \((f(x)+y,f(x),y,x+g(y),x,g(y))\) and weights \((1,-1,-1,-1,1,1)\).
- **Polarized abelian schemes (`PolAV`).** A `PolAV S₀` consists of an abelian scheme \(A\to S_0\) of relative dimension \(g_A\) (`SmoothOfRelativeDimension`) equipped with a rigidified, Zariski-locally symmetric, relatively ample (`RelAmple`), and kernel-trivial (`KTriv`) line bundle \(L\) (`L.IsLB`), where `KTriv` states that every \(R_0\)-point \(x\) for which the translation difference \(t_x^*L\otimes L^{-1}\) is Zariski-locally trivial on \(\operatorname{Spec}(R_0)\) must be the zero section. A `PolAV.OAct O₀ P` is a `RingAct P.A O₀` such that `act(a)` and `act(star a)` are Rosati-adjoint for all \(a\in O_0\).
- **Split extensions and Weil pairing.** A `SplitExt S₀` consists of an abelian scheme \(B\to S_0\), a finite free abelian group \(X_0\), and rigidified line bundles \(O(\chi)\) on \(B\) with coherent isomorphisms \(O(\chi')\cong O(\chi+\chi')\otimes O(\chi)^{-1}\), \(O(0)\) trivial, and each `abelian₂ B (O χ).L` trivial. A group object \(G\to S_0\) is a split extension of type \(E_0\) (`E₀.IsGt G`) if it carries a `GtDatum`: a flat, surjective, affine homomorphism \(q:G\to B\) with kernel \(i:\operatorname{splitTorus}(S_0,X_0)\to G\), together with trivializing torus coordinates on the charts \(\bigcap_k O(\beta_k).U(j_k)\) (for a fixed \(\mathbb{Z}\)-basis \(\{\beta_k\}\) of \(X_0\)) transforming by the transition functions of \(O(\beta_k)\), equivariant for the torus action via `charUnit`, and normalized by \(O(\beta_k).\mathrm{rig}\) along the identity section. For a line bundle \(L\) on \(A.\mathrm{left}\), `LPow A L k T₀` denotes `LB.LinComb L` pulled back along \(T_0\otimes A\to A\) with weight \(k\in\mathbb{Z}\). A theta-group lift `ThetaGrp A L k T₀` consists of a point `pt : T₀ → A` and a coherent generator `φ` of the translation-difference bundle \(L^k\otimes t_{\mathrm{pt}}^*L^{-k}\) (weights \((k,-k)\) on \((y,\mathrm{pt}\cdot y)\), with no commutativity assumption on `A`), acting on sections of `LPow A L k T₀` by `IsActOf`. The predicate `WeilIs A L k x y c₀` says that Zariski-locally on \(T_0\), lifts \(\theta_x,\theta_y\) exist and any pair of lifts commutes up to the scalar unit \(c_0\in\Gamma(T_0,\top)^\times\).

### 4. Degeneration data, thickenings, Grothendieck points, and formal expansions

- **Generic-fibre base changes.** For an integral domain \(R\) with fraction field \(K=\operatorname{Frac}(R)\), let \(j_K:\operatorname{Sp}(K)\to\operatorname{Sp}(R)\) be the canonical map and `TK R` the corresponding object of `Over (Sp R)`. For a field \(F\) with a \(K\)-algebra structure, let \(j_{FK}:\operatorname{Sp}(F)\to\operatorname{Sp}(K)\) be the induced map, \(\operatorname{TF}(F)=\operatorname{Over.mk}(j_K\circ j_{FK})\), and \(\operatorname{TFK}(F)=\operatorname{Over.mk}(j_{FK})\).
- **Pre-degeneration and degeneration data (`DegPre`, `DegData`).** A `DegPre R` consists of a polarized abelian scheme \(P:\operatorname{PolAV}(\operatorname{Sp}(R))\) with chosen rigidification `rig`, cubical structure `cub`, and global symmetry generator `sym` normalized at `eSec P.A`; a finite free abelian group \(X_0\) with a group homomorphism \(c:X_0\to\operatorname{Hom}(\operatorname{Sp}(R),P.A)\); and for each \(\chi\in X_0\) a coherent generator `psi χ` of `LB.LinComb P.L` along `xK χ := ptK (c χ)` with weight \(-1\). Writing `rigK` for the pullback of `rig` to `TK R`, one defines:
  - \(\tau(a,b) = \psi(a+b)\cdot\psi(a)^{-1}\cdot\psi(b)^{-1}\cdot\mathrm{rigK}^{-1}\), and \(\iota(y,\chi)=\tau(y,\chi)\);
  - `PsiEven`: \(\psi(-\chi)\cdot x_K(\chi)^*\mathrm{sym}\sim\psi(\chi)\) for all \(\chi\);
  - `TauBimult`: bimultiplicativity of \(\tau\) with respect to `cub.t`;
  - `PsiIn χ J`: for every chart index \(j\in D_0.P.L.\iota\) and every affine open \(V\subseteq c(\chi)^{-1}(D_0.P.L.U(j))\) in \(\operatorname{Sp}(R)\), the restriction of `psi χ` to \(j_K^{-1}(V)\) equals the pullback along \(j_K\) of some section \(r\in J\cdot\Gamma(\operatorname{Sp}(R),V)\) (the ideal of \(\Gamma(\operatorname{Sp}(R),V)\) generated by the image of \(J\) under `toOpen V : R → Γ(Sp R, V)`).
  A `DegData R I` for an ideal \(I\subseteq R\) adds `PsiEven`, `TauBimult`, `PsiIn χ I` for all \(\chi\neq 0\), and finiteness of \(\{\chi:\neg\operatorname{PsiIn}(\chi,I^n)\}\) for all \(n\in\mathbb{N}\). For a `StarRing` \(O_0\) acting on \(D_0.X\), an action `D₀.OAct O₀` consists of a `PolAV.OAct O₀ D₀.P` (`onB`) satisfying \(c(a\cdot y)=\operatorname{onB.act}(a)\circ c(y)\) and compatibility (`TauBal`) between \(\tau(a\cdot y,y')\) and \(\tau(y,a^*\cdot y')\) via Rosati-adjointness generators.
- **Grothendieck points (`GtPtF`, `GtPt`, `QkPt`).** For a `DegPre` \(D_0\) and a \(K\)-algebra field \(F\), put \(c_F(\chi)=D_0.c(\chi)\circ\operatorname{toUnit}\), \(\operatorname{zeroF}=\eta\circ\operatorname{toUnit}\), `gtε := (-1, 1, 1, -1)` on \(\operatorname{Fin} 4\), and
  \[\operatorname{gt}\varphi(b,\chi)=\bigl(c_F(\chi)+b,\; c_F(\chi),\; b,\; 0\bigr):\operatorname{Fin} 4\to\operatorname{Hom}(\operatorname{Sp}(F),D_0.P.A.\mathrm{left}).\]
  A point `g : GtPtF D₀ F` consists of `b : TF F → D₀.P.A` and coherent generators `g.s χ` of `LB.LinComb D₀.P.L (gtφ b χ) gtε` such that `g.s 0` is correlated to `oneGen` and `g.s` is multiplicative in \(\chi\) via the pullback of `D₀.cub.t`. Its analogue over any object \(T_0\in\operatorname{Over}(\operatorname{Sp}(R))\) is `GtPt D₀ T₀`, with maps `cT`, `zeroT`, and `gtφT`. One defines:
  - `g.IsZero`: `g.b = zeroF` and every `g.s χ` is correlated to `oneGen`;
  - `IsAdd g g' g''`: `g''.b = g.b + g'.b` and `g''.s χ` times the cubical factor at \((c_F(\chi),g.b,g'.b)\) is correlated to `g.s χ · g'.s χ`;
  - `IsNsmul k g h`: there is a chain \(g_0,\dots,g_k\) with \(g_0\) zero, `IsAdd g_r g g_{r+1}`, and \(g_k=h\);
  - `IsIota y g`: `g.b = cF y` and `g.s χ` is correlated to the pullback of `D₀.io y χ` along `jFK`.
  A quotient \(k\)-torsion point `p : QkPt D₀ F k` consists of \(y\in D_0.X\) and `g : GtPtF D₀ F` admitting \(h\) with `IsNsmul k g h` and `IsIota y h`. Two points \(p,p'\) are equivalent (`QkPt.Equiv`) if there exist \(z\in D_0.X\) and \(h\) with `p'.y = p.y + k•z`, `IsIota z h`, and `IsAdd p.g h p'.g`. One also defines:
  - `GtAct oa a g g'`: \(g'.b = \operatorname{oa.onB.act}(a)\circ g.b\) and for every coherent generator \(u\) of the Rosati-adjointness 6-term line bundle for \((\operatorname{act}(a^*),\operatorname{act}(a))\) whose pullback along the zero section \((0,0):\mathbf{1}\to D_0.P.A\otimes D_0.P.A\) (`Out.zero2`) is correlated (`LB.Gen.Corr`) to `oneGen`, for every \(\chi\in D_0.X\) the product of `g.s (star a • χ)` with the pullback of \(u\) along \((c_F(\chi),g.b)\) is correlated to `g'.s χ`;
  - `QkAdd p p' p''` and `QkAct oa a p p'`: addition and \(O_0\)-action up to `QkPt.Equiv`;
  - `QkExt f₀ p p'`: base change along a \(K\)-algebra map \(f_0:F\to F'\), requiring `p'.y = p.y`, \(p'.g.b.\mathrm{left}=p.g.b.\mathrm{left}\circ\operatorname{spMap}(f_0)\), and correlation between `p'.g.s χ` and the pullback of `p.g.s χ`.
- **Generator relation over a field (`GenRel`).** For a field \(F\), morphisms \(pt,pt_0:K\to\operatorname{Hom}(\operatorname{Sp}(F),B)\) (resp. \(B_0\)), a morphism \(\varphi:B\to B_0\), `w : LB.Iso M (M₀.pull φ)`, equal weights \(\delta:K\to\mathbb{Z}\), generators \(t,t_0\), and a scalar \(\alpha\in F\), `GenRel w t t₀ α` holds if \(\varphi\circ pt_k=pt_{0,k}\) for all \(k\in K\) and, for all \(j:K\to M.\iota\), \(j_0:K\to M_0.\iota\) with each \(pt_k\) landing in `LB.div (M₀.pull φ) M` at \((j_{0,k},j_k)\),
  \[\operatorname{val}_F(\operatorname{id}_{\operatorname{Sp}(F)},t.s(j))=\alpha\cdot\Bigl(\prod_{k\in K}\operatorname{val}_F\bigl(pt_k,w.s(j_{0,k},j_k)\bigr)^{-\delta_k}\Bigr)\cdot\operatorname{val}_F(\operatorname{id}_{\operatorname{Sp}(F)},t_0.s(j_0)).\]
- **Thickenings and Mumford–Faltings–Chai uniformizations (`UnifPre`, `Unif`).** For an ideal \(I\subseteq R\) and \(n\in\mathbb{N}\), let `thick R I n` be \(\operatorname{Sp}(R/I^{n+1})\to\operatorname{Sp}(R)\), `thickObj R I n G` the base change of \(G\to\operatorname{Sp}(R)\), `thickMap R I n G` the transition morphism from level \(n\) to \(n+1\), and `fstG I n G` the projection from `thickObj R I n G` to \(G\). For a `DegPre` \(D_0\), `Oφ p χ` denotes \((p+c(\chi),c(\chi),p,0)\) with weights `Oinvε := (-1, 1, 1, -1)`. A `GtCoord I D₀ n G` packages a flat, surjective, affine homomorphism `q` from `thickObj R I n G` to `thickObj R I n D₀.P.A` (write `pG` for its composite to `D₀.P.A`), kernel inclusion `i` of the split torus with character group `D₀.X`, and coherent multiplicative, unit-normalized, torus-equivariant generators `t χ` of `LB.LinComb D₀.P.L (Oφ pG χ) Oinvε`.
  A `UnifPre I D_data A_pol G` packages: smoothness and separatedness of \(G\); a group isomorphism `gen` between \(G\times_{\operatorname{Sp}(R)}\operatorname{Sp}(K)\) and \(A_{\mathrm{pol}}.A\); a rigidified, cubical, symmetric line bundle `LG` on \(G\) whose pullback agrees with \(A_{\mathrm{pol}}.L\) over \(K\); a compatible system `gt n : GtCoord I D_data.toPre n G`; and compatible coherent isomorphisms `w n` between the pullbacks of `LG.L` and `D_data.toPre.P.L` respecting rigidifications, symmetry, and cubical structures.
- **Formal Fourier expansions and torsion maps (`ExpandsAt`, `Unif`, `QkToAkU`).** Set `H0 L k := LB.Sec (LB.LinComb L (fun _ : Fin 1 => id) (fun _ => k))`, `famφB D₀ α := (id, id + c(α), c(α), 0)`, `famε k := (k-1, 1, -1, 1)`, and `SecB k α := LB.Sec (LB.LinComb D₀.P.L (famφB α) (famε k))`. Given \(\sigma:\operatorname{H0}(U.\mathrm{LG}.L,k)\) and a family `fam : ∀ α, SecB k α`, the predicate `U.ExpandsAt n k σ fam` states that there is a finite subset \(S_0\subseteq D_0.X\) outside which `fam α` vanishes after pulling back along `(U.gt n).pG`, and on all coherent overlaps inside \(S_0\) the \(k\)-th power of `(U.w n).s` times the pullback of \(\sigma\) equals \(\sum_{\alpha\in S_0}\mathrm{pG}^*(\mathrm{fam}\,\alpha)\cdot((U.\mathrm{gt}\,n).t\,\alpha)\). A `Unif` extends `UnifPre` by requiring that for every \(k\ge 1\) the induced expansion relation `Expands k` gives a bijection (`ExpBij k`) between sections of `U.LG.L^k` over \(K\) and formal families `Fam D₀ K k` satisfying the theta functional equation `FamFE`, where:
  - `Expands k s F_fam` asserts the existence of a nonzero denominator-clearing scalar \(r\in R\) (\(r\neq 0\)), an integral section \(\sigma:\operatorname{H0}(U.\mathrm{LG}.L,k)\), and an integral family `f : ∀ α : D₀.X, SecB k α` such that \(r\) times \(s\) equals the pullback of \(\sigma\) (`SecScal`), \(r\) times each `F_fam.s α` equals the pullback of `f α` (`SecScal`), and `U.ExpandsAt n k σ f` holds for every \(n\in\mathbb{N}\);
  - `FamFE k s` asserts that for all \(\mu,\alpha\in D_0.X\) and every coherent generator \(u\) of the difference bundle comparing `famφ (α + k•μ)` with `famφ α ∘ trF μ` (with opposite weights `(famε k, -famε k)`) whose pullback along the zero section `zF` is correlated to `famMult k μ α` (the pullback to \(F\) of \(\psi(\mu)^k\cdot\tau(\mu,\alpha)\cdot\mathrm{rigK}^k\)), the section `s (α + k•μ)` agrees with the pullback of `s α` along translation `trF μ` multiplied by \(u\) on all coherent overlaps (`SecRel`). Over a \(K\)-algebra field \(F\), `ExpandsF` lifts this expansion by linear combination with coefficients in \(F\) and an isomorphism `w : LB.Iso (A.L.pull gen) (LG.L.pull fst)`. A `UnifPre` is `OLinear` if `gen`, `gt.q`, and `gt.i` commute with the \(O_0\)-actions (with `star a • χ` on the torus character group). Finally, `QkToAkU U F k p x` states that for every coherent isomorphism `w` between `A.L.pull gen` and `LG.L.pull fst`, \(x:\operatorname{TFK}(F)\to A.A\) is \(k\)-torsion and every theta-group lift \(\theta\) of \(x\) admits a coherent generator \(\lambda_0\) inducing `PhiRel` (the theta-group action on `Fam D₀ F k` corresponding to `p`) via `ExpandsF`.

### 5. CM host data, PEL moduli, integral models, and analytic uniformizations

- **CM host data (`Host`).** For a CM number field \(E\) with maximal real subfield \(E^+\), a `Host E` consists of a prime \(d\equiv 7\pmod{16}\), elements \(\rho_E,w_H\in\mathcal{O}_E\) with \(\rho_E^2=-d\) and \(2w_H=1+\rho_E\), a ring automorphism \(\operatorname{bar}:\mathcal{O}_E\xrightarrow{\sim}\mathcal{O}_E\) inducing complex conjugation on \(E\) (giving a `StarRing` instance `H.starRing`), unramifiedness of \(\mathcal{O}_E/\mathcal{O}_{E^+}\), and a chosen complex square root \(\rho_0\in\mathbb{C}\) with \(\rho_0^2=-d\).
- **PEL datum (`Datum H`).** Consists of a finite projective \(\mathcal{O}_E\)-module \(\Lambda_D\), an alternating unimodular \(\mathbb{Z}\)-bilinear pairing \(E_D:\Lambda_D\times\Lambda_D\to\mathbb{Z}\) satisfying \(E_D(a\cdot x,y)=E_D(x,\operatorname{bar}(a)\cdot y)\), natural numbers \(p,q\) with \(\operatorname{finrank}_{\mathcal{O}_E}(\Lambda_D)=p+q\), and a positive-polarization complex structure \(J\) on \(\mathbb{R}\otimes_{\mathbb{Z}}\Lambda_D\) whose trace conditions match signature \((p,q)\) on the embeddings \(\tau:E\hookrightarrow\mathbb{C}\) sending \(\rho_E\mapsto\rho_0\).
- **Level structure (`Level H`).** Consists of an odd integer \(M\ge 3\), an ideal \(\mathfrak{M}_b\subseteq\mathcal{O}_E\) generated by elements in \(\mathfrak{M}_b\cap\mathbb{Z}[w_H]\) such that \(\mathfrak{M}_b\cdot\operatorname{bar}(\mathfrak{M}_b)=(M)\) and \(\mathfrak{M}_b+\operatorname{bar}(\mathfrak{M}_b)=\mathcal{O}_E\), and an integer \(A\ge 1\). Put \(M'=\operatorname{lcm}(M,A)\).
- **Roots of unity and reflex field.** Define \(\zeta_n=\exp(2\pi i/n)\in\mathbb{C}\) (`zeta n`) and \(K_A(l)=\mathbb{Q}(\rho_0,\zeta_{l.A})\subseteq\mathbb{C}\) (`KA l`), carrying the canonical base datum `baseKA l` with distinguished elements \(\rho=\rho_0\) and \(\zeta=\zeta_{l.A}\).
- **PEL objects and moduli (`SAB`, `Moduli`, `Coeff`, `Model`).** A `SAB H S₀` is a semiabelian scheme \(G\to S_0\) with an \(\mathcal{O}_E\)-action (`OAct`), a rigidified cubical symmetric line bundle `PP` for which \(\operatorname{bar}(a)\) is the adjoint of \(a\) and `PP.L` is primitive for \(w_H\). A `SABMap t' t f₀` is a `CubeMap` between `t'.G` and `t.G` whose underlying map `m.φ := m.cm.F` is a group pullback over `f₀`, commutes with the \(\mathcal{O}_E\)-action, and respects cubical structures (`IsPullCubical`). An `Obj D l b_base s₀` is a proper `SAB H S₀` with relatively ample and kernel-trivial `PP.L`, level maps \(\eta,\eta_A:D.\mathrm{La}\to\operatorname{Hom}(S_0,t.G)\) killing \(\mathfrak{M}_b\cdot D.\mathrm{La}\) and \(l.A\cdot D.\mathrm{La}\) respectively, satisfying the determinant condition and admitting compatible Tate-isomorphism identifications of torsion points and Weil pairings at all geometric points. A `Moduli D l` is a smooth quasi-projective scheme \(X^\circ\to\operatorname{Sp}(K_A(l))\) of relative dimension \(\frac{1}{2}[E:\mathbb{Q}]pq\) with a universal object `univ` representing `Obj` on reduced schemes and unramified on dual-number points. A coefficient datum `Coeff l` is a finite extension \(F_c\subseteq\mathbb{C}\) containing \(K_A(l)\) (inclusion `c.le`), \(\zeta_{l.M'}\), and all images \(\tau(E)\) for embeddings \(\tau:E\hookrightarrow\mathbb{C}\). Write \(X^\circ_F=X^\circ\times_{\operatorname{Sp}(K_A(l))}\operatorname{Sp}(F_c)\) (`Moduli.XF c`). For a commutative ring \(O\) and \(\beta:O\to F_c\), a `Model Xo c β` consists of a normal, flat, projective scheme \(Y.X\to\operatorname{Sp}(O)\), a dense open immersion \(Y.j_Q:X^\circ_F\hookrightarrow Y.X\times_{\operatorname{Sp}(O)}\operatorname{Sp}(F_c)\) over \(\operatorname{Sp}(F_c)\) (write \(Y.j:X^\circ_F\to Y.X\) for its composite with the first projection), a `SAB H Y.X` denoted `Y.t`, an object `Y.oF` over \(X^\circ_F\) mapping to `Xo.univ` via `Y.m0` and to `Y.t` via `Y.m : SABMap Y.oF.t Y.t Y.j`, such that the preimage of `abLocus Y.t.G` in \(Y.X\times_{\operatorname{Sp}(O)}\operatorname{Sp}(F_c)\) equals the range of `Y.jQ`.
- **PEL uniformizations (`PELUnif`).** For an ideal \(I\subseteq R\) and `t : SAB H (Sp R)`, a `PELUnif I t` consists of `D_deg : Out.DegData R I`, an \(\mathcal{O}_E\)-module structure on `D_deg.toPre.X`, an action `oD` of \(\mathcal{O}_E\) (with `H.starRing`), a polarized abelian scheme `A_pol : PolAV (Sp (Frac R))` with action `oA`, a uniformization `U : Out.Unif I D_deg A_pol t.G` with `U.LG = t.PP`, `OLinear` compatibility of the \(\mathcal{O}_E\)-actions, and `TraceFormTwistIso D_deg.toPre oD H.w0` (existence of a coherent rigidified generator identifying \(\tau(y,w_H\cdot y)\) with \(\psi(y)\cdot\mathrm{rigK}\)). One defines `P.ToA F k p x := Out.QkToAkU P.U.toUnifPre F k p x`. Also, `PsiUnitOn D₀ χ U_set` asserts that on every affine open \(V\subseteq U_{\mathrm{set}}\) contained in \(c(\chi)^{-1}(D_0.P.L.U(j))\), the generator `D₀.psi χ` is the pullback of a unit on \(V\).
- **Arc input data (`ArcIn`).** For a domain \(O'\) with \(b:O\to O'\), an `ArcIn D l β O' b` packages: a `DegPre O'` denoted `D₀` with nontrivial finite free \(\mathcal{O}_E\)-module `D₀.X`, action `oa`, `PsiEven`, `TauBimult`, `PsiUnitOn D₀ y Set.univ` for all \(y\), and `TraceFormTwistIso D₀ oa H.w0`; a symmetric, positive-definite, \(\operatorname{bar}\)-adjoint \(\mathbb{Z}\)-bilinear form `be` on `D₀.X` with \(2l.M'\mid\operatorname{be}(y,z)\) for all \(y,z\in D_0.X\); level points `eta : D.La → QkPt D₀ (Frac O') l.M` and `etaA : D.La → QkPt D₀ (Frac O') l.A`; and a geometric compatibility condition (`geom`) over every algebraically closed `(Frac O')`-algebra field \(F\): given \(r_*,z_*\in O\) with \((\beta(r_*):\mathbb{C})=\rho_0\) and \((\beta(z_*):\mathbb{C})=\zeta_{l.A}\), writing \(f_0:O'\to F\) for the composite ring homomorphism \(O'\to\operatorname{Frac}(O')\to F\), the Lie-algebra multiplicities of `oa.onB` over \(\operatorname{spMap}(f_0)\) satisfy \(n+\operatorname{finrank}_{\mathcal{O}_E}(D_0.X)=p\) if \(\tau(\rho_E)=f_0(b(r_*))\) and \(q\) otherwise, and there is a `TateIsoQ` datum \(I_T\) for \((D,D_0,\mathrm{oa},F)\) — consisting of compatible primitive \(n\)-th roots of unity \(\zeta(n)\in F^\times\) (\(\zeta(nm)^m=\zeta(n)\) for \(n,m>0\)), maps \(\mathrm{ev}_n:D.\mathrm{La}\to\operatorname{QkPt}(D_0,F,n)\) that for \(n,m>0\) preserve addition (`QkAdd`), \(\mathcal{O}_E\)-action (`QkAct`), have kernel \(n\cdot D.\mathrm{La}\) up to `QkPt.Equiv`, are surjective up to `QkPt.Equiv`, satisfy tower compatibility between \(\mathrm{ev}_{nm}\) and \(\mathrm{ev}_n\) via `IsNsmul m`, and intertwine the alternating pairing \(D.\mathrm{EF}\) with the Weil pairing `WeilQkIs` using \(\zeta(n)^{D.\mathrm{EF}(x,y)}\) — satisfying \(I_T.\zeta(l.A)=f_0(b(z_*))\) in \(F\) and identifying the base changes (`QkExt`) of `etaA` with \(I_T.\mathrm{ev}_{l.A}\) and of `eta` on \(\operatorname{bar}(\mathfrak{M}_b)\cdot D.\mathrm{La}\) with \(I_T.\mathrm{ev}_{l.M}\) up to `QkPt.Equiv`.
- **The boundary arc condition (`Model.HasArcData`).** Given a model \(Y\), arc input \(a\), domain \(R\), ideal \(I\subseteq R\), ring homomorphism \(f:O'\to R\), element \(u\in R\), and morphism \(\chi:\operatorname{Sp}(R)\to Y.X\), `Y.HasArcData a I f u χ` asserts the existence of `(t, m, P, φ, he, w, e)` satisfying the exact condition recorded in Definition 1 below.
- **Analytic periods, theta functions, and family uniformizations.** Write `omegaStd` for the standard symplectic form \(\sum_{r=0}^{g-1}(u_{\mathrm{inl}(r)}v_{\mathrm{inr}(r)}-u_{\mathrm{inr}(r)}v_{\mathrm{inl}(r)})\) on \(\mathbb{Z}^g\oplus\mathbb{Z}^g\), and `hermForm Hm z w := z ⬝ᵥ Hm.mulVec (star w)`. The theta function with characteristic \((a_0,b_0)\in\mathbb{C}^g\times\mathbb{C}^g\) and period matrix \(\tau_0\in M_g(\mathbb{C})\) is
  \[\theta\begin{bmatrix}a_0\\ b_0\end{bmatrix}(z,\tau_0)=\sum_{n\in\mathbb{Z}^g}\exp\!\Bigl(\pi i\,(n+a_0)^{\mathsf{T}}\tau_0(n+a_0)+2\pi i\,(n+a_0)^{\mathsf{T}}(z+b_0)\Bigr)\]
  (denoted `thetaChar`, where the dot product is bilinear without complex conjugation and the sum is an unconditional sum, taken to be \(0\) if the family is not summable).
  For `ty : Fin g → (E →+* ℂ)`:
  - `IsTypeFn H p q ty` asserts that for every embedding \(\tau:E\hookrightarrow\mathbb{C}\), the cardinality of \(\{r\in\operatorname{Fin} g:\mathrm{ty}_r=\tau\}\) is \(p\) if \(\tau(\rho_E)=\rho_0\), and \(q\) otherwise.
  - `IsPeriod D_i ty P_per` asserts that \(P_{\mathrm{per}}:D_i.\mathrm{La}\to\mathbb{C}^g\) is an injective additive homomorphism with discrete, \(\mathbb{R}\)-spanning image satisfying \(P_{\mathrm{per}}(a\cdot x)_r=\mathrm{ty}_r(a)P_{\mathrm{per}}(x)_r\) for all \(a\in\mathcal{O}_E\), and admitting a positive-definite Hermitian matrix \(H_m\in M_g(\mathbb{C})\) with \(\operatorname{Im}(\operatorname{hermForm}(H_m,P_{\mathrm{per}}(x),P_{\mathrm{per}}(y)))=D_i.\mathrm{EF}(x,y)\).
  - `IsHolPeriods D_i ty B₀ P_fam` asserts that `IsPeriod D_i ty (P_fam b)` holds for all \(b\in B_0\) and \(b\mapsto P_{\mathrm{fam}}(b)(x)\) is holomorphic on \(B_0\) for all \(x\).
  - `IsThetaFrame` is the holomorphic family version of `IsThetaFrameAt` (Definition 8 below) over a parameter set \(B_0\subseteq\mathbb{C}^m\).
  - A `FamilyUnif Xo σ ty` consists of finitely many PEL data `Di : Fin n → Datum H` (\(n>0\)) of signature \((p,q)\); \(\mathcal{O}_E\)-linear maps `t i : D.La → (Di i).La` inducing a bijection modulo \(l.M'\); surjective, disjoint, modularly classified maps `u i` from period maps to \(\mathbb{C}\)-points of `Xo` over \(\sigma:K_A(l)\to\mathbb{C}\); analytic fibre uniformizations `ex i P_per : ℂ^g → Hom(Over.mk (u i P_per), Xo.univ.t.G)` matching addition, kernel \(P_{\mathrm{per}}(\mathrm{Di}_i.\mathrm{La})\), \(\mathcal{O}_E\)-action, Weil pairings, and the level maps `eta` and `etaA`; holomorphicity (`hol`); infinitesimal derivatives (`ex_diff`); theta-frame realizations for symplectic bases (`theta`); and local holomorphic lifting of holomorphic families of \(\mathbb{C}\)-points (`lift`).

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcWit -->
**Definition 1 (Arc-data witness structure).** Fix a CM number field \(E\) with host datum \(H\), a PEL datum \(D\) for \(H\), a level structure \(l\) for \(H\), a moduli scheme \(X^\circ\) for \((D,l)\), a coefficient datum \(c\) for \(l\), a commutative ring \(O\), a ring homomorphism \(\beta:O\to F_c\), and a model \(Y\) of \(X^\circ\) over \((c,\beta)\). Let \(O'\) be an integral domain with a ring homomorphism \(b:O\to O'\), let \(a\) be an `ArcIn D l β O' b`, let \(R\) be an integral domain, let \(I\subseteq R\) be an ideal, let \(f:O'\to R\) be a ring homomorphism, let \(u\in R\), and let \(\chi:\operatorname{Sp}(R)\to Y.X\) be a morphism.

The type `ArcWit Y a I f u χ` consists of the following data:
1. a semiabelian scheme \(t\) of type \(H\) over \(\operatorname{Sp}(R)\) (`SAB H (Sp R)`);
2. a morphism `m : SABMap t Y.t χ`;
3. a PEL uniformization `P : PELUnif I t`;
4. a morphism \(\varphi:P.D.\mathrm{toPre}.P.A.\mathrm{left}\to a.D_0.P.A.\mathrm{left}\) of underlying schemes;
5. an identity `he` stating that \(\varphi\circ\mathrm{eSec}(P.D.\mathrm{toPre}.P.A) = \mathrm{eSec}(a.D_0.P.A)\circ\operatorname{spMap}(f)\);
6. a line-bundle isomorphism datum `w : LB.Iso P.D.toPre.P.L (a.D₀.P.L.pull φ)`;
7. an \(\mathcal{O}_E\)-linear isomorphism `e : a.D₀.X ≃ₗ[𝓞 E] P.D.toPre.X`;
8. a proof (`spec`) of the conjunction of the following properties (using the `StarRing` structure `H.starRing` on \(\mathcal{O}_E\)):
   - `IsGrpPullback P.D.toPre.P.A a.D₀.P.A (spMap f) φ`;
   - `w.IsGen`;
   - `LB.Gen.Maps (LB.linCombIso w (K := PUnit) (fun _ => eSec P.D.toPre.P.A) (fun _ => 1)) P.D.toPre.rig (rigPullOf φ (spMap f) he a.D₀.P.L a.D₀.rig)`;
   - for every \(x_E\in\mathcal{O}_E\), \(\varphi\circ(P.\mathrm{oD.onB.act}(x_E)).\mathrm{left} = (a.\mathrm{oa.onB.act}(x_E)).\mathrm{left}\circ\varphi\);
   - for every \(y\in a.D_0.X\), \(\varphi\circ(P.D.\mathrm{toPre}.c(e(y))).\mathrm{left} = (a.D_0.c(y)).\mathrm{left}\circ\operatorname{spMap}(f)\);
   - for every algebraically closed field \(F\) equipped with both a \(\operatorname{Frac}(R)\)-algebra structure and a \(\operatorname{Frac}(O')\)-algebra structure, and every \(u_F\in F\) such that
     - for every \(x\in O'\), the image of \(x\) along \(O'\to\operatorname{Frac}(O')\to F\) equals the image of \(f(x)\) along \(R\to\operatorname{Frac}(R)\to F\), and
     - \(u_F\) equals the image of \(u\) along \(R\to\operatorname{Frac}(R)\to F\),

     both of the following hold:
     - *(Degeneration-period relation.)* For every \(y\in a.D_0.X\),
       \[\operatorname{GenRel}\!\Bigl(w,\;\operatorname{pullGen}\bigl(P.D.\mathrm{toPre}.\psi(e(y)),\,j_{FK}(F)\bigr),\;\operatorname{pullGen}\bigl(a.D_0.\psi(y),\,j_{FK}(F)\bigr),\;u_F^{\,a.\mathrm{be}(y,y)/2}\Bigr),\]
       where \(a.\mathrm{be}(y,y)/2\in\mathbb{Z}\) is integer division (exact since \(2l.M'\mid a.\mathrm{be}(y,z)\)) and the power is taken in \(F\) with integer exponent (note that \(u\neq 0\) is not explicitly assumed in `ArcWit`).
     - *(Compatibility with level torsion points.)* For every morphism \(y_F:\operatorname{Sp}(F)\to X^\circ_F\) satisfying \(Y.j\circ y_F = \chi\circ j_K(R)\circ j_{FK}(F)\), every \(k\in\mathbb{N}\), every \(p_0:\operatorname{QkPt}(a.D_0,\operatorname{Frac}(O'),k)\), and every section \(\sigma:X^\circ_F\to Y.\mathrm{oF}.t.G\) (i.e. morphism from \(\mathbf{1}_{\operatorname{Over}(X^\circ_F)}\)) such that either
       - \(k=l.A\) and there exists \(v\in D.\mathrm{La}\) with \(p_0\) heterogeneously equal to \(a.\mathrm{etaA}(v)\) and \(\sigma=Y.\mathrm{oF.etaA}(v)\), or
       - \(k=l.M\) and there exists \(v\in\operatorname{bar}(\mathfrak{M}_b)\cdot D.\mathrm{La}\) with \(p_0\) heterogeneously equal to \(a.\mathrm{eta}(v)\) and \(\sigma=Y.\mathrm{oF.eta}(v)\),

       and for all \(q_0:\operatorname{QkPt}(a.D_0,F,k)\), \(q:\operatorname{QkPt}(P.D.\mathrm{toPre},F,k)\), and \(x:\operatorname{TFK}(F)\to P.A.A\) satisfying
       1. `QkExt (algebraMap (Frac O') F) p₀ q₀`,
       2. \(q.y = e(q_0.y)\),
       3. for every \(z\in a.D_0.X\), \(\operatorname{GenRel}(w,\,q.g.s(e(z)),\,q_0.g.s(z),\,u_F^{\,a.\mathrm{be}(q_0.y,z)/k})\) (where \(a.\mathrm{be}(q_0.y,z)/k\in\mathbb{Z}\) is integer division, exact for \(k\in\{l.A,l.M\}\) since \(2l.M'\mid a.\mathrm{be}(q_0.y,z)\)), and
       4. \(m.\varphi\circ\operatorname{pr}_1\circ P.U.\mathrm{gen}^{-1}.\mathrm{left}\circ x.\mathrm{left} = Y.m.\varphi\circ\sigma.\mathrm{left}\circ y_F\), where \(\operatorname{pr}_1\) is the projection from \(t.G\times_{\operatorname{Sp}(R)}\operatorname{Sp}(\operatorname{Frac}(R))\) to \(t.G\),

       one has `P.ToA F k q x`.

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.hasArcData_iff -->
**Theorem 2 (Characterization of arc data via witnesses).** Under the same hypotheses and parameters as Definition 1,
\[Y.\mathrm{HasArcData}(a,I,f,u,\chi) \iff \operatorname{Nonempty}\bigl(\operatorname{ArcWit}(Y,a,I,f,u,\chi)\bigr).\]

*Proof.* By definition, `Model.HasArcData` is the nested existential proposition asserting the existence of \((t,m,P,\varphi,\mathrm{he},w,e)\) satisfying the exact conjunction stored in the `spec` field of `ArcWit`.
- *(\(\Rightarrow\))* Given witnesses \(t,m,P,\varphi,\mathrm{he},w,e\) and a proof `spec` of the conjunction, assemble the record \(\langle t,m,P,\varphi,\mathrm{he},w,e,\mathrm{spec}\rangle\) to inhabit `ArcWit Y a I f u χ`.
- *(\(\Leftarrow\))* Given an inhabitant \(\langle t,m,P,\varphi,\mathrm{he},w,e,\mathrm{spec}\rangle\) of `ArcWit Y a I f u χ`, project out the tuple \((t,m,P,\varphi,\mathrm{he},w,e)\) together with `spec` to witness the existential statement `Y.HasArcData a I f u χ`. \(\square\)

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.valR -->
**Definition 3 (Evaluation of local sections at ring-valued points).** Let \(A\) be a commutative ring, let \(Z\) be a scheme, let \(x:\operatorname{Sp}(A)\to Z\) be a morphism, let \(U\subseteq Z\) be an open subset, and let \(s_U\in\Gamma(Z,U)\). Define \(\operatorname{val}_R(x,U,s_U)\in A\) by
\[\operatorname{val}_R(x,U,s_U)=
\begin{cases}
\bigl(\Gamma\mathrm{SpecIso}(A)\bigr)\bigl(x^*_{U,\top}(s_U)\bigr), & \text{if } \top\le x^{-1}(U),\\
0, & \text{otherwise},
\end{cases}\]
where \(x^*_{U,\top}:\Gamma(Z,U)\to\Gamma(\operatorname{Sp}(A),\top)\) is the ring homomorphism induced by \(x\) and \(\Gamma\mathrm{SpecIso}(A):\Gamma(\operatorname{Sp}(A),\top)\xrightarrow{\sim}A\) is the canonical isomorphism. Thus \(\operatorname{val}_F\) and \(\operatorname{val}_{\mathbb{C}}\) are the special cases where \(A\) is a field \(F\) or \(\mathbb{C}\), respectively.

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.GenRelR -->
**Definition 4 (Ring-valued generator transition relation).** Let \(A\) be a commutative ring, let \(B,B_0\) be schemes, let \(M\) be a line bundle on \(B\) and \(M_0\) a line bundle on \(B_0\), let \(\psi_0:B\to B_0\) be a morphism, and let \(w:\operatorname{LB.Iso}(M,M_0.\mathrm{pull}\,\psi_0)\). Let \(K\) be a finite type, let \(pt:K\to\operatorname{Hom}(\operatorname{Sp}(A),B)\) and \(pt_0:K\to\operatorname{Hom}(\operatorname{Sp}(A),B_0)\) be families of \(A\)-points, let \(\delta,\delta_0:K\to\mathbb{Z}\) be weight functions, and let \(t_1:\operatorname{LB.Gen}(\operatorname{LB.LinComb}(M,pt,\delta))\) and \(t_0:\operatorname{LB.Gen}(\operatorname{LB.LinComb}(M_0,pt_0,\delta_0))\).

The predicate `GenRelR w t₁ t₀` holds if:
1. for every \(k\in K\), \(\psi_0\circ pt_k = pt_{0,k}\); and
2. for all index maps \(j:K\to M.\iota\) and \(j_0:K\to M_0.\iota\) such that for every \(k\in K\), the image of \(pt_k\) is contained in the open set \(U_k = \bigl(\operatorname{LB.div}(M_0.\mathrm{pull}\,\psi_0,M)\bigr).U(\text{const } j_{0,k}, j_k) = \psi_0^{-1}(M_0.U(j_{0,k}))\cap M.U(j_k)\), one has in \(A\):
   \[\operatorname{val}_R\bigl(\operatorname{id}_{\operatorname{Sp}(A)},\,W_1,\,(t_1.s(j)).\mathrm{val}\bigr)
   =\Bigl(\prod_{k\in K}\operatorname{val}_R\bigl(pt_k,\,U_k,\,\bigl(w.s(\text{const } j_{0,k},j_k)^{-\delta_k}\bigr).\mathrm{val}\bigr)\Bigr)
   \cdot\operatorname{val}_R\bigl(\operatorname{id}_{\operatorname{Sp}(A)},\,W_0,\,(t_0.s(j_0)).\mathrm{val}\bigr),\]
   where \(W_1=\operatorname{wchart}_M(pt,j)\) and \(W_0=\operatorname{wchart}_{M_0}(pt_0,j_0)\).

Note that the exponentiation by \(-\delta_k\) takes place in the unit group \(\Gamma(B,U_k)^\times\) before applying \(\operatorname{val}_R\) (so no division in \(A\) is required), and that although \(\delta\) and \(\delta_0\) are permitted to differ in the type signature, only \(\delta_k\) enters the product.

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsRigIso -->
**Definition 5 (Isomorphism of rigidified line bundles).** Let \(S_1,S_2\) be schemes, let \(G'\to S_2\) and \(G\to S_1\) be commutative group objects, let \(m_0:\operatorname{CubeMap}(G',G)\), let \(L':\operatorname{RigLB}(G')\) and \(L:\operatorname{RigLB}(G)\), and let \(w:\operatorname{LB.Iso}(L'.L,L.L.\mathrm{pull}\,m_0.F)\). The predicate `IsRigIso m₀ L' L w` states that:
1. `w.IsGen` (i.e. \(w\) is a coherent isomorphism of line bundles from \(L'.L\) to \(L.L.\mathrm{pull}\,m_0.F\)); and
2. `LB.Gen.Maps (LB.linCombIso w (K := PUnit) (fun _ => eSec G') (fun _ => 1)) L'.rig (m₀.rigPull L.L L.rig)` (i.e. \(w\) carries the rigidification of \(L'\) to the pullback of the rigidification of \(L\) along the identity section).

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.eTwoPi -->
**Definition 6 (Normalized complex exponential).** For \(w\in\mathbb{C}\), define
\[\operatorname{eTwoPi}(w)=\exp(2\pi i w).\]

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SumsAt -->
**Definition 7 (Power-series summation at a complex point).** For a formal power series \(s\in\mathbb{C}\llbracket T\rrbracket\) and complex numbers \(w,x\in\mathbb{C}\), the predicate `SumsAt s w x` holds if the family \(\bigl(\operatorname{coeff}_n(s)\cdot\operatorname{eTwoPi}(w)^n\bigr)_{n\in\mathbb{N}}\) is unconditionally summable in \(\mathbb{C}\) with sum \(x\). In \(\mathbb{C}\), this is equivalent to absolute convergence \(\sum_{n=0}^{\infty}\bigl|\operatorname{coeff}_n(s)\cdot\operatorname{eTwoPi}(w)^n\bigr|<\infty\) together with \(\sum_{n=0}^{\infty}\operatorname{coeff}_n(s)\cdot\operatorname{eTwoPi}(w)^n=x\).

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsThetaFrameAt -->
**Definition 8 (Theta frame at a single point).** Let \(g\in\mathbb{N}\), let \(S_1\) be a scheme, let \(G\to S_1\) be a group object (commutativity is not assumed), let \(L:\operatorname{RigLB}(G)\), let \(y_1:\operatorname{Sp}(\mathbb{C})\to S_1\), let \(\mathrm{ev}:\mathbb{C}^g\to\operatorname{Hom}(\operatorname{Sp}(\mathbb{C}),G.\mathrm{left})\), let \(\theta:\mathbb{C}^g\to\mathbb{C}\), and let \(\mathrm{fr}:L.L.\iota\to\mathbb{C}^g\to\mathbb{C}\). Write \(\Omega_j=\{z\in\mathbb{C}^g:\top\le\mathrm{ev}(z)^{-1}(L.L.U(j))\}\) for each \(j\in L.L.\iota\).

The predicate `IsThetaFrameAt L y₁ ev θ fr` holds if all five conditions below hold:
1. *(Holomorphicity.)* For every \(j\in L.L.\iota\), the function \(z\mapsto\mathrm{fr}_j(z)\) is holomorphic (`DifferentiableOn ℂ`) on \(\Omega_j\).
2. *(Nonvanishing.)* For every \(j\in L.L.\iota\) and \(z\in\Omega_j\), \(\mathrm{fr}_j(z)\neq 0\).
3. *(Cocycle compatibility.)* For all \(j,j'\in L.L.\iota\) and \(z\in\mathbb{C}^g\) such that \(\top\le\mathrm{ev}(z)^{-1}(L.L.U(j)\cap L.L.U(j'))\),
   \[\mathrm{fr}_j(z)=\operatorname{val}_{\mathbb{C}}\bigl(\mathrm{ev}(z),\,L.L.U(j)\cap L.L.U(j'),\,(L.L.g(j,j')).\mathrm{val}\bigr)\cdot\mathrm{fr}_{j'}(z).\]
4. *(Normalization at the origin.)* For every \(j\in L.L.\iota\) with \(0\in\Omega_j\),
   \[\mathrm{fr}_j(0)=\operatorname{val}_{\mathbb{C}}\bigl(y_1,\,(L.L.\mathrm{pull}\,(\mathrm{eSec}\,G)).U(\text{const } j),\,(L.\mathrm{rig}.s(\text{const } j)).\mathrm{val}\bigr).\]
5. *(Section realization.)* Writing \(\operatorname{pr}_1:G.\mathrm{left}\times_{S_1}\operatorname{Sp}(\mathbb{C})\to G.\mathrm{left}\) and \(\operatorname{pr}_2:G.\mathrm{left}\times_{S_1}\operatorname{Sp}(\mathbb{C})\to\operatorname{Sp}(\mathbb{C})\) for the pullback projections, there exists a global section \(s_0\in\operatorname{LB.Sec}(L.L.\mathrm{pull}\,\operatorname{pr}_1)\) such that for all \(j\in L.L.\iota\), \(z\in\Omega_j\), and \(x:\operatorname{Sp}(\mathbb{C})\to G.\mathrm{left}\times_{S_1}\operatorname{Sp}(\mathbb{C})\) satisfying \(\operatorname{pr}_1\circ x=\mathrm{ev}(z)\) and \(\operatorname{pr}_2\circ x=\operatorname{id}_{\operatorname{Sp}(\mathbb{C})}\),
   \[\operatorname{val}_{\mathbb{C}}\bigl(x,\,(L.L.\mathrm{pull}\,\operatorname{pr}_1).U(\text{const } j),\,s_0.f(\text{const } j)\bigr)=\theta(z)\cdot\mathrm{fr}_j(z).\]

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.thetaCharOff -->
**Definition 9 (Restricted theta function with characteristic).** Let \(g\in\mathbb{N}\), let \(\mathcal{S}\subseteq\operatorname{Fin} g\) be a finite subset, let \(\tau_0\in M_g(\mathbb{C})\), and let \(a_0,b_0,z\in\mathbb{C}^g\). Define
\[\operatorname{thetaCharOff}_{\mathcal{S}}(\tau_0,a_0,b_0,z)
=\sum_{\substack{n\in\mathbb{Z}^g\\ n_k=0\;\forall k\in\mathcal{S}}}
\exp\!\Bigl(\pi i\,(n+a_0)^{\mathsf{T}}\tau_0(n+a_0)+2\pi i\,(n+a_0)^{\mathsf{T}}(z+b_0)\Bigr),\]
where \(n\in\mathbb{Z}^g\) is cast coordinatewise into \(\mathbb{C}^g\), the products are bilinear dot products (with no complex conjugation), and the sum is an unconditional sum (returning \(0\) if the family is not summable). When \(\mathcal{S}=\emptyset\), this reduces to `thetaChar τ₀ a₀ b₀ z`.

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsFnInRigFrame -->
**Definition 10 (Representation of a section in a rigidified frame).** Let \(g\in\mathbb{N}\), let \(D_0:\operatorname{Out.DegPre}(\mathbb{C})\), let \(\mathrm{ev}:\mathbb{C}^g\to\operatorname{Hom}(\operatorname{Sp}(\mathbb{C}),D_0.P.A.\mathrm{left})\), let \(\mathrm{th}:\operatorname{LB.Sec}(D_0.P.L)\), and let \(\theta:\mathbb{C}^g\to\mathbb{C}\). Write \(\Omega_j=\{z\in\mathbb{C}^g:\top\le\mathrm{ev}(z)^{-1}(D_0.P.L.U(j))\}\).

The predicate `IsFnInRigFrame D₀ ev th θ` holds if there exists \(\mathrm{fr}:D_0.P.L.\iota\to\mathbb{C}^g\to\mathbb{C}\) such that:
1. for every \(j\in D_0.P.L.\iota\), \(\mathrm{fr}_j\) is holomorphic (`DifferentiableOn ℂ`) on \(\Omega_j\);
2. for every \(j\in D_0.P.L.\iota\) and \(z\in\Omega_j\), \(\mathrm{fr}_j(z)\neq 0\);
3. for all \(j,j'\in D_0.P.L.\iota\) and \(z\in\mathbb{C}^g\) with \(\top\le\mathrm{ev}(z)^{-1}(D_0.P.L.U(j)\cap D_0.P.L.U(j'))\),
   \[\mathrm{fr}_j(z)=\operatorname{val}_{\mathbb{C}}\bigl(\mathrm{ev}(z),\,D_0.P.L.U(j)\cap D_0.P.L.U(j'),\,(D_0.P.L.g(j,j')).\mathrm{val}\bigr)\cdot\mathrm{fr}_{j'}(z);\]
4. for every \(j\in D_0.P.L.\iota\) with \(0\in\Omega_j\),
   \[\mathrm{fr}_j(0)=\operatorname{val}_{\mathbb{C}}\bigl(\operatorname{id}_{\operatorname{Sp}(\mathbb{C})},\,(D_0.P.L.\mathrm{pull}\,(\mathrm{eSec}\,D_0.P.A)).U(\text{const } j),\,(D_0.\mathrm{rig}.s(\text{const } j)).\mathrm{val}\bigr);\]
5. for every \(j\in D_0.P.L.\iota\) and \(z\in\Omega_j\),
   \[\operatorname{val}_{\mathbb{C}}\bigl(\mathrm{ev}(z),\,D_0.P.L.U(j),\,\mathrm{th}.f(j)\bigr)=\theta(z)\cdot\mathrm{fr}_j(z).\]

---

For Definitions 11–13, fix an algebra structure `Algebra (FractionRing ℂ) ℂ`. (No scalar-tower compatibility with \(\mathbb{C}\to\operatorname{Frac}(\mathbb{C})\) is assumed until Proposition 14.)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.chiVal -->
**Definition 11 (Character-coordinate value of a complex Grothendieck point).** Let \(D_0:\operatorname{Out.DegPre}(\mathbb{C})\), let \(g_{\mathrm{pt}}:\operatorname{Out.GtPtF}(D_0,\mathbb{C})\), let \(\chi_0\in D_0.X\), and let \(j:\operatorname{Fin} 4\to D_0.P.L.\iota\). Define
\[\operatorname{chiVal}(g_{\mathrm{pt}},\chi_0,j)=\operatorname{val}_R\Bigl(\operatorname{id}_{\operatorname{Sp}(\mathbb{C})},\,\operatorname{wchart}_{D_0.P.L}\bigl(\operatorname{gt}\varphi(g_{\mathrm{pt}}.b,\chi_0),j\bigr),\,\bigl((g_{\mathrm{pt}}.s(\chi_0)).s(j)\bigr).\mathrm{val}\Bigr)\in\mathbb{C}.\]

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTorusPt -->
**Definition 12 (Torus-fibre point with prescribed character values).** Let \(D_0:\operatorname{Out.DegPre}(\mathbb{C})\), let \(g_{\mathrm{pt}}:\operatorname{Out.GtPtF}(D_0,\mathbb{C})\), and let \(x_{\mathrm{ch}}:D_0.X\to\mathbb{C}\). The predicate `IsTorusPt g_pt x_ch` holds if:
1. \(g_{\mathrm{pt}}.b = \operatorname{zeroF}(D_0,\mathbb{C})\); and
2. for every \(\chi_0\in D_0.X\) and every \(j:\operatorname{Fin} 4\to D_0.P.L.\iota\), whenever \(\operatorname{Coh}_{D_0.P.L}(\operatorname{gt}\varphi(g_{\mathrm{pt}}.b,\chi_0),j)\) and \(\top\le\operatorname{wchart}_{D_0.P.L}(\operatorname{gt}\varphi(g_{\mathrm{pt}}.b,\chi_0),j)\), one has
   \[\operatorname{chiVal}(g_{\mathrm{pt}},\chi_0,j)=x_{\mathrm{ch}}(\chi_0).\]

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolArc -->
**Definition 13 (Holomorphic arc uniformization data).** Keep the fixed data \((E,H,D,l,X^\circ,c,O,\beta,Y)\) from Definition 1, and fix:
- a field embedding \(b_F:F_c\to\mathbb{C}\);
- an arc input \(a:\operatorname{ArcIn}(D,l,\beta,\mathbb{C},b_F\circ\beta)\);
- a formal arc \(\chi:\operatorname{Sp}(\mathbb{C}\llbracket T\rrbracket)\to Y.X\);
- a witness \(W:\operatorname{ArcWit}(Y,a,(T),C,\,T,\chi)\), where \(C:\mathbb{C}\hookrightarrow\mathbb{C}\llbracket T\rrbracket\) is the constant-series inclusion and \((T)=\operatorname{Ideal.span}\{T\}\);
- a natural number \(g\in\mathbb{N}\), a type map \(\mathrm{ty}:\operatorname{Fin} g\to(E\hookrightarrow\mathbb{C})\), and a complex family uniformization `Fu : FamilyUnif Xo (b_F ∘ incl_c) ty`, where `incl_c : KA l ↪ F_c` is the inclusion given by `c.le`.

The structure `HolArc Y b_F a χ W Fu` consists of 24 fields:

*Period and analytic uniformization data:*
1. `i : Fin Fu.n`, selecting a component datum \(D_i = \mathrm{Fu.Di}(i)\).
2. `γ₀ : ℝ`, an imaginary-part threshold.
3. `P₀ : D_i.La →+ ℂ^g`, the constant part of the period homomorphism.
4. `N : D_i.La →+ ℂ^g`, the logarithmic (monodromy) part of the period homomorphism.
5. `Pw : ℂ → (D_i.La →+ ℂ^g)`, a complex one-parameter family of additive homomorphisms.
6. `Pw_eq`: for all \(w\in\mathbb{C}\) and \(v\in D_i.\mathrm{La}\), \(P_w(v)=P_0(v)+w\cdot N(v)\).
7. `y : D_i.La →ₗ[𝓞 E] a.D₀.X`, an \(\mathcal{O}_E\)-linear map.
8. `y_onto`: \(y\) is surjective.
9. `ex₀ : ℂ^g → Out.GtPtF a.D₀ ℂ`, the analytic uniformization of the central degenerate fibre.

*Group, linearity, holomorphicity, kernel, and monodromy shift:*
10. `period`: for all \(w\in\mathbb{C}\) with \(\gamma_0 < \operatorname{Im}(w)\), `IsPeriod D_i ty (Pw w)` holds.
11. `add`: for all \(z,z'\in\mathbb{C}^g\), `IsAdd (ex₀ z) (ex₀ z') (ex₀ (z + z'))`.
12. `onto`: `ex₀` is surjective.
13. `lin`: for all \(\alpha\in\mathcal{O}_E\) and \(z\in\mathbb{C}^g\), `GtAct a.oa α (ex₀ z) (ex₀ (fun r => ty r α * z r))` (using `H.starRing`).
14. `hol_b`: `IsHolTo Set.univ (fun z => (ex₀ z).b.left)`.
15. `hol_chi`: for all \(\chi_0\in a.D_0.X\) and \(j:\operatorname{Fin} 4\to a.D_0.P.L.\iota\), the function \(z\mapsto\operatorname{chiVal}(\mathrm{ex}_0(z),\chi_0,j)\) is holomorphic (`DifferentiableOn ℂ`) on \(\{z\in\mathbb{C}^g:\top\le\operatorname{wchart}_{a.D_0.P.L}(\operatorname{gt}\varphi(\mathrm{ex}_0(z).b,\chi_0),j)\}\).
16. `ker`: for all \(z\in\mathbb{C}^g\), `ex₀ z` is zero (`IsZero`) if and only if there exists \(v\in D_i.\mathrm{La}\) with \(y(v)=0\) and \(z=P_0(v)\).
17. `iota`: for all \(v\in D_i.\mathrm{La}\), `IsIota (y v) (ex₀ (P₀ v))`.
18. `shift`: for all \(w\in\mathbb{C}\) and \(v\in D_i.\mathrm{La}\),
    \[\operatorname{IsTorusPt}\!\Bigl(\mathrm{ex}_0(w\cdot N(v)),\;\chi_0\mapsto\operatorname{eTwoPi}\bigl(w\cdot a.\mathrm{be}(y(v),\chi_0)\bigr)\Bigr).\]

*Level structures and Riemann pairing compatibility:*
19. `levelA`: for every \(v\in D.\mathrm{La}\), there exists \(q:\operatorname{QkPt}(a.D_0,\mathbb{C},l.A)\) such that \(q.y=y(\mathrm{Fu}.t(i)(v))\), \(q.g=\mathrm{ex}_0\bigl((l.A)^{-1}P_0(\mathrm{Fu}.t(i)(v))\bigr)\), and for every \(q'\) satisfying `QkExt (algebraMap (Frac ℂ) ℂ) (a.etaA v) q'`, one has `QkPt.Equiv a.D₀ ℂ q q'`.
20. `levelM`: for every \(v\in\operatorname{bar}(\mathfrak{M}_b)\cdot D.\mathrm{La}\), there exists \(q:\operatorname{QkPt}(a.D_0,\mathbb{C},l.M)\) such that \(q.y=y(\mathrm{Fu}.t(i)(v))\), \(q.g=\mathrm{ex}_0\bigl((l.M)^{-1}P_0(\mathrm{Fu}.t(i)(v))\bigr)\), and for every \(q'\) satisfying `QkExt (algebraMap (Frac ℂ) ℂ) (a.eta v) q'`, one has `QkPt.Equiv a.D₀ ℂ q q'`.
21. `riemann`: for every \(v\in D_i.\mathrm{La}\),
    \[\bigl(\forall v'\in D_i.\mathrm{La},\; y(v')=0\implies D_i.\mathrm{EF}(v,v')=0\bigr)\]
    holds if and only if \(y(v)=0\) and for every \(s\in\mathbb{C}\) there exists \(x_{\mathrm{ch}}:a.D_0.X\to\mathbb{C}\) such that `IsTorusPt (ex₀ (s • P₀ v)) x_ch` and
    \[\forall v'\in D_i.\mathrm{La},\quad x_{\mathrm{ch}}(y(v'))=\operatorname{eTwoPi}\!\bigl(-s\cdot D_i.\mathrm{EF}(v,v')\bigr).\]

*Evaluation of formal functions along the arc:*
22. `point`: for every open \(U\subseteq Y.X\) and every \(s_U\in\Gamma(Y.X,U)\) such that \(\top\le\chi^{-1}(U)\), there exists \(\gamma_1\in\mathbb{R}\) such that for every \(w\in\mathbb{C}\) with \(\gamma_1<\operatorname{Im}(w)\) and every morphism \(y_F:\operatorname{Sp}(\mathbb{C})\to X^\circ_F\) satisfying \(\operatorname{pr}_1\circ y_F=\mathrm{Fu}.u(i)(P_w)\) and \(\operatorname{pr}_2\circ y_F=\operatorname{spMap}(b_F)\), one has \(\top\le (Y.j\circ y_F)^{-1}(U)\) and
    \[\operatorname{SumsAt}\!\bigl(\operatorname{val}_R(\chi,U,s_U),\;w,\;\operatorname{val}_{\mathbb{C}}(Y.j\circ y_F,U,s_U)\bigr).\]

*Evaluation of first-order derivatives along the arc:*
23. `diff`: for every \(z_0\in\mathbb{C}^g\), every \(\nu:\operatorname{Out.GtPt}(a.D_0,\operatorname{epsR}(\mathbb{C}))\), every \(v:\operatorname{epsR}(\mathbb{C}\llbracket T\rrbracket)\to W.t.G\), every open \(V\subseteq Y.t.G.\mathrm{left}\), and every section \(s_V\in\Gamma(Y.t.G.\mathrm{left},V)\), suppose:
    - *(a)* `IsDerivAt0 (fun z => (ex₀ z).b.left) z₀ ν.b.left`;
    - *(b)* for all \(\chi_0\in a.D_0.X\) and \(j:\operatorname{Fin} 4\to a.D_0.P.L.\iota\) with \(\top\le\operatorname{wchart}_{a.D_0.P.L}(\operatorname{gt}\varphi_T(\nu.b,\chi_0),j)\), in \(\mathbb{C}[\varepsilon]/(\varepsilon^2)\),
      \[\operatorname{val}_R\bigl(\operatorname{id}_{\operatorname{Sp}(\mathbb{C}[\varepsilon]/(\varepsilon^2))},\,W_\nu,\,((\nu.s(\chi_0)).s(j)).\mathrm{val}\bigr)
      =\operatorname{inl}\bigl(\operatorname{chiVal}(\mathrm{ex}_0(0),\chi_0,j)\bigr)
      +\operatorname{inr}\!\Bigl(\bigl(D(\operatorname{chiVal}(\mathrm{ex}_0(\cdot),\chi_0,j))\bigr)_0(z_0)\Bigr),\]
      where \(W_\nu=\operatorname{wchart}_{a.D_0.P.L}(\operatorname{gt}\varphi_T(\nu.b,\chi_0),j)\);
    - *(c)* for every \(n\in\mathbb{N}\), writing \(Q_n=\mathbb{C}\llbracket T\rrbracket/(T)^{n+1}\), for all ring homomorphisms \(\rho:\mathbb{C}\llbracket T\rrbracket[\varepsilon]/(\varepsilon^2)\to Q_n[\varepsilon]/(\varepsilon^2)\) and \(\kappa_0:\mathbb{C}[\varepsilon]/(\varepsilon^2)\to Q_n[\varepsilon]/(\varepsilon^2)\), and every morphism \(v_n:\operatorname{Sp}(Q_n[\varepsilon]/(\varepsilon^2))\to\bigl(\operatorname{thickObj}(\mathbb{C}\llbracket T\rrbracket,(T),n,W.t.G)\bigr).\mathrm{left}\) satisfying
      - \(\rho(\operatorname{inl}(r))=\operatorname{inl}(r\bmod (T)^{n+1})\) for all \(r\in\mathbb{C}\llbracket T\rrbracket\) and \(\rho(\varepsilon)=\varepsilon\),
      - \(\kappa_0(\operatorname{inl}(r))=\operatorname{inl}(C(r)\bmod (T)^{n+1})\) for all \(r\in\mathbb{C}\) and \(\kappa_0(\varepsilon)=\varepsilon\), and
      - \(\bigl(\operatorname{fstG}((T),n,W.t.G)\bigr).\mathrm{left}\circ v_n=v.\mathrm{left}\circ\operatorname{spMap}(\rho)\),

      one has for every \(\chi_0\in a.D_0.X\),
      \[\operatorname{GenRelR}\!\Bigl(W.w,\;\operatorname{pullGen}\bigl((W.P.U.\mathrm{gt}(n)).t(W.e(\chi_0)),\,v_n\bigr),\;\operatorname{pullGen}\bigl(\nu.s(\chi_0),\,\operatorname{spMap}(\kappa_0)\bigr)\Bigr);\]
    - *(d)* \(\top\le (W.m.\varphi\circ v.\mathrm{left})^{-1}(V)\).

    Then there exists \(\gamma_1\in\mathbb{R}\) such that for every \(w\in\mathbb{C}\) with \(\gamma_1<\operatorname{Im}(w)\) and every map \(x_F:\mathbb{C}^g\to\operatorname{Hom}(\operatorname{Sp}(\mathbb{C}),Y.\mathrm{oF}.t.G.\mathrm{left})\) satisfying, for all \(z\in\mathbb{C}^g\),
    \[Y.m_0.\mathrm{toSABMap}.\varphi\circ x_F(z) = (\mathrm{Fu.ex}(i,P_w,z)).\mathrm{left}
    \qquad\text{and}\qquad
    \operatorname{pr}_2\circ Y.\mathrm{oF}.t.G.\mathrm{hom}\circ x_F(z) = \operatorname{spMap}(b_F),\]
    one has
    \[\operatorname{SumsAt}\!\Bigl(\operatorname{snd}\bigl(\operatorname{val}_R(W.m.\varphi\circ v.\mathrm{left},V,s_V)\bigr),\;w,\;\bigl(D(\operatorname{val}_{\mathbb{C}}(Y.m.\varphi\circ x_F(\cdot),V,s_V))\bigr)_0(z_0)\Bigr).\]

*Theta-function comparison along the arc:*
24. `theta`: given:
    - a section `th : LB.Sec a.D₀.P.L`,
    - a section `σ : Out.H0 W.P.U.LG.L 1`,
    - a family `fam : ∀ α : W.P.D.toPre.X, W.P.D.toPre.SecB 1 α`,
    - a \(\mathbb{Z}\)-linear equivalence `bas : (Fin g ⊕ Fin g → ℤ) ≃ₗ[ℤ] D_i.La`,
    - a finite subset \(\mathcal{S}\subseteq\operatorname{Fin} g\),
    - a matrix \(h\in M_g(\mathbb{C})\) and a map \(\tau:\mathbb{C}\to M_g(\mathbb{C})\),
    - characteristic vectors \(c_1,c_2\in\mathbb{C}^g\),
    - line-bundle isomorphism data
      - \(\xi_2:\operatorname{LB.Iso}(W.P.U.\mathrm{LG}.L,\;Y.t.\mathrm{PP}.L.\mathrm{pull}\,W.m.\varphi)\),
      - \(\xi_1:\operatorname{LB.Iso}(Y.\mathrm{oF}.t.\mathrm{PP}.L,\;Y.t.\mathrm{PP}.L.\mathrm{pull}\,Y.m.\varphi)\),
      - \(\xi_0:\operatorname{LB.Iso}(Y.\mathrm{oF}.t.\mathrm{PP}.L,\;X^\circ.\mathrm{univ}.t.\mathrm{PP}.L.\mathrm{pull}\,Y.m_0.\mathrm{toSABMap}.\varphi)\),

    suppose that:
    1. there exists \(j\in a.D_0.P.L.\iota\) with \(\mathrm{th}.f(j)\neq 0\);
    2. for every \(n\in\mathbb{N}\), `W.P.U.toUnifPre.ExpandsAt n 1 σ fam`;
    3. for all \(j:\operatorname{Fin} 4\to W.P.D.\mathrm{toPre}.P.L.\iota\), \(j_0\in a.D_0.P.L.\iota\), and opens \(V\subseteq W.P.D.\mathrm{toPre}.P.A.\mathrm{left}\) satisfying
       - \(h_1:V\le\operatorname{wchart}_{W.P.D.\mathrm{toPre}.P.L}(\operatorname{fam}\varphi_B(0),j)\),
       - \(h_2:V\le\bigl(\operatorname{LB.div}(a.D_0.P.L.\mathrm{pull}\,W.\varphi,\,W.P.D.\mathrm{toPre}.P.L)\bigr).U(\text{const } j_0,j_1)\),
       - \(h_3:V\le W.\varphi^{-1}(a.D_0.P.L.U(j_0))\), and
       - \(\operatorname{Coh}_{W.P.D.\mathrm{toPre}.P.L}(\operatorname{fam}\varphi_B(0),j)\),

       one has in \(\Gamma(W.P.D.\mathrm{toPre}.P.A.\mathrm{left},V)\):
       \[W.\varphi^*_{h_3}(\mathrm{th}.f(j_0))
       =\operatorname{resG}(h_2)\bigl((W.w.s(\text{const } j_0,j_1)).\mathrm{val}\bigr)\cdot\operatorname{resG}(h_1)\bigl((\mathrm{fam}\,0).f(j)\bigr);\]
    4. for all \(u_1,u_2\in\mathbb{Z}^g\oplus\mathbb{Z}^g\), \(D_i.\mathrm{EF}(\mathrm{bas}(u_1),\mathrm{bas}(u_2))=-\operatorname{omegaStd}(u_1,u_2)\);
    5. for all \(u_1\in\mathbb{Z}^g\oplus\mathbb{Z}^g\), \(y(\mathrm{bas}(u_1))=0\iff\forall k\in\mathcal{S},\,u_1(\mathrm{inr}(k))=0\);
    6. for all \(w\in\mathbb{C}\) and \(k\in\operatorname{Fin} g\), writing \(\mathbf{e}_k\in\mathbb{Z}^g\) for the \(k\)-th standard basis vector (and also its image in \(\mathbb{C}^g\)),
       \[h\cdot P_w(\mathrm{bas}(\mathbf{e}_k,0))=\mathbf{e}_k
       \qquad\text{and}\qquad
       h\cdot P_w(\mathrm{bas}(0,\mathbf{e}_k))=\tau(w)\cdot\mathbf{e}_k;\]
    7. for all \(k\in\operatorname{Fin} g\), \(c_{1,k}\in\{0,\tfrac{1}{2}\}\) and \(c_{2,k}\in\{0,\tfrac{1}{2}\}\);
    8. `IsRigIso W.m.cm W.P.U.LG Y.t.PP ξ₂`, `IsRigIso Y.m.cm Y.oF.t.PP Y.t.PP ξ₁`, and `IsRigIso Y.m0.toSABMap.cm Y.oF.t.PP Xo.univ.t.PP ξ₀`;
    9. there exist \(w\in\mathbb{C}\) with \(\gamma_0<\operatorname{Im}(w)\) and a frame \(\mathrm{fr}\) such that
       \[\operatorname{IsThetaFrameAt}\!\Bigl(X^\circ.\mathrm{univ}.t.\mathrm{PP},\;\mathrm{Fu}.u(i)(P_w),\;z\mapsto(\mathrm{Fu.ex}(i,P_w,z)).\mathrm{left},\;z\mapsto\operatorname{thetaChar}(\tau(w),c_1,c_2,h\cdot z),\;\mathrm{fr}\Bigr).\]

    Then there exists \(\kappa\in\mathbb{C}\) such that:
    - *(a)* \(\kappa\neq 0\);
    - *(b)* for every \(k\in\mathcal{S}\), \(c_{1,k}=0\);
    - *(c)* for every \(w\in\mathbb{C}\) with \(\gamma_0<\operatorname{Im}(w)\),
      \[\operatorname{IsFnInRigFrame}\!\Bigl(a.D_0,\;z\mapsto(\mathrm{ex}_0(z)).b.\mathrm{left},\;\mathrm{th},\;z\mapsto\kappa\cdot\operatorname{thetaCharOff}_{\mathcal{S}}(\tau(w),c_1,c_2,h\cdot z)\Bigr);\]
    - *(d)* for every open \(U\subseteq Y.X\), every family \(s_{\mathrm{sec}}\in\operatorname{secOn}(Y.t.\mathrm{PP}.L,Y.t.G.\mathrm{hom}^{-1}(U))\), and every formal power series \(r\in\mathbb{C}\llbracket T\rrbracket\) satisfying \(\top\le\chi^{-1}(U)\) and such that for all \(j\in Y.t.\mathrm{PP}.L.\iota\), \(k\in W.P.U.\mathrm{LG}.L.\iota\), and opens \(V\subseteq W.t.G.\mathrm{left}\) with
      - \(h_1:V\le W.m.\varphi^{-1}\bigl(Y.t.G.\mathrm{hom}^{-1}(U)\cap Y.t.\mathrm{PP}.L.U(j)\bigr)\),
      - \(h_2:V\le\bigl(\operatorname{LB.div}(Y.t.\mathrm{PP}.L.\mathrm{pull}\,W.m.\varphi,\,W.P.U.\mathrm{LG}.L)\bigr).U(\text{const } j,k)\),
      - \(h_3:V\le\operatorname{wchart}_{W.P.U.\mathrm{LG}.L}(\text{const }\operatorname{id}_{W.t.G.\mathrm{left}},\text{const } k)\),

      one has in \(\Gamma(W.t.G.\mathrm{left},V)\):
      \[W.m.\varphi^*_{h_1}(s_{\mathrm{sec}}(j))
      =\operatorname{resG}(h_2)\bigl((\xi_2.s(\text{const } j,k)).\mathrm{val}\bigr)\cdot\operatorname{constFn}(W.t.G.\mathrm{hom},V,r)\cdot\operatorname{resG}(h_3)\bigl(\sigma.f(\text{const } k)\bigr),\]
      there exists \(\gamma_1\in\mathbb{R}\) such that for every \(w\in\mathbb{C}\) with \(\gamma_1<\operatorname{Im}(w)\), there exists \(r_w\in\mathbb{C}\) satisfying `SumsAt r w r_w` and such that for every frame \(\mathrm{fr}\) satisfying
      \[\operatorname{IsThetaFrameAt}\!\Bigl(X^\circ.\mathrm{univ}.t.\mathrm{PP},\;\mathrm{Fu}.u(i)(P_w),\;z\mapsto(\mathrm{Fu.ex}(i,P_w,z)).\mathrm{left},\;z\mapsto\operatorname{thetaChar}(\tau(w),c_1,c_2,h\cdot z),\;\mathrm{fr}\Bigr),\]
      every \(z\in\mathbb{C}^g\), every \(x:\operatorname{Sp}(\mathbb{C})\to Y.\mathrm{oF}.t.G.\mathrm{left}\), and all indices \(j\in Y.t.\mathrm{PP}.L.\iota\), \(k\in Y.\mathrm{oF}.t.\mathrm{PP}.L.\iota\), and \(j_0\in X^\circ.\mathrm{univ}.t.\mathrm{PP}.L.\iota\) satisfying
      - \(Y.m_0.\mathrm{toSABMap}.\varphi\circ x = (\mathrm{Fu.ex}(i,P_w,z)).\mathrm{left}\),
      - \(\operatorname{pr}_2\circ Y.\mathrm{oF}.t.G.\mathrm{hom}\circ x = \operatorname{spMap}(b_F)\),
      - \(\top\le x^{-1}\bigl(\operatorname{LB.div}(Y.t.\mathrm{PP}.L.\mathrm{pull}\,Y.m.\varphi,\,Y.\mathrm{oF}.t.\mathrm{PP}.L).U(\text{const } j,k)\bigr)\),
      - \(\top\le x^{-1}\bigl(\operatorname{LB.div}(X^\circ.\mathrm{univ}.t.\mathrm{PP}.L.\mathrm{pull}\,Y.m_0.\mathrm{toSABMap}.\varphi,\,Y.\mathrm{oF}.t.\mathrm{PP}.L).U(\text{const } j_0,k)\bigr)\),

      one has in \(\mathbb{C}\):
      \[\operatorname{val}_{\mathbb{C}}\bigl(x,(\xi_0.s(\text{const } j_0,k)).\mathrm{val}\bigr)\cdot\operatorname{val}_{\mathbb{C}}\bigl(Y.m.\varphi\circ x,s_{\mathrm{sec}}(j)\bigr)
      =\operatorname{val}_{\mathbb{C}}\bigl(x,(\xi_1.s(\text{const } j,k)).\mathrm{val}\bigr)\cdot\Bigl(\kappa\cdot r_w\cdot\operatorname{thetaChar}(\tau(w),c_1,c_2,h\cdot z)\cdot\mathrm{fr}_{j_0}(z)\Bigr).\]
      (In this equation, each \(\operatorname{val}_{\mathbb{C}}\) is evaluated on the open domain of the corresponding section: the respective `LB.div` chart for \(\xi_0.s\) and \(\xi_1.s\), and \(Y.t.G.\mathrm{hom}^{-1}(U)\cap Y.t.\mathrm{PP}.L.U(j)\) for \(s_{\mathrm{sec}}(j)\), returning \(0\) if \(Y.m.\varphi\circ x\) does not land in that open.)

---

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ToroidalArchimedeanCondition -->
**Proposition 14 (Toroidal archimedean condition).** *(Stated here as a proposition with no proof in this module.)* For all:
- CM number fields \(E\) with host datum \(H\), PEL datum \(D\), level structure \(l\), moduli scheme \(X^\circ\), and coefficient datum \(c\);
- commutative rings \(O\), ring homomorphisms \(\beta:O\to F_c\), and models \(Y\) of \(X^\circ\) over \((c,\beta)\);
- field embeddings \(b_F:F_c\to\mathbb{C}\);
- algebra structures `Algebra (FractionRing ℂ) ℂ` forming a scalar tower \(\mathbb{C}\to\operatorname{Frac}(\mathbb{C})\to\mathbb{C}\) (`IsScalarTower ℂ (FractionRing ℂ) ℂ`, so the map \(\operatorname{Frac}(\mathbb{C})\to\mathbb{C}\) is the canonical inverse of \(\mathbb{C}\to\operatorname{Frac}(\mathbb{C})\));
- arc inputs \(a:\operatorname{ArcIn}(D,l,\beta,\mathbb{C},b_F\circ\beta)\), formal arcs \(\chi:\operatorname{Sp}(\mathbb{C}\llbracket T\rrbracket)\to Y.X\), and witnesses \(W:\operatorname{ArcWit}(Y,a,(T),C,T,\chi)\);
- natural numbers \(g\in\mathbb{N}\), type maps \(\mathrm{ty}:\operatorname{Fin} g\to(E\hookrightarrow\mathbb{C})\), and complex family uniformizations `Fu : FamilyUnif Xo (b_F ∘ incl_c) ty`,

if all five hypotheses hold:
1. \(b_F\bigl(\mathrm{incl}_c((\mathrm{baseKA}\,l).\rho)\bigr)=\rho_0\);
2. `IsTypeFn H D.p D.q ty`;
3. there exist \(r_*,z_*\in O\) such that \((\beta(r_*):\mathbb{C})=\rho_0\) and \((\beta(z_*):\mathbb{C})=\zeta_{l.A}\) (via the subfield inclusion \(F_c\subseteq\mathbb{C}\));
4. \(Y.s\circ\chi = \operatorname{spMap}(b_F\circ\beta)\circ\operatorname{spMap}(C)\);
5. for every point \(x\in\operatorname{Sp}(\mathbb{C}\llbracket T\rrbracket)\), if \(T\notin x.\mathrm{asIdeal}\) (i.e. \(x\) is the generic point \((0)\)), then \(\chi(x)\in\operatorname{range}(Y.j)\),

then there exists a holomorphic arc uniformization datum `HolArc Y b_F a χ W Fu` (`Nonempty (HolArc Y b_F a χ W Fu)`).
