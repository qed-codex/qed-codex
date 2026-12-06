---
module: "src/New/Determinant/AuxiliaryForms/GridPaths.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "82cba5d045d68061fe6b370ca7fc7e6b34740d96b72734c55fe13db296394451", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 32, "undecided": 25, "verified": 4, "wrong": 3}
---

# Account of the module (namespace `New`)

## Setting

- The module is one `noncomputable section` inside the namespace `New`, with the `Finset` namespace opened. Thus $\mathrm{range}\,n=\{0,\dots,n-1\}$, $\times$ on finsets is the product finset, and $\#$ is cardinality.
- Throughout `New.GridPath`, the natural numbers $a_0,b_0,a,b,a',b',m$ are implicit variables.
- Throughout `New.TwoGridPath`, the variables are $m\in\mathbb N$, two elements $\Gamma,\Gamma'$ of `TwoGridPath m`, and $s\in\mathbb N\times\mathbb N$, all implicit.
- `GridPath a₀ b₀ a b` is a type in `Type`, and `TwoGridPath m` is a structure in `Type`. `TwoGridPath.Turn` is a family of propositions.
- Conventions for paths: a path goes from a start point $(a_0,b_0)$ to an endpoint $(a,b)$. A "down" step lowers the second coordinate by one. A "right" step raises the first coordinate by one.
- Notation used in this account only: for a path $p$, write $p\downarrow$ and $p\rightarrow$ for the paths obtained by adding a down step or a right step at the end. Write $p\cdot q$ for the concatenation (`append`). A "corner" $q\downarrow\rightarrow\cdot r$ means: first $q$, then a down step, then a right step, then $r$. Its flipped version $q\rightarrow\downarrow\cdot r$ goes right and then down.

---

## D1. `New.GridPath` (inductive)

For explicit parameters $a_0,b_0\in\mathbb N$ this is a family of types indexed by the endpoint $(a,b)\in\mathbb N\times\mathbb N$. There are three constructors.

- `nil`: the empty path, whose endpoint equals the start $(a_0,b_0)$.
- `down`: with $a,b$ implicit, it takes a path ending at $(a,b+1)$ and yields a path ending at $(a,b)$.
- `right`: with $a,b$ implicit, it takes a path ending at $(a,b)$ and yields a path ending at $(a+1,b)$.

## D2. `New.GridPath.append`

The inputs are a path $p$ from $(a_0,b_0)$ to $(a,b)$ and a path $q$ from $(a,b)$ to $(a',b')$. Both are explicit, and $a',b'$ are implicit. The output is a path from $(a_0,b_0)$ to $(a',b')$. It is defined by recursion on $q$:

- appending the empty path gives $p$;
- appending $q'\downarrow$ gives $(p\cdot q')\downarrow$;
- appending $q'\rightarrow$ gives $(p\cdot q')\rightarrow$.

## D3. `New.GridPath.column`

The input is a proof $hb$ that $b\le m$, with $b,m$ implicit. The output is a path from $(0,m)$ to $(0,b)$. It is built by decreasing induction on $b$ below $m$. At $b=m$ it is the empty path. Passing from $b+1$ to $b$ adds one down step. So it consists of $m-b$ consecutive down steps.

## D4. `New.GridPath.row`

The inputs are $m$ and $a$, both explicit. The output is a path from $(0,m)$ to $(a,m)$. It is defined by recursion on $a$. For $a=0$ it is empty. For $a+1$ it is the path for $a$ followed by one right step. So it consists of $a$ right steps.

## D5. `New.GridPath.squares`

For a path $p$ from $(a_0,b_0)$ to $(a,b)$ this is a finite set of pairs of naturals, defined by recursion on $p$:

- for the empty path it is $\emptyset$;
- for $p'\downarrow$ ending at $(a,b)$ it is $\mathrm{squares}(p')\cup(\mathrm{range}\,a\times\{b\})$;
- for $p'\rightarrow$ it is $\mathrm{squares}(p')$.

## D6. `New.GridPath.column_self`

Statement: for $b=m$, the path `column` built from the reflexive inequality $m\le m$ is the empty path.
Proof: unfold the definition of `column` and use the lemma saying that decreasing induction at the base point returns the base value (`Nat.decreasingInduction_self`).

## D7. `New.GridPath.column_of_lt`

Statement: let $b<m$. Then the column built from $b\le m$ (obtained from $b<m$) equals the column built from $b+1\le m$ with one down step added.
Proof: unfold `column` on both sides and use the lemma describing decreasing induction one step from the left (`Nat.decreasingInduction_succ_left`), supplying $b<m$ as the relevant step hypothesis.

## D8. `New.GridPath.le_and_le`

Statement: for any path $p$ from $(a_0,b_0)$ to $(a,b)$, $a_0\le a$ and $b\le b_0$.
Proof: induction on $p$. Each of the three cases is linear arithmetic, closed by `omega`.

## D9. `New.GridPath.eq_row`

Statement: every path $p$ from $(0,m)$ to $(a,m)$ equals $\mathrm{row}(m,a)$.
Proof:

1. No path from $(0,m)$ to any $(k,m+1)$ exists. By `le_and_le` it would give $m+1\le m$.
2. Induct on $a$. For $a=0$, case on $p$. The empty path is $\mathrm{row}(m,0)$, and the `down` case contradicts step 1.
3. For $a+1$, case on $p$. The `down` case again contradicts step 1. In the `right` case $p=q\rightarrow$, the induction hypothesis gives $q=\mathrm{row}(m,a)$, which matches the definition of $\mathrm{row}(m,a+1)$.

## D10. `New.GridPath.squares_append`

Statement: for $p$ from $(a_0,b_0)$ to $(a,b)$ and $q$ from $(a,b)$ to $(a',b')$, $\mathrm{squares}(p\cdot q)=\mathrm{squares}(p)\cup\mathrm{squares}(q)$.
Proof: induction on $q$. Unfold the definitions of `append` and `squares` and use the induction hypothesis in each case.

## D11. `New.GridPath.bounds_of_mem_squares`

Statement: if $p$ goes from $(a_0,b_0)$ to $(a,b)$ and $s\in\mathrm{squares}(p)$, then $s_1<a$, $b\le s_2$ and $s_2<b_0$.
Proof: induction on $p$.

- The empty path has no squares.
- For a down step, the new squares are the old ones together with $\mathrm{range}\,a\times\{b\}$. The old ones satisfy the bounds by the induction hypothesis and have $s_2\ge b+1\ge b$. The new row has $s_2=b$, and $b<b_0$ because `le_and_le` applied to the shorter path gives $b+1\le b_0$.
- For a right step, the squares are unchanged and the first-coordinate bound only gets weaker.

All of this is closed by `grind`.

## D12. `New.GridPath.squares_row`

Statement: $\mathrm{squares}(\mathrm{row}(m,a))=\emptyset$.
Proof: induction on $a$, unfolding `row` and `squares`.

## D13. `New.GridPath.notMem_squares_down_right_append`

Statement: let $q$ go from $(a_0,b_0)$ to $(i,j+1)$ and $r$ from $(i+1,j)$ to $(a,b)$. Then $(i,j)\notin\mathrm{squares}(q\downarrow\rightarrow\cdot r)$.
Proof:

1. $(i,j)\notin\mathrm{squares}(q)$, since D11 forces second coordinates in $q$ to be $\ge j+1$.
2. $(i,j)\notin\mathrm{squares}(r)$, since D11 forces first coordinates in $r$ to be $<i+1$... precisely, the second coordinates of squares of $r$ are $<j$ (the start height of $r$ is $j$), so $(i,j)$ is excluded.
3. Using D10 and the definition of `squares`, the set is $\mathrm{squares}(q)\cup(\mathrm{range}\,i\times\{j\})\cup\mathrm{squares}(r)$. The point $(i,j)$ lies in none of the three pieces.

## D14. `New.GridPath.squares_right_down_append`

Statement: for the same $q,r$, $\mathrm{squares}(q\rightarrow\downarrow\cdot r)=\{(i,j)\}\cup\mathrm{squares}(q\downarrow\rightarrow\cdot r)$.
Proof: first note $\mathrm{range}(i+1)\times\{j\}=\{(i,j)\}\cup(\mathrm{range}\,i\times\{j\})$. Then unfold with D10 and the definition of `squares`. The flipped corner contributes the row piece over $\mathrm{range}(i+1)$ and the other contributes the one over $\mathrm{range}\,i$.

## D15. `New.GridPath.exists_corner_or_eq_down_or_eq`

Statement: for any $p$ from $(a_0,b_0)$ to $(a,b)$, at least one of the following holds.

1. $p=q\downarrow\rightarrow\cdot r$ for some $i,j$, some $q$ from $(a_0,b_0)$ to $(i,j+1)$, and some $r$ from $(i+1,j)$ to $(a,b)$.
2. $p=q\downarrow$ for some $q$ from $(a_0,b_0)$ to $(a,b+1)$.
3. $b=b_0$.

Proof: induction on $p$.

- The empty path satisfies case 3.
- A path of the form $p'\downarrow$ satisfies case 2.
- For $p'\rightarrow$, apply the induction hypothesis to $p'$.
  - If $p'$ falls under case 1 with data $(i,j,q,r)$, then $p'\rightarrow$ falls under case 1 with $r$ replaced by $r\rightarrow$.
  - If $p'=q\downarrow$, then $p'\rightarrow=q\downarrow\rightarrow\cdot\,\mathrm{nil}$, which is case 1 with $(i,j)$ equal to the endpoint of $p'$ and empty $r$.
  - If $b=b_0$, case 3 is unchanged.

---

## D16. `New.TwoGridPath` (structure)

The parameter is $m\in\mathbb N$, explicit. The fields, in order, are:

- `diagonalIndex`, a natural number $d$.
- `half`, a function that assigns to each Boolean a path from $(0,m)$ to $(d,d)$.

## D17. `New.TwoGridPath.first`

For explicit $m$, this is the structure with $d=0$ and both halves equal to the column path from $(0,m)$ to $(0,0)$, built from $0\le m$.

## D18. `New.TwoGridPath.last`

For explicit $m$, this is the structure with $d=m$ and both halves equal to $\mathrm{row}(m,m)$, the path from $(0,m)$ to $(m,m)$.

## D19. `New.TwoGridPath.Turn` (inductive)

This is a relation, valued in propositions, among an element $\Gamma$ of `TwoGridPath m`, a square $s\in\mathbb N\times\mathbb N$ and a second element $\Gamma'$. The parameter is $m$. There are two constructors.

- `inner`. The explicit data are $\Gamma$, a Boolean $z$, natural numbers $a,b$ (implicit), a path $q$ from $(0,m)$ to $(a,b+1)$, a path $r$ from $(a+1,b)$ to $(d,d)$ with $d=\Gamma.\mathrm{diagonalIndex}$, and a hypothesis that half $z$ of $\Gamma$ equals $q\downarrow\rightarrow\cdot r$. The conclusion relates $\Gamma$ to the square $(a,b)$ if $z$ is false, or the swapped square $(b,a)$ if $z$ is true. The resulting $\Gamma'$ has the same diagonal index $d$ and the same halves, except that half $z$ is replaced by $q\rightarrow\downarrow\cdot r$.
- `diagonal`. For an implicit $j$ and an explicit family $q$ assigning to each Boolean $z$ a path from $(0,m)$ to $(j,j+1)$, the structure with index $j$ and halves $q(z)\downarrow$ is related at the square $(j,j)$ to the structure with index $j+1$ and halves $q(z)\rightarrow$.

## D20. `New.TwoGridPath.squares`

For $\Gamma$ with index $d$, this is the finite set
$$(\mathrm{range}\,d\times\mathrm{range}\,d)\ \cup\ \mathrm{squares}(\Gamma.\mathrm{half}(\text{false}))\ \cup\ \mathrm{swap}\big[\mathrm{squares}(\Gamma.\mathrm{half}(\text{true}))\big],$$
where $\mathrm{swap}$ exchanges the two coordinates and the last term is the image of the set under it.

## D21. `New.TwoGridPath.mem_squares`

Statement: $s\in\Gamma.\mathrm{squares}$ if and only if one of the following holds: both $s_1<d$ and $s_2<d$; or $s\in\mathrm{squares}(\Gamma.\mathrm{half}(\text{false}))$; or the swap of $s$ is in $\mathrm{squares}(\Gamma.\mathrm{half}(\text{true}))$.
Proof: unfold the definition and close by `grind`.

## D22. `New.TwoGridPath.diagonalIndex_le`

Statement: for explicit $\Gamma$, $d\le m$.
Proof: apply D8 to the false half, which runs from $(0,m)$ to $(d,d)$, and take the second conclusion.

## D23. `New.TwoGridPath.squares_subset`

Statement: for explicit $\Gamma$, $\Gamma.\mathrm{squares}\subseteq\mathrm{range}\,m\times\mathrm{range}\,m$.
Proof: for a point $(i,j)$ in the set it suffices to show $i<m$ and $j<m$. Use D22 and D21, which give three cases.

- If $i,j<d$, then both are below $m$ since $d\le m$.
- If $(i,j)$ is in the squares of the false half, D11 gives $i<d$ and $j<m$.
- If $(j,i)$ is in the squares of the true half, D11 gives $j<d$ and $i<m$.

Each case follows by `omega`.

## D24. `New.TwoGridPath.squares_first`

Statement: $\mathrm{squares}(\mathrm{first}\ m)=\emptyset$.
Proof: unfold the definitions. The square block is empty because $d=0$. D11 shows that the column halves have no squares, since such a square would need first coordinate $<0$. This is closed by `grind`.

## D25. `New.TwoGridPath.squares_last`

Statement: $\mathrm{squares}(\mathrm{last}\ m)=\mathrm{range}\,m\times\mathrm{range}\,m$.
Proof: unfold the definitions. By D12 both halves have empty square sets, leaving only the block $\mathrm{range}\,m\times\mathrm{range}\,m$.

## D26. `New.TwoGridPath.Turn.squares_eq`

Statement: if $\Gamma$ turns at $s$ to $\Gamma'$, then $s\notin\Gamma.\mathrm{squares}$ and $\Gamma'.\mathrm{squares}=\{s\}\cup\Gamma.\mathrm{squares}$.
Proof: case analysis on the turn.

*Case `inner`* with data $z,a,b,q,r$ and the hypothesis on half $z$:

1. D8 for $r$ gives $d\le b$.
2. $(a,b)$ is not in the squares of half $z$. By the hypothesis, that half is $q\downarrow\rightarrow\cdot r$, so this is D13.
3. For either Boolean $z'$, $(b,a)$ is not in the squares of half $z'$. By D11 every square of that half has first coordinate $<d\le b$.
4. By the hypothesis and D14, the squares of $q\rightarrow\downarrow\cdot r$ are the squares of half $z$ with $(a,b)$ inserted.
5. Split on $z$. Non-membership follows from D21, the fact that $b<d$ fails, and items 2 and 3. The equation follows by unfolding `squares` and using item 4. Insertion of $(a,b)$ into the false half, or of $(b,a)$ via the swap into the true half, accounts for the new square.

*Case `diagonal`* with $j$ and $q$:

1. $(j,j)$ is not in the squares of $q(z)\downarrow$, because D11 would give $j<j$.
2. The block $\mathrm{range}(j+1)\times\mathrm{range}(j+1)$ equals $\{(j,j)\}$ together with $\mathrm{range}\,j\times\mathrm{range}\,j$, $\mathrm{range}\,j\times\{j\}$ and the swap image of $\mathrm{range}\,j\times\{j\}$. This uses the lemma about swapping a product (`image_swap_product`) and `grind`.
3. Non-membership of $(j,j)$ follows from D21 and item 1.
4. For the equation, unfold `squares` for both structures and the definition of the squares of a down step. Rewrite with item 2 and distribute the image over unions. Both sides are then the same union up to reordering and regrouping.

## D27. `New.TwoGridPath.Turn.mem_product`

Statement: if $\Gamma$ turns at $s$ to $\Gamma'$, then $s\in\mathrm{range}\,m\times\mathrm{range}\,m$.
Proof: by D26, $s\in\Gamma'.\mathrm{squares}$, and by D23 applied to $\Gamma'$ this set lies in the block.

## D28. `New.TwoGridPath.Turn.exists_corner_of_lt`

Statement: let $\Gamma$ turn at $(i,j)$ to $\Gamma'$ with $i<j$, and let $d$ be the index of $\Gamma$. Then there are $q$ from $(0,m)$ to $(i,j+1)$ and $r$ from $(i+1,j)$ to $(d,d)$ such that the false half of $\Gamma$ equals $q\downarrow\rightarrow\cdot r$, and $\Gamma'$ has index $d$ with the false half replaced by $q\rightarrow\downarrow\cdot r$ and the true half unchanged.
Proof: name the square $s$ with $s=(i,j)$ and case on the turn.

- For `inner` with data $z,a,b,q,r$: D8 for $r$ gives $a+1\le d\le b$. If $z$ is false, then $(i,j)=(a,b)$ and the data supply the claim. If $z$ is true, then $(i,j)=(b,a)$, so $i=b>a=j$, contradicting $i<j$ by `omega`.
- For `diagonal`: the square is $(j',j')$, giving $i=j$, contradicting $i<j$ (by `grind`).

## D29. `New.TwoGridPath.Turn.exists_half_true_eq_of_gt`

Statement: let $\Gamma$ turn at $(i,j)$ to $\Gamma'$ with $j<i$. Then there are $q$ from $(0,m)$ to $(j,i+1)$ and $r$ from $(j+1,i)$ to $(d,d)$ such that the true half of $\Gamma$ equals $q\downarrow\rightarrow\cdot r$, and $\Gamma'$ has index $d$ with the true half replaced by $q\rightarrow\downarrow\cdot r$ and the false half unchanged.
Proof: as in D28 with the roles exchanged. In the `inner` case, $a+1\le d\le b$. For $z$ false, $(i,j)=(a,b)$ gives $i<j$, contradicting $j<i$ by `omega`. For $z$ true, $(i,j)=(b,a)$ and the data give the claim. The `diagonal` case gives $i=j$, contradicting $j<i$ by `grind`.

## D30. `New.TwoGridPath.Turn.exists_eq_down_and_eq_right`

Statement: if $\Gamma$ turns at $(j,j)$ to $\Gamma'$, then there is a family $q$ of paths from $(0,m)$ to $(j,j+1)$, indexed by Booleans, such that $\Gamma$ has index $j$ and halves $q(z)\downarrow$, and $\Gamma'$ has index $j+1$ and halves $q(z)\rightarrow$.
Proof: name the square $s$ and case on the turn.

- In the `diagonal` case, the data give the claim directly.
- In the `inner` case, D8 for $r$ gives $a+1\le d\le b$, so $a<b$. The square $(a,b)$ or $(b,a)$ cannot equal $(j,j)$. This is closed by `grind`.

## D31. `New.TwoGridPath.exists_turn`

Statement: if $\Gamma\ne\mathrm{last}\ m$, there exist a square $s$ and a structure $\Gamma'$ such that $\Gamma$ turns at $s$ to $\Gamma'$.
Proof: split on whether some half of $\Gamma$ contains a corner, meaning that for some Boolean $z$ and data $a,b,q,r$ the half $z$ equals $q\downarrow\rightarrow\cdot r$.

- If so, the `inner` constructor gives a turn.
- If not, write $\Gamma$ as an index $l$ with halves. Split on whether $l=m$.
  - If $l=m$, D9 shows each half equals $\mathrm{row}(l,l)$. Then $\Gamma=\mathrm{last}\ m$, contradicting the hypothesis.
  - If $l\ne m$, apply D15 to each half. Case 1 (a corner) is excluded by assumption. Case 3 would give $l=m$, which is excluded. So case 2 holds: each half is $q(z)\downarrow$ for some path $q(z)$ from $(0,m)$ to $(l,l+1)$. Choosing these, $\Gamma$ has the form needed for the `diagonal` constructor. This gives a turn at $(l,l)$ to the structure with index $l+1$ and halves $q(z)\rightarrow$.

## D32. `New.TwoGridPath.turn_induction`

Statement: let $P$ be an implicit predicate on pairs consisting of an element of `TwoGridPath m` and a finite set of pairs of naturals. Assume:

- $P(\mathrm{last}\ m,\emptyset)$;
- for all $\Gamma,s,\Gamma'$ and every finite set $T$, if $\Gamma$ turns at $s$ to $\Gamma'$, $s\notin T$ and $P(\Gamma',T)$, then $P(\Gamma,\{s\}\cup T)$.

Then $P(\mathrm{first}\ m,\ \mathrm{range}\,m\times\mathrm{range}\,m)$.

Proof: write $B=\mathrm{range}\,m\times\mathrm{range}\,m$. It suffices to prove, for every $k$ and every $\Gamma$, that $\#(B\setminus\Gamma.\mathrm{squares})=k$ implies $P(\Gamma,B\setminus\Gamma.\mathrm{squares})$. Applying this to $\mathrm{first}\ m$ and using D24 gives the result. Prove the claim by strong induction on $k$. Fix $\Gamma$ with the cardinality hypothesis.

1. If $\Gamma=\mathrm{last}\ m$, then D25 makes $B\setminus\Gamma.\mathrm{squares}$ empty, and the first assumption applies.
2. Otherwise D31 gives $s,\Gamma'$ with $\Gamma$ turning at $s$ to $\Gamma'$. By D26, $s\notin\Gamma.\mathrm{squares}$ and $\Gamma'.\mathrm{squares}=\{s\}\cup\Gamma.\mathrm{squares}$.
3. Hence $s\notin B\setminus\Gamma'.\mathrm{squares}$.
4. Moreover $B\setminus\Gamma.\mathrm{squares}=\{s\}\cup(B\setminus\Gamma'.\mathrm{squares})$. To see this, rewrite using the equation for $\Gamma'$, remove $s$ from the difference, and reinsert it. Reinsertion is valid since $s\in B$ by D27 and $s\notin\Gamma.\mathrm{squares}$.
5. Rewrite the cardinality hypothesis and the goal with this equation. Because $s\notin B\setminus\Gamma'.\mathrm{squares}$, the cardinality of that set is $k-1<k$, so the induction hypothesis gives $P(\Gamma',B\setminus\Gamma'.\mathrm{squares})$.
6. The second assumption, with $T=B\setminus\Gamma'.\mathrm{squares}$, concludes the proof.
