(function () {
  const card = document.getElementById("card");
  const inner = card?.querySelector(".card-inner");
  const toast = document.getElementById("toast");
  const copyBtn = document.querySelector("[data-copy]");

  /** 카드 기울기 (마우스) — 모션 줄이기 설정 시 스킵 */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (inner && !reduceMotion) {
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;

    function tick() {
      raf = 0;
      tx += (mx - tx) * 0.12;
      ty += (my - ty) * 0.12;
      inner.style.transform = `rotateY(${tx * 10}deg) rotateX(${-ty * 8}deg)`;
      if (Math.abs(mx - tx) > 0.001 || Math.abs(my - ty) > 0.001) {
        raf = requestAnimationFrame(tick);
      }
    }

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      mx = (e.clientX - cx) / (rect.width / 2);
      my = (e.clientY - cy) / (rect.height / 2);
      mx = Math.max(-1, Math.min(1, mx));
      my = Math.max(-1, Math.min(1, my));
      if (!raf) raf = requestAnimationFrame(tick);
    });

    card.addEventListener("mouseleave", () => {
      mx = 0;
      my = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    });
  }

  /** 이메일 복사 */
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2200);
  }

  copyBtn?.addEventListener("click", async () => {
    const text = copyBtn.getAttribute("data-copy");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast("이메일 주소를 복사했습니다.");
    } catch {
      showToast("복사에 실패했습니다. 주소를 직접 선택해 주세요.");
    }
  });
})();
