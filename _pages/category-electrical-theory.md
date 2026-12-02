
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

<div class="theory-topics">

{% assign topics = "basics|Electrical Basics|Voltage, Current & Resistance,circuits|Circuit Theory|Ohm's Law, Series & Parallel Circuits,ac-dc|AC & DC|Alternating & Direct Current,safety|Safety & Protection|Earthing, RCDs & Circuit Protection" | split: "," %}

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
