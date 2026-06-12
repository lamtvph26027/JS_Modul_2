function upDate(previewPic) {
  console.log("Su kien mouseover da kich hoat.");
  console.log("Alt:", previewPic.alt);
  console.log("Source:", previewPic.src);

  const imageDiv = document.getElementById("image");
  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = `url("${previewPic.src}")`;
}

function unDo() {
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = 'url("")';
  imageDiv.textContent = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
}
