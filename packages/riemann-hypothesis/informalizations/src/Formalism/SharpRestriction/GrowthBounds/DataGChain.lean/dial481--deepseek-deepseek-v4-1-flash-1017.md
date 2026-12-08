---
module: "src/Formalism/SharpRestriction/GrowthBounds/DataGChain.lean"
declarations: ["Formalism.MainNotions.G.Places.withWt", "Formalism.MainNotions.G.liftWt", "Formalism.MainNotions.G.Fills"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7f7f9194b310ab2f473d17a37f4229d621e41e094f7c487402edcbc5125d1ed3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 10, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.MainNotions.G`, with `MvPolynomial` opened. It is a noncomputable section, so all definitions below are noncomputable.

For D1 and D2 we work in the nested namespace `Formalism.MainNotions.G.Places` with ambient data: a natural number $p$; types $O$ and $Kf$ in `Type`; assumptions that $O$ is a commutative ring, a domain, and a discrete valuation ring; that $Kf$ is a field; and that $Kf$ is an $O$-algebra. There is also an explicit parameter $P : \mathrm{Places}(p,O,Kf)$. The parameters $p,O,Kf$ and the typeclass assumptions are implicit; $P$ is explicit.

For D4–D13 the ambient data are a natural number $p$ and a structure $G : \mathrm{GAtP}(p)$ from the reference material, together with the indicated additional parameters. The reference structure $\mathrm{GAtP}(p)$ lies in `Type 1`. In D3 there are no ambient variables. The notation $\sum^{f}$ in D1 denotes a finite sum.

D1. `Formalism.MainNotions.G.Places.Tminus`

The explicit parameters are $P$, $v : \mathrm{Fin}(P.nV)$, $i : \mathbb{N}$, and $F : P.\mathrm{Tup} \to P.\mathrm{Xsp}$. The definition produces a function

$$
\mathrm{Tminus}(P,v,i,F) : P.\mathrm{Tup} \to P.\mathrm{Xsp}.
$$

For $L : P.\mathrm{Tup}$,

$$
\mathrm{Tminus}(P,v,i,F)(L)
=
\sum^{f}_{L'' : \operatorname{Submodule}_{P.W\,v}(\mathrm{Fin}(P.m+1)\to P.Qq\,v)}
\sum^{f}_{h : \mathrm{IsEdge}(p,P.n'\,v,i,\langle L'',L\,v\rangle)}
F\bigl(\mathrm{update}(L,v,L'')\bigr).
$$

Here $\mathrm{update}(L,v,L'')$ is the tuple obtained from $L$ by replacing its $v$-th entry by $L''$, and the edge $\langle L'',L\,v\rangle$ has source $L''$ and target $L\,v$.

D2. `Formalism.MainNotions.G.Places.withWt`

The explicit parameters are $P$, $m' : \mathbb{N}$, a function

$$
\mathrm{lam0}' : \forall v : \mathrm{Fin}(P.nV),\ \mathrm{Fin}(P.n'\,v) \to \mathrm{Fin}(m'+1) \to \mathbb{Z},
$$

and a proof

$$
\mathrm{dom}' : \forall v,\ \mathrm{IsDominant}(\mathrm{lam0}'\,v).
$$

The result is the object of type $\mathrm{Places}(p,O,Kf)$ obtained from $P$ by replacing its fields $m$, $\mathrm{lam0}$, and $\mathrm{dom}$ by $m'$, $\mathrm{lam0}'$, and $\mathrm{dom}'$, respectively. All other fields of $P$ are unchanged.

D3. `Formalism.MainNotions.G.liftWt`

The explicit parameters are $t : \mathbb{N}$, $m : \mathbb{N}$, $\mathrm{lam} : \mathrm{Fin}(m+1) \to \mathbb{Z}$, $w : \mathbb{N} \to \mathbb{Z}$, and $j : \mathbb{N}$. The definition gives a function

$$
\mathrm{liftWt}(t,m,\mathrm{lam},w,j) : \mathrm{Fin}(m + j(t+1) + 1) \to \mathbb{Z}.
$$

For $i : \mathrm{Fin}(m+j(t+1)+1)$, its value is

$$
\begin{cases}
\mathrm{lam}(i) & \text{if } i.\mathrm{val} < m+1,\\[2mm]
-\,w\!\left(\dfrac{i.\mathrm{val}-(m+1)}{t+1}+1\right) & \text{otherwise}.
\end{cases}
$$

The subtraction and division in the second case are natural-number operations.

D4. `Formalism.MainNotions.G.Fills`

For a natural number $p$ and $G : \mathrm{GAtP}(p)$, the structure $\mathrm{Fills}(G)$ has the following fields, in order.

- `TT`: for every $v : \mathrm{Fin}(G.P.nV)$, a finite set of elements of $\mathrm{Fin}(G.P.n'\,v)$.
- `a`: for every $v : \mathrm{Fin}(G.P.nV)$, a function $\mathrm{Fin}(G.P.n'\,v) \to \mathbb{Z}$.
- `b`: for every $v : \mathrm{Fin}(G.P.nV)$, a function $\mathrm{Fin}(G.P.n'\,v) \to \mathbb{Z}$.
- `c`: a natural number.
- `base`: for every $v$, the proposition
  

$$
\mathrm{IsBaseWeight}(\mathrm{TT}(v),\mathrm{a}(v),\mathrm{b}(v),\mathrm{c},G.P.\mathrm{lam0}(v)).
$$

- `t`: a natural number.
- `mm`: a natural number.
- `w`: for every $v : \mathrm{Fin}(G.P.nV)$, a function $\mathbb{N} \to \mathrm{Fin}(G.P.n'\,v) \to \mathbb{Z}$.
- `w_ge`: for every $v$ and $s$,
  

$$
\max\bigl((c : \mathbb{Z}),\; -\,G.P.\mathrm{lam0}(v,s,\mathrm{last}(G.P.m))\bigr)
  \le w(v,1,s),
$$

  where $\mathrm{last}(G.P.m)$ is the last element of $\mathrm{Fin}(G.P.m+1)$.
- `w_mono`: for every $v$, $s$, and $j$, if $1 \le j$, then
  

$$
w(v,j,s) \le w(v,j+1,s).
$$

- `domJ`: for every $j$ and $v$, the proposition
  

$$
\mathrm{IsDominant}\!\left(
  s \mapsto \mathrm{liftWt}\bigl(t,G.P.m,G.P.\mathrm{lam0}(v,s),\, i \mapsto w(v,i,s),\, j\bigr)
  \right).
$$

D5. `Formalism.MainNotions.G.Fills.Pj`

For $Fl : \mathrm{Fills}(G)$, the definition gives a sequence

$$
\mathrm{Pj} : \mathbb{N} \to \mathrm{Places}(p,G.O,G.Kf).
$$

It is defined recursively by

$$
\mathrm{Pj}(0)=G.P,
$$

and for $j \ge 0$,

$$
\mathrm{Pj}(j+1)
=
G.P.\mathrm{withWt}\!\left(
G.P.m+(j+1)(Fl.t+1),\,
\mathrm{lam0}',\,
Fl.\mathrm{domJ}(j+1)
\right),
$$

where for every $v$ and $s$,

$$
\mathrm{lam0}'(v,s)
=
\mathrm{liftWt}\!\left(
Fl.t,\,
G.P.m,\,
G.P.\mathrm{lam0}(v,s),\,
i \mapsto Fl.w(v,i,s),\,
j+1
\right).
$$

Thus the successor places are built from $G.P$, not from the previous $\mathrm{Pj}(j)$.

D6. `Formalism.MainNotions.G.Levels`

For $p$, $G : \mathrm{GAtP}(p)$, and $Fl : \mathrm{Fills}(G)$, the structure $\mathrm{Levels}(Fl)$ has the following fields, in order.

- `compS`: a family of types indexed by $\mathbb{N}$, written $j \mapsto \mathrm{compS}(j)$. Each $\mathrm{compS}(j)$ is a type in `Type`.
- `finS`: an instance field assigning to every $j$ a `Fintype` structure on $\mathrm{compS}(j)$. This field is registered as a global instance.
- `levS`: for every $j$, a function
  

$$
\mathrm{compS}(j) \to \mathrm{Level}\bigl(Fl.\mathrm{Pj}(j+1)\bigr),
$$

  where `Level` is the reference structure.

D7. `Formalism.MainNotions.G.Levels.comp`

For $Lv : \mathrm{Levels}(Fl)$, the definition gives a family of types

$$
\mathrm{comp} : \mathbb{N} \to \mathrm{Type}
$$

defined by

$$
\mathrm{comp}(0)=G.\mathrm{comp},
\qquad
\mathrm{comp}(j+1)=Lv.\mathrm{compS}(j).
$$

D8. `Formalism.MainNotions.G.Levels.lev`

For $Lv : \mathrm{Levels}(Fl)$, the definition gives a dependent function

$$
\mathrm{lev} : (j : \mathbb{N}) \to Lv.\mathrm{comp}(j) \to \mathrm{Level}\bigl(Fl.\mathrm{Pj}(j)\bigr),
$$

defined by

$$
\mathrm{lev}(0)=G.\mathrm{lev},
\qquad
\mathrm{lev}(j+1)=Lv.\mathrm{levS}(j).
$$

Thus $\mathrm{lev}(0)$ maps $G.\mathrm{comp}$ to $\mathrm{Level}(G.P)$, and $\mathrm{lev}(j+1)$ maps $Lv.\mathrm{compS}(j)$ to $\mathrm{Level}(Fl.\mathrm{Pj}(j+1))$.

D9. `Formalism.MainNotions.G.Levels.Fm`

For $Lv : \mathrm{Levels}(Fl)$ and $j : \mathbb{N}$, the abbreviation defines

$$
\mathrm{Fm}(j)
=
Lv.\mathrm{comp}(j) \to (Fl.\mathrm{Pj}(j)).\mathrm{Tup} \to (Fl.\mathrm{Pj}(j)).\mathrm{Xsp}.
$$

It is definitionally transparent: an element of $\mathrm{Fm}(j)$ assigns to each component $c : Lv.\mathrm{comp}(j)$ a function from tuples of $(Fl.\mathrm{Pj}(j))$ to its polynomial space.

D10. `Formalism.MainNotions.G.Levels.Int`

For $Lv : \mathrm{Levels}(Fl)$ and $j : \mathbb{N}$, the definition gives a $G.O$-submodule

$$
\mathrm{Int}(j) \subseteq Lv.\mathrm{Fm}(j).
$$

It is the product submodule over all components $i : Lv.\mathrm{comp}(j)$ of the submodules

$$
(Lv.\mathrm{lev}(j,i)).M,
$$

where `M` is the reference submodule associated to a `Level`. Explicitly, an element $F : Lv.\mathrm{Fm}(j)$ belongs to $\mathrm{Int}(j)$ if and only if for every $i : Lv.\mathrm{comp}(j)$,

$$
F(i) \in (Lv.\mathrm{lev}(j,i)).M.
$$

D11. `Formalism.MainNotions.G.Levels.Tm`

The explicit parameters are $Lv$, $j : \mathbb{N}$, $v : \mathrm{Fin}((Fl.\mathrm{Pj}(j)).nV)$, $i : \mathbb{N}$, and $F : Lv.\mathrm{Fm}(j)$. The result is an element

$$
\mathrm{Tm}(j,v,i,F) : Lv.\mathrm{Fm}(j).
$$

It is defined componentwise: for every $c : Lv.\mathrm{comp}(j)$,

$$
\mathrm{Tm}(j,v,i,F)(c)
=
(Fl.\mathrm{Pj}(j)).\mathrm{Tminus}\bigl(v,i,F(c)\bigr).
$$

Here $F(c)$ is a function $(Fl.\mathrm{Pj}(j)).\mathrm{Tup} \to (Fl.\mathrm{Pj}(j)).\mathrm{Xsp}$.

D12. `Formalism.MainNotions.G.Chain`

For $Lv : \mathrm{Levels}(Fl)$, the structure $\mathrm{Chain}(Lv)$ has one field:

- `Kz`: for every $j : \mathbb{N}$, a $G.Kf$-linear map
  

$$
Lv.\mathrm{Fm}(j) \to_{\!G.Kf} Lv.\mathrm{Fm}(j+1).
$$

D13. `Formalism.MainNotions.G.Chain.chainK`

For $Ch : \mathrm{Chain}(Lv)$, the definition gives a recursively defined family of $G.Kf$-linear maps

$$
\mathrm{chainK} : (j : \mathbb{N}) \to Lv.\mathrm{Fm}(0) \to_{\!G.Kf} Lv.\mathrm{Fm}(j),
$$

with

$$
\mathrm{chainK}(0)=\mathrm{id}_{Lv.\mathrm{Fm}(0)},
$$

and for $j \ge 0$,

$$
\mathrm{chainK}(j+1)
=
Ch.\mathrm{Kz}(j) \circ \mathrm{chainK}(j).
$$

Thus $\mathrm{chainK}(j+1)$ first applies $\mathrm{chainK}(j)$ and then $Ch.\mathrm{Kz}(j)$.
