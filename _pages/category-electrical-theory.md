---
layout: single
title: ""
permalink: /categories/electrical-theory/
author_profile: false
classes: wide
---

<style>

/* =====================================
   Electrical Theory Hero
===================================== */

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
  line-height: 1.7;
}

/* =====================================
   Topic Cards
===================================== */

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

/* =====================================
   Post List
===================================== */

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

/* =====================================
   View All Posts
===================================== */

.theory-view-all {
  display: flex;
  justify-content: flex-end;
  padding: 15px 0 5px;
}

.theory-view-all a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #142f53;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}

.theory-view-all a:hover {
  color: #0077b6;
  text-decoration: underline;
}

/* =====================================
   Responsive
===================================== */

@media (max-width: 600px) {

  .theory-hero {
    padding: 22px;
  }

  .theory-hero h2 {
    font-size: 1.5rem;
  }

  .theory-card-header {
    padding: 16px 18px;
  }

  .theory-card-body {
    padding: 10px 18px;
  }

  .theory-post {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

}

</style>

<!-- =====================================
     Electrical Theory Introduction
===================================== -->

<div class="theory-hero">

  <h2>⚡ Electrical Theory</h2>

  <p>
    Explore the fundamentals of electricity,
    electrical circuits, AC/DC and safety.
  </p>

</div>

<!-- =====================================
     Electrical Theory Topics
===================================== -->

{% assign topics = "basics|Electrical Basics|Voltage, Current & Resistance;circuits|Circuit Theory|Ohm's Law, Series & Parallel Circuits;ac-dc|AC & DC|Alternating & Direct Current;safety|Safety & Protection|Earthing, RCDs & Circuit Protection" | split: ";" %}

{% for topic in topics %}

  {% assign parts = topic | split: "|" %}
  {% assign tag = parts[0] %}
  {% assign heading = parts[1] %}
  {% assign description = parts[2] %}

  <div class="theory-card">

    <!-- Topic Header -->

    <div class="theory-card-header">

      <h2>
        {{ forloop.index | prepend: '0' }} — {{ heading }}
      </h2>

      <p>{{ description }}</p>

    </div>

    <!-- Topic Posts -->

    <div class="theory-card-body">

      {% assign topic_posts = site.categories['electrical-theory'] | where_exp: "post", "post.tags contains tag" | sort: "date" | reverse %}

      {% for post in topic_posts limit: 5 %}

        <div class="theory-post">

          <a href="{{ post.url | relative_url }}">
            {{ post.title }}
          </a>

          <span class="theory-date">
            {{ post.date | date: "%d %b %Y" }}
          </span>

        </div>

      {% endfor %}

      <!-- View All Posts -->

      {% if topic_posts.size > 5 %}

        <div class="theory-view-all">

          <a href="{{ '/topics/' | relative_url }}?category=electrical-theory&amp;tag={{ tag }}">
            View All Posts →
          </a>

        </div>

      {% endif %}

    </div>

  </div>

{% endfor %}
