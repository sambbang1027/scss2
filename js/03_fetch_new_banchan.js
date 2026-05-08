// 신상 반찬
async function loadNewBanchan() {
  const res = await fetch(
    "https://dino-21.github.io/zipbanchan/json/03_newbanchan.json"
  );
  const data = await res.json();

  const box = document.querySelector(".new-banchan");

  data.forEach((item) => {
    const a = document.createElement("a");

    a.href = "sub.html"
      + "?img="      + encodeURIComponent(item.main_img)
      + "&name="     + encodeURIComponent(item.name)
      + "&desc="     + encodeURIComponent(item.description)
      + "&price="    + encodeURIComponent(item.price)
      + "&category=" + encodeURIComponent("신상반찬");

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
}

loadNewBanchan();
