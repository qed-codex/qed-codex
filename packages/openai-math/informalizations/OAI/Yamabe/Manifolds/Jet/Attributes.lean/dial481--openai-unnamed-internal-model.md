---
{
  "module": "OAI/Yamabe/Manifolds/Jet/Attributes.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Jet/Attributes.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Jet/Attributes.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Attributes for the jet smoothness tactic

See `OAI.Yamabe.Manifolds.Jet.Basic` for documentation. This file is independent of
the geometric definitions; in particular, it need not change as
the tactic evolves.


### `_root_.jet_goal`

 Marks a predicate supported by the jet tactic. 

### `_root_.jet_abbrev`

 Marks a definitional wrapper of a jet predicate. 

### `_root_.jet`

 Adds a rule to the jet tactic. 

### `_root_.jet_split`

 A rule to split at a function composition. 

### `Key`

 Discrimination key used for retrieval of jet rules.
Rigid head uses the full name; generic pattern uses `none`. 

### `headNorm`

 Strip head annotations and beta/let. 

### `unwrap`

 Expand `[jet_abbrev]` wrappers at the head.
Does not reduce under binders. 

### `conclusion`

 Compute the conclusion and binder names. 

### `etaBody`

 Body of the focused function in η-long form to `arity`. 
