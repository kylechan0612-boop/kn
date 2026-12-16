let title = document.getElementById("title");
let content = document.getElementById("content");
let btn = document.getElementById("btn");
let list = document.getElementById("list");

btn.addEventListener("click", news);

function news() {
	list.innerHTML =
		list.innerHTML +
		`
    <div class="news">
      <h2>${title.value}</h2>
      <p>${content.value}</p><hr>
    </div>
  `;
}

let i = 0,
	imgArr = new Array(); //宣告使用變數 i 及 陣列 imgArr
imgArr[0] =
	"https://media.discordapp.net/attachments/1582740725148287092/1582786584971841536/bdc2ae7f4b77675e.webp?ex=6b240460&is=6b22b2e0&hm=f1a839f9abee7c4e80022674ac7cce6f8380c6c68d93446e443a567f1b9a0b8a&format=webp&width=1003&height=1024";
imgArr[1] =
	"https://media.discordapp.net/attachments/1582740725148287092/1582787452266090596/c249417c3cb1b1ec.jpg?ex=6b24052f&is=6b22b3af&hm=eec308f4df0bce1f7df0012c2c5cf2a6e2b35ef21863a365f7ecfdd88fa920d1&format=webp&width=1024&height=1024";
imgArr[2] =
	"https://media.discordapp.net/attachments/1582740725148287092/1582787995218739322/kobe.webp?ex=6b2405b0&is=6b22b430&hm=cdf0fa32bacee5dfc8736b7042dcad668e72c89a39248dda2e967850156207ca&format=webp&width=819&height=1024";

function showImg() {
	document.getElementById("ico").src = imgArr[i]; // 指定 img 的 src
	i = (i + 1) % 3; // 把 i加1 之後，除以3(因有三張圖輪播)，將餘數再放回變數 i 裡
}

function show() {
	setInterval(showImg, 2000); //每隔2秒呼叫一次showImg函數
}