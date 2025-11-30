const btn = document.getElementById('toggleBtn');
const sidebar = document.getElementById('sidebar');
const leftBar = document.getElementById('leftBar');
const movieInput = document.getElementById("movieInput");
const moviesContainer = document.getElementById("moviesContainer");
const API_KEY = "eba8b9a7199efdcb0ca1f96879b83c44";
const nameInput = document.getElementById("nameInput")
const emailInput = document.getElementById("emailInput")
const phoneInput = document.getElementById("phoneInput")
const ageInput = document.getElementById("ageInput")
const passwordInput = document.getElementById("passwordInput")
const repasswordInput = document.getElementById("repasswordInput")
const nameMsg = document.getElementById("nameMsg");
const emailMsg = document.getElementById("emailMsg");
const phoneMsg = document.getElementById("phoneMsg");
const ageMsg = document.getElementById("ageMsg");
const passwordMsg = document.getElementById("passwordMsg");
const repasswordMsg = document.getElementById("repasswordMsg");


// Toggle sidebar
btn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  leftBar.classList.toggle("shift");
});

// Render movies
function renderMovies(movies) {
  moviesContainer.innerHTML = "";

  movies.forEach(movie => {
    const title = movie.title || movie.name;
    const overview = movie.overview || "No description";
    const date = movie.release_date || movie.first_air_date || "Unknown";
    const rating = movie.vote_average ? (Math.round(movie.vote_average * 10) / 10) : "N/A";
    const poster = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "./images/default.jpg";

    const movieCard = `
      <div class="col-12 col-md-4 mb-4">
        <div class="movie overflow-hidden position-relative">
          <img src="${poster}" class="w-100" style="aspect-ratio:2/3; object-fit:cover;" alt="${title}">
          <div class="desc text-white p-4">
            <h3 class="text-center">${title}</h3>
            <p>${overview}</p>
            <h5>Release Date: ${date}</h5>
            <i class="fa-solid fa-star my-1"></i>
            <br>
            <h4 class="rounded-circle d-inline-block mt-3 p-2 rating">${rating}</h4>
          </div>
        </div>
      </div>
    `;
    moviesContainer.insertAdjacentHTML("beforeend", movieCard);
  });
}

function loadMovies(type) {
  let url = "";
  if (type === "trending") {
    url = `https://api.themoviedb.org/3/trending/all/day?api_key=${API_KEY}`;
  } else {
    url = `https://api.themoviedb.org/3/movie/${type}?api_key=${API_KEY}&language=en-US&page=1`;
  }

  fetch(url)
    .then(res => res.json())
    .then(data => renderMovies(data.results))
    .catch(err => console.error("Error fetching movies:", err));
}

loadMovies("trending");

document.querySelectorAll(".sideUp a").forEach(link => {
  link.addEventListener("click", function (e) {
    const type = this.dataset.type;
    if (type === "contact") {
      return;
    }
    loadMovies(type);
  });
});

movieInput.addEventListener("input", function () {
  const query = movieInput.value.trim();
  if (!query) {
    loadMovies("trending");
    return;
  }

  fetch(`https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    .then(res => res.json())
    .then(data => renderMovies(data.results))
    .catch(err => console.error("Error searching movies:", err));
});

const regexMap = {
  nameValidation: /^[A-Za-z ]{2,}$/,
  emailValidation: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  phoneValidation: /^01[0125][0-9]{8}$/,
  ageValidation: /^(?:1[01][0-9]|120|[1-9][0-9]?)$/,
  passwordValidation: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/
};

function validate(input, type) {
  const regex = regexMap[type];
  return regex.test(input);
}


nameInput.addEventListener("input", () => {
  const value = nameInput.value.trim();

  if (validate(value, "nameValidation")) {
    nameInput.classList.remove("invalid");
    nameMsg.style.display = "none";
  } else {
    nameInput.classList.add("invalid");
    nameMsg.style.display = "block";
  }

  if (value === "") {
    nameInput.classList.remove("valid", "invalid");
    nameMsg.style.display = "none";
  }
});


emailInput.addEventListener("input", () => {
  const value = emailInput.value.trim();

  if (validate(value, "emailValidation")) {
    emailInput.classList.remove("invalid");
    emailMsg.style.display = "none";
  } else {
    emailInput.classList.add("invalid");
    emailMsg.style.display = "block";
  }

  if (value === "") {
    emailInput.classList.remove("valid", "invalid");
    emailMsg.style.display = "none";
  }
});


phoneInput.addEventListener("input", () => {
  const value = phoneInput.value.trim();

  if (validate(value, "phoneValidation")) {
    phoneInput.classList.remove("invalid");
    phoneMsg.style.display = "none";
  } else {
    phoneInput.classList.add("invalid");
    phoneMsg.style.display = "block";
  }

  if (value === "") {
    phoneInput.classList.remove("valid", "invalid");
    phoneMsg.style.display = "none";
  }
});


ageInput.addEventListener("input", () => {
  const value = ageInput.value.trim();

  if (validate(value, "ageValidation")) {
    ageInput.classList.remove("invalid");
    ageMsg.style.display = "none";
  } else {
    ageInput.classList.add("invalid");
    ageMsg.style.display = "block";
  }

  if (value === "") {
    ageInput.classList.remove("valid", "invalid");
    ageMsg.style.display = "none";
  }
});


passwordInput.addEventListener("input", () => {
  const value = passwordInput.value.trim();

  if (validate(value, "passwordValidation")) {
    passwordInput.classList.remove("invalid");
    passwordMsg.style.display = "none";
  } else {
    passwordInput.classList.add("invalid");
    passwordMsg.style.display = "block";
  }

  if (value === "") {
    passwordInput.classList.remove("valid", "invalid");
    passwordMsg.style.display = "none";
  }
});

repasswordInput.addEventListener("input", () => {
  const value = repasswordInput.value.trim();
  if (value === passwordInput.value && value !== "") {
    repasswordInput.classList.remove("invalid");
    repasswordMsg.style.display = "none";
  } else {
    repasswordInput.classList.add("invalid");
    repasswordMsg.style.display = "block";
  }

  if (value === "") {
    repasswordInput.classList.remove("invalid");
    repasswordMsg.style.display = "none";
  }
});