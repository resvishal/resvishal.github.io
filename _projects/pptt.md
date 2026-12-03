---
layout: page
title: Stopping PptT
description: A simulation screen for inhibitors of an enzyme M. tuberculosis needs to survive.
importance: 2
category: research
---

**The target.** PptT is an enzyme that switches on other enzymes. The bacterium needs those enzymes to build its lipids, and it cannot grow without PptT.

**The question.** Which molecules block PptT, and can simulation tell us which of them hold on best?

**The method.** The steps run from fast to slow.

1. Docking sorts a large set of molecules by how well they fit the pocket.
2. Molecular dynamics shows whether the best fits stay in the pocket while the protein moves.
3. MM/PBSA ranks them by binding energy.
4. Steered dynamics and umbrella sampling pull each molecule out of the pocket, to measure how hard it is to leave.
5. Absolute binding free energy gives the most exact estimate, for the last few molecules.

**Currently.** The manuscript is under review. I will link it here when it is out.
