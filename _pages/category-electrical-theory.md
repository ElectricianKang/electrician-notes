---
layout: archive
title: "⚡ Electrical Theory"
permalink: /categories/electrical-theory/
author_profile: false
---

Explore electrical theory, from basic principles
to circuits, AC/DC and electrical safety.

## Browse Topics

- [Electrical Basics](#electrical-basics)
- [Circuit Theory](#circuit-theory)
- [AC & DC](#ac-dc)
- [Safety & Protection](#safety-protection)

---

<h2 id="electrical-basics">Electrical Basics</h2>

{% assign posts = site.categories['electrical-theory'] | where_exp: "post", "post.tags contains 'basics'" %}

{% for post in posts %}
  {% include archive-single.html type="list" %}
{% endfor %}

<h2 id="circuit-theory">Circuit Theory</h2>

{% assign posts = site.categories['electrical-theory'] | where_exp: "post", "post.tags contains 'circuits'" %}

{% for post in posts %}
  {% include archive-single.html type="list" %}
{% endfor %}

<h2 id="ac-dc">AC & DC</h2>

{% assign posts = site.categories['electrical-theory'] | where_exp: "post", "post.tags contains 'ac-dc'" %}

{% for post in posts %}
  {% include archive-single.html type="list" %}
{% endfor %}

<h2 id="safety-protection">Safety & Protection</h2>

{% assign posts = site.categories['electrical-theory'] | where_exp: "post", "post.tags contains 'safety'" %}

{% for post in posts %}
  {% include archive-single.html type="list" %}
{% endfor %}

---

## All Electrical Theory Posts

{% assign posts = site.categories['electrical-theory'] %}

<div class="entries-grid">
{% for post in posts %}
  {% include archive-single.html type="grid" %}
{% endfor %}
</div>
