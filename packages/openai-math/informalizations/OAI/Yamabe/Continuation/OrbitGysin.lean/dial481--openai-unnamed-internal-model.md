---
{
  "module": "OAI/Yamabe/Continuation/OrbitGysin.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/OrbitGysin.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/OrbitGysin.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gysin argument for the almost-free orbit quotient

Proof behind `OAI.Yamabe.Continuation.OrbitVanishing`.


### `Germs`

 A flabby cochain complex described entirely in terms of its
global cochains and equality of their germs. 

### `CanGlue`

 Degree n cocycles exact at every stalk are sectionwise exact on all
open sets. This condition will be proved inductively from stalk
vanishing in lower degrees. 

### `Vanishes`

 Stalk cohomology everywhere zero at degree n. 

### `paste_mod_exact`

 Glue representatives of compatible local data (degree n), given
stalk-to-section exactness at degree n. The predicate specifies the
desired germ modulo locally exact terms. 

### `Bounded`

 Lower bound on cochains. 


## Germ resolutions

Cochain complexes with a flabby germ structure and explicit models
of the stalks (up to quasi-isomorphism).


### `Resolution`

 A flabby bounded-below complex, with explicit stalk models via trivial fibrations. 


## Alexander–Spanier resolution on the base, and its relative version



## Cohomology of orbit fibers

Pullback to the acting group identifies the cohomology of every
orbit with the cohomology of the group, by finite transfer.


### `transfer`

 For a finite deck quotient with trivial deck action in cohomology,
pullback is an isomorphism in cohomology, by averaging/descent. 

### `family`

 In a family of maps out of a compact space, the pulled-back class
is locally constant. Only closedness near a given image is necessary. 

### `orbitMap`

 Orbit map to a fiber. 


## Single-generator cohomology of the relative cone on a spherical fiber


### `CyclicGenerator`

 A generator, when cohomology is a line in degree d. 

### `SphereClass`

 Reduced cohomology of a sphere. 


## Cupping with a relative Thom cocycle, and the Gysin argument


### `even_of_thom`

 It suffices to construct a Thom cocycle. 


## Constructing the relative Thom cocycle


### `extend`

 Extending a stalk cohomology class to a cochain closed near a fiber. 

### `nearby`

 For the canonical local system of fiber classes indexed by a class
on G, extension at one fiber already realizes the classes nearby. 


## Reduction to single spherical factors

