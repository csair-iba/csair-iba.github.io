(function () {
  var list = document.getElementById("repo-list");
  if (!list) return;

  var limit = Number(list.dataset.limit) || 0;
  var org = "csair-iba";
  var hidden = { site: true, "csair-iba.github.io": true, blogs: true, ".github": true };
  var demoLinks = {
    othello: { href: "/othello/", label: "Play live" }
  };

  var langColors = {
    C: "#555555",
    "C++": "#f34b7d",
    Python: "#3572A5",
    Rust: "#dea584",
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    "Jupyter Notebook": "#DA5B0B",
    Shell: "#89e051",
    Assembly: "#6E4C13",
    Verilog: "#b2b7f8",
    SystemVerilog: "#DAE1C2"
  };

  function relativeDate(iso) {
    var days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (days < 1) return "today";
    if (days === 1) return "1 day ago";
    if (days < 7) return days + " days ago";
    var weeks = Math.floor(days / 7);
    if (weeks < 5) return weeks + (weeks === 1 ? " week ago" : " weeks ago");
    var months = Math.floor(days / 30);
    if (months < 12) return months + (months === 1 ? " month ago" : " months ago");
    var years = Math.floor(days / 365);
    return years + (years === 1 ? " year ago" : " years ago");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  fetch("https://api.github.com/orgs/" + org + "/repos?per_page=100", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.json();
    })
    .then(function (repos) {
      var filtered = repos
        .filter(function (r) {
          return !r.fork && !hidden[r.name];
        })
        .sort(function (a, b) {
          return (b.pushed_at || "").localeCompare(a.pushed_at || "");
        });

      if (limit > 0) filtered = filtered.slice(0, limit);
      if (filtered.length === 0) return;

      list.innerHTML = filtered
        .map(function (repo) {
          var lang = repo.language || "";
          var dot = lang
            ? '<span><span class="lang-dot" style="background:' +
              (langColors[lang] || "#94a3b8") +
              '" aria-hidden="true"></span>' +
              escapeHtml(lang) +
              "</span>"
            : "";
          var stars = repo.stargazers_count > 0 ? "<span>&#9733; " + repo.stargazers_count + "</span>" : "";
          var updated = repo.pushed_at ? "<span>Updated " + relativeDate(repo.pushed_at) + "</span>" : "";
          var desc = repo.description || "No description provided.";
          var demo = demoLinks[repo.name];
          var extraLinks = demo
            ? '<div class="repo-links"><a href="' +
              escapeHtml(demo.href) +
              '">' +
              escapeHtml(demo.label) +
              " &rarr;</a></div>"
            : "";
          return (
            '<li class="repo-item">' +
            '<div class="repo-top">' +
            '<a class="repo-name" href="' +
            escapeHtml(repo.html_url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(repo.name) +
            "</a>" +
            '<div class="repo-meta">' +
            dot +
            stars +
            updated +
            "</div>" +
            "</div>" +
            '<p class="repo-desc">' +
            escapeHtml(desc) +
            "</p>" +
            extraLinks +
            "</li>"
          );
        })
        .join("");
    })
    .catch(function () {
      // Keep the static fallback items already rendered in HTML.
    });
})();
