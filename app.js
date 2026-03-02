const sliderIds = ["blue", "white", "uv", "rg"];
const defaultPosts = [
  {
    author: "礁岩老周",
    title: "SPS 发色提升：蓝光与UV比例分享",
    content: "我把蓝光维持在75%、UV控制在35%，并配合每周稳定换水，紫骨和鸟巢发色明显更好。",
    createdAt: new Date().toISOString()
  },
  {
    author: "海缸新手阿木",
    title: "NO3 一直偏高怎么办？",
    content: "最近NO3在18ppm上下，考虑增加藻缸照明时长，请问大家有更稳的降营养盐策略吗？",
    createdAt: new Date().toISOString()
  }
];

const qrcodeEl = document.getElementById("qrcode");
const profileJsonEl = document.getElementById("profileJson");
const downloadLinkEl = document.getElementById("downloadLink");

sliderIds.forEach((id) => {
  const input = document.getElementById(id);
  const valueEl = document.getElementById(`${id}Value`);
  input.addEventListener("input", () => {
    valueEl.textContent = `${input.value}%`;
    refreshProfile();
  });
});

document.getElementById("startTime").addEventListener("change", refreshProfile);
document.getElementById("endTime").addEventListener("change", refreshProfile);
document.getElementById("generateBtn").addEventListener("click", generateQrCode);
document.getElementById("exportBtn").addEventListener("click", exportProfile);
document.getElementById("postForm").addEventListener("submit", submitPost);

function getProfile() {
  return {
    profileName: "海缸日常配置",
    channels: {
      blue: Number(document.getElementById("blue").value),
      white: Number(document.getElementById("white").value),
      uv: Number(document.getElementById("uv").value),
      redGreen: Number(document.getElementById("rg").value)
    },
    schedule: {
      start: document.getElementById("startTime").value,
      end: document.getElementById("endTime").value
    },
    exportedAt: new Date().toISOString()
  };
}

function refreshProfile() {
  const profile = getProfile();
  profileJsonEl.value = JSON.stringify(profile, null, 2);
  const blob = new Blob([profileJsonEl.value], { type: "application/json" });
  downloadLinkEl.href = URL.createObjectURL(blob);
}

function generateQrCode() {
  const profileText = profileJsonEl.value;
  qrcodeEl.innerHTML = "";
  // qrcodejs 全局 QRCode
  new QRCode(qrcodeEl, {
    text: profileText,
    width: 220,
    height: 220,
    colorDark: "#10355f",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M
  });
}

function exportProfile() {
  refreshProfile();
  downloadLinkEl.click();
}

function getPosts() {
  const raw = localStorage.getItem("reefForumPosts");
  if (!raw) {
    localStorage.setItem("reefForumPosts", JSON.stringify(defaultPosts));
    return defaultPosts;
  }
  return JSON.parse(raw);
}

function renderPosts() {
  const postList = document.getElementById("postList");
  const posts = getPosts();
  postList.innerHTML = "";

  posts
    .slice()
    .reverse()
    .forEach((post) => {
      const div = document.createElement("article");
      div.className = "post-item";

      const created = new Date(post.createdAt).toLocaleString("zh-CN", {
        hour12: false
      });

      div.innerHTML = `
        <h3>${escapeHtml(post.title)}</h3>
        <div class="meta">${escapeHtml(post.author)} · ${created}</div>
        <p>${escapeHtml(post.content)}</p>
      `;
      postList.appendChild(div);
    });
}

function submitPost(event) {
  event.preventDefault();
  const authorEl = document.getElementById("author");
  const titleEl = document.getElementById("title");
  const contentEl = document.getElementById("content");

  const posts = getPosts();
  posts.push({
    author: authorEl.value.trim(),
    title: titleEl.value.trim(),
    content: contentEl.value.trim(),
    createdAt: new Date().toISOString()
  });

  localStorage.setItem("reefForumPosts", JSON.stringify(posts));
  event.target.reset();
  renderPosts();
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

refreshProfile();
generateQrCode();
renderPosts();
