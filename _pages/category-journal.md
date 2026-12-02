---
layout: single
title: ""
permalink: /categories/journal/
author_profile: false
classes: wide
---

<style>

/* =====================================
   My Journal Hero
===================================== */

.journal-hero {
  background: #584579;
  padding: 32px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.journal-hero h1 {
  color: #ffffff;
  font-size: 1.8rem;
  margin: 0 0 12px;
  border: 0;
}

.journal-hero p {
  color: #eee6f7;
  font-size: 0.95rem;
  margin: 0;
  line-height: 1.7;
}

/* =====================================
   Topic Cards
===================================== */

.journal-card {
  border: 1px solid #e1d9ed;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 24px;
}

.journal-card-header {
  background: #f0ebf7;
  padding: 18px 24px;
}

.journal-card-header h2 {
  color: #584579;
  font-size: 1.25rem;
  margin: 0 0 6px;
  border: 0;
}

.journal-card-header p {
  color: #786a8b;
  font-size: 0.8rem;
  margin: 0;
}

.journal-card-body {
  padding: 12px 24px;
}

/* =====================================
   Post List
===================================== */

.journal-post {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #e9e2f0;
}

.journal-post:last-child {
  border-bottom: none;
}

.journal-post a {
  color: #493962;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}

.journal-post a:hover {
  color: #7656a1;
  text-decoration: underline;
}

.journal-date {
  color: #7c8794;
  font-size: 0.7rem;
  white-space: nowrap;
}

/* =====================================
   View All Posts
===================================== */

.journal-view-all {
  display: flex;
  justify-content: flex-end;
  padding: 15px 0 5px;
}

.journal-view-all a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #584579;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}

.journal-view-all a:hover {
  color: #8a6bb0;
  text-decoration: underline;
}

/* =====================================
   Responsive
===================================== */

@media (max-width: 600px) {

  .journal-hero {
    padding: 22px;
  }

  .journal-hero h1 {
    font-size: 1.5rem;
  }

  .journal-card-header {
    padding: 16px 18px;
  }

  .journal-card-body {
    padding: 10px 18px;
  }

  .journal-post {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

}

</style>

<!-- =====================================
     My Journal Introduction
===================================== -->

<div class="journal-hero">

  <h1>📖 My Journal</h1>

  <p>
    Documenting my journey into the electrical trade,
    from pre-apprenticeship training to independent
    learning and personal experiences.
  </p>

</div>

<!-- =====================================
     Journal Topics
===================================== -->

{% assign topics = "pre-apprenticeship|Pre-Apprenticeship|CET training, classroom lessons and practical experience;apprenticeship|Apprenticeship|Applications, job opportunities and on-site experience;self-study|Self-Study|Independent learning, study resources and progress;reflections|Personal Reflections|Experiences, thoughts and lessons learned" | split: ";" %}

{% for topic in topics %}

  {% assign parts = topic | split: "|" %}
  {% assign tag = parts[0] %}
  {% assign heading = parts[1] %}
  {% assign description = parts[2] %}

  <div class="journal-card">

    <!-- Topic Header -->

    <div class="journal-card-header">

      <h2>
        {{ forloop.index | prepend: '0' }} — {{ heading }}
      </h2>

      <p>{{ description }}</p>

    </div>

    <!-- Topic Posts -->

    <div class="journal-card-body">

      {% assign topic_posts = site.categories['journal'] | where_exp: "post", "post.tags contains tag" | sort: "date" | reverse %}

      {% for post in topic_posts limit: 5 %}

        <div class="journal-post">

          <a href="{{ post.url | relative_url }}">
            {{ post.title }}
          </a>

          <span class="journal-date">
            {{ post.date | date: "%d %b %Y" }}
          </span>

        </div>

      {% endfor %}

      <!-- View All Posts -->

      {% if topic_posts.size > 5 %}

        <div class="journal-view-all">

          <a href="{{ '/topics/' | relative_url }}?category=journal&amp;tag={{ tag }}">
            View All Posts →
          </a>

        </div>

      {% endif %}

    </div>

  </div>

{% endfor %}
