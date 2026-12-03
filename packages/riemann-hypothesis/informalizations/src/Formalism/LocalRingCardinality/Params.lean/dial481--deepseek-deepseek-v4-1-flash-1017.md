---
module: "src/Formalism/LocalRingCardinality/Params.lean"
declarations: ["Formalism.BasicNotions.Ranks", "Formalism.BasicNotions.Ranks.n", "Formalism.BasicNotions.Ranks.f", "Formalism.BasicNotions.Ranks.r", "Formalism.BasicNotions.Ranks.nV", "Formalism.BasicNotions.Ranks.N", "Formalism.BasicNotions.Ranks.rS", "Formalism.BasicNotions.Ranks.rankY", "Formalism.BasicNotions.Ranks.rankX'", "Formalism.BasicNotions.Ranks.sigY0", "Formalism.BasicNotions.Ranks.sigW", "Formalism.BasicNotions.HCParam", "Formalism.BasicNotions.sExp", "Formalism.BasicNotions.sExp'", "Formalism.BasicNotions.RankBaseSpaceEq", "Formalism.BasicNotions.SignatureBaseSpaceSum", "Formalism.BasicNotions.FactSigW", "Formalism.BasicNotions.SignatureBaseMiddleEq", "Formalism.BasicNotions.FactWmDef", "Formalism.BasicNotions.FactXm", "Formalism.BasicNotions.FactYm", "Formalism.BasicNotions.FactNStep", "Formalism.BasicNotions.FactNEven", "Formalism.BasicNotions.FactROdd", "Formalism.BasicNotions.FactSigmaCount", "Formalism.BasicNotions.FactNV", "Formalism.BasicNotions.FactHCMono", "Formalism.BasicNotions.factHCMono"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "05f249d67ded0bb200ff87f3ae40b02a360de74a130d92a3879225dcd4e5b10f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 32, "undecided": 4, "verified": 28, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.BasicNotions`. Within it, the namespace `Ranks` is used for D2–D11, where a structure element $R$ of type `Formalism.BasicNotions.Ranks` is fixed and is an explicit parameter. All types occurring in the module lie in `Type`; there is no universe polymorphism. No notation is introduced and no declaration is marked noncomputable. Natural-number subtraction and division are the usual operations on $\mathbb N$; when a natural number is used as a rational number, the coercion to $\mathbb Q$ is understood.

---

D1. `Formalism.BasicNotions.Ranks`

This is a structure extending `Formalism.HC.Frame`. It inherits all fields of that structure, including the natural number `ord`; those inherited fields are not repeated here. The new fields, in order, are:

- `k`, a natural number;
- `m`, a natural number;
- `t`, a natural number;
- `k_even`, asserting that $k$ is even;
- `m_even`, asserting that $m$ is even;
- `t_odd`, asserting that $t$ is odd;
- `two_le_m`, asserting $2 \le m$;
- `m_add_three_le_k`, asserting $m+3 \le k$;
- `rank_add_five_le`, asserting $k+m-1+5 \le t$, with natural-number subtraction;
- `three_m_lt_t`, asserting $3m < t$;
- `m_le_f`, asserting $m \le 2\,\mathrm{ord}$;
- `f_le_k`, asserting $2\,\mathrm{ord} \le k$;
- `m_sq_le_N`, asserting $m^2 \le k + m(t+1)$.

---

D2. `Formalism.BasicNotions.Ranks.n`

For an explicit $R$, $n_R$ is the inherited natural number $R.\mathrm{ord}$.

---

D3. `Formalism.BasicNotions.Ranks.f`

For an explicit $R$, $f_R = 2 n_R$.

---

D4. `Formalism.BasicNotions.Ranks.r`

For an explicit $R$, $r_R = k_R + m_R - 1$, using natural-number subtraction.

---

D5. `Formalism.BasicNotions.Ranks.nV`

For an explicit $R$, $\mathrm{nV}_R = r_R + t_R$.

---

D6. `Formalism.BasicNotions.Ranks.N`

For an explicit $R$ and explicit $j\in\mathbb N$,

$$
N_R(j)=k_R+j\,(t_R+1).
$$

---

D7. `Formalism.BasicNotions.Ranks.rS`

For an explicit $R$, $\mathrm{rS}_R = m_R/2-1$, using natural-number division and subtraction.

---

D8. `Formalism.BasicNotions.Ranks.rankY`

For an explicit $R$ and explicit $j\in\mathbb N$,

$$
\mathrm{rankY}_R(j)=r_R+j\,t_R.
$$

---

D9. `Formalism.BasicNotions.Ranks.rankX'`

For an explicit $R$,

$$
\mathrm{rankX}'_R = r_R+m_R\,t_R.
$$

---

D10. `Formalism.BasicNotions.Ranks.sigY0`

For an explicit $R$,

$$
\mathrm{sigY0}_R=(k_R+\mathrm{rS}_R,\ \mathrm{rS}_R+1).
$$

---

D11. `Formalism.BasicNotions.Ranks.sigW`

For an explicit $R$ and explicit $j\in\mathbb N$,

$$
\mathrm{sigW}_R(j)=(k_R+j-1,\ m_R-j),
$$

using natural-number subtraction.

---

D12. `Formalism.BasicNotions.HCParam`

For an explicit $R$, this is a structure. Its data fields, in order, are:

- `u`, a function from the indices $0,\dots,k_R-1$ to $\mathbb Q$;
- `v`, a function from the indices $0,\dots,k_R-2$ to $\mathbb Q$, where the upper bound uses natural-number subtraction;
- `b`, a function from the indices $0,\dots,m_R-1$ to $\mathbb Q$;
- `e`, a function from the indices $0,\dots,m_R-1$ to $\mathbb Q$.

Here `e` is a rational-valued field of `HCParam`, distinct from the inherited natural-valued field `e` of `Ranks`.

The proof fields, in order, are:

- `u_gt_v`: for every index $i$ with $i<k_R-1$, one has $v_i < u_i$.
- `v_gt_u`: for every index $i$ with $i<k_R-1$, one has $u_{i+1} < v_i$.
- `u_last_gt`: for every proof that $0<k_R$ and every proof that $0<m_R$, one has $-b_0 < u_{k_R-1}$, with the indices using the corresponding positivity witnesses.
- `gap_be`: for every $j<m_R$,
  

$$
\frac{t_R+3}{2}\le e_j-b_j.
$$

- `gap_eb`: for every $j<m_R$ and every proof that $j+1<m_R$,
  

$$
\frac{t_R+3}{2}\le b_{j+1}-e_j.
$$

- `e_int`: for every $j<m_R$, there exists an integer $z$ such that $e_j=z$.
- `u_half`: for every $i<k_R$, there exists an integer $z$ such that $u_i=z+\frac12$.
- `v_int`: for every $i<k_R-1$, there exists an integer $z$ such that $v_i=z$.
- `b_int`: for every $j<m_R$, there exists an integer $z$ such that $b_j=z$.

All displayed inequalities are in $\mathbb Q$.

---

D13. `Formalism.BasicNotions.sExp`

For explicit $R$, $ej\in\mathbb Q$, and $j\in\mathbb N$,

$$
\mathrm{sExp}_R(ej,j)=ej-\frac{N_R(j-1)}{2},
$$

where $j-1$ is natural-number subtraction.

---

D14. `Formalism.BasicNotions.sExp'`

For explicit $R$, $ej\in\mathbb Q$, and $j\in\mathbb N$,

$$
\mathrm{sExp}'_R(ej,j)=ej-\frac{N_R(j)}{2}.
$$

---

D15. `Formalism.BasicNotions.wG`

For explicit $R$, $ej\in\mathbb Q$, and $j\in\mathbb N$,

$$
\mathrm{wG}_R(ej,j)
=ej-\frac{k_R}{2}-\frac{(2j-1)(t_R+1)}{2},
$$

with the natural numbers interpreted in $\mathbb Q$.

---

D16. `Formalism.BasicNotions.RankBaseSpaceEq`

The proposition

$$
\forall R,\quad N_R(0)+1+2\,\mathrm{rS}_R=r_R.
$$

---

D17. `Formalism.BasicNotions.SignatureBaseSpaceSum`

The proposition

$$
\forall R,\quad (\mathrm{sigY0}_R)_1+(\mathrm{sigY0}_R)_2=r_R.
$$

---

D18. `Formalism.BasicNotions.FactSigW`

The proposition that for every $R$ and every $j\in\mathbb N$, if $1\le j$ and $j\le m_R$, then

$$
(\mathrm{sigW}_R(j))_1+(\mathrm{sigW}_R(j))_2=r_R.
$$

---

D19. `Formalism.BasicNotions.SignatureBaseMiddleEq`

The proposition

$$
\forall R,\quad \mathrm{sigY0}_R=\mathrm{sigW}_R(m_R/2),
$$

where $m_R/2$ is natural-number division.

---

D20. `Formalism.BasicNotions.FactWmDef`

The proposition that for every $R$,

$$
(\mathrm{sigW}_R(m_R))_2=0
\quad\text{and}\quad
(\mathrm{sigW}_R(m_R))_1=r_R.
$$

---

D21. `Formalism.BasicNotions.FactXm`

The proposition

$$
\forall R,\quad N_R(m_R)=\mathrm{rankX}'_R+1.
$$

---

D22. `Formalism.BasicNotions.FactYm`

The proposition

$$
\forall R,\quad \mathrm{rankY}_R(m_R)=\mathrm{rankX}'_R.
$$

---

D23. `Formalism.BasicNotions.FactNStep`

The proposition

$$
\forall R,\ \forall j\in\mathbb N,\quad
N_R(j+1)=N_R(j)+(t_R+1).
$$

---

D24. `Formalism.BasicNotions.FactNEven`

The proposition

$$
\forall R,\ \forall j\in\mathbb N,\quad N_R(j)\text{ is even}.
$$

---

D25. `Formalism.BasicNotions.FactROdd`

The proposition

$$
\forall R,\quad r_R\text{ is odd}.
$$

---

D26. `Formalism.BasicNotions.FactSigmaCount`

The proposition

$$
\forall R,\quad (k_R-1)+m_R=r_R,
$$

using natural-number subtraction.

---

D27. `Formalism.BasicNotions.FactSShift`

The proposition that for every $R$, every $ej\in\mathbb Q$, and every $j\in\mathbb N$, if $1\le j$, then

$$
\mathrm{sExp}_R(ej,j)-\mathrm{sExp}'_R(ej,j)=\frac{t_R+1}{2}.
$$

---

D28. `Formalism.BasicNotions.FactWG`

The proposition that for every $R$, every $ej\in\mathbb Q$, and every $j\in\mathbb N$, if $1\le j$, then

$$
\mathrm{wG}_R(ej,j)
=\mathrm{sExp}_R(ej,j)-\frac{j(t_R+1)}{2}.
$$

---

D29. `Formalism.BasicNotions.FactSInt`

The proposition that for every $R$, every integer $z$, and every $j\in\mathbb N$, if $1\le j$, then both of the following hold:

- there exists an integer $a$ such that $\mathrm{sExp}_R(z,j)=a$;
- there exists an integer $a$ such that $\mathrm{sExp}'_R(z,j)=a$.

Here $z$ is regarded as a rational number.

---

D30. `Formalism.BasicNotions.FactNV`

The proposition

$$
\forall R,\quad \mathrm{nV}_R-r_R=t_R,
$$

using natural-number subtraction.

---

D31. `Formalism.BasicNotions.FactHCMono`

The proposition that for every $R$ and every $P$ of type `Formalism.BasicNotions.HCParam R`, the following four assertions hold, in this order:

1. For every $i<k_R-1$,
   

$$
P.v_i<P.u_i
   \quad\text{and}\quad
   P.u_{i+1}<P.v_i.
$$

2. For every proof that $0<k_R$ and every proof that $0<m_R$,
   

$$
-P.b_0<P.u_{k_R-1},
$$

   with the indices using the corresponding positivity witnesses.
3. For every $j<m_R$,
   

$$
-P.e_j<-P.b_j.
$$

4. For every $j<m_R$ and every proof that $j+1<m_R$,
   

$$
-P.b_{j+1}<-P.e_j.
$$

---

D32. `Formalism.BasicNotions.factHCMono`

This is a theorem proving the closed proposition `Formalism.BasicNotions.FactHCMono`.

The proof fixes $R$ and $P$. It first observes, by positivity, that $0\le t_R$ in $\mathbb Q$. It then establishes the four-part conjunction required by `FactHCMono`.

For the first part, it uses the fields `u_gt_v` and `v_gt_u` of $P$ to obtain $P.v_i<P.u_i$ and $P.u_{i+1}<P.v_i$ for each $i<k_R-1$. The second part is exactly the field `u_last_gt` of $P$. For the third part, fix $j<m_R$; the field `gap_be` gives

$$
\frac{t_R+3}{2}\le P.e_j-P.b_j,
$$

and together with $0\le t_R$, linear arithmetic yields $-P.e_j<-P.b_j$. For the fourth part, fix $j<m_R$ and a proof that $j+1<m_R$; the field `gap_eb` gives

$$
\frac{t_R+3}{2}\le P.b_{j+1}-P.e_j,
$$

and again, together with $0\le t_R$, linear arithmetic yields $-P.b_{j+1}<-P.e_j$. Thus the proof uses only the defining fields of `HCParam` and linear arithmetic over $\mathbb Q$.
