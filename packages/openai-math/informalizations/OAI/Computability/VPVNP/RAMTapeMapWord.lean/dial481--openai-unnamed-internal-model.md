---
{
  "module": "OAI/Computability/VPVNP/RAMTapeMapWord.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeMapWord.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeMapWord.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Emitting the bits of a record word without consuming its register

The buffer for the pre-sort probe records is accumulated in reverse bit
order. A fixed pop/push control copies each word's bits onto this buffer and
restores the source using one scratch stack.


### `saveBit`

 Copy a single popped bit to the accumulating record buffer and save it
temporarily for restoration. 

### `mapWord`

 Copy the source word to the reverse buffer bit by bit through the given Boolean map, then
restore the source from scratch. 

### `mapWord_run`

 Five primitive instructions per source bit and the two empty-stack tests. 

### `zero_template`

 Prepare a zero word from the preserved width template, using one empty
scratch stack. Every input bit contributes one output zero. 
