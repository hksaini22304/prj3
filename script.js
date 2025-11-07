var video = document.getElementById('mainVideo');
var playPauseBtn = document.getElementById('playPauseBtn');
var rewindBtn = document.getElementById('rewindBtn');
var forwardBtn = document.getElementById('forwardBtn');
var slowBtn = document.getElementById('slowBtn');
var normalBtn = document.getElementById('normalBtn');
var fastBtn = document.getElementById('fastBtn');
var muteBtn = document.getElementById('muteBtn');
var volumeSlider = document.getElementById('volumeSlider');
var fullscreenBtn = document.getElementById('fullscreenBtn');
var captionBtn = document.getElementById('captionBtn');
var languageSelect = document.getElementById('languageSelect');
var progressBar = document.getElementById('progressBar');
var progressFill = document.getElementById('progressFill');
var currentTimeEl = document.getElementById('currentTime');
var durationEl = document.getElementById('duration');
var currentStepEl = document.getElementById('currentStep');
var stepsList = document.getElementById('stepsList');
var addStepBtn = document.getElementById('addStepBtn');
var productsContainer = document.getElementById('productsContainer');
var galleryGrid = document.getElementById('galleryGrid');

var tutorialSteps = [
  {
    time: 166,
    label: '💧 Step 1: Primer Application & Skincare Prep',
    description: 'Start with hydrating skincare to create a smooth base.',
    products: [
      {
        name: 'Rhode Glazing Milk, Rhode Peptide Glazing Fluid, Inkey List Caffeine Eye Cream, Tatcha Dewy Cream',
        description: 'Creates a smooth canvas and helps makeup last longer.',
        image: 'media/skincare.png'
      }
    ]
  },
  {
    time: 185,
    label: '🎨 Step 2: Foundation & Concealer',
    description: 'Apply foundation evenly; brighten under eyes and cover blemishes.',
    products: [
      { name: 'NARS Liquid Foundation', description: 'Buildable coverage with a natural finish.', image: 'media/narsfoundation.png' },
      { name: 'Milk Makeup Future Fluid Concealer', description: 'Great for brightening and correcting.', image: 'media/milkmakeupconcealer.png' }
    ]
  },
  {
    time: 308,
    label: '✨ Step 3: Contour',
    description: 'Contour temples, cheekbones, and jawline for natural dimension.',
    products: [
      {
        name: 'Huda Beauty Tantour',
        description: 'Cream-to-powder contour that blends easily for a long-lasting soft matte finish.',
        image: 'media/contour.png'
      }
    ]
  },
  {
    time: 420,
    label: '🌸 Step 4: Blush',
    description: 'Add a soft flush to the apples of the cheeks.',
    products: [
      { name: 'Liquid Blush', description: 'Blendable formula for a natural rosy glow.', image: 'media/liquidblush.png' },
      { name: 'Haus Labs Powder Blush - Hibiscus Haze', description: 'Gives a natural, pinkish glow.', image: 'media/powderblush.png' }
    ]
  },
  {
    time: 472,
    label: '🫣 Step 5: Spot Conceal',
    description: 'Dot concealer on blemishes/dark spots for an even finish.',
    products: [
      {
        name: 'NARS Pot Concealer',
        description: 'Full-coverage, oil-free; blurs with a soft-matte, long-wear finish.',
        image: 'media/narspotconcealer.png'
      }
    ]
  },
  {
    time: 553,
    label: '💨 Step 6: Setting Powder',
    description: 'Lightly dust to lock makeup and control shine.',
    products: [
      {
        name: 'Charlotte Tilbury Airbrush Setting Powder',
        description: 'Silky, pore-blurring, soft-focus set.',
        image: 'media/powder.png'
      }
    ]
  },
  {
    time: 676,
    label: '💦 Step 7: Mid-Routine Setting Spray',
    description: 'Mist to lock layers and help everything melt together.',
    products: [
      { name: 'Charlotte Tilbury Airbrush Flawless Setting Spray', description: 'Hydrating, weightless, long-lasting set.', image: 'media/charlottesettingspray.png' },
      { name: 'MAC Fix+ Setting Spray', description: 'Refreshes, hydrates, and sets for a smooth look.', image: 'media/macsettingspray.png' }
    ]
  },
  {
    time: 752,
    label: '👁️ Step 8: Eyeshadow',
    description: 'Add color and depth to define the eyes.',
    products: [
      {
        name: 'Makeup by Mario Master Mattes Palette',
        description: 'Buttery mattes with seamless blendability.',
        image: 'media/eyeshadowpalette.png'
      },
      {
        name: 'Kylie Cosmetics Wet Shimmer Palette',
        description: 'Glassy, wet-look sparkle with minimal effort.',
        image: 'media/wetshimmerpalette.png'
      }
    ]
  },
  {
    time: 1016,
    label: ' 🖤 Step 9: Mascara',
    description: 'Coat the lashes to lengthen, define, and make the eyes look more open and lifted.',
    products: [
      {
        name: 'Maybelline Sky High Mascara',
        description: 'A lengthening mascara that lifts lashes to dramatic, sky-high height with lightweight, flexible volume.',
        image: 'media/mascara.png'
      }
    ]
  },
  {
    time: 1043,
    label: '🪄 Step 10: Brows',
    description: 'Fill sparse areas and set hairs for a defined but soft brow.',
    products: [
      { name: 'Benefit Fluff Up Brow Wax', description: 'Hair-like strokes for natural fill.', image: 'media/browwax.png' },
      { name: 'Maybelline Build A Brow', description: 'Sets brows without crunch.', image: 'media/browliner.png' }
    ]
  },
  {
    time: 1112,
    label: '👁️‍🗨️ Step 11: False Lashes',
    description: 'Instantly add dramatic volume, length, and glam to complete the eye look.',
    products: [
      { name: 'Eylure 503 False Lashes', description: 'Soft, fluttery false lashes that add light volume and a romantic, wispy finish perfect for everyday glam.', image: 'media/lashes.png' }
    ]
  },
  {
    time: 1163,
    label: '🌟 Step 12: Highlighter',
    description: 'Apply to the high points of the face to add a luminous, radiant glow.',
    products: [
      { name: 'Makeup By Mario Golden Highlighter', description: 'A radiant, champagne-gold highlighter that delivers a soft, lit-from-within glow for all skin tones.', image: 'media/highlighter.png' }
    ]
  },
  {
    time: 1030,
    label: '💋 Step 13: Lips',
    description: 'Line and fill with your preferred shade; gloss if desired.',
    products: [
      { name: 'Huda Beauty Warm Brown Lip Liner', description: 'Defines and prevents feathering.', image: 'media/hudalipliner.png' },
      { name: 'ELF Glow Reviver Lip Oil', description: 'For metallic color and shine.', image: 'media/lipoil.png' },
      { name: 'Kylie Cosmetics Nude Kiss Liquid Lipstick ', description: 'Finish with color.', image: 'media/lips.png' }
      
    ]
  }
];

var lastTriggeredStep = -1;
var currentActiveStep = null;

function init() {
  renderSteps();
  renderAllProducts();
  updateSpeedButtons();
}

playPauseBtn.addEventListener('click', togglePlayPause);

function togglePlayPause() {
  if (video.paused) {
    video.play();
    playPauseBtn.innerHTML = '<span class="play-icon">⏸</span>';
  } else {
    video.pause();
    playPauseBtn.innerHTML = '<span class="play-icon">▶</span>';
  }
}

rewindBtn.addEventListener('click', function () {
  video.currentTime = Math.max(0, video.currentTime - 10);
});

forwardBtn.addEventListener('click', function () {
  video.currentTime = Math.min(video.duration, video.currentTime + 10);
});

slowBtn.addEventListener('click', function () {
  video.playbackRate = 0.5;
  updateSpeedButtons();
});
normalBtn.addEventListener('click', function () {
  video.playbackRate = 1.0;
  updateSpeedButtons();
});
fastBtn.addEventListener('click', function () {
  video.playbackRate = 1.5;
  updateSpeedButtons();
});

function updateSpeedButtons() {
  slowBtn.classList.remove('active');
  normalBtn.classList.remove('active');
  fastBtn.classList.remove('active');
  if (video.playbackRate === 0.5) slowBtn.classList.add('active');
  else if (video.playbackRate === 1.0) normalBtn.classList.add('active');
  else if (video.playbackRate === 1.5) fastBtn.classList.add('active');
}

muteBtn.addEventListener('click', function () {
  video.muted = !video.muted;
  muteBtn.textContent = video.muted ? '🔇' : '🔊';
  volumeSlider.value = video.muted ? 0 : video.volume * 100;
});

volumeSlider.addEventListener('input', function (e) {
  var volume = e.target.value / 100;
  video.volume = volume;
  video.muted = volume === 0;
  muteBtn.textContent = video.muted ? '🔇' : '🔊';
});

fullscreenBtn.addEventListener('click', function () {
  if (video.requestFullscreen) video.requestFullscreen();
  else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
  else if (video.msRequestFullscreen) video.msRequestFullscreen();
});

captionBtn.addEventListener('click', toggleCaptions);
languageSelect.addEventListener('change', function (e) {
  changeCaptionLanguage(e.target.value);
});

function toggleCaptions() {
  var tracks = video.textTracks;
  var anyCaptionActive = false;
  for (var i = 0; i < tracks.length; i++) {
    if (tracks[i].mode === 'showing') { anyCaptionActive = true; break; }
  }
  if (anyCaptionActive) {
    for (var j = 0; j < tracks.length; j++) tracks[j].mode = 'hidden';
    captionBtn.classList.remove('active');
    languageSelect.disabled = true;
  } else {
    var selectedLang = languageSelect.value || 'en';
    languageSelect.value = selectedLang;
    changeCaptionLanguage(selectedLang);
    languageSelect.disabled = false;
  }
}

function changeCaptionLanguage(lang) {
  var tracks = video.textTracks;
  if (!lang) {
    for (var i = 0; i < tracks.length; i++) tracks[i].mode = 'hidden';
    captionBtn.classList.remove('active');
    languageSelect.disabled = true;
    return;
  }
  for (var j = 0; j < tracks.length; j++) {
    tracks[j].mode = (tracks[j].language === lang) ? 'showing' : 'hidden';
  }
  captionBtn.classList.add('active');
  languageSelect.disabled = false;
}

video.addEventListener('timeupdate', updateProgress);
function updateProgress() {
  var percentage = (video.currentTime / video.duration) * 100;
  progressFill.style.width = percentage + '%';
  currentTimeEl.textContent = formatTime(video.currentTime);
  checkStepTriggers();
}

video.addEventListener('loadedmetadata', function () {
  durationEl.textContent = formatTime(video.duration);
});

progressBar.addEventListener('click', function (e) {
  var rect = progressBar.getBoundingClientRect();
  var percentage = (e.clientX - rect.left) / rect.width;
  video.currentTime = percentage * video.duration;
});

function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  var mins = Math.floor(seconds / 60);
  var secs = Math.floor(seconds % 60);
  return mins + ':' + (secs < 10 ? '0' : '') + secs;
}

function renderSteps() {
  stepsList.innerHTML = '';
  tutorialSteps.sort(function (a, b) { return a.time - b.time; });

  tutorialSteps.forEach(function (step, i) {
    var stepEl = document.createElement('div');
    stepEl.className = 'step-item';
    stepEl.innerHTML =
      '<span class="step-time">' + formatTime(step.time) + '</span>' +
      '<span class="step-label">' + step.label + '</span>' +
      '<button class="delete-step" data-index="' + i + '">Delete</button>';

    stepEl.addEventListener('click', function (e) {
      if (!e.target.classList.contains('delete-step')) {
        // After sort, the DOM order matches the array order, so use i directly.
        video.currentTime = tutorialSteps[i].time;
        video.play();
      }
    });

    stepsList.appendChild(stepEl);
  });

  // Bind delete buttons
  stepsList.querySelectorAll('.delete-step').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var index = parseInt(e.target.dataset.index, 10);
      tutorialSteps.splice(index, 1);
      renderSteps();
      renderAllProducts();
    });
  });
}

addStepBtn.addEventListener('click', function () {
  var time = parseFloat(prompt('Enter time in seconds:', Math.floor(video.currentTime)));
  var label = prompt('Enter step label (e.g., "Step 14: Highlighter"):');
  var description = prompt('Enter step description:');

  if (time !== null && !isNaN(time) && label) {
    tutorialSteps.push({
      time: time,
      label: label,
      description: description || 'Custom step added.',
      products: []
    });
    renderSteps();
  }
});

function checkStepTriggers() {
  var currentTime = video.currentTime;

  for (var i = 0; i < tutorialSteps.length; i++) {
    var step = tutorialSteps[i];
    if (Math.abs(currentTime - step.time) < 0.5 && lastTriggeredStep !== i) {
      triggerStep(step, i);
      break; // prevent triggering multiple in the same tick
    }
  }
  updateActiveStepHighlight();
}

function triggerStep(step, index) {
  lastTriggeredStep = index;
  currentActiveStep = index;

  currentStepEl.classList.add('highlight');
  currentStepEl.innerHTML =
    '<h3>' + step.label + '</h3>' +
    '<p><strong>Timestamp:</strong> ' + formatTime(step.time) + '</p>' +
    '<p>' + step.description + '</p>';

  displayProducts(step.products);

  setTimeout(function () { currentStepEl.classList.remove('highlight'); }, 500);

  setTimeout(function () {
    if (video.currentTime < step.time - 1 || video.currentTime > step.time + 5) {
      lastTriggeredStep = -1;
    }
  }, 2000);
}

function updateActiveStepHighlight() {
  var currentTime = video.currentTime;
  var stepItems = stepsList.querySelectorAll('.step-item');

  for (var i = 0; i < stepItems.length; i++) {
    var step = tutorialSteps[i];
    var nextStep = tutorialSteps[i + 1];
    var active = nextStep ? (currentTime >= step.time && currentTime < nextStep.time) : (currentTime >= step.time);
    stepItems[i].classList.toggle('active', !!active);
  }
}

function displayProducts(products) {
  if (!products || products.length === 0) {
    productsContainer.innerHTML = '<p class="placeholder-text">No products for this step</p>';
    return;
  }

  productsContainer.innerHTML = '';

  products.forEach(function (product) {
    var productCard = document.createElement('div');
    productCard.className = 'product-card active';

    // Wrap image in a fixed-size box so your 208×200 rule centers it perfectly
    productCard.innerHTML =
      '<div class="product-image-box">' +
        '<img src="' + product.image + '" alt="' + product.name + '" class="product-image" onerror="this.src=\'https://via.placeholder.com/400x300/ffb3d9/fff?text=Product+Image\'">' +
      '</div>' +
      '<div class="product-name">' + product.name + '</div>' +
      '<div class="product-description">' + product.description + '</div>';

    productsContainer.appendChild(productCard);
  });
}

function renderAllProducts() {
  galleryGrid.innerHTML = '';

  var allProducts = [];
  tutorialSteps.forEach(function (step) {
    (step.products || []).forEach(function (p) {
      if (!allProducts.some(function (x) { return x.name === p.name; })) {
        allProducts.push(p);
      }
    });
  });

  if (allProducts.length === 0) {
    galleryGrid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; color: #999;">No products added yet. Products will appear as tutorial steps are defined.</p>';
    return;
  }

  allProducts.forEach(function (product) {
    var galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.innerHTML =
      '<img src="' + product.image + '" alt="' + product.name + '" onerror="this.src=\'https://via.placeholder.com/400x300/ffb3d9/fff?text=Product+Image\'">' +
      '<h3>' + product.name + '</h3>' +
      '<p>' + product.description + '</p>';
    galleryGrid.appendChild(galleryItem);
  });
}

document.addEventListener('keydown', function (e) {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (e.key === ' ') { e.preventDefault(); togglePlayPause(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); video.currentTime -= 5; }
  else if (e.key === 'ArrowRight') { e.preventDefault(); video.currentTime += 5; }
  else if (e.key === 'ArrowUp') { e.preventDefault(); video.volume = Math.min(1, video.volume + 0.1); volumeSlider.value = video.volume * 100; }
  else if (e.key === 'ArrowDown') { e.preventDefault(); video.volume = Math.max(0, video.volume - 0.1); volumeSlider.value = video.volume * 100; }
  else if (e.key.toLowerCase() === 'm') { video.muted = !video.muted; muteBtn.textContent = video.muted ? '🔇' : '🔊'; }
  else if (e.key.toLowerCase() === 'f') { fullscreenBtn.click(); }
});

init();
