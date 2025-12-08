// -------------------------------------
// DATA SLIDES (gambar 100% aman CORS)
// -------------------------------------
const slides = [
  {
    title: "Apa itu Renaissance?",
    text: `Renaissance adalah masa kebangkitan seni, ilmu, dan budaya Eropa pada abad ke-14–17.
Gerakan ini menekankan humanisme, penemuan kembali filsafat klasik, dan perkembangan metode ilmiah.`,
    imgLink: "5facd355efb1a.png"
  },
  {
    title: "Humanisme",
    text: `Humanisme menekankan potensi manusia, rasionalitas, dan pengetahuan.
Tokoh penting: Petrarch, Erasmus.`,
    imgLink: "OIP.jpg"
  },
  {
    title: "Seni & Lukisan",
    text: `Seni Renaissance mengutamakan realisme, anatomi, perspektif, dan proporsi.
Contohnya Mona Lisa (Da Vinci).`,
    imgLink: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Mona_Lisa.jpg"
  },
  {
    title: "Arsitektur Renaissance",
    text: `Arsitektur Renaissance menekankan simetri, proporsi, kolom klasik, dan kubah besar.`,
    imgLink: "Periods-of-Renaissance-Architecture-Santa-Maria-del-Fiore.jpg"
  },
  {
    title: "Perkembangan Ilmu Pengetahuan",
    text: `Renaissance mendorong kemajuan astronomi, matematika, dan anatomi.
Tokoh: Copernicus, Galileo.`,
    imgLink: "OIP (1).jpg"
  }
];

// -------------------------------------
// VARIABEL
// -------------------------------------
let currentSlide = 0;
let loadedImages = [];
let loading = true;

// -------------------------------------
// PRELOAD GAMBAR
// -------------------------------------
function preload() {
  for (let s of slides) {
    loadedImages.push(loadImage(
      s.imgLink,
      () => console.log("Loaded:", s.imgLink),
      () => console.log("FAILED:", s.imgLink)
    ));
  }
}

// -------------------------------------
// SETUP
// -------------------------------------
function setup() {
  createCanvas(windowWidth, windowHeight);

  // Delay agar preload selesai
  setTimeout(() => loading = false, 1500);

  textAlign(CENTER, CENTER);
  textSize(24);
}

// -------------------------------------
// DRAW
// -------------------------------------
function draw() {
  background(20);

  if (loading) {
    fill(255);
    text("Loading...", width / 2, height / 2);
    return;
  }

  let img = loadedImages[currentSlide];

  // --- Render gambar ---
  if (img) {
    let imgW = img.width;
    let imgH = img.height;
    let scale = min(width * 0.8 / imgW, height * 0.5 / imgH);

    image(img, width/2 - (imgW * scale)/2, 80, imgW * scale, imgH * scale);
  } else {
    fill(255, 100, 100);
    text("Gambar gagal dimuat.", width / 2, height / 2);
  }

  // --- Render title ---
  fill(255);
  textSize(32);
  text(slides[currentSlide].title, width / 2, height - 240);

  // --- Render text ---
  textSize(20);
  text(slides[currentSlide].text, width / 2, height - 160);
}

// -------------------------------------
// NEXT / PREVIOUS SLIDE
// -------------------------------------
function keyPressed() {
  if (keyCode === RIGHT_ARROW) {
    currentSlide = (currentSlide + 1) % slides.length;
  }
  if (keyCode === LEFT_ARROW) {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  }
}
