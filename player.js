document.addEventListener("DOMContentLoaded", function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const embedFrame = document.getElementById("embedFrame");
  const spinner = document.getElementById("spinner");
  const errorMessage = document.getElementById("errorMessage");
  const downloadBtn = document.getElementById("downloadBtn");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const container = document.querySelector(".container");

  if (id) {
    spinner.style.display = "block";
    const embedUrl = `https://embed.doodestream.com/e/${id}`;
    embedFrame.src = embedUrl;

    // Set download link
    downloadBtn.href = `https://biolink.doodestream.com`;
    downloadBtn.setAttribute("download", `${id}.mp4`);

    embedFrame.addEventListener("load", function () {
      spinner.style.display = "none";
    });

    embedFrame.addEventListener("error", function () {
      spinner.style.display = "none";
      errorMessage.style.display = "block";
    });
  } else {
    errorMessage.innerHTML =
      '<i class="fas fa-exclamation-circle"></i><p>ID video tidak ditemukan</p>';
    errorMessage.style.display = "block";
  }

  // Fullscreen functionality
  fullscreenBtn.addEventListener("click", function () {
    if (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
    ) {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
      fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
    } else {
      if (container.requestFullscreen) {
        container.requestFullscreen();
      } else if (container.webkitRequestFullscreen) {
        container.webkitRequestFullscreen();
      } else if (container.mozRequestFullScreen) {
        container.mozRequestFullScreen();
      } else if (container.msRequestFullscreen) {
        container.msRequestFullscreen();
      }
      fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
    }
  });

  // Fullscreen change event listener
  document.addEventListener("fullscreenchange", updateFullscreenButton);
  document.addEventListener("webkitfullscreenchange", updateFullscreenButton);
  document.addEventListener("mozfullscreenchange", updateFullscreenButton);
  document.addEventListener("MSFullscreenChange", updateFullscreenButton);

  function updateFullscreenButton() {
    if (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
    ) {
      fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
    } else {
      fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
    }
  }

  // Security measures
  setInterval(function () {
    let widthDiff = window.outerWidth - window.innerWidth > 160;
    let heightDiff = window.outerHeight - window.innerHeight > 160;
    if (widthDiff || heightDiff) {
      window.location.href = "https://biolink.doodestream.com";
    }
  }, 500);

  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    alert("Klik kanan tidak diizinkan!");
  });

  document.addEventListener("keydown", function (e) {
    if (
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J")) ||
      (e.ctrlKey && e.key === "U")
    ) {
      e.preventDefault();
      alert("Aksi ini tidak diizinkan!");
      window.location.href = "https://doodestream.com";
    }
  });
});

// Click handler for title
document
  .querySelector(".video-title")
  .addEventListener("click", function () {
    window.open("https://biolink.doodestream.com", "_blank");
  });

