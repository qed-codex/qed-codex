---
{
  "module": "OAI/Yamabe/Manifolds/Differentiate/Attributes.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Differentiate/Attributes.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Differentiate/Attributes.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Attributes for the `dy` derivative computation tactic

The attributes only store the names; errors about unsupported rule
shape are reported (as traces) when running the tactic.


### `dy`

 Add a rule rewrite. 

### `dy_op`

 Register a differentiation operator. The identifier is the name of the
function-to-differentiate argument. The optional number is the arity of that
function (default 1). 

### `dy_abbrev`

 Unfold this wrapper of a differentiation operator to recognize it.
The wrapper should be an exposed abbrev. 

### `dy_chain`

 Add a fallback rule rewrite for differentiating `fun x => g (f x)`.
The identifiers are the names of `f` and `g`, in that order.
Only one such rule per shape is recommended. 

### `dy_eval`

 Add a fallback rule rewrite for differentiating `fun x => f x i`.
The identifiers are the names of `f` and `i`. 
