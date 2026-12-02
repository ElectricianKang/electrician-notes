---
layout: single
title: "Electrical Theory"
permalink: /categories/electrical-theory/
author_profile: false
classes: wide
---

<style>
.theory-hero {
  background: #142f53;
  color: white;
  padding: 32px;
  border-radius: 10px;
  margin-bottom: 30px;
}
.theory-hero h2 {
  color: white;
  font-size: 1.8rem;
  margin: 0 0 12px;
  border: 0;
}
.theory-hero p {
  color: #dae6f3;
  font-size: 0.95rem;
  margin: 0;
}
.theory-card {
  border: 1px solid #d7e1ec;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 24px;
}
.theory-card-header {
  background: #e8eff8;
  padding: 18px 24px;
}
.theory-card-header h2 {
  color: #183b64;
  font-size: 1.25rem;
  margin: 0 0 6px;
  border: 0;
}
.theory-card-header p {
  color: #53677e;
  font-size: 0.8rem;
  margin: 0;
}
.theory-card-body {
  padding: 12px 24px;
}
.theory-post {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #e5eaf0;
}
.theory-post:last-child {
  border-bottom: none;
}
.theory-post a {
  color: #203c5a;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}
.theory-post a:hover {
  color: #0077b6;
  text-decoration: underline;
}
.theory-date {
  color: #7c8794;
  font-size: 0.7rem;
  white-space: nowrap;
}
@media (max-width: 600px) {
  .theory-hero {
    padding: 22px;
  }
  .theory-post {
    align-items: flex-start;
    flex-direction: column;
    gap: 4px;
  }
}
</style>

<div class="theory-hero">
  <h2>⚡ Electrical Theory</h2>
  <p>
    Explore the fundamentals of electricity,
    electrical circuits, AC/DC and safety.
  </p>
</div>

{% assign topics = "basics|Electrical Basics|Voltage, Current & Resistance;circuits|Circuit Theory|Ohm's Law, Series & Parallel Circuits;ac-dc|AC & DC|Alternating & Direct Current;safety|Safety & Protection|Earthing, RCDs & Circuit Protection" | split: ";" %}

{% for topic in topics %}
  {% assign parts = topic | split: "|" %}
  {% assign tag = parts[0] %}
  {% assign heading = parts[1] %}
  {% assign description = parts[2] %}

  <div class="theory-card">

    <div class="theory-card-header">
      <h2>
        {{ forloop.index | prepend: '0' }} — {{ heading }}
      </h2>
      <p>{{ description }}</p>
    </div>

    <div class="theory-card-body">

      {% assign topic_posts = site.categories['electrical-theory'] | where_exp: "post", "post.tags contains tag" %}

      {% for post in topic_posts %}
        <div class="theory-post">
          <a href="{{ post.url | relative_url }}">
            {{ post.title }}
          </a>
          <span class="theory-date">
            {{ post.date | date: "%d %b %Y" }}
          </span>
        </div>
      {% endfor %}

    </div>

  </div>
{% endfor %}
