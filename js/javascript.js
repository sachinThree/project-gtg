
/* ===============================
   SUBSCRIPTION TOGGLE
================================ */

const subscriptionWraps = document.querySelectorAll(".subscription-wrap");

subscriptionWraps.forEach(wrap => {
  const radio = wrap.querySelector("input[name='purchase']");

  radio.addEventListener("change", () => {
    subscriptionWraps.forEach(w => {
      w.classList.remove("active");
      w.querySelector("input[name='purchase']").checked = false;
    });

    wrap.classList.add("active");
    radio.checked = true;

    updateAddToCartLink();
  });
});

/* ===============================
   FRAGRANCE SELECTION (UI)
================================ */

document.querySelectorAll(".fragrance-list").forEach(group => {
  const items = group.querySelectorAll(".fragrance");

  items.forEach(item => {
    item.addEventListener("click", e => {
      e.stopPropagation();

      items.forEach(f => f.classList.remove("active"));
      item.classList.add("active");

      const input = item.querySelector("input[type='radio']");
      if (input) input.checked = true;

      updateAddToCartLink();
    });
  });
});

/* ===============================
   ADD TO CART LINK MAP
================================ */

const cartLinkMap = {
  single: {
    original: "https://dummy.com/single-original",
    lily: "https://dummy.com/single-lily",
    rose: "https://dummy.com/single-rose"
  },
  double: {
    original: "https://dummy.com/double-original",
    lily: "https://dummy.com/double-lily",
    rose: "https://dummy.com/double-rose"
  }
};

const addToCartBtn = document.querySelector(".add-to-cart");

/* ===============================
   UPDATE ADD TO CART LINK
================================ */

function updateAddToCartLink() {
  const activeWrap = document.querySelector(".subscription-wrap.active");
  if (!activeWrap) return;

  const purchaseRadio = activeWrap.querySelector(
    "input[name='purchase']:checked"
  );
  if (!purchaseRadio) return;

  const purchaseType = purchaseRadio.value;

  let fragranceValue = null;

  // SINGLE SUBSCRIPTION
  if (purchaseType === "single") {
    const selected = activeWrap.querySelector(
      "input[name='fragrance']:checked"
    );
    if (!selected) {
      addToCartBtn.href = "#";
      return;
    }
    fragranceValue = selected.value;
  }

  // DOUBLE SUBSCRIPTION (only first fragrance controls link)
  if (purchaseType === "double") {
    const selected = activeWrap.querySelector(
      "input[name='fragrance-1']:checked"
    );
    if (!selected) {
      addToCartBtn.href = "#";
      return;
    }
    fragranceValue = selected.value;
  }

  const finalLink =
    cartLinkMap[purchaseType]?.[fragranceValue] || "#";

  addToCartBtn.href = finalLink;

  console.log("Add to Cart URL:", finalLink);
}

/* ===============================
   ADD TO CART CLICK (DATA SAVE)
================================ */

addToCartBtn.addEventListener("click", e => {
  if (addToCartBtn.href === "#" || addToCartBtn.href.endsWith("#")) {
    e.preventDefault();
    alert("Please complete your selection");
    return;
  }

  const activeWrap = document.querySelector(".subscription-wrap.active");
  const purchaseType = activeWrap.querySelector(
    "input[name='purchase']:checked"
  ).value;

  let fragrances = [];

  if (purchaseType === "single") {
    fragrances.push(
      activeWrap.querySelector("input[name='fragrance']:checked").value
    );
  }

  if (purchaseType === "double") {
    fragrances.push(
      activeWrap.querySelector("input[name='fragrance-1']:checked").value
    );
    fragrances.push(
      activeWrap.querySelector("input[name='fragrance-2']:checked").value
    );
  }

  const cartItem = {
    purchaseType,
    fragrances,
    url: addToCartBtn.href,
    qty: 1
  };

  localStorage.setItem("cart", JSON.stringify(cartItem));
  console.log("Cart Item:", cartItem);
});




// Ratings

document.querySelectorAll(".rating").forEach(ratingEl => {
    const rating = parseFloat(ratingEl.dataset.rating);
    const reviews = ratingEl.dataset.reviews;
    const starsContainer = ratingEl.querySelector(".stars");
    const text = ratingEl.querySelector(".rating-text");

    starsContainer.innerHTML = "";

    for (let i = 1; i <= 5; i++) {
      let img = document.createElement("img");

      if (rating >= i) {
        img.src = "assets/star.png";          // full star
      } else if (rating >= i - 0.5) {
        img.src = "assets/halfstar.png";          // half star
      } else {
        img.src = "assets/star-empty.png";    // empty star
      }

      img.alt = "Star";
      starsContainer.appendChild(img);
    }

    text.textContent = `${rating} (${reviews} reviews)`;
  });



  /* ======================
   IMAGE GALLERY
====================== */

const images = [
  "assets/1.jpg",
  "assets/2.jpg",
  "assets/3.jpg",
  "assets/4.jpg",
  "assets/1.jpg",
  "assets/2.jpg",
  "assets/3.jpg",
  "assets/4.jpg"
];

let currentIndex = 0;
const mainImage = document.getElementById("currentImage");
const dotsContainer = document.getElementById("dots");
const thumbs = document.querySelectorAll(".thumb");

function renderDots() {
  dotsContainer.innerHTML = "";
  images.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "dot" + (i === currentIndex ? " active" : "");
    dot.onclick = () => updateImage(i);
    dotsContainer.appendChild(dot);
  });
}

function updateImage(index) {
  currentIndex = index;
  mainImage.src = images[index];
  thumbs.forEach((t, i) => t.classList.toggle("active", i === index));
  renderDots();
}

document.querySelector(".prev").onclick = () => {
  updateImage((currentIndex - 1 + images.length) % images.length);
};

document.querySelector(".next").onclick = () => {
  updateImage((currentIndex + 1) % images.length);
};

thumbs.forEach((thumb, i) => {
  thumb.onclick = () => updateImage(i);
});

renderDots();



// ===============================
// Mobile Navigation
// ===============================

const hamburger = document.getElementById("hamburger");
const headerCenter = document.getElementById("header-center");
const dropdown = document.querySelector(".dropdown");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  headerCenter.classList.toggle("active");
});

/* Mobile dropdown */
if (dropdown) {
  dropdown.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      dropdown.classList.toggle("active");
    }
  });
}

// ===============================
// Search
// ===============================

const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");
const closeSearch = document.getElementById("closeSearch");

searchToggle.addEventListener("click", () => {
  searchBox.classList.add("active");
  searchBox.querySelector("input").focus();
});

closeSearch.addEventListener("click", () => {
  searchBox.classList.remove("active");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    searchBox.classList.remove("active");
  }
});

// ===============================
// Custom Dropdown (NEW – ADDED)
// ===============================

document.querySelectorAll(".custom-dropdown").forEach(drop => {
  const selected = drop.querySelector(".dropdown-selected");
  const options = drop.querySelectorAll(".dropdown-list li");

  // Open / close dropdown
  selected.addEventListener("click", (e) => {
    e.stopPropagation();
    drop.classList.toggle("active");
  });

  // Option click (Shop text NOT replaced)
  options.forEach(option => {
    option.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      // Store value only (optional)
      selected.dataset.value = option.dataset.value;
      console.log("Selected:", option.dataset.value);

      drop.classList.remove("active");
    });
  });
});

// Close dropdown when clicking outside
document.addEventListener("click", () => {
  document
    .querySelectorAll(".custom-dropdown.active")
    .forEach(d => d.classList.remove("active"));
});


// ===============================
// Accordion
// ===============================

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {
  const header = item.querySelector(".accordion-header");
  const icon = item.querySelector(".icon");

  header.addEventListener("click", () => {
    accordionItems.forEach(other => {
      if (other !== item) {
        other.classList.remove("active");
        other.querySelector(".icon").textContent = "+";
      }
    });

    item.classList.toggle("active");
    icon.textContent = item.classList.contains("active") ? "−" : "+";
  });
});




// ===============================
// counter animation
// ===============================

const counters = document.querySelectorAll('.counter');

const animateCounter = (counter) => {
  const target = +counter.getAttribute('data-target');
  let count = 0;
  const speed = 20;

  const updateCounter = () => {
    if (count < target) {
      count++;
      counter.innerText = count;
      setTimeout(updateCounter, speed);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
};

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach(counter => {
  observer.observe(counter);
});



// ===============================
// Subscription Form
// ===============================

function subscribe() {
  const email = document.getElementById("email").value.trim();

  if (email === "") {
    alert("Please enter your email address");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address");
    return;
  }

  alert("Thank you for subscribing!");
  document.getElementById("email").value = "";
}
