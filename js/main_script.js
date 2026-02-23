// =====================
// Modal (스토리/레시피/유튜브)
// =====================
function openStory() {
  openModal("storyModal");
}

function openRecipe() {
  openModal("recipeModal");
}

function openVideo() {
  openModal("videoModal");
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.style.display = "flex";
}

// 모든 모달 닫기 (스토리/레시피/유튜브 전부)
function closeModal() {
  document.querySelectorAll(".modal").forEach((m) => {
    m.style.display = "none";
  });
  stopVideo(); // 유튜브 재생 중이면 같이 멈춤
}

// 유튜브 모달만 닫기 (원하면 사용)
function closeVideo() {
  const modal = document.getElementById("videoModal");
  if (modal) modal.style.display = "none";
  stopVideo();
}

// 유튜브 iframe 재생 중지 (src 리셋)
function stopVideo() {
  const iframe = document.querySelector("#videoModal iframe");
  if (!iframe) return;

  const src = iframe.getAttribute("src");
  iframe.setAttribute("src", src);
}

// 배경(오버레이) 클릭하면 닫기
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    closeModal();
  }
});

// ESC 키로 닫기
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});


// =====================
// Recipe 슬라이드
// =====================
function slideRecipe(dir) {
  const track = document.getElementById("recipeTrack");
  if (!track) return;

  track.scrollBy({
    left: dir * 350,
    behavior: "smooth",
  });
}


// =====================
// News 필터
// =====================
// 중요: HTML에서 event.target 쓰지 말고 this를 넘겨주세요.
// 예) onclick="filterNews('all', this)"
function filterNews(category, btnEl) {
  // 탭 active 처리
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  // 카드 필터링
  document.querySelectorAll(".news-card").forEach((card) => {
    const ok = category === "all" || card.dataset.category === category;
    card.style.display = ok ? "block" : "none";
  });
}

// ===== Hero Slider 자동 전환 =====
(function () {
  const slider = document.getElementById("heroSlider");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll(".hero-slide"));
  const dots = Array.from(slider.querySelectorAll(".hero-dots .dot"));
  const prevBtn = slider.querySelector(".hero-arrow.prev");
  const nextBtn = slider.querySelector(".hero-arrow.next");

  if (slides.length <= 1) return;

  let current = 0;
  let timer = null;
  const intervalMs = 5000; // 5초마다 전환 (원하는 값으로 변경)

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setActive(nextIndex) {
    slides[current].classList.remove("is-active");
    if (dots[current]) dots[current].classList.remove("is-active");

    current = (nextIndex + slides.length) % slides.length;

    slides[current].classList.add("is-active");
    if (dots[current]) dots[current].classList.add("is-active");
  }

  function next() {
    setActive(current + 1);
  }

  function prev() {
    setActive(current - 1);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startAuto() {
    if (prefersReducedMotion) return; // 모션 줄이기 환경이면 자동전환 X
    stopAuto();
    timer = setInterval(next, intervalMs);
  }

  function restartAuto() {
    stopAuto();
    startAuto();
  }

  nextBtn && nextBtn.addEventListener("click", () => {
    next();
    restartAuto();
  });

  prevBtn && prevBtn.addEventListener("click", () => {
    prev();
    restartAuto();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.dataset.index, 10);
      if (!Number.isNaN(idx)) {
        setActive(idx);
        restartAuto();
      }
    });
  });

  // 마우스 올리면 멈춤(원하면 제거 가능)
  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  // 탭이 백그라운드로 가면 멈추고 돌아오면 재시작
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAuto();
    else startAuto();
  });

  startAuto();

  function openVideo(card) {
  const id = card.dataset.video;
  const modal = document.getElementById("videoModal");
  const frame = document.getElementById("videoFrame");

  frame.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  modal.classList.add("open");
}

function closeVideo() {
  const modal = document.getElementById("videoModal");
  const frame = document.getElementById("videoFrame");

  frame.src = ""; // 닫을 때 재생 멈춤
  modal.classList.remove("open");
}


})();