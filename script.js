const siteData = {
  socialLinks: [
    {
      key: "zalo",
      label: "Zalo",
      url: "https://zalo.me/",
    },
    {
      key: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@dancefitwithmye",
    },
    {
      key: "facebook",
      label: "Facebook",
      url: "#",
    },
    {
      key: "instagram",
      label: "Instagram",
      url: "#",
    },
  ],
  videos: [
    {
      title: "Dance Fit cho nguoi moi",
      description: "Slot nay dung cho video huong dan bai de theo, phu hop nguoi moi bat dau.",
      section: "Dance Fit",
      url: "https://www.tiktok.com/@dancefitwithmye",
    },
    {
      title: "Zumba nang luong cao",
      description: "Slot nay dung cho khoanh khac lop hoc soi dong, khong ghi ten phong gym.",
      section: "Zumba",
      url: "https://www.tiktok.com/@dancefitwithmye",
    },
    {
      title: "TikTok Dance trend",
      description: "Slot nay dung cho trend ngan, de follow va keo nguoi xem ve kenh TikTok.",
      section: "TikTok Dance",
      url: "https://www.tiktok.com/@dancefitwithmye",
    },
  ],
  styles: [
    {
      title: "Dance Fit",
      copy: "Danh cho nguoi muon van dong, giu dang, giam stress va thich nhung bai nhay de theo.",
    },
    {
      title: "Zumba",
      copy: "Danh cho nguoi thich am nhac soi dong, nhip nhanh va khong khi lop hoc nhieu nang luong.",
    },
    {
      title: "TikTok Dance",
      copy: "Danh cho nguoi muon hoc trend, quay video, cai thien dang nhay va bieu cam truoc camera.",
    },
    {
      title: "Nhom rieng / Workshop",
      copy: "Danh cho nhom ban, cong ty, su kien hoac cong dong nho muon co mot buoi nhay vui va ket noi.",
    },
  ],
  testimonials: [
    {
      name: "Hoc vien Dance Fit",
      quote: "Mye.Mye huong dan de theo, khong bi ap luc va lop co nang luong rat tot.",
    },
    {
      name: "Nguoi moi bat dau",
      quote: "Truoc day minh ngai nhay, nhung cach day tung buoc giup minh tu tin hon nhieu.",
    },
    {
      name: "Hoc vien TikTok Dance",
      quote: "Hoc xong minh bat nhip tot hon va biet cach len dang tu nhien truoc camera.",
    },
  ],
};

function getSocialUrl(key) {
  return siteData.socialLinks.find((link) => link.key === key)?.url || "#";
}

function applySocialLinks() {
  document.querySelectorAll("[data-social-link]").forEach((element) => {
    element.href = getSocialUrl(element.dataset.socialLink);
    element.target = "_blank";
    element.rel = "noreferrer";
  });

  const footerLinks = document.getElementById("footerLinks");
  footerLinks.innerHTML = siteData.socialLinks
    .map(
      (link) =>
        `<a href="${link.url}" target="_blank" rel="noreferrer">${link.label}</a>`
    )
    .join("");
}

function renderVideos() {
  const videoGrid = document.getElementById("videoGrid");
  videoGrid.innerHTML = siteData.videos
    .map(
      (video) => `
        <article class="video-card">
          <div class="video-frame">
            <span>${video.section}</span>
          </div>
          <div class="video-card-body">
            <span class="tag">${video.section}</span>
            <h3>${video.title}</h3>
            <p>${video.description}</p>
            <a class="video-link" href="${video.url}" target="_blank" rel="noreferrer">Xem tren TikTok</a>
          </div>
        </article>
      `
    )
    .join("");
}

function renderStyles() {
  const styleGrid = document.getElementById("styleGrid");
  styleGrid.innerHTML = siteData.styles
    .map(
      (style) => `
        <article class="style-card">
          <span class="tag">${style.title}</span>
          <h3>${style.title}</h3>
          <p>${style.copy}</p>
        </article>
      `
    )
    .join("");
}

function renderTestimonials() {
  const testimonialGrid = document.getElementById("testimonialGrid");
  testimonialGrid.innerHTML = siteData.testimonials
    .map(
      (testimonial) => `
        <article class="testimonial-card">
          <p>"${testimonial.quote}"</p>
          <h3>${testimonial.name}</h3>
        </article>
      `
    )
    .join("");
}

applySocialLinks();
renderVideos();
renderStyles();
renderTestimonials();
