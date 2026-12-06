---
{
  "module": "OAI/Yamabe/Manifolds/Differentiate/Engine.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Differentiate/Engine.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Differentiate/Engine.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The `dy` derivative computation tactic (core engine)

This module defines `dy_core`, for use without a default side-condition discharger.


### `Config.chain`

 Use fallback chain rules. 

### `Config.eval`

 Use fallback function evaluation rules. 

### `Config.inside`

 Descend inside the function of an unhandled derivative node. 

### `Config.under`

 Descend under lambdas and forall-Prop. 

### `Config.single`

 One rewrite per outermost matched node; don't recurse on rhs. 

### `Config.failIfUnchanged`

 Fail if no rule fired. 

### `Config.rfl`

 Try closing a changed target by reflexivity. 

### `Config.jet`

 Run default side-condition discharger, if any. 

### `Config.maxSteps`

 Limit successful rewrites. 

 ## Indexing

Rules share an index bucket if their left sides have the same shape:

* operator name (modulo `dy_abbrev`),
* number of arguments and any surrounding `DFunLike.coe` applications,
* and a key for the η-long body of the differentiated function.

No delta reduction to compute that body.


### `headNorm`

 Reduce β, let, annotations at head. 

### `Focus.norm`

 Whole expression with wrappers normalized along the path to the operator. 

### `Focus.root`

 Only topmost head normalized. 

### `Rule.params?`

 For chain/eval, indices of the two named theorem arguments. 

 ## Matching a rule

Every binder must be determined by matching the LHS (plus a syntactic
split for fallback rules) and instance synthesis, except for independent
side conditions in Prop. Export the rule instantiation and side conditions
from the temporary matching metavariable context. No proof search or other
tactics run during rewriting.


### `evalSplit?`

 Last argument constant, e.g. `f x i`. 

### `chainSplit?`

 One varying argument, not already the variable itself.

Use the type at the constant prefix to check that the argument
can be abstracted safely (nondependent application unless last).


 ## Traversal and proof 

### `Rewrite.proof`

 Proof of `old = rhs`. 

### `might`

 Cheap pruning: no operator symbol (or wrapper) here? 

 ## Tactic syntax 

### `evalDy`

 Shared front-end. `discharge` gets the side goals only, and may leave goals. 

### `dy_core`

 Rewrite derivatives. Like `dy` but with no default discharger. 

### `dy_core`

 Rewrite derivatives (conv mode), with no default discharger. 
