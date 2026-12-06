---
{
  "module": "OAI/Computability/VPVNP/PermanentHardness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PermanentHardness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PermanentHardness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Permanent hardness and the transfer in Corollary 1.2

Each exact-one presentation of a VNP family projects from a permanent of polynomially
bounded order. The scalar used for an occurrence gadget is available precisely when two
is invertible in the coefficient field.


### `pProjects_permanent_of_isVNP`

 In characteristic different from two, every VNP family is a literal p-projection of
the generic permanent family. 

### `P_pProjects_permanent`

 Section 15.1's reduction of the paper's integer family to the permanent. 

### `permanent_uniform_of_P`

 The permanent assertion of Corollary 1.2 follows from the eventual lower bound for
`P` over one algebraically closed field of the specified characteristic. 
