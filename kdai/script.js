// ===== 深さスクロール演出 =====
document.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const progress = scrollY / maxScroll;

  // 暗さ（0〜0.6）
  const darkness = Math.min(progress * 0.6, 0.6);

  // bodyに影を重ねる
  document.body.style.boxShadow =
    `inset 0 0 0 2000px rgba(0, 0, 0, ${darkness})`;
});
const bubbleContainer = document.getElementById("bubble-container");

document.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const depth = scrollY / maxScroll;

  // 深くなるほど泡を増やす
  const bubbleCount = Math.floor(depth * 5);

  for (let i = 0; i < bubbleCount; i++) {
    createBubble(depth);
  }
});

function createBubble(depth) {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");

  const size = 5 + Math.random() * 15;
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";

  bubble.style.left = Math.random() * 100 + "vw";
  bubble.style.animationDuration = (6 - depth * 4) + "s";

  bubbleContainer.appendChild(bubble);

  setTimeout(() => {
    bubble.remove();
  }, 6000);
}
