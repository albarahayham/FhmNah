// pages.js - small client-side utilities for courses, contact and dashboard demo

(function () {
  'use strict';
  // sample courses data (for demo)
  const courses = [
    { id: 1, title: 'Intro to JavaScript', cat: 'Web Development', desc: 'Basics of JS and DOM', level: 'Beginner' },
    { id: 2, title: 'Python for Data Science', cat: 'Data Science', desc: 'Pandas, NumPy, visualization', level: 'Intermediate' },
    { id: 3, title: 'Machine Learning 101', cat: 'Machine Learning', desc: 'Supervised learning basics', level: 'Beginner' },
    { id: 4, title: 'DevOps Essentials', cat: 'DevOps', desc: 'CI/CD concepts', level: 'Intermediate' },
    { id: 5, title: 'Advanced Algorithms', cat: 'Systems', desc: 'Algorithms & complexity', level: 'Advanced' },
    { id: 6, title: 'React from Scratch', cat: 'Web Development', desc: 'Build modern apps', level: 'Intermediate' }
  ];

  function renderCourses(list, targetId = 'coursesGrid') {
    const grid = document.getElementById(targetId);
    if (!grid) return;
    grid.innerHTML = '';
    list.forEach(c => {
      const card = document.createElement('article');
      card.className = 'course-card';
      card.innerHTML = `
        <div class="course-thumb">${c.cat}</div>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <div class="course-meta">
          <small class="muted">${c.level}</small>
          <div>
            <a class="btn small" href="course-detail.html?id=${c.id}">View</a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // search + filter (for courses page)
  document.addEventListener('DOMContentLoaded', function () {
    // render home featured mini list
    const homeGrid = document.getElementById('homeCourses');
    if (homeGrid) {
      renderCourses(courses.slice(0,4), 'homeCourses');
    }

    const search = document.getElementById('courseSearch');
    const filter = document.getElementById('categoryFilter');
    if (search || filter) {
      const applyFilters = () => {
        const q = search ? search.value.toLowerCase().trim() : '';
        const cat = filter ? filter.value : '';
        const filtered = courses.filter(c => {
          const matchQ = !q || c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
          const matchCat = !cat || c.cat === cat;
          return matchQ && matchCat;
        });
        renderCourses(filtered);
      };
      if (search) search.addEventListener('input', applyFilters);
      if (filter) filter.addEventListener('change', applyFilters);
      // initial render on courses page
      renderCourses(courses);
    }

    // contact form demo validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      const result = document.getElementById('contactResult');
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('cname').value.trim();
        const email = document.getElementById('cemail').value.trim();
        const message = document.getElementById('cmessage').value.trim();
        if (!name || !email || !message) {
          result.textContent = 'Please complete all fields.';
          return;
        }
        result.style.color = 'var(--success)';
        result.textContent = 'Message sent (demo). We will contact you soon.';
        contactForm.reset();
        setTimeout(()=> result.textContent = '', 4000);
      });
    }

    // dashboard sample content
    const enrolledGrid = document.getElementById('enrolledGrid');
    if (enrolledGrid) {
      const my = [courses[0], courses[2]];
      my.forEach(c => {
        const el = document.createElement('div');
        el.className = 'enrolled-card';
        el.innerHTML = `<div>${c.title}<br><small class="muted">${c.level}</small></div><div><a class="btn small" href="course-detail.html?id=${c.id}">Continue</a></div>`;
        enrolledGrid.appendChild(el);
      });
    }
  });
})();
