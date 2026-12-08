---
module: "Minimal/Tower.lean"
declarations: []
author: "dial481"
writer: "gpt-6.2-astra"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9c269e16eab44e61955998563b95227f9ecc2cc4ae715aae5d82e17ba5ff6341", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 38, "undecided": 0, "verified": 2, "wrong": 36}
---

# Setting

Use complex continuous linear maps, finite-dimensional inner product spaces, polynomial evaluation, and the imported quantities I1, Lconst and ell. Write $E_n$ for the endomorphism space of $K_n$, $I_n=\mathrm{I1}(T_n)$, $c_n=\mathrm{Lconst}(T_n)$ and $S_k$ for functions from $\mathrm{Fin}(k)$ to Bool. An inner product is complex and linear on the right. All indices are natural numbers. Declarations inside Tower that use its data take an explicit tower first. Use $P_n,M_n$ for its plus and minus maps, and $h::s$ for prefixing a Boolean sign.

**D1.** `IspMinimal.Tower` A structure without parameters has the following fields in order. The family K assigns small types to natural numbers. Its instance fields nacg, ips and fd give respectively a normed additive commutative group, complex inner product space, and finite dimensionality over the complex numbers at every level. T assigns an element of $E_n$, V a complex linear isometry from $K_n$ into $K_{n+1}$, and Vm and Vp continuous complex linear maps in the reverse direction, denoted $M_n,P_n$. The fields τ and μ are real sequences. Fields τ_pos and μ_pos assert strict positivity everywhere, τ_zero and μ_zero give initial values one, and τ_half gives $\tau_{n+1}\le\tau_n/2$. For all $n,k$ with $k\le n$, field γ_le bounds $24c_n\tau_{n+1}$ by $2^{-(n+3)}\mu_k$. Field norm_T bounds $\|T_n\|+\tau_{n+1}$ by one. Field inter requires, for every $n,v\in K_n$, $\|T_{n+1}V_nv-V_nT_nv\|\le\tau_{n+1}\|v\|$. Field aeval_le requires $\|p(T_{n+1})\|\le\|p(T_n)\|+\mathrm{ell}(p)\tau_{n+1}$ for every level and complex polynomial. Fields Vm_V and Vp_V assert $M_nV_nb=b$ and $P_nV_nb=b$ for every $n,b$. Field pyth gives $(\|M_nv\|^2+\|P_nv\|^2)/2\le\|v\|^2$ for every upper-level $v$. Field reach takes $n,v,w$ at the upper level, hypotheses $\|v\|,\|w\|\le2$ separately and $\|M_nv\|,\|P_nw\|\ge1/2$ separately, and gives $A\in I_{n+1}$ with $\mu_{n+1}\le\operatorname{Re}\langle w,Av\rangle$. Field split takes $n,B,H\in E_n$ (the index first, then both operators) and their respective memberships in $I_n$. There exists $G\in I_{n+1}$ such that for every upper-level $v,w$, the modulus of $\langle w,Gv\rangle-(\langle P_nw,BP_nv\rangle+\langle M_nw,HM_nv\rangle)/2$ is at most $24c_n\tau_{n+1}\|v\|\|w\|$. Field rank_lt requires the complex finrank to increase strictly from $n$ to $n+1$ for every $n$.

**D2.** `IspMinimal.Tower.instCompleteSpaceK` For a tower and natural $n$, equip $K_n$ with the complete-space instance supplied by finite dimensionality over the complete scalar field.

**D3.** `IspMinimal.Tower.gam` Define a real sequence $g$ by recursion. Its initial value is zero and its value at $n+1$ is $24c_n\tau_{n+1}$.

**D4.** `IspMinimal.Tower.gam_succ` For $n$, $g(n+1)=24c_n\tau_{n+1}$ by the successor clause.

**D5.** `IspMinimal.Tower.gam_nonneg` For $m$, $0\le g(m)$ by cases, using $c_n\ge1$ and positivity of $\tau$.

**D6.** `IspMinimal.Tower.norm_T_le_one` For $n$, $\|T_n\|\le1$ by discarding the positive term in norm_T.

**D7.** `IspMinimal.Tower.τ_le_pow` For $n$, $\tau_n\le(1/2)^n$. Induct from the initial value using τ_half.

**D8.** `IspMinimal.Tower.gam_le` For $n$, $g(n+1)\le1/8$. Use γ_le at $k=0$ and $\mu_0=1$.

**D9.** `IspMinimal.Tower.sum_gam_le` For $n,k$, $\sum_{j<k}g(n+1+j)\le\mu_n(1/4-(1/2)^{k+2})$. Induct on the length using γ_le at indices $n+k,n$ for the last term and positivity of $\mu_n$.

**D10.** `IspMinimal.Tower.up` For $b$ define a dependent family of ordinary functions $U_{b,k}:K_b\to K_{b+k}$ by recursion on $k$. Start with the identity and apply $V_{b+k}$ after $U_{b,k}$ for the next step.

**D11.** `IspMinimal.Tower.up_succ` For $b,k,a\in K_b$ (indices first), $U_{b,k+1}a=V_{b+k}(U_{b,k}a)$ by construction.

**D12.** `IspMinimal.Tower.norm_up` For $b,k$ and $a\in K_b$, $\|U_{b,k}a\|=\|a\|$ by induction using isometry at each level.

**D13.** `IspMinimal.Tower.up_sub` For $b,k$ and $a,a'\in K_b$, $U_{b,k}(a-a')=U_{b,k}a-U_{b,k}a'$ by induction using linearity.

**D14.** `IspMinimal.Tower.W` For a level $n$ define $W_n$ on Booleans with values in continuous maps from $K_{n+1}$ to $K_n$. True selects $P_n$ and false selects $M_n$.

**D15.** `IspMinimal.Tower.W_V` For $n$, Boolean $h$ and $a\in K_n$, $W_n(h)(V_na)=a$ by the two left inverse laws.

**D16.** `IspMinimal.Tower.Vs` Given base $b$, recursively define $Q_{b,k}(s):K_{b+k}\to K_b$ as a continuous complex linear map for $s\in S_k$. At length zero it is the identity. At length $k+1$ compose the map for the tail on the left with $W_{b+k}$ of the initial sign on the right.

**D17.** `IspMinimal.Tower.Vs_succ_apply` For $b,k$, $s\in S_{k+1}$ and $v\in K_{b+k+1}$, $Q_{b,k+1}(s)v=Q_{b,k}(\operatorname{tail}s)(W_{b+k}(s(0))v)$.

**D18.** `IspMinimal.Tower.Vs_cons_apply` For $b,k$, Boolean $h$, $s\in S_k$ and $v\in K_{b+k+1}$, $Q_{b,k+1}(h::s)v=Q_{b,k}(s)(W_{b+k}(h)v)$ by the preceding formula.

**D19.** `IspMinimal.Tower.Vs_up` For $b,k,s\in S_k$ and $a\in K_b$, $Q_{b,k}(s)(U_{b,k}a)=a$ by cancelling the one-step maps inductively.

**D20.** `IspMinimal.Tower.sum_cons` Independent of a tower, take an implicit small additive commutative monoid $M$, $k$, and $f:S_{k+1}\to M$. The sum of $f$ over all signs equals the sum over $s\in S_k$ of $f(\mathrm{true}::s)$ plus a separate sum of $f(\mathrm{false}::s)$. Use the head-tail equivalence.

**D21.** `IspMinimal.Tower.card_signs` Independent of a tower, for $k$ the cardinality of $S_k$ coerced to the reals equals $2^k$.

**D22.** `IspMinimal.Tower.sum_norm_sq_Vs_le` For $b,k$ and $u\in K_{b+k}$, $\sum_{s\in S_k}\|Q_{b,k}(s)u\|^2\le2^k\|u\|^2$. Split by the first sign, apply induction to the two images, and use pyth.

**D23.** `IspMinimal.Tower.norm_Vm_le` For $n$ and $u\in K_{n+1}$, $\|M_nu\|\le\sqrt2\|u\|$ by dropping the other nonnegative square in pyth.

**D24.** `IspMinimal.Tower.norm_Vp_le` For $n$ and $u\in K_{n+1}$, $\|P_nu\|\le\sqrt2\|u\|$ by the corresponding square bound.

**D25.** `IspMinimal.Tower.sep` For $n$ and $B,H\in E_n$, define $D_n(B,H)\in E_{n+1}$ by the complex scalar $1/2$ times the sum of the two continuous composites $P_n^*BP_n$ and $M_n^*HM_n$, using Hilbert adjoints.

**D26.** `IspMinimal.Tower.inner_sep` For $n,B,H$ as above followed by $v,w\in K_{n+1}$, $\langle w,D_n(B,H)v\rangle=(\langle P_nw,BP_nv\rangle+\langle M_nw,HM_nv\rangle)/2$. Use the adjoint inner product identity.

**D27.** `IspMinimal.Tower.sep_sub` For $n,B,H,C,J$ with all four operators in $E_n$, $D_n(B,H)-D_n(C,J)=D_n(B-C,H-J)$ by bilinearity of composition.

**D28.** `IspMinimal.Tower.opNorm_le_of_inner_le` Without any tower, take an implicit small normed additive commutative group $E$ with complex inner product space structure, a continuous complex endomorphism $B$, an implicit real $c$, a proof $0\le c$ and a bound $|\langle w,Bv\rangle|\le c\|v\|\|w\|$ for every $v,w\in E$. Then $\|B\|\le c$. Test at $w=Bv$ and cancel its norm when positive.

**D29.** `IspMinimal.Tower.inner_sep_le` For $n,B,H$ as in D25, an implicit real $M$, bounds $\|B\|\le M,\|H\|\le M$, and $v,w\in K_{n+1}$, $|\langle w,D_n(B,H)v\rangle|\le M\|v\|\|w\|$. Apply D26, the triangle inequality and Cauchy–Schwarz to the two pairs of projected norms, and then pyth twice.

**D30.** `IspMinimal.Tower.norm_sep_le` For the same $n,B,H,M$ and two norm bounds, $\|D_n(B,H)\|\le M$ by D28 and D29.

**D31.** `IspMinimal.Tower.split_op` For $n,B,H\in E_n$ with $n$ the index and respective proofs of membership in $I_n$, there exists $G\in I_{n+1}$ with $\|G-D_n(B,H)\|\le g(n+1)$. Apply D28 to the difference using the tower's split field.

**D32.** `IspMinimal.Tower.Cop` For $b$, define recursively the operator $C_{b,k}(A)\in E_{b+k}$ for each sign-indexed family $A:S_k\to E_b$. At zero choose the entry indexed by the empty function (elimination from the empty finite type). At length $k+1$ apply $D_{b+k}$ to the two recursive results on the true-prefixed and false-prefixed subfamilies, in that order.

**D33.** `IspMinimal.Tower.inner_Cop` For $b,k,A:S_k\to E_b$ and $v,w\in K_{b+k}$, $\langle w,C_{b,k}(A)v\rangle=\big(\sum_s\langle Q_{b,k}(s)w,A(s)(Q_{b,k}(s)v)\rangle\big)/2^k$. Induct using D26, splitting the signs by head.

**D34.** `IspMinimal.Tower.rho` For $b,k$ define the real number $\rho(b,k)=\sum_{j<k}g(b+1+j)$.

**D35.** `IspMinimal.Tower.rho_zero` For $b$, $\rho(b,0)=0$ by the empty sum.

**D36.** `IspMinimal.Tower.rho_succ` For $b,k$, $\rho(b,k+1)=\rho(b,k)+g(b+k+1)$ by separating the last summand.

**D37.** `IspMinimal.Tower.splitting` For $b,k$, $A:S_k\to E_b$ and the hypothesis that every $A(s)$ belongs to $I_b$, some $A'\in I_{b+k}$ satisfies $\|A'-C_{b,k}(A)\|\le\rho(b,k)$. At length zero use the unique entry. Induct on the two subfamilies, combine their witnesses using D31, and bound the accumulated error by D27, D30 and the triangle inequality.

**D38.** `IspMinimal.Tower.fibers` For $b,k$ take $a_0,b_0\in K_b$ with, in order, $\|a_0\|\le1$, $7/8\le\|a_0\|$, $\|b_0\|\le1$, $7/8\le\|b_0\|$. Take $v,w\in K_{b+1+k}$ within distance at most $1/8$ of $U_{b+1,k}(V_ba_0)$ and $U_{b+1,k}(V_bb_0)$ respectively, measured by norms of the differences. There exists $A:S_k\to E_{b+1}$ with every $A(s)\in I_{b+1}$ and $\mu_{b+1}/2\le\operatorname{Re}\langle w,C_{b+1,k}(A)v\rangle$. Call a sign good if both projected errors have norm strictly below $1/4$. The norm and left inverse bounds imply reach applies there, using $\sqrt2<3/2$. Choose its witness on good signs and zero elsewhere. For each sign the real pairing is at least $\mu_{b+1}(1-16e_v^2-16e_w^2)$ where the errors are projected distances. D19 and D22 bound each mean squared error by $(1/8)^2$, so averaging via D33 gives the result.
