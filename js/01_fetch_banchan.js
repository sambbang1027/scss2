// 알뜰반찬
fetch("https://dino-21.github.io/zipbanchan/json/01_banchan.json")
  .then((res) => res.json())
  .then((data) => {
    const box = document.querySelector(".banchan");

    data.forEach((item) => {
      const a = document.createElement("a");

      a.href = "sub.html"
        + "?img="      + encodeURIComponent(item.main_img)
        + "&name="     + encodeURIComponent(item.name)
        + "&desc="     + encodeURIComponent(item.description)
        + "&price="    + encodeURIComponent(item.price)
        + "&category=" + encodeURIComponent("알뜰반찬");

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
  });
