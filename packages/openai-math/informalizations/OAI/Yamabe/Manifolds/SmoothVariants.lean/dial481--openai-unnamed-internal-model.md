---
{
  "module": "OAI/Yamabe/Manifolds/SmoothVariants.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SmoothVariants.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SmoothVariants.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Generating regularity lemmas

The attribute `@[aos]` specializes a lemma about regularity within a set to a
point, a whole set or the whole space. All variants are applications of the
original lemma. The optional arguments `A`, `O` and `Sm` select the desired
variants and can specify their names.


### `variant?`

 Identify variants of a Manifolds `W` declaration. Non-predicates unchanged
in mode O (since no specialization to univ). 

### `genName`

 Name heuristic. Replace within predicate parent if recognized, plus
underscore-separated W tokens matching constants used in type. 

### `rewrapUniv`

 Cosmetic rewriting for expressions at univ. Assuming conventions.
Rewrites W constants which have univ as argument to their variants, if
any; picks first univ argument. Assumes fixed argument/universe order. 

### `withArgs`

 Opens lemma arguments, specializing sets as needed. 

### `genPred`

 within predicate to corresponding O or Sm predicate 

### `genHyps`

 Generalize point-dependent hypotheses. Others unchanged. Assumes no
inter-hypothesis dependencies on changing arguments (proof would contain
dangling free variables). 
