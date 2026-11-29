/**
 * Grain Studio — Image Grain & Filter Tool
 * Canvas-based real-time grain effect engine with filters and presets.
 */

(function () {
  'use strict';

  // ===== DOM Elements =====
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('fileInput');
  const editor = document.getElementById('editor');
  const logoReset = document.getElementById('logoReset');
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const canvasWrapper = document.getElementById('canvasWrapper');
  const galleryResizer = document.getElementById('galleryResizer');
  const imageGallery = document.getElementById('imageGallery');

  const btnReset = document.getElementById('btnReset');
  const btnRotate = document.getElementById('btnRotate');
  const btnUndo = document.getElementById('btnUndo');
  const btnRedo = document.getElementById('btnRedo');
  const btnAutoCorrect = document.getElementById('btnAutoCorrect');
  const btnNewImage = document.getElementById('btnNewImage');
  const btnDownloadOpen = document.getElementById('btnDownloadOpen');
  const downloadModal = document.getElementById('downloadModal');
  const modalClose = document.getElementById('modalClose');
  const formatSelect = document.getElementById('formatSelect');
  const downloadQuality = document.getElementById('downloadQuality');
  const qualityGroup = document.getElementById('qualityGroup');
  const qualityVal = document.getElementById('qualityVal');
  const downloadResolution = document.getElementById('downloadResolution');
  const btnDownloadConfirm = document.getElementById('btnDownloadConfirm');
  const btnThemeToggle = document.getElementById('btnThemeToggle');

  // Crop elements
  const btnCrop = document.getElementById('btnCrop');
  const cropRatios = document.getElementById('cropRatios');
  const cropOverlay = document.getElementById('cropOverlay');
  const cropRect = cropOverlay.querySelector('.crop-rect');
  const cropActionsBar = cropOverlay.querySelector('.crop-actions');
  const cropDragHandle = cropOverlay.querySelector('.crop-drag-handle');
  const btnCropCancel = document.getElementById('btnCropCancel');
  const btnCropApply = document.getElementById('btnCropApply');

  // Grain controls
  const grainIntensity = document.getElementById('grainIntensity');
  const grainSize = document.getElementById('grainSize');
  const grainColor = document.getElementById('grainColor');
  const grainDistribution = document.getElementById('grainDistribution');
  const brilliance = document.getElementById('brilliance');
  const vibrance = document.getElementById('vibrance');
  // 효과 섹션: 필름 색 · 빛과 질감
  const highlightRolloff = document.getElementById('highlightRolloff');
  const splitTone = document.getElementById('splitTone');
  const greenTone = document.getElementById('greenTone');
  const blueTone = document.getElementById('blueTone');
  const colorDensity = document.getElementById('colorDensity');
  const filmSoftness = document.getElementById('filmSoftness');
  const bloom = document.getElementById('bloom');
  const halation = document.getElementById('halation');
  const splitToneStyleGroup = document.getElementById('splitToneStyle');
  const purpleShadow = document.getElementById('purpleShadow');
  const pinkViolet = document.getElementById('pinkViolet');
  const vivid = document.getElementById('vivid');
  const negative = document.getElementById('negative');
  // 아웃포커스
  const focusBlur = document.getElementById('focusBlur');
  const focusRange = document.getElementById('focusRange');
  const focusX = document.getElementById('focusX');
  const focusY = document.getElementById('focusY');
  const focusShapeGroup = document.getElementById('focusShape');
  const focusXGroup = document.getElementById('focusXGroup');
  const focusYGroup = document.getElementById('focusYGroup');
  const focusRangeGroup = document.getElementById('focusRangeGroup');
  const blendModeGroup = document.getElementById('blendMode');
  const grainPresetGroup = document.getElementById('grainPresets');

  // Filter controls
  const brightness = document.getElementById('brightness');
  const contrast = document.getElementById('contrast');
  const saturation = document.getElementById('saturation');
  const temperature = document.getElementById('temperature');

  // Effect controls
  const sepia = document.getElementById('sepia');
  const vignette = document.getElementById('vignette');
  const fade = document.getElementById('fade');

  // CMYK controls
  const cyan = document.getElementById('cyan');
  const magenta = document.getElementById('magenta');
  const yellow = document.getElementById('yellow');
  const key = document.getElementById('key');

  // Preset intensity control
  const presetStrength = document.getElementById('presetStrength');
  const presetStrengthControl = document.getElementById('presetStrengthControl');
  const presetStrengthVal = document.getElementById('presetStrengthVal');

  // Text overlay elements
  const textDate = document.getElementById('textDate');
  const textNote = document.getElementById('textNote');
  const dateEnable = document.getElementById('dateEnable');
  const noteEnable = document.getElementById('noteEnable');
  const datePosition = document.getElementById('datePosition');
  const dateDirection = document.getElementById('dateDirection');
  const dateStyle = document.getElementById('dateStyle');
  const notePosition = document.getElementById('notePosition');
  const noteDirection = document.getElementById('noteDirection');
  const textDateColor = document.getElementById('textDateColor');
  const textNoteStyle = document.getElementById('textNoteStyle');
  const textNoteFont = document.getElementById('textNoteFont');

  // Frame elements
  const frameEnable = document.getElementById('frameEnable');
  const frameMargin = document.getElementById('frameMargin');
  const frameStyle = document.getElementById('frameStyle');

  // Zoom controls
  const btnZoomIn = document.getElementById('btnZoomIn');
  const btnZoomOut = document.getElementById('btnZoomOut');
  const btnZoomReset = document.getElementById('btnZoomReset');

  // Value display elements
  const valueDisplays = {
    grainIntensity: document.getElementById('grainIntensityVal'),
    grainSize: document.getElementById('grainSizeVal'),
    grainColor: document.getElementById('grainColorVal'),
    grainDistribution: document.getElementById('grainDistributionVal'),
    brightness: document.getElementById('brightnessVal'),
    contrast: document.getElementById('contrastVal'),
    brilliance: document.getElementById('brillianceVal'),
    vibrance: document.getElementById('vibranceVal'),
    highlightRolloff: document.getElementById('highlightRolloffVal'),
    splitTone: document.getElementById('splitToneVal'),
    purpleShadow: document.getElementById('purpleShadowVal'),
    pinkViolet: document.getElementById('pinkVioletVal'),
    vivid: document.getElementById('vividVal'),
    negative: document.getElementById('negativeVal'),
    focusBlur: document.getElementById('focusBlurVal'),
    focusRange: document.getElementById('focusRangeVal'),
    focusX: document.getElementById('focusXVal'),
    focusY: document.getElementById('focusYVal'),
    greenTone: document.getElementById('greenToneVal'),
    blueTone: document.getElementById('blueToneVal'),
    colorDensity: document.getElementById('colorDensityVal'),
    filmSoftness: document.getElementById('filmSoftnessVal'),
    bloom: document.getElementById('bloomVal'),
    halation: document.getElementById('halationVal'),
    saturation: document.getElementById('saturationVal'),
    temperature: document.getElementById('temperatureVal'),
    sepia: document.getElementById('sepiaVal'),
    vignette: document.getElementById('vignetteVal'),
    fade: document.getElementById('fadeVal'),
    cyan: document.getElementById('cyanVal'),
    magenta: document.getElementById('magentaVal'),
    yellow: document.getElementById('yellowVal'),
    key: document.getElementById('keyVal'),
  };

  // ===== State =====
  let images = []; // Array of { id, originalImage, originalPixels, settings, ... }
  let currentIndex = -1;
  let currentBlendMode = 'overlay';
  let currentSplitToneStyle = 'teal-orange';
  let currentFocusShape = 'circle';
  let activePresetId = null;
  let presetBaseSettings = null;
  let currentTone = null; // tone values of the image being edited (set once DEFAULT_TONE exists)
  let rafId = null;
  let currentZoom = 1.0;
  let isCropping = false;
  let cropStart = null;
  let cropRectData = { x: 0, y: 0, w: 0, h: 0 };
  let currentCropRatio = 'free';
  let isDraggingRect = false;
  let dragOffset = { x: 0, y: 0 };
  let isBypassMode = false;
  const MAX_HISTORY = 10;
  const MAX_IMAGE_COUNT = 20;
  const MAX_IMAGE_SIZE = 2048;
  const DB_NAME = 'grain-room-db';
  // 2: 사진 파일을 설정과 따로 저장한다 (설정을 저장할 때마다 사진을 다시 쓰지 않도록)
  const DB_VERSION = 2;
  const IMAGE_STORE = 'images';
  const BLOB_STORE = 'imageBlobs';
  let persistTimer = null;

  // Text overlay state
  let textOverlay = {
    date: '',
    datePos: 'bottom-right',
    dateDir: 'horizontal',
    dateColor: '#ff8400',
    dateStyle: 'retro1',
    
    note: '',
    notePos: 'bottom-left',
    noteDir: 'horizontal',
    noteStyle: 'white',
    noteFont: 'Nanum Myeongjo',
    
    // Interactive state
    noteX: null, // Normalized 0-1
    noteY: null, // Normalized 0-1
    noteScale: 1.0,
    showEditorUI: false,
    dateEnable: false,
    noteEnable: false,
  };

  /**
   * Helper to get default date string based on style
   * @param {string} style 'retro1', 'retro2', 'retro3'
   * @returns {string} 
   */
  function getDefaultDateText(style) {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    if (style === 'retro3') {
      // 레트로 3 (Digital): 2025. 2. 15
      return `${year}. ${month}. ${day}`;
    } else {
      // 레트로 1, 2 (Film/Dot): '25 2 15
      const shortYear = String(year).slice(-2);
      return `'${shortYear} ${month} ${day}`;
    }
  }

  /**
   * Helper to get default date color based on style
   * @param {string} style 'retro1', 'retro2', 'retro3'
   * @returns {string} 
   */
  function getDefaultDateColor(style) {
    if (style === 'retro3') {
      return '#ffffff'; // 레트로 3: 화이트
    } else {
      return '#ff8400'; // 레트로 1, 2: 오렌지 (#ff8400)
    }
  }

  // Initialize Date Input with today's default
  textOverlay.date = getDefaultDateText('retro1');
  textOverlay.dateColor = getDefaultDateColor('retro1');
  if (textDate) {
    textDate.value = textOverlay.date;
    textDate.placeholder = textOverlay.date;
  }

  let noteInteraction = {
    type: null, // 'drag', 'resize'
    startX: 0,
    startY: 0,
    startNoteX: 0,
    startNoteY: 0,
    startScale: 1.0,
    boundingBox: null // {x, y, w, h} in canvas pixels
  };

  // Theme initialization
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
  }

  // Preload fonts for canvas rendering
  // (exact weights/styles the canvas uses: date film A = italic Digital-7, film B = bold Doto)
  const preloadFonts = [
    "italic 400 20px 'Digital-7 Mono'",
    "400 20px 'Digital-7 Mono'",
    "700 20px 'Doto'",
    "400 20px 'Gamja Flower'",
    "400 20px 'Nanum Myeongjo'",
    "400 20px 'Noto Sans KR'"
  ];
  preloadFonts.forEach(f => document.fonts.load(f).catch(() => {}));

  // Canvas text drawn before its web font arrives uses a fallback and is not redrawn
  // automatically, so redraw once whenever fonts finish loading.
  if (document.fonts && document.fonts.addEventListener) {
    document.fonts.addEventListener('loadingdone', () => {
      if (typeof scheduleApply === 'function') scheduleApply();
    });
  }

  // Ensure Note input also has a default font set early
  if (textNote) textNote.style.fontFamily = "'Nanum Myeongjo', serif";

  // Default settings for a new image
  // Film tone controls used only by presets (no sliders): split toning by
  // brightness (RGB push in shadows / highlights, midtones left alone so skin
  // shifts much less) and per-channel tone curves (lifted blacks, soft highlight
  // shoulder). All 0 = no effect.
  const TONE_KEYS = [
    'toneShadowR', 'toneShadowG', 'toneShadowB',
    'toneHighlightR', 'toneHighlightG', 'toneHighlightB',
    'toneLiftR', 'toneLiftG', 'toneLiftB',
    'toneShoulder'
  ];
  const DEFAULT_TONE = Object.fromEntries(TONE_KEYS.map((k) => [k, 0]));
  function pickTone(settings) {
    const tone = {};
    TONE_KEYS.forEach((k) => { tone[k] = Number(settings && settings[k]) || 0; });
    return tone;
  }
  function hasTone(tone) {
    return !!tone && TONE_KEYS.some((k) => tone[k] !== 0);
  }
  currentTone = { ...DEFAULT_TONE };

  // Note text filled in when the note is turned on with an empty field
  const DEFAULT_NOTE_TEXT = 'Grain Room.';

  // 밝기: 슬라이더 ±100이 예전 ±60의 효과다 (사용자: ±100까지 갈 필요가 없었다).
  // 한 칸에 더하는 밝기 = 2.55 × 0.6. 예전 값으로 저장된 사진은 불러올 때 upgradeSettings에서 한 번 바꾼다.
  const BRIGHTNESS_SCALE = 0.6;
  const BRIGHTNESS_STEP = 2.55 * BRIGHTNESS_SCALE;
  // 설정 형식 버전. 2: 밝기를 새 단위로 저장
  const SETTINGS_VERSION = 2;

  const DEFAULT_SETTINGS = {
    settingsVersion: SETTINGS_VERSION,
    // 새 사진은 그레인 없이 시작한다 (사용자 요청). 크기·블렌드 모드는 그레인을 켤 때 쓰는 기본값
    grainIntensity: 0, grainSize: 2, grainColor: 0, grainDistribution: 0, blendMode: 'overlay',
    brightness: 0, contrast: 0, saturation: 0, temperature: 0,
    brilliance: 0, vibrance: 0,
    sepia: 0, vignette: 0, fade: 0,
    highlightRolloff: 0, splitTone: 0, splitToneStyle: 'teal-orange', purpleShadow: 0, pinkViolet: 0, greenTone: 0, blueTone: 0, colorDensity: 0, vivid: 0, negative: 0,
    focusShape: 'circle', focusBlur: 0, focusRange: 40, focusX: 50, focusY: 50,
    filmSoftness: 0, bloom: 0, halation: 0,
    cyan: 0, magenta: 0, yellow: 0, key: 0,
    ...DEFAULT_TONE,
    frame: 'white',
    frameEnable: false,
    frameMargin: 'small'
  };

  // ===== Local Project Storage (IndexedDB) =====
  function openProjectDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('IndexedDB is not supported in this browser.'));
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IMAGE_STORE)) {
          db.createObjectStore(IMAGE_STORE, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(BLOB_STORE)) {
          db.createObjectStore(BLOB_STORE, { keyPath: 'id' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // storeNames에 적은 저장소들을 한 트랜잭션으로 열어 operation(store, ...)에 차례로 넘긴다.
  // operation이 함수를 돌려주면 트랜잭션이 끝난 뒤 그 함수의 결과로 끝난다 (여러 요청을 합칠 때).
  function dbRequest(mode, operation, storeNames = [IMAGE_STORE]) {
    return openProjectDB().then((db) => new Promise((resolve, reject) => {
      const transaction = db.transaction(storeNames, mode);
      const stores = storeNames.map((name) => transaction.objectStore(name));
      let result;

      try {
        result = operation(...stores);
      } catch (error) {
        db.close();
        reject(error);
        return;
      }

      transaction.oncomplete = () => {
        db.close();
        resolve(typeof result === 'function' ? result() : result && result.result);
      };
      transaction.onerror = () => {
        db.close();
        reject(transaction.error);
      };
    }));
  }

  // 같은 밀리초에 여러 장을 추가해도 순서가 겹치지 않게 항상 커지는 값을 준다
  let lastAddedAt = 0;
  function nextAddedAt() {
    lastAddedAt = Math.max(Date.now(), lastAddedAt + 1);
    return lastAddedAt;
  }

  // 저장해 둔 설정을 지금 형식으로. 새 사진(저장분 없음)은 기본값.
  function upgradeSettings(saved) {
    const settings = { ...DEFAULT_SETTINGS, ...(saved || {}) };
    if (saved && !(saved.settingsVersion >= 2)) {
      // 예전 밝기 값 → 새 단위 (예전 30 = 새 50). 효과는 그대로다.
      const toNew = (v) => Math.max(-100, Math.min(100, Math.round((Number(v) || 0) / BRIGHTNESS_SCALE)));
      settings.brightness = toNew(settings.brightness);
      if (settings.autoCorrectBase) settings.autoCorrectBase = { ...settings.autoCorrectBase, brightness: toNew(settings.autoCorrectBase.brightness) };
      if (settings.presetBaseSettings && settings.presetBaseSettings.brightness !== undefined) {
        settings.presetBaseSettings = { ...settings.presetBaseSettings, brightness: toNew(settings.presetBaseSettings.brightness) };
      }
    }
    settings.settingsVersion = SETTINGS_VERSION;
    return settings;
  }

  function getPersistedImageData(imgData) {
    return {
      id: imgData.id,
      name: imgData.name || 'grain-room-image',
      addedAt: imgData.addedAt,
      settings: JSON.parse(JSON.stringify(imgData.settings)),
      textOverlay: JSON.parse(JSON.stringify(imgData.textOverlay)),
      updatedAt: Date.now()
    };
  }

  // 설정은 매번 쓰고, 사진 파일은 아직 저장하지 않았을 때만 같은 트랜잭션에서 한 번 쓴다.
  // 원본 사진(sourceBlob)은 자르기·회전해도 바뀌지 않는다.
  function persistImage(imgData) {
    if (!imgData || !imgData.sourceBlob) return Promise.resolve();
    const writeBlob = !imgData.blobPersisted;
    const blob = imgData.sourceBlob;
    return dbRequest('readwrite', (store, blobStore) => {
      if (writeBlob) blobStore.put({ id: imgData.id, blob });
      return store.put(getPersistedImageData(imgData));
    }, [IMAGE_STORE, BLOB_STORE]).then((result) => {
      if (writeBlob) imgData.blobPersisted = true;
      return result;
    });
  }

  // 저장할 사진은 예약할 때 모아 두고 한꺼번에 저장한다.
  // 타이머를 다시 걸어도 앞서 예약한 사진이 빠지지 않고, 그사이 다른 사진으로 바꿔도 바뀐 사진이 저장된다.
  const pendingPersistImages = new Set();

  function schedulePersist(targetImages) {
    targetImages.forEach((img) => pendingPersistImages.add(img));
    clearTimeout(persistTimer);
    persistTimer = setTimeout(() => {
      // 그사이 지운 사진은 다시 저장하지 않는다
      const targets = [...pendingPersistImages].filter((img) => images.includes(img));
      pendingPersistImages.clear();
      Promise.all(targets.map(persistImage)).catch((error) => {
        console.warn('작업 내용을 로컬에 저장하지 못했습니다.', error);
      });
    }, 400);
  }

  function schedulePersistCurrentImage() {
    if (currentIndex === -1) return;
    schedulePersist([images[currentIndex]]);
  }

  function schedulePersistAllImages() {
    schedulePersist(images);
  }

  function deletePersistedImage(id) {
    return dbRequest('readwrite', (store, blobStore) => {
      blobStore.delete(id);
      return store.delete(id);
    }, [IMAGE_STORE, BLOB_STORE]);
  }

  // 설정 기록에 사진 파일을 id로 붙여 돌려준다.
  // 예전 형식(설정 기록 안에 사진이 들어 있음)은 그 사진을 그대로 쓰고, 다음 저장 때 새 저장소로 옮긴다.
  function getPersistedImages() {
    return dbRequest('readonly', (store, blobStore) => {
      const recordsRequest = store.getAll();
      const blobsRequest = blobStore.getAll();
      return () => {
        const blobs = new Map((blobsRequest.result || []).map((entry) => [entry.id, entry.blob]));
        return (recordsRequest.result || []).map((record) => {
          const inlineBlob = record.blob instanceof Blob ? record.blob : null;
          return {
            ...record,
            blob: inlineBlob || blobs.get(record.id) || null,
            blobPersisted: !inlineBlob && blobs.has(record.id)
          };
        });
      };
    }, [IMAGE_STORE, BLOB_STORE]);
  }

  function clearPersistedImages() {
    return dbRequest('readwrite', (store, blobStore) => {
      blobStore.clear();
      return store.clear();
    }, [IMAGE_STORE, BLOB_STORE]);
  }

  // Saved work by time since the last edit: up to 1 hour reopens silently,
  // 1–24 hours asks first, 24 hours or more is deleted automatically.
  const RESUME_SILENT_MS = 60 * 60 * 1000;
  const RESUME_EXPIRE_MS = 24 * 60 * 60 * 1000;

  function formatTimeAgo(ms) {
    const minutes = Math.max(1, Math.round(ms / 60000));
    if (minutes < 60) return `${minutes}분 전`;
    return `${Math.floor(minutes / 60)}시간 전`;
  }

  // Resolves true to continue the previous work, false to start fresh.
  function askResumePreviousWork(count, ageMs) {
    const modal = document.getElementById('resumeModal');
    if (!modal) return Promise.resolve(true);
    document.getElementById('resumeInfo').textContent = `사진 ${count}장 · 마지막 작업 ${formatTimeAgo(ageMs)}`;
    modal.classList.remove('hidden');
    return new Promise((resolve) => {
      const finish = (resume) => {
        modal.classList.add('hidden');
        document.removeEventListener('keydown', onKey);
        resolve(resume);
      };
      const onKey = (e) => { if (e.key === 'Escape') finish(true); }; // closing never deletes
      document.getElementById('btnResumeContinue').onclick = () => finish(true);
      document.getElementById('btnResumeNew').onclick = () => finish(false);
      document.addEventListener('keydown', onKey);
    });
  }

  // ===== Presets =====
  // ===== 프리셋 =====
  // 2차 개편(2026-11-29): 화면에 있는 조절 항목과 효과 섹션의 필름 효과(롤오프·스플릿 톤·녹색/푸른/보라/핑크 톤·
  // 비비드·네거티브·블룸·할레이션)로 다시 만들었다. 적용한 뒤 모든 값을 화면에서 그대로 고칠 수 있다.
  // 예외: Warm Mono의 세피아(숨긴 항목)는 그 룩의 핵심이라 남겼다.
  // 여기 없는 값은 기본값(0)이 되므로, 예전 프리셋이 쓰던 CMYK·세피아·필름 톤 값은 적용할 때 걷힌다.
  // 이미 편집해 둔 사진은 설정값이 따로 저장돼 있어서 이 표가 바뀌어도 결과가 바뀌지 않는다(강도 슬라이더를 다시 움직일 때만 새 값으로 섞인다).
  // 밝기는 새 단위(±100 = 예전 ±60).
  const PRESETS = {
    golden200: { // 따뜻한 일상 필름: 금빛 하이라이트, 부드러운 어깨
      grainIntensity: 28, grainSize: 1, grainColor: 15, grainDistribution: 45, blendMode: 'overlay',
      brightness: 6, contrast: 8, brilliance: 12, saturation: 0, temperature: 14, magenta: 3,
      fade: 8, vignette: 14,
      highlightRolloff: 35, splitTone: 18, splitToneStyle: 'blue-gold', vivid: 10, halation: 10,
    },
    silverStreet: { // 단단한 흑백 거리 사진
      grainIntensity: 40, grainSize: 1, grainColor: 0, grainDistribution: 20, blendMode: 'overlay',
      brightness: -3, contrast: 30, brilliance: 15, saturation: -100,
      vignette: 28, highlightRolloff: 20,
    },
    vintageWarm: { // 빛바랜 따뜻한 빈티지 (사용자 요청으로 예전 세기의 약 80%)
      grainIntensity: 22, grainSize: 2, grainColor: 30, grainDistribution: 30, blendMode: 'multiply',
      brightness: 10, contrast: -6, saturation: -28, temperature: 22,
      fade: 22, vignette: 26,
      highlightRolloff: 45, splitTone: 30, splitToneStyle: 'teal-cream', greenTone: -15, pinkViolet: 10, halation: 8,
    },
    softFade: { // 뽀얗고 매트한 파스텔
      grainIntensity: 18, grainSize: 1, grainColor: 10, grainDistribution: 60, blendMode: 'screen',
      brightness: 12, contrast: -15, brilliance: 15, saturation: -14,
      fade: 35, vignette: 6,
      highlightRolloff: 30, pinkViolet: 8, bloom: 15,
    },
    ccdPop: { // 2000년대 디카: 쨍하고 살짝 차가운 색, 번지는 빛
      grainIntensity: 10, grainSize: 1, grainColor: 30, grainDistribution: 50, blendMode: 'screen',
      brightness: 6, contrast: 18, saturation: 18, temperature: -10, magenta: 4,
      vivid: 35, blueTone: 15, bloom: 20,
    },
    tokyoVivid: { // 차갑고 선명한 도시
      grainIntensity: 22, grainSize: 1, grainColor: 20, grainDistribution: 45, blendMode: 'overlay',
      brightness: 4, contrast: 20, saturation: 12, temperature: -16,
      vignette: 15,
      splitTone: 20, splitToneStyle: 'teal-orange', blueTone: 25, vivid: 40, halation: 10,
    },
    cityPop: { // 80년대 레트로: 핑크빛 파스텔, 은은한 빛
      grainIntensity: 20, grainSize: 1, grainColor: 20, grainDistribution: 50, blendMode: 'screen',
      brightness: 10, contrast: 2, saturation: 8, temperature: 8, magenta: 10,
      fade: 18, vignette: 6,
      highlightRolloff: 25, pinkViolet: 25, bloom: 18,
    },
    hongKongNoir: { // 청록 그림자·따뜻한 빛·할레이션의 밤 (예전 세기의 약 80%)
      grainIntensity: 32, grainSize: 2, grainColor: 25, grainDistribution: 30, blendMode: 'multiply',
      brightness: -17, contrast: 22, saturation: -14, temperature: 10,
      fade: 4, vignette: 32,
      highlightRolloff: 15, splitTone: 45, splitToneStyle: 'teal-orange', greenTone: 20, halation: 35,
    },
    californiaSun: { // 햇살 가득 따뜻하고 밝게
      grainIntensity: 18, grainSize: 1, grainColor: 15, grainDistribution: 55, blendMode: 'screen',
      brightness: 14, contrast: 4, brilliance: 18, saturation: 12, temperature: 22,
      fade: 8, vignette: 6,
      highlightRolloff: 35, greenTone: -20, vivid: 10, bloom: 25, halation: 14,
    },
    forestMist: { // 차분한 숲, 안개 낀 녹색
      grainIntensity: 26, grainSize: 2, grainColor: 20, grainDistribution: 40, blendMode: 'overlay',
      brightness: 4, contrast: -10, saturation: -14, temperature: -10,
      fade: 24, vignette: 15,
      greenTone: 40, blueTone: 8, negative: 25, bloom: 14,
    },
    manhattanSoft: { // 따뜻하고 빛바랜 도시 오후
      grainIntensity: 16, grainSize: 1, grainColor: 15, grainDistribution: 55, blendMode: 'screen',
      brightness: 10, contrast: -12, saturation: -24, temperature: 4,
      fade: 26, vignette: 10,
      highlightRolloff: 40, splitTone: 25, splitToneStyle: 'teal-cream', blueTone: 10, bloom: 10,
    },
    midnightBlue: { // 남색 밤공기 (예전 세기의 약 80%)
      grainIntensity: 26, grainSize: 1, grainColor: 25, grainDistribution: 35, blendMode: 'overlay',
      brightness: -16, contrast: 16, saturation: -22, temperature: -26,
      vignette: 26,
      splitTone: 22, splitToneStyle: 'blue-gold', blueTone: -48, halation: 12,
    },
    emerald400: { // 녹색이 살아 있는 일상 필름
      grainIntensity: 26, grainSize: 1, grainColor: 22, grainDistribution: 45, blendMode: 'overlay',
      brightness: 4, contrast: 10, saturation: 4, temperature: 2, magenta: -4,
      fade: 6, vignette: 10,
      highlightRolloff: 25, greenTone: 30, vivid: 15,
    },
    rose800: { // 장미빛이 도는 거친 고감도 필름
      grainIntensity: 38, grainSize: 2, grainColor: 35, grainDistribution: 30, blendMode: 'overlay',
      brightness: 4, contrast: 4, saturation: -6, temperature: 4, magenta: 8,
      fade: 12, vignette: 14,
      highlightRolloff: 25, pinkViolet: 30, halation: 22,
    },
    lilac160: { // 빛바랜 라일락
      grainIntensity: 20, grainSize: 1, grainColor: 15, grainDistribution: 55, blendMode: 'screen',
      brightness: 8, contrast: -8, saturation: -16, temperature: -6,
      fade: 22,
      highlightRolloff: 25, purpleShadow: 45, pinkViolet: 22, bloom: 12,
    },
    warmMono: { // 세피아 흑백 인화
      grainIntensity: 40, grainSize: 2, grainColor: 0, grainDistribution: 25, blendMode: 'overlay',
      brightness: 2, contrast: 18, brilliance: 10, saturation: -100,
      sepia: 35, fade: 6, vignette: 24,
      highlightRolloff: 25,
    },
    streetPositive: { // 진하고 단단한 포지티브 필름
      grainIntensity: 28, grainSize: 1, grainColor: 15, grainDistribution: 40, blendMode: 'overlay',
      brightness: -3, contrast: 28, saturation: 10, temperature: 4,
      vignette: 26,
      highlightRolloff: 10, splitTone: 15, splitToneStyle: 'teal-orange', vivid: 30, halation: 8,
    },
    amalfiBlue: { // 지중해의 맑은 파랑
      grainIntensity: 14, grainSize: 1, grainColor: 15, grainDistribution: 55, blendMode: 'screen',
      brightness: 10, contrast: 10, brilliance: 10, saturation: 14, temperature: 8,
      vignette: 6,
      highlightRolloff: 25, blueTone: 40, vivid: 20, bloom: 10,
    },
    cross100: { // 크로스 현상: 파란 그림자, 노란 녹색 하이라이트
      grainIntensity: 28, grainSize: 1, grainColor: 25, grainDistribution: 35, blendMode: 'overlay',
      brightness: 3, contrast: 24, saturation: 10, temperature: -4, magenta: -6,
      vignette: 20,
      splitTone: 35, splitToneStyle: 'blue-gold', greenTone: -20, halation: 8,
    },
  };

  // ===== Drag & Drop =====
  dropZone.addEventListener('click', () => fileInput.click());

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.add('drag-over');
  });

  dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.remove('drag-over');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.remove('drag-over');
    const allFiles = Array.from(e.dataTransfer.files);
    const supported = ['image/png', 'image/jpeg', 'image/webp'];
    const valid = allFiles.filter(f => supported.includes(f.type));
    const invalid = allFiles.filter(f => !supported.includes(f.type));
    if (invalid.length > 0 && valid.length === 0) {
      showToast('지원되지 않는 형식입니다.\nPNG, JPG, WEBP 파일만 사용할 수 있습니다.');
      return;
    }
    if (invalid.length > 0) {
      showToast('일부 파일이 지원되지 않는 형식입니다.\n지원 형식: PNG, JPG, WEBP');
    }
    if (valid.length > 0) {
      loadImages(valid);
    }
  });

  fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) loadImages(files);
  });

  // Also allow drop on the whole page
  document.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  document.addEventListener('drop', (e) => {
    e.preventDefault();
    // Allow drop anywhere, checks validity same as above
    const allFiles = Array.from(e.dataTransfer.files);
    // Ignore if not files (e.g. text selection drag)
    if (allFiles.length === 0) return;

    const supported = ['image/png', 'image/jpeg', 'image/webp'];
    const valid = allFiles.filter(f => supported.includes(f.type));
    const invalid = allFiles.filter(f => !supported.includes(f.type));
    if (invalid.length > 0 && valid.length === 0) {
      showToast('지원되지 않는 형식입니다.\nPNG, JPG, WEBP 파일만 사용할 수 있습니다.');
      return;
    }
    if (invalid.length > 0) {
      showToast('일부 파일이 지원되지 않는 형식입니다.\n지원 형식: PNG, JPG, WEBP');
    }
    if (valid.length > 0) {
      loadImages(valid);
    }
  });

  // ===== Load Images =====
  async function loadImages(files) {
    const supported = ['image/png', 'image/jpeg', 'image/webp'];
    const validFiles = Array.from(files).filter((file) => supported.includes(file.type));
    const availableSlots = MAX_IMAGE_COUNT - images.length;

    if (availableSlots <= 0) {
      showToast(`이미지는 한 번에 최대 ${MAX_IMAGE_COUNT}장까지 편집할 수 있습니다.`);
      return;
    }

    const filesToLoad = validFiles.slice(0, availableSlots);
    if (filesToLoad.length < validFiles.length) {
      showToast(`최대 ${MAX_IMAGE_COUNT}장까지 추가할 수 있어 ${filesToLoad.length}장만 불러왔습니다.`);
    }

    const newImages = [];

    for (const file of filesToLoad) {
      const imgData = await processFile(file);
      if (imgData) newImages.push(imgData);
    }

    if (newImages.length === 0) return;

    // Add to state
    const firstNewIndex = images.length;
    images = [...images, ...newImages];

    // Show editor and mobile nav
    dropZone.classList.add('hidden');
    editor.classList.remove('hidden');
    document.getElementById('imageGallery').classList.remove('hidden');
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) mobileNav.classList.remove('hidden');

    // Update Gallery UI
    renderGallery();
    Promise.all(newImages.map(persistImage)).catch((error) => {
      console.warn('새 이미지를 로컬에 저장하지 못했습니다.', error);
    });

    // Auto-scroll to the end of the gallery
    setTimeout(() => {
      const gallery = document.getElementById('imageGallery');
      if (gallery) {
        gallery.scrollTo({ left: gallery.scrollWidth, behavior: 'smooth' });
      }
    }, 100);

    // Switch to the first newly added image if none selected, or stay on current
    if (currentIndex === -1) {
      switchImage(0);
    }
  }

  function processFile(file, persisted = {}) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          // Keep all in-memory editing buffers within the configured safe limit.
          let w = img.width;
          let h = img.height;
          if (w > MAX_IMAGE_SIZE || h > MAX_IMAGE_SIZE) {
            const scale = MAX_IMAGE_SIZE / Math.max(w, h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
          }

          // Create an offscreen canvas to extract pixels
          const offCanvas = document.createElement('canvas');
          offCanvas.width = w;
          offCanvas.height = h;
          const octx = offCanvas.getContext('2d', { willReadFrequently: true });
          octx.drawImage(img, 0, 0, w, h);
          const pixels = octx.getImageData(0, 0, w, h);

          // Use a normalized image for every subsequent operation, including reset.
          const normalizedImage = new Image();
          normalizedImage.onload = () => {
            const thumbH = 120;
            const thumbW = Math.round((w / h) * thumbH);
            const thumbCanvas = document.createElement('canvas');
            thumbCanvas.width = thumbW;
            thumbCanvas.height = thumbH;
            const tctx = thumbCanvas.getContext('2d');
            tctx.drawImage(normalizedImage, 0, 0, thumbW, thumbH);

            resolve({
              id: persisted.id || (window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random()}`),
              name: persisted.name || file.name || 'grain-room-image',
              // 처음 추가된 순서. 복원할 때 이 순서로 정렬한다 (예전 저장분은 마지막 저장 시각으로 대신)
              addedAt: persisted.addedAt ?? persisted.updatedAt ?? nextAddedAt(),
              sourceBlob: file,
              // 사진 파일이 이미 새 저장소에 있으면 다시 쓰지 않는다
              blobPersisted: persisted.blobPersisted === true,
              initialImage: normalizedImage,
              originalImage: normalizedImage,
              width: w,
              height: h,
              originalPixels: pixels,
              thumbnail: thumbCanvas.toDataURL('image/jpeg', 0.7),
              settings: upgradeSettings(persisted.settings),
              backupImage: normalizedImage,
              backupWidth: w,
              backupHeight: h,
              backupPixels: pixels,
              history: [],
              redoHistory: [],
              textOverlay: persisted.textOverlay
                ? JSON.parse(JSON.stringify(persisted.textOverlay))
                : JSON.parse(JSON.stringify(textOverlay))
            });
          };
          normalizedImage.onerror = () => resolve(null);
          normalizedImage.src = offCanvas.toDataURL();
        };
        img.onerror = () => resolve(null);
        img.src = e.target.result;
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  }

  async function restorePersistedImages() {
    try {
      const records = await getPersistedImages();
      const restoredRecords = records
        .filter((record) => record.blob instanceof Blob)
        // 마지막 저장 시각이 아니라 처음 추가된 순서로 정렬해야 새로고침해도 사진 순서가 그대로다
        .sort((a, b) => (a.addedAt ?? a.updatedAt ?? 0) - (b.addedAt ?? b.updatedAt ?? 0))
        .slice(0, MAX_IMAGE_COUNT);

      if (restoredRecords.length === 0) return;

      const lastEditedAt = Math.max(...records.map((record) => record.updatedAt || 0));
      const ageMs = Date.now() - lastEditedAt;
      if (ageMs >= RESUME_EXPIRE_MS) {
        await clearPersistedImages();
        return;
      }
      if (ageMs > RESUME_SILENT_MS) {
        const resume = await askResumePreviousWork(restoredRecords.length, ageMs);
        if (!resume) {
          await clearPersistedImages();
          return;
        }
      }

      const restoredImages = [];
      for (const record of restoredRecords) {
        const imgData = await processFile(record.blob, record);
        if (imgData) restoredImages.push(imgData);
      }
      if (restoredImages.length === 0) return;

      images = restoredImages;
      dropZone.classList.add('hidden');
      editor.classList.remove('hidden');
      imageGallery.classList.remove('hidden');
      const mobileNav = document.getElementById('mobileNav');
      if (mobileNav) mobileNav.classList.remove('hidden');
      renderGallery();
      switchImage(0);
      showToast(`${restoredImages.length}개의 저장된 이미지를\n복원했습니다.`);
    } catch (error) {
      console.warn('저장된 작업을 복원하지 못했습니다.', error);
    }
  }

  function renderGallery() {
    const gallery = document.getElementById('imageGallery');
    gallery.innerHTML = '';
    images.forEach((img, index) => {
      const item = document.createElement('div');
      item.className = 'thumb-item';
      item.innerHTML = `
        <div class="thumb-img-box ${index === currentIndex ? 'active' : ''}">
          <img src="${img.thumbnail}" alt="Image ${index + 1}">
          <button class="thumb-delete" aria-label="${index + 1}번 이미지 삭제" onclick="event.stopPropagation(); window.deleteImage(${index});">×</button>
        </div>
        <span class="thumb-id">${index + 1}</span>
      `;
      item.onclick = () => switchImage(index);
      gallery.appendChild(item);
    });

    // Add "+" button at the end
    const addBtn = document.createElement('div');
    addBtn.className = 'thumb-item thumb-add';
    addBtn.innerHTML = `
      <div class="thumb-add-inner">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <span class="thumb-add-label">추가</span>
      </div>
    `;
    addBtn.onclick = () => fileInput.click();
    gallery.appendChild(addBtn);
  }

  // 이미지 삭제 함수 (전역으로 노출)
  window.deleteImage = function(index) {
    const removedImage = images[index];
    if (!removedImage) return;

    deletePersistedImage(removedImage.id).catch((error) => {
      console.warn('삭제한 이미지를 로컬 저장소에서 정리하지 못했습니다.', error);
    });
    releaseImageResources(removedImage);

    if (images.length === 1) {
      // 마지막 이미지면 에디터 닫고 드롭존 표시
      images = [];
      currentIndex = -1;
      editor.classList.add('hidden');
      dropZone.classList.remove('hidden');
      const mobileNav = document.getElementById('mobileNav');
      if (mobileNav) mobileNav.classList.add('hidden');
      // Reset global textOverlay state to default
      textOverlay = { 
          date: '', datePos: 'bottom-right', dateDir: 'horizontal', dateColor: '#ff8400', dateStyle: 'retro1',
          note: '', notePos: 'bottom-left', noteDir: 'horizontal', noteStyle: 'white', noteFont: 'Nanum Myeongjo',
          noteX: null, noteY: null, noteScale: 1.0, showEditorUI: false, dateEnable: false, noteEnable: false
      };
      return;
    }

    images.splice(index, 1);
    
    // Adjust index
    if (currentIndex === index) {
      currentIndex = Math.min(currentIndex, images.length - 1);
      // Determine if we should maintain zoom or reset? Reset is safer on delete
    } else if (currentIndex > index) {
      currentIndex--;
    }
    
    const imgData = images[currentIndex];
    canvas.width = imgData.width;
    canvas.height = imgData.height;
    
    // Load new image settings
    loadSettingsIntoUI(imgData.settings);
    
    // Load text overlay or reset
     if (imgData.textOverlay) {
        textOverlay = JSON.parse(JSON.stringify(imgData.textOverlay));
    } else {
         textOverlay = { 
          date: '', datePos: 'bottom-right', dateDir: 'horizontal', dateColor: '#ff8400', dateStyle: 'retro1',
          note: '', notePos: 'bottom-left', noteDir: 'horizontal', noteStyle: 'white', noteFont: 'Nanum Myeongjo',
          noteX: null, noteY: null, noteScale: 1.0, showEditorUI: false, dateEnable: false, noteEnable: false
        };
    }
    
    // Refresh UI
    textDate.value = textOverlay.date || '';
    textNote.value = textOverlay.note || '';
    if (dateEnable) dateEnable.checked = textOverlay.dateEnable !== false;
    const noteEnable = document.getElementById('noteEnable');
    if (noteEnable) noteEnable.checked = textOverlay.noteEnable !== false;
    syncSidebarUI();
    
    renderGallery();
    updateZoom();
    scheduleApply();
    schedulePersistCurrentImage();
  };

  function releaseImageResources(imgData) {
    imgData.originalPixels = null;
    imgData.backupPixels = null;
    imgData.originalImage = null;
    imgData.initialImage = null;
    imgData.backupImage = null;
    imgData.thumbnail = null;
    imgData.sourceBlob = null;
    imgData.history = [];
    imgData.redoHistory = [];
  }

  function switchImage(index) {
    if (index === currentIndex) return;
    
    // Save current settings to state before switching (though they are updated live)
    if (currentIndex !== -1) {
      saveCurrentSettings();
    }

    currentIndex = index;
    const imgData = images[currentIndex];

    // Update canvas size
    canvas.width = imgData.width;
    canvas.height = imgData.height;

    // Load sliders with this image's settings
    loadSettingsIntoUI(imgData.settings);

    // Update UI highlights
    renderGallery();
    
    // 줌 초기화 (90% 스케일)
    updateZoom();

    // Load text overlay state for this image
     if (imgData.textOverlay) {
      textOverlay = JSON.parse(JSON.stringify(imgData.textOverlay));
    } else {
        // Reset text overlay if none exists
        textOverlay = {
            date: getDefaultDateText('retro1'), datePos: 'bottom-right', dateDir: 'horizontal', dateColor: getDefaultDateColor('retro1'), dateStyle: 'retro1',
            note: '', notePos: 'bottom-left', noteDir: 'horizontal', noteStyle: 'white', noteFont: 'Nanum Myeongjo',
            noteX: null, noteY: null, noteScale: 1.0, showEditorUI: false, dateEnable: false, noteEnable: false
        };
    }
    // Sync UI inputs
    textDate.value = textOverlay.date || '';
    textNote.value = textOverlay.note || '';
    if (dateEnable) dateEnable.checked = textOverlay.dateEnable !== false;
    const noteEnable = document.getElementById('noteEnable');
    if (noteEnable) noteEnable.checked = textOverlay.noteEnable !== false;
    syncSidebarUI(); 

    // Stop cropping if active
    if (isCropping) {
        isCropping = false;
        btnCrop.classList.remove('active');
        cropOverlay.classList.add('hidden');
    }

    // Preview
    scheduleApply();
  }

  function saveCurrentSettings() {
    if (currentIndex === -1) return;
    images[currentIndex].settings = {
      ...images[currentIndex].settings, // Preserve existing settings
      grainIntensity: parseInt(grainIntensity.value),
      grainSize: parseInt(grainSize.value),
      grainColor: parseInt(grainColor.value),
      grainDistribution: parseInt(grainDistribution.value),
      blendMode: currentBlendMode,
      brightness: parseInt(brightness.value),
      contrast: parseInt(contrast.value),
      saturation: parseInt(saturation.value),
      temperature: parseInt(temperature.value),
      brilliance: parseInt(brilliance.value),
      vibrance: parseInt(vibrance.value),
      sepia: parseInt(sepia.value),
      vignette: parseInt(vignette.value),
      fade: parseInt(fade.value),
      highlightRolloff: parseInt(highlightRolloff.value),
      splitTone: parseInt(splitTone.value),
      purpleShadow: parseInt(purpleShadow.value),
      pinkViolet: parseInt(pinkViolet.value),
      vivid: parseInt(vivid.value),
      negative: parseInt(negative.value),
      focusBlur: parseInt(focusBlur.value),
      focusRange: parseInt(focusRange.value),
      focusX: parseInt(focusX.value),
      focusY: parseInt(focusY.value),
      focusShape: currentFocusShape,
      greenTone: parseInt(greenTone.value),
      blueTone: parseInt(blueTone.value),
      colorDensity: parseInt(colorDensity.value),
      filmSoftness: parseInt(filmSoftness.value),
      bloom: parseInt(bloom.value),
      halation: parseInt(halation.value),
      splitToneStyle: currentSplitToneStyle,
      cyan: parseInt(cyan.value),
      magenta: parseInt(magenta.value),
      yellow: parseInt(yellow.value),
      key: parseInt(key.value),
      frame: images[currentIndex].settings.frame || 'white',
      frameEnable: images[currentIndex].settings.frameEnable === true,
      frameMargin: images[currentIndex].settings.frameMargin || 'small',
      ...currentTone,
      presetId: activePresetId,
      presetStrength: activePresetId ? Number(presetStrength.value) : null,
      presetBaseSettings: activePresetId ? { ...presetBaseSettings } : null
    };
    // Save text state too
    images[currentIndex].textOverlay = JSON.parse(JSON.stringify(textOverlay));
    schedulePersistCurrentImage();
  }

  function loadSettingsIntoUI(s, { syncPreset = true } = {}) {
    grainIntensity.value = s.grainIntensity;
    grainSize.value = s.grainSize;
    grainColor.value = s.grainColor || 0;
    grainDistribution.value = s.grainDistribution || 0;
    brightness.value = s.brightness;
    contrast.value = s.contrast;
    saturation.value = s.saturation;
    temperature.value = s.temperature;
    brilliance.value = s.brilliance || 0;
    vibrance.value = s.vibrance || 0;
    sepia.value = s.sepia;
    vignette.value = s.vignette;
    fade.value = s.fade;
    highlightRolloff.value = s.highlightRolloff || 0;
    splitTone.value = s.splitTone || 0;
    purpleShadow.value = s.purpleShadow || 0;
    pinkViolet.value = s.pinkViolet || 0;
    vivid.value = s.vivid || 0;
    negative.value = s.negative || 0;
    focusBlur.value = s.focusBlur || 0;
    focusRange.value = s.focusRange ?? 40;
    focusX.value = s.focusX ?? 50;
    focusY.value = s.focusY ?? 50;
    currentFocusShape = s.focusShape || 'circle';
    syncFocusShapeUI();
    greenTone.value = s.greenTone || 0;
    blueTone.value = s.blueTone || 0;
    colorDensity.value = s.colorDensity || 0;
    filmSoftness.value = s.filmSoftness || 0;
    bloom.value = s.bloom || 0;
    halation.value = s.halation || 0;
    currentSplitToneStyle = s.splitToneStyle || 'teal-orange';
    splitToneStyleGroup.querySelectorAll('.btn-option').forEach((b) => {
      b.classList.toggle('active', b.dataset.value === currentSplitToneStyle);
    });
    cyan.value = s.cyan || 0;
    magenta.value = s.magenta || 0;
    yellow.value = s.yellow || 0;
    key.value = s.key || 0;
    currentTone = pickTone(s);

    currentBlendMode = s.blendMode;
    blendModeGroup.querySelectorAll('.btn-option').forEach((b) => {
      b.classList.toggle('active', b.dataset.value === currentBlendMode);
    });

    sliders.forEach(updateValueDisplay);
    sliders.forEach((slider) => slider.dispatchEvent(new Event('sliderstepperchange')));
    if (syncPreset) {
      restorePresetState(s);
    }
    updateAutoCorrectButton();
    updateGrainPresetButtons();
  }

  // ===== Controls Event Listeners =====
  const sliders = [
    grainIntensity, grainSize, grainColor, grainDistribution, brightness, contrast, saturation, temperature,
    brilliance, vibrance, highlightRolloff, splitTone, purpleShadow, pinkViolet, greenTone, blueTone, colorDensity, vivid, negative, focusBlur, focusRange, focusX, focusY, filmSoftness, bloom, halation, 
    sepia, vignette, fade, cyan, magenta, yellow, key
  ];

  // Mobile range controls: keep dragging available while providing precise
  // single-step adjustments with comfortably sized arrow buttons.
  function setupSliderSteppers(targetSliders) {
    targetSliders.forEach((slider) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'slider-stepper';

      const label = slider.closest('.control-group, .preset-strength')?.querySelector('.label-text')?.textContent.trim() || '값';
      const createButton = (direction, labelText) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `slider-stepper-button slider-stepper-${direction}`;
        button.dataset.sliderId = slider.id;
        button.dataset.direction = direction;
        button.setAttribute('aria-label', `${label} ${labelText}`);
        button.setAttribute('title', `${label} ${labelText}`);
        button.innerHTML = direction === 'decrease'
          ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>'
          : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
        return button;
      };

      const decreaseButton = createButton('decrease', '줄이기');
      const increaseButton = createButton('increase', '늘리기');
      slider.parentNode.insertBefore(wrapper, slider);
      wrapper.append(decreaseButton, slider, increaseButton);

      const updateStepperState = () => {
        const value = Number(slider.value);
        decreaseButton.disabled = value <= Number(slider.min);
        increaseButton.disabled = value >= Number(slider.max);
      };

      // 화살표 한 번 = 정해진 눈금 한 칸. 그레인 크기는 슬라이더 자체 단위(1), 그 외는 data-stepper-step 또는 10.
      const stepSlider = (isDecrease) => {
        const step = Number(slider.dataset.stepperStep || (slider.id === 'grainSize' ? slider.step : 10)) || 1;
        const currentValue = Number(slider.value);
        // 눈금 위에 있으면 한 칸 이동, 눈금 사이에 있으면 그 방향의 가장 가까운 눈금으로 이동 (모든 슬라이더 공통)
        const isOnStep = Number.isInteger(currentValue / step);
        const steppedValue = isDecrease
          ? (isOnStep ? currentValue - step : Math.floor(currentValue / step) * step)
          : (isOnStep ? currentValue + step : Math.ceil(currentValue / step) * step);
        const nextValue = Math.min(Number(slider.max), Math.max(Number(slider.min), steppedValue));
        if (nextValue === Number(slider.value)) return;
        slider.value = String(nextValue);
        slider.dispatchEvent(new Event('input', { bubbles: true }));
        slider.dispatchEvent(new Event('change', { bubbles: true }));
      };

      wrapper.addEventListener('click', (event) => {
        const button = event.target.closest('.slider-stepper-button');
        if (!button || button.disabled) return;
        stepSlider(button.dataset.direction === 'decrease');
      });

      // PC: 슬라이더를 누른 뒤 Shift+화살표 키는 화살표 버튼과 같은 단위(10, 그레인 강도 5)로 움직인다.
      // Shift 없이 누르면 브라우저 기본 동작대로 1씩 움직인다.
      slider.addEventListener('keydown', (event) => {
        if (!event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
        const isDecrease = event.key === 'ArrowLeft' || event.key === 'ArrowDown';
        if (!isDecrease && event.key !== 'ArrowRight' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        stepSlider(isDecrease);
      });

      // 눈금 3개(25·50·75%). 저장 창의 품질 슬라이더(10~100)는 눈금 값이 딱 떨어지지 않아 뺀다.
      if (slider !== downloadQuality) wrapper.classList.add('has-ticks');
      // 가운데가 0인 슬라이더(−100~100)
      if (Number(slider.min) < 0 && Number(slider.max) > 0) {
        // 마우스·손가락으로 끌 때 0 근처(±3, 화면에서 약 8px)에서는 0에 붙어 잠깐 멈춘다.
        // 키보드·화살표 버튼은 원하는 값으로 정확히 가야 하므로 끌 때만.
        // 이 리스너는 아래 sliders의 input 처리보다 먼저 등록돼서, 값을 0으로 바꾼 뒤에 그림·저장이 진행된다.
        let dragging = false;
        slider.addEventListener('pointerdown', () => { dragging = true; });
        const stopDragging = () => { dragging = false; };
        window.addEventListener('pointerup', stopDragging);
        window.addEventListener('pointercancel', stopDragging);
        slider.addEventListener('input', () => {
          if (dragging && slider.value !== '0' && Math.abs(Number(slider.value)) <= 3) slider.value = '0';
        });
      }

      slider.addEventListener('input', updateStepperState);
      slider.addEventListener('sliderstepperchange', updateStepperState);
      updateStepperState();
    });
  }

  // 프리셋 강도도 같은 화살표(10단위 이동)를 쓰지만, 위 sliders 목록에는 넣지 않는다
  // (sliders의 input 이벤트는 프리셋 선택을 해제하기 때문).
  // 저장 창의 JPG 품질 슬라이더도 같은 화살표로 10단위 이동한다.
  setupSliderSteppers([...sliders, presetStrength, downloadQuality]);

  sliders.forEach((slider) => {
    slider.addEventListener('input', () => {
      snapshotBeforeSliderEdit();
      if (activePresetId) clearPresetState();
      if (Object.values(autoCorrectTargets).includes(slider)) clearAutoCorrectState();
      if (GRAIN_PRESET_SLIDERS.includes(slider)) updateGrainPresetButtons();
      updateValueDisplay(slider);
      saveCurrentSettings(); // Save live
      scheduleApply();
    });
    // 손을 떼면 한 번의 조작이 끝난다. 다음 조작 때 다시 직전 상태를 기록한다.
    slider.addEventListener('change', endSliderEdit);
  });

  // 실행 취소용 기록은 값이 바뀌기 "전" 상태여야 한다.
  // 드래그 한 번에 input이 여러 번 오므로, 조작이 시작될 때 한 번만 기록한다.
  let sliderEditSnapshotTaken = false;
  function snapshotBeforeSliderEdit() {
    if (sliderEditSnapshotTaken) return;
    saveSnapshot('light');
    sliderEditSnapshotTaken = true;
  }
  function endSliderEdit() {
    sliderEditSnapshotTaken = false;
  }
  // 드래그하다 원래 값에서 손을 떼면 change가 오지 않으므로 손을 뗄 때도 끝낸다
  window.addEventListener('pointerup', endSliderEdit);
  window.addEventListener('pointercancel', endSliderEdit);

  function updateValueDisplay(slider) {
    const display = valueDisplays[slider.id];
    if (display) display.textContent = slider.value;
  }

  function getEditorSettings() {
    return {
      grainIntensity: Number(grainIntensity.value),
      grainSize: Number(grainSize.value),
      grainColor: Number(grainColor.value),
      grainDistribution: Number(grainDistribution.value),
      blendMode: currentBlendMode,
      brightness: Number(brightness.value),
      contrast: Number(contrast.value),
      saturation: Number(saturation.value),
      temperature: Number(temperature.value),
      brilliance: Number(brilliance.value),
      vibrance: Number(vibrance.value),
      sepia: Number(sepia.value),
      vignette: Number(vignette.value),
      fade: Number(fade.value),
      highlightRolloff: Number(highlightRolloff.value),
      splitTone: Number(splitTone.value),
      purpleShadow: Number(purpleShadow.value),
      pinkViolet: Number(pinkViolet.value),
      vivid: Number(vivid.value),
      negative: Number(negative.value),
      focusBlur: Number(focusBlur.value),
      focusRange: Number(focusRange.value),
      focusX: Number(focusX.value),
      focusY: Number(focusY.value),
      focusShape: currentFocusShape,
      greenTone: Number(greenTone.value),
      blueTone: Number(blueTone.value),
      colorDensity: Number(colorDensity.value),
      filmSoftness: Number(filmSoftness.value),
      bloom: Number(bloom.value),
      halation: Number(halation.value),
      splitToneStyle: currentSplitToneStyle,
      cyan: Number(cyan.value),
      magenta: Number(magenta.value),
      yellow: Number(yellow.value),
      key: Number(key.value),
      ...currentTone,
    };
  }

  function updatePresetStrengthUI() {
    const hasPreset = Boolean(activePresetId);
    presetStrengthControl.hidden = !hasPreset;
    document.querySelectorAll('.preset-btn').forEach((button) => {
      const isActive = activePresetId
        ? button.dataset.preset === activePresetId
        : button.dataset.preset === 'none';
      button.classList.toggle('active', isActive);
    });
    if (hasPreset) {
      presetStrengthVal.textContent = presetStrength.value;
    }
    // 코드로 값을 바꾼 경우에도 화살표 활성/비활성 상태를 맞춘다
    presetStrength.dispatchEvent(new Event('sliderstepperchange'));
  }

  function clearPresetState() {
    activePresetId = null;
    presetBaseSettings = null;
    updatePresetStrengthUI();
  }

  function restorePresetState(settings) {
    const savedPresetId = settings.presetId;
    const savedBase = settings.presetBaseSettings;
    if (!savedPresetId || !PRESETS[savedPresetId] || !savedBase) {
      clearPresetState();
      return;
    }

    activePresetId = savedPresetId;
    presetBaseSettings = { ...savedBase };
    presetStrength.value = String(Math.min(100, Math.max(0, Number(settings.presetStrength) || 0)));
    updatePresetStrengthUI();
  }

  // 아웃포커스는 색감이 아니라 렌즈 효과라 프리셋이 건드리지 않는다 (프리셋을 바꾸거나 강도를 움직여도 그대로)
  const PRESET_KEEP_KEYS = ['focusShape', 'focusBlur', 'focusRange', 'focusX', 'focusY'];

  function applyPresetStrength() {
    if (!activePresetId || !presetBaseSettings) return;

    const targetSettings = { ...DEFAULT_SETTINGS, ...PRESETS[activePresetId] };
    const ratio = Number(presetStrength.value) / 100;
    const baseSettings = { ...DEFAULT_TONE, ...presetBaseSettings };
    const mixedSettings = { ...baseSettings };
    const currentSettings = getEditorSettings();
    Object.keys(baseSettings).forEach((key) => {
      if (PRESET_KEEP_KEYS.includes(key)) {
        mixedSettings[key] = currentSettings[key];
        return;
      }
      // 블렌드 모드·스플릿 톤 색 조합처럼 글자 값은 섞을 수 없어서 강도 50%를 기준으로 고른다
      if (typeof baseSettings[key] === 'string') {
        mixedSettings[key] = ratio >= 0.5 ? targetSettings[key] : baseSettings[key];
        return;
      }
      mixedSettings[key] = Math.round(baseSettings[key] + ((targetSettings[key] || 0) - baseSettings[key]) * ratio);
    });

    loadSettingsIntoUI(mixedSettings, { syncPreset: false });
    updatePresetStrengthUI();
    saveCurrentSettings();
    scheduleApply();
  }

  // Blend mode buttons
  blendModeGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-option');
    if (!btn) return;
    blendModeGroup.querySelectorAll('.btn-option').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentBlendMode = btn.dataset.value;
    clearPresetState();
    updateGrainPresetButtons();
    saveCurrentSettings();
    scheduleApply();
  });

  // ===== 그레인 감도 버튼 =====
  // 감도가 높을수록 입자가 크고 색 얼룩이 많다. 고운 쪽일수록 밝은 곳을 깨끗하게 둔다(분포↑).
  // 블렌드 모드는 바꾸지 않는다: 오버레이·멀티플라이·스크린 어느 쪽에서든 같은 값으로 쓴다.
  // 없음: 그레인을 끈다. 크기는 1이 가장 작은 값이라 0 대신 1로 둔다.
  const GRAIN_PRESETS = {
    none: { grainIntensity: 0, grainSize: 1, grainColor: 0, grainDistribution: 0 },
    '300': { grainIntensity: 28, grainSize: 1, grainColor: 18, grainDistribution: 55 },
    '600': { grainIntensity: 36, grainSize: 2, grainColor: 28, grainDistribution: 45 },
    '1200': { grainIntensity: 46, grainSize: 2, grainColor: 38, grainDistribution: 35 },
  };
  const GRAIN_PRESET_SLIDERS = [grainIntensity, grainSize, grainColor, grainDistribution];

  // 지금 그레인 값이 어떤 버튼과 정확히 같을 때만 그 버튼을 선택 표시한다 (블렌드 모드는 상관없음)
  // 강도가 0이면 다른 값과 상관없이 그레인이 꺼진 상태라 "없음"을 표시한다
  function updateGrainPresetButtons() {
    const grainOff = Number(grainIntensity.value) === 0;
    grainPresetGroup.querySelectorAll('.btn-option').forEach((b) => {
      const key = b.dataset.grainPreset;
      const preset = GRAIN_PRESETS[key];
      b.classList.toggle('active', key === 'none' ? grainOff
        : GRAIN_PRESET_SLIDERS.every((el) => Number(el.value) === preset[el.id]));
    });
  }

  grainPresetGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-option');
    if (!btn || currentIndex === -1) return;
    const preset = GRAIN_PRESETS[btn.dataset.grainPreset];
    if (!preset) return;
    saveSnapshot('light');
    // 그레인 값만 바꾼다 (블렌드 모드와 다른 설정은 그대로)
    GRAIN_PRESET_SLIDERS.forEach((el) => {
      el.value = String(preset[el.id]);
      updateValueDisplay(el);
      el.dispatchEvent(new Event('sliderstepperchange'));
    });
    // 직접 조절할 때처럼 전체 룩 프리셋 선택은 푼다
    if (activePresetId) clearPresetState();
    updateGrainPresetButtons();
    saveCurrentSettings();
    scheduleApply();
  });

  // 아웃포커스 모양: 틸트시프트는 가로 띠라 가로 위치를 쓰지 않는다.
  // 인물은 사람 모양을 그대로 따라가므로 범위·위치를 쓰지 않는다.
  function syncFocusShapeUI() {
    focusShapeGroup.querySelectorAll('.btn-option').forEach((b) => b.classList.toggle('active', b.dataset.value === currentFocusShape));
    const isPerson = currentFocusShape === 'person';
    focusXGroup.hidden = currentFocusShape !== 'circle';
    focusYGroup.hidden = isPerson;
    focusRangeGroup.hidden = isPerson;
  }
  focusShapeGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-option');
    if (!btn || btn.dataset.value === currentFocusShape) return;
    if (currentIndex !== -1) saveSnapshot('light');
    currentFocusShape = btn.dataset.value;
    syncFocusShapeUI();
    clearPresetState();
    saveCurrentSettings();
    // 인물: 지난번에 인식을 불러오지 못했으면 다시 눌렀을 때 한 번 더 시도한다
    if (currentFocusShape === 'person' && currentIndex !== -1) {
      const pixels = images[currentIndex].originalPixels;
      if (personMasks.get(pixels)?.failed) personMasks.delete(pixels);
      if (Number(focusBlur.value) > 0) ensurePersonMask(pixels);
    }
    scheduleApply();
  });

  // 아웃포커스 슬라이더(또는 옆 화살표)를 누르고 있는 동안 선명하게 남는 범위를 점선으로 보여 준다.
  // 그림이 아니라 캔버스 위에 겹친 SVG라 저장 파일에는 들어가지 않는다.
  const focusGuide = document.getElementById('focusGuide');
  const FOCUS_GUIDE_SLIDERS = [focusBlur, focusRange, focusX, focusY];
  let focusGuideActive = false;
  function updateFocusGuide() {
    // 손을 뗀 뒤에도 화살표로 바뀐 값을 점선이 사라지는 동안 반영하도록 모양은 늘 다시 그린다
    if (currentIndex === -1 || currentFocusShape === 'person') { focusGuide.classList.remove('is-visible'); return; }
    const rect = canvas.getBoundingClientRect();
    const wrapRect = canvasWrapper.getBoundingClientRect();
    const w = canvas.width, h = canvas.height;
    const k = rect.width / w; // 캔버스 픽셀 → 화면 픽셀
    // 액자가 있으면 사진이 안쪽 상자로 줄어든다 (renderImageToContext와 같은 계산)
    const pad = getFramePadding(images[currentIndex].settings || DEFAULT_SETTINGS, w, h);
    const fit = Math.min((w - pad * 2) / w, (h - pad * 2) / h);
    const pw = w * fit * k, ph = h * fit * k;
    const px = (rect.width - pw) / 2, py = (rect.height - ph) / 2;
    // applyFocusBlur에서 흐림이 시작되는 경계(edge0). 점선 안쪽은 원본 그대로 선명하다.
    const range = Number(focusRange.value) / 100;
    const cx = (Number(focusX.value) / 100) * pw, cy = (Number(focusY.value) / 100) * ph;
    let shape;
    if (currentFocusShape === 'tilt') {
      const off = (0.03 + 0.3 * range) * ph;
      shape = `<path d="M0 ${cy - off}H${pw}M0 ${cy + off}H${pw}"/>`;
    } else {
      const r = (0.05 + 0.6 * range) * (Math.hypot(pw, ph) / 2);
      shape = `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
    }
    focusGuide.style.left = `${rect.left - wrapRect.left - canvasWrapper.clientLeft}px`;
    focusGuide.style.top = `${rect.top - wrapRect.top - canvasWrapper.clientTop}px`;
    focusGuide.style.width = `${rect.width}px`;
    focusGuide.style.height = `${rect.height}px`;
    // 밝은 사진·어두운 사진 모두에서 보이도록 어두운 선 위에 흰 점선을 겹친다
    focusGuide.innerHTML = `<svg x="${px}" y="${py}" width="${pw}" height="${ph}" overflow="hidden" fill="none" stroke-dasharray="6 5">`
      + `<g stroke="rgba(0,0,0,0.55)" stroke-width="3">${shape}</g>`
      + `<g stroke="#fff" stroke-width="1.5">${shape}</g></svg>`;
    focusGuide.classList.toggle('is-visible', focusGuideActive);
  }
  document.addEventListener('pointerdown', (e) => {
    const group = e.target.closest?.('.control-group');
    if (!group || !FOCUS_GUIDE_SLIDERS.some((sl) => group.contains(sl))) return;
    if (e.target !== group.querySelector('input[type="range"]') && !e.target.closest('.slider-stepper-button')) return;
    focusGuideActive = true;
    updateFocusGuide();
  }, true);
  FOCUS_GUIDE_SLIDERS.forEach((sl) => sl.addEventListener('input', updateFocusGuide));
  const hideFocusGuide = () => {
    if (!focusGuideActive) return;
    focusGuideActive = false;
    updateFocusGuide();
  };
  window.addEventListener('pointerup', hideFocusGuide);
  window.addEventListener('pointercancel', hideFocusGuide);

  // 스플릿 톤 색 조합
  splitToneStyleGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-option');
    if (!btn || btn.dataset.value === currentSplitToneStyle) return;
    if (currentIndex !== -1) saveSnapshot('light');
    splitToneStyleGroup.querySelectorAll('.btn-option').forEach((b) => b.classList.toggle('active', b === btn));
    currentSplitToneStyle = btn.dataset.value;
    clearPresetState();
    saveCurrentSettings();
    scheduleApply();
  });

  // Presets
  document.getElementById('presets').addEventListener('click', (e) => {
    const btn = e.target.closest('.preset-btn');
    if (!btn) return;

    // "없음": 프리셋 적용 직전 설정으로 되돌리고 선택 해제.
    // 프리셋이 이미 풀려 있으면(슬라이더를 만진 뒤 등) 화면에 슬라이더가 없는 필름 톤만 걷어낸다.
    if (btn.dataset.preset === 'none') {
      if (currentIndex === -1) return;
      if (!activePresetId && !hasTone(currentTone)) return;
      saveSnapshot('light');
      clearAutoCorrectState();
      if (activePresetId && presetBaseSettings) {
        loadSettingsIntoUI({ ...DEFAULT_TONE, ...presetBaseSettings }, { syncPreset: false });
      } else {
        currentTone = { ...DEFAULT_TONE };
      }
      clearPresetState();
      saveCurrentSettings();
      scheduleApply();
      return;
    }

    const preset = PRESETS[btn.dataset.preset];
    if (!preset) return;

    saveSnapshot('light'); // Preset change is light
    clearAutoCorrectState();
    // 되돌아갈 기준(=프리셋 적용 전 상태)은 프리셋이 없을 때만 새로 잡는다.
    // 프리셋 A → B로 바꿀 때 지금 화면(A가 적용된 상태)을 기준으로 잡으면,
    // "없음"이나 강도 0%가 원본이 아닌 A로 돌아가 버린다.
    if (!activePresetId || !presetBaseSettings) {
      presetBaseSettings = getEditorSettings();
    }
    activePresetId = btn.dataset.preset;
    presetStrength.value = '100';
    applyPresetStrength();
  });

  presetStrength.addEventListener('input', () => {
    snapshotBeforeSliderEdit();
    applyPresetStrength();
  });

  presetStrength.addEventListener('change', endSliderEdit);

  // ===== 자동 보정 =====
  // 원본 픽셀을 분석해 밝기·대비·색온도 슬라이더 값을 구한다.
  // renderImageToContext의 처리 순서(밝기 더하기 → 128 기준 대비 → 색온도 R+t, B−t)를 거꾸로 풀어서 계산한다.
  const AUTO_CORRECT_STRENGTH = 0.75; // 완전 보정 목표까지 75%만 간다
  const AUTO_CORRECT_LIMIT = 60; // 슬라이더 값 상한(±)

  function computeAutoCorrection(pixels) {
    const data = pixels.data;
    const pixelCount = data.length / 4;
    const stride = Math.max(1, Math.floor(pixelCount / 250000)) * 4; // 큰 사진은 일부 픽셀만 본다
    const histogram = new Uint32Array(256);
    let samples = 0, sumR = 0, sumB = 0, sumChroma = 0, toneSamples = 0;
    for (let i = 0; i < data.length; i += stride) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const luma = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
      histogram[luma]++;
      samples++;
      // 색온도는 너무 어둡거나 하얗게 날아간 픽셀을 빼고 본다
      if (luma >= 16 && luma <= 240) {
        sumR += r;
        sumB += b;
        sumChroma += Math.max(r, g, b) - Math.min(r, g, b);
        toneSamples++;
      }
    }

    // 하위·상위 1% 밝기
    const percentile = (ratio) => {
      const target = samples * ratio;
      let count = 0;
      for (let v = 0; v < 256; v++) {
        count += histogram[v];
        if (count >= target) return v;
      }
      return 255;
    };
    const lo = percentile(0.01);
    const hi = percentile(0.99);

    // 목표 범위: 지금 범위와 완전 보정 범위(4~251)의 중간
    const s = AUTO_CORRECT_STRENGTH;
    const targetLo = lo + (4 - lo) * s;
    const targetHi = hi + (251 - hi) * s;
    const clampValue = (v) => Math.max(-AUTO_CORRECT_LIMIT, Math.min(AUTO_CORRECT_LIMIT, Math.round(v)));

    // 대비: 배율 F = 259(c+255) / (255(259−c))를 c에 대해 푼다. 밝기 차이가 거의 없는 사진은 대비를 건드리지 않는다.
    let contrastValue = 0;
    if (hi - lo >= 8) {
      const wantedFactor = (targetHi - targetLo) / (hi - lo);
      contrastValue = clampValue((66045 * (wantedFactor - 1)) / (259 + 255 * wantedFactor));
    }
    const factor = (259 * (contrastValue + 255)) / (255 * (259 - contrastValue));

    // 밝기: 범위의 가운데가 목표 범위의 가운데로 가도록 (상한에 걸려도 가운데는 맞춘다)
    const offset = ((targetLo + targetHi) / 2 - 128) / factor + 128 - (lo + hi) / 2;
    // 밝기 슬라이더는 ±100이 예전 ±60이라, 다른 값의 상한(±60) 대신 ±100까지 (보정 세기는 예전과 같다)
    const brightnessValue = Math.max(-100, Math.min(100, Math.round(offset / BRIGHTNESS_STEP)));

    // 색온도: 보정 뒤 빨강 평균과 파랑 평균이 같아지는 쪽으로 세기만큼만
    let temperatureValue = 0;
    if (toneSamples > 0) {
      const diff = factor * (sumR - sumB) / toneSamples;
      temperatureValue = clampValue((-diff / 2 / 0.8) * s);
    }

    // 휘도: 밝기·대비를 보정한 뒤에도 그림자(20% 미만)·하이라이트(85% 초과)가 많을수록 디테일을 더 살린다.
    // 그런 곳이 거의 없는 사진에도 기본으로 조금은 넣는다.
    let edgeCount = 0;
    for (let v = 0; v < 256; v++) {
      const mapped = factor * (v + brightnessValue * BRIGHTNESS_STEP - 128) + 128;
      if (mapped < 51 || mapped > 217) edgeCount += histogram[v];
    }
    const edgeRatio = samples > 0 ? edgeCount / samples : 0;
    const brillianceValue = Math.max(0, clampValue((20 + 150 * edgeRatio) * s));

    // 채도: 보정 뒤 평균 색 진하기가 옅을수록 올린다. 흑백에 가까운 사진은 건드리지 않는다.
    // (예전엔 생동감으로 올렸는데 생동감을 화면에서 빼면서 채도로 바꿨다. 채도는 이미 진한 색까지 올리므로 절반만)
    let saturationValue = 0;
    if (toneSamples > 0) {
      const meanChroma = factor * sumChroma / toneSamples;
      if (meanChroma >= 4) {
        saturationValue = Math.max(0, clampValue(Math.max(0, (64 - meanChroma) / 64) * 40 * s));
      }
    }

    return {
      brightness: brightnessValue,
      contrast: contrastValue,
      temperature: temperatureValue,
      brilliance: brillianceValue,
      saturation: saturationValue,
      // 생동감은 화면에서 뺐다. 자동 보정 때 0으로 맞추고, 취소하면 원래 값으로 돌아간다.
      vibrance: 0
    };
  }

  const autoCorrectTargets = { brightness, contrast, temperature, brilliance, saturation, vibrance };

  function setAutoCorrectSliders(values) {
    Object.keys(autoCorrectTargets).forEach((id) => {
      // 예전에 저장된 취소 기준에는 휘도·생동감·채도가 없을 수 있다. 채도는 예전 자동 보정이 바꾸지 않았으므로 지금 값을 둔다.
      autoCorrectTargets[id].value = String(values[id] ?? (id === 'saturation' ? autoCorrectTargets[id].value : 0));
      updateValueDisplay(autoCorrectTargets[id]);
      autoCorrectTargets[id].dispatchEvent(new Event('sliderstepperchange'));
    });
  }

  // 지금 사진에 자동 보정 직전 상태가 남아 있으면 버튼을 "취소"로 보여 준다
  function updateAutoCorrectButton() {
    const applied = currentIndex !== -1 && Boolean(images[currentIndex].settings?.autoCorrectBase);
    btnAutoCorrect.classList.toggle('is-applied', applied);
    btnAutoCorrect.setAttribute('aria-pressed', String(applied));
    btnAutoCorrect.querySelector('.auto-correct-label').textContent = applied ? '자동 보정 취소' : '자동 보정';
    btnAutoCorrect.title = applied
      ? '자동 보정 전 상태로 되돌리기'
      : '사진에 맞춰 밝기·대비·휘도·색온도·채도 자동 보정';
  }

  // 자동 보정이 바꾸는 값을 손으로 바꾸거나 프리셋을 고르면 "취소"할 기준이 사라진다
  function clearAutoCorrectState() {
    if (currentIndex === -1 || !images[currentIndex].settings?.autoCorrectBase) return;
    delete images[currentIndex].settings.autoCorrectBase;
    updateAutoCorrectButton();
  }

  btnAutoCorrect.addEventListener('click', () => {
    if (currentIndex === -1) return;
    const imgData = images[currentIndex];

    // 취소: 보정 직전의 슬라이더 값과 프리셋 상태로 되돌린다
    const base = imgData.settings.autoCorrectBase;
    if (base) {
      saveSnapshot('light');
      delete imgData.settings.autoCorrectBase;
      setAutoCorrectSliders(base);
      restorePresetState(base);
      saveCurrentSettings();
      updateAutoCorrectButton();
      scheduleApply();
      return;
    }

    const next = computeAutoCorrection(imgData.originalPixels);
    // 채도는 손으로 정해 둔 값을 존중한다: 낮춰 둔 사진(흑백 등)은 그대로, 그 외엔 올리기만 한다
    const currentSaturation = Number(saturation.value);
    next.saturation = currentSaturation < 0 ? currentSaturation : Math.max(currentSaturation, next.saturation);
    if (Object.keys(autoCorrectTargets).every((id) => Number(autoCorrectTargets[id].value) === next[id])) {
      showToast('더 보정할 부분이 없습니다.');
      return;
    }

    saveSnapshot('light');
    imgData.settings.autoCorrectBase = {
      ...Object.fromEntries(Object.keys(autoCorrectTargets).map((id) => [id, Number(autoCorrectTargets[id].value)])),
      presetId: activePresetId,
      presetStrength: activePresetId ? Number(presetStrength.value) : null,
      presetBaseSettings: activePresetId ? { ...presetBaseSettings } : null
    };
    setAutoCorrectSliders(next);
    // 슬라이더를 손으로 만질 때처럼 프리셋 선택은 풀고 필름 톤은 남긴다
    if (activePresetId) clearPresetState();
    saveCurrentSettings();
    updateAutoCorrectButton();
    scheduleApply();
  });

  // ===== Undo 시스템 =====
  function saveSnapshot() {
    if (currentIndex === -1) return;
    const imgData = images[currentIndex];
    if (!imgData.history) imgData.history = [];
    imgData.history.push({
      width: imgData.width,
      height: imgData.height,
      originalImage: imgData.originalImage,
      originalPixels: imgData.originalPixels,
      thumbnail: imgData.thumbnail,
      settings: JSON.parse(JSON.stringify(imgData.settings)), // Deep copy
      textOverlay: JSON.parse(JSON.stringify(textOverlay)) // Also save text state
    });
    if (imgData.history.length > MAX_HISTORY) imgData.history.shift();
    
    // Clear redo history on new action
    imgData.redoHistory = [];
  }

  function undo() {
    if (currentIndex === -1) return;
    const imgData = images[currentIndex];
    if (!imgData.history || imgData.history.length === 0) return;
    
    // Save current state to redo
    if (!imgData.redoHistory) imgData.redoHistory = [];
    imgData.redoHistory.push({
      width: imgData.width,
      height: imgData.height,
      originalImage: imgData.originalImage,
      originalPixels: imgData.originalPixels,
      thumbnail: imgData.thumbnail,
      settings: JSON.parse(JSON.stringify(imgData.settings)),
      textOverlay: JSON.parse(JSON.stringify(textOverlay))
    });

    const prev = imgData.history.pop();
    applyStateSnapshot(prev);
  }

  function redo() {
    if (currentIndex === -1) return;
    const imgData = images[currentIndex];
    if (!imgData.redoHistory || imgData.redoHistory.length === 0) return;

    // Save current to undo
    imgData.history.push({
      width: imgData.width,
      height: imgData.height,
      originalImage: imgData.originalImage,
      originalPixels: imgData.originalPixels,
      thumbnail: imgData.thumbnail,
      settings: JSON.parse(JSON.stringify(imgData.settings)),
      textOverlay: JSON.parse(JSON.stringify(textOverlay))
    });

    const next = imgData.redoHistory.pop();
    applyStateSnapshot(next);
  }

  function applyStateSnapshot(snapshot) {
    if (currentIndex === -1) return;
    const imgData = images[currentIndex];
    
    imgData.width = snapshot.width;
    imgData.height = snapshot.height;
    imgData.originalImage = snapshot.originalImage;
    imgData.originalPixels = snapshot.originalPixels;
    imgData.thumbnail = snapshot.thumbnail;
    imgData.settings = snapshot.settings;
    if (snapshot.textOverlay) {
      textOverlay = JSON.parse(JSON.stringify(snapshot.textOverlay));
      // Sync UI inputs
      textDate.value = textOverlay.date || '';
      textNote.value = textOverlay.note || '';
      if (dateEnable) dateEnable.checked = textOverlay.dateEnable !== false;
    } else {
      // If no textOverlay in snapshot, clear current
      textOverlay.date = '';
      textOverlay.note = '';
      textDate.value = '';
      textNote.value = '';
    }

    canvas.width = imgData.width;
    canvas.height = imgData.height;
    loadSettingsIntoUI(imgData.settings);
    syncSidebarUI(); // Sync buttons
    renderGallery();
    updateZoom();
    scheduleApply();
    schedulePersistCurrentImage();
  }

  btnUndo.addEventListener('click', undo);
  btnRedo.addEventListener('click', redo);

  btnRotate.addEventListener('click', () => {
    rotate90();
  });

  function rotate90() {
    if (currentIndex === -1) return;
    saveSnapshot('heavy'); // Rotation changes pixels

    const imgData = images[currentIndex];
    const oldW = imgData.width;
    const oldH = imgData.height;
    
    // 1. Create a new rotated canvas/buffer
    const rotatedCanvas = document.createElement('canvas');
    rotatedCanvas.width = oldH;
    rotatedCanvas.height = oldW;
    const rctx = rotatedCanvas.getContext('2d');
    
    // Rotate -90 degrees (Counter-Clockwise)
    rctx.translate(0, oldW);
    rctx.rotate(-Math.PI / 2);
    rctx.drawImage(imgData.originalImage, 0, 0);
    
    // 2. Update Image Data
    const newImg = new Image();
    newImg.src = rotatedCanvas.toDataURL();
    newImg.onload = () => {
      imgData.originalImage = newImg;
      imgData.width = oldH;
      imgData.height = oldW;
      
      // Update pixels
      const octx = rotatedCanvas.getContext('2d', { willReadFrequently: true });
      imgData.originalPixels = octx.getImageData(0, 0, oldH, oldW);
      
      // Update backup
      imgData.backupImage = newImg;
      imgData.backupWidth = oldH;
      imgData.backupHeight = oldW;
      imgData.backupPixels = imgData.originalPixels;

      // Update Thumbnail (re-generate)
      const thumbH = 120;
      const thumbW = Math.round((oldH / oldW) * thumbH);
      const thumbCanvas = document.createElement('canvas');
      thumbCanvas.width = thumbW;
      thumbCanvas.height = thumbH;
      const tctx = thumbCanvas.getContext('2d');
      tctx.drawImage(newImg, 0, 0, thumbW, thumbH);
      imgData.thumbnail = thumbCanvas.toDataURL('image/jpeg', 0.7);

      canvas.width = oldH;
      canvas.height = oldW;
      
      renderGallery();
      updateZoom();
      scheduleApply();
      schedulePersistCurrentImage();
      showToast('이미지가 반시계 방향으로 90도 회전되었습니다.');
    };
  }

  function clampNotePosition(value) {
    return Math.max(0, Math.min(1, value));
  }

  function ensureManualNotePosition() {
    if (textOverlay.noteX !== null && textOverlay.noteY !== null) return;

    const box = noteInteraction.boundingBox;
    if (box) {
      textOverlay.noteX = clampNotePosition((box.x + box.w / 2) / canvas.width);
      textOverlay.noteY = clampNotePosition((box.y + box.h / 2) / canvas.height);
      return;
    }

    textOverlay.noteX = 0.5;
    textOverlay.noteY = 0.5;
  }

  function moveSelectedNoteWithKeyboard(e) {
    const movement = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1]
    };
    const direction = movement[e.key];

    if (!direction ||
        document.activeElement !== canvas ||
        !textOverlay.showEditorUI ||
        !textOverlay.note ||
        textOverlay.noteEnable === false ||
        e.altKey || e.ctrlKey || e.metaKey) {
      return false;
    }

    // Arrow keys move by 0.5% of the canvas; Shift increases the movement to 2%.
    const step = e.shiftKey ? 0.02 : 0.005;
    saveSnapshot('light');
    ensureManualNotePosition();
    textOverlay.noteX = clampNotePosition(textOverlay.noteX + direction[0] * step);
    textOverlay.noteY = clampNotePosition(textOverlay.noteY + direction[1] * step);
    saveCurrentSettings();
    scheduleApply();
    return true;
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      if (e.shiftKey) redo();
      else undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
      e.preventDefault();
      redo();
      return;
    }

    if (moveSelectedNoteWithKeyboard(e)) {
      e.preventDefault();
      return;
    }

    // Delete Note/Date with Delete/Backspace key
    if (e.key === 'Delete' || e.key === 'Backspace') {
      // Only if not typing in an input
      if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        if (textOverlay.showEditorUI && textOverlay.note) {
          saveSnapshot('light'); // Text removal is light
          textOverlay.note = '';
          textOverlay.showEditorUI = false;
          textNote.value = '';
          saveCurrentSettings();
          scheduleApply();
          showToast('노트가 삭제되었습니다.');
        } else if (textOverlay.date) {
            // If date is targetable (for now just general delete if no note UI)
            // Maybe just note for now as it has UI. 
        }
      }
    }
  });

  // 로고 클릭 - 모든 이미지와 편집 상태를 초기화하고 첫 화면으로 복귀
  function resetToStart() {
    images.forEach((img) => {
      deletePersistedImage(img.id).catch((error) => {
        console.warn('삭제한 이미지를 로컬 저장소에서 정리하지 못했습니다.', error);
      });
      releaseImageResources(img);
    });

    images = [];
    currentIndex = -1;
    editor.classList.add('hidden');
    dropZone.classList.remove('hidden');
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) mobileNav.classList.add('hidden');
    fileInput.value = '';

    textOverlay = {
      date: '', datePos: 'bottom-right', dateDir: 'horizontal', dateColor: '#ff8400', dateStyle: 'retro1',
      note: '', notePos: 'bottom-left', noteDir: 'horizontal', noteStyle: 'white', noteFont: 'Nanum Myeongjo',
      noteX: null, noteY: null, noteScale: 1.0, showEditorUI: false, dateEnable: false, noteEnable: false
    };
  }

  if (logoReset) {
    logoReset.addEventListener('click', resetToStart);
    logoReset.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        resetToStart();
      }
    });
  }

  // 초기화 버튼 - 원본으로 완전 리셋 (자르기 포함)
  btnReset.addEventListener('click', () => {
    if (currentIndex === -1) return;
    
    // Undo를 위해 현재 상태 저장
    saveSnapshot('heavy');

    const imgData = images[currentIndex];

    // 원본 백업에서 복원 (initialImage가 있으면 그것을 사용하여 완전 초기화)
    if (imgData.initialImage) {
      imgData.originalImage = imgData.initialImage;
      imgData.width = imgData.initialImage.width;
      imgData.height = imgData.initialImage.height;
      
      // 픽셀 데이터 재생성
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = imgData.width;
      tempCanvas.height = imgData.height;
      const tctx = tempCanvas.getContext('2d');
      tctx.drawImage(imgData.initialImage, 0, 0);
      imgData.originalPixels = tctx.getImageData(0, 0, imgData.width, imgData.height);
      
      // 백업본도 초기화 상태로 동기화
      imgData.backupImage = imgData.initialImage;
      imgData.backupWidth = imgData.width;
      imgData.backupHeight = imgData.height;
      imgData.backupPixels = imgData.originalPixels;
    } else {
      // Fallback
      imgData.originalImage = imgData.backupImage;
      imgData.originalPixels = imgData.backupPixels;
      imgData.width = imgData.backupWidth;
      imgData.height = imgData.backupHeight;
    }
    
    // 완전 초기화 (그레인 0 포함)
    imgData.settings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    imgData.settings.grainIntensity = 0; 
    
    // 텍스트 오버레이 초기화
    textOverlay.date = '';
    textOverlay.note = '';
    textOverlay.noteX = null;
    textOverlay.noteY = null;
    textOverlay.noteScale = 1.0;
    textOverlay.showEditorUI = false;
    textOverlay.dateEnable = false;
    textOverlay.noteEnable = false;
    
    textDate.value = '';
    textNote.value = '';

    // 썸네일 재생성
    const thumbH = 120;
    const thumbW = Math.round((imgData.width / imgData.height) * thumbH);
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = thumbW;
    thumbCanvas.height = thumbH;
    const tctx = thumbCanvas.getContext('2d');
    tctx.drawImage(imgData.backupImage, 0, 0, thumbW, thumbH);
    imgData.thumbnail = thumbCanvas.toDataURL('image/jpeg', 0.7);

    canvas.width = imgData.width;
    canvas.height = imgData.height;
    
    loadSettingsIntoUI(imgData.settings);
    syncSidebarUI();
    currentZoom = 1.0;
    updateZoom();
    renderGallery();
    scheduleApply();
    schedulePersistCurrentImage();
    
    showToast('이미지와 모든 효과가 초기화되었습니다.');
  });


  // Frame Texture Cache
  let frameTextures = {
    paper: null,
    paperImg: null
  };

  function loadFrameAssets() {
    const paperImg = new Image();
    paperImg.src = './paper_texture.png'; 
    paperImg.onload = () => {
      frameTextures.paper = ctx.createPattern(paperImg, 'repeat');
      frameTextures.paperImg = paperImg;
    };
  }
  loadFrameAssets();

  dateEnable.addEventListener('change', () => {
    saveSnapshot('light');
    textOverlay.dateEnable = dateEnable.checked;
    
    // If enabled and empty, populate with default date
    if (dateEnable.checked && !textDate.value) {
        const defaultText = getDefaultDateText(textOverlay.dateStyle);
        textDate.value = defaultText;
        updateGlobalDateSetting('date', defaultText);
    }
    
    saveCurrentSettings();
    scheduleApply();
  });

  frameEnable.addEventListener('change', () => {
    if (currentIndex === -1) return;
    saveSnapshot('light');
    images[currentIndex].settings.frameEnable = frameEnable.checked;
    saveCurrentSettings();
    scheduleApply();
  });

  noteEnable.addEventListener('change', () => {
    saveSnapshot('light');
    textOverlay.noteEnable = noteEnable.checked;

    // If enabled and empty, start with the brand signature (kept at its preset position)
    if (noteEnable.checked && !textNote.value) {
      textNote.value = DEFAULT_NOTE_TEXT;
      textOverlay.note = DEFAULT_NOTE_TEXT;
    }

    saveCurrentSettings();
    scheduleApply();
  });

  frameStyle.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      saveSnapshot('light');
      const val = btn.dataset.value;
      images[currentIndex].settings.frame = val;
      
      frameStyle.querySelectorAll('.btn-option').forEach(b => b.classList.toggle('active', b === btn));
      saveCurrentSettings();
      scheduleApply();
    });
  });

  frameMargin.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentIndex === -1) return;
      saveSnapshot('light');
      images[currentIndex].settings.frameMargin = btn.dataset.margin;
      frameMargin.querySelectorAll('.btn-option').forEach(b => b.classList.toggle('active', b === btn));
      saveCurrentSettings();
      scheduleApply();
    });
  });

  // ===== UI Specific Listeners =====
  
  // Theme toggle
  btnThemeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  // Collapsible sections
  document.querySelectorAll('.section-title').forEach(title => {
    title.addEventListener('click', () => {
      const section = title.closest('.control-section');
      section.classList.toggle('collapsed');
    });
  });

  // 그레인 섹션만 펼쳐두고 나머지는 기본 접힘
  const allSections = document.querySelectorAll('.control-section');
  allSections.forEach((section, index) => {
    if (index > 0) section.classList.add('collapsed');
  });



  // Zoom controls
  // Zoom controls (Smart 10% Stepping)
  btnZoomIn.addEventListener('click', () => {
    let currentVal = Math.round(currentZoom * 100);
    let nextVal = Math.floor(currentVal / 10) * 10 + 10;
    currentZoom = Math.min(5.0, nextVal / 100); // Max 500% to match input max
    updateZoom();
  });

  btnZoomOut.addEventListener('click', () => {
    let currentVal = Math.round(currentZoom * 100);
    // Snap to lower 10 multiple
    // If 94 -> 90. If 100 -> 90.
    let nextVal = Math.ceil(currentVal / 10) * 10 - 10;
    currentZoom = Math.max(0.1, nextVal / 100); // Min 10% to match input min
    updateZoom();
  });

  btnZoomReset.addEventListener('click', () => {
    if (btnZoomReset.querySelector('input')) return; // Already editing

    const currentVal = Math.round(currentZoom * 100);
    btnZoomReset.textContent = '';
    
    const input = document.createElement('input');
    input.type = 'number';
    input.value = currentVal;
    
    // Inline styles for the input
    input.style.width = '36px';
    input.style.background = 'transparent';
    input.style.border = 'none';
    input.style.color = 'inherit';
    input.style.fontFamily = 'inherit';
    input.style.fontSize = 'inherit';
    input.style.fontWeight = '500';
    input.style.textAlign = 'center';
    input.style.outline = 'none';
    // Remove spinner
    // standard css handles this usually, or we add class? 
    // minimal style is fine.
    
    const finish = () => {
      let val = parseInt(input.value);
      if (isNaN(val)) val = currentVal;
      val = Math.max(10, Math.min(500, val)); // Clamp 10-500%
      currentZoom = val / 100;
      updateZoom();
    };

    input.addEventListener('blur', finish);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        input.blur(); 
      }
      e.stopPropagation(); // Prevent potentially triggering other keys
    });
    
    // Stop propagation of click on input to prevent immediate close or issues
    input.addEventListener('click', (e) => e.stopPropagation());

    btnZoomReset.appendChild(input);
    input.focus();
    input.select();
  });

  function updateZoom() {
    canvas.style.transform = `scale(${currentZoom})`;
    btnZoomReset.textContent = `${Math.round(currentZoom * 100)}%`;
  }

  // Crop logic
  btnCrop.addEventListener('click', () => {
    if (currentIndex === -1) return;
    isCropping = true;
    placeCropRatios();
    cropOverlay.classList.remove('hidden');
    cropRatios.classList.remove('hidden');
    btnCrop.classList.add('active');
    resetCropActionsPosition();
    setDefaultCropRect();
  });

  // 모바일에서는 비율 선택을 자르기 오버레이 안(캔버스 위)에 띄우고, PC에서는 툴바에 둔다.
  // 오버레이의 자식으로 두어야 iOS Safari에서도 어두운 덮개 위에 확실히 보인다.
  const cropRatiosHome = { parent: cropRatios.parentNode, next: cropRatios.nextSibling };
  const mobileCropQuery = window.matchMedia('(max-width: 768px)');
  function placeCropRatios() {
    if (mobileCropQuery.matches) {
      if (cropRatios.parentNode !== cropOverlay) cropOverlay.appendChild(cropRatios);
    } else if (cropRatios.parentNode !== cropRatiosHome.parent) {
      cropRatiosHome.parent.insertBefore(cropRatios, cropRatiosHome.next);
    }
  }

  function resetCropRect() {
    cropRectData = { x: 0, y: 0, w: 0, h: 0 };
    updateCropRectUI();
  }

  // 오버레이 기준 이미지 영역
  function getCropImageBounds() {
    const o = cropOverlay.getBoundingClientRect();
    const c = canvas.getBoundingClientRect();
    return { minX: c.left - o.left, minY: c.top - o.top, maxX: c.right - o.left, maxY: c.bottom - o.top };
  }

  // 자르기 시작/비율 변경 시 이미지 가운데에 기본 선택 영역(이미지의 70%)을 보여준다
  function setDefaultCropRect() {
    const b = getCropImageBounds();
    const overlayTop = cropOverlay.getBoundingClientRect().top;
    let top = b.minY;
    let bottom = b.maxY;
    // 캔버스 위에 떠 있는 비율 선택 막대와 취소/적용 막대에 모서리가 가리지 않도록 그 사이에 배치
    if (cropRatios.parentNode === cropOverlay) {
      const ratiosBottom = cropRatios.getBoundingClientRect().bottom - overlayTop + 10;
      if (bottom - ratiosBottom > 80) top = Math.max(top, ratiosBottom);
    }
    const actionsTop = cropActionsBar.getBoundingClientRect().top - overlayTop - 10;
    if (actionsTop - top > 80) bottom = Math.min(bottom, actionsTop);
    const availW = b.maxX - b.minX;
    const availH = bottom - top;
    const DEFAULT_CROP_SCALE = 0.7;
    let w = availW * DEFAULT_CROP_SCALE;
    let h = availH * DEFAULT_CROP_SCALE;
    if (currentCropRatio === '1:1' || currentCropRatio === 'circle') {
      w = h = Math.min(availW, availH) * DEFAULT_CROP_SCALE;
    } else if (currentCropRatio === '16:9') {
      w = Math.min(availW, availH * 16 / 9) * DEFAULT_CROP_SCALE;
      h = w * 9 / 16;
    }
    cropRectData = { x: b.minX + (availW - w) / 2, y: top + (availH - h) / 2, w, h };
    updateCropRectUI();
  }

  function updateCropRectUI() {
    cropRect.style.left = `${cropRectData.x}px`;
    cropRect.style.top = `${cropRectData.y}px`;
    cropRect.style.width = `${cropRectData.w}px`;
    cropRect.style.height = `${cropRectData.h}px`;
    cropRect.classList.toggle('circle', currentCropRatio === 'circle');
    cropRect.classList.toggle('visible', cropRectData.w > 0 && cropRectData.h > 0);
  }

  cropRatios.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-option');
    if (!btn) return;
    cropRatios.querySelectorAll('.btn-option').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCropRatio = btn.dataset.ratio;
    setDefaultCropRect();
  });

  btnCropCancel.addEventListener('click', () => {
    stopCropping();
  });

  // 적용/취소 버튼 클릭 시 overlay의 mousedown이 발동되지 않도록 차단
  cropActionsBar.addEventListener('mousedown', (e) => {
    e.stopPropagation();
  });
  cropActionsBar.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
  });
  // 오버레이 안에 떠 있는 비율 선택 막대를 눌러도 새 영역 선택이 시작되지 않도록 차단
  cropRatios.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
  });

  // 취소/적용 바를 오버레이 안에서 자유롭게 이동
  function resetCropActionsPosition() {
    cropActionsBar.style.left = '';
    cropActionsBar.style.top = '';
    cropActionsBar.style.right = '';
    cropActionsBar.style.bottom = '';
    cropActionsBar.style.transform = '';
  }

  let cropActionsDrag = null;

  function startCropActionsDrag(e) {
    e.stopPropagation();
    e.preventDefault();
    const clientX = e.clientX || e.touches[0].clientX;
    const clientY = e.clientY || e.touches[0].clientY;
    const overlayRect = cropOverlay.getBoundingClientRect();
    const barRect = cropActionsBar.getBoundingClientRect();

    cropActionsDrag = {
      offsetX: clientX - barRect.left,
      offsetY: clientY - barRect.top,
      overlayRect
    };

    cropActionsBar.style.left = `${barRect.left - overlayRect.left}px`;
    cropActionsBar.style.top = `${barRect.top - overlayRect.top}px`;
    cropActionsBar.style.right = 'auto';
    cropActionsBar.style.bottom = 'auto';
    cropActionsBar.style.transform = 'none';
    cropActionsBar.classList.add('dragging');
  }

  function moveCropActionsDrag(e) {
    if (!cropActionsDrag) return;
    e.preventDefault();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    const { offsetX, offsetY, overlayRect } = cropActionsDrag;
    const barRect = cropActionsBar.getBoundingClientRect();

    let newLeft = clientX - overlayRect.left - offsetX;
    let newTop = clientY - overlayRect.top - offsetY;
    newLeft = Math.max(0, Math.min(newLeft, overlayRect.width - barRect.width));
    newTop = Math.max(0, Math.min(newTop, overlayRect.height - barRect.height));

    cropActionsBar.style.left = `${newLeft}px`;
    cropActionsBar.style.top = `${newTop}px`;
  }

  function endCropActionsDrag() {
    cropActionsDrag = null;
    cropActionsBar.classList.remove('dragging');
  }

  cropDragHandle.addEventListener('mousedown', startCropActionsDrag);
  window.addEventListener('mousemove', moveCropActionsDrag);
  window.addEventListener('mouseup', endCropActionsDrag);

  cropDragHandle.addEventListener('touchstart', startCropActionsDrag, { passive: false });
  window.addEventListener('touchmove', moveCropActionsDrag, { passive: false });
  window.addEventListener('touchend', endCropActionsDrag);
  window.addEventListener('touchcancel', endCropActionsDrag);

  function stopCropping() {
    isCropping = false;
    cropOverlay.classList.add('hidden');
    cropRatios.classList.add('hidden');
    btnCrop.classList.remove('active');
    cropStart = null;
    isDraggingRect = false;
  }

  // 모서리 근처(손가락 기준 넉넉하게)를 누르면 크기 조절
  const CROP_HANDLE_HIT = 24;
  let cropRectBeforeGesture = null;

  function getCropCornerAt(x, y) {
    const { x: rx, y: ry, w, h } = cropRectData;
    if (w <= 0 || h <= 0) return null;
    const corners = [
      { name: 'nw', x: rx, y: ry, ox: rx + w, oy: ry + h },
      { name: 'ne', x: rx + w, y: ry, ox: rx, oy: ry + h },
      { name: 'sw', x: rx, y: ry + h, ox: rx + w, oy: ry },
      { name: 'se', x: rx + w, y: ry + h, ox: rx, oy: ry },
    ];
    let best = null;
    corners.forEach((c) => {
      const d = Math.hypot(c.x - x, c.y - y);
      if (d <= CROP_HANDLE_HIT && (!best || d < best.d)) best = { ...c, d };
    });
    return best;
  }

  function isInsideCropRect(x, y) {
    return cropRectData.w > 0 &&
      x >= cropRectData.x && x <= cropRectData.x + cropRectData.w &&
      y >= cropRectData.y && y <= cropRectData.y + cropRectData.h;
  }

  cropOverlay.addEventListener('pointerdown', (e) => {
    if (!isCropping) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const rect = cropOverlay.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    cropRectBeforeGesture = { ...cropRectData };

    const corner = getCropCornerAt(mouseX, mouseY);
    if (corner) {
      // 반대쪽 모서리를 기준점으로 고정하고 크기 조절
      isDraggingRect = false;
      cropStart = { x: corner.ox, y: corner.oy };
    } else if (isInsideCropRect(mouseX, mouseY)) {
      isDraggingRect = true;
      dragOffset = { x: mouseX - cropRectData.x, y: mouseY - cropRectData.y };
    } else {
      // Start new selection (시작점은 이미지 안으로 제한)
      const b = getCropImageBounds();
      const startX = Math.max(b.minX, Math.min(b.maxX, mouseX));
      const startY = Math.max(b.minY, Math.min(b.maxY, mouseY));
      isDraggingRect = false;
      cropStart = { x: startX, y: startY };
      cropRectData = { x: startX, y: startY, w: 0, h: 0 };
    }
    try { cropOverlay.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    e.preventDefault();
  });

  cropOverlay.addEventListener('pointermove', (e) => {
    if (!isCropping) return;
    const rect = cropOverlay.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // 마우스를 올렸을 때 커서로 가능한 동작을 안내
    if (!isDraggingRect && !cropStart && e.pointerType === 'mouse') {
      const corner = getCropCornerAt(mouseX, mouseY);
      cropOverlay.style.cursor = corner
        ? (corner.name === 'nw' || corner.name === 'se' ? 'nwse-resize' : 'nesw-resize')
        : (isInsideCropRect(mouseX, mouseY) ? 'move' : 'crosshair');
    }
    
    // Calculate Image Bounds relative to Overlay
    const canvasRect = canvas.getBoundingClientRect();
    const imgX = canvasRect.left - rect.left;
    const imgY = canvasRect.top - rect.top;
    const imgW = canvasRect.width;
    const imgH = canvasRect.height;
    
    // Bounds
    const minX = imgX;
    const minY = imgY;
    const maxX = imgX + imgW;
    const maxY = imgY + imgH;

    if (isDraggingRect) {
      cropRectData.x = mouseX - dragOffset.x;
      cropRectData.y = mouseY - dragOffset.y;
      
      // Clamp to Image Bounds
      cropRectData.x = Math.max(minX, Math.min(maxX - cropRectData.w, cropRectData.x));
      cropRectData.y = Math.max(minY, Math.min(maxY - cropRectData.h, cropRectData.y));
      
      updateCropRectUI();
    } else if (cropStart) {
      const currentX = Math.max(minX, Math.min(maxX, mouseX));
      const currentY = Math.max(minY, Math.min(maxY, mouseY));
      const dx = currentX - cropStart.x;
      const dy = currentY - cropStart.y;
      const sx = dx < 0 ? -1 : 1;
      const sy = dy < 0 ? -1 : 1;
      // 기준점에서 끌고 있는 방향으로 이미지 끝까지 남은 공간
      const roomW = Math.max(0, sx > 0 ? maxX - cropStart.x : cropStart.x - minX);
      const roomH = Math.max(0, sy > 0 ? maxY - cropStart.y : cropStart.y - minY);

      let newW;
      let newH;
      const ratio = (currentCropRatio === '1:1' || currentCropRatio === 'circle') ? 1
        : currentCropRatio === '16:9' ? 16 / 9 : null;
      if (ratio) {
        // 고정 비율(원형 포함)은 가장자리에 닿아도 비율을 유지한 채 크기만 멈춘다
        newW = currentCropRatio === '16:9' ? Math.abs(dx) : Math.max(Math.abs(dx), Math.abs(dy));
        newW = Math.min(newW, roomW, roomH * ratio);
        newH = newW / ratio;
      } else {
        newW = Math.min(Math.abs(dx), roomW);
        newH = Math.min(Math.abs(dy), roomH);
      }

      const newX = sx > 0 ? cropStart.x : cropStart.x - newW;
      const newY = sy > 0 ? cropStart.y : cropStart.y - newH;

      cropRectData.x = newX;
      cropRectData.y = newY;
      cropRectData.w = newW;
      cropRectData.h = newH;

      updateCropRectUI();
    }
  });

  function endCropGesture() {
    // 실수로 짧게 탭해서 선택 영역이 사라지면 이전 영역으로 되돌린다
    if (cropStart && (cropRectData.w < 10 || cropRectData.h < 10) && cropRectBeforeGesture && cropRectBeforeGesture.w >= 10) {
      cropRectData = { ...cropRectBeforeGesture };
      updateCropRectUI();
    }
    cropStart = null;
    isDraggingRect = false;
    cropRectBeforeGesture = null;
  }

  cropOverlay.addEventListener('pointerup', endCropGesture);
  cropOverlay.addEventListener('pointercancel', endCropGesture);

  btnCropApply.addEventListener('click', () => {
    applyCrop();
  });

  function applyCrop() {
    if (cropRectData.w < 10 || cropRectData.h < 10) {
      showToast('영역을 먼저 선택해주세요.');
      return;
    }

    // 자르기 전 상태 저장 (Undo용)
    saveSnapshot('heavy');

    const imgData = images[currentIndex];
    const canvasRect = canvas.getBoundingClientRect();
    
    // Selection relative to canvas display size
    const relX = (cropRectData.x - (cropOverlay.offsetWidth - canvasRect.width) / 2) / currentZoom;
    const relY = (cropRectData.y - (cropOverlay.offsetHeight - canvasRect.height) / 2) / currentZoom;
    const relW = cropRectData.w / currentZoom;
    const relH = cropRectData.h / currentZoom;

    // Map to original pixels
    const displayW = canvasRect.width / currentZoom;
    const scale = imgData.width / displayW;
    
    const x = Math.round(relX * scale);
    const y = Math.round(relY * scale);
    const w = Math.round(relW * scale);
    const h = Math.round(relH * scale);

    const offCanvas = document.createElement('canvas');
    offCanvas.width = w;
    offCanvas.height = h;
    const octx = offCanvas.getContext('2d');

    if (currentCropRatio === 'circle') {
      octx.beginPath();
      octx.arc(w/2, h/2, w/2, 0, Math.PI * 2);
      octx.clip();
    }
    
    octx.drawImage(imgData.originalImage, x, y, w, h, 0, 0, w, h);
    
    updateImageWithCrop(imgData, offCanvas, w, h);
  }

  function updateImageWithCrop(imgData, offCanvas, w, h) {
    imgData.width = w;
    imgData.height = h;
    imgData.originalPixels = offCanvas.getContext('2d').getImageData(0, 0, w, h);
    
    const newImg = new Image();
    newImg.onload = () => {
      imgData.originalImage = newImg;
      const thumbCanvas = document.createElement('canvas');
      thumbCanvas.width = 160;
      thumbCanvas.height = 120;
      const tctx = thumbCanvas.getContext('2d');
      const ts = Math.max(160 / w, 120 / h);
      tctx.drawImage(newImg, (160 - w * ts) / 2, (120 - h * ts) / 2, w * ts, h * ts);
      imgData.thumbnail = thumbCanvas.toDataURL('image/jpeg', 0.7);
      
      canvas.width = w;
      canvas.height = h;
      renderGallery();
      scheduleApply();
      schedulePersistCurrentImage();
      stopCropping();
    };
    newImg.src = offCanvas.toDataURL();
  }
  // ===== Canvas Comparison & Note Interaction =====
  const startInteraction = (e) => {
    if (isCropping) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX || e.touches[0].clientX) - rect.left) * (canvas.width / rect.width);
    const y = ((e.clientY || e.touches[0].clientY) - rect.top) * (canvas.height / rect.height);

    // Hit Test for Note
    if (textOverlay.note && noteInteraction.boundingBox) {
      const box = noteInteraction.boundingBox;
      const scale = Math.max(canvas.width, canvas.height) / 1200;
      const hSize = 16 * scale; // Handle hit area
      
      // Check Resize Handle (Bottom Right)
      const handleX = box.x + box.w;
      const handleY = box.y + box.h;
      
      if (x > handleX - hSize && x < handleX + hSize && y > handleY - hSize && y < handleY + hSize) {
        noteInteraction.type = 'resize';
        noteInteraction.startX = x;
        noteInteraction.startScale = textOverlay.noteScale || 1.0;
        textOverlay.showEditorUI = true;
        canvas.focus({ preventScroll: true });
        canvas.style.cursor = 'nwse-resize';
        scheduleApply();
        e.stopPropagation();
        return;
      }
      
      // Check Drag (Inside Box)
      if (x > box.x && x < box.x + box.w && y > box.y && y < box.y + box.h) {
        noteInteraction.type = 'drag';
        noteInteraction.startX = x;
        noteInteraction.startY = y;
        noteInteraction.startNoteX = textOverlay.noteX !== null ? textOverlay.noteX : (box.x + box.w/2) / canvas.width;
        noteInteraction.startNoteY = textOverlay.noteY !== null ? textOverlay.noteY : (box.y + box.h/2) / canvas.height;
        textOverlay.noteX = noteInteraction.startNoteX;
        textOverlay.noteY = noteInteraction.startNoteY;
        textOverlay.showEditorUI = true;
        canvas.focus({ preventScroll: true });
        canvas.style.cursor = 'move';
        scheduleApply();
        e.stopPropagation();
        return;
      }
    }

    // Clicked elsewhere on canvas
    if (textOverlay.showEditorUI) {
      textOverlay.showEditorUI = false;
      scheduleApply();
    }

    // Default to Bypass Mode
    isBypassMode = true;
    scheduleApply();
    canvas.style.cursor = 'grabbing';
  };

  const doInteraction = (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX || (e.touches && e.touches[0].clientX)) - rect.left) * (canvas.width / rect.width);
    const y = ((e.clientY || (e.touches && e.touches[0].clientY)) - rect.top) * (canvas.height / rect.height);

    if (noteInteraction.type || isBypassMode) {
      if (noteInteraction.type === 'drag') {
        const dx = (x - noteInteraction.startX) / canvas.width;
        const dy = (y - noteInteraction.startY) / canvas.height;
        textOverlay.noteX = noteInteraction.startNoteX + dx;
        textOverlay.noteY = noteInteraction.startNoteY + dy;
        scheduleApply();
      } else if (noteInteraction.type === 'resize') {
        const dx = x - noteInteraction.startX;
        const scaleDelta = dx / 150; // Sensitivity
        textOverlay.noteScale = Math.max(0.2, Math.min(5.0, noteInteraction.startScale + scaleDelta));
        scheduleApply();
      }
      if (e.cancelable) e.preventDefault();
      return;
    }

    // Hover Cursor Logic
    if (!isCropping && textOverlay.note && noteInteraction.boundingBox) {
      const box = noteInteraction.boundingBox;
      const scale = Math.max(canvas.width, canvas.height) / 1200;
      const hSize = 12 * scale;
      const handleX = box.x + box.w;
      const handleY = box.y + box.h;

      if (x > handleX - hSize && x < handleX + hSize && y > handleY - hSize && y < handleY + hSize) {
        canvas.style.cursor = 'nwse-resize';
      } else if (x > box.x && x < box.x + box.w && y > box.y && y < box.y + box.h) {
        canvas.style.cursor = 'move';
      } else {
        canvas.style.cursor = isCropping ? 'crosshair' : 'default';
      }
    }
  };

  const stopInteraction = () => {
    noteInteraction.type = null;
    isBypassMode = false;
    scheduleApply();
    canvas.style.cursor = isCropping ? 'crosshair' : (currentIndex !== -1 ? 'default' : 'pointer');
  };

  canvas.addEventListener('mousedown', startInteraction);
  window.addEventListener('mousemove', doInteraction);
  window.addEventListener('mouseup', stopInteraction);
  
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      if (noteInteraction.boundingBox) { // Check if we should prevent default for note dragging
         // (Implementation simplified for now)
      }
      startInteraction(e);
    }
  }, { passive: false });
  window.addEventListener('touchmove', doInteraction, { passive: false });
  window.addEventListener('touchend', stopInteraction);
  window.addEventListener('touchcancel', stopInteraction);

  // ===== Action Buttons =====
  const btnApplyAll = document.getElementById('btnApplyAll');

  btnApplyAll.addEventListener('click', () => {
    if (currentIndex === -1) return;
    const currentSettings = { ...images[currentIndex].settings };
    images.forEach(img => {
      if (img === images[currentIndex]) return; // 지금 사진은 그대로 (자동 보정 취소 상태 유지)
      img.settings = JSON.parse(JSON.stringify(currentSettings));
      // 자동 보정 직전 값은 이 사진 기준이라 다른 사진에는 복사하지 않는다
      delete img.settings.autoCorrectBase;
      // Also apply note settings globally if it was requested (via Apply All button)
      if (images[currentIndex].textOverlay) {
        img.textOverlay = JSON.parse(JSON.stringify(images[currentIndex].textOverlay));
      }
    });
    schedulePersistAllImages();
    showToast('현재 설정이 모든 이미지에 적용되었습니다.');
  });

  btnNewImage.addEventListener('click', () => {
    fileInput.value = '';
    fileInput.click();
  });

  // ===== Download Modal =====
  let currentFormat = 'jpeg';

  btnDownloadOpen.addEventListener('click', () => {
    // Show resolution info
    downloadResolution.textContent = `${canvas.width} × ${canvas.height}px`;
    downloadModal.classList.remove('hidden');
  });

  modalClose.addEventListener('click', () => {
    downloadModal.classList.add('hidden');
  });

  downloadModal.addEventListener('click', (e) => {
    if (e.target === downloadModal) downloadModal.classList.add('hidden');
  });

  // Format selection
  formatSelect.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-option');
    if (!btn) return;
    formatSelect.querySelectorAll('.btn-option').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFormat = btn.dataset.value;
    // Show/hide quality slider (only for JPEG)
    qualityGroup.style.display = currentFormat === 'jpeg' ? '' : 'none';
  });

  downloadQuality.addEventListener('input', () => {
    qualityVal.textContent = downloadQuality.value;
  });

  // Actual download using showSaveFilePicker (with fallback)
  btnDownloadConfirm.addEventListener('click', async () => {
    const mimeType = currentFormat === 'png' ? 'image/png' : 'image/jpeg';
    const ext = currentFormat === 'png' ? 'png' : 'jpg';
    const quality = currentFormat === 'jpeg' ? parseInt(downloadQuality.value) / 100 : undefined;

    // Use separate export canvas to avoid modifying main canvas state
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ectx = exportCanvas.getContext('2d');

    if (currentFormat === 'jpeg') {
      ectx.fillStyle = '#ffffff';
      ectx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    }
    
    // Render to export canvas
    if (currentIndex !== -1) {
        // Note: applyEffects reads usage from sliders, but for a separate download function 
        // we should conceptually pass settings. 
        // Our new renderImageToContext reads settings from sliders? 
        // Wait, renderImageToContext reads sliders inside the function: `const bri = parseInt(brightness.value);`
        // This is fine for Single Image download (current index).
        // But for Batch Download (Download All), we iterate images and must use THEIR settings.
        // My implementation of renderImageToContext currently reads DOM sliders! This is a BUG for Batch Download.
        // I need to update renderImageToContext to accept settings object.
        
        // Correct approach: Pass settings to renderImageToContext.
        // Since I'm editing renderImageToContext in chunk 1, I should fix it there.
        // But assuming chunk 1 is applied as is (reading sliders), I need to be careful.
        
        // Let's rely on renderImageToContext being updated to read from imgData.settings passed in.
        // But in chunk 1 I still read brightness.value etc. I need to fix chunk 1 first or now.
        // I will fix 'renderImageToContext' logic in chunk 1 to use 'imgData.settings' NOT DOM.
    }
    
    // As I cannot edit chunk 1 dynamically inside this thought process effectively if I already wrote it? 
    // I can just update chunk 1.
    // Let's assume renderImageToContext uses `s.brightness` etc.

    // Single export (current image)
    const exportOverlay = { ...textOverlay, showEditorUI: false };
    await preparePersonMaskForExport(images[currentIndex]);
    renderImageToContext(ectx, images[currentIndex], exportCanvas.width, exportCanvas.height, true, exportOverlay);

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile && navigator.share) {
      exportCanvas.toBlob(async (blob) => {
        if (!blob) return;
        const fileName = getExportFileName(currentIndex, ext);
        const file = new File([blob], fileName, { type: blob.type });
        try {
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              text: 'enhanced by grain-room' // 공유 시 같이 전송될 텍스트 (줄바꿈·공백 없이 한 줄)
            });
            downloadModal.classList.add('hidden');
          } else {
            const dataUrl = URL.createObjectURL(blob);
            downloadURI(dataUrl, fileName);
            setTimeout(() => URL.revokeObjectURL(dataUrl), 1000);
            downloadModal.classList.add('hidden');
          }
        } catch (err) {
          if (err.name !== 'AbortError') console.error('Share failed:', err);
        }
      }, mimeType, quality);
      return;
    }

    const dataUrl = exportCanvas.toDataURL(mimeType, quality);
    const fileName = getExportFileName(currentIndex, ext);
    downloadURI(dataUrl, fileName);
    downloadModal.classList.add('hidden');
  });

  const btnDownloadAll = document.getElementById('btnDownloadAll');
  btnDownloadAll.addEventListener('click', async () => {
    if (images.length === 0) return;
    
    showToast(`${images.length}개의 이미지 다운로드를 시작합니다...`);
    // saveCurrentSettings(); // No need if we rely on stored settings

    for (let i = 0; i < images.length; i++) {
      await downloadImageAtIndex(i);
      await new Promise(r => setTimeout(r, 600)); 
    }
    
    showToast('모든 다운로드가 완료되었습니다.');
    downloadModal.classList.add('hidden');
  });

  const btnDownloadZip = document.getElementById('btnDownloadZip');
  btnDownloadZip.addEventListener('click', async () => {
    if (images.length === 0) return;
    
    showToast('ZIP 파일 생성을 시작합니다...');
    
    // JSZip instance
    const zip = new JSZip();
    const folder = zip.folder("grain_room_images");
    
    const mimeType = currentFormat === 'png' ? 'image/png' : 'image/jpeg';
    const ext = currentFormat === 'png' ? 'png' : 'jpg';
    const quality = currentFormat === 'jpeg' ? parseInt(downloadQuality.value) / 100 : undefined;
    
    try {
        for (let i = 0; i < images.length; i++) {
        const imgData = images[i];
        
        // Create export canvas
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = imgData.width;
        exportCanvas.height = imgData.height;
        const ectx = exportCanvas.getContext('2d');
        
        if (currentFormat === 'jpeg') {
            ectx.fillStyle = '#ffffff';
            ectx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        }
        
        // Determine Settings & Text Overlay
        const tOverlay = currentIndex === i ? textOverlay : (imgData.textOverlay || {
                date: '', datePos: 'bottom-right', dateDir: 'horizontal', dateColor: '#ffffff',
                note: '', notePos: 'bottom-left', noteDir: 'horizontal', noteStyle: 'white', noteFont: 'Nanum Myeongjo',
                noteX: null, noteY: null, noteScale: 1.0, showEditorUI: false, dateEnable: false
        });
        const exportOverlay = { ...tOverlay, showEditorUI: false };

        await preparePersonMaskForExport(imgData);
        renderImageToContext(ectx, imgData, exportCanvas.width, exportCanvas.height, true, exportOverlay);
        
        // Convert to Blob
        const blob = await new Promise(resolve => exportCanvas.toBlob(resolve, mimeType, quality));
        const fileName = getExportFileName(i, ext);
        
        folder.file(fileName, blob);
        }
        
        showToast('ZIP 파일을 생성 중입니다...');
        const content = await zip.generateAsync({type:"blob"});
        const now = new Date();
        const timestamp = `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`;
        const zipName = `grain_room_batch_${timestamp}.zip`;
        
        // Trigger Download
        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = zipName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        
        showToast('ZIP 파일 다운로드가 시작되었습니다.');
        downloadModal.classList.add('hidden');

    } catch (e) {
        console.error(e);
        showToast('ZIP 생성 중 오류가 발생했습니다.');
    }
  });

  async function downloadImageAtIndex(index) {
    const imgData = images[index];
    const mimeType = currentFormat === 'png' ? 'image/png' : 'image/jpeg';
    const ext = currentFormat === 'png' ? 'png' : 'jpg';
    const quality = currentFormat === 'jpeg' ? parseInt(downloadQuality.value) / 100 : undefined;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = imgData.width; // Use image native w/h
    exportCanvas.height = imgData.height;
    const ectx = exportCanvas.getContext('2d');
    
    if (currentFormat === 'jpeg') {
        ectx.fillStyle = '#ffffff';
        ectx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    }
    
    // We need to render THIS image using ITS settings.
    // If renderImageToContext reads DOM, we are doomed for non-current images.
    // I must ensure renderImageToContext uses provided settings.
    
    // We also need the textOverlay for this specific image if we want it to be correct
    // Current logic uses imgData.textOverlay if available, else fallback? 
    // Actually, when loading image, we load defaults.
    // If imgData.textOverlay is missing, we should use default or empty.
    const tOverlay = currentIndex === index ? textOverlay : (imgData.textOverlay || {
            date: '', datePos: 'bottom-right', dateDir: 'horizontal', dateColor: '#ffffff',
          note: '', notePos: 'bottom-left', noteDir: 'horizontal', noteStyle: 'white', noteFont: 'Nanum Myeongjo',
          noteX: null, noteY: null, noteScale: 1.0, showEditorUI: false, dateEnable: false, noteEnable: false
    });
    
    // Force showEditorUI false for export
    const exportOverlay = { ...tOverlay, showEditorUI: false };

    await preparePersonMaskForExport(imgData);
    renderImageToContext(ectx, imgData, exportCanvas.width, exportCanvas.height, true, exportOverlay);

    const dataUrl = exportCanvas.toDataURL(mimeType, quality);
    const fileName = getExportFileName(index, ext);
    downloadURI(dataUrl, fileName);
  }

  function getExportFileName(index, ext) {
    const now = new Date();
    const dateStr = now.getFullYear() + 
                    String(now.getMonth() + 1).padStart(2, '0') + 
                    String(now.getDate()).padStart(2, '0');
    const timeStr = String(now.getHours()).padStart(2, '0') + 
                    String(now.getMinutes()).padStart(2, '0') + 
                    String(now.getSeconds()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const seq = (index + 1).toString().padStart(2, '0');
    
    return `grain-room-output_${dateStr}_${timeStr}_${random}(${seq}).${ext}`;
  }

  function downloadURI(uri, name) {
    const link = document.createElement("a");
    link.download = name;
    link.href = uri;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }


  // ===== Rendering Engine =====
  // Reusable offscreen canvas for rendering
  let sharedOffscreen = document.createElement('canvas');
  let sharedCtx = sharedOffscreen.getContext('2d', { willReadFrequently: true });
  
  function getSharedOffscreen(w, h) {
    if (sharedOffscreen.width !== w || sharedOffscreen.height !== h) {
        sharedOffscreen.width = w;
        sharedOffscreen.height = h;
        // Context might need reset if state accumulates, but we usually overwrite
        sharedCtx = sharedOffscreen.getContext('2d', { willReadFrequently: true });
    }
    return { canvas: sharedOffscreen, ctx: sharedCtx };
  }

  function scheduleApply() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      applyEffects();
      rafId = null;
    });
  }

  // ===== 슬라이더를 끄는 동안 작은 미리보기 =====
  // 마지막으로 원래 크기로 그린 시간이 이보다 길 때만, 끄는 동안 가로세로 절반 크기로 그린다.
  const PREVIEW_THRESHOLD_MS = 50;
  const PREVIEW_SCALE = 0.5;
  let lastFullRenderMs = 0;
  let sliderPointerActive = false;
  let previewShown = false; // 지금 화면이 작은 미리보기인지
  let previewSource = { pixels: null, src: null };
  const previewCanvas = document.createElement('canvas');
  const previewCtx = previewCanvas.getContext('2d', { willReadFrequently: true });

  // 슬라이더를 누르는 순간부터 손을 뗄 때까지 (저장 창의 품질 슬라이더는 그림과 상관없어서 뺀다)
  document.addEventListener('pointerdown', (e) => {
    if (e.target instanceof HTMLInputElement && e.target.type === 'range' && e.target.id !== 'downloadQuality') {
      sliderPointerActive = true;
    }
  }, true);
  const endSliderPointer = () => {
    if (!sliderPointerActive) return;
    sliderPointerActive = false;
    // 미리보기를 보여 줬다면 손을 뗄 때 원래 크기로 다시 그린다
    if (previewShown) scheduleApply();
  };
  window.addEventListener('pointerup', endSliderPointer);
  window.addEventListener('pointercancel', endSliderPointer);

  // 원본 픽셀을 미리보기 크기로 줄인 것. 원본이 바뀌면(자르기·회전·사진 전환) 다시 만든다.
  function getPreviewSource(imgData, sw, sh) {
    const src = imgData.originalPixels;
    if (previewSource.src === src && previewSource.pixels && previewSource.pixels.width === sw && previewSource.pixels.height === sh) {
      return previewSource.pixels;
    }
    const full = document.createElement('canvas');
    full.width = src.width; full.height = src.height;
    full.getContext('2d').putImageData(src, 0, 0);
    previewCanvas.width = sw; previewCanvas.height = sh;
    previewCtx.imageSmoothingQuality = 'high';
    previewCtx.drawImage(full, 0, 0, sw, sh);
    previewSource = { src, pixels: previewCtx.getImageData(0, 0, sw, sh) };
    return previewSource.pixels;
  }

  function applyEffects() {
    if (currentIndex === -1 || !images[currentIndex]) return;
    const imgData = images[currentIndex];
    const w = canvas.width;
    const h = canvas.height;

    const usePreview = sliderPointerActive && !isBypassMode
      && lastFullRenderMs > PREVIEW_THRESHOLD_MS && Math.max(w, h) >= 800;
    if (!usePreview) {
      // Main canvas context using global textOverlay (switchImage keeps it in sync)
      const t0 = performance.now();
      renderImageToContext(ctx, imgData, w, h, false, textOverlay);
      lastFullRenderMs = performance.now() - t0;
      previewShown = false;
      return;
    }

    // 사진은 절반 크기로 그려 화면 크기로 늘리고, 글자는 원래 크기로 그 위에 그린다
    // (글자를 그릴 때 노트 터치 영역 좌표도 저장되므로 원래 크기 기준이어야 한다)
    const sw = Math.max(1, Math.round(w * PREVIEW_SCALE));
    const sh = Math.max(1, Math.round(h * PREVIEW_SCALE));
    const smallPixels = getPreviewSource(imgData, sw, sh);
    previewCanvas.width = sw; previewCanvas.height = sh;
    renderImageToContext(previewCtx, { ...imgData, originalPixels: smallPixels, personMaskKey: imgData.originalPixels }, sw, sh, false, null,
      { previewScale: PREVIEW_SCALE, skipOverlay: true });
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(previewCanvas, 0, 0, sw, sh, 0, 0, w, h);
    ctx.restore();
    drawTextOverlay(ctx, w, h, textOverlay, false, getFramePadding(imgData.settings || DEFAULT_SETTINGS, w, h));
    previewShown = true;
  }

  // Brightness weights for split toning (index = luma 0..255).
  // Shadows fade out by ~0.55, highlights start at ~0.68: midtones (most skin) stay untinted.
  let toneWeightsCache = null;
  function getToneWeights() {
    if (toneWeightsCache) return toneWeightsCache;
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const shadowW = new Float32Array(256);
    const highW = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      shadowW[i] = 1 - smooth(0.12, 0.55, l);
      highW[i] = smooth(0.68, 0.95, l);
    }
    toneWeightsCache = { shadowW, highW };
    return toneWeightsCache;
  }

  // 스플릿 톤 전용 밝기 가중치. 공용 가중치(그림자 ~55%까지, 밝은 곳 68%부터)는 중간 톤을 비워 둬서
  // 실제 사진에서 약해 보였다. 그림자 색은 65%까지, 밝은 곳 색은 40%부터 들어오게 넓혀 중간 톤까지 물들인다.
  let splitToneWeightsCache = null;
  function getSplitToneWeights() {
    if (splitToneWeightsCache) return splitToneWeightsCache;
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const shadowW = new Float32Array(256);
    const highW = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      shadowW[i] = 1 - smooth(0.15, 0.65, l);
      highW[i] = smooth(0.4, 0.85, l);
    }
    splitToneWeightsCache = { shadowW, highW };
    return splitToneWeightsCache;
  }

  // Per-luma RGB offsets (split toning pre-multiplied by the brightness weights) and
  // per-channel curves, cached per tone so a render does only table lookups per pixel.
  let toneTablesCache = { key: '', tables: null };
  function getToneTables(tone) {
    const key = TONE_KEYS.map((k) => tone[k]).join(',');
    if (toneTablesCache.key === key) return toneTablesCache.tables;
    const { shadowW, highW } = getToneWeights();
    const addR = new Float32Array(256);
    const addG = new Float32Array(256);
    const addB = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      addR[i] = tone.toneShadowR * shadowW[i] + tone.toneHighlightR * highW[i];
      addG[i] = tone.toneShadowG * shadowW[i] + tone.toneHighlightG * highW[i];
      addB[i] = tone.toneShadowB * shadowW[i] + tone.toneHighlightB * highW[i];
    }
    const tables = {
      addR, addG, addB,
      curveR: buildToneCurve(tone.toneLiftR, tone.toneShoulder),
      curveG: buildToneCurve(tone.toneLiftG, tone.toneShoulder),
      curveB: buildToneCurve(tone.toneLiftB, tone.toneShoulder),
    };
    toneTablesCache = { key, tables };
    return tables;
  }

  // Per-channel curve: soft highlight shoulder (0..100) then lifted black point (0..255).
  function buildToneCurve(lift, shoulder) {
    const curve = new Uint8ClampedArray(256);
    const l = Math.max(0, lift) / 255;
    const sh = Math.max(0, shoulder) / 100;
    for (let i = 0; i < 256; i++) {
      let x = i / 255;
      if (sh > 0 && x > 0.65) x -= sh * (x - 0.65) * (x - 0.65);
      curve[i] = (l + x * (1 - l)) * 255;
    }
    return curve;
  }

  // ===== 효과 섹션: 필름 색 · 빛과 질감 =====
  // 그림자 색 / 밝은 부분 색 (세기 100일 때 더하는 RGB 양)
  const SPLIT_TONE_STYLES = {
    'teal-orange': { shadow: [-14, 4, 16], highlight: [18, 6, -14] },
    'teal-cream': { shadow: [-10, 4, 10], highlight: [12, 9, -4] },
    'blue-gold': { shadow: [-6, -2, 18], highlight: [16, 10, -14] },
  };

  function readEffectSettings(get, splitToneStyle) {
    const num = (id) => (parseInt(get(id)) || 0) / 100;
    // 기본값이 0이 아닌 값 (예전 저장분에 없으면 기본값으로)
    const numOr = (id, fallback) => { const v = parseInt(get(id)); return (Number.isNaN(v) ? fallback : v) / 100; };
    return {
      rolloff: num('highlightRolloff'),
      splitTone: num('splitTone'),
      splitToneStyle: splitToneStyle || 'teal-orange',
      purple: num('purpleShadow'),
      pink: num('pinkViolet'),
      vivid: num('vivid'),
      negative: num('negative'),
      focusBlur: num('focusBlur'),
      focusRange: numOr('focusRange', 40),
      focusX: numOr('focusX', 50),
      focusY: numOr('focusY', 50),
      greenTone: num('greenTone'),
      blueTone: num('blueTone'),
      density: num('colorDensity'),
      softness: num('filmSoftness'),
      bloom: num('bloom'),
      halation: num('halation'),
    };
  }

  const ROLLOFF_KNEE = 0.4;
  // (이전) 롤오프: 50%까지는 그대로, 그 위는 기울기가 1에서 0.36까지 줄어드는 어깨 곡선 (세기 100이면 흰색이 약 214).
  // desat: 필름처럼 아주 밝은 곳일수록 색을 살짝 빼서 하얗게 "넘어가는" 느낌을 만든다 (밝기별 비율).
  // 처음(60%부터, 흰색 235)은 너무 약해서 거의 티가 안 났다.
  let rolloffTableCache = { amount: -1, tables: null };
  function getRolloffTable(amount) {
    if (rolloffTableCache.amount === amount) return rolloffTableCache.tables;
    const curve = new Float32Array(256);
    const desat = new Float32Array(256);
    const warm = new Float32Array(256);
    // 두 번째 조정(사용자: 아직 미미하다): 시작 40%, 100이면 흰색 약 191의 크림빛 매트 하이라이트
    const c = 0.42 * amount;
    for (let i = 0; i < 256; i++) {
      const x = i / 255;
      if (x <= ROLLOFF_KNEE) curve[i] = i;
      else {
        const t = (x - ROLLOFF_KNEE) / (1 - ROLLOFF_KNEE);
        curve[i] = (ROLLOFF_KNEE + (1 - ROLLOFF_KNEE) * (t - c * t * t)) * 255;
      }
      const s = Math.min(1, Math.max(0, (x - 0.5) / 0.45));
      const w = s * s * (3 - 2 * s);
      desat[i] = amount * 0.5 * w;   // 밝은 곳 색 빼기 최대 50%
      warm[i] = amount * w;          // 밝은 곳 크림빛 (R+6 G+3 B−5 @100)
    }
    rolloffTableCache = { amount, tables: { curve, desat, warm } };
    return rolloffTableCache.tables;
  }

  // 비비드 S자 대비: 밝기별로 더할 양. 중간(50%)에서 기울기 1 + 0.2×세기, 0과 255는 그대로.
  let vividTableCache = { amount: -1, table: null };
  function getVividTable(amount) {
    if (vividTableCache.amount === amount) return vividTableCache.table;
    const table = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      table[i] = 0.2 * amount * (l - 0.5) * 4 * l * (1 - l) * 255;
    }
    vividTableCache = { amount, table };
    return table;
  }

  // 네거티브 밝기별 RGB 표: S자 대비(비비드의 75%) + 밝은 곳(70%~) 최대 −10,
  // 그림자 청록(R−8 G+2 B+8)·밝은 곳 크림(R+8 G+5 B−6). 스플릿 톤과 같은 밝기 가중치.
  let negativeTableCache = { amount: -1, table: null };
  function getNegativeTable(amount) {
    if (negativeTableCache.amount === amount) return negativeTableCache.table;
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const { shadowW, highW } = getToneWeights();
    const table = new Float32Array(256 * 3);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      const tone = amount * (0.15 * (l - 0.5) * 4 * l * (1 - l) * 255 - 10 * smooth(0.7, 1.0, l));
      const sw = shadowW[i] * amount, hw = highW[i] * amount;
      table[i * 3] = tone - 8 * sw + 8 * hw;
      table[i * 3 + 1] = tone + 2 * sw + 5 * hw;
      table[i * 3 + 2] = tone + 8 * sw - 6 * hw;
    }
    negativeTableCache = { amount, table };
    return table;
  }

  // 보라빛·핑크 보라 밝기별 RGB 표 (밝기 0~255 × RGB). 값 100일 때 더하는 양:
  // 보라빛 R+8 G−6 B+18 — 밝기 20%까지 전부, 70%에서 0 (밝은 부분·흰색은 깨끗하게)
  // 핑크 보라 R+16 G−8 B+12 — 밝기 15%에서 시작해 60%부터 전부, 90% 이상은 30%까지 줄여 흰색 보호
  let purpleTableCache = { key: '', table: null };
  function getPurpleTable(purple, pink) {
    const key = `${purple},${pink}`;
    if (purpleTableCache.key === key) return purpleTableCache.table;
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const table = new Float32Array(256 * 3);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      const pw = purple * (1 - smooth(0.2, 0.7, l));
      const kw = pink * smooth(0.15, 0.6, l) * (1 - 0.7 * smooth(0.9, 1.0, l));
      table[i * 3] = 8 * pw + 16 * kw;
      table[i * 3 + 1] = -6 * pw - 8 * kw;
      table[i * 3 + 2] = 18 * pw + 12 * kw;
    }
    purpleTableCache = { key, table };
    return table;
  }

  // 녹색 톤 전체 빛 밝기별 RGB 표. 값 ±100일 때 더하는 양:
  // + 청록 녹색 R−10 G+14 B+2 / − 노란 녹색 R+2 G+14 B−12
  // 검정 근처(0~20%)는 서서히 들어오고, 85% 이상은 30%까지 줄여 흰색을 깨끗하게 둔다
  let greenTintCache = { amount: 0, table: null };
  function getGreenTintTable(amount) {
    if (greenTintCache.amount === amount) return greenTintCache.table;
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const [cr, cg, cb] = amount > 0 ? [-10, 14, 2] : [2, 14, -12];
    const a = Math.abs(amount);
    const table = new Float32Array(256 * 3);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      const w = a * smooth(0, 0.2, l) * (1 - 0.7 * smooth(0.85, 1.0, l));
      table[i * 3] = cr * w;
      table[i * 3 + 1] = cg * w;
      table[i * 3 + 2] = cb * w;
    }
    greenTintCache = { amount, table };
    return table;
  }

  // 푸른 톤 전체 빛 밝기별 RGB 표 (녹색 톤과 같은 밝기 가중치). 값 ±100일 때 더하는 양:
  // + 하늘빛 파랑 R−12 G+2 B+14 / − 남색 R−10 G−4 B+16 (초록을 많이 빼면 보랏빛이 된다)
  let blueTintCache = { amount: 0, table: null };
  function getBlueTintTable(amount) {
    if (blueTintCache.amount === amount) return blueTintCache.table;
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const [cr, cg, cb] = amount > 0 ? [-12, 2, 14] : [-10, -4, 16];
    const a = Math.abs(amount);
    const table = new Float32Array(256 * 3);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      const w = a * smooth(0, 0.2, l) * (1 - 0.7 * smooth(0.85, 1.0, l));
      table[i * 3] = cr * w;
      table[i * 3 + 1] = cg * w;
      table[i * 3 + 2] = cb * w;
    }
    blueTintCache = { amount, table };
    return table;
  }

  // 밝기를 유지하며 색상을 돌리는 행렬 (CSS hue-rotate와 같은 식)
  function getHueRotateMatrix(degrees) {
    const rad = (degrees * Math.PI) / 180;
    const a = Math.cos(rad), b = Math.sin(rad);
    return [
      0.213 + 0.787 * a - 0.213 * b, 0.715 - 0.715 * a - 0.715 * b, 0.072 - 0.072 * a + 0.928 * b,
      0.213 - 0.213 * a + 0.143 * b, 0.715 + 0.285 * a + 0.140 * b, 0.072 - 0.072 * a - 0.283 * b,
      0.213 - 0.213 * a - 0.787 * b, 0.715 - 0.715 * a + 0.715 * b, 0.072 + 0.928 * a + 0.072 * b,
    ];
  }

  // 그릴 때마다 큰 배열을 새로 만들지 않도록, 크기가 같으면 지난번 배열을 다시 쓴다.
  // (슬라이더를 끄는 동안 수 MB씩 만들고 버리면 휴대폰에서 메모리 정리로 멈칫할 수 있다)
  // zero가 true면 0으로 비워서 준다. 그리는 과정은 한 번에 끝나므로 같은 배열을 겹쳐 쓸 일은 없다.
  const scratchBuffers = new Map();
  function getScratch(key, Type, length, zero = false) {
    let buf = scratchBuffers.get(key);
    if (!buf || buf.length !== length || !(buf instanceof Type)) {
      buf = new Type(length);
      scratchBuffers.set(key, buf);
    } else if (zero) {
      buf.fill(0);
    }
    return buf;
  }
  let scratchImageData = null;
  function getScratchImageData(w, h) {
    if (!scratchImageData || scratchImageData.width !== w || scratchImageData.height !== h) {
      scratchImageData = new ImageData(w, h);
    }
    return scratchImageData;
  }

  // 한 채널 평면을 상자 흐림 3번으로 가우스처럼 흐린다 (작은 평면용)
  function blurPlane(plane, w, h, radius) {
    if (radius < 1) return plane;
    const tmp = getScratch('blurTmp', Float32Array, plane.length);
    for (let pass = 0; pass < 3; pass++) {
      const size = radius * 2 + 1;
      for (let y = 0; y < h; y++) {
        const row = y * w;
        let sum = 0;
        for (let x = -radius; x <= radius; x++) sum += plane[row + Math.min(w - 1, Math.max(0, x))];
        for (let x = 0; x < w; x++) {
          tmp[row + x] = sum / size;
          sum += plane[row + Math.min(w - 1, x + radius + 1)] - plane[row + Math.max(0, x - radius)];
        }
      }
      for (let x = 0; x < w; x++) {
        let sum = 0;
        for (let y = -radius; y <= radius; y++) sum += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
        for (let y = 0; y < h; y++) {
          plane[y * w + x] = sum / size;
          sum += tmp[Math.min(h - 1, y + radius + 1) * w + x] - tmp[Math.max(0, y - radius) * w + x];
        }
      }
    }
    return plane;
  }

  // 필름 해상력: 원래 크기에서 작게 흐린 뒤 섞는다 (긴 변 1000px당 반경 1px)
  function applyFilmSoftness(pixels, w, h, amount) {
    const radius = Math.max(1, Math.round(Math.max(w, h) / 1000));
    const mix = 0.8 * amount;
    const blurred = getScratch('softBlur', Uint8ClampedArray, pixels.length);
    const size = radius * 2 + 1;
    // 가로: 색은 투명도를 곱한 값으로 흐린다. 투명한 픽셀의 색(보통 검정)이 가장자리에 섞여
    // 어두운 테두리가 생기지 않게 하려는 것. 불투명한 사진은 곱해도 값이 그대로라 결과가 같다.
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sR = 0, sG = 0, sB = 0, sA = 0;
      for (let x = -radius; x <= radius; x++) {
        const p = (row + Math.min(w - 1, Math.max(0, x))) * 4;
        const a = pixels[p + 3], k = a / 255;
        sR += pixels[p] * k; sG += pixels[p + 1] * k; sB += pixels[p + 2] * k; sA += a;
      }
      for (let x = 0; x < w; x++) {
        const o = (row + x) * 4;
        blurred[o] = sR / size; blurred[o + 1] = sG / size; blurred[o + 2] = sB / size; blurred[o + 3] = sA / size;
        const pIn = (row + Math.min(w - 1, x + radius + 1)) * 4;
        const pOut = (row + Math.max(0, x - radius)) * 4;
        const aIn = pixels[pIn + 3], kIn = aIn / 255;
        const aOut = pixels[pOut + 3], kOut = aOut / 255;
        sR += pixels[pIn] * kIn - pixels[pOut] * kOut;
        sG += pixels[pIn + 1] * kIn - pixels[pOut + 1] * kOut;
        sB += pixels[pIn + 2] * kIn - pixels[pOut + 2] * kOut;
        sA += aIn - aOut;
      }
    }
    // 세로 + 섞기: 열마다 합을 들고 위에서 아래로 한 줄씩 내려간다 (메모리를 순서대로 읽어서 빠르다)
    const rowLen = w * 4;
    const colSum = getScratch('softColSum', Float32Array, rowLen, true);
    for (let y = -radius; y <= radius; y++) {
      const off = Math.min(h - 1, Math.max(0, y)) * rowLen;
      for (let i = 0; i < rowLen; i++) colSum[i] += blurred[off + i];
    }
    for (let y = 0; y < h; y++) {
      const row = y * rowLen;
      for (let i = 0; i < rowLen; i += 4) {
        const idx = row + i;
        const alphaSum = colSum[i + 3];
        // 완전히 투명한 픽셀은 보이지 않으니 건드리지 않는다
        if (pixels[idx + 3] === 0 || alphaSum <= 0) continue;
        // 투명도를 곱해 흐린 색을 다시 투명도로 나눠 원래 색으로 되돌린다
        const unpremul = 255 / alphaSum;
        pixels[idx] += (colSum[i] * unpremul - pixels[idx]) * mix;
        pixels[idx + 1] += (colSum[i + 1] * unpremul - pixels[idx + 1]) * mix;
        pixels[idx + 2] += (colSum[i + 2] * unpremul - pixels[idx + 2]) * mix;
      }
      const addOff = Math.min(h - 1, y + radius + 1) * rowLen;
      const subOff = Math.max(0, y - radius) * rowLen;
      for (let i = 0; i < rowLen; i++) colSum[i] += blurred[addOff + i] - blurred[subOff + i];
    }
  }

  // ===== 아웃포커스 =====
  // 가볍게 만들기 위해 줄인 지도(배율 2~8)에서 약한 흐림(최대 반경의 40%)과 강한 흐림(100%)을 만들고,
  // 원래 크기로 늘려(이중선형) 마스크에 따라 원본 → 약한 흐림 → 강한 흐림 순으로 섞는다.
  // 최대 흐림 반경 = 강도 × 사진 대각선의 1.5% (미리보기·내보내기 결과가 같다).
  // 투명도를 곱한 값으로 흐려 투명한 PNG 가장자리가 어두워지지 않게 한다. 투명도 자체는 흐리지 않는다.
  // ===== 인물 인식 (아웃포커스 > 인물) =====
  // 구글 MediaPipe의 인물 분리 모델(selfie_segmenter)을 처음 "인물"을 쓸 때만 불러온다.
  // 내려받는 양: 실행 파일(WASM) 약 3.3MB + 모델 0.25MB, 이후엔 브라우저 캐시. 사진은 기기 안에서만 처리한다.
  // 세 모델을 비교해 골랐다: selfie_multiclass(16MB)는 느리고(200ms+) 나을 게 없었고,
  // deeplab_v3(2.8MB)는 경계가 뭉개지고 전신 사진에서 팔다리를 놓쳤다.
  const MEDIAPIPE_BASE = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3';
  const PERSON_MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite';
  const PERSON_MASK_MAX = 512; // 인식은 긴 변 512px로 줄여서 한다 (빠르고, 결과는 부드럽게 늘려 쓴다)
  // 원본 픽셀(ImageData) → 인식 중이면 Promise, 끝나면 { mask, mw, mh } / { empty: true } / { failed: true }.
  // 자르기·회전하면 원본 픽셀이 새 객체가 되므로 자동으로 다시 인식한다. 저장하지 않는다(새로고침하면 다시 인식).
  const personMasks = new WeakMap();
  let personSegmenterPromise = null;

  function loadPersonSegmenter() {
    if (!personSegmenterPromise) {
      personSegmenterPromise = (async () => {
        const vision = await import(`${MEDIAPIPE_BASE}/vision_bundle.mjs`);
        const fileset = await vision.FilesetResolver.forVisionTasks(`${MEDIAPIPE_BASE}/wasm`);
        return vision.ImageSegmenter.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: PERSON_MODEL_URL, delegate: 'CPU' },
          runningMode: 'IMAGE',
          outputConfidenceMasks: true,
          outputCategoryMask: false,
        });
      })();
      // 실패하면 다음에 처음부터 다시 시도할 수 있게 비운다
      personSegmenterPromise.catch(() => { personSegmenterPromise = null; });
    }
    return personSegmenterPromise;
  }

  function ensurePersonMask(pixels) {
    const cached = personMasks.get(pixels);
    if (cached) return Promise.resolve(cached);
    showToast(personSegmenterPromise ? '인물을 찾는 중...' : '인물 인식을 준비하는 중...', 10000);
    const job = (async () => {
      let entry;
      try {
        const segmenter = await loadPersonSegmenter();
        const scale = Math.min(1, PERSON_MASK_MAX / Math.max(pixels.width, pixels.height));
        const full = document.createElement('canvas');
        full.width = pixels.width; full.height = pixels.height;
        full.getContext('2d').putImageData(pixels, 0, 0);
        const small = document.createElement('canvas');
        small.width = Math.max(1, Math.round(pixels.width * scale));
        small.height = Math.max(1, Math.round(pixels.height * scale));
        const sctx = small.getContext('2d');
        sctx.imageSmoothingQuality = 'high';
        sctx.drawImage(full, 0, 0, small.width, small.height);
        const result = segmenter.segment(small);
        const conf = result.confidenceMasks[0]; // 이 모델은 결과가 하나: 사람일 확률(0~1)
        const mw = conf.width, mh = conf.height;
        const mask = new Float32Array(conf.getAsFloat32Array()); // 결과를 닫으면 사라지므로 복사
        if (result.close) result.close();
        // 경계를 살짝 부드럽게 (512px 기준 반경 2px)
        blurPlane(mask, mw, mh, Math.max(1, Math.round(Math.max(mw, mh) / 256)));
        let area = 0;
        for (let i = 0; i < mask.length; i++) if (mask[i] > 0.5) area++;
        // 사람이 사진의 0.5%도 안 되면 못 찾은 것으로 본다
        entry = area / mask.length < 0.005 ? { empty: true } : { mask, mw, mh };
        showToast(entry.empty ? '사진에서 인물을 찾지 못했어요.' : '인물을 찾았어요.', entry.empty ? 2500 : 1200);
      } catch (err) {
        console.error('인물 인식 실패', err);
        entry = { failed: true };
        showToast('인물 인식을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.', 3000);
      }
      personMasks.set(pixels, entry);
      if (currentIndex !== -1 && images[currentIndex].originalPixels === pixels) scheduleApply();
      return entry;
    })();
    personMasks.set(pixels, job);
    return job;
  }

  // 저장 전에: 인물 아웃포커스를 쓰는 사진은 인식이 끝날 때까지 기다린다
  async function preparePersonMaskForExport(imgData) {
    const s = imgData.settings || {};
    if (s.focusShape === 'person' && Number(s.focusBlur) > 0) await ensurePersonMask(imgData.originalPixels);
  }

  // person: 인물 모양일 때 { mask, mw, mh } (사람일 확률 0~1, 줄인 크기)
  function applyFocusBlur(pixels, w, h, amount, shape, range, centerX, centerY, person = null) {
    const diag = Math.hypot(w, h);
    const maxR = amount * 0.015 * diag;
    if (maxR < 0.5) return;
    const f = Math.max(2, Math.min(8, Math.round(maxR / 4)));
    const sw = Math.ceil(w / f), sh = Math.ceil(h / f), n = sw * sh;
    const count = getScratch('focusCount', Float32Array, n, true);
    const l1 = [0, 1, 2, 3].map((c) => getScratch('focusL1_' + c, Float32Array, n, true));
    const colIndex = getScratch('focusColIndex', Int32Array, w);
    for (let x = 0; x < w; x++) colIndex[x] = (x / f) | 0;

    // 인물 마스크 좌표 (원래 크기 x·y → 마스크 칸): 가까운 칸과, 부드러운 경계용 네 칸 섞기
    let pMask = null, pmw = 0, pmh = 0, pmx = null, pmx1 = null, pmtx = null;
    if (person) {
      pMask = person.mask; pmw = person.mw; pmh = person.mh;
      pmx = getScratch('focusPmx', Int32Array, w); pmx1 = getScratch('focusPmx1', Int32Array, w); pmtx = getScratch('focusPmtx', Float32Array, w);
      for (let x = 0; x < w; x++) {
        const fxp = Math.min(pmw - 1, Math.max(0, ((x + 0.5) * pmw) / w - 0.5));
        pmx[x] = fxp | 0; pmx1[x] = Math.min(pmw - 1, pmx[x] + 1); pmtx[x] = fxp - pmx[x];
      }
    }

    // 줄이기: 칸마다 투명도를 곱한 색의 평균.
    // 인물 모양이면 사람일수록 무게를 빼서 배경 색만 흐린다 (사람 색이 배경으로 번져 생기는 테두리 방지)
    for (let y = 0; y < h; y++) {
      const rowBase = ((y / f) | 0) * sw;
      const pRow = pMask ? Math.min(pmh - 1, ((y + 0.5) * pmh / h) | 0) * pmw : 0;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4, si = rowBase + colIndex[x];
        let a = pixels[i + 3] / 255;
        if (pMask) a *= 1 - pMask[pRow + pmx[x]];
        l1[0][si] += pixels[i] * a; l1[1][si] += pixels[i + 1] * a; l1[2][si] += pixels[i + 2] * a; l1[3][si] += a;
        count[si]++;
      }
    }
    const l2 = [0, 1, 2, 3].map((c) => getScratch('focusL2_' + c, Float32Array, n));
    for (let c = 0; c < 4; c++) {
      const src = l1[c], dstPlane = l2[c];
      for (let i = 0; i < n; i++) { src[i] /= count[i] || 1; dstPlane[i] = src[i]; }
    }
    const r1 = Math.max(1, Math.round((0.4 * maxR) / f)), r2 = Math.max(1, Math.round(maxR / f));
    for (let c = 0; c < 4; c++) { blurPlane(l1[c], sw, sh, r1); blurPlane(l2[c], sw, sh, r2); }

    // 마스크 (0 = 선명, 1 = 가장 흐림)
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const cx = centerX * w, cy = centerY * h, half = diag / 2;
    const isTilt = shape === 'tilt';
    const isPerson = !!pMask;
    const edge0 = isTilt ? 0.03 + 0.3 * range : 0.05 + 0.6 * range;
    const edge1 = edge0 + (isTilt ? 0.2 : 0.25);

    const ix0 = getScratch('focusIx0', Int32Array, w), ix1 = getScratch('focusIx1', Int32Array, w), itx = getScratch('focusItx', Float32Array, w);
    for (let x = 0; x < w; x++) {
      const fxp = Math.min(sw - 1, Math.max(0, (x + 0.5) / f - 0.5));
      ix0[x] = fxp | 0; ix1[x] = Math.min(sw - 1, ix0[x] + 1); itx[x] = fxp - ix0[x];
    }
    const sample = (planes, a, b, c, d, wa, wb, wc, wd, out) => {
      for (let k = 0; k < 4; k++) { const p = planes[k]; out[k] = p[a] * wa + p[b] * wb + p[c] * wc + p[d] * wd; }
    };
    const s1 = [0, 0, 0, 0], s2 = [0, 0, 0, 0];
    for (let y = 0; y < h; y++) {
      const rowMask = isTilt ? smooth(edge0, edge1, Math.abs(y - cy) / h) : 0;
      if (isTilt && rowMask <= 0) continue;
      const fy = Math.min(sh - 1, Math.max(0, (y + 0.5) / f - 0.5));
      const y0 = fy | 0, y1 = Math.min(sh - 1, y0 + 1), ty = fy - y0;
      const row0 = y0 * sw, row1 = y1 * sw;
      const dy = (y - cy) / half;
      let pr0 = 0, pr1 = 0, pty = 0;
      if (isPerson) {
        const fyp = Math.min(pmh - 1, Math.max(0, ((y + 0.5) * pmh) / h - 0.5));
        const py0 = fyp | 0;
        pr0 = py0 * pmw; pr1 = Math.min(pmh - 1, py0 + 1) * pmw; pty = fyp - py0;
      }
      for (let x = 0; x < w; x++) {
        let m = rowMask;
        if (isPerson) {
          // 사람일 확률을 네 칸 섞어 읽고, 사람이면 선명(0), 배경이면 흐림(1)
          const tx0 = pmtx[x], x0 = pmx[x], x1 = pmx1[x];
          const conf = (pMask[pr0 + x0] * (1 - tx0) + pMask[pr0 + x1] * tx0) * (1 - pty)
            + (pMask[pr1 + x0] * (1 - tx0) + pMask[pr1 + x1] * tx0) * pty;
          m = 1 - smooth(0.2, 0.8, conf);
          if (m <= 0) continue;
        } else if (!isTilt) {
          const dx = (x - cx) / half;
          m = smooth(edge0, edge1, Math.sqrt(dx * dx + dy * dy));
          if (m <= 0) continue;
        }
        const i = (y * w + x) * 4;
        if (pixels[i + 3] === 0) continue;
        const tx = itx[x];
        const a = row0 + ix0[x], b = row0 + ix1[x], c = row1 + ix0[x], d = row1 + ix1[x];
        const wa = (1 - tx) * (1 - ty), wb = tx * (1 - ty), wc = (1 - tx) * ty, wd = tx * ty;
        sample(l1, a, b, c, d, wa, wb, wc, wd, s1);
        sample(l2, a, b, c, d, wa, wb, wc, wd, s2);
        // 투명도를 곱했던 값을 되돌린다
        const k1 = s1[3] > 0 ? 1 / s1[3] : 0, k2 = s2[3] > 0 ? 1 / s2[3] : 0;
        for (let ch = 0; ch < 3; ch++) {
          const orig = pixels[i + ch];
          const v1 = k1 ? s1[ch] * k1 : orig, v2 = k2 ? s2[ch] * k2 : v1;
          pixels[i + ch] = m < 0.5 ? orig + (v1 - orig) * (m * 2) : v1 + (v2 - v1) * ((m - 0.5) * 2);
        }
      }
    }
  }

  // 블룸·할레이션에 쓰는 밝기별 비율표 (픽셀마다 함수를 부르지 않도록)
  let glowMaskTables = null;
  function getGlowMaskTables() {
    if (glowMaskTables) return glowMaskTables;
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const bloomMask = new Float32Array(256), haloMask = new Float32Array(256), selfMask = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      bloomMask[i] = smooth(0.6, 1.0, l);   // 블룸: 밝은 곳(60% 이상)
      haloMask[i] = smooth(0.75, 0.95, l);  // 할레이션 광원: 아주 밝은 곳
      selfMask[i] = smooth(0.55, 0.9, l);   // 할레이션을 빼 줄 밝은 픽셀
    }
    glowMaskTables = { bloomMask, haloMask, selfMask };
    return glowMaskTables;
  }

  // 블룸·할레이션: 긴 변 약 512px로 줄인 지도에서 번짐을 계산하고, 원래 크기로 늘려 섞는다.
  // 반경은 사진 대각선 비율이라 미리보기와 내보내기 결과가 같다.
  function applyGlow(pixels, w, h, bloomAmount, halationAmount) {
    const f = Math.max(1, Math.ceil(Math.max(w, h) / 512));
    const sw = Math.ceil(w / f), sh = Math.ceil(h / f);
    const n = sw * sh;
    const { bloomMask, haloMask, selfMask } = getGlowMaskTables();
    const count = getScratch('glowCount', Float32Array, n, true);
    const colIndex = getScratch('glowColIndex', Int32Array, w);
    for (let x = 0; x < w; x++) colIndex[x] = (x / f) | 0;
    const bloomR = bloomAmount > 0 ? getScratch('bloomR', Float32Array, n, true) : null;
    const bloomG = bloomAmount > 0 ? getScratch('bloomG', Float32Array, n, true) : null;
    const bloomB = bloomAmount > 0 ? getScratch('bloomB', Float32Array, n, true) : null;
    const halo = halationAmount > 0 ? getScratch('halo', Float32Array, n, true) : null;

    // 줄이기: 칸마다 평균
    for (let y = 0; y < h; y++) {
      const rowBase = ((y / f) | 0) * sw;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const si = rowBase + colIndex[x];
        const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
        const li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
        count[si]++;
        if (bloomR) {
          const m = bloomMask[li];
          if (m > 0) { bloomR[si] += r * m; bloomG[si] += g * m; bloomB[si] += b * m; }
        }
        if (halo) halo[si] += haloMask[li];
      }
    }
    for (let i = 0; i < n; i++) {
      const c = count[i] || 1;
      if (bloomR) { bloomR[i] /= c; bloomG[i] /= c; bloomB[i] /= c; }
      if (halo) halo[i] /= c;
    }

    const diag = Math.hypot(sw, sh);
    if (bloomR) {
      const radius = Math.max(1, Math.round(diag * 0.012)); // 상자 3번 ≈ 대각선 2% 정도로 퍼진다
      blurPlane(bloomR, sw, sh, radius); blurPlane(bloomG, sw, sh, radius); blurPlane(bloomB, sw, sh, radius);
    }
    if (halo) blurPlane(halo, sw, sh, Math.max(1, Math.round(diag * 0.005)));

    // 늘려서 섞기 (이중선형)
    const bloomMix = 0.75 * bloomAmount;
    const haloMix = 1.1 * halationAmount * 255;
    // 가로 위치별 칸 번호와 가중치는 모든 줄에서 같으므로 한 번만 계산
    const ix0 = getScratch('glowIx0', Int32Array, w), ix1 = getScratch('glowIx1', Int32Array, w), itx = getScratch('glowItx', Float32Array, w);
    for (let x = 0; x < w; x++) {
      const fxp = Math.min(sw - 1, Math.max(0, (x + 0.5) / f - 0.5));
      ix0[x] = fxp | 0; ix1[x] = Math.min(sw - 1, ix0[x] + 1); itx[x] = fxp - ix0[x];
    }
    for (let y = 0; y < h; y++) {
      const fy = Math.min(sh - 1, Math.max(0, (y + 0.5) / f - 0.5));
      const y0 = fy | 0, y1 = Math.min(sh - 1, y0 + 1), ty = fy - y0;
      const row0 = y0 * sw, row1 = y1 * sw;
      for (let x = 0; x < w; x++) {
        const tx = itx[x];
        const a = row0 + ix0[x], b = row0 + ix1[x], c = row1 + ix0[x], d = row1 + ix1[x];
        const wa = (1 - tx) * (1 - ty), wb = tx * (1 - ty), wc = (1 - tx) * ty, wd = tx * ty;
        const i = (y * w + x) * 4;
        let r = pixels[i], g = pixels[i + 1], bl = pixels[i + 2];
        if (bloomR) {
          // 스크린 섞기: 밝게만 하고 하얗게 날아가지는 않는다
          const gr = (bloomR[a] * wa + bloomR[b] * wb + bloomR[c] * wc + bloomR[d] * wd) * bloomMix;
          const gg = (bloomG[a] * wa + bloomG[b] * wb + bloomG[c] * wc + bloomG[d] * wd) * bloomMix;
          const gb = (bloomB[a] * wa + bloomB[b] * wb + bloomB[c] * wc + bloomB[d] * wd) * bloomMix;
          r = 255 - (255 - r) * (255 - gr) / 255;
          g = 255 - (255 - g) * (255 - gg) / 255;
          bl = 255 - (255 - bl) * (255 - gb) / 255;
        }
        if (halo) {
          // 붉은 주황 번짐을 더한다. 실제 필름처럼 빛 "바깥"에만 생기도록,
          // 이 픽셀 자체가 아주 밝은 곳이면 빼 준다 (안 그러면 밝은 하늘이 분홍색이 된다)
          let li = (0.2126 * r + 0.7152 * g + 0.0722 * bl) | 0;
          if (li > 255) li = 255;
          const self = selfMask[li];
          const hv = (halo[a] * wa + halo[b] * wb + halo[c] * wc + halo[d] * wd) * haloMix * (1 - self);
          r += hv * 0.55;
          g += hv * 0.16;
          bl += hv * 0.04;
        }
        pixels[i] = r; pixels[i + 1] = g; pixels[i + 2] = bl;
      }
    }
  }

  // 휘도 곡선: 그림자 봉우리(밝기 25%)는 올리고 하이라이트 봉우리(75%)는 누른다.
  // 0과 255 끝점은 0이라 검정·흰색은 그대로이고, 중간 밝기는 거의 그대로다.
  let brillianceTableCache = { amount: -1, table: null };
  function getBrillianceTable(amount) {
    if (brillianceTableCache.amount === amount) return brillianceTableCache.table;
    const table = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const l = i / 255;
      const shadow = 9.48 * l * (1 - l) ** 3; // 최대 1 (l = 0.25)
      const highlight = 9.48 * l ** 3 * (1 - l); // 최대 1 (l = 0.75)
      table[i] = amount * (0.18 * shadow - 0.15 * highlight) * 255;
    }
    brillianceTableCache = { amount, table };
    return table;
  }

  // options.previewScale: 작게 그리는 미리보기 배율(그레인 블록 크기를 맞춘다)
  // options.skipOverlay: 글자 오버레이를 그리지 않는다 (미리보기에서는 원래 크기로 따로 그린다)
  function renderImageToContext(targetCtx, imgData, w, h, isExport = false, overlayData = null, options = {}) {
    // 0. Bypass Mode (only for main canvas interaction, not export)
    if (isBypassMode && !isExport) {
      targetCtx.putImageData(imgData.originalPixels, 0, 0);
      return;
    }

    // 1. Prepare Source Data
    // We use a shared buffer to avoid creating new ImageData every frame if possible
    // But since we modify pixels, we need a fresh copy from originalPixels
    const srcData = imgData.originalPixels.data;
    // 결과를 담을 ImageData도 크기가 같으면 다시 쓴다. 아래 반복문이 모든 픽셀의 RGBA를 새로 쓰므로 지난 값이 남지 않는다.
    const output = getScratchImageData(w, h);
    const dst = output.data;

    // Read settings
    const s = imgData.settings || DEFAULT_SETTINGS;

    // If exporting, use stored settings strictly. If live editing, use DOM values (which reflect current slider state).
    let bri, con, sat, temp, brl, vib, sep, fad, gIntensity, gSize, gColor, gDist, vigAmount, adjC, adjM, adjY, adjK;
    // 효과 섹션(필름 색 · 빛과 질감): 모두 0~1, 녹색 톤만 −1~1
    let fx;

    if (isExport) {
        bri = parseInt(s.brightness); 
        con = parseInt(s.contrast);
        sat = parseInt(s.saturation);
        temp = parseInt(s.temperature);
        brl = (parseInt(s.brilliance) || 0) / 100;
        vib = (parseInt(s.vibrance) || 0) / 100;
        fx = readEffectSettings((id) => s[id], s.splitToneStyle);
        sep = parseInt(s.sepia) / 100;
        fad = parseInt(s.fade) / 100;
        gIntensity = parseInt(s.grainIntensity) / 100;
        gSize = parseInt(s.grainSize);
        gColor = (parseInt(s.grainColor) || 0) / 100;
        gDist = (parseInt(s.grainDistribution) || 0) / 100;
        vigAmount = parseInt(s.vignette);
        adjC = parseInt(s.cyan) / 100;
        adjM = parseInt(s.magenta) / 100;
        adjY = parseInt(s.yellow) / 100;
        adjK = parseInt(s.key) / 100;
    } else {
        bri = parseInt(brightness.value); 
        con = parseInt(contrast.value);
        sat = parseInt(saturation.value);
        temp = parseInt(temperature.value);
        brl = parseInt(brilliance.value) / 100;
        vib = parseInt(vibrance.value) / 100;
        fx = readEffectSettings((id) => document.getElementById(id).value, currentSplitToneStyle);
        sep = parseInt(sepia.value) / 100;
        fad = parseInt(fade.value) / 100;
        gIntensity = parseInt(grainIntensity.value) / 100;
        gSize = parseInt(grainSize.value);
        // 작게 그릴 때는 그레인 블록도 같은 비율로 줄여, 화면 크기로 늘렸을 때 입자 크기가 같게 보이게 한다
        if (options.previewScale) gSize = Math.max(1, Math.round(gSize * options.previewScale));
        gColor = parseInt(grainColor.value) / 100;
        gDist = parseInt(grainDistribution.value) / 100;
        vigAmount = parseInt(vignette.value);
        adjC = parseInt(cyan.value) / 100;
        adjM = parseInt(magenta.value) / 100;
        adjY = parseInt(yellow.value) / 100;
        adjK = parseInt(key.value) / 100;
    }

    // Contrast factor
    const contrastFactor = (259 * (con + 255)) / (255 * (259 - con));

    // 휘도: 밝기별로 더할 양 (그림자는 올리고 하이라이트는 누른다)
    const brillianceTable = brl > 0 ? getBrillianceTable(brl) : null;

    // 필름 색 준비
    const filmColorActive = fx.rolloff > 0 || fx.splitTone > 0 || fx.greenTone !== 0 || fx.blueTone !== 0 || fx.density > 0
      || fx.purple > 0 || fx.pink > 0 || fx.vivid > 0 || fx.negative > 0;
    const negativeTable = fx.negative > 0 ? getNegativeTable(fx.negative) : null;
    const fxNegative = fx.negative;
    // 네거티브: 초록은 청록·올리브 쪽으로 +20°, 빨강은 자주 쪽으로 −10° (세기에 비례)
    const negGreenMatrix = fx.negative > 0 ? getHueRotateMatrix(20 * fx.negative) : null;
    const negRedMatrix = fx.negative > 0 ? getHueRotateMatrix(-10 * fx.negative) : null;
    const vividTable = fx.vivid > 0 ? getVividTable(fx.vivid) : null;
    const fxVivid = fx.vivid;
    // 비비드의 초록은 녹색 톤처럼 에메랄드 쪽으로 최대 25° 돌려 살린다
    const vividGreenMatrix = fx.vivid > 0 ? getHueRotateMatrix(25 * fx.vivid) : null;
    const purpleTable = fx.purple > 0 || fx.pink > 0 ? getPurpleTable(fx.purple, fx.pink) : null;
    const rolloffTable = fx.rolloff > 0 ? getRolloffTable(fx.rolloff) : null;
    const splitColors = SPLIT_TONE_STYLES[fx.splitToneStyle] || SPLIT_TONE_STYLES['teal-orange'];
    const splitWeights = fx.splitTone > 0 ? getSplitToneWeights() : null;
    // 녹색 톤: 최대 45° 돌리고, 청록 쪽(+)은 최대 12% 어둡게, 노란 쪽(−)은 최대 6% 밝게
    // 녹색 톤(두 번째 조정, 사용자: 아직 미미하다): 최대 65° 돌리고,
    // 청록 쪽(+)은 최대 20% 어둡게, 노란 쪽(−)은 최대 10% 밝게, 둘 다 초록 채도 +20%
    const greenMatrix = fx.greenTone !== 0 ? getHueRotateMatrix(fx.greenTone * 65) : null;
    const greenToneLight = fx.greenTone > 0 ? -0.2 * fx.greenTone : -0.1 * fx.greenTone;
    const greenToneSat = 0.2 * Math.abs(fx.greenTone);
    // 녹색 톤(세 번째 조정, 사용자: 보라빛처럼 사진 전체에서 녹색 느낌이 나게): 밝기별 녹색 빛도 입힌다
    const greenTintTable = fx.greenTone !== 0 ? getGreenTintTable(fx.greenTone) : null;
    // 푸른 톤: 녹색 톤과 같은 방식. 파란 색상(하늘·물)을 +는 하늘빛(시안) 쪽으로 최대 25°, −는 남색 쪽으로 최대 18° 돌리고
    // (남색 쪽을 25°까지 돌리면 하늘이 보랏빛이 된다) 채도 +15%, 남색 쪽은 최대 10% 짙게.
    // 그리고 사진 전체에 밝기별 푸른 빛을 입힌다.
    const blueMatrix = fx.blueTone !== 0 ? getHueRotateMatrix((fx.blueTone > 0 ? -25 : -18) * fx.blueTone) : null;
    const blueToneSat = 0.15 * Math.abs(fx.blueTone);
    const blueToneLight = fx.blueTone < 0 ? 0.1 * fx.blueTone : 0;
    const blueTintTable = fx.blueTone !== 0 ? getBlueTintTable(fx.blueTone) : null;
    // 반복문 안에서 객체를 찾지 않도록 지역 변수로 꺼내 둔다
    // 스플릿 톤(사용자: 100이 약하다): 세기를 s·(1+s)로 키운다. 50이면 0.75배, 100이면 2배로
    // 낮은 값은 크게 안 바뀌고 끝으로 갈수록 드라마틱해진다.
    const fxDensity = fx.density, fxSplit = fx.splitTone * (1 + fx.splitTone);
    const splitSR = splitColors.shadow[0], splitSG = splitColors.shadow[1], splitSB = splitColors.shadow[2];
    const splitHR = splitColors.highlight[0], splitHG = splitColors.highlight[1], splitHB = splitColors.highlight[2];
    const splitShadowW = splitWeights ? splitWeights.shadowW : null, splitHighW = splitWeights ? splitWeights.highW : null;

    // Film tone (preset-only): split toning weights + per-channel curves
    const tone = isExport ? pickTone(s) : currentTone;
    const toneActive = hasTone(tone);
    let toneAddR, toneAddG, toneAddB, curveR, curveG, curveB;
    if (toneActive) {
      ({ addR: toneAddR, addG: toneAddG, addB: toneAddB, curveR, curveG, curveB } = getToneTables(tone));
    }

    for (let i = 0; i < srcData.length; i += 4) {
      let r = srcData[i];
      let g = srcData[i + 1];
      let b = srcData[i + 2];

      // 1. Brightness
      r += bri * BRIGHTNESS_STEP;
      g += bri * BRIGHTNESS_STEP;
      b += bri * BRIGHTNESS_STEP;

      // 2. Contrast
      r = contrastFactor * (r - 128) + 128;
      g = contrastFactor * (g - 128) + 128;
      b = contrastFactor * (b - 128) + 128;

      // 2.5 휘도: 세 채널에 같은 양을 더해 색은 그대로 두고 명암만 바꾼다
      if (brillianceTable) {
        let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
        if (li < 0) li = 0; else if (li > 255) li = 255;
        const add = brillianceTable[li];
        r += add;
        g += add;
        b += add;
      }

      // 3. Temperature
      if (temp !== 0) {
        const t = temp * 0.8;
        r += t;
        b -= t;
      }

      // 4. Saturation
      if (sat !== 0) {
        const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const s = 1 + sat / 100;
        r = gray + s * (r - gray);
        g = gray + s * (g - gray);
        b = gray + s * (b - gray);
      }

      // 4.5 생동감: 채도와 같은 계산이지만 옅은 색일수록 많이, 피부색은 절반만 바꾼다
      if (vib !== 0) {
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const chroma = Math.min(1, Math.max(0, (max - min) / 255));
        let amount = vib * (1 - chroma);
        if (r > g && g > b) {
          // 주황 계열(피부색)일수록 1에 가깝다
          const hueRatio = (g - b) / (r - b);
          const skin = Math.max(0, 1 - Math.abs(hueRatio - 0.5) * 4);
          amount *= 1 - 0.5 * skin;
        }
        const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const k = 1 + amount;
        r = gray + k * (r - gray);
        g = gray + k * (g - gray);
        b = gray + k * (b - gray);
      }

      // 5. Sepia
      if (sep > 0) {
        const sr = r * 0.393 + g * 0.769 + b * 0.189;
        const sg = r * 0.349 + g * 0.686 + b * 0.168;
        const sb = r * 0.272 + g * 0.534 + b * 0.131;
        r = r + (sr - r) * sep;
        g = g + (sg - g) * sep;
        b = b + (sb - b) * sep;
      }

      // 6. Fade
      if (fad > 0) {
        const fadeAmount = fad * 60;
        r = r + (fadeAmount - r) * fad * 0.5;
        g = g + (fadeAmount - g) * fad * 0.5;
        b = b + (fadeAmount - b) * fad * 0.5;
      }

      // 6.5 CMYK
      if (adjC !== 0 || adjM !== 0 || adjY !== 0 || adjK !== 0) {
        let r0 = r / 255, g0 = g / 255, b0 = b / 255;
        let k = 1 - Math.max(r0, g0, b0);
        let c = (1 - r0 - k) / (1 - k) || 0;
        let m = (1 - g0 - k) / (1 - k) || 0;
        let y = (1 - b0 - k) / (1 - k) || 0;

        c = Math.min(1, Math.max(0, c + adjC));
        m = Math.min(1, Math.max(0, m + adjM));
        y = Math.min(1, Math.max(0, y + adjY));
        k = Math.min(1, Math.max(0, k + adjK));

        r = 255 * (1 - c) * (1 - k);
        g = 255 * (1 - m) * (1 - k);
        b = 255 * (1 - y) * (1 - k);
      }

      // 6.7 필름 색 (효과 섹션). 프리셋 필름 톤보다 먼저 적용한다.
      if (filmColorActive) {
        // 색 농도: 색을 진하게 하면서 색이 진한 곳일수록 밝기를 눌러 무겁게
        if (fxDensity > 0) {
          const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
          let chroma = (max - min) / 255;
          if (chroma > 1) chroma = 1;
          const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          const k = 1 + 0.35 * fxDensity;
          const dark = 1 - 0.22 * fxDensity * chroma;
          r = (gray + k * (r - gray)) * dark;
          g = (gray + k * (g - gray)) * dark;
          b = (gray + k * (b - gray)) * dark;
        }
        // 녹색 톤: 녹색 계열(색상 약 50°~170°, 올리브·노란 녹색 포함)만 색상을 돌린다. +는 청록 쪽, −는 노란 쪽.
        // 실제 풀·나무는 옅고 어두운 초록이 많아서, 색이 옅어도 충분히 바뀌게 한다.
        // 피부(색상 20~40°)와 노랑(60° 부근)은 가장자리라 거의 바뀌지 않는다.
        if (greenMatrix && g > b) {
          const max = r > g ? r : g;
          const min = b;
          const d = max - min;
          if (d > 3) {
            // 초록이 가장 크면 120° 쪽, 빨강이 가장 크면(노란 녹색·올리브) 60° 아래쪽
            const hue = max === g ? 60 * ((b - r) / d) + 120 : 60 * ((g - b) / d);
            let wgt = Math.max(0, 1 - Math.abs(hue - 110) / 60);
            wgt = wgt * wgt * (3 - 2 * wgt) * Math.min(1, d / 12);
            if (wgt > 0) {
              const m = greenMatrix;
              const nr = m[0] * r + m[1] * g + m[2] * b;
              const ng = m[3] * r + m[4] * g + m[5] * b;
              const nb = m[6] * r + m[7] * g + m[8] * b;
              r += (nr - r) * wgt; g += (ng - g) * wgt; b += (nb - b) * wgt;
              // 색을 진하게 한 뒤 청록 쪽은 어둡고 깊게, 노란 쪽은 밝게
              const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
              const ks = 1 + greenToneSat * wgt;
              const tone = 1 + greenToneLight * wgt;
              r = (gray + ks * (r - gray)) * tone;
              g = (gray + ks * (g - gray)) * tone;
              b = (gray + ks * (b - gray)) * tone;
            }
          }
        }
        // 녹색 톤 전체 빛: 색상과 상관없이 모든 픽셀에 밝기별로 녹색을 더한다 (흰색은 거의 그대로)
        if (greenTintTable) {
          let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
          if (li < 0) li = 0; else if (li > 255) li = 255;
          const o = li * 3;
          r += greenTintTable[o]; g += greenTintTable[o + 1]; b += greenTintTable[o + 2];
        }
        // 푸른 톤: 파란 계열(색상 약 160°~260°)만 색상을 돌린다. 피부·초록·빨강은 범위 밖이라 그대로.
        if (blueMatrix && b > r) {
          const max = g > b ? g : b;
          const min = r;
          const d = max - min;
          if (d > 3) {
            const hue = max === b ? 60 * ((r - g) / d) + 240 : 60 * ((b - r) / d) + 120;
            let wgt = Math.max(0, 1 - Math.abs(hue - 210) / 50);
            wgt = wgt * wgt * (3 - 2 * wgt) * Math.min(1, d / 12);
            if (wgt > 0) {
              const m = blueMatrix;
              const nr = m[0] * r + m[1] * g + m[2] * b;
              const ng = m[3] * r + m[4] * g + m[5] * b;
              const nb = m[6] * r + m[7] * g + m[8] * b;
              r += (nr - r) * wgt; g += (ng - g) * wgt; b += (nb - b) * wgt;
              const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
              const ks = 1 + blueToneSat * wgt;
              const tone = 1 + blueToneLight * wgt;
              r = (gray + ks * (r - gray)) * tone;
              g = (gray + ks * (g - gray)) * tone;
              b = (gray + ks * (b - gray)) * tone;
            }
          }
        }
        // 푸른 톤 전체 빛: 모든 픽셀에 밝기별로 푸른색을 더한다 (흰색은 거의 그대로)
        if (blueTintTable) {
          let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
          if (li < 0) li = 0; else if (li > 255) li = 255;
          const o = li * 3;
          r += blueTintTable[o]; g += blueTintTable[o + 1]; b += blueTintTable[o + 2];
        }
        // 비비드: 중간 톤 S자 대비 + 빨강·초록만 진하고 짙게 (피부색은 빨강 범위 밖이라 거의 그대로)
        if (vividTable) {
          let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
          if (li < 0) li = 0; else if (li > 255) li = 255;
          const add = vividTable[li];
          r += add; g += add; b += add;
          const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
          const d = max - min;
          if (d > 3) {
            let hue;
            if (max === r) { hue = 60 * ((g - b) / d); if (hue < 0) hue += 360; }
            else if (max === g) hue = 60 * ((b - r) / d) + 120;
            else hue = 60 * ((r - g) / d) + 240;
            // 빨강: 355° 중심 ±28° (0° 넘어가는 부분 포함)
            // 초록: 녹색 톤과 같은 범위(110° 중심 ±60°, 올리브·노란 녹색 포함), 옅은 초록도 충분히
            const redDist = Math.min(Math.abs(hue - 355), 360 - Math.abs(hue - 355));
            let wr = Math.max(0, 1 - redDist / 28); wr = wr * wr * (3 - 2 * wr);
            let wg = Math.max(0, 1 - Math.abs(hue - 110) / 60); wg = wg * wg * (3 - 2 * wg);
            wr *= d < 25 ? d / 25 : 1;
            wg *= d < 12 ? d / 12 : 1;
            if (wg > 0) {
              // 초록을 에메랄드 쪽으로 돌린다
              const m = vividGreenMatrix;
              const nr = m[0] * r + m[1] * g + m[2] * b, ng = m[3] * r + m[4] * g + m[5] * b, nb = m[6] * r + m[7] * g + m[8] * b;
              r += (nr - r) * wg; g += (ng - g) * wg; b += (nb - b) * wg;
            }
            if (wr > 0 || wg > 0) {
              // 빨강 채도 +35%·8% 짙게, 초록 채도 +50%·10% 짙게
              const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
              const k = 1 + fxVivid * (0.35 * wr + 0.5 * wg);
              const deepen = 1 - fxVivid * (0.08 * wr + 0.1 * wg);
              r = (gray + k * (r - gray)) * deepen;
              g = (gray + k * (g - gray)) * deepen;
              b = (gray + k * (b - gray)) * deepen;
            }
          }
        }
        // 네거티브: 단단한 명암 + 그림자 청록·밝은 곳 크림 → 전체 채도 낮춤 → 초록·빨강 색상 이동
        if (negativeTable) {
          let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
          if (li < 0) li = 0; else if (li > 255) li = 255;
          const o = li * 3;
          r += negativeTable[o]; g += negativeTable[o + 1]; b += negativeTable[o + 2];
          const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
          const d = max - min;
          let wr = 0, wg = 0;
          if (d > 3) {
            let hue;
            if (max === r) { hue = 60 * ((g - b) / d); if (hue < 0) hue += 360; }
            else if (max === g) hue = 60 * ((b - r) / d) + 120;
            else hue = 60 * ((r - g) / d) + 240;
            const redDist = Math.min(Math.abs(hue - 355), 360 - Math.abs(hue - 355));
            wr = Math.max(0, 1 - redDist / 25); wr = wr * wr * (3 - 2 * wr);
            wg = Math.max(0, 1 - Math.abs(hue - 115) / 50); wg = wg * wg * (3 - 2 * wg);
            const chromaW = d < 20 ? d / 20 : 1;
            wr *= chromaW; wg *= chromaW;
          }
          // 채도: 전체 −25%, 초록은 −15% 더
          const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          const k = 1 - fxNegative * (0.25 + 0.15 * wg);
          r = gray + k * (r - gray); g = gray + k * (g - gray); b = gray + k * (b - gray);
          if (wg > 0) {
            const m = negGreenMatrix;
            const nr = m[0] * r + m[1] * g + m[2] * b, ng = m[3] * r + m[4] * g + m[5] * b, nb = m[6] * r + m[7] * g + m[8] * b;
            r += (nr - r) * wg; g += (ng - g) * wg; b += (nb - b) * wg;
          }
          if (wr > 0) {
            const m = negRedMatrix;
            const nr = m[0] * r + m[1] * g + m[2] * b, ng = m[3] * r + m[4] * g + m[5] * b, nb = m[6] * r + m[7] * g + m[8] * b;
            const deepen = 1 - 0.06 * fxNegative * wr;
            r = (r + (nr - r) * wr) * deepen; g = (g + (ng - g) * wr) * deepen; b = (b + (nb - b) * wr) * deepen;
          }
        }
        // 보라빛·핑크 보라: 밝기별로 정해 둔 색을 더한다 (보라빛은 그림자 쪽, 핑크 보라는 밝은 쪽)
        if (purpleTable) {
          let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
          if (li < 0) li = 0; else if (li > 255) li = 255;
          const o = li * 3;
          r += purpleTable[o];
          g += purpleTable[o + 1];
          b += purpleTable[o + 2];
        }
        // 스플릿 톤: 그림자와 밝은 부분에 정해진 두 색을 입힌다
        if (splitShadowW) {
          let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
          if (li < 0) li = 0; else if (li > 255) li = 255;
          const sw = splitShadowW[li] * fxSplit;
          const hw = splitHighW[li] * fxSplit;
          r += splitSR * sw + splitHR * hw;
          g += splitSG * sw + splitHG * hw;
          b += splitSB * sw + splitHB * hw;
        }
        // 하이라이트 롤오프: 밝은 부분을 어깨 곡선으로 부드럽게 눌러 하얗게 잘리지 않게
        if (rolloffTable) {
          // 채널마다 따로 누르면 밝은 채널(피부의 빨강, 하늘의 파랑)만 눌려 색이 회색으로 바랜다.
          // 그래서 밝기에만 곡선을 걸고, 세 채널을 같은 비율로 줄여 색은 유지한다.
          let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
          if (li < 0) li = 0; else if (li > 255) li = 255;
          if (li > ROLLOFF_KNEE * 255) {
            const ratio = rolloffTable.curve[li] / li;
            r *= ratio; g *= ratio; b *= ratio;
            // 밝은 곳은 색을 빼고 크림빛을 얹어 하얗게 "넘어가는" 매트한 하이라이트로
            const lum = rolloffTable.curve[li];
            const k = rolloffTable.desat[li];
            if (k > 0) {
              r += (lum - r) * k;
              g += (lum - g) * k;
              b += (lum - b) * k;
            }
            const wm = rolloffTable.warm[li];
            r += 6 * wm; g += 3 * wm; b -= 5 * wm;
          }
        }
      }

      // 6.6 Film tone: tint shadows/highlights by brightness, then tone curves
      if (toneActive) {
        let li = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;
        if (li < 0) li = 0; else if (li > 255) li = 255;
        r += toneAddR[li];
        g += toneAddG[li];
        b += toneAddB[li];
        // Curves are 0..255 byte tables, so they double as the final clamp
        dst[i] = curveR[r <= 0 ? 0 : (r >= 255 ? 255 : r | 0)];
        dst[i + 1] = curveG[g <= 0 ? 0 : (g >= 255 ? 255 : g | 0)];
        dst[i + 2] = curveB[b <= 0 ? 0 : (b >= 255 ? 255 : b | 0)];
        dst[i + 3] = srcData[i + 3];
        continue;
      }

      dst[i] = Math.min(255, Math.max(0, r));
      dst[i + 1] = Math.min(255, Math.max(0, g));
      dst[i + 2] = Math.min(255, Math.max(0, b));
      dst[i + 3] = srcData[i + 3]; // 투명도 유지
    }

    // 6.8 빛과 질감 (효과 섹션). 그레인이 번지지 않게 그레인보다 먼저.
    // 아웃포커스는 렌즈에서 생기는 흐림이라 필름 효과(해상력·번짐·그레인)보다 먼저
    if (fx.focusBlur > 0) {
      const shape = isExport ? (s.focusShape || 'circle') : currentFocusShape;
      if (shape !== 'person') {
        applyFocusBlur(dst, w, h, fx.focusBlur, shape, fx.focusRange, fx.focusX, fx.focusY);
      } else {
        // 인물 인식 결과는 원본 픽셀 기준 (작은 미리보기는 personMaskKey로 원본을 알려 준다)
        const maskKey = imgData.personMaskKey || imgData.originalPixels;
        const pm = personMasks.get(maskKey);
        if (pm && pm.mask) applyFocusBlur(dst, w, h, fx.focusBlur, shape, fx.focusRange, fx.focusX, fx.focusY, pm);
        else if (!pm && !isExport) ensurePersonMask(maskKey); // 끝나면 다시 그린다. 그 전엔 흐림 없이
      }
    }
    if (fx.softness > 0) applyFilmSoftness(dst, w, h, fx.softness);
    if (fx.bloom > 0 || fx.halation > 0) applyGlow(dst, w, h, fx.bloom, fx.halation);

    // 7. Grain
    if (gIntensity > 0) {
      // 내보낼 때는 그 사진에 저장된 블렌드 모드를 쓴다 (일괄 내보내기에서 다른 사진의 모드가 섞이지 않게)
      const grainBlendMode = isExport ? (s.blendMode || 'overlay') : currentBlendMode;
      applyGrain(dst, w, h, gIntensity, gSize, grainBlendMode, gColor, gDist);
    }

    // Drawing to Context
    const frame = s.frame || 'none';
    const frameEnable = s.frameEnable !== false;

    if (!frameEnable || frame === 'none') {
      targetCtx.putImageData(output, 0, 0);
    } else {
        // Reuse shared offscreen canvas for buffering the image
        const { canvas: bufferCanvas, ctx: bufferCtx } = getSharedOffscreen(w, h);
        bufferCtx.putImageData(output, 0, 0);

        // Clear target and draw background
        targetCtx.clearRect(0, 0, w, h);
        
        if (frame === 'white') {
            targetCtx.fillStyle = '#ffffff';
            targetCtx.fillRect(0, 0, w, h);
        } else if (frame === 'black') {
            targetCtx.fillStyle = '#000000';
            targetCtx.fillRect(0, 0, w, h);
        } else if (frame === 'paper' && frameTextures.paperImg) {
            const texImg = frameTextures.paperImg;
            const scale = Math.max(w / texImg.width, h / texImg.height);
            const tw = texImg.width * scale;
            const th = texImg.height * scale;
            targetCtx.drawImage(texImg, (w - tw) / 2, (h - th) / 2, tw, th);

            // Ivory tint so the texture reads clearly darker than a plain white frame
            targetCtx.save();
            targetCtx.globalCompositeOperation = 'multiply';
            targetCtx.fillStyle = 'rgba(230, 218, 190, 0.55)';
            targetCtx.fillRect(0, 0, w, h);
            targetCtx.restore();

            // Soft edge shadow for depth
            const cx = w / 2, cy = h / 2;
            const radius = Math.sqrt(cx * cx + cy * cy);
            const shadowGradient = targetCtx.createRadialGradient(cx, cy, radius * 0.5, cx, cy, radius);
            shadowGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
            shadowGradient.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
            targetCtx.fillStyle = shadowGradient;
            targetCtx.fillRect(0, 0, w, h);
        } else {
            targetCtx.fillStyle = '#ffffff';
            targetCtx.fillRect(0, 0, w, h);
        }

        const marginType = s.frameMargin || 'small';
        let marginRatio = 0.05;
        if (marginType === 'medium') marginRatio = 0.10;
        else if (marginType === 'large') marginRatio = 0.15;

        const padding = Math.min(w, h) * marginRatio;
        const boxW = w - padding * 2;
        const boxH = h - padding * 2;

        if (vigAmount > 0) {
            applyVignette(bufferCtx, w, h, vigAmount / 100);
        }

        // Fit the photo inside the frame box without distorting its aspect ratio
        const fitScale = Math.min(boxW / w, boxH / h);
        const drawW = w * fitScale;
        const drawH = h * fitScale;
        const drawX = padding + (boxW - drawW) / 2;
        const drawY = padding + (boxH - drawH) / 2;

        targetCtx.drawImage(bufferCanvas, drawX, drawY, drawW, drawH);
    }

    // 8. Vignette (if no frame)
    if ((!frameEnable || frame === 'none') && vigAmount > 0) {
      applyVignette(targetCtx, w, h, vigAmount / 100);
    }

    // 9. Text Overlay
    if (options.skipOverlay) return;
    const finalPadding = getFramePadding(s, w, h);
    
    // Use provided overlayData or fallback to global textOverlay (though passed should be preferred)
    // If overlayData is null, maybe we shouldn't draw? Or fallback?
    // In applyEffects we pass global textOverlay. In download we pass specific.
    const tOverlay = overlayData || textOverlay;
    drawTextOverlay(targetCtx, w, h, tOverlay, isExport, finalPadding);
  }

  // 프레임을 켰을 때 사진 둘레 여백 (글자 위치를 맞출 때 쓴다)
  function getFramePadding(s, w, h) {
    const frame = s.frame || 'none';
    if (s.frameEnable === false || frame === 'none') return 0;
    const marginType = s.frameMargin || 'small';
    let marginRatio = 0.05;
    if (marginType === 'medium') marginRatio = 0.10;
    else if (marginType === 'large') marginRatio = 0.15;
    return Math.min(w, h) * marginRatio;
  }

  // ===== Text Overlay Rendering =====
  function drawTextOverlay(ctx, w, h, overlayData, isForExport = false, padding = 0) {
    // Use overlayData instead of global textOverlay
    const dateText = overlayData.date;
    const noteText = overlayData.note;
    if ((!dateText || overlayData.dateEnable === false) && !noteText) return;

    ctx.save();
    const scale = Math.max(w, h) / 1200;
    const baseFontSize = Math.round(38 * scale); // Adjusted to 38
    const margin = Math.round(45 * scale);

    // 1. Draw Date
    if (dateText && overlayData.dateEnable !== false) {
      ctx.save();
      const pos = overlayData.datePos;
      const isVertical = overlayData.dateDir === 'vertical';
      
      let x, y, textAlign, textBaseline;
      if (pos === 'top-left') { x = margin + padding; y = margin + padding; textAlign = 'left'; textBaseline = 'top'; }
      else if (pos === 'top-right') { x = w - margin - padding; y = margin + padding; textAlign = 'right'; textBaseline = 'top'; }
      else if (pos === 'bottom-left') { x = margin + padding; y = h - margin - padding; textAlign = 'left'; textBaseline = 'bottom'; }
      else { x = w - margin - padding; y = h - margin - padding; textAlign = 'right'; textBaseline = 'bottom'; }
      // 글자 줄과 나란한 사진 끝(가로면 위·아래, 세로면 왼쪽·오른쪽)까지의 여백은
      // 글자 칸이 아니라 실제 숫자 모양의 끝에서 잰다. 글자 칸에는 숫자에 없는 빈 공간이 있어서,
      // 칸 기준이면 그쪽 여백만 넓어 보였다. 여기서는 사진 끝 선에 붙여 두고, 글꼴을 정한 뒤 글자 크기를 재서 옮긴다.
      const isTop = pos === 'top-left' || pos === 'top-right';
      const isRightSide = pos === 'top-right' || pos === 'bottom-right';
      if (!isVertical) {
        y = isTop ? padding : h - padding;
        textBaseline = 'alphabetic';
      } else {
        x = isRightSide ? w - padding : padding;
      }

      ctx.translate(x, y);
      if (isVertical) {
        // 왼쪽은 위→아래로 읽히게(+90°), 오른쪽은 그보다 180° 돌려 아래→위로 읽히게(-90°)
        ctx.rotate(isRightSide ? -Math.PI / 2 : Math.PI / 2);
        // Adjust for rotation. 두 방향 모두 글자 아래쪽이 가까운 사진 옆 끝을 향한다.
        if (pos === 'top-left') textAlign = 'left';
        else if (pos === 'top-right') textAlign = 'right';
        else if (pos === 'bottom-left') textAlign = 'right';
        else textAlign = 'left';
        textBaseline = 'alphabetic';
      }

      ctx.textAlign = textAlign;
      ctx.textBaseline = textBaseline;

      // 글꼴을 정한 다음 부른다: 실제 숫자 끝이 가까운 사진 끝에서 dateEdgeMargin만큼 떨어지게 옮긴다.
      // 세로는 돌린 좌표에서 글자 아래쪽이 사진 옆 끝을 향하므로, 가로의 아래쪽 위치와 같은 계산이다.
      const dateEdgeMargin = Math.round(40 * scale);
      const alignDateToEdge = (extra = 0) => {
        const m = ctx.measureText(dateText);
        if (!isVertical && isTop) ctx.translate(0, dateEdgeMargin + m.actualBoundingBoxAscent + extra);
        else ctx.translate(0, -(dateEdgeMargin + m.actualBoundingBoxDescent + extra));
      };

      if (overlayData.dateStyle === 'retro3') {
        // 레트로 3 (구 디지털): Noto Sans KR + 외곽선
        const vintageSize = Math.round(baseFontSize * 0.9);
        ctx.font = `400 ${vintageSize}px 'Noto Sans KR', sans-serif`;
        if ('letterSpacing' in ctx) ctx.letterSpacing = `${0.02}em`;
        
        ctx.strokeStyle = '#3e2723'; 
        ctx.lineWidth = Math.max(1, 3 * scale);
        alignDateToEdge(ctx.lineWidth / 2); // 외곽선 두께만큼 더 띄운다
        ctx.lineJoin = 'round';
        ctx.miterLimit = 2;
        ctx.strokeText(dateText, 0, 0);
        
        ctx.fillStyle = overlayData.dateColor; 
        ctx.globalAlpha = 1.0;
        ctx.fillText(dateText, 0, 0);
        if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; 
      } else {
        // 레트로 1 (구 필름) & 레트로 2 (사진 도트)
        // 레트로 1 (구 필름) & 레트로 2 (사진 도트)
        if (overlayData.dateStyle === 'retro2') {
            ctx.font = `700 ${baseFontSize * 1.0}px 'Doto', sans-serif`;
            if ('letterSpacing' in ctx) ctx.letterSpacing = `${0.02}em`; // Reduced letter spacing for Retro 2
        } else {
            ctx.font = `italic 400 ${baseFontSize}px 'Digital-7 Mono', 'Noto Sans KR', sans-serif`;
            if ('letterSpacing' in ctx) ctx.letterSpacing = `${0.05}em`;
        }
        alignDateToEdge();
        ctx.fillStyle = overlayData.dateColor;
        
        // 1. Core Halation (Broad soft glow) - Reduced
        ctx.shadowColor = overlayData.dateColor;
        ctx.shadowBlur = Math.max(1, 4 * scale);
        ctx.globalAlpha = 0.4;
        ctx.fillText(dateText, 0, 0);
        
        // 2. Inner halation (Medium sharpness) - Reduced
        ctx.shadowBlur = Math.max(0.5, 2 * scale);
        ctx.globalAlpha = 0.5;
        ctx.fillText(dateText, 0, 0);
        
        // 3. Sharp ink base
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1.0;
        ctx.fillText(dateText, 0, 0);

        // 4. Central light hot-spot (Bright core)
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = 0.35;
        ctx.fillText(dateText, 0, 0);
        if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; 
      }
      ctx.restore();
    }

    // 2. Draw Note
    if (noteText && overlayData.noteEnable !== false) {
      ctx.save();
      const style = overlayData.noteStyle;
      const font = overlayData.noteFont;
      
      // Font-specific scaling factors to normalize visual size
      let fontFactor = 1.0;
      if (font === 'Nanum Myeongjo') fontFactor = 0.82;
      else if (font === 'Noto Sans KR') fontFactor = 0.85;
      else if (font === 'Gamja Flower') fontFactor = 1.15;
      
      const noteScale = (overlayData.noteScale || 1.0) * fontFactor;
      const fontSize = Math.round(baseFontSize * noteScale * 1.1); // Added 1.1x global note boost
      
      let x, y, textAlign, textBaseline;
      
      if (overlayData.noteX !== null && overlayData.noteY !== null) {
        // Manual Positioning
        x = overlayData.noteX * w;
        y = overlayData.noteY * h;
        textAlign = 'center';
        textBaseline = 'middle';
      } else {
        // Preset Positioning
        const pos = overlayData.notePos;
        if (pos === 'top-left') { x = margin; y = margin; textAlign = 'left'; textBaseline = 'top'; }
        else if (pos === 'top-right') { x = w - margin; y = margin; textAlign = 'right'; textBaseline = 'top'; }
        else if (pos === 'bottom-left') { x = margin; y = h - margin; textAlign = 'left'; textBaseline = 'bottom'; }
        else { x = w - margin; y = h - margin; textAlign = 'right'; textBaseline = 'bottom'; }
      }

      ctx.translate(x, y);
      const isVertical = overlayData.noteDir === 'vertical';
      const isManualNote = overlayData.noteX !== null && overlayData.noteY !== null;
      let noteAngle = 0;
      if (isVertical) {
        // 날짜스탬프와 같은 규칙: 왼쪽은 위→아래(+90°), 오른쪽은 아래→위(-90°)로 읽히고,
        // 모서리마다 글자가 사진 안쪽으로 뻗도록 정렬한다. (직접 옮긴 노트는 가운데 기준 +90°)
        const pos = overlayData.notePos;
        const isRightSide = !isManualNote && (pos === 'top-right' || pos === 'bottom-right');
        noteAngle = isRightSide ? -Math.PI / 2 : Math.PI / 2;
        if (!isManualNote) {
          if (pos === 'top-left') { textAlign = 'left'; textBaseline = 'bottom'; }
          else if (pos === 'bottom-left') { textAlign = 'right'; textBaseline = 'bottom'; }
          else if (pos === 'top-right') { textAlign = 'right'; textBaseline = 'bottom'; }
          else { textAlign = 'left'; textBaseline = 'bottom'; }
        }
        ctx.rotate(noteAngle);
      }

      // Ensure font is ready before setting to avoid flickering fallback
      const fontString = `400 ${fontSize}px "${font}"`;
      ctx.font = fontString;
      
      // If the browser hasn't actually switched to our font yet, it might still be using the default.
      // We can check if it's already in the cache.
      ctx.font = `${fontString}, sans-serif`;
      ctx.textAlign = textAlign;
      ctx.textBaseline = textBaseline;

      const metrics = ctx.measureText(noteText);
      const pad = Math.round(8 * scale);
      const noteW = metrics.width;
      const noteH = fontSize;
      // 라벨 스타일은 글자 주변 여백을 넉넉하게 (글자 방향 padX, 그 수직 방향 padY)
      const isLabel = style === 'label';
      const padX = isLabel ? Math.round(18 * scale) : pad;
      const padY = isLabel ? Math.round(10 * scale) : Math.round(pad / 2);
      const hitPadX = padX;
      const hitPadY = Math.max(padY, isLabel ? 0 : pad);
      
      // Calculate Bounding Box (for interaction)
      let bx = 0, by = 0;
      if (textAlign === 'right') bx = -noteW;
      else if (textAlign === 'center') bx = -noteW / 2;
      
      if (textBaseline === 'bottom') by = -noteH;
      else if (textBaseline === 'middle') by = -noteH / 2;

      // Screen-space (canvas pixel) box of a local rect, accounting for the rotation
      const cosA = Math.round(Math.cos(noteAngle));
      const sinA = Math.round(Math.sin(noteAngle));
      const toScreenBox = (lx0, ly0, lx1, ly1) => {
        const xs = [], ys = [];
        [[lx0, ly0], [lx1, ly0], [lx0, ly1], [lx1, ly1]].forEach(([lx, ly]) => {
          xs.push(x + cosA * lx - sinA * ly);
          ys.push(y + sinA * lx + cosA * ly);
        });
        const minX = Math.min(...xs), minY = Math.min(...ys);
        return { x: minX, y: minY, w: Math.max(...xs) - minX, h: Math.max(...ys) - minY };
      };
      const fullBox = toScreenBox(bx - hitPadX, by - hitPadY, bx + noteW + hitPadX, by + noteH + hitPadY);
      
      // Actually, it's easier to keep the bounding box in local translated coordinates for some parts
      // but we need absolute for mouse hit testing. Let's store absolute.
      noteInteraction.boundingBox = fullBox;

      // Draw Background/Label
      if (style === 'label') {
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillRect(bx - padX, by - padY, noteW + padX * 2, noteH + padY * 2);
        ctx.fillStyle = '#ffffff';
      } else if (style === 'black') {
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 4 * scale;
      }

      ctx.fillText(noteText, 0, 0);
      ctx.shadowBlur = 0; // Reset shadow

      // Draw Editor UI (only if not exporting)
      if (!isForExport && textOverlay.showEditorUI) {
        ctx.strokeStyle = '#ef4444';
        ctx.setLineDash([10, 5]);
        ctx.lineWidth = 3;
        ctx.strokeRect(bx - padX, by - padY, noteW + padX * 2, noteH + padY * 2);
        ctx.setLineDash([]);
        
        // Resize Handle at the on-screen bottom-right corner (where the hit test looks for it)
        const hSize = 8 * scale;
        const visualBox = toScreenBox(bx - padX, by - padY, bx + noteW + padX, by + noteH + padY);
        ctx.save();
        ctx.rotate(-noteAngle);
        ctx.translate(-x, -y);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(visualBox.x + visualBox.w - hSize / 2, visualBox.y + visualBox.h - hSize / 2, hSize, hSize);
        ctx.restore();
      }

      ctx.restore();
    }

    ctx.restore();
  }

  // ===== Grain Effect =====
  // colorAmount(0~1): 0이면 흑백 점, 1이면 채널마다 따로 흔들리는 컬러 그레인.
  // distribution(0~1): 0이면 고르게, 1이면 밝은 부분일수록 그레인을 덜 넣는다(실제 필름처럼).
  function applyGrain(pixels, w, h, intensity, grainSizeVal, blendMode, colorAmount = 0, distribution = 0) {
    const len = pixels.length;
    // 색: 밝기 그레인은 그대로 두고, 세 채널 평균이 0인 색 얼룩만 더한다.
    // (채널별 노이즈를 섞어 버리면 서로 상쇄돼 그레인 자체가 약해 보인다)
    // 1.22 ≈ 1/√(2/3): 평균을 뺀 만큼 줄어든 세기를 되돌려 100일 때 밝기 그레인과 같은 크기가 되게 한다.
    const chromaScale = 255 * intensity * colorAmount * 1.22;
    const channelNoise = [0, 0, 0];

    for (let y = 0; y < h; y += grainSizeVal) {
      for (let x = 0; x < w; x += grainSizeVal) {
        // Generate a single noise value for this grain block
        const noise = (Math.random() - 0.5) * 255 * intensity;
        if (colorAmount > 0) {
          const r0 = Math.random(), r1 = Math.random(), r2 = Math.random();
          const mean = (r0 + r1 + r2) / 3;
          channelNoise[0] = noise + (r0 - mean) * chromaScale;
          channelNoise[1] = noise + (r1 - mean) * chromaScale;
          channelNoise[2] = noise + (r2 - mean) * chromaScale;
        } else {
          channelNoise[0] = channelNoise[1] = channelNoise[2] = noise;
        }

        // Apply to all pixels in this grain block
        for (let dy = 0; dy < grainSizeVal && (y + dy) < h; dy++) {
          for (let dx = 0; dx < grainSizeVal && (x + dx) < w; dx++) {
            const idx = ((y + dy) * w + (x + dx)) * 4;

            // 분포: 그레인을 넣기 전 밝기로 이 픽셀에 그레인을 얼마나 남길지 정한다.
            // 노이즈 크기가 아니라 결과 비율에 걸어야 멀티플라이처럼 노이즈 0에서도 바뀌는 모드에서 맞게 동작한다.
            let weight = 1;
            if (distribution > 0) {
              const lum = (0.2126 * pixels[idx] + 0.7152 * pixels[idx + 1] + 0.0722 * pixels[idx + 2]) / 255;
              const t = Math.min(1, Math.max(0, (lum - 0.5) / 0.45));
              weight = 1 - distribution * 0.85 * t * t * (3 - 2 * t); // 가장 밝은 곳도 15%는 남긴다
            }

            for (let c = 0; c < 3; c++) {
              const original = pixels[idx + c];
              const noise = channelNoise[c];
              let result;

              switch (blendMode) {
                case 'overlay': {
                  // Overlay blend: enhances contrast with noise
                  const n = (noise + 128) / 255; // normalize to 0-1
                  const o = original / 255;
                  if (o < 0.5) {
                    result = 2 * o * n * 255;
                  } else {
                    result = (1 - 2 * (1 - o) * (1 - n)) * 255;
                  }
                  result = original + (result - original) * intensity;
                  break;
                }
                case 'multiply': {
                  const n = Math.max(0, (noise + 128)) / 255;
                  result = original * n;
                  result = original + (result - original) * intensity;
                  break;
                }
                case 'screen': {
                  const n = Math.max(0, (noise + 128)) / 255;
                  result = 255 - (255 - original) * (1 - n * 0.5);
                  result = original + (result - original) * intensity;
                  break;
                }
                default:
                  result = original + noise;
              }

              if (weight !== 1) result = original + (result - original) * weight;
              pixels[idx + c] = Math.min(255, Math.max(0, result));
            }
          }
        }
      }
    }
  }

  // ===== Vignette Effect =====
  function applyVignette(ctx, w, h, amount) {
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.sqrt(cx * cx + cy * cy);

    const gradient = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(0.7, `rgba(0, 0, 0, ${amount * 0.3})`);
    gradient.addColorStop(1, `rgba(0, 0, 0, ${amount * 0.8})`);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
  }

  // ===== Text Overlay Event Listeners =====

  // ===== UI Synchronization =====
  function syncSidebarUI() {
    // Sync Date Settings
    syncButtonGroup(datePosition, textOverlay.datePos);
    syncButtonGroup(dateDirection, textOverlay.dateDir);
    syncButtonGroup(dateStyle, textOverlay.dateStyle);
    syncButtonGroup(textDateColor, textOverlay.dateColor);
    if (dateEnable) dateEnable.checked = textOverlay.dateEnable !== false;
    
    // Sync Note Settings
    const noteEnable = document.getElementById('noteEnable');
    if (noteEnable) noteEnable.checked = textOverlay.noteEnable !== false;
    syncButtonGroup(notePosition, textOverlay.notePos);
    syncButtonGroup(noteDirection, textOverlay.noteDir);
    syncButtonGroup(textNoteStyle, textOverlay.noteStyle);
    syncButtonGroup(textNoteFont, textOverlay.noteFont);

    // Always use consistent default font for inputs to avoid typing flickering
    textNote.style.fontFamily = "'Inter', -apple-system, sans-serif";
    textNote.style.fontWeight = "400";
    
    textDate.style.fontFamily = "'Inter', -apple-system, sans-serif";
    textDate.style.fontWeight = "400";

    // Sync Frame Settings
    const frameGroup = document.getElementById('frameStyle');
    const frameEnableToggle = document.getElementById('frameEnable');
    const frameMarginGroup = document.getElementById('frameMargin');
    
    if (currentIndex !== -1) {
      const settings = images[currentIndex].settings;
      if (frameGroup) syncButtonGroup(frameGroup, settings.frame || 'white');
      if (frameEnableToggle) frameEnableToggle.checked = settings.frameEnable !== false;
      if (frameMarginGroup) syncButtonGroup(frameMarginGroup, settings.frameMargin || 'small');
    }
  }

  function syncButtonGroup(parent, value) {
    if (!parent) return;
    parent.querySelectorAll('.btn-option').forEach(btn => {
      // Use dataset values (pos, dir, color, style, font, margin, value)
      const btnVal = btn.dataset.pos || btn.dataset.dir || btn.dataset.color || btn.dataset.style || btn.dataset.font || btn.dataset.margin || btn.dataset.value;
      if (btnVal === value) btn.classList.add('active');
      else btn.classList.remove('active');
    });
  }

  function syncPressedState(button) {
    if (button.matches('.btn-group:not(.zoom-controls) .btn-option, .preset-btn')) {
      button.setAttribute('aria-pressed', String(button.classList.contains('active')));
    }
  }

  // 마지막 업데이트(배포) 시각 표시. 탭/클릭하면 커밋 번호를 보여주거나 숨긴다.
  function initBuildStamp() {
    const info = window.GRAIN_ROOM_BUILD;
    const stamps = document.querySelectorAll('.build-stamp');
    if (!info || !info.updated || !stamps.length) return;

    let showCommit = false;
    const render = () => {
      const text = `Updated ${info.updated}` + (showCommit && info.commit ? ` · ${info.commit}` : '');
      stamps.forEach((el) => {
        el.textContent = text;
        el.setAttribute('aria-expanded', String(showCommit));
      });
    };

    stamps.forEach((el) => {
      el.hidden = false;
      el.addEventListener('click', (e) => {
        e.stopPropagation(); // 첫 화면 업로드 상자의 파일 선택이 열리지 않도록
        showCommit = !showCommit;
        render();
      });
    });
    render();
  }

  function initButtonAccessibility() {
    document
      .querySelectorAll('.btn-group:not(.zoom-controls) .btn-option, .preset-btn')
      .forEach(syncPressedState);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.target instanceof HTMLElement) syncPressedState(mutation.target);
      });
    });
    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }

  // Helper to apply date settings to all images
  function updateGlobalDateSetting(key, value) {
    textOverlay[key] = value;
    images.forEach(img => {
      if (img.textOverlay) {
        img.textOverlay[key] = value;
      }
    });
    schedulePersistAllImages();
    scheduleApply();
  }

  textDate.addEventListener('input', () => {
    updateGlobalDateSetting('date', textDate.value);
  });

  textNote.addEventListener('input', () => {
    // Keep notes per-image by default but update current state
    if (!textOverlay.note && textNote.value && textOverlay.noteX === null) {
      textOverlay.noteX = 0.5;
      textOverlay.noteY = 0.5;
    }
    textOverlay.note = textNote.value;
    textOverlay.showEditorUI = !!textNote.value;
    saveCurrentSettings(); // Persist to current image state
    scheduleApply();
  });

  datePosition.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      updateGlobalDateSetting('datePos', btn.dataset.pos);
      syncSidebarUI();
    });
  });

  dateDirection.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      updateGlobalDateSetting('dateDir', btn.dataset.dir);
      syncSidebarUI();
    });
  });

  dateStyle.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const newStyle = btn.dataset.style;
      updateGlobalDateSetting('dateStyle', newStyle);
      
      // Automatically apply default format for the selected style
      const defaultText = getDefaultDateText(newStyle);
      textDate.value = defaultText;
      textDate.placeholder = defaultText;
      updateGlobalDateSetting('date', defaultText);
      
      // Automatically apply default color for the selected style
      const defaultColor = getDefaultDateColor(newStyle);
      updateGlobalDateSetting('dateColor', defaultColor);
      
      syncSidebarUI();

      // Redraw again once this style's font is actually available
      const dateFontSpec = newStyle === 'retro2' ? "700 20px 'Doto'"
        : newStyle === 'retro3' ? "400 20px 'Noto Sans KR'"
        : "italic 400 20px 'Digital-7 Mono'";
      document.fonts.load(dateFontSpec).then(() => scheduleApply()).catch(() => {});
    });
  });

  notePosition.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      textOverlay.notePos = btn.dataset.pos;
      textOverlay.noteX = null;
      textOverlay.noteY = null;
      textOverlay.noteScale = 1.0;
      saveCurrentSettings();
      syncSidebarUI();
      scheduleApply();
    });
  });

  noteDirection.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      textOverlay.noteDir = btn.dataset.dir;
      saveCurrentSettings();
      syncSidebarUI();
      scheduleApply();
    });
  });

  textDateColor.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      updateGlobalDateSetting('dateColor', btn.dataset.color);
      syncSidebarUI();
    });
  });

  textNoteStyle.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      textOverlay.noteStyle = btn.dataset.style;
      saveCurrentSettings();
      syncSidebarUI();
      scheduleApply();
    });
  });

  textNoteFont.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
      textOverlay.noteFont = btn.dataset.font;
      document.fonts.load(`400 20px "${textOverlay.noteFont}"`).then(() => {
        saveCurrentSettings();
        syncSidebarUI();
        scheduleApply();
      });
    });
  });

  const btnClearDate = document.getElementById('btnClearDate');
  const btnClearNote = document.getElementById('btnClearNote');

  btnClearDate.addEventListener('click', () => {
    if (!textOverlay.date) return;
    saveSnapshot('light');
    updateGlobalDateSetting('date', '');
    textDate.value = '';
    showToast('날짜 스탬프가 해제되었습니다.');
  });

  btnClearNote.addEventListener('click', () => {
    if (!textOverlay.note) return;
    saveSnapshot('light');
    textOverlay.note = '';
    textOverlay.showEditorUI = false;
    textNote.value = '';
    saveCurrentSettings();
    scheduleApply();
    showToast('노트가 삭제되었습니다.');
  });
  
  // Gallery Drag Feedback
  imageGallery.addEventListener('dragenter', (e) => {
    e.preventDefault();
    imageGallery.classList.add('drag-over');
  });

  imageGallery.addEventListener('dragover', (e) => {
    e.preventDefault();
    imageGallery.classList.add('drag-over');
  });

  imageGallery.addEventListener('dragleave', () => {
    imageGallery.classList.remove('drag-over');
  });

  imageGallery.addEventListener('drop', () => {
    imageGallery.classList.remove('drag-over');
  });

  // ===== Helper: Show Custom Toast =====
  let toastTimer = null;
  let toastHideTimer = null;

  function hideToast() {
    const toast = document.getElementById('toast');
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.classList.remove('show');
    clearTimeout(toastHideTimer);
    toastHideTimer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 300);
  }

  function showToast(message, duration = 2000) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    // A newer message restarts the timer (an older one no longer hides it early)
    clearTimeout(toastTimer);
    clearTimeout(toastHideTimer);

    toast.textContent = message;
    toast.classList.remove('hidden');
    
    // Force reflow
    toast.offsetHeight;
    
    toast.classList.add('show');

    toastTimer = setTimeout(hideToast, duration);
  }

  // Touching anywhere dismisses the message (the tap still does its normal job)
  document.addEventListener('pointerdown', () => {
    const toast = document.getElementById('toast');
    if (toast && toast.classList.contains('show')) hideToast();
  }, true);

  // ===== Mobile Navigation & Bottom Sheet =====
  function initMobileNav() {
    const mobileOverlay = document.getElementById('mobileOverlay');
    const navScroll = document.getElementById('navScroll');
    const controlsSidebar = document.querySelector('.controls-sidebar');
    const controlSections = Array.from(document.querySelectorAll('.control-section'));
    const controlsPanel = controlsSidebar ? controlsSidebar.querySelector('.controls-panel') : null;

    if (!navScroll || !mobileOverlay || !controlsSidebar) return;

    // 시트 안에 가려진 내용이 있으면 위/아래 가장자리에 페이드를 표시 (iOS는 스크롤바가 평소에 안 보임)
    function updateSheetFade() {
      if (!controlsPanel) return;
      const isMobileSheet = window.innerWidth <= 768;
      const maxScroll = controlsPanel.scrollHeight - controlsPanel.clientHeight;
      controlsPanel.classList.toggle('fade-top', isMobileSheet && controlsPanel.scrollTop > 2);
      controlsPanel.classList.toggle('fade-bottom', isMobileSheet && controlsPanel.scrollTop < maxScroll - 2);
    }

    if (controlsPanel) {
      controlsPanel.addEventListener('scroll', updateSheetFade, { passive: true });
      if ('ResizeObserver' in window) {
        const fadeObserver = new ResizeObserver(updateSheetFade);
        fadeObserver.observe(controlsPanel);
        controlSections.forEach((section) => fadeObserver.observe(section));
      }
    }

    // 1. 동적으로 탭(버튼) 생성
    controlSections.forEach((section, index) => {
      const titleSpan = section.querySelector('.title-content');
      if (!titleSpan) return;

      const tab = document.createElement('div');
      tab.className = 'mobile-nav-item';
      tab.innerHTML = titleSpan.innerHTML;

      tab.addEventListener('click', () => {
        openMobileSection(index, tab);
      });

      navScroll.appendChild(tab);
    });

    const navItems = Array.from(document.querySelectorAll('.mobile-nav-item'));

    function openMobileSection(index, tabElem) {
      if (window.innerWidth > 768) return; // PC에서는 무시

      // 이미 열려 있는 탭을 다시 누르면 닫기
      if (tabElem.classList.contains('active')) {
        closeMobileNav();
        return;
      }

      // 탭 초기화
      navItems.forEach(el => el.classList.remove('active'));
      controlSections.forEach(sec => sec.classList.remove('active'));

      // 클릭한 탭 및 매칭되는 섹션 활성화
      tabElem.classList.add('active');
      controlSections[index].classList.add('active');
      controlSections[index].classList.remove('collapsed'); // PC 패널 스크립트가 숨겨둔 경우 해제

      // 오버레이 및 바텀 시트 올리기
      mobileOverlay.classList.add('active');
      controlsSidebar.classList.add('active');

      // 새 탭은 맨 위부터 보여주고 페이드 상태 갱신
      if (controlsPanel) controlsPanel.scrollTop = 0;
      requestAnimationFrame(updateSheetFade);

      // 탭이 잘 보이도록 스크롤 이동
      tabElem.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    function closeMobileNav() {
      if (window.innerWidth > 768) return;
      mobileOverlay.classList.remove('active');
      controlsSidebar.classList.remove('active');
      navItems.forEach(el => el.classList.remove('active'));
      // Wait for animation before removing active from sections to prevent glitching
      setTimeout(() => {
        if (!controlsSidebar.classList.contains('active')) {
          controlSections.forEach(sec => sec.classList.remove('active'));
        }
      }, 300);
    }

    // 2. 바깥 배경 누르면 닫기
    mobileOverlay.addEventListener('click', closeMobileNav);

    // 3. 바텀 시트 핸들 드래그(스와이프 다운)로 닫기 — 손가락을 따라 내려가고, 놓으면 닫히거나 제자리로 돌아감
    let sheetDrag = null;
    controlsSidebar.addEventListener('touchstart', (e) => {
      if (!controlsSidebar.classList.contains('active')) return;
      // 내부에 스크롤해야하는 요소(slider, button 등) 누른거면 무시
      if (e.target.closest('.slider, button, input, select')) return;
      // 시트 맨 상단(핸들 근처)에서만 드래그 허용
      const topOffset = controlsSidebar.getBoundingClientRect().top;
      if (e.touches[0].clientY - topOffset > 50) return;
      sheetDrag = { startY: e.touches[0].clientY, lastY: e.touches[0].clientY, lastT: performance.now(), velocity: 0, dy: 0 };
      controlsSidebar.style.transition = 'none';
    }, { passive: true });

    controlsSidebar.addEventListener('touchmove', (e) => {
      if (!sheetDrag) return;
      const y = e.touches[0].clientY;
      const now = performance.now();
      const dt = Math.max(1, now - sheetDrag.lastT);
      sheetDrag.velocity = (y - sheetDrag.lastY) / dt; // px/ms, 아래로 +
      sheetDrag.lastY = y;
      sheetDrag.lastT = now;
      // 위로는 거의 안 올라가게(살짝 저항), 아래로는 손가락을 그대로 따라감
      const raw = y - sheetDrag.startY;
      sheetDrag.dy = raw < 0 ? raw * 0.15 : raw;
      controlsSidebar.style.transform = `translateY(${sheetDrag.dy}px)`;
      e.preventDefault();
    }, { passive: false });

    function endSheetDrag() {
      if (!sheetDrag) return;
      const { dy, velocity } = sheetDrag;
      sheetDrag = null;
      const sheetHeight = controlsSidebar.getBoundingClientRect().height || 1;
      const shouldClose = dy > sheetHeight * 0.3 || (dy > 20 && velocity > 0.5);
      // CSS 전환 효과를 되살린 뒤, 지금 위치에서 닫힘/열림 위치로 부드럽게 이동
      controlsSidebar.style.transition = '';
      void controlsSidebar.offsetHeight;
      controlsSidebar.style.transform = '';
      if (shouldClose) closeMobileNav();
    }

    controlsSidebar.addEventListener('touchend', endSheetDrag);
    controlsSidebar.addEventListener('touchcancel', endSheetDrag);

    // (Arrow scrolling removed based on user request)

    // 5. 화면 크기 변경 대처 (데스크톱으로 돌아갈 때 초기화)
    window.addEventListener('resize', () => {
      updateSheetFade();
      if (window.innerWidth > 768) {
        mobileOverlay.classList.remove('active');
        controlsSidebar.classList.remove('active');
        controlSections.forEach(sec => sec.classList.add('active')); // PC는 모두 보임
      } else {
        // 모바일인데 활성화된 탭이 없다면 모두 숨김
        const hasActive = document.querySelector('.mobile-nav-item.active');
        if (!hasActive) {
          controlSections.forEach(sec => sec.classList.remove('active'));
        }
      }
    });
  }

  // 페이지 로드 시 네비게이션 초기화
  initMobileNav();

  function initMobileDownloadUI() {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (!isMobile) return;

    // Change main button
    const btnOpenText = document.querySelector('#btnDownloadOpen .text');
    const btnOpenIcon = document.querySelector('#btnDownloadOpen .icon');
    if (btnOpenText) btnOpenText.textContent = '저장/공유';
    if (btnOpenIcon) btnOpenIcon.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`;
    
    // Change modal confirm button
    const btnConfirmText = document.querySelector('#btnDownloadConfirm .text');
    const btnConfirmIcon = document.querySelector('#btnDownloadConfirm .icon');
    if (btnConfirmText) btnConfirmText.textContent = '현재 이미지 저장/공유';
    if (btnConfirmIcon) btnConfirmIcon.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`;

    // Hide batch download group in mobile
    const divider = document.getElementById('downloadBatchDivider');
    const grp = document.getElementById('downloadBatchGrp');
    if (divider) divider.style.display = 'none';
    if (grp) grp.style.display = 'none';
  }
  
  initMobileDownloadUI();
  initButtonAccessibility();
  initBuildStamp();
  restorePersistedImages();

})();
