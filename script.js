function downloadVideo(){

  let url =
  document.getElementById("url").value;

  if(url === ""){

    alert("حط لينك الفيديو");

    return;
  }

  window.open(
    `https://snaptik.app/en?url=${encodeURIComponent(url)}`,
    "_blank"
  );

}