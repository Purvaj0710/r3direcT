alert("Session expired. Redirecting to login...");

document.body.insertAdjacentHTML(
  "afterbegin",
  "<h2 style='color:red'>Session expired. Redirecting to login...</h2>"
);

setTimeout(() => {
  window.location.href = "https://google.com";
}, 2000);
