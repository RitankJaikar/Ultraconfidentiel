window.onload = function () {
  window.scrollTo(0, 0);
};



// Function to animate the number counter
function animateCounter(id, start, end, suffix = "", duration = 2000) {
  const element = document.querySelector(id);
  const stepTime = Math.abs(Math.floor(duration / (end - start)));
  let current = start;

  const timer = setInterval(() => {
    current += 1;
    element.textContent = `${current}${suffix}`;
    if (current >= end) {
      clearInterval(timer);
    }
  }, stepTime);
}

// Set up Intersection Observer
const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Start counters when #score-2 is fully visible
        animateCounter("#score-1", 0, 86, "%");
        animateCounter("#score-2", 0, 17, "+");
        animateCounter("#score-3", 0, 3, "x");

        // Unobserve after animation starts
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 1.0 }
); // Trigger only when fully visible

// Observe #score-2
const target = document.querySelector("#score-2");
observer.observe(target);



//scroll lock until load animation
setTimeout(() => {
  let html = document.querySelector("html");
  let body = document.querySelector("body");

  html.style.overflow = "visible";
  body.style.overflow = "auto";
  body.style.height = "auto";
  html.style.height = "auto";
}, 4000);



//remove Made in Webflow Badge
let interval = 0;
const remove_made_in_webflow = setInterval(() => {
  //console.log("###");
  let made_in_webflow;
  if (document.querySelector(".w-webflow-badge")) {
    made_in_webflow = document.querySelector(".w-webflow-badge");
    made_in_webflow.remove();
    //console.log(made_in_webflow);
  }
  interval++; //since it renders 2 times
  if (!made_in_webflow && interval === 100) {
    //interval === {adjust}
    clearInterval(remove_made_in_webflow);
  }
}, 10);



// Wait for the animation to complete and update styles
setTimeout(() => {
  const styleElement = document.createElement("style");
  styleElement.textContent = `
                .nav-menu-icon, .w-icon-nav-menu:before {
                    display: block; /* Updated style */
                }
            `;
  document.head.appendChild(styleElement);
}, 4000);

window.addEventListener("load", function () {
  var brand2 = document.querySelector(".brand._2");
  var brand = document.querySelector(".brand");

  // Wait for the animation to finish
  var wrapper = document.querySelector(".ultra-confidentiel-wrapper");
  wrapper.addEventListener("animationend", function () {
    // Hide .brand._2 and show .brand after animation ends
    brand2.style.display = "none";
    brand.style.opacity = 1;
  });
});
