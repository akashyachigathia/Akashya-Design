

  if (typeof Lenis !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      lerp: 0.1,
      anchors: true,
    });
  }





function heroTextAnimation(){
  const heading = document.querySelector(".hero_heading");
const heroCaption = document.querySelector(".hero_caption");

if (
  heading &&
  heroCaption &&
  typeof gsap !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  heading.setAttribute(
    "aria-label",
    [...heading.querySelectorAll(".heading_line")]
      .map(function (line) {
        return line.textContent.trim();
      })
      .join(" ")
  );

  heading.querySelectorAll(".heading_line").forEach(function (line) {
    const words = line.textContent.trim().split(/\s+/);

    line.textContent = "";
    line.setAttribute("aria-hidden", "true");

    words.forEach(function (word, index) {
      const wordSpan = document.createElement("span");

      wordSpan.className = "word";

      Array.from(word).forEach(function (letter) {
        const charSpan = document.createElement("span");

        charSpan.className = "char";
        charSpan.textContent = letter;

        wordSpan.appendChild(charSpan);
      });

      line.appendChild(wordSpan);

      if (index < words.length - 1) {
        line.appendChild(document.createTextNode(" "));
      }
    });
  });

  gsap.fromTo(
    heading.querySelectorAll(".char"),
    {
      opacity: 0,
      filter: "blur(8px)"
    },
    {
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.35,
      stagger: 0.045,
      ease: "power2.out",
      delay: 0.25
    }
  );

  // Caption appears after two seconds
  gsap.fromTo(
    heroCaption,
    {
      opacity: 0,
      y: 10,
      filter: "blur(6px)"
    },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.6,
      delay: 3.5,
      ease: "power2.out"
    }
  );
}
}

// --------------------------------------------------------------------------



// emailCopyFeature

function emailCopyFeature (){
var email = document.getElementById('Email');
var copyMessage = document.getElementById('copyMessage');
var hideMessage;
if (!email || !copyMessage) return;

email.addEventListener('click', async function (event) {
  event.preventDefault();
console.log('HELLO')
  try {
    await navigator.clipboard.writeText('akashyachigathia@gmail.com');

    copyMessage.textContent = 'Copied';
    clearTimeout(hideMessage);
    copyMessage.classList.add('show');

    hideMessage = setTimeout(function () {
      copyMessage.classList.remove('show');
    }, 2000);
  } catch {
    // No message if copying fails
  }
});
}






// ----------------------------------------------------------------------------

function avatarMovement() {
const avatar = document.querySelector("#interactiveAvatar");
if (!avatar) return;

const avatarImages = {
  "top-left": "avatar-directions/avatar-top-left.webp",
  "top-center": "avatar-directions/avatar-top.webp",
  "top-right": "avatar-directions/avatar-top-right.webp",

  "center-left": "avatar-directions/avatar-left.webp",
  "center-center": "avatar-directions/avatar-center.webp",
  "center-right": "avatar-directions/avatar-right.webp",

  "bottom-left": "avatar-directions/avatar-bottom-left.webp",
  "bottom-center": "avatar-directions/avatar-bottom.webp",
  "bottom-right": "avatar-directions/avatar-bottom-right.webp",
};

Object.values(avatarImages).forEach(function (imagePath) {
  const image = new Image();
  image.src = imagePath;
});

let currentDirection = "center-center";

window.addEventListener("pointermove", function (event) {
  const horizontal =
    event.clientX < window.innerWidth / 3
      ? "left"
      : event.clientX > (window.innerWidth / 3) * 2
        ? "right"
        : "center";

  const vertical =
    event.clientY < window.innerHeight / 3
      ? "top"
      : event.clientY > (window.innerHeight / 3) * 2
        ? "bottom"
        : "center";

  const direction = `${vertical}-${horizontal}`;

  if (direction !== currentDirection) {
    avatar.src = avatarImages[direction];
    currentDirection = direction;
  }
});

document.addEventListener("mouseleave", function () {
  avatar.src = avatarImages["center-center"];
  currentDirection = "center-center";
});
}








heroTextAnimation();
avatarMovement();
emailCopyFeature();

// Load the live website only when the visitor chooses to explore it.
function setupProjectPreview() {
  document.querySelectorAll(".first_project").forEach((card) => {
  if (!card.querySelector("[data-project-preview]")) return;
  const box = card.querySelector("[data-project-preview]");
  const viewport = card.querySelector(".preview_viewport");
  const poster = card.querySelector(".preview_poster");
  const toggle = card.querySelector(".preview_toggle");
  const status = card.querySelector(".preview_status");
  const desktop = window.matchMedia("(min-width: 768px)");
  let frame = null;

  function sizePreview() {
    if (!frame || !viewport.clientWidth) return;
    const scale = viewport.clientWidth / 1440;
    frame.style.height = `${viewport.clientHeight / scale}px`;
    frame.style.transform = `scale(${scale})`;
  }

  function closePreview() {
    if (frame) frame.remove();
    frame = null;
    viewport.hidden = true;
    poster.hidden = false;
    box.classList.remove("is-active");
    box.removeAttribute("data-lenis-prevent");
    toggle.textContent = "Explore preview";
    toggle.setAttribute("aria-expanded", "false");
    status.textContent = "";
  }

  toggle.hidden = !desktop.matches;
  toggle.addEventListener("click", () => {
    if (frame) { closePreview(); return; }
    if (!desktop.matches) return;
    frame = document.createElement("iframe");
    frame.title = `${card.querySelector("h2").textContent.trim()} interactive website preview`;
    frame.src = card.querySelector(".preview_link").href;
    viewport.hidden = false;
    poster.hidden = true;
    box.classList.add("is-active");
    box.setAttribute("data-lenis-prevent", "");
    viewport.appendChild(frame);
    sizePreview();
    toggle.textContent = "Close preview";
    toggle.setAttribute("aria-expanded", "true");
    status.textContent = "Scroll inside the preview to explore. Close it to return to page scrolling. If it does not load, use Open website.";
  });
  desktop.addEventListener("change", () => {
    if (!desktop.matches) closePreview();
    toggle.hidden = !desktop.matches;
  });
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(sizePreview).observe(viewport);
  } else {
    window.addEventListener("resize", sizePreview);
  }
  });
}
setupProjectPreview();


function initWfxLightbox() {
  const lightbox = document.getElementById("wfx-lightbox");

  // Only run on a page containing this lightbox.
  if (!lightbox || lightbox.dataset.initialized) return;
  lightbox.dataset.initialized = "true";

  const largeImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector("button");
  let previousOverflow = "";
  let activeTrigger = null;

  document
    .querySelectorAll(".wfx-case-study main figure img")
    .forEach((image) => {
      let trigger = image.closest("a");

      if (!trigger) {
        trigger = document.createElement("a");
        trigger.href = image.src;
        image.before(trigger);
        trigger.append(image);
      }

      trigger.removeAttribute("target");
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-controls", "wfx-lightbox");

      trigger.addEventListener("click", (event) => {
        event.preventDefault();

        activeTrigger = trigger;
        largeImage.src = image.currentSrc || image.src;
        largeImage.alt = image.alt;

        previousOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";

        lightbox.showModal();
      });
    });

  closeButton.addEventListener("click", () => {
    lightbox.close();
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("close", () => {
    document.documentElement.style.overflow = previousOverflow;
    activeTrigger?.focus({ preventScroll: true });
  });

  // Esc closes a modal dialog automatically.
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initWfxLightbox);
} else {
  initWfxLightbox();
}






const auditSection = document.querySelector(".ux-audit");

if (auditSection) {

  const auditData = [
    {
      id: 1,
      title: "Understanding the product",

      image: "wfx-assets/hero-original.png",
      alt: "Original WFX homepage hero",

      x: 72,
      y: 36,

      observation:
        "The original headline communicates digital transformation without identifying specific software capabilities.",

      concern:
        "Visitors may need to explore further to understand what WFX actually offers.",

      response:
        "Introduce more specific supporting copy explaining the business processes the platform connects.",

      principle:
        "Match between the system and the real world"
    },

    {
      id: 2,
      title: "Making the software visible",

      image: "wfx-assets/hero-original.png",
      alt: "Original WFX homepage hero",

      x: 20,
      y: 55,

      observation:
        "The hero uses lifestyle photography without showing the software interface.",

      concern:
        "The imagery establishes industry context but provides limited information about the product experience.",

      response:
        "Introduce an illustrative software dashboard to demonstrate the nature of the platform.",

      principle:
        "Visual communication and product visibility"
    },

    {
      id: 3,
      title: "Clarifying the primary action",

      image: "wfx-assets/hero-original.png",
      alt: "Original WFX homepage hero",

      x: 59,
      y: 76,

      observation:
        "The hero uses Let's Talk while the navigation uses Contact Us.",

      concern:
        "Visitors may be uncertain whether the action leads to a demonstration or a general enquiry.",

      response:
        "Use a specific Book a demo action alongside a separate product exploration route.",

      principle:
        "Consistency and standards"
    },

    {
      id: 4,
      title: "Organising the product offering",

      image: "wfx-assets/products-original.png",
      alt: "Original WFX product categories",

      x: 18,
      y: 18,

      observation:
        "Products are organised by audience, with some offerings appearing across multiple categories.",

      concern:
        "Repeated listings may make it harder to establish the overall product range.",

      response:
        "Explore a unified product grid while retaining audience labels for context.",

      principle:
        "Aesthetic and minimalist design"
    },

    {
      id: 5,
      title: "Making product links descriptive",

      image: "wfx-assets/products-original.png",
      alt: "Original WFX product categories",

      x: 78,
      y: 30,

      observation:
        "Product cards repeatedly use the generic Explore label.",

      concern:
        "The destination depends on the surrounding card content when links are encountered independently.",

      response:
        "Use descriptive links such as Explore Fashion PLM and Explore Apparel ERP.",

      principle:
        "Recognition rather than recall"
    },

    {
  id: 6,
  title: "Distinguishing products visually",

  image: "wfx-assets/products-original.png",
  alt: "Original WFX product categories",

  x: 50,
  y: 57,

  observation:
    "WFX PLM and WFX ERP share the same product illustration despite supporting different business operations.",

  concern:
    "Repeated imagery may make it harder for visitors to distinguish products when scanning the page.",

  response:
    "Create individual dashboard illustrations that represent the specific workflows of each product.",

  principle:
    "Recognition rather than recall"
}
  ];

  // Selecting HTML elements

  const auditImage = auditSection.querySelector("#audit-image");
  const markers = auditSection.querySelector(".audit-markers");
  const counter = auditSection.querySelector("#audit-number");

  const auditTitle = auditSection.querySelector("#audit-title");

  const observation = auditSection.querySelector(
    "#audit-observation"
  );

  const concern = auditSection.querySelector("#audit-concern");
  const response = auditSection.querySelector("#audit-response");

  const principle = auditSection.querySelector(
    "#audit-principle"
  );

  const previousBtn = auditSection.querySelector("#audit-prev");
  const nextBtn = auditSection.querySelector("#audit-next");

  const details = auditSection.querySelector(".audit-details");

  let currentIndex = 0;

  // Create numbered markers

  auditData.forEach((item, index) => {

    const marker = document.createElement("button");

    marker.type = "button";
    marker.classList.add("audit-marker");

    marker.textContent = String(item.id).padStart(2, "0");

    marker.style.left = `${item.x}%`;
    marker.style.top = `${item.y}%`;

    marker.setAttribute(
      "aria-label",
      `Observation ${item.id}: ${item.title}`
    );

    marker.addEventListener("click", () => {
      currentIndex = index;
      updateAudit();
    });

    markers.appendChild(marker);

  });

  // Update the selected observation

  function updateAudit() {

    const item = auditData[currentIndex];

    auditTitle.textContent = item.title;
    observation.textContent = item.observation;
    concern.textContent = item.concern;
    response.textContent = item.response;
    principle.textContent = item.principle;

    counter.textContent =
      `${String(item.id).padStart(2, "0")} / ${String(
        auditData.length
      ).padStart(2, "0")}`;

    // Change screenshot when required

    if (auditImage.getAttribute("src") !== item.image) {
      auditImage.src = item.image;
      auditImage.alt = item.alt;
    }

    // Show markers belonging to the current screenshot

    const allMarkers = markers.querySelectorAll(".audit-marker");

    allMarkers.forEach((marker, index) => {

      const isSelected = index === currentIndex;

      marker.style.display =
        auditData[index].image === item.image
          ? "grid"
          : "none";

      marker.classList.toggle("active", isSelected);

      marker.setAttribute("aria-pressed", String(isSelected));

    });

    // Subtle content animation

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

      details.animate(
        [
          {
            opacity: 0,
            transform: "translateY(8px)"
          },
          {
            opacity: 1,
            transform: "translateY(0)"
          }
        ],
        {
          duration: 300,
          easing: "ease-out"
        }
      );

    }

  }

  // Next observation

  nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= auditData.length) {
      currentIndex = 0;
    }

    updateAudit();

  });

  // Previous observation

  previousBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = auditData.length - 1;
    }

    updateAudit();

  });

  // Load first observation

  updateAudit();

}



// Device Preview

function Preview(){


const devicePreview = document.querySelector(".device-preview");

if (devicePreview) {

  const deviceButtons =
    devicePreview.querySelectorAll(".device-btn");

  const previewFrame =
    devicePreview.querySelector("#wfx-preview");

  const previewStage =
    devicePreview.querySelector(".device-stage");

  let deviceWidth = 1440;
  let deviceHeight = 900;

  function updatePreview() {

    const availableWidth = previewStage.clientWidth;

    const scale = Math.min(
      availableWidth / deviceWidth,
      1
    );

    previewFrame.style.width = `${deviceWidth}px`;

    previewFrame.style.height = `${deviceHeight}px`;

    previewFrame.style.transform =
      `translateX(-50%) scale(${scale})`;

    previewStage.style.height =
      `${deviceHeight * scale}px`;
  }

  deviceButtons.forEach((button) => {

    button.addEventListener("click", () => {

      deviceButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      deviceWidth = Number(button.dataset.width);

      deviceHeight = Number(button.dataset.height);

      updatePreview();

    });

  });

  const resizeObserver = new ResizeObserver(updatePreview);

  resizeObserver.observe(previewStage);

  updatePreview();

}

}

Preview();

