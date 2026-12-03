---
layout: page
title: Stopping PptT
description: A simulation screen for inhibitors of an enzyme M. tuberculosis needs to survive.
importance: 2
category: research
---

<style>
.pj-meta{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--global-text-color-light);margin:0 0 1.2rem}
.pj-lead{font-size:1.3rem;line-height:1.6;margin:0 0 2rem;max-width:40rem}
.pj-ladder{margin:1.5rem 0 .5rem;border-top:1px solid var(--global-divider-color)}
.pj-step{display:grid;grid-template-columns:2rem 1fr 10rem;gap:1rem;align-items:center;padding:.95rem 0;border-bottom:1px solid var(--global-divider-color)}
.pj-n{font-size:1.5rem;font-weight:300}
.pj-body strong{display:block;font-weight:500}
.pj-body span{font-size:.9rem;color:var(--global-text-color-light)}
.pj-bar{height:2px;background:var(--global-divider-color)}
.pj-bar i{display:block;height:2px;background:var(--global-text-color)}
.pj-cap{font-size:.8rem;color:var(--global-text-color-light);margin:.6rem 0 1.5rem}
@media(max-width:576px){.pj-step{grid-template-columns:2rem 1fr}.pj-bar{grid-column:2}}
</style>

<p class="pj-meta">Mycobacterium tuberculosis · CSIR-IHBT, Palampur · Manuscript under review</p>

<p class="pj-lead">PptT switches on other enzymes the bacterium needs. I look for molecules that block it, and I use simulation to tell which ones hold on best.</p>

## The target

PptT is an enzyme that switches on other enzymes. The bacterium needs those enzymes to build its lipids, and it cannot grow without PptT.

## The question

Which molecules block PptT, and can simulation tell us which of them hold on best?

## Five steps, from fast to slow

Each step asks a harder question than the last, and costs more computer time.

<div class="pj-ladder">
<div class="pj-step"><span class="pj-n">1</span><div class="pj-body"><strong>Docking</strong><span>Does it fit the pocket?</span></div><div class="pj-bar"><i style="width:6%"></i></div></div>
<div class="pj-step"><span class="pj-n">2</span><div class="pj-body"><strong>Molecular dynamics</strong><span>Does it stay in the pocket while the protein moves?</span></div><div class="pj-bar"><i style="width:20%"></i></div></div>
<div class="pj-step"><span class="pj-n">3</span><div class="pj-body"><strong>MM/PBSA</strong><span>How strong is the binding, as a quick estimate?</span></div><div class="pj-bar"><i style="width:35%"></i></div></div>
<div class="pj-step"><span class="pj-n">4</span><div class="pj-body"><strong>Steered dynamics and umbrella sampling</strong><span>How hard is it to pull out of the pocket?</span></div><div class="pj-bar"><i style="width:65%"></i></div></div>
<div class="pj-step"><span class="pj-n">5</span><div class="pj-body"><strong>Absolute binding free energy</strong><span>What is the best estimate of how tightly it binds? Used for the last few molecules.</span></div><div class="pj-bar"><i style="width:100%"></i></div></div>
</div>

<p class="pj-cap">The bars show a rough rise in cost. They illustrate the idea and are not measurements.</p>

## Where it stands

The manuscript is under review. I will link it here when it is out.
