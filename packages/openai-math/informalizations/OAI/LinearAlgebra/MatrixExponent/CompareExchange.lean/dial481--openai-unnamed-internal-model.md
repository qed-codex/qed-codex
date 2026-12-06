---
{
  "module": "OAI/LinearAlgebra/MatrixExponent/CompareExchange.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/CompareExchange.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/CompareExchange.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A linear-size compare-and-exchange network on words

Comparison folds a single bit of state up the word. Selection copies that bit
to all positions, then multiplexes them in parallel. This avoids paying for
identity on a shrinking word at each step of a sequential selection.


### `wordOrder`

 Lexicographic order with the first bit most significant. 

### `ternary`

 Evaluate both two-input branches and select with the third bit. 

### `compare_lt`

 A strict comparator using a linear number of trivalent vertices. 

### `compare_exchange`

 Order the two words while retaining both of them. 
