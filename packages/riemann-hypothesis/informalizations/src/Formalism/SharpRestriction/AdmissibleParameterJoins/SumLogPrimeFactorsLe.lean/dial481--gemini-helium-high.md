---
module: "src/Formalism/SharpRestriction/AdmissibleParameterJoins/SumLogPrimeFactorsLe.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes the global slope-comparison bound linking the modified Hermitian lattices \(N_u\) to the reference lattices \(\widehat N_u\) over a totally complex Galois number field, together with all algebraic, place-theoretic, prime-sum, and asymptotic scale estimates needed to prove it. The argument proceeds in four steps: first, scaling a Hermitian lattice by a nonzero integral or fractional ideal shifts its normalized slope by \(-2\log(\text{norm})/[K:\mathbb Q]\); second, for any rational prime \(p\), the sum of the logarithmic weights of finite places above \(p\) is bounded by \(\log p\), which combines with Chebyshev's primorial bound \(\sum_{p\le Q}\log p \le Q\log 4\) and the divisor bound \(\sum_{p\mid a_0}\log p \le \log a_0\) to control finite sums of logarithmic weights; third, rounding the fractional ideal exponents produces an error controlled by the finite set of places where the exponent sum \(\mathcal L.\mathrm{sg}(u,w)\) is nonzero, whose residue characteristics either lie below the scale cutoff \(X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\) or belong to the bad prime set \(\{T_u, g_{D,0}, g_{D,1}, d_D\} \cup \{p : p \mid D_{\Gamma,u}\}\); finally, explicit asymptotic size bounds convert these logarithmic terms into a constant multiple of \(X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\), yielding the family-level slope-comparison condition \(\mathrm{LinkMu}\) from either five modular hypotheses or the divisibility link \(\mathrm{LinkDIV}\) plus lattice fullness.

## Notation and Background

We collect all background objects and conventions used throughout this exposition. Every definition below reflects the exact mathematical specification of the module and its dependencies.

### Number fields, places, and ideal weights

Let \(K\) be a number field with ring of integers \(\mathcal O_K\), degree \(d_K := [K:\mathbb Q] > 0\), and discriminant \(\Delta_K \in \mathbb Z\). Denote by \(\operatorname{Spec}^1(\mathcal O_K)\) the set of height-one prime ideals (nonzero prime ideals) of \(\mathcal O_K\), and by \(\Sigma_\infty(K)\) the finite set of infinite (Archimedean) places of \(K\). For each \(v \in \Sigma_\infty(K)\), write \(\sigma_v : K \hookrightarrow \mathbb C\) for the chosen complex embedding representing \(v\).

- **Ideal and fractional ideal norms.** For an ideal \(\mathfrak b \subseteq \mathcal O_K\), write \(N(\mathfrak b) \in \mathbb N\) for its absolute ideal norm (which is \(0\) iff \(\mathfrak b = (0)\), and satisfies \(N((r)) = |N_{K/\mathbb Q}(r)|\) for \(r \in \mathcal O_K\)). Let \(\mathcal O_K^\circ := \mathcal O_K \setminus \{0\}\). For a fractional ideal \(\mathfrak I\) of \(\mathcal O_K\) in \(K\) with respect to \(\mathcal O_K^\circ\), write \(N_{\mathrm{fr}}(\mathfrak I) \in \mathbb Q_{\ge 0}\) for its absolute norm; it satisfies
  \[
  N_{\mathrm{fr}}(\mathfrak I) = \frac{N(\mathfrak n_{\mathfrak I})}{N((\delta_{\mathfrak I}))},
  \]
  where \(\delta_{\mathfrak I} \in \mathcal O_K^\circ\) is the denominator `I.den` and \(\mathfrak n_{\mathfrak I} \subseteq \mathcal O_K\) is the numerator ideal `I.num` satisfying \(\delta_{\mathfrak I}\cdot \mathfrak I = \mathfrak n_{\mathfrak I}\) as \(\mathcal O_K\)-submodules of \(K\).
- **Ramification, inertia, and logarithmic weights.** For \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_K)\), write
  \[
  e_K(\mathfrak w) := e(\mathfrak w / \mathbb Z) \in \mathbb N,
  \qquad
  f_K(\mathfrak w) := f(\mathfrak w / \mathbb Z) \in \mathbb N
  \]
  for the ramification index and inertia degree of \(\mathfrak w\) over \(\mathbb Z\) (i.e., over the comap \(\mathfrak w \cap \mathbb Z\)), and define the normalized logarithmic weight
  \[
  \mathrm{lw}_K(\mathfrak w) := \frac{\log N(\mathfrak w)}{d_K} \in \mathbb R.
  \]
- **Additive valuation.** For \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_K)\) and \(z \in K\), let \(\operatorname{val}_{\mathfrak w}(z) \in \mathbb Z_{\mathrm{m}}^0\) be the multiplicative \(\mathfrak w\)-adic valuation on \(K\), and define the additive valuation
  \[
  v_{\mathfrak w}^{\mathrm{add}}(z) := -\log_0(\operatorname{val}_{\mathfrak w}(z)) \in \mathbb Z,
  \]
  where \(\log_0\) is the logarithm map from \(\mathbb Z_{\mathrm{m}}^0\) to \(\mathbb Z\) (taking \(0\) to \(0\) and \(\exp(k)\) to \(k\)).

### Hermitian lattices and normalized slopes

In the slope-scaling results, assume \(K\) is totally complex and equipped with a ring involution \(\star : K \to K\). Let \(V\) be a \(K\)-vector space carrying a compatible \(\mathcal O_K\)-module structure (scalar tower \(\mathcal O_K \hookrightarrow K\)), let \(\Omega\) be a finite index set with decidable equality, and let \(\beta = (\beta_\omega)_{\omega \in \Omega}\) be a \(K\)-basis of \(V\). (In particular, \(V\) is finite-dimensional over \(K\).) Let \(\mathbf X = (\mathbf X_v)_{v \in \Sigma_\infty(K)}\) be a family of complex \(\Omega \times \Omega\) matrices.

- **Realization into Euclidean space.** Let \(\mathcal E := \mathbb R^{\Sigma_\infty(K) \times \Omega \times \{0,1\}}\) with the standard Euclidean inner product. For \(v \in \Sigma_\infty(K)\) and \(z \in V\), define the embedded coordinate vector \(\mathrm{vec}_v(\beta, z)_\omega := \sigma_v(\beta^*(z)_\omega) \in \mathbb C\) and the frame-coordinate vector \(\mathrm{fc}_v(\beta, \mathbf X, z) := \mathbf X_v^{-1}\,\mathrm{vec}_v(\beta, z) \in \mathbb C^\Omega\) (using the nonsingular matrix inverse). The additive realization homomorphism \(\rho_{\beta,\mathbf X} : V \to \mathcal E\) sends \(z \in V\) to the tuple whose \((v, \omega, 0)\)-entry is \(\operatorname{Re}(\mathrm{fc}_v(\beta, \mathbf X, z)_\omega)\) and whose \((v, \omega, 1)\)-entry is \(\operatorname{Im}(\mathrm{fc}_v(\beta, \mathbf X, z)_\omega)\).
- **Underlying \(\mathbb Z\)-lattice, covolume, degree, and slope.** For an \(\mathcal O_K\)-submodule \(M \subseteq V\), let
  \[
  \Lambda_{\mathbb Z}(\rho_{\beta,\mathbf X}, M) := \rho_{\beta,\mathbf X}(M) \subseteq \mathcal E
  \]
  viewed as a \(\mathbb Z\)-submodule, and define its \(K\)-rank by
  \[
  \operatorname{rk}_K(M) := \dim_K \operatorname{span}_K(M) \in \mathbb N.
  \]
  For any \(\mathbb Z\)-submodule \(\Lambda \subseteq \mathcal E\), let \(\operatorname{rk}_{\mathbb Z}(\Lambda) := \operatorname{rank}_{\mathbb Z}(\Lambda) \in \mathbb N\), and define \(\operatorname{covol}(\Lambda)\) to be \(\sqrt{\det \mathrm{Gram}(\gamma)}\) for a \(\mathbb Z\)-basis \(\gamma\) of \(\Lambda\) when \(\Lambda\) has the discrete topology (and \(0\) otherwise). Set \(\operatorname{deg}(\Lambda) := -\log\operatorname{covol}(\Lambda)\) and \(\operatorname{slope}(\Lambda) := \operatorname{deg}(\Lambda) / \operatorname{rk}_{\mathbb Z}(\Lambda)\) (with real division by \(0\) equal to \(0\)). Write \(\operatorname{rk}(\rho_{\beta,\mathbf X}, M) := \operatorname{rk}_{\mathbb Z}(\Lambda_{\mathbb Z}(\rho_{\beta,\mathbf X}, M))\) and \(\operatorname{slope}(\rho_{\beta,\mathbf X}, M) := \operatorname{slope}(\Lambda_{\mathbb Z}(\rho_{\beta,\mathbf X}, M))\).
- **Normalized slope.** Define
  \[
  \mu_{\beta,\mathbf X}(M) := 2\,\operatorname{slope}(\rho_{\beta,\mathbf X}, M) - \log 2 + \frac{\log|\Delta_K|}{d_K} \in \mathbb R.
  \]
  (Note that for a totally complex number field \(K\) with \(\Delta_K \ne 0\), this definition is simply the linear shift of \(2\operatorname{slope}\) by the field constant \(-\log 2 + (\log|\Delta_K|)/d_K\).)
- **Background lattice facts used in proofs.** We rely on the following previously established facts:
  1. If \(\det(\mathbf X_v) \in \mathbb C^\times\) for all \(v \in \Sigma_\infty(K)\), then \(\rho_{\beta,\mathbf X}\) is injective; moreover, for every finitely generated \(\mathcal O_K\)-submodule \(M \subseteq V\), \(\Lambda_{\mathbb Z}(\rho_{\beta,\mathbf X}, M)\) has the discrete topology and satisfies \(\operatorname{rk}(\rho_{\beta,\mathbf X}, M) = d_K \cdot \operatorname{rk}_K(M)\).
  2. For any discrete \(\mathbb Z\)-submodule \(\Lambda \subseteq \mathcal E\), \(\operatorname{covol}(\Lambda) > 0\).
  3. If \(\Lambda_1 \le \Lambda_2\) are \(\mathbb Z\)-submodules of \(\mathcal E\) with \(\Lambda_2\) discrete and \(\operatorname{rk}_{\mathbb Z}(\Lambda_1) = \operatorname{rk}_{\mathbb Z}(\Lambda_2)\), then \(\operatorname{covol}(\Lambda_1) = [\Lambda_2 : \Lambda_1]\cdot\operatorname{covol}(\Lambda_2)\), where \([\Lambda_2 : \Lambda_1]\) denotes the additive group relative index.
  4. For any nonzero ideal \(\mathfrak b \subseteq \mathcal O_K\) and any \(\mathcal O_K\)-submodule \(M \subseteq V\) (with \(V\) finite-dimensional over \(K\)), \(\operatorname{span}_K(\mathfrak b M) = \operatorname{span}_K(M)\). If in addition \(K\) is totally complex with involution and \(M\) is finitely generated, then \([M : \mathfrak b M] = N(\mathfrak b)^{\operatorname{rk}_K(M)}\).
- **Hermitian lattice records.** A Hermitian lattice record \(H\) over \(K\) (Lean: `HLat K`) bundles a \(K\)-vector space \(H.V\) with compatible \(\mathcal O_K\)-module structure, a finite decidable index set \(H.\iota\), a \(K\)-basis \(H.b\) of \(H.V\), a family of complex matrices \(H.X : \Sigma_\infty(K) \to M_{H.\iota}(\mathbb C)\), and an \(\mathcal O_K\)-submodule \(H.L \subseteq H.V\). Its rank and normalized slope are
  \[
  H.\mathrm{rank} := \operatorname{rk}_K(H.L),
  \qquad
  H.\mu := \mu_{H.b,\,H.X}(H.L).
  \]

### Scales, ranks, global data, and families

- **Scale parameters.** A scale structure \(s\) (Lean: `Scale`) consists of real numbers \(x_s, \varepsilon_s, J_s\) satisfying
  \[
  x_s > 1, \qquad 0 < \varepsilon_s < \frac{1}{52}, \qquad J_s \ge 1.
  \]
  Its derived quantities are:
  \[
  L_s := x_s^{\varepsilon_s}, \qquad
  b_s := e^{L_s}, \qquad
  a_s := x_s b_s, \qquad
  X'_s := \exp\!\bigl(x_s^{\varepsilon_s/3}\bigr),
  \]
  \[
  b'_s := \frac{a_s}{X'_s}, \qquad
  w''_s(r_0) := \frac{b'_s}{x_s r_0}, \qquad
  X''_s(r_0) := \frac{a_s}{w''_s(r_0)} \qquad (r_0 \in \mathbb N).
  \]
  (Note that Lean's real division by \(0\) is \(0\), so \(X''_s(0) = 0\).)
- **Rank parameters.** A rank structure \(R\) (Lean: `Ranks`) extends a frame with a natural number \(\operatorname{ord}_R \in \mathbb N\) and includes natural numbers \(k_R, m_R, t_R \in \mathbb N\) satisfying: \(k_R\) and \(m_R\) are even, \(t_R\) is odd, \(2 \le m_R\), \(m_R + 3 \le k_R\), \(k_R + m_R - 1 + 5 \le t_R\), \(3m_R < t_R\), \(m_R \le 2\operatorname{ord}_R \le k_R\), and \(m_R^2 \le k_R + m_R(t_R + 1)\). Its derived quantities used here are
  \[
  n_R := \operatorname{ord}_R, \qquad
  f_R := 2 n_R, \qquad
  N_R(j) := k_R + j(t_R + 1) \quad (j \in \mathbb N).
  \]
- **Global datum \(D\).** A global datum \(D\) (Lean: `D7`) bundles:
  - rank parameters \(D.R\);
  - a host datum \(D.\mathrm{host}\) containing a prime \(d_D := D.\mathrm{host}.d \in \mathbb N\) and two distinct primes \(g_{D,0} := D.\mathrm{host}.g(0)\) and \(g_{D,1} := D.\mathrm{host}.g(1)\) in \(\mathbb N\);
  - row data \(D.\mathrm{what}_2\) comprising a totally complex Galois number field \(\mathbb L_D := D.\mathrm{what}_2.LL\) (with ring involution \(\star\)), a finite word type \(\mathcal W_D := D.\mathrm{what}_2.\mathrm{Word}\), and a place structure \(D.\mathrm{what}_2.\mathrm{places}\) with place type \(\mathrm{Pl}_D\), additive valuations \(\mathrm{val}_w : \mathbb L_D \to \mathbb Z \cup \{\infty\}\), prime residue characteristics \(\mathrm{resChar}(w) \in \mathbb N\) (`resChar_prime`), and positive ramification indices \(\mathrm{ramIdx}(w) \in \mathbb N\) (`ramIdx_pos`) satisfying
    \[
    \mathrm{val}_w(\mathrm{resChar}(w)) = \mathrm{ramIdx}(w) \quad \text{in } \mathbb Z \cup \{\infty\}
    \]
    (`val_resChar`);
  - a bijection \(\mathrm{plEq}_D : \mathrm{Pl}_D \xrightarrow{\sim} \operatorname{Spec}^1(\mathcal O_{\mathbb L_D})\) satisfying \(\mathrm{val}_w(z) = v_{\mathrm{plEq}_D(w)}^{\mathrm{add}}(z)\) for all \(z \in \mathbb L_D \setminus \{0\}\) (`val_eq`) and \(\mathrm{ramIdx}(w) = e_{\mathbb L_D}(\mathrm{plEq}_D(w))\) (`ram_eq`);
  - a division datum \(D.\mathrm{div}\) providing for each \(u \in \mathcal W_D\) a Hermitian lattice record \(N_u := D.\mathrm{div}.\mathrm{Nu}(u)\) over \(\mathbb L_D\) whose frame matrices satisfy \(\det(N_u.X_v) \in \mathbb C^\times\) for every \(v \in \Sigma_\infty(\mathbb L_D)\) (`div_good.2`);
  - member records \(D.\mathrm{mem}(u)\) for each \(u \in \mathcal W_D\), each containing a prime \(T_u := (D.\mathrm{mem}\,u).A.T \in \mathbb N\) and a positive natural number \(D_{\Gamma,u} := (D.\mathrm{mem}\,u).C.\mathrm{DGam} > 0\).

  Define the finite set of lift indices \(\mathrm{lifts}(D) := \{j \in \mathbb N : 1 \le j \le m_{D.R}\}\).
- **Size datum \(\mathcal L\) for \(D\).** A size datum \(\mathcal L\) (Lean: `SizeData₂ D`) carries:
  - a scale structure \(\mathcal L.\mathrm{sc}\);
  - a positive real parameter \(\eta_{\mathcal L} := \mathcal L.\mathrm{etaSz} > 0\);
  - a finite set of places \(\mathcal L.\mathrm{supp} \subseteq \mathrm{Pl}_D\);
  - real-valued functions \(\mathcal L.\mathrm{gain}(j, w)\), \(\mathcal L.F(j, w)\), and \(\mathcal L.E(u, j, w)\) for \(u \in \mathcal W_D\), \(j \in \mathbb N\), \(w \in \mathrm{Pl}_D\), vanishing for \(w \notin \mathcal L.\mathrm{supp}\), such that (`F_above`) \(\mathcal L.F(j, w) = 0\) whenever
    \[
    X''_{\mathcal L.\mathrm{sc}}(n_{D.R}) < \mathrm{resChar}(w), \qquad
    \mathrm{resChar}(w) \notin \{g_{D,0}, g_{D,1}\}, \qquad
    \mathrm{resChar}(w) \ne d_D;
    \]
  - a subset \(\mathcal L.\mathrm{drop} \subseteq \mathbb N\), defining
    \[
    \mathcal L.\mathrm{gainD}(j, w) :=
    \begin{cases}
    0, & \mathrm{resChar}(w) \in \mathcal L.\mathrm{drop},\\
    \mathcal L.\mathrm{gain}(j, w), & \mathrm{resChar}(w) \notin \mathcal L.\mathrm{drop},
    \end{cases}
    \]
    and the exponent sum
    \[
    \mathcal L.\mathrm{sg}(u, w) := \sum_{j \in \mathrm{lifts}(D)} \bigl(\mathcal L.\mathrm{gainD}(j, w) + \mathcal L.F(j, w) - \mathcal L.E(u, j, w)\bigr);
    \]
  - for each \(w \in \mathrm{Pl}_D\) and \(y \in \mathbb R\), the logarithmic weight, unrounded scaling factor, and size contribution
    \[
    \mathrm{lwP}(w) := \mathrm{lw}_{\mathbb L_D}(\mathrm{plEq}_D(w)), \qquad
    \mathrm{ur}_D(w, y) := \mathrm{ramIdx}(w) \cdot y, \qquad
    \mathrm{sz}(w, y) := 2\,\mathrm{lwP}(w)\,\mathrm{ur}_D(w, y);
    \]
  - the fractional ideal of \(\mathcal O_{\mathbb L_D}\) in \(\mathbb L_D\) given by
    \[
    \mathfrak I_u := \mathrm{DV.Iu}(D, \mathcal L, u) := \prod_{w \in \mathcal L.\mathrm{supp}} \bigl(\mathrm{plEq}_D(w)\bigr)^{-\lfloor \mathrm{ur}_D(w,\,\mathcal L.\mathrm{sg}(u, w)) \rfloor},
    \]
    where each prime ideal \(\mathrm{plEq}_D(w)\) is viewed as a fractional ideal and the integer exponent is negated floor;
  - for each \(u \in \mathcal W_D\), an \(\mathcal O_{\mathbb L_D}\)-submodule \(\mathcal L.\mathrm{NuLat}(u) \subseteq N_u.V\), and the modified Hermitian lattice record \(\widehat N_u := \mathcal L.\mathrm{NuH}(u)\) obtained from \(N_u\) by replacing \(N_u.L\) with \(\mathcal L.\mathrm{NuLat}(u)\);
  - the small exponent \(\theta_{\mathcal L} := \mathrm{szTh}(\mathcal L) := \varepsilon_{\mathcal L.\mathrm{sc}} / 100\).
- **Key predicates on \((D, \mathcal L)\).**
  - \(\mathrm{DV.NprimeDef}(D, \mathcal L)\): for every \(u \in \mathcal W_D\),
    \[
    N_u.L = \operatorname{span}_{\mathcal O_{\mathbb L_D}}\bigl\{a \cdot y : a \in \mathfrak I_u,\; y \in \mathcal L.\mathrm{NuLat}(u)\bigr\}.
    \]
  - \(\mathcal L.\mathrm{ZeroAbove}\): for every \(u \in \mathcal W_D\), every \(j \in \mathrm{lifts}(D)\), and every \(w \in \mathrm{Pl}_D\), if
    \[
    X''_{\mathcal L.\mathrm{sc}}(n_{D.R}) < \mathrm{resChar}(w),\quad
    \mathrm{resChar}(w) \ne T_u,\quad
    \mathrm{resChar}(w) \notin \{g_{D,0}, g_{D,1}\},\quad
    \mathrm{resChar}(w) \ne d_D,\quad
    \mathrm{resChar}(w) \nmid D_{\Gamma, u},
    \]
    then \(\mathcal L.\mathrm{gain}(j, w) = 0\) and \(\mathcal L.E(u, j, w) = 0\).
  - \(\mathrm{FactDGam}(D, C)\) (for \(C \in \mathbb R\)): for every \(u \in \mathcal W_D\),
    \[
    \log D_{\Gamma, u} \le C \cdot f_{D.R} \cdot N_{D.R}(m_{D.R}) \cdot \log\bigl(f_{D.R} \cdot N_{D.R}(m_{D.R})\bigr).
    \]
  - The individual size conditions extracted from \(\mathrm{SizesAt}(\mathcal L)\) are:
    - \(\mathrm{SizeN}(\mathcal L)\): \(x_{\mathcal L.\mathrm{sc}}^{2 + 8\varepsilon_{\mathcal L.\mathrm{sc}} - \theta_{\mathcal L}} \le n_{D.R} \le x_{\mathcal L.\mathrm{sc}}^{2 + 8\varepsilon_{\mathcal L.\mathrm{sc}} + \theta_{\mathcal L}}\).
    - \(\mathrm{SizeEta}(\mathcal L)\): includes \(t_{D.R} \le \eta_{\mathcal L}\) and \(\log \eta_{\mathcal L} \le x_{\mathcal L.\mathrm{sc}}^{\varepsilon_{\mathcal L.\mathrm{sc}}/4}\) (among seven other bounds not invoked in this module).
    - \(\mathrm{SizeNodes}(\mathcal L)\): includes \(N_{D.R}(m_{D.R}) \cdot m_{D.R}^{10} \le \eta_{\mathcal L} / m_{D.R}\) (among six other bounds not invoked here).
    - \(\mathrm{SizeQD}(\mathcal L)\): includes \(\log d_D \le x_{\mathcal L.\mathrm{sc}}^{\varepsilon_{\mathcal L.\mathrm{sc}}/5 + \theta_{\mathcal L}}\) (among seven other bounds not invoked here).
    - \(\mathrm{SizeG}(\mathcal L)\): for all \(i, j' \in \{0, 1\}\), \(((k_{D.R} b_{\mathcal L.\mathrm{sc}})^8 \le g_{D,i} \le 2 g_{D,j'})\) and \(\log g_{D,i} \le x_{\mathcal L.\mathrm{sc}}^{\theta_{\mathcal L}} L_{\mathcal L.\mathrm{sc}}\).
    - \(\mathrm{SizeTu}(\mathcal L)\): for all \(u \in \mathcal W_D\), \(\log T_u \le x_{\mathcal L.\mathrm{sc}}^{\theta_{\mathcal L}} m_{D.R} L_{\mathcal L.\mathrm{sc}}\).
  - \(D.\mathrm{NuFull}\): for every \(u \in \mathcal W_D\), \(N_u.L\) is finitely generated over \(\mathcal O_{\mathbb L_D}\) and \(\operatorname{span}_{\mathbb L_D}(N_u.L) = N_u.V\).
- **Parameterized families \(\mathcal F\).** For \(\varepsilon \in \mathbb R\), a family \(\mathcal F\) (Lean: `FamP eps`) provides a threshold \(x_1 > 1\), index types \(\mathcal I_{\mathcal F}(x)\) for each \(x \in \mathbb R\), global data \(D_{\mathcal F}(x, i)\) and size data \(\mathcal L_{\mathcal F}(x, i)\) for each \(x \in \mathbb R\) and \(i \in \mathcal I_{\mathcal F}(x)\), such that for all \(x > x_1\) and \(i \in \mathcal I_{\mathcal F}(x)\), both \(\mathrm{SizesAt}(\mathcal L_{\mathcal F}(x, i))\) (hence in particular \(\mathrm{SizeN}\), \(\mathrm{SizeEta}\), \(\mathrm{SizeNodes}\), \(\mathrm{SizeQD}\), and \(\mathrm{SizeG}\)) and \(\mathrm{DV.NprimeDef}(D_{\mathcal F}(x, i), \mathcal L_{\mathcal F}(x, i))\) hold (along with additional family fields not used here).
  - \(\mathrm{NuFullF}(\mathcal F)\): there exists \(x_0 \in \mathbb R\) such that for all \(x \ge x_0\) and \(i \in \mathcal I_{\mathcal F}(x)\), \(D_{\mathcal F}(x, i).\mathrm{NuFull}\) holds.
  - \(\mathrm{LinkMu}(\mathcal F)\): there exist \(C, x_0 \in \mathbb R\) such that for all \(x \ge x_0\), all \(i \in \mathcal I_{\mathcal F}(x)\), and all words \(u\) of \(D_{\mathcal F}(x, i)\),
    \[
    \Bigl| N_u.\mu - \widehat N_u.\mu - \sum_{w \in \mathcal L_{\mathcal F}(x,i).\mathrm{supp}} \mathrm{sz}\bigl(w, \mathcal L_{\mathcal F}(x,i).\mathrm{sg}(u, w)\bigr) \Bigr| \le C \cdot X''_{\mathcal L_{\mathcal F}(x,i).\mathrm{sc}}\bigl(n_{D_{\mathcal F}(x,i).R}\bigr).
    \]
  - \(\mathrm{LinkDIV}(\mathcal F, C_{\mathrm{abs}}, C_H)\): there exist \(C, x_0 \in \mathbb R\) such that for all \(x \ge x_0\) and \(i \in \mathcal I_{\mathcal F}(x)\), a conjunction of nine divisibility-link properties holds for \(\mathcal L_{\mathcal F}(x, i)\), the third of which is \(\mathcal L_{\mathcal F}(x, i).\mathrm{ZeroAbove}\).

## Section 1. Lattice Scaling and Places Above a Prime

In the first three results, \(K\) is a totally complex number field with ring involution \(\star\), \(V\) is a \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, \(\Omega\) is a finite index set with decidable equality, and \(\beta\) is a \(K\)-basis of \(V\) indexed by \(\Omega\). In particular, \(V\) is finite-dimensional over \(K\).

<!-- lean: Formalism.MainNotions.J.rkK_pos -->
**Lemma 1 (Positivity of rank for nonzero submodules).** Let \(M \subseteq V\) be an \(\mathcal O_K\)-submodule. If \(M \ne \{0\}\), then \(\operatorname{rk}_K(M) > 0\).

*Proof.* Since \(V\) is finite-dimensional over \(K\), the subspace \(\operatorname{span}_K(M)\) is finite-dimensional over \(K\), so \(\operatorname{rk}_K(M) = \dim_K \operatorname{span}_K(M) = 0\) holds if and only if \(\operatorname{span}_K(M) = \{0\}\). If \(\operatorname{span}_K(M) = \{0\}\), then \(M \subseteq \operatorname{span}_K(M) = \{0\}\), contradicting \(M \ne \{0\}\). Hence \(\operatorname{rk}_K(M) > 0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.mu_smul_ideal -->
**Proposition 2 (Slope shift under multiplication by a nonzero integral ideal).** Let \(\mathbf X : \Sigma_\infty(K) \to M_\Omega(\mathbb C)\) satisfy \(\det(\mathbf X_v) \in \mathbb C^\times\) for all \(v \in \Sigma_\infty(K)\). Let \(M \subseteq V\) be a finitely generated \(\mathcal O_K\)-submodule with \(M \ne \{0\}\), and let \(\mathfrak b \subseteq \mathcal O_K\) be a nonzero ideal. Then
\[
\mu_{\beta,\mathbf X}(\mathfrak b M) = \mu_{\beta,\mathbf X}(M) - \frac{2\log N(\mathfrak b)}{d_K}.
\]

*Proof.* Let \(\rho := \rho_{\beta,\mathbf X}\). Because \(\mathcal O_K\) is Noetherian, \(\mathfrak b\) is finitely generated, and hence the product submodule \(\mathfrak b M\) is finitely generated as well. By the imported lattice-structure theorem applied to \(M\) and \(\mathfrak b M\), both \(\Lambda_{\mathbb Z}(\rho, M)\) and \(\Lambda_{\mathbb Z}(\rho, \mathfrak b M)\) are discrete \(\mathbb Z\)-submodules of \(\mathcal E\) satisfying
\[
\operatorname{rk}(\rho, M) = d_K\,\operatorname{rk}_K(M)
\qquad\text{and}\qquad
\operatorname{rk}(\rho, \mathfrak b M) = d_K\,\operatorname{rk}_K(\mathfrak b M).
\]
Since \(\mathfrak b \ne (0)\), the imported span-invariance lemma gives \(\operatorname{span}_K(\mathfrak b M) = \operatorname{span}_K(M)\), so \(\operatorname{rk}_K(\mathfrak b M) = \operatorname{rk}_K(M)\) and therefore \(\operatorname{rk}(\rho, \mathfrak b M) = \operatorname{rk}(\rho, M)\).

Because \(\mathfrak b M \subseteq M\), we have \(\Lambda_{\mathbb Z}(\rho, \mathfrak b M) \le \Lambda_{\mathbb Z}(\rho, M)\). Since \(\Lambda_{\mathbb Z}(\rho, M)\) is discrete and both lattices have the same \(\mathbb Z\)-rank, the covolume-index formula gives
\[
\operatorname{covol}\bigl(\Lambda_{\mathbb Z}(\rho, \mathfrak b M)\bigr)
= \bigl[\Lambda_{\mathbb Z}(\rho, M) : \Lambda_{\mathbb Z}(\rho, \mathfrak b M)\bigr] \cdot \operatorname{covol}\bigl(\Lambda_{\mathbb Z}(\rho, M)\bigr).
\]
Because \(\rho\) is injective (from invertibility of every \(\mathbf X_v\)), the additive group index satisfies
\[
\bigl[\Lambda_{\mathbb Z}(\rho, M) : \Lambda_{\mathbb Z}(\rho, \mathfrak b M)\bigr] = [M : \mathfrak b M] = N(\mathfrak b)^{\operatorname{rk}_K(M)},
\]
where the second equality is the imported ideal-twist index formula (using that \(K\) is totally complex with involution, \(M\) is finitely generated, and \(\mathfrak b \ne (0)\)).

We have \(\operatorname{covol}(\Lambda_{\mathbb Z}(\rho, M)) > 0\) (by positivity of covolume for discrete lattices), \(\operatorname{rk}_K(M) > 0\) (by Lemma 1), \(d_K > 0\), and \(N(\mathfrak b) > 0\) (since \(\mathfrak b \ne (0)\)). Taking logarithms and using \(\log(N(\mathfrak b)^{\operatorname{rk}_K(M)} \cdot \operatorname{covol}(\Lambda_{\mathbb Z}(\rho, M))) = \operatorname{rk}_K(M)\log N(\mathfrak b) + \log\operatorname{covol}(\Lambda_{\mathbb Z}(\rho, M))\), we compute:
\[
\operatorname{slope}(\rho, \mathfrak b M)
= \frac{-\operatorname{rk}_K(M)\log N(\mathfrak b) - \log\operatorname{covol}(\Lambda_{\mathbb Z}(\rho, M))}{d_K\,\operatorname{rk}_K(M)}
= \operatorname{slope}(\rho, M) - \frac{\log N(\mathfrak b)}{d_K}.
\]
Multiplying by \(2\) and adding the unchanged constant \(-\log 2 + (\log|\Delta_K|)/d_K\) yields
\[
\mu_{\beta,\mathbf X}(\mathfrak b M) = \mu_{\beta,\mathbf X}(M) - \frac{2\log N(\mathfrak b)}{d_K}. \quad \square
\]

<!-- lean: Formalism.MainNotions.J.mu_frac -->
**Proposition 3 (Slope shift under multiplication by a nonzero fractional ideal).** Let \(\mathbf X : \Sigma_\infty(K) \to M_\Omega(\mathbb C)\) satisfy \(\det(\mathbf X_v) \in \mathbb C^\times\) for all \(v \in \Sigma_\infty(K)\). Let \(\mathfrak I\) be a nonzero fractional ideal of \(\mathcal O_K\) in \(K\) (over \(\mathcal O_K^\circ\)), and let \(M, M' \subseteq V\) be \(\mathcal O_K\)-submodules such that
\[
M' = \operatorname{span}_{\mathcal O_K}\{a \cdot z : a \in \mathfrak I,\; z \in M\},
\]
\(M'\) is finitely generated over \(\mathcal O_K\), and \(M' \ne \{0\}\). Then
\[
\mu_{\beta,\mathbf X}(M') = \mu_{\beta,\mathbf X}(M) - \frac{2\log N_{\mathrm{fr}}(\mathfrak I)}{d_K}.
\]

*Proof.* First observe that \(M \ne \{0\}\): if \(M = \{0\}\), every generator \(a \cdot z\) with \(z \in M\) equals \(0\), so \(M' = \{0\}\), a contradiction.

Next we show that \(M\) is finitely generated over \(\mathcal O_K\). Since \(\mathfrak I \ne 0\), there exists \(a \in \mathfrak I\) with \(a \ne 0\). Define the \(\mathcal O_K\)-linear map \(\psi : V \to V\) by \(\psi(z) = a \cdot z\). Because \(V\) is a \(K\)-vector space and \(a \in K \setminus \{0\}\), the map \(\psi\) is injective. By definition of \(M'\), \(\psi(M) \subseteq M'\). Since \(\mathcal O_K\) is Noetherian and \(M'\) is finitely generated, the submodule \(\psi(M)\) is finitely generated; by injectivity of \(\psi\), \(M\) itself is finitely generated.

Now let \(\delta_{\mathfrak I} \in \mathcal O_K^\circ\) be the denominator of \(\mathfrak I\) and let \(\mathfrak n_{\mathfrak I} \subseteq \mathcal O_K\) be its numerator ideal, so that \(\delta_{\mathfrak I} \cdot \mathfrak I = \mathfrak n_{\mathfrak I}\) as \(\mathcal O_K\)-submodules of \(K\). Since \(\delta_{\mathfrak I} \ne 0\) and \(\mathfrak I \ne 0\), both the principal ideal \((\delta_{\mathfrak I})\) and the numerator ideal \(\mathfrak n_{\mathfrak I}\) are nonzero. We claim that
\[
(\delta_{\mathfrak I}) M' = \mathfrak n_{\mathfrak I} M.
\]
- For \((\delta_{\mathfrak I}) M' \subseteq \mathfrak n_{\mathfrak I} M\), any element of \((\delta_{\mathfrak I})\) has the form \(r \delta_{\mathfrak I}\) with \(r \in \mathcal O_K\), so it suffices to show \(\delta_{\mathfrak I} \cdot m' \in \mathfrak n_{\mathfrak I} M\) for all \(m' \in M'\). Since \(M'\) is generated over \(\mathcal O_K\) by elements \(a \cdot z\) with \(a \in \mathfrak I\) and \(z \in M\), and the condition is closed under \(0\), addition, and \(\mathcal O_K\)-scalar multiplication (which commutes with \(\delta_{\mathfrak I}\)), it suffices to check \(\delta_{\mathfrak I} \cdot (a \cdot z) \in \mathfrak n_{\mathfrak I} M\). Because \(\delta_{\mathfrak I} a \in \delta_{\mathfrak I} \cdot \mathfrak I = \mathfrak n_{\mathfrak I}\), there exists \(r' \in \mathfrak n_{\mathfrak I}\) whose image in \(K\) is \(\delta_{\mathfrak I} a\); then \(\delta_{\mathfrak I} \cdot (a \cdot z) = r' \cdot z \in \mathfrak n_{\mathfrak I} M\).
- For \(\mathfrak n_{\mathfrak I} M \subseteq (\delta_{\mathfrak I}) M'\), take \(r' \in \mathfrak n_{\mathfrak I}\) and \(z \in M\). Since the image of \(r'\) in \(K\) lies in \(\mathfrak n_{\mathfrak I} = \delta_{\mathfrak I} \cdot \mathfrak I\), there exists \(a \in \mathfrak I\) with \(\delta_{\mathfrak I} a = r'\) in \(K\). Then \(r' \cdot z = \delta_{\mathfrak I} \cdot (a \cdot z) \in (\delta_{\mathfrak I}) M'\), because \(\delta_{\mathfrak I} \in (\delta_{\mathfrak I})\) and \(a \cdot z \in M'\).

Applying Proposition 2 to \(M'\) with \((\delta_{\mathfrak I})\) and to \(M\) with \(\mathfrak n_{\mathfrak I}\), and equating the left-hand sides using \((\delta_{\mathfrak I}) M' = \mathfrak n_{\mathfrak I} M\), gives
\[
\mu_{\beta,\mathbf X}(M') - \frac{2\log N((\delta_{\mathfrak I}))}{d_K} = \mu_{\beta,\mathbf X}(M) - \frac{2\log N(\mathfrak n_{\mathfrak I})}{d_K}.
\]
Both \(N((\delta_{\mathfrak I}))\) and \(N(\mathfrak n_{\mathfrak I})\) are positive integers (as both ideals are nonzero), and
\[
N_{\mathrm{fr}}(\mathfrak I) = \frac{N(\mathfrak n_{\mathfrak I})}{N((\delta_{\mathfrak I}))}.
\]
Taking logarithms gives \(\log N_{\mathrm{fr}}(\mathfrak I) = \log N(\mathfrak n_{\mathfrak I}) - \log N((\delta_{\mathfrak I}))\), and rearranging the equality above yields
\[
\mu_{\beta,\mathbf X}(M') = \mu_{\beta,\mathbf X}(M) - \frac{2\log N_{\mathrm{fr}}(\mathfrak I)}{d_K}. \quad \square
\]

In the remaining seven results of this section, \(K\) is an arbitrary number field (no totally complex or involution hypothesis is required).

<!-- lean: Formalism.MainNotions.J.span_prime_isMaximal -->
**Lemma 4 (Maximality of prime principal ideals in \(\mathbb Z\)).** For every prime number \(p \in \mathbb N\), the principal ideal \((p) = p\mathbb Z \subseteq \mathbb Z\) is maximal.

*Proof.* Since \(p\) is prime, \((p)\) is a maximal ideal of the principal ideal domain \(\mathbb Z\). \(\square\)

<!-- lean: Formalism.MainNotions.J.liesOver_of_mem -->
**Lemma 5 (Lying-over criterion from membership of a prime).** Let \(p \in \mathbb N\) be prime and let \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_K)\). If \(p \in \mathfrak w\) (meaning the image of \(p\) in \(\mathcal O_K\) lies in \(\mathfrak w\)), then \(\mathfrak w\) lies over \((p) \subseteq \mathbb Z\), i.e., \(\mathfrak w \cap \mathbb Z = (p)\).

*Proof.* Because \(\mathfrak w\) is prime, its contraction \(\mathfrak w \cap \mathbb Z\) is a prime ideal of \(\mathbb Z\), hence proper (\(\mathfrak w \cap \mathbb Z \ne \mathbb Z\)). The assumption \(p \in \mathfrak w\) implies \((p) \subseteq \mathfrak w \cap \mathbb Z\). Since \((p)\) is maximal by Lemma 4, we must have \((p) = \mathfrak w \cap \mathbb Z\), so \(\mathfrak w\) lies over \((p)\). \(\square\)

<!-- lean: Formalism.MainNotions.J.mem_of_liesOver -->
**Lemma 6 (Membership of a prime from lying-over).** Let \(p \in \mathbb N\) and let \(\mathfrak q \subseteq \mathcal O_K\) be an ideal lying over \((p) \subseteq \mathbb Z\). Then \(p \in \mathfrak q\).

*Proof.* Since \(\mathfrak q\) lies over \((p)\), we have \((p) = \mathfrak q \cap \mathbb Z\). Therefore \(p \in (p) = \mathfrak q \cap \mathbb Z\), which means the image of \(p\) in \(\mathcal O_K\) belongs to \(\mathfrak q\). \(\square\)

<!-- lean: Formalism.MainNotions.J.sum_e_f -->
**Lemma 7 (Fundamental ramification–inertia identity).** Let \(p \in \mathbb N\) be prime, and let \(\mathcal S \subseteq \operatorname{Spec}^1(\mathcal O_K)\) be a finite set such that for all \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_K)\),
\[
\mathfrak w \in \mathcal S \iff p \in \mathfrak w.
\]
Then
\[
\sum_{\mathfrak w \in \mathcal S} e_K(\mathfrak w)\,f_K(\mathfrak w) = d_K.
\]

*Proof.* By Lemma 4, \((p)\) is a maximal ideal of \(\mathbb Z\), and since \(p \ne 0\) it is nonzero. The fundamental identity for prime ideal factorization in Dedekind extensions gives
\[
\sum_{\mathfrak q \text{ prime over } (p)} e_K(\mathfrak q)\,f_K(\mathfrak q) = \operatorname{rank}_{\mathbb Z}(\mathcal O_K) = d_K.
\]
By Lemmas 5 and 6, the map sending \(\mathfrak w \in \mathcal S\) to the prime ideal \(\mathfrak w\) lying over \((p)\) is a bijection onto the set of all prime ideals of \(\mathcal O_K\) lying over \((p)\) (every prime \(\mathfrak q\) over \((p)\) is nonzero because \((p) \ne (0)\), hence defines an element of \(\operatorname{Spec}^1(\mathcal O_K)\), and satisfies \(p \in \mathfrak q\) by Lemma 6, hence lies in \(\mathcal S\)). Reindexing the sum along this bijection preserves every term \(e_K(\mathfrak w) f_K(\mathfrak w)\) and yields the identity. \(\square\)

<!-- lean: Formalism.MainNotions.J.sum_lw_e -->
**Proposition 8 (Exact sum of ramification-weighted logarithmic weights).** Let \(p \in \mathbb N\) be prime, and let \(\mathcal S \subseteq \operatorname{Spec}^1(\mathcal O_K)\) be a finite set such that for all \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_K)\),
\[
\mathfrak w \in \mathcal S \iff p \in \mathfrak w.
\]
Then
\[
\sum_{\mathfrak w \in \mathcal S} \mathrm{lw}_K(\mathfrak w)\,e_K(\mathfrak w) = \log p.
\]

*Proof.* For each \(\mathfrak w \in \mathcal S\), we have \(p \in \mathfrak w\), so \(\mathfrak w\) lies over \((p)\) by Lemma 5. Hence the norm of \(\mathfrak w\) equals \(N(\mathfrak w) = p^{f_K(\mathfrak w)}\), and therefore
\[
\mathrm{lw}_K(\mathfrak w)\,e_K(\mathfrak w)
= \frac{\log(p^{f_K(\mathfrak w)})}{d_K}\,e_K(\mathfrak w)
= \frac{\log p}{d_K}\,e_K(\mathfrak w)\,f_K(\mathfrak w).
\]
Summing over \(\mathfrak w \in \mathcal S\), factoring out \((\log p)/d_K\), and applying Lemma 7 gives
\[
\sum_{\mathfrak w \in \mathcal S} \mathrm{lw}_K(\mathfrak w)\,e_K(\mathfrak w)
= \frac{\log p}{d_K} \sum_{\mathfrak w \in \mathcal S} e_K(\mathfrak w)\,f_K(\mathfrak w)
= \frac{\log p}{d_K} \cdot d_K = \log p,
\]
using \(d_K > 0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.finite_places_over -->
**Lemma 9 (Finiteness of places above a prime).** For every prime number \(p \in \mathbb N\), there exists a finite set \(\mathcal S \subseteq \operatorname{Spec}^1(\mathcal O_K)\) such that for all \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_K)\),
\[
\mathfrak w \in \mathcal S \iff p \in \mathfrak w.
\]

*Proof.* Because \(p\) is prime, \(p \ne 0\), so the principal ideal \((p)\mathcal O_K\) is nonzero. In the Dedekind domain \(\mathcal O_K\), a nonzero ideal has only finitely many height-one prime divisors. Taking \(\mathcal S\) to be this finite set of height-one prime ideals dividing \((p)\mathcal O_K\), a prime \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_K)\) divides \((p)\mathcal O_K\) if and only if \(p \in \mathfrak w\). \(\square\)

<!-- lean: Formalism.MainNotions.J.lw_nonneg -->
**Lemma 10 (Nonnegativity of logarithmic weights).** For every \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_K)\), \(\mathrm{lw}_K(\mathfrak w) \ge 0\).

*Proof.* The ideal norm \(N(\mathfrak w)\) is a natural number, so \(\log N(\mathfrak w) \ge 0\) (as \(\log 0 = 0\) and \(\log c_0 \ge 0\) for every integer \(c_0 \ge 1\)). Since \(d_K \ge 0\), the quotient \(\mathrm{lw}_K(\mathfrak w) = (\log N(\mathfrak w))/d_K\) is nonnegative. \(\square\)

We now return to a global datum \(D\).

<!-- lean: Formalism.MainNotions.J.resChar_mem -->
**Lemma 11 (Residue characteristic lies in the corresponding prime ideal).** For every global datum \(D\) and every place \(w \in \mathrm{Pl}_D\), the image of \(\mathrm{resChar}(w)\) in \(\mathcal O_{\mathbb L_D}\) belongs to \(\mathrm{plEq}_D(w)\).

*Proof.* Let \(p := \mathrm{resChar}(w)\). Since \(p\) is prime, \(p \ne 0\), so its image in the number field \(\mathbb L_D\) is nonzero. By the defining property `val_resChar` of \(D.\mathrm{what}_2.\mathrm{places}\) and the valuation-matching property `val_eq` of \(\mathrm{plEq}_D\),
\[
v_{\mathrm{plEq}_D(w)}^{\mathrm{add}}(p) = \mathrm{val}_w(p) = \mathrm{ramIdx}(w) \quad \text{in } \mathbb Z.
\]
Hence the multiplicative valuation \(\operatorname{val}_{\mathrm{plEq}_D(w)}(p)\) is nonzero and satisfies
\[
\log_0\bigl(\operatorname{val}_{\mathrm{plEq}_D(w)}(p)\bigr) = -\mathrm{ramIdx}(w) < 0,
\]
because \(\mathrm{ramIdx}(w) > 0\) (`ramIdx_pos`). By strict monotonicity of \(\exp : \mathbb Z \to \mathbb Z_{\mathrm{m}}^0\), we obtain \(\operatorname{val}_{\mathrm{plEq}_D(w)}(p) < \exp(0) = 1\). For elements of \(\mathcal O_{\mathbb L_D}\), strict inequality \(\operatorname{val}_{\mathfrak w}(z) < 1\) is equivalent to \(z \in \mathfrak w\); hence \(p \in \mathrm{plEq}_D(w)\). \(\square\)

<!-- lean: Formalism.MainNotions.J.logWeight_nonneg -->
**Lemma 12 (Nonnegativity of place logarithmic weights).** For every global datum \(D\) and every place \(w \in \mathrm{Pl}_D\), \(\mathrm{lwP}(w) \ge 0\).

*Proof.* By definition, \(\mathrm{lwP}(w) = \mathrm{lw}_{\mathbb L_D}(\mathrm{plEq}_D(w))\), which is nonnegative by Lemma 10. \(\square\)

## Section 2. Weight Sums, Prime Bounds, and the Pointwise Slope Inequality

<!-- lean: Formalism.MainNotions.J.sum_lwP_le -->
**Lemma 13 (Weight sum above a single prime).** Let \(D\) be a global datum, let \(p \in \mathbb N\) be prime, and let \(\mathcal S \subseteq \mathrm{Pl}_D\) be a finite set of places such that \(\mathrm{resChar}(w) = p\) for all \(w \in \mathcal S\). Then
\[
\sum_{w \in \mathcal S} \mathrm{lwP}(w) \le \log p.
\]

*Proof.* By Lemma 9 applied to \(\mathbb L_D\) and \(p\), there exists a finite set \(\mathcal T \subseteq \operatorname{Spec}^1(\mathcal O_{\mathbb L_D})\) such that \(\mathfrak w \in \mathcal T \iff p \in \mathfrak w\) for all \(\mathfrak w \in \operatorname{Spec}^1(\mathcal O_{\mathbb L_D})\). Since \(\mathrm{plEq}_D : \mathrm{Pl}_D \xrightarrow{\sim} \operatorname{Spec}^1(\mathcal O_{\mathbb L_D})\) is a bijection, the image \(\mathrm{plEq}_D(\mathcal S)\) is a finite set of the same cardinality, and
\[
\sum_{w \in \mathcal S} \mathrm{lwP}(w) = \sum_{\mathfrak w \in \mathrm{plEq}_D(\mathcal S)} \mathrm{lw}_{\mathbb L_D}(\mathfrak w).
\]
For every \(w \in \mathcal S\), Lemma 11 gives \(\mathrm{resChar}(w) \in \mathrm{plEq}_D(w)\), and since \(\mathrm{resChar}(w) = p\), we have \(p \in \mathrm{plEq}_D(w)\), i.e., \(\mathrm{plEq}_D(w) \in \mathcal T\). Thus \(\mathrm{plEq}_D(\mathcal S) \subseteq \mathcal T\). Because every term \(\mathrm{lw}_{\mathbb L_D}(\mathfrak w)\) is nonnegative (Lemma 10),
\[
\sum_{\mathfrak w \in \mathrm{plEq}_D(\mathcal S)} \mathrm{lw}_{\mathbb L_D}(\mathfrak w) \le \sum_{\mathfrak w \in \mathcal T} \mathrm{lw}_{\mathbb L_D}(\mathfrak w).
\]
Moreover, for each \(\mathfrak w \in \mathcal T\), letting \(w_0 := \mathrm{plEq}_D^{-1}(\mathfrak w)\), the ramification-matching property `ram_eq` gives \(e_{\mathbb L_D}(\mathfrak w) = \mathrm{ramIdx}(w_0) \ge 1\) (by `ramIdx_pos`). Since \(\mathrm{lw}_{\mathbb L_D}(\mathfrak w) \ge 0\), it follows that \(\mathrm{lw}_{\mathbb L_D}(\mathfrak w) \le \mathrm{lw}_{\mathbb L_D}(\mathfrak w)\,e_{\mathbb L_D}(\mathfrak w)\). Summing over \(\mathfrak w \in \mathcal T\) and applying Proposition 8 yields
\[
\sum_{w \in \mathcal S} \mathrm{lwP}(w)
\le \sum_{\mathfrak w \in \mathcal T} \mathrm{lw}_{\mathbb L_D}(\mathfrak w)\,e_{\mathbb L_D}(\mathfrak w)
= \log p. \quad \square
\]

<!-- lean: Formalism.MainNotions.J.sum_lwP_le_primes -->
**Lemma 14 (Weight sum over a finite set of residue characteristics).** Let \(D\) be a global datum, let \(\mathcal S \subseteq \mathrm{Pl}_D\) be a finite set of places, and let \(\mathcal P \subseteq \mathbb N\) be a finite set of natural numbers such that \(\mathrm{resChar}(w) \in \mathcal P\) for all \(w \in \mathcal S\). Then
\[
\sum_{w \in \mathcal S} \mathrm{lwP}(w) \le \sum_{p \in \mathcal P} \log p.
\]

*Proof.* Partitioning \(\mathcal S\) into the fibers \(\mathcal S_p := \{w \in \mathcal S : \mathrm{resChar}(w) = p\}\) for \(p \in \mathcal P\), we have
\[
\sum_{w \in \mathcal S} \mathrm{lwP}(w) = \sum_{p \in \mathcal P} \sum_{w \in \mathcal S_p} \mathrm{lwP}(w).
\]
For each \(p \in \mathcal P\), we bound the inner sum by \(\log p\):
- If \(p\) is prime, this holds directly by Lemma 13 applied to \(\mathcal S_p\).
- If \(p\) is not prime, then \(\mathcal S_p = \emptyset\) because \(\mathrm{resChar}(w)\) is always prime (`resChar_prime`), so the inner sum is \(0 \le \log p\) (using \(\log p \ge 0\) for all \(p \in \mathbb N\)).

Summing these bounds over \(p \in \mathcal P\) gives the claim. \(\square\)

<!-- lean: Formalism.MainNotions.J.sum_log_union_le -->
**Lemma 15 (Subadditivity of prime-log sums under union).** For any two finite sets \(\mathcal A, \mathcal B \subseteq \mathbb N\),
\[
\sum_{p \in \mathcal A \cup \mathcal B} \log p \le \sum_{p \in \mathcal A} \log p + \sum_{p \in \mathcal B} \log p.
\]

*Proof.* By inclusion–exclusion for finite sums,
\[
\sum_{p \in \mathcal A \cup \mathcal B} \log p + \sum_{p \in \mathcal A \cap \mathcal B} \log p
= \sum_{p \in \mathcal A} \log p + \sum_{p \in \mathcal B} \log p.
\]
Since \(\log p \ge 0\) for every \(p \in \mathbb N\), the intersection sum \(\sum_{p \in \mathcal A \cap \mathcal B} \log p\) is nonnegative, and dropping it yields the inequality. \(\square\)

<!-- lean: Formalism.MainNotions.J.sum_log_primes_le -->
**Lemma 16 (Chebyshev-type primorial bound on \(\sum_{p \le Q} \log p\)).** For every natural number \(Q \in \mathbb N\),
\[
\sum_{\substack{p \in \{0, \dots, Q\} \\ p \text{ prime}}} \log p \le Q \log 4.
\]

*Proof.* Let \(Q\# := \prod_{p \le Q,\; p\text{ prime}} p\) be the primorial of \(Q\). Since every prime \(p\) is nonzero, the logarithm turns this finite product into the sum:
\[
\sum_{\substack{p \in \{0, \dots, Q\} \\ p \text{ prime}}} \log p = \log(Q\#).
\]
By the standard primorial bound \(0 < Q\# \le 4^Q\) and monotonicity of \(\log\) on \((0, \infty)\),
\[
\log(Q\#) \le \log(4^Q) = Q \log 4. \quad \square
\]

<!-- lean: Formalism.MainNotions.J.sum_log_primeFactors_le -->
**Lemma 17 (Logarithmic bound on distinct prime factors).** For every positive natural number \(a_0 \in \mathbb N\) (\(a_0 > 0\)), letting \(\mathrm{pf}(a_0)\) denote the finite set of prime divisors of \(a_0\),
\[
\sum_{p \in \mathrm{pf}(a_0)} \log p \le \log a_0.
\]

*Proof.* Each prime \(p \in \mathrm{pf}(a_0)\) is positive, so the product \(P_0 := \prod_{p \in \mathrm{pf}(a_0)} p\) is positive and satisfies
\[
\sum_{p \in \mathrm{pf}(a_0)} \log p = \log P_0.
\]
Because the distinct prime factors of \(a_0\) are pairwise coprime and each divides \(a_0\), their product \(P_0\) divides \(a_0\). Since \(a_0 > 0\), this implies \(P_0 \le a_0\). Monotonicity of \(\log\) on \((0, \infty)\) yields \(\log P_0 \le \log a_0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.Iu_ne_zero -->
**Lemma 18 (Nonvanishing of the scaling fractional ideal).** For every global datum \(D\), every size datum \(\mathcal L\) for \(D\), and every word \(u \in \mathcal W_D\), the fractional ideal \(\mathfrak I_u = \mathrm{DV.Iu}(D, \mathcal L, u)\) is nonzero.

*Proof.* By definition,
\[
\mathfrak I_u = \prod_{w \in \mathcal L.\mathrm{supp}} \bigl(\mathrm{plEq}_D(w)\bigr)^{-\lfloor \mathrm{ur}_D(w,\,\mathcal L.\mathrm{sg}(u, w)) \rfloor}.
\]
Each \(\mathrm{plEq}_D(w)\) is a height-one prime ideal, hence nonzero, so its image as a fractional ideal is nonzero. Any integer power of a nonzero fractional ideal is nonzero, and a finite product of nonzero fractional ideals is nonzero. Therefore \(\mathfrak I_u \ne 0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.log_absNorm_Iu -->
**Lemma 19 (Logarithm of the norm of the scaling fractional ideal).** For every global datum \(D\), every size datum \(\mathcal L\) for \(D\), and every word \(u \in \mathcal W_D\),
\[
\log N_{\mathrm{fr}}(\mathfrak I_u)
= -\sum_{w \in \mathcal L.\mathrm{supp}} \bigl\lfloor \mathrm{ur}_D\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \bigr\rfloor \log N\bigl(\mathrm{plEq}_D(w)\bigr).
\]

*Proof.* Since \(N_{\mathrm{fr}}\) is a multiplicative homomorphism, it maps the product defining \(\mathfrak I_u\) to
\[
N_{\mathrm{fr}}(\mathfrak I_u) = \prod_{w \in \mathcal L.\mathrm{supp}} N_{\mathrm{fr}}\!\Bigl(\bigl(\mathrm{plEq}_D(w)\bigr)^{-\lfloor \mathrm{ur}_D(w,\,\mathcal L.\mathrm{sg}(u, w)) \rfloor}\Bigr).
\]
For each \(w \in \mathcal L.\mathrm{supp}\), the prime ideal \(\mathrm{plEq}_D(w)\) is nonzero, so \(N(\mathrm{plEq}_D(w)) > 0\) and hence
\[
N_{\mathrm{fr}}\!\Bigl(\bigl(\mathrm{plEq}_D(w)\bigr)^{-\lfloor \mathrm{ur}_D(w,\,\mathcal L.\mathrm{sg}(u, w)) \rfloor}\Bigr)
= N\bigl(\mathrm{plEq}_D(w)\bigr)^{-\lfloor \mathrm{ur}_D(w,\,\mathcal L.\mathrm{sg}(u, w)) \rfloor} \ne 0.
\]
Taking the logarithm converts the finite product of nonzero reals into a finite sum, and pulling each integer exponent out of \(\log\) gives
\[
\log N_{\mathrm{fr}}(\mathfrak I_u)
= \sum_{w \in \mathcal L.\mathrm{supp}} \Bigl(-\bigl\lfloor \mathrm{ur}_D\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \bigr\rfloor\Bigr) \log N\bigl(\mathrm{plEq}_D(w)\bigr)
= -\sum_{w \in \mathcal L.\mathrm{supp}} \bigl\lfloor \mathrm{ur}_D\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \bigr\rfloor \log N\bigl(\mathrm{plEq}_D(w)\bigr). \quad \square
\]

<!-- lean: Formalism.MainNotions.J.mu_diff -->
**Proposition 20 (Exact slope difference formula).** Let \(D\) be a global datum, let \(\mathcal L\) be a size datum for \(D\), and assume \(\mathrm{DV.NprimeDef}(D, \mathcal L)\). Let \(u \in \mathcal W_D\) satisfy:
- \(\det(N_u.X_v) \in \mathbb C^\times\) for all \(v \in \Sigma_\infty(\mathbb L_D)\);
- \(N_u.L\) is finitely generated over \(\mathcal O_{\mathbb L_D}\);
- \(N_u.L \ne \{0\}\).

Then
\[
N_u.\mu - \widehat N_u.\mu
= \sum_{w \in \mathcal L.\mathrm{supp}} 2\,\mathrm{lwP}(w)\,\bigl\lfloor \mathrm{ur}_D\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \bigr\rfloor.
\]

*Proof.* Note that \(N_u\) and \(\widehat N_u\) share the same ambient space \(N_u.V\), basis \(N_u.b\), and frame matrices \(N_u.X\), and differ only in their underlying submodules \(N_u.L\) and \(\mathcal L.\mathrm{NuLat}(u)\). By \(\mathrm{DV.NprimeDef}(D, \mathcal L)\), we have
\[
N_u.L = \operatorname{span}_{\mathcal O_{\mathbb L_D}}\bigl\{a \cdot y : a \in \mathfrak I_u,\; y \in \mathcal L.\mathrm{NuLat}(u)\bigr\}.
\]
Since \(\mathfrak I_u \ne 0\) by Lemma 18, Proposition 3 applied over the totally complex field \(\mathbb L_D\) yields
\[
N_u.\mu = \widehat N_u.\mu - \frac{2\log N_{\mathrm{fr}}(\mathfrak I_u)}{[\mathbb L_D : \mathbb Q]}.
\]
Substituting Lemma 19 for \(\log N_{\mathrm{fr}}(\mathfrak I_u)\) and cancelling the two minus signs gives
\[
N_u.\mu - \widehat N_u.\mu
= \frac{2}{[\mathbb L_D : \mathbb Q]} \sum_{w \in \mathcal L.\mathrm{supp}} \bigl\lfloor \mathrm{ur}_D\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \bigr\rfloor \log N\bigl(\mathrm{plEq}_D(w)\bigr)
= \sum_{w \in \mathcal L.\mathrm{supp}} 2\,\mathrm{lwP}(w)\,\bigl\lfloor \mathrm{ur}_D\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \bigr\rfloor,
\]
since \(\mathrm{lwP}(w) = \log N(\mathrm{plEq}_D(w)) / [\mathbb L_D : \mathbb Q]\). \(\square\)

<!-- lean: Formalism.MainNotions.J.round_le -->
**Proposition 21 (Rounding error bound).** Under the same hypotheses as Proposition 20,
\[
\Bigl| N_u.\mu - \widehat N_u.\mu - \sum_{w \in \mathcal L.\mathrm{supp}} \mathrm{sz}\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \Bigr|
\le 2 \sum_{\substack{w \in \mathcal L.\mathrm{supp} \\ \mathcal L.\mathrm{sg}(u, w) \ne 0}} \mathrm{lwP}(w).
\]

*Proof.* By Proposition 20 and the definition \(\mathrm{sz}(w, y) = 2\,\mathrm{lwP}(w)\,\mathrm{ur}_D(w, y)\), the expression inside the absolute value equals
\[
\sum_{w \in \mathcal L.\mathrm{supp}} 2\,\mathrm{lwP}(w)\,\Bigl(\bigl\lfloor \mathrm{ur}_D\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \bigr\rfloor - \mathrm{ur}_D\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr)\Bigr).
\]
By the triangle inequality, its absolute value is bounded above by the sum of the absolute values of the summands. For each \(w \in \mathcal L.\mathrm{supp}\), write \(\xi_w := \mathrm{ur}_D(w, \mathcal L.\mathrm{sg}(u, w)) = \mathrm{ramIdx}(w)\,\mathcal L.\mathrm{sg}(u, w)\). Since \(\mathrm{lwP}(w) \ge 0\) (Lemma 12), the absolute value of the \(w\)-th summand is \(2\,\mathrm{lwP}(w)\,|\lfloor \xi_w \rfloor - \xi_w|\).
- If \(\mathcal L.\mathrm{sg}(u, w) \ne 0\), the floor inequalities \(\lfloor \xi_w \rfloor \le \xi_w < \lfloor \xi_w \rfloor + 1\) imply \(-1 < \lfloor \xi_w \rfloor - \xi_w \le 0\), hence \(|\lfloor \xi_w \rfloor - \xi_w| \le 1\), so \(2\,\mathrm{lwP}(w)\,|\lfloor \xi_w \rfloor - \xi_w| \le 2\,\mathrm{lwP}(w)\).
- If \(\mathcal L.\mathrm{sg}(u, w) = 0\), then \(\xi_w = 0\) and \(\lfloor 0 \rfloor - 0 = 0\), so the summand contributes \(0\).

Summing over \(w \in \mathcal L.\mathrm{supp}\) gives the stated bound. \(\square\)

<!-- lean: Formalism.MainNotions.J.sg_eq_zero -->
**Lemma 22 (Vanishing of the exponent sum above the cutoff).** Let \(D\) be a global datum, let \(\mathcal L\) be a size datum for \(D\), and assume \(\mathcal L.\mathrm{ZeroAbove}\). Let \(u \in \mathcal W_D\) and \(w \in \mathrm{Pl}_D\). If
\[
X''_{\mathcal L.\mathrm{sc}}(n_{D.R}) < \mathrm{resChar}(w),\qquad
\mathrm{resChar}(w) \ne T_u,\qquad
\mathrm{resChar}(w) \notin \{g_{D,0}, g_{D,1}\},
\]
\[
\mathrm{resChar}(w) \ne d_D,\qquad
\mathrm{resChar}(w) \nmid D_{\Gamma, u},
\]
then \(\mathcal L.\mathrm{sg}(u, w) = 0\).

*Proof.* By definition, \(\mathcal L.\mathrm{sg}(u, w) = \sum_{j \in \mathrm{lifts}(D)} (\mathcal L.\mathrm{gainD}(j, w) + \mathcal L.F(j, w) - \mathcal L.E(u, j, w))\). For every \(j \in \mathrm{lifts}(D)\):
- \(\mathcal L.\mathrm{ZeroAbove}\) gives \(\mathcal L.\mathrm{gain}(j, w) = 0\) and \(\mathcal L.E(u, j, w) = 0\). Because \(\mathcal L.\mathrm{gainD}(j, w)\) is either \(0\) or \(\mathcal L.\mathrm{gain}(j, w)\), it follows that \(\mathcal L.\mathrm{gainD}(j, w) = 0\).
- The field property `F_above` of \(\mathcal L\) gives \(\mathcal L.F(j, w) = 0\) from the first, third, and fourth hypotheses.

Thus every term in the sum is \(0\), so \(\mathcal L.\mathrm{sg}(u, w) = 0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.nprimeMu_at -->
**Proposition 23 (Pointwise slope-comparison bound).** Let \(D\) be a global datum and \(\mathcal L\) a size datum for \(D\). Assume \(\mathrm{DV.NprimeDef}(D, \mathcal L)\), \(\mathcal L.\mathrm{ZeroAbove}\), and \(0 \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\). Let \(u \in \mathcal W_D\) satisfy:
- \(\det(N_u.X_v) \in \mathbb C^\times\) for all \(v \in \Sigma_\infty(\mathbb L_D)\);
- \(N_u.L\) is finitely generated over \(\mathcal O_{\mathbb L_D}\);
- \(N_u.L \ne \{0\}\).

Then
\[
\Bigl| N_u.\mu - \widehat N_u.\mu - \sum_{w \in \mathcal L.\mathrm{supp}} \mathrm{sz}\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \Bigr|
\le 2\Bigl( X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\log 4 + \log T_u + \log g_{D,0} + \log g_{D,1} + \log d_D + \log D_{\Gamma, u} \Bigr).
\]

*Proof.* By Proposition 21, it suffices to bound \(\sum_{w \in \mathcal S_u} \mathrm{lwP}(w)\), where \(\mathcal S_u := \{w \in \mathcal L.\mathrm{supp} : \mathcal L.\mathrm{sg}(u, w) \ne 0\}\). Set \(Q := \lfloor X''_{\mathcal L.\mathrm{sc}}(n_{D.R}) \rfloor \in \mathbb N\) (well-defined as a natural-number floor since \(0 \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\)), and define the finite set of natural numbers
\[
\mathcal P_u := \{p \in \{0, \dots, Q\} : p \text{ prime}\} \cup \{T_u\} \cup \{g_{D,0}\} \cup \{g_{D,1}\} \cup \{d_D\} \cup \mathrm{pf}(D_{\Gamma, u}).
\]
We claim that \(\mathrm{resChar}(w) \in \mathcal P_u\) for every \(w \in \mathcal S_u\). Indeed, if \(\mathrm{resChar}(w) \notin \mathcal P_u\), then:
- Since \(\mathrm{resChar}(w)\) is prime (`resChar_prime`), we cannot have \(\mathrm{resChar}(w) < Q + 1\), so \(Q < \mathrm{resChar}(w)\) and hence \(X''_{\mathcal L.\mathrm{sc}}(n_{D.R}) < \mathrm{resChar}(w)\) (by definition of the natural-number floor).
- \(\mathrm{resChar}(w) \ne T_u\), \(\mathrm{resChar}(w) \notin \{g_{D,0}, g_{D,1}\}\), and \(\mathrm{resChar}(w) \ne d_D\).
- \(\mathrm{resChar}(w) \nmid D_{\Gamma, u}\), because otherwise (since \(\mathrm{resChar}(w)\) is prime and \(D_{\Gamma, u} > 0\) by `DGam_pos`) we would have \(\mathrm{resChar}(w) \in \mathrm{pf}(D_{\Gamma, u}) \subseteq \mathcal P_u\).

By Lemma 22, this implies \(\mathcal L.\mathrm{sg}(u, w) = 0\), contradicting \(w \in \mathcal S_u\).

Applying Lemma 14 to \(\mathcal S_u\) and \(\mathcal P_u\) yields \(\sum_{w \in \mathcal S_u} \mathrm{lwP}(w) \le \sum_{p \in \mathcal P_u} \log p\). Repeatedly applying subadditivity (Lemma 15) across the six components of \(\mathcal P_u\), and bounding:
- the prime sum by \(Q\log 4 \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\log 4\) using Lemma 16, \(Q \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\) (as \(X''_{\mathcal L.\mathrm{sc}}(n_{D.R}) \ge 0\)), and \(\log 4 \ge 0\);
- each of the four singleton sums by \(\log T_u\), \(\log g_{D,0}\), \(\log g_{D,1}\), and \(\log d_D\), respectively;
- the prime-factor sum by \(\log D_{\Gamma, u}\) using Lemma 17 and \(D_{\Gamma, u} > 0\);

we obtain
\[
\sum_{p \in \mathcal P_u} \log p
\le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\log 4 + \log T_u + \log g_{D,0} + \log g_{D,1} + \log d_D + \log D_{\Gamma, u}.
\]
Multiplying by \(2\) and combining with Proposition 21 completes the proof. \(\square\)

<!-- lean: Formalism.MainNotions.J.scale_rpow_le_self_of_le_one -->
**Lemma 24 (Monotonicity bound for small powers of the scale).** For any scale structure \(s\) and any real number \(c \le 1\),
\[
x_s^c \le x_s.
\]

*Proof.* Since \(x_s > 1\) (`one_lt_alt`), the function \(c \mapsto x_s^c\) is nondecreasing. Because \(c \le 1\), we obtain \(x_s^c \le x_s^1 = x_s\). \(\square\)

## Section 3. Scale Formulas and Asymptotic Size Estimates

<!-- lean: Formalism.MainNotions.J.Xpp_eq -->
**Lemma 25 (Explicit formula for \(X''_s\)).** For any scale structure \(s\) and any positive natural number \(r_0 \in \mathbb N\) (\(r_0 > 0\)),
\[
X''_s(r_0) = X'_s \cdot x_s \cdot r_0.
\]

*Proof.* We have \(x_s > 1 > 0\), \(a_s = x_s e^{L_s} > 0\), \(X'_s = \exp(x_s^{\varepsilon_s/3}) > 0\), and \(r_0 > 0\). Unfolding the definitions \(X''_s(r_0) = a_s / w''_s(r_0)\), \(w''_s(r_0) = b'_s / (x_s r_0)\), and \(b'_s = a_s / X'_s\), all denominators are nonzero and cancel directly:
\[
X''_s(r_0) = \frac{a_s}{\dfrac{a_s / X'_s}{x_s r_0}} = X'_s \cdot x_s \cdot r_0. \quad \square
\]

<!-- lean: Formalism.MainNotions.J.one_le_Xp -->
**Lemma 26 (Lower bound on \(X'_s\)).** For any scale structure \(s\), \(1 \le X'_s\).

*Proof.* Since \(x_s > 1 > 0\), we have \(x_s^{\varepsilon_s/3} \ge 0\). Hence \(X'_s = \exp(x_s^{\varepsilon_s/3}) \ge e^0 = 1\). \(\square\)

<!-- lean: Formalism.MainNotions.J.n_pos -->
**Lemma 27 (Positivity of the base rank parameter).** For any rank structure \(R\), \(n_R > 0\).

*Proof.* By the rank axioms `two_le_m` and `m_le_f`, we have \(2 \le m_R \le 2\operatorname{ord}_R = 2n_R\). Therefore \(n_R \ge 1 > 0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.xn_le_Xpp -->
**Lemma 28 (Comparison between \(x_s n_R\) and \(X''_s(n_R)\)).** For any scale structure \(s\) and any rank structure \(R\),
\[
x_s \cdot n_R \le X''_s(n_R).
\]

*Proof.* Since \(n_R > 0\) (Lemma 27), Lemma 25 gives \(X''_s(n_R) = X'_s \cdot (x_s n_R)\). Because \(x_s > 1 > 0\) and \(n_R \ge 0\), we have \(x_s n_R \ge 0\). Multiplying \(1 \le X'_s\) (Lemma 26) by \(x_s n_R\) gives \(x_s n_R \le X'_s \cdot (x_s n_R) = X''_s(n_R)\). \(\square\)

<!-- lean: Formalism.MainNotions.J.x_le_Xpp -->
**Lemma 29 (Comparison between \(x_s\) and \(X''_s(n_R)\)).** For any scale structure \(s\) and any rank structure \(R\),
\[
x_s \le X''_s(n_R).
\]

*Proof.* By Lemma 27, \(1 \le n_R\), and since \(x_s > 1 > 0\), we have \(x_s \le x_s n_R\). Combining this with Lemma 28 yields \(x_s \le X''_s(n_R)\). \(\square\)

In the next seven results, \(D\) is a global datum and \(\mathcal L\) is a size datum for \(D\).

<!-- lean: Formalism.MainNotions.J.th_bounds -->
**Lemma 30 (Elementary inequalities for \(\theta_{\mathcal L}\) and \(\varepsilon_{\mathcal L.\mathrm{sc}}\)).** The following six inequalities hold:
1. \(0 < \theta_{\mathcal L}\);
2. \(\theta_{\mathcal L} + \varepsilon_{\mathcal L.\mathrm{sc}} \le 1\);
3. \(\varepsilon_{\mathcal L.\mathrm{sc}}/5 + \theta_{\mathcal L} \le 1\);
4. \(2 + 8\varepsilon_{\mathcal L.\mathrm{sc}} + \theta_{\mathcal L} \le 3\);
5. \(\varepsilon_{\mathcal L.\mathrm{sc}}/4 \le 1\);
6. \(\varepsilon_{\mathcal L.\mathrm{sc}}/4 \le \varepsilon_{\mathcal L.\mathrm{sc}}/3\).

*Proof.* Let \(s := \mathcal L.\mathrm{sc}\). By the scale axioms, \(0 < \varepsilon_s < 1/52\), and by definition \(\theta_{\mathcal L} = \varepsilon_s/100\). Thus:
1. \(\varepsilon_s/100 > 0\);
2. \(\varepsilon_s/100 + \varepsilon_s = (101/100)\varepsilon_s < 101/5200 < 1\);
3. \(\varepsilon_s/5 + \varepsilon_s/100 = (21/100)\varepsilon_s < 21/5200 < 1\);
4. \(2 + 8\varepsilon_s + \varepsilon_s/100 = 2 + (801/100)\varepsilon_s < 2 + 801/5200 < 3\);
5. \(\varepsilon_s/4 < 1/208 < 1\);
6. \(\varepsilon_s/4 < \varepsilon_s/3\) since \(\varepsilon_s > 0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.log_g_le -->
**Lemma 31 (Upper bound on \(\log g_{D,i}\)).** If \(\mathrm{SizeG}(\mathcal L)\) holds, then for every \(i \in \{0, 1\}\),
\[
\log g_{D,i} \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R}).
\]

*Proof.* Let \(s := \mathcal L.\mathrm{sc}\). Since \(x_s > 1 > 0\), the definition \(L_s = x_s^{\varepsilon_s}\) gives \(x_s^{\theta_{\mathcal L}} L_s = x_s^{\theta_{\mathcal L} + \varepsilon_s}\). Applying the third component of \(\mathrm{SizeG}(\mathcal L)\) (with \(j' = i\)), Lemma 24 using \(\theta_{\mathcal L} + \varepsilon_s \le 1\) (Lemma 30(2)), and Lemma 29 gives
\[
\log g_{D,i} \le x_s^{\theta_{\mathcal L}} L_s = x_s^{\theta_{\mathcal L} + \varepsilon_s} \le x_s \le X''_s(n_{D.R}). \quad \square
\]

<!-- lean: Formalism.MainNotions.J.log_d_le -->
**Lemma 32 (Upper bound on \(\log d_D\)).** If \(\mathrm{SizeQD}(\mathcal L)\) holds, then
\[
\log d_D \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R}).
\]

*Proof.* Let \(s := \mathcal L.\mathrm{sc}\). The fifth component of \(\mathrm{SizeQD}(\mathcal L)\) gives \(\log d_D \le x_s^{\varepsilon_s/5 + \theta_{\mathcal L}}\). By Lemma 30(3) we have \(\varepsilon_s/5 + \theta_{\mathcal L} \le 1\), so Lemma 24 and Lemma 29 yield
\[
\log d_D \le x_s^{\varepsilon_s/5 + \theta_{\mathcal L}} \le x_s \le X''_s(n_{D.R}). \quad \square
\]

<!-- lean: Formalism.MainNotions.J.log_T_le -->
**Lemma 33 (Upper bound on \(\log T_u\)).** If \(\mathrm{SizeTu}(\mathcal L)\) holds, then for every word \(u \in \mathcal W_D\),
\[
\log T_u \le 2\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R}).
\]

*Proof.* Let \(s := \mathcal L.\mathrm{sc}\). Since \(x_s > 1 > 0\) and \(\theta_{\mathcal L} + \varepsilon_s \le 1\) (Lemma 30(2)), Lemma 24 gives
\[
x_s^{\theta_{\mathcal L}} L_s = x_s^{\theta_{\mathcal L} + \varepsilon_s} \le x_s.
\]
From the rank axiom `m_le_f`, we have \(m_{D.R} \le 2n_{D.R}\). Combining \(\mathrm{SizeTu}(\mathcal L)\) with these inequalities, nonnegativity of \(m_{D.R}\) and \(x_s\), and Lemma 28 yields
\[
\log T_u
\le x_s^{\theta_{\mathcal L}} m_{D.R} L_s
= m_{D.R}\bigl(x_s^{\theta_{\mathcal L}} L_s\bigr)
\le m_{D.R}\,x_s
\le 2n_{D.R}\,x_s
\le 2\,X''_s(n_{D.R}). \quad \square
\]

<!-- lean: Formalism.MainNotions.J.fN_le -->
**Proposition 34 (Bound on \(f_{D.R}\,N_{D.R}(m_{D.R})\log(f_{D.R}\,N_{D.R}(m_{D.R}))\)).** If \(\mathrm{SizeN}(\mathcal L)\), \(\mathrm{SizeEta}(\mathcal L)\), and \(\mathrm{SizeNodes}(\mathcal L)\) hold, then
\[
f_{D.R}\,N_{D.R}(m_{D.R})\,\log\bigl(f_{D.R}\,N_{D.R}(m_{D.R})\bigr) \le 10\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R})
\]
and
\[
0 \le f_{D.R}\,N_{D.R}(m_{D.R})\,\log\bigl(f_{D.R}\,N_{D.R}(m_{D.R})\bigr).
\]

*Proof.* Let \(s := \mathcal L.\mathrm{sc}\) and \(R := D.R\). We have \(x_s > 1 > 0\), \(n_R \ge 1\) (Lemma 27), and \(m_R \ge 2\) (`two_le_m`). Since \(t_R\) is odd (`t_odd`), \(t_R \ge 1\). Also
\[
N_R(m_R) = k_R + m_R(t_R + 1) \ge m_R(t_R + 1) \ge m_R \ge 2,
\]
so in particular \(N_R(m_R) \ge 1\).

1. **Bound \(N_R(m_R) \le X'_s\).** From the first component of \(\mathrm{SizeEta}(\mathcal L)\), \(\eta_{\mathcal L} \ge t_R \ge 1 > 0\). From the seventh component of \(\mathrm{SizeNodes}(\mathcal L)\),
   \[
   N_R(m_R) \cdot m_R^{10} \le \frac{\eta_{\mathcal L}}{m_R}.
   \]
   Since \(m_R \ge 2 \ge 1\), we have \(m_R^{10} \ge 1\) and \(\eta_{\mathcal L}/m_R \le \eta_{\mathcal L}\), whence \(N_R(m_R) \le \eta_{\mathcal L}\). By the third component of \(\mathrm{SizeEta}(\mathcal L)\), \(\log \eta_{\mathcal L} \le x_s^{\varepsilon_s/4}\), so \(\eta_{\mathcal L} \le \exp(x_s^{\varepsilon_s/4})\). Since \(x_s > 1\) and \(\varepsilon_s/4 \le \varepsilon_s/3\) (Lemma 30(6)), we obtain \(x_s^{\varepsilon_s/4} \le x_s^{\varepsilon_s/3}\), and hence
   \[
   N_R(m_R) \le \eta_{\mathcal L} \le \exp\!\bigl(x_s^{\varepsilon_s/4}\bigr) \le \exp\!\bigl(x_s^{\varepsilon_s/3}\bigr) = X'_s.
   \]

2. **Bound \(\log(2 n_R N_R(m_R)) \le 4 x_s\).** From the second component of \(\mathrm{SizeN}(\mathcal L)\), \(n_R \le x_s^{2 + 8\varepsilon_s + \theta_{\mathcal L}}\). Taking logarithms and applying Lemma 30(4) together with \(\log x_s \ge 0\) (since \(x_s > 1\)) gives
   \[
   \log n_R \le (2 + 8\varepsilon_s + \theta_{\mathcal L})\log x_s \le 3\log x_s.
   \]
   Using \(N_R(m_R) \le \eta_{\mathcal L}\), \(\mathrm{SizeEta}(\mathcal L)\), and Lemma 24 with \(\varepsilon_s/4 \le 1\) (Lemma 30(5)), we also have
   \[
   \log N_R(m_R) \le \log \eta_{\mathcal L} \le x_s^{\varepsilon_s/4} \le x_s.
   \]
   Moreover, \(\log 2 < 1\) (from standard numerical bounds on \(\log 2 \approx 0.6931\)) and \(\log x_s \le x_s - 1\) (since \(x_s > 0\)). Therefore, since \(2, n_R, N_R(m_R) > 0\),
   \[
   \log\bigl(2 n_R N_R(m_R)\bigr) = \log 2 + \log n_R + \log N_R(m_R) \le 1 + 3(x_s - 1) + x_s = 4x_s - 2 \le 4x_s.
   \]

3. **Conclusion.** Since \(f_R = 2n_R\), we have \(f_R N_R(m_R) = 2n_R N_R(m_R) \ge 1\), so \(\log(f_R N_R(m_R)) \ge 0\); this immediately yields the second inequality. For the first inequality, combining \(2n_R N_R(m_R) \le 2n_R X'_s\) with \(\log(2n_R N_R(m_R)) \le 4x_s\) (all factors nonnegative) and applying Lemma 25 (with \(n_R > 0\)) gives
   \[
   f_R N_R(m_R)\log\bigl(f_R N_R(m_R)\bigr)
   \le (2n_R X'_s)(4x_s)
   = 8\,(X'_s x_s n_R)
   \le 10\,(X'_s x_s n_R)
   = 10\,X''_s(n_R),
   \]
   since \(X'_s x_s n_R \ge 0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.log_DGam_le -->
**Lemma 35 (Upper bound on \(\log D_{\Gamma, u}\)).** Let \(C \in \mathbb R\). If \(\mathrm{SizeN}(\mathcal L)\), \(\mathrm{SizeEta}(\mathcal L)\), \(\mathrm{SizeNodes}(\mathcal L)\), and \(\mathrm{FactDGam}(D, C)\) hold, then for every word \(u \in \mathcal W_D\),
\[
\log D_{\Gamma, u} \le |C| \cdot 10 \cdot X''_{\mathcal L.\mathrm{sc}}(n_{D.R}).
\]

*Proof.* Set \(B_0 := f_{D.R}\,N_{D.R}(m_{D.R})\,\log(f_{D.R}\,N_{D.R}(m_{D.R}))\). By Proposition 34, \(0 \le B_0 \le 10\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\). Since \(C \le |C|\) and \(0 \le |C|\), applying \(\mathrm{FactDGam}(D, C)\) yields
\[
\log D_{\Gamma, u} \le C \cdot B_0 \le |C| \cdot B_0 \le |C| \cdot \bigl(10\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\bigr) = |C| \cdot 10 \cdot X''_{\mathcal L.\mathrm{sc}}(n_{D.R}). \quad \square
\]

<!-- lean: Formalism.MainNotions.J.ne_bot_of_rank_pos -->
**Lemma 36 (Nonvanishing of Hermitian lattices of positive rank).** Let \(K\) be a number field with ring involution \(\star\), and let \(H\) be a Hermitian lattice record over \(K\). If \(H.\mathrm{rank} > 0\), then \(H.L \ne \{0\}\).

*Proof.* If \(H.L = \{0\}\), then \(\operatorname{span}_K(H.L) = \{0\}\), so \(H.\mathrm{rank} = \dim_K \operatorname{span}_K(H.L) = \dim_K(\{0\}) = 0\), contradicting \(H.\mathrm{rank} > 0\). \(\square\)

<!-- lean: Formalism.MainNotions.J.nprimeMuR_at -->
**Proposition 37 (Quantitative pointwise slope-comparison bound).** Assume \(\mathrm{SizeQD}(\mathcal L)\), \(\mathrm{SizeG}(\mathcal L)\), \(\mathrm{DV.NprimeDef}(D, \mathcal L)\), and \(\mathcal L.\mathrm{ZeroAbove}\). Assume that for every \(u \in \mathcal W_D\), \(N_u.L\) is finitely generated over \(\mathcal O_{\mathbb L_D}\) and \(N_u.\mathrm{rank} > 0\). Let \(C_T, C_\Gamma \in \mathbb R\) satisfy, for every \(u \in \mathcal W_D\),
\[
\log T_u \le C_T\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R})
\qquad\text{and}\qquad
\log D_{\Gamma, u} \le C_\Gamma\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R}).
\]
Then for every \(u \in \mathcal W_D\),
\[
\Bigl| N_u.\mu - \widehat N_u.\mu - \sum_{w \in \mathcal L.\mathrm{supp}} \mathrm{sz}\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \Bigr|
\le 2\bigl(\log 4 + 3 + C_T + C_\Gamma\bigr)\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R}).
\]

*Proof.* Because \(0 < 1 < x_{\mathcal L.\mathrm{sc}}\) and \(x_{\mathcal L.\mathrm{sc}} \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\) (Lemma 29), we have \(0 \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\). Fix \(u \in \mathcal W_D\). By the global datum field `div_good.2`, every matrix \(N_u.X_v\) is invertible; by hypothesis, \(N_u.L\) is finitely generated; and by Lemma 36, \(N_u.\mathrm{rank} > 0\) implies \(N_u.L \ne \{0\}\). Hence Proposition 23 gives
\[
\Bigl| N_u.\mu - \widehat N_u.\mu - \sum_{w \in \mathcal L.\mathrm{supp}} \mathrm{sz}\bigl(w, \mathcal L.\mathrm{sg}(u, w)\bigr) \Bigr|
\le 2\Bigl( X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\log 4 + \log T_u + \log g_{D,0} + \log g_{D,1} + \log d_D + \log D_{\Gamma, u} \Bigr).
\]
Bounding \(\log g_{D,0} \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\) and \(\log g_{D,1} \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\) by Lemma 31, \(\log d_D \le X''_{\mathcal L.\mathrm{sc}}(n_{D.R})\) by Lemma 32, and \(\log T_u, \log D_{\Gamma, u}\) by the assumed bounds with constants \(C_T, C_\Gamma\), the right-hand side is at most
\[
2\bigl(\log 4 + C_T + 1 + 1 + 1 + C_\Gamma\bigr)\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R})
= 2\bigl(\log 4 + 3 + C_T + C_\Gamma\bigr)\,X''_{\mathcal L.\mathrm{sc}}(n_{D.R}). \quad \square
\]

## Section 4. Family-Level Slope-Comparison Criteria

Throughout this section, \(\varepsilon \in \mathbb R\) and \(\mathcal F\) is a parameterized family (`FamP eps`) with threshold \(x_1 > 1\), index types \(\mathcal I_{\mathcal F}(x)\), global data \(D_{\mathcal F}(x, i)\), and size data \(\mathcal L_{\mathcal F}(x, i)\).

The first five declarations are definitions of propositions asserting eventual properties of \(\mathcal F\); the module does not prove these propositions.

<!-- lean: Formalism.MainNotions.J.MuZero -->
**Definition 38 (Eventual vanishing above the cutoff).** The proposition \(\mathrm{MuZero}(\mathcal F)\) asserts that there exists \(x_0 \in \mathbb R\) such that for all \(x \ge x_0\) and all \(i \in \mathcal I_{\mathcal F}(x)\), \(\mathcal L_{\mathcal F}(x, i).\mathrm{ZeroAbove}\) holds. *(Unproved proposition definition.)*

<!-- lean: Formalism.MainNotions.J.MuFG -->
**Definition 39 (Eventual finite generation of the modified lattices).** The proposition \(\mathrm{MuFG}(\mathcal F)\) asserts that there exists \(x_0 \in \mathbb R\) such that for all \(x \ge x_0\), all \(i \in \mathcal I_{\mathcal F}(x)\), and all words \(u\) of \(D_{\mathcal F}(x, i)\), the submodule \((D_{\mathcal F}(x, i).\mathrm{div}.\mathrm{Nu}\,u).L\) is finitely generated over \(\mathcal O_{\mathbb L_{D_{\mathcal F}(x,i)}}\). *(Unproved proposition definition.)*

<!-- lean: Formalism.MainNotions.J.MuRank -->
**Definition 40 (Eventual positivity of the lattice ranks).** The proposition \(\mathrm{MuRank}(\mathcal F)\) asserts that there exists \(x_0 \in \mathbb R\) such that for all \(x \ge x_0\), all \(i \in \mathcal I_{\mathcal F}(x)\), and all words \(u\) of \(D_{\mathcal F}(x, i)\), \((D_{\mathcal F}(x, i).\mathrm{div}.\mathrm{Nu}\,u).\mathrm{rank} > 0\). *(Unproved proposition definition.)*

<!-- lean: Formalism.MainNotions.J.MuTu -->
**Definition 41 (Eventual linear bound on \(\log T_u\)).** The proposition \(\mathrm{MuTu}(\mathcal F)\) asserts that there exist \(C, x_0 \in \mathbb R\) such that for all \(x \ge x_0\), all \(i \in \mathcal I_{\mathcal F}(x)\), and all words \(u\) of \(D_{\mathcal F}(x, i)\),
\[
\log\bigl(((D_{\mathcal F}(x, i).\mathrm{mem}\,u).A.T)\bigr) \le C \cdot X''_{\mathcal L_{\mathcal F}(x, i).\mathrm{sc}}\bigl(n_{D_{\mathcal F}(x, i).R}\bigr).
\]
*(Unproved proposition definition.)*

<!-- lean: Formalism.MainNotions.J.MuDGam -->
**Definition 42 (Eventual linear bound on \(\log D_{\Gamma, u}\)).** The proposition \(\mathrm{MuDGam}(\mathcal F)\) asserts that there exist \(C, x_0 \in \mathbb R\) such that for all \(x \ge x_0\), all \(i \in \mathcal I_{\mathcal F}(x)\), and all words \(u\) of \(D_{\mathcal F}(x, i)\),
\[
\log\bigl(((D_{\mathcal F}(x, i).\mathrm{mem}\,u).C.\mathrm{DGam})\bigr) \le C \cdot X''_{\mathcal L_{\mathcal F}(x, i).\mathrm{sc}}\bigl(n_{D_{\mathcal F}(x, i).R}\bigr).
\]
*(Unproved proposition definition.)*

<!-- lean: Formalism.MainNotions.J.linkMu -->
**Theorem 43 (Family-level slope comparison from the five modular hypotheses).** If \(\mathrm{MuZero}(\mathcal F)\), \(\mathrm{MuFG}(\mathcal F)\), \(\mathrm{MuRank}(\mathcal F)\), \(\mathrm{MuTu}(\mathcal F)\), and \(\mathrm{MuDGam}(\mathcal F)\) all hold, then \(\mathrm{LinkMu}(\mathcal F)\) holds.

*Proof.* Extract thresholds \(a_1, a_2, a_3 \in \mathbb R\) from \(\mathrm{MuZero}(\mathcal F)\), \(\mathrm{MuFG}(\mathcal F)\), \(\mathrm{MuRank}(\mathcal F)\), and constants and thresholds \((C_T, a_4)\) and \((C_\Gamma, a_5)\) from \(\mathrm{MuTu}(\mathcal F)\) and \(\mathrm{MuDGam}(\mathcal F)\). Set
\[
C := 2(\log 4 + 3 + C_T + C_\Gamma), \qquad
x_0 := \max\bigl(x_1 + 1,\; \max(a_1, \max(a_2, \max(a_3, \max(a_4, a_5))))\bigr).
\]
For any \(x \ge x_0\), we have \(x > x_1\) (since \(x \ge x_1 + 1\)) and \(x \ge a_1, a_2, a_3, a_4, a_5\). For each \(i \in \mathcal I_{\mathcal F}(x)\), the family axiom `sizes` provides \(\mathrm{SizeQD}(\mathcal L_{\mathcal F}(x, i))\) and \(\mathrm{SizeG}(\mathcal L_{\mathcal F}(x, i))\), while `nprimeDef` provides \(\mathrm{DV.NprimeDef}(D_{\mathcal F}(x, i), \mathcal L_{\mathcal F}(x, i))\). Together with the five extracted hypotheses evaluated at \((x, i)\), Proposition 37 gives, for every word \(u\) of \(D_{\mathcal F}(x, i)\),
\[
\Bigl| N_u.\mu - \widehat N_u.\mu - \sum_{w \in \mathcal L_{\mathcal F}(x,i).\mathrm{supp}} \mathrm{sz}\bigl(w, \mathcal L_{\mathcal F}(x,i).\mathrm{sg}(u, w)\bigr) \Bigr|
\le C \cdot X''_{\mathcal L_{\mathcal F}(x,i).\mathrm{sc}}\bigl(n_{D_{\mathcal F}(x,i).R}\bigr).
\]
This is precisely \(\mathrm{LinkMu}(\mathcal F)\). \(\square\)

<!-- lean: Formalism.MainNotions.J.muTu_of_sizeTu -->
**Lemma 44 (Sufficient condition for \(\mathrm{MuTu}\)).** If there exists \(x_0 \in \mathbb R\) such that for all \(x \ge x_0\) and all \(i \in \mathcal I_{\mathcal F}(x)\), \(\mathrm{SizeTu}(\mathcal L_{\mathcal F}(x, i))\) holds, then \(\mathrm{MuTu}(\mathcal F)\) holds (with constant \(C = 2\) and the same threshold \(x_0\)).

*Proof.* Given \(x \ge x_0\), \(i \in \mathcal I_{\mathcal F}(x)\), and a word \(u\) of \(D_{\mathcal F}(x, i)\), Lemma 33 applied to \(\mathrm{SizeTu}(\mathcal L_{\mathcal F}(x, i))\) immediately yields \(\log T_u \le 2\,X''_{\mathcal L_{\mathcal F}(x,i).\mathrm{sc}}(n_{D_{\mathcal F}(x,i).R})\). \(\square\)

<!-- lean: Formalism.MainNotions.J.muDGam_of_fact -->
**Lemma 45 (Sufficient condition for \(\mathrm{MuDGam}\)).** If there exist \(C, x_0 \in \mathbb R\) such that for all \(x \ge x_0\) and all \(i \in \mathcal I_{\mathcal F}(x)\), \(\mathrm{FactDGam}(D_{\mathcal F}(x, i), C)\) holds, then \(\mathrm{MuDGam}(\mathcal F)\) holds (with constant \(|C| \cdot 10\) and threshold \(\max(x_0, x_1 + 1)\)).

*Proof.* For any \(x \ge \max(x_0, x_1 + 1)\) and \(i \in \mathcal I_{\mathcal F}(x)\), we have \(x \ge x_0\) and \(x > x_1\). The family axiom `sizes` provides \(\mathrm{SizeN}(\mathcal L_{\mathcal F}(x, i))\), \(\mathrm{SizeEta}(\mathcal L_{\mathcal F}(x, i))\), and \(\mathrm{SizeNodes}(\mathcal L_{\mathcal F}(x, i))\). Applying Lemma 35 with \(\mathrm{FactDGam}(D_{\mathcal F}(x, i), C)\) gives \(\log D_{\Gamma, u} \le |C| \cdot 10 \cdot X''_{\mathcal L_{\mathcal F}(x,i).\mathrm{sc}}(n_{D_{\mathcal F}(x,i).R})\) for every word \(u\) of \(D_{\mathcal F}(x, i)\). \(\square\)

<!-- lean: Formalism.MainNotions.J.muZero_of_linkDIV -->
**Lemma 46 (Extraction of \(\mathrm{MuZero}\) from \(\mathrm{LinkDIV}\)).** Let \(C_{\mathrm{abs}}, C_H \in \mathbb R\). If \(\mathrm{LinkDIV}(\mathcal F, C_{\mathrm{abs}}, C_H)\) holds, then \(\mathrm{MuZero}(\mathcal F)\) holds.

*Proof.* By definition of \(\mathrm{LinkDIV}(\mathcal F, C_{\mathrm{abs}}, C_H)\), there exist \(C, x_0 \in \mathbb R\) such that for all \(x \ge x_0\) and all \(i \in \mathcal I_{\mathcal F}(x)\), the nine-part divisibility-link condition holds for \(\mathcal L_{\mathcal F}(x, i)\). Projecting onto its third conjunct gives \(\mathcal L_{\mathcal F}(x, i).\mathrm{ZeroAbove}\) for all \(x \ge x_0\) and \(i \in \mathcal I_{\mathcal F}(x)\), which is \(\mathrm{MuZero}(\mathcal F)\). \(\square\)

<!-- lean: Formalism.MainNotions.J.linkMu_of_linkDIV -->
**Theorem 47 (Family-level slope comparison from \(\mathrm{LinkDIV}\)).** Let \(C_{\mathrm{abs}}, C_H \in \mathbb R\). If \(\mathrm{LinkDIV}(\mathcal F, C_{\mathrm{abs}}, C_H)\), \(\mathrm{NuFullF}(\mathcal F)\), \(\mathrm{MuRank}(\mathcal F)\), \(\mathrm{MuTu}(\mathcal F)\), and \(\mathrm{MuDGam}(\mathcal F)\) all hold, then \(\mathrm{LinkMu}(\mathcal F)\) holds.

*Proof.* By Lemma 46, \(\mathrm{LinkDIV}(\mathcal F, C_{\mathrm{abs}}, C_H)\) implies \(\mathrm{MuZero}(\mathcal F)\). By \(\mathrm{NuFullF}(\mathcal F)\), there exists \(x_0 \in \mathbb R\) such that for all \(x \ge x_0\) and \(i \in \mathcal I_{\mathcal F}(x)\), \(D_{\mathcal F}(x, i).\mathrm{NuFull}\) holds; projecting onto the first conjunct of `NuFull` gives finite generation of \((D_{\mathcal F}(x, i).\mathrm{div}.\mathrm{Nu}\,u).L\) for every word \(u\), establishing \(\mathrm{MuFG}(\mathcal F)\). Applying Theorem 43 to \(\mathrm{MuZero}(\mathcal F)\), \(\mathrm{MuFG}(\mathcal F)\), \(\mathrm{MuRank}(\mathcal F)\), \(\mathrm{MuTu}(\mathcal F)\), and \(\mathrm{MuDGam}(\mathcal F)\) yields \(\mathrm{LinkMu}(\mathcal F)\). \(\square\)
