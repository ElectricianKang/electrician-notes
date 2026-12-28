---
layout: single
title: ""
permalink: /topics/
author_profile: false
classes: wide
---

<style>
.topic-back {
  display: inline-block;
  margin-bottom: 22px;
  color: #586574;
  font-size: 0.85rem;
  text-decoration: none;
}

.topic-hero {
  background: #584579;
  color: white;
  padding: 30px;
  border-radius: 10px;
  margin-bottom: 26px;
}

.topic-hero h1 {
  color: white;
  font-size: 1.7rem;
  margin: 0 0 10px;
  border: 0;
}

.topic-hero p {
  color: #f0eaf7;
  margin: 0;
  font-size: 0.9rem;
}

.topic-count {
  font-size: 0.85rem;
  color: #7b8490;
  margin-bottom: 15px;
}

.topic-post {
  display: none;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 17px 20px;
  border-bottom: 1px solid #e5e7ec;
}

.topic-post a {
  color: #26384e;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
}

.topic-post a:hover {
  text-decoration: underline;
}

.topic-date {
  color: #87909c;
  font-size: 0.75rem;
  white-space: nowrap;
}

.topic-pagination {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin: 30px 0;
}

.topic-pagination button {
  border: 1px solid #d9dce3;
  background: white;
  border-radius: 6px;
  padding: 8px 13px;
  cursor: pointer;
  color: #344054;
  font-size: 0.85rem;
}

.topic-pagination button.active {
  background: #584579;
  border-color: #584579;
  color: white;
}

.topic-pagination button:disabled {
  opacity: 0.4;
  cursor: default;
}

.topic-empty {
  display: none;
  padding: 25px;
  color: #87909c;
  text-align: center;
}

@media (max-width: 600px) {
  .topic-post {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }
}
</style>

<a id="topic-back" class="topic-back"
   href="{{ '/' | relative_url }}">
  ← Back to Categories
</a>

<div class="topic-hero" id="topic-hero">
  <h1 id="topic-title">All Posts</h1>
  <p id="topic-description"></p>
</div>

<div class="topic-count" id="topic-count"></div>

<div id="topic-list">

{% assign sorted_posts = site.posts | sort: 'date' | reverse %}

{% for post in sorted_posts %}

  {% assign category_string = post.categories | join: '|' %}
  {% assign tag_string = post.tags | join: '|' %}

  <div class="topic-post"
       data-categories="{{ category_string | escape }}"
       data-tags="{{ tag_string | escape }}">

    <a href="{{ post.url | relative_url }}">
      {{ post.title }}
    </a>

    <span class="topic-date">
      {{ post.date | date: "%d %b %Y" }}
    </span>

  </div>

{% endfor %}

</div>

<div class="topic-empty" id="topic-empty">
  No posts available yet.
</div>

<div class="topic-pagination" id="topic-pagination"></div>

<script>
document.addEventListener("DOMContentLoaded", function () {

  const topics = {
    "electrical-theory": {
      name: "Electrical Theory",
      color: "#142f53",
      tags: {
        "basics": "Electrical Basics",
        "circuits": "Circuit Theory",
        "ac-dc": "AC & DC",
        "safety": "Safety & Protection"
      }
    },
    "tools": {
      name: "Tools",
      color: "#205347",
      tags: {
        "hand-tools": "Hand Tools",
        "power-tools": "Power Tools",
        "testing": "Testing Equipment",
        "accessories": "Accessories & Equipment"
      }
    },
    "practical": {
      name: "Practical",
      color: "#a84f32",
      tags: {
        "cable-preparation": "Cable Preparation",
        "wiring": "Wiring & Connections",
        "installation": "Installation Practice",
        "testing": "Testing & Inspection",
        "materials-fixings": "Materials & Fixings"
      }
    },
    "journal": {
      name: "My Journal",
      color: "#584579",
      tags: {
        "pre-apprenticeship": "Pre-Apprenticeship",
        "apprenticeship": "Apprenticeship",
        "self-study": "Self-Study",
        "reflections": "Personal Reflections"
      }
    }
  };

  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const tag = params.get("tag");

  const config = topics[category];

  if (!config || !Object.prototype.hasOwnProperty.call(config.tags, tag)) {
    document.getElementById("topic-title").textContent = "Topic Not Found";
    document.getElementById("topic-empty").style.display = "block";
    return;
  }

  const baseUrl = {{ site.baseurl | jsonify }};

  document.getElementById("topic-title").textContent =
    config.tags[tag];

  document.getElementById("topic-description").textContent =
    config.name + " · All Posts";

  document.getElementById("topic-hero").style.background =
    config.color;

  document.getElementById("topic-back").href =
    baseUrl + "/categories/" + category + "/";

  document.getElementById("topic-back").textContent =
    "← Back to " + config.name;

  const allPosts = Array.from(
    document.querySelectorAll(".topic-post")
  );

  const posts = allPosts.filter(function (post) {
    const categories = post.dataset.categories.split("|");
    const tags = post.dataset.tags.split("|");

    return categories.includes(category) && tags.includes(tag);
  });

  const perPage = 10;
  const totalPages = Math.ceil(posts.length / perPage);

  const pagination = document.getElementById("topic-pagination");

  document.getElementById("topic-count").textContent =
    posts.length + " posts";

  if (posts.length === 0) {
    document.getElementById("topic-empty").style.display = "block";
    return;
  }

  function renderPage(page) {
    page = Math.max(1, Math.min(page, totalPages));

    allPosts.forEach(function (post) {
      post.style.display = "none";
    });

    const start = (page - 1) * perPage;
    const end = start + perPage;

    posts.slice(start, end).forEach(function (post) {
      post.style.display = "flex";
    });

    pagination.innerHTML = "";

    function addButton(label, target, disabled, active) {
      const button = document.createElement("button");
      button.textContent = label;
      button.disabled = disabled;

      if (active) button.classList.add("active");

      button.addEventListener("click", function () {
        const url = new URL(window.location.href);
        url.searchParams.set("page", target);
        window.history.replaceState({}, "", url);
        renderPage(target);
      });

      pagination.appendChild(button);
    }

    if (totalPages > 1) {
      addButton("Previous", page - 1, page === 1, false);

      for (let i = 1; i <= totalPages; i++) {
        addButton(String(i), i, false, i === page);
      }

      addButton("Next", page + 1, page === totalPages, false);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const requestedPage = Number(params.get("page")) || 1;
  renderPage(requestedPage);

});
</script>
