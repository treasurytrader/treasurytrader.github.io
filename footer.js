(function () {
  const currentHostname = window.location.hostname;
  const isGitHub = currentHostname.includes("github.io");
  const isMain = window.location.pathname === "/" || window.location.pathname.includes("index.html");

  // 1. <details> 처리: github.io 도메인에서는 항상 열린 채로 고정 (닫기 방지)
  if (isGitHub) {
    document.querySelectorAll("details").forEach((detail) => {
      detail.open = true;
      const summary = detail.querySelector("summary");
      if (summary) {
        summary.style.cursor = "default";
        summary.addEventListener("click", (e) => {
          e.preventDefault();
        });
      }
    });
  }

  // 2. 상단 타이틀(#title) 및 Index 링크 자동화
  const h3 = document.getElementById("title");
  if (h3) {
    const titleTag = document.querySelector("head title");
    const titleText = titleTag ? titleTag.textContent.trim() : "";

    if (titleText) {
      h3.innerHTML = titleText;
    }

    if (!isMain) {
      const a1 = document.createElement("a");
      a1.href = isGitHub ? "/" : "index.html";
      a1.style.color = "royalblue";
      a1.textContent = "Index";

      h3.prepend(" - ");
      h3.prepend(a1);
    } else {
      h3.innerHTML = "Index";
    }
  }

  // 3. 외부 링크 및 첨부파일 새 탭 열기
  const links = document.querySelectorAll("a");
  const fileExtensions = [".pdf", ".jpg", ".png", ".webp"];

  links.forEach((link) => {
    const href = link.href.toLowerCase();

    try {
      const linkUrl = new URL(link.href);
      const isFile = fileExtensions.some((ext) => href.includes(ext));
      const isExternal = linkUrl.hostname !== currentHostname;

      if (isFile || isExternal) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.removeAttribute("target");
      }
    } catch (e) {
      // 유효하지 않은 href(ex: javascript:void(0)) 무시
    }
  });

  // 4. 'TOP 버튼' 자동 생성 (메인 페이지 제외)
  if (!isMain) {
    const btn = document.createElement("div");
    btn.innerHTML = "▲ TOP";
    btn.style =
      "position:fixed; bottom:20px; right:20px; background:#333; color:#fff; padding:10px 15px; cursor:pointer; border-radius:5px; font-size:14px; z-index:9999; font-family:sans-serif;";

    btn.onclick = function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    document.body.appendChild(btn);
  }
})();

