---
layout: single
title: ""
permalink: /categories/tools/
author_profile: false
classes: wide
---

<style>

/* =====================================
   Tools Hero
===================================== */

.tools-hero {
  background: #205347;
  padding: 32px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.tools-hero h1 {
  color: #ffffff;
  font-size: 1.8rem;
  margin: 0 0 12px;
  border: 0;
}

.tools-hero p {
  color: #e0f1e9;
  font-size: 0.95rem;
  margin: 0;
  line-height: 1.7;
}

/* =====================================
   Topic Cards
===================================== */

.tools-card {
  border: 1px solid #d3e5dc;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 24px;
}

.tools-card-header {
  background: #e7f3ec;
  padding: 18px 24px;
}

.tools-card-header h2 {
  color: #205347;
  font-size: 1.25rem;
  margin: 0 0 6px;
  border: 0;
}

.tools-card-header p {
  color: #547568;
  font-size: 0.8rem;
  margin: 0;
}

.tools-card-body {
  padding: 12px 24px;
}

/* =====================================
   Post List
===================================== */

.tools-post {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #e1ebe5;
}

.tools-post:last-child {
  border-bottom: none;
}

.tools-post a {
  color: #25483b;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}

.tools-post a:hover {
  color: #298563;
  text-decoration: underline;
}

.tools-date {
  color: #7c8794;
  font-size: 0.7rem;
  white-space: nowrap;
}

/* =====================================
   View All Posts
===================================== */

.tools-view-all {
  display: flex;
  justify-content: flex-end;
  padding: 15px 0 5px;
}

.tools-view-all a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #205347;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}

.tools-view-all a:hover {
  color: #298563;
  text-decoration: underline;
}

/* =====================================
   Responsive
===================================== */

@media (max-width: 600px) {

  .tools-hero {
    padding: 22px;
  }

  .tools-hero h1 {
    font-size: 1.5rem;
  }

  .tools-card-header {
    padding: 16px 18px;
  }

  .tools-card-body {
    padding: 10px 18px;
  }

  .tools-post {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

}

</style>

<!-- =====================================
     Tools Introduction
===================================== -->

<div class="tools-hero">

  <h1>🛠️ Tools & Equipment</h1>

  <p>
    Explore essential tools and equipment for
    electrical work, from hand tools to power
    tools and testing instruments.
  </p>

</div>

<!-- =====================================
     Tools Topics
===================================== -->

{% assign topics = "hand-tools|Hand Tools|Pliers, cutters, wire strippers and screwdrivers;power-tools|Power Tools|Drills, impact drivers and cordless tools;testing|Testing Equipment|Multimeters, voltage testers and measurement tools;accessories|Accessories & Equipment|Tool storage, bits, blades and accessories" | split: ";" %}

{% for topic in topics %}

  {% assign parts = topic | split: "|" %}
  {% assign tag = parts[0] %}
  {% assign heading = parts[1] %}
  {% assign description = parts[2] %}

  <div class="tools-card">

    <!-- Topic Header -->

    <div class="tools-card-header">

      <h2>
        {{ forloop.index | prepend: '0' }} — {{ heading }}
      </h2>

      <p>{{ description }}</p>

    </div>

    <!-- Topic Posts -->

    <div class="tools-card-body">

      {% assign topic_posts = site.categories['tools'] | where_exp: "post", "post.tags contains tag" | sort: "date" | reverse %}

      {% for post in topic_posts limit: 5 %}

        <div class="tools-post">

          <a href="{{ post.url | relative_url }}">
            {{ post.title }}
          </a>

          <span class="tools-date">
            {{ post.date | date: "%d %b %Y" }}
          </span>

        </div>

      {% endfor %}

      <!-- View All Posts -->

      {% if topic_posts.size > 5 %}

        <div class="tools-view-all">

          <a href="{{ '/topics/' | relative_url }}?category=tools&amp;tag={{ tag }}">
            View All Posts →
          </a>

        </div>

      {% endif %}

    </div>

  </div>

{% endfor %}
