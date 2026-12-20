/* ĐIỀN 2 DÒNG NÀY KHI CÓ DỮ LIỆU. Mọi nút trên cả 8 trang sẽ tự trỏ đúng chỗ.
   Để trống thì nút chỉ cuộn xuống phần cuối trang, nơi có ô vàng "Cần bổ sung". */
var LINK_TU_DANH_GIA = "";   /* ví dụ: "https://forms.gle/xxxx" */
var SO_ZALO = "";            /* chỉ ghi số, ví dụ: "0901234567" */

{
  const zalo = SO_ZALO.replace(/\D/g, "");
  const map = {
    "tu-danh-gia": LINK_TU_DANH_GIA || null,
    "zalo": zalo ? "https://zalo.me/" + zalo : null
  };
  document.querySelectorAll("a[data-cta]").forEach(a => {
    const url = map[a.dataset.cta];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  });
  if (map["tu-danh-gia"]) document.querySelectorAll(".todo-link").forEach(t => t.hidden = true);
  if (map["zalo"]) document.querySelectorAll(".todo-zalo").forEach(t => t.hidden = true);

  /* Thanh nút ghim dưới đáy: luôn hiện trên điện thoại, chỉ lùi xuống khi phần mời cuối trang đang hiện,
     để không lặp 2 nút giống nhau trên cùng một màn hình. */
  const bar = document.querySelector(".bar");
  const end = document.getElementById("dat-lich");
  if (bar && end && "IntersectionObserver" in window) {
    const endObs = new IntersectionObserver(es => {
      const on = es[0].isIntersecting;
      bar.classList.toggle("away", on);
      bar.querySelectorAll("a").forEach(a => a.tabIndex = on ? -1 : 0);
    }, { threshold: 0.35 });
    endObs.observe(end);
  }

  /* Trang 07: ô tự soi nhanh. Không gửi dữ liệu đi đâu, chỉ hiện lời nhắn ngay trên máy người đọc. */
  const form = document.getElementById("tu-soi");
  if (form) {
    const out = document.getElementById("tu-soi-kq");
    const msg = document.getElementById("tu-soi-msg");
    form.addEventListener("submit", ev => {
      ev.preventDefault();
      const n = form.querySelectorAll("input:checked").length;
      const t = form.querySelectorAll("input").length;
      let text;
      if (n === 0) text = "Bạn chưa đánh dấu điều nào. Có thể lúc này mọi thứ đang ổn. Nếu vẫn còn điều gì chưa gọi được tên, buổi trải nghiệm 60 phút là chỗ để nói ra.";
      else if (n <= 2) text = "Bạn đánh dấu " + n + " trên " + t + " điều. Chưa nhiều, nhưng đủ để đáng nhìn kỹ hơn. Bảng tự đánh giá ngắn sẽ giúp bạn gọi tên rõ hơn, rồi tôi liên hệ lại.";
      else text = "Bạn đánh dấu " + n + " trên " + t + " điều. Bạn đang gánh khá nhiều thứ một mình. Một buổi trò chuyện 60 phút có thể giúp bạn thấy nên bắt đầu gỡ từ đâu.";
      msg.textContent = text;
      out.hidden = false;
      out.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    });
  }

  /* Đo lượt bấm: chưa gửi đi đâu. Khi gắn Meta Pixel hoặc Google Analytics,
     mỗi lượt bấm tự được ghi với tên nút (data-cta), vị trí (data-pos) và mẫu trang (data-page trên thẻ body). */
  document.addEventListener("click", ev => {
    const a = ev.target.closest && ev.target.closest("a[data-cta]");
    if (!a) return;
    const d = { nut: a.dataset.cta, vi_tri: a.dataset.pos || "", mau: document.body.dataset.page || "" };
    try { if (window.fbq) window.fbq("trackCustom", "BamNut", d); } catch (e) {}
    try { if (window.gtag) window.gtag("event", "bam_nut", d); } catch (e) {}
    try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: "bam_nut" }, d)); } catch (e) {}
  });
}
