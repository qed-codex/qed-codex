---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/AbelianSchemeQuotients/SplitExtDefs.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Semi.SplitExt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b4ef227f6848c15ea79cb0daeed5bea4140317ef95b91e7ad17ad6e256fcc059", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works in a single universe $u$. All schemes mentioned are schemes in this universe, i.e. objects of `Scheme.{u}`. The declarations live in the namespace `ReciprocityTheory.ChartRestriction.G.Semi`. The module opens the namespaces `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, and `AlgebraicGeometry`, and it opens the scoped notation `CategoryTheory.Obj`. No declaration in the module is marked noncomputable.

The module also contains an attribute command registering the projection fields `SplitExt.grpB` and `SplitExt.addCommGroup` as global instances.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Semi.SplitExt`

The structure `SplitExt` takes one explicit parameter $S : \mathrm{Scheme}_{u}$. The resulting structure `SplitExt S` lies in `Type (u+1)`.

Its fields, in order, are the following.

1. `B : Over S`.  
   An object of the category of schemes over $S$.

2. `grpB : GrpObj B`.  
   An instance field giving $B$ the structure of a group object over $S$.

3. `isAbelian : IsAbelianScheme B`.  
   A proof that $B$, with the group-object structure `grpB`, is an abelian scheme in the sense of the previously defined class `IsAbelianScheme`.

4. `X : Type u`.  
   A type in universe $u$.

5. `addCommGroup : AddCommGroup X`.  
   An instance field giving $X$ the structure of an additive commutative group.

6. `free : Module.Free ℤ X`.  
   An instance field showing that $X$ is free as a module over the integers.

7. `finite : Module.Finite ℤ X`.  
   An instance field showing that $X$ is finite as a module over the integers. Thus $X$ is a finite free abelian group.

8. `O : X → RigLB B`.  
   A function assigning to each element $\chi : X$ an element of the previously defined structure `RigLB B`, depending on $B$ and its group-object structure `grpB`. For each $\chi$, the underlying `LB` object is denoted $(O\chi).L$.

9. `addIso`.  
   For every pair $\chi,\chi' : X$, there exists an element
   

$$
t : \mathrm{LB.Iso}\big((O\chi').L,\ \mathrm{LB.div}((O(\chi+\chi')).L,(O\chi).L)\big)
$$

   such that `t.IsGen` holds. Here $\chi+\chi'$ is addition in $X$.

10. `zeroTriv`.  
    There exists an element $t : \mathrm{LB.Gen}((O0).L)$ such that `t.IsGen` holds, where $0$ is the zero element of $X$.

11. `primitive`.  
    For every $\chi : X$, there exists an element
    

$$
t : \mathrm{LB.Gen}\big(\mathrm{abelian}_2(B,(O\chi).L)\big)
$$

    such that `t.IsGen` holds. Here $\mathrm{abelian}_2$ is applied to $B$, using its group-object structure, and to the underlying `LB` object $(O\chi).L$.

The fields `grpB`, `addCommGroup`, `free`, and `finite` are instance fields; the remaining fields are ordinary fields. As noted above, `SplitExt.grpB` and `SplitExt.addCommGroup` are additionally registered as global instances by an attribute command.
