const newsContainer = document.getElementById("newsContainer");

// Load news from localStorage
function loadNews() {
    let newsData = JSON.parse(localStorage.getItem("newsData")) || [];

    newsContainer.innerHTML = "";

    if (newsData.length === 0) {
        newsContainer.innerHTML = "<p style='padding:20px'>No news available</p>";
        return;
    }

    newsData.forEach(news => {
        const card = document.createElement("div");
        card.className = "news-card";

        card.innerHTML = `
            <img src="${news.image}">
            <div class="news-content">
                <h3>${news.title}</h3>
                <p>${news.description}</p>
                <span>${news.source}</span><br>
                <button onclick="openNews('${news.link}')">Read More</button>
            </div>
        `;

        newsContainer.appendChild(card);
    });
}

function openNews(url) {
    window.open(url, "_blank");
}

// Load news on page load
loadNews();
