const apiKey = "DUOX0bc1z3PrrIfllcJW3m_IXeHgjr01P_7lT4wbGTI";
const gallery = document.getElementById("gallery");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("search");

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (!query) return alert("Please enter a search term");

    gallery.innerHTML = "<p>Loading images...</p>";

    fetch(`https://api.unsplash.com/search/photos?query=${query}&per_page=20&client_id=${apiKey}`)
        .then(res => res.json())
        .then(data => {
            gallery.innerHTML = "";
            if (data.results.length === 0) {
                gallery.innerHTML = "<p>No images found.</p>";
                return;
            }
            data.results.forEach(img => {
                const imgWrapper = document.createElement("div");
                const image = document.createElement("img");
                image.src = img.urls.small;
                image.alt = img.alt_description;

                const downloadBtn = document.createElement("button");
                downloadBtn.textContent = "Download";
                downloadBtn.addEventListener("click", () => {
                    const link = document.createElement('a');
                    link.href = img.urls.full;
                    link.download = 'image.jpg';
                    link.click();
                });

                imgWrapper.appendChild(image);
                imgWrapper.appendChild(downloadBtn);
                gallery.appendChild(imgWrapper);
            });
        })
        .catch(err => {
            console.error(err);
            gallery.innerHTML = "<p>Error fetching images. Try again later.</p>";
        });
});
