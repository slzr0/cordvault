export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

export function bindCopyButtons(scope) {
  scope.querySelectorAll(".copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await copyText(btn.dataset.url);
      const old = btn.innerHTML;
      btn.textContent = "Copied";
      btn.classList.add("done");
      setTimeout(() => {
        btn.innerHTML = old;
        btn.classList.remove("done");
      }, 1500);
    });
  });
}
