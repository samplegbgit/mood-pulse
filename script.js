function generate() {
  let happy = document.getElementById("happy").value || 0;
  let stress = document.getElementById("stress").value || 0;
  let energy = document.getElementById("energy").value || 0;

  document.querySelector(".happy").style.transform = `scale(${happy / 100})`;
  document.querySelector(".stress").style.transform = `scale(${stress / 100})`;
  document.querySelector(".energy").style.transform = `scale(${energy / 100})`;
}
