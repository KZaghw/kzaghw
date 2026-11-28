---
layout: academic
permalink: /
title: "Karim Zaghw"
redirect_from:
  - /about/
  - /about.html
---

<section class="profile" aria-labelledby="profile-title">
  <div class="profile-copy">
    <h1 id="profile-title">{{ site.author.name | escape }}</h1>
    <p class="profile-role">MSc student in Computational Neuroscience, University of Tübingen</p>
    <p class="profile-intro">I'm interested in how agents learn causal models through interaction. I want to understand how they discover causal variables from sensory observations, learn what their actions affect, and use those actions to design experiments.</p>
    <ul class="profile-links" aria-label="Contact and profiles">
      <li><a href="mailto:{{ site.author.email | escape }}">Email</a></li>
      <li><a href="{{ site.author.googlescholar | escape }}">Google Scholar</a></li>
      <li><a href="https://www.linkedin.com/in/{{ site.author.linkedin | escape }}">LinkedIn</a></li>
    </ul>
  </div>
  <img class="profile-portrait" src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="Portrait of {{ site.author.name | escape }}" width="216" height="240">
</section>

<section class="home-section" aria-labelledby="work-title">
  <div class="section-heading">
    <h2 id="work-title">Current and Recent Work</h2>
    <a href="{{ '/research/' | relative_url }}">Research interests <span aria-hidden="true">&rarr;</span></a>
  </div>
  <div class="work-list">
    <article class="work-entry">
      <p class="work-meta">Research assistant &middot; Max Planck Institute for Biological Cybernetics</p>
      <h3>Bayesian reinforcement learning and planning</h3>
      <p>I'm developing stopping rules for Bayesian Monte Carlo tree search that use posterior uncertainty to assess the value of further search.</p>
    </article>
    <article class="work-entry">
      <p class="work-meta">MSc rotation &middot; ELLIS Institute Tübingen</p>
      <h3>Causal abstraction in learned representations</h3>
      <p>I studied when reparameterizing a learned representation preserves causal abstractions, including the effects of interventions on abstract variables.</p>
    </article>
  </div>
</section>

<section class="home-section" aria-labelledby="papers-title">
  <div class="section-heading">
    <h2 id="papers-title">Selected Publications</h2>
    <a href="{{ '/publications/' | relative_url }}">Publication details <span aria-hidden="true">&rarr;</span></a>
  </div>
  {% include academic-publications.html title_tag="h3" %}
</section>
