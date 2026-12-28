---
layout: single
title: ""
permalink: /categories/practical/
author_profile: false
classes: wide
---

<style>

/* =====================================
   Practical Hero
===================================== */

.practical-hero {
  background: #a84f32;
  padding: 32px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.practical-hero h1 {
  color: #ffffff;
  font-size: 1.8rem;
  margin: 0 0 12px;
  border: 0;
}

.practical-hero p {
  color: #fff0e7;
  font-size: 0.95rem;
  margin: 0;
  line-height: 1.7;
}

/* =====================================
   Topic Cards
===================================== */

.practical-card {
  border: 1px solid #ead9cb;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 24px;
}

.practical-card-header {
  background: #f8ede3;
  padding: 18px 24px;
}

.practical-card-header h2 {
  color: #914529;
  font-size: 1.25rem;
  margin: 0 0 6px;
  border: 0;
}

.practical-card-header p {
  color: #856655;
  font-size: 0.8rem;
  margin: 0;
}

.practical-card-body {
  padding: 12px 24px;
}

/* =====================================
   Post List
===================================== */

.practical-post {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #eadfd5;
}

.practical-post:last-child {
  border-bottom: none;
}

.practical-post a {
  color: #68402f;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}

.practical-post a:hover {
  color: #a84f32;
  text-decoration: underline;
}

.practical-date {
  color: #7c8794;
  font-size: 0.7rem;
  white-space: nowrap;
}

/* =====================================
   View All Posts
===================================== */

.practical-view-all {
  display: flex;
  justify-content: flex-end;
  padding: 15px 0 5px;
}

.practical-view-all a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #a84f32;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}

.practical-view-all a:hover {
  color: #914529;
  text-decoration: underline;
}

/* =====================================
   Responsive
===================================== */

@media (max-width: 600px) {

  .practical-hero {
    padding: 22px;
  }

  .practical-hero h1 {
    font-size: 1.5rem;
  }

  .practical-card-header {
    padding: 16px 18px;
  }

  .practical-card-body {
    padding: 10px 18px;
  }

  .practical-post {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

}

</style>

<!-- =====================================
     Practical Introduction
===================================== -->

<div class="practical-hero">

  <h1>🔌 Practical Skills</h1>

  <p>
    Hands-on electrical training, wiring techniques,
    cable preparation and installation practice.
  </p>

</div>

<!-- =====================================
     Practical Topics
===================================== -->

{% assign topics = "cable-preparation|Cable Preparation|Cable stripping, cutting and conductor preparation;wiring|Wiring & Connections|Switches, outlets, terminals and wiring techniques;installation|Installation Practice|Mounting, rough-in, fit-off and installation skills;testing|Testing & Inspection|Continuity, polarity and electrical testing;materials-fixings|Materials & Fixings|Timber, plasterboard, screws, anchors and other construction materials" | split: ";" %}

{% for topic in topics %}

  {% assign parts = topic | split: "|" %}
  {% assign tag = parts[0] %}
  {% assign heading = parts[1] %}
  {% assign description = parts[2] %}

  <div class="practical-card">

    <!-- Topic Header -->

    <div class="practical-card-header">

      <h2>
        {{ forloop.index | prepend: '0' }} — {{ heading }}
      </h2>

      <p>{{ description }}</p>

    </div>

    <!-- Topic Posts -->

    <div class="practical-card-body">

      {% assign topic_posts = site.categories['practical'] | where_exp: "post", "post.tags contains tag" | sort: "date" | reverse %}

      {% for post in topic_posts limit: 5 %}

        <div class="practical-post">

          <a href="{{ post.url | relative_url }}">
            {{ post.title }}
          </a>

          <span class="practical-date">
            {{ post.date | date: "%d %b %Y" }}
          </span>

        </div>

      {% endfor %}

      <!-- View All Posts -->

      {% if topic_posts.size > 5 %}

        <div class="practical-view-all">

          <a href="{{ '/topics/' | relative_url }}?category=practical&amp;tag={{ tag }}">
            View All Posts →
          </a>

        </div>

      {% endif %}

    </div>

  </div>

{% endfor %}
