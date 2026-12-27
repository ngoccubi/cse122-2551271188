(() => {
  const STORAGE_KEY = "cse122-ex22-theme";
  const toggleBtn = document.getElementById("nut-che-do");
  const statusEl = document.getElementById("trang-thai-che-do");

  if (!toggleBtn || !statusEl) {
    return;
  }

  const updateThemeUI = (isDark) => {
    document.body.classList.toggle("toi", isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusEl.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  };

  const readSavedTheme = () => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "dark";
    } catch {
      return false;
    }
  };

  const saveTheme = (isDark) => {
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  };

  updateThemeUI(readSavedTheme());

  toggleBtn.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains("toi");
    updateThemeUI(nextIsDark);
    saveTheme(nextIsDark);
  });
})();
