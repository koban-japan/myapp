// ===== 動作確認用のカウンター =====
// HTMLの id="countButton" のボタンと id="count" の場所を、JavaScriptから掴む
const button = document.getElementById("countButton");
const countLabel = document.getElementById("count");

let count = 0;

// 「ボタンがクリックされたら、この中身を実行する」という予約をしている
button.addEventListener("click", () => {
  count += 1;
  countLabel.textContent = count;
});
