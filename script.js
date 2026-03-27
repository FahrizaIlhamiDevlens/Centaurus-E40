const img = document.querySelector(".image");

document.addEventListener("mousemove", (e) => {
  const x = window.innerWidth / 2;
  const y = window.innerHeight / 2;

  const rotateY = (e.clientX - x) / 20; // kiri kanan
  const rotateX = -(e.clientY - y) / 20; // atas bawah

  img.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
