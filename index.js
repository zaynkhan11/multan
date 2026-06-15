// 1 NAVBAR CODE
const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menuBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

navbar.addEventListener("mouseenter", () => {
  navbar.classList.add("hovered");
});
navbar.addEventListener("mouseleave", () => {
  navbar.classList.remove("hovered");
});
menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("mobile-open");
});

// 2 LOADER PAGE CODE
window.addEventListener("load", function () {
  // Thoda delay ke baad loader hide aur content show
  setTimeout(() => {
    loader.style.display = "none";
  }, 500);
});
// SIGN IN BUTTON — loader ke saath redirect
document.querySelector('.sign-btn').addEventListener('click', function () {
  const loader = document.getElementById('loader');
  const loadH = document.getElementById('loadH');
  loader.style.display = 'flex';
  loadH.textContent = 'Redirecting...';
  setTimeout(() => {
    window.location.href = 'Auth.html';
  }, 2000);
});
// hoetls link in nav— loader ke saath redirect
document.querySelector('.hotels-link').addEventListener('click', function (e) {
  e.preventDefault()
  const loader = document.getElementById('loader');
  const loadH = document.getElementById('loadH');
  loader.style.display = 'flex';
  loadH.textContent = 'Redirecting...';
  const targetPage= this.getAttribute('href');
  setTimeout(() => {
    window.location.href = targetPage;
  }, 2000);
});
// 3 CONTENT HIDE OR SHOW IN HERO SECTION
window.addEventListener("load", () => {
  setTimeout(() => {
    // Overlay show
    document.querySelector(".overlay").classList.add("show");

    // Navbar show with bounce
    let nav = document.querySelector(".navbar-container");
    nav.classList.add("show", "show-navbar");

    // Content show
    let content = document.querySelector(".hero-heading");
    content.classList.add("show", "show-hero-heading");

    // search box shows
    let searchbox = document.querySelector(".search-box");
    searchbox.classList.add("show", "show-search-box");
  }, 5000); // 5 seconds
});

// 4 video play after loading is complete
window.addEventListener("load", () => {
  let video = document.getElementById("bgVideo");

  setTimeout(() => {
    video.play();
  }, 1000);
});

// 5 FORM SEARCH dynamic CODE
const typeData = {
  hotels: ["AC-Rooms", "Free WiFi"],
  restaurants: ["BBQ", "Fast Food", "Desi"],
  markets: ["Clothes", "Electronics", "Handicrafts"],
  places: ["Historical", "Religious", "Parks"],
};

// Type options render
function renderOptions(type) {
  const typeOptions = document.getElementById("typeOptions");
  typeOptions.innerHTML = "";

  if (type === "hotels") {
    let html = `<div class="type-options">`;
    typeData[type].forEach((opt) => {
      html += `<label><input type="checkbox" value="${opt}"><span>${opt}</span></label>`;
    });
    html += `</div>`;
    typeOptions.innerHTML = html;
  } else {
    // Custom dropdown for types  acccording to categy dynamic
    const opts = typeData[type];
    let html = `
      <div class="custom-select" id="customType">
        <div class="selected-option">${opts[0]} <span class="arrow">▾</span></div>
        <div class="options-list">
          ${opts
            .map(
              (opt, i) => `
            <div class="option ${i === 0 ? "active" : ""}" data-value="${opt}">${opt}</div>
          `,
            )
            .join("")}
        </div>
      </div>
    `;
    typeOptions.innerHTML = html;

    // Init karo
    initCustomSelect("customType");
  }
}

// Custom dropdown init
function initCustomSelect(id, onChange) {
  const select = document.getElementById(id);
  const selected = select.querySelector(".selected-option");
  const options = select.querySelectorAll(".option");

  selected.addEventListener("click", (e) => {
    e.stopPropagation();
    // Close all others
    document.querySelectorAll(".custom-select.open").forEach((el) => {
      if (el !== select) el.classList.remove("open");
    });
    select.classList.toggle("open");
  });

  options.forEach((option) => {
    option.addEventListener("click", () => {
      options.forEach((o) => o.classList.remove("active"));
      option.classList.add("active");
      selected.innerHTML = `${option.textContent} <span class="arrow">▾</span>`;
      select.classList.remove("open");
      if (onChange) onChange(option.dataset.value);
    });
  });
}
// Init all dropdowns
initCustomSelect("customCategory", (val) => renderOptions(val));
initCustomSelect("customBudget");
initCustomSelect("customRating");
// Close on outside click
document.addEventListener("click", () => {
  document.querySelectorAll(".custom-select.open").forEach((el) => {
    el.classList.remove("open");
  });
});
// Default
renderOptions("hotels");

// 6 Counter count animations
const cNums = document.querySelectorAll(".cnum");

cNums.forEach((el) => {
  const target = +el.dataset.target;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      if (entries[0].isIntersecting) {
        let count = 0;

        const update = () => {
          count += target / 100; /*time of completion is 100= 1sec */

          if (count >= target) {
            el.textContent = target;
          } else {
            el.textContent = Math.floor(count);
            requestAnimationFrame(update);
          }
        };

        update();
        obs.observe(el);
      }
    },
    { threshold: 0.5 } /* time to triger and take actions*/,
  );
  observer.observe(el);
});

// 7 atraction section large slide code

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".sdot");
const smallCards = document.querySelectorAll(".small-card");
const progressBar = document.getElementById("progressbar");

let current = 0;
let autoTimer;

function goTo(index) {
  // Remove active
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");
  dots[current].setAttribute("aria-selected", "false");
  if (smallCards[current]) smallCards[current].classList.remove("is-active");

  current = index % slides.length;

  // Add active
  slides[current].classList.add("active");
  dots[current].classList.add("active");
  dots[current].setAttribute("aria-selected", "true");
  if (smallCards[current]) smallCards[current].classList.add("is-active");

  // Progress bar reset
  progressBar.style.transition = "none";
  progressBar.style.width = "0%";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      progressBar.style.transition = "width 4s linear";
      progressBar.style.width = "100%";
    });
  });
}

function startAuto() {
  clearInterval(autoTimer);
  console.log("INTERVAL START");
  autoTimer = setInterval(() => {
    goTo((current + 1) % slides.length);
  }, 4000);
}

// Dot click
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    clearInterval(autoTimer);
    goTo(parseInt(dot.dataset.dot));
    startAuto();
  });
});

// Small card click
smallCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    e.preventDefault();
    clearInterval(autoTimer);
    goTo(parseInt(card.dataset.card));
    startAuto();
  });
});

// Pause on hover
document.getElementById("large-carde").addEventListener("mouseenter", () => {
  clearInterval(autoTimer);
  progressBar.style.transition = "none";
});

document.getElementById("large-carde").addEventListener("mouseleave", () => {
  startAuto();
});

// Start
goTo(0);
startAuto();

// 8 testimonal card dublication code for continous loop
const track = document.getElementById("testimonialTrack");

if (track) {
  const cards = track.innerHTML;
  track.innerHTML = cards + cards;
  // Pause on touch for mobile
  track.addEventListener("touchstart", () => {
    track.style.animationPlayState = "paused";
  });

  track.addEventListener("touchend", () => {
    track.style.animationPlayState = "running";
  });
}
// 9 Footer code
document.getElementById("nlbtn").addEventListener("click", () => {
  const input = document.getElementById("nlinput");
  const email = input.value.trim();
  if (email && email.includes("@") && email.includes(".")) {
    input.value = "";
    input.placeholder = "Your response is submitted!";
    input.style.borderColor = "#C9782A";
    setTimeout(() => {
      input.placeholder = "Enter your email...";
      input.style.borderColor = "";
    }, 3000);
  } else {
    input.placeholder = "Please enter valid Credentiales";
    input.style.borderColor = "#ff4444";
    setTimeout(() => {
      input.placeholder = "Enter your email...";
      input.style.borderColor = "";
    }, 3000);
  }
});
const btt = document.getElementById("backtotop");
window.addEventListener("scroll", () => {
  btt.classList.toggle("show", window.scrollY > 1000);
});
btt.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
// 10 scroll section animate code bi-directional
// Performance: mobile check
const isMobile = window.innerWidth <= 768;
if (isMobile) {
  const mobileObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.classList.remove("exit-up", "exit-down");
        } else {
          entry.target.classList.remove("visible");
        }
      });
    },
    { threshold: 0.1 },
  );
  // use simple obsrver on mobile
  document
    .querySelectorAll(
      ".reveal, .countersect, .cards-grid, .features-cards-grid, .ai-counters-grid, .footer-main",
    )
    .forEach((el) => {
      mobileObserver.observe(el);
    });
} else {
  // Desktop scrol
  let lastScrollY = window.scrollY;
  let scrollDirection = "down";

  window.addEventListener(
    "scroll",
    () => {
      scrollDirection = window.scrollY > lastScrollY ? "down" : "up";
      lastScrollY = window.scrollY;
    },
    { passive: true },
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;

        if (entry.isIntersecting) {
          // Screen mein aa gaya — show
          el.classList.add("visible");
          el.classList.remove("exit-up", "exit-down");
        } else {
          // Screen se bahar gaya
          el.classList.remove("visible");

          if (scrollDirection === "up") {
            // Oper ja rahe hain — neeche ki taraf exit
            el.classList.add("exit-down");
            el.classList.remove("exit-up");
          } else {
            // Neeche ja rahe hain — upar ki taraf exit
            el.classList.add("exit-up");
            el.classList.remove("exit-down");
          }
        }
      });
    },
    { threshold: 0.15 },
  );

  // reveal class target
  document.querySelectorAll(".reveal").forEach((el) => {
    revealObserver.observe(el);
  });
  // counters
  const counterSect = document.querySelector(".countersect");
  if (counterSect) revealObserver.observe(counterSect);
  // explore by cat section
  const cardsGrid = document.querySelector(".cards-grid");
  if (cardsGrid) revealObserver.observe(cardsGrid);
  // all section headings
  document.querySelectorAll(".secondheader").forEach((el) => {
    if (!el.closest(".hero")) {
      el.classList.add("reveal");
      revealObserver.observe(el);
    }
  });
  // top rated section
  const leftFeacture = document.querySelector(".leftside-feature");
  if (leftFeacture) {
    leftFeacture.classList.add("reveal", "from-left");
    revealObserver.observe(leftFeacture);
  }
  const minicards = document.querySelector(".features-cards-grid");
  if (minicards) revealObserver.observe(minicards);

  // attraction section
  const attractionGrid = document.querySelector(".Attraction-grid");
  if (attractionGrid) {
    attractionGrid.classList.add("reveal", "from-bottom");
    revealObserver.observe(attractionGrid);
  }
  // Ai section

  const leftsidebanner = document.querySelector(".ai-left-banner");
  if (leftsidebanner) {
    leftsidebanner.classList.add("reveal", "ai-from-left");
    revealObserver.observe(leftsidebanner);
  }

  const robotWrap = document.querySelector(".robot-wrap");
  if (robotWrap) {
    robotWrap.classList.add("reveal", "scale-in");
    revealObserver.observe(robotWrap);
  }

  const aiCountersGrid = document.querySelector(".ai-counters-grid");
  if (aiCountersGrid) revealObserver.observe(aiCountersGrid);

  // testimonal section
  const overallTest = document.querySelector(".overall-testimonials");
  if (overallTest) {
    overallTest.classList.add("reveal");
    revealObserver.observe(overallTest);
  }
  // Footer section
  const footerNewsletter = document.querySelector(".footer-newsletter");
  if (footerNewsletter) {
    footerNewsletter.classList.add("reveal");
    revealObserver.observe(footerNewsletter);
  }
  // Footer main grid
  const footerMain = document.querySelector(".footer-main");
  if (footerMain) revealObserver.observe(footerMain);
  // Footer bottom
  const footerBottom = document.querySelector(".footer-bottom");
  if (footerBottom) {
    footerBottom.classList.add("reveal");
    revealObserver.observe(footerBottom);
  }
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

