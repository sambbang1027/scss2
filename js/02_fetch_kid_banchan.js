// 어린이 반찬
fetch("https://dino-21.github.io/zipbanchan/json/02_kidbanchan.json")
  .then((res) => res.json())
  .then((data) => {
    const box = document.querySelector(".kid-banchan");

    box.querySelectorAll("a").forEach((a) => a.remove());

    data.forEach((item) => {
      const a = document.createElement("a");

      a.href = "sub.html"
        + "?img="      + encodeURIComponent(item.main_img)
        + "&name="     + encodeURIComponent(item.name)
        + "&desc="     + encodeURIComponent(item.description)
        + "&price="    + encodeURIComponent(item.price)
        + "&category=" + encodeURIComponent("어린이반찬");

      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <img src="${item.main_img}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>${item.description}</p>
        <h5>${item.price}원</h5>
      `;

      a.appendChild(card);
      box.appendChild(a);
    });
  })
  .catch((err) => console.error("JSON 로딩 오류:", err));
