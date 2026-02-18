const authorData = document.querySelector(".author-data");
const authorSocial = document.querySelector(".author-socials");
const mobileShare = document.getElementById("mobile-share-icon");
const socialShare = document.getElementById("social-share-icon");

mobileShare.addEventListener("click", () => {
  authorData.style.display = "none";
  authorSocial.style.display = "flex";
});

socialShare.addEventListener("click", () => {
  authorData.style.display = "flex";
  authorSocial.style.display = "none";
});
