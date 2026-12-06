---
{
  "module": "OAI/Yamabe/Cohomology/CochainQuotient.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CochainQuotient.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CochainQuotient.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Alexander–Spanier cochains, as a quotient

`A X`: the (untyped) rational Alexander–Spanier cochain complex. Cochains begin as
arbitrary functions on nonempty finite lists in X (see `TupleCochain`). We identify cochains
agreeing locally, i.e. on all lists inside sufficiently small neighborhoods; the
agreement here can be taken **uniform across list lengths**. Each fixed degree is
the ordinary Alexander–Spanier definition, and working simultaneously with all
degrees avoids transports.

We do *not* use the assertion that every cochain is the sum of its homogeneous
components.


### `Agrees`

 Equality on lists in a subset. 

### `representative`

 Arbitrary linear splitting; useful in local extensions. 
