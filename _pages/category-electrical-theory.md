---
layout: archive
title: ""
permalink: /categories/electrical-theory/
author_profile: false
---

<div class="theory-hero" style="background:#122d4f; color:#ffffff; padding:32px; border-radius:10px; margin-bottom:36px;">

  <h1 style="color:#ffffff; margin:0 0 12px; border:0;">
    ⚡ Electrical Theory
  </h1>

  <p style="color:#d5e3f2; margin:0 0 16px;">
    Understanding the principles behind electricity,
    from fundamental concepts to circuits and
    electrical safety.
  </p>

  <span style="display:inline-block; background:#294a6e; color:#ffffff; padding:5px 12px; border-radius:20px; font-size:0.75rem;">
    4 TOPICS
  </span>

</div>

<div class="theory-topics">

{% assign topics = "basics|Electrical Basics|Voltage, Current & Resistance;circuits|Circuit Theory|Ohm's Law, Series & Parallel Circuits;ac-dc|AC & DC|Alternating & Direct Current;safety|Safety & Protection|Earthing, RCDs & Circuit Protection" | split: ";" %}

{% for topic in topics %}

  {% assign parts = topic | split: "|" %}
  {% assign tag = parts[0] %}
  {% assign heading = parts[1] %}
  {% assign description = parts[2] %}

  <section class="theory-section" id="{% if tag == 'basics' %}electrical-basics{% elsif tag == 'circuits' %}circuit-theory{% elsif tag == 'ac-dc' %}ac-dc{% else %}safety-protection{% endif %}">

    <div class="theory-heading">
      <h2>{{ forloop.index | prepend: '0' }} — {{ heading }}</h2>
      <p>{{ description }}</p>
    </div>

    {% assign topic_posts = site.categories['electrical-theory'] | where_exp: "post", "post.tags contains tag" %}

    <ul class="theory-post-list">
      {% for post in topic_posts %}
        <li>
          <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
          <span>{{ post.date | date: "%d %b %Y" }}</span>
        </li>
      {% endfor %}
    </ul>

  </section>

{% endfor %}

</div>
