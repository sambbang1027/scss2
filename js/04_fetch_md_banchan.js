// MD 추천 + 탭
document.addEventListener("DOMContentLoaded", () => {

  function createMdCard(item) {
    const a = document.createElement("a");

    a.href = "sub.html"
      + "?img="      + encodeURIComponent(item.main_img)
      + "&name="     + encodeURIComponent(item.name)
      + "&desc="     + encodeURIComponent(item.description)
      + "&price="    + encodeURIComponent(item.price)
      + "&category=" + encodeURIComponent("MD추천");

    const card = document.createElement("div");
    card.className = "md-card";
    card.innerHTML = `
      <img src="${item.main_img}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>${item.description}</p>
      <h5>${item.price}원</h5>
    `;

    a.appendChild(card);
    return a;
  }

  function renderCategory(data, category, section) {
    section
      .querySelectorAll(".md-card")
      .forEach((el) => el.parentElement.remove());

    data
      .filter((item) => item.category === category)
      .forEach((item) => section.appendChild(createMdCard(item)));
  }

  function setActive(liList, activeLi) {
    liList.forEach((li) => li.classList.remove("active"));
    activeLi.classList.add("active");
  }

  fetch("https://dino-21.github.io/zipbanchan/json/04_mdbanchan.json")
    .then((res) => res.json())
    .then((data) => {
      const mdSection = document.querySelector(".md-banchan");
      const liList = mdSection.querySelectorAll("ul li");

      const categories = [
        "bibim",
        "soup",
        "kid",
        "bokkeum",
        "muchim",
        "main",
        "jorim",
      ];

      setActive(liList, liList[0]);
      renderCategory(data, "bibim", mdSection);

      liList.forEach((li, index) => {
        li.querySelector("a").addEventListener("mouseover", (e) => {
          e.preventDefault();
          setActive(liList, li);
          renderCategory(data, categories[index], mdSection);
        });
      });
    });
});
