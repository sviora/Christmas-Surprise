let isPlaying = false;

const btn = document.querySelector(".btn");
const record = document.querySelector(".record");
const toneArm = document.querySelector(".tone-arm");
const audio = document.querySelector("#local-audio");

btn.addEventListener("click", () => {
  if (!isPlaying) {
    toneArm.classList.add("play");
    // Wait 0.8s for the tone arm to move before spinning and playing
    setTimeout(() => {
      record.classList.add("spin");
      audio.play();
    }, 800);
    isPlaying = true;
  } else {
    audio.pause();
    record.classList.remove("spin");
    toneArm.classList.remove("play");
    isPlaying = false;
  }
});

// Reset the record player when the song ends
audio.addEventListener("ended", () => {
  record.classList.remove("spin");
  toneArm.classList.remove("play");
  isPlaying = false;
});
const slider = document.querySelector(".slider");
audio.volume = slider.value;
slider.addEventListener("input", () => {
  audio.volume = slider.value;
});
