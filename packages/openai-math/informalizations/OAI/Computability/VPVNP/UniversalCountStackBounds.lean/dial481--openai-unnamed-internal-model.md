---
{
  "module": "OAI/Computability/VPVNP/UniversalCountStackBounds.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/UniversalCountStackBounds.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/UniversalCountStackBounds.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Time and space for the witness enumerator

For a verifier using at most `B` steps per witness, the counter makes exactly
one call per binary word. The bound on the height of every stack is independent
of the number of calls. This follows by restarting the space estimate at each
call boundary, where the counters have their original widths and the auxiliary
stacks have their original contents.


### `SpaceRun`

 Every stack in every intermediate configuration has length at most `cap`. 

### `digits`

 The low `w` bits in the same order as the finite Boolean witness. 

### `testAt`

 Applies the witness predicate to the low w bits of the given index in little-endian order. 

### `enumerate_runs`

 A full run returns the numeric count in a `w + 1` bit register. The
control remains fixed across word lengths and verifier inputs. Each individual
stack stays within the stated space bound throughout the run. 
