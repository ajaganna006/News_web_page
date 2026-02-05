// Get existing news from localStorage
let newsData = JSON.parse(localStorage.getItem("newsData")) || [];

// Form and container
const form = document.getElementById("newsForm");
const adminNewsList = document.getElementById("adminNewsList");

// Load admin news list
function loadAdminNews() {
    adminNewsList.innerHTML = "";

    newsData.forEach((news, index) => {
        const div = document.createElement("div");
        div.className = "admin-news-item";

        div.innerHTML = `
            <h4>${news.title}</h4>
            <small>${news.source}</small><br>
            <button onclick="deleteNews(${index})">Delete</button>
        `;

        adminNewsList.appendChild(div);
    });
}

// Add news
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const newNews = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        source: document.getElementById("source").value,
        image: document.getElementById("image").value,
        link: document.getElementById("link").value
    };

    newsData.push(newNews);
    localStorage.setItem("newsData", JSON.stringify(newsData));

    form.reset();
    loadAdminNews();
});

// Delete news
function deleteNews(index) {
    newsData.splice(index, 1);
    localStorage.setItem("newsData", JSON.stringify(newsData));
    loadAdminNews();
}

// Load on page open
loadAdminNews();
