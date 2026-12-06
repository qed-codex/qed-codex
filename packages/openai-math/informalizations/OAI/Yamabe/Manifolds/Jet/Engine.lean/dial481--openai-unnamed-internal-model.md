---
{
  "module": "OAI/Yamabe/Manifolds/Jet/Engine.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Jet/Engine.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Jet/Engine.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Engine of the jet tactic


### `attempt?`

 Try an action; restore state on failure. 

### `openRule`

 Set up proof metavariables. 

### `OpenRule.finish`

 After matching an open rule, run instance synthesis. 

 ### Matching the focal expression 

### `shapeOK`

 Loose shape guard.
Notable restrictions:
* A rule with application body won't match a lambda body
  (unless the head is a metavariable).
* A rule syntactically constant in a binder only matches goals
  syntactically constant in the same binder.


### `unifyApp`

 Match same-head application arguments. Instance arguments that aren't
just metavariables are postponed. `skip` is for already unified arguments. 

### `matchFocus`

 After shapeOK. `xs` for the extra binders. 

### `matchGeneric`

 Generic matcher. Unify types of binders progressively, then focus,
then remaining arguments. 

 ### Generic split rules 

### `applySplit`

 Apply a split rule. 

 ### Composition utilities 

### `prodProj?`

 Access `z.1` or `z.2`, possibly overapplied. 

### `headProj`

 Head normalization including projections.
If stuck on a projection, this does not necessarily normalize the argument. 

### `accesses`

 Find projection paths used at rigid positions in a pattern,
to help infer inner functions in composition rules. 

### `matchComp`

 Create metavariables for matching a composition.
Expects `p` function body on source `Y`, `t` body on source `X`. 

 ### Candidates 

### `LocalKey`

 Local discrimination key optionally indexes on fvar head too. 

### `Config`

 Application strategies; each alternative is tried separately, allowing
backtracking if e.g. a strategy leaves metavariables unsolved. 

### `Config.fast`

 Special cases tried before rule retrieval. 

### `Config.unfold`

 Also unfolded on fallback (with transparency bumped to default). 

### `accept`

 Final step of matching an alternative: check universe constraints, collect
remaining subgoals, reject if anything other than proofs remains, assign. 

### `side`

 Very limited same-head assumption for side goals. 

 ### Recursion and caching 
