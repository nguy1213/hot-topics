// References
const container = document.getElementById("main-content");
const links = document.querySelectorAll(".navigation-link");
const masthead = document.getElementById("site-masthead");
const logoLink = document.querySelector(".logo-link");

// Use saved page on reload, otherwise load home
let url = localStorage.getItem("currentPage") || "./partials/home.html";

// Load content function
function loadContent(urlFeed) {
  fetch(urlFeed)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Content not found");
      }
      return response.text();
    })
    .then(function (data) {
      container.innerHTML = data;

      // Save current page for reload
      localStorage.setItem("currentPage", urlFeed);

      // Update active navigation state
      updateActiveLink(urlFeed);

      // Show or hide masthead based on current page
      toggleMasthead(urlFeed);

      // Run carousel only if portfolio page is loaded
      activateCarousel();
    })
    .catch(function (error) {
      container.innerHTML = `<div class="content-width"><p>Sorry, the content could not be loaded.</p></div>`;
      console.log(error);
    });
}

// Update active link function
function updateActiveLink(currentUrl) {
  links.forEach(function (link) {
    if (link.getAttribute("href") === currentUrl) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
}

// Toggle masthead function
function toggleMasthead(currentUrl) {
  if (currentUrl.includes("portfolio.html")) {
    masthead.classList.add("hidden-masthead");
  } else {
    masthead.classList.remove("hidden-masthead");
  }
}

// Select content function
function selectContent(event) {
  event.preventDefault();

  const selectedUrl = event.currentTarget.getAttribute("href");
  url = selectedUrl;
  loadContent(url);
}

// Register nav links
links.forEach(function (link) {
  link.addEventListener("click", selectContent);
});

// Logo
logoLink.addEventListener("click", function (event) {
  event.preventDefault();
  url = "./partials/home.html";
  loadContent(url);
});

// Carousel function
function activateCarousel() {
  const carouselImage = document.getElementById("carousel-image");
  const previousButton = document.getElementById("previous-button");
  const nextButton = document.getElementById("next-button");

  // Stop if portfolio elements do not exist
  if (!carouselImage || !previousButton || !nextButton) {
    return;
  }

  const imageList = [
    "./img/masthead-2.jpg",
    "./img/masthead-3.jpg",
    "./img/team-2.jpg"
  ];

  let currentImageIndex = 0;

  function showImage() {
    carouselImage.src = imageList[currentImageIndex];
  }

  previousButton.addEventListener("click", function () {
    currentImageIndex--;

    if (currentImageIndex < 0) {
      currentImageIndex = imageList.length - 1;
    }

    showImage();
  });

  nextButton.addEventListener("click", function () {
    currentImageIndex++;

    if (currentImageIndex >= imageList.length) {
      currentImageIndex = 0;
    }

    showImage();
  });
}

// Initial load
loadContent(url);