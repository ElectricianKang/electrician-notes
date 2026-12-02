
---
layout: archive
title: "Electrical Theory"
permalink: /categories/electrical-theory/
author_profile: false
---

<p>
  Study notes on electrical fundamentals,
  voltage, current, resistance, Ohm's Law,
  AC/DC and electrical circuits.
</p>

<h2>Electrical Theory Posts</h2>

{% assign posts = site.categories['electrical-theory'] %}

<div class="entries-grid">
  {% for post in posts %}
    {% include archive-single.html type="grid" %}
  {% endfor %}
</div>
