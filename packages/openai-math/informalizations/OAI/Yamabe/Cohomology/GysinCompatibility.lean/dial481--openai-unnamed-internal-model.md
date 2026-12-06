---
{
  "module": "OAI/Yamabe/Cohomology/GysinCompatibility.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/GysinCompatibility.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/GysinCompatibility.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Duality and Gysin compatibility for Alexander–Spanier trace



## Poincaré duality from trace

Apply the spread duality criterion to compactly supported cochains,
adjusting their differential by a grading sign to match the signless
duality convention of that criterion.



## Topological facts from product charts


### `lift_open`

 The inclusion is an open embedding into the zero fiber. 


## Cochains meeting a fiber in a compact subset of a specified slice



## Local representatives for Gysin

In product charts we extend a slice local generator to the ambient space using
the tangent coordinates, cutting off away from where it meets the zero fiber.


### `LocalLift`

 Data resulting from cutting off the pullback of the tangential Thom
cocycle, on an ambient chart neighborhood. 


## Gysin compatibility

Let `i` identify X with a relatively open subset of the zero fiber Z
of g on Y. Consider B closed near Z with support meeting Z compactly
inside the image of i. Restricting B to X and multiplying B by
the pulled-back Thom cocycle of zero both give compactly supported
cocycles. We show they have equal traces.

First suppose the restriction is a compact coboundary. It is then a
compact coboundary on Z as well. By Alexander–Spanier support extension, B already has
a primitive near Z whose support meets Z compactly. Multiplying by the
Thom cocycle therefore gives a compact coboundary too.

By linearity this reduces the trace comparison to convenient choices
of B giving generators upon restriction. We can use local local generators and
product charts (preceding section).


### `transported`

 A subspace: restrictions, modulo compact coboundaries, of good
lifts for which the desired Gysin equality holds. 
