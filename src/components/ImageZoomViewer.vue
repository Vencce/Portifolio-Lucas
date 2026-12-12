<template>
  <Teleport to="body">
    <transition name="fade">
      <div
        v-if="modelValue"
        ref="root"
        class="viewer"
        role="dialog"
        aria-modal="true"
        :aria-label="`Visualizador de imagem: ${title || alt}`"
        tabindex="-1"
        @keydown="onKeydown"
      >
        <!-- Barra superior -->
        <div class="viewer-bar">
          <p class="viewer-title">{{ title }}</p>

          <div class="viewer-actions" role="toolbar" aria-label="Controles de zoom">
            <button type="button" class="vbtn" aria-label="Diminuir zoom" :disabled="view.scale <= MIN + 0.001" @click="zoomBy(1 / 1.5)">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>
            </button>

            <button type="button" class="vbtn vbtn-text" aria-label="Ajustar à tela" title="Ajustar à tela" @click="reset">
              {{ percent }}%
            </button>

            <button type="button" class="vbtn" aria-label="Aumentar zoom" :disabled="view.scale >= MAX - 0.001" @click="zoomBy(1.5)">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            </button>

            <span class="vdivider" aria-hidden="true"></span>

            <button type="button" class="vbtn" aria-label="Fechar" @click="close">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <!-- Área da imagem -->
        <div
          ref="stage"
          class="viewer-stage"
          :class="{ 'is-dragging': dragging, 'is-zoomed': view.scale > 1.01 }"
          @wheel.prevent="onWheel"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
          @pointercancel="onPointerUp"
          @dblclick="onDblClick"
        >
          <img
            ref="imgEl"
            :src="src"
            :alt="alt"
            class="viewer-img"
            :class="{ 'is-animating': animating }"
            :style="imgStyle"
            draggable="false"
            @load="fit"
          />
        </div>

        <p class="viewer-hint">
          <span class="hint-mouse">Role para dar zoom &middot; arraste para mover &middot; duplo clique aproxima &middot; Esc fecha</span>
          <span class="hint-touch">Use dois dedos para dar zoom e arraste para mover</span>
        </p>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick, onUnmounted } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  title: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue'])

const MIN = 1
const MAX = 8 // 8x o tamanho "ajustado à tela": dá para ler os números pequenos da planta

const root = ref(null)
const stage = ref(null)
const imgEl = ref(null)

// "scale" é relativo ao tamanho ajustado à tela (1 = imagem inteira visível)
const view = reactive({ scale: 1, x: 0, y: 0 })
const base = reactive({ w: 0, h: 0 })
const dragging = ref(false)
const animating = ref(false)

const percent = computed(() => Math.round(view.scale * 100))
const imgStyle = computed(() => ({
  width: `${base.w}px`,
  height: `${base.h}px`,
  transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`
}))

/* ---------- Medidas ---------- */
const isSmall = () => window.innerWidth < 640
const pad = () => ({
  x: isSmall() ? 12 : 40,
  top: isSmall() ? 68 : 84, // espaço da barra superior
  bottom: isSmall() ? 52 : 56 // espaço da dica
})

const stageSize = () => {
  const r = stage.value.getBoundingClientRect()
  return { w: r.width, h: r.height }
}

const pointOnStage = (clientX, clientY) => {
  const r = stage.value.getBoundingClientRect()
  return { x: clientX - r.left, y: clientY - r.top }
}

const clampAxis = (pos, size, start, available) => {
  if (size <= available) return start + (available - size) / 2 // menor que a área: centraliza
  return Math.min(start, Math.max(start + available - size, pos)) // maior: não deixa sair da área
}

const clampView = () => {
  const s = stageSize()
  const p = pad()
  view.x = clampAxis(view.x, base.w * view.scale, p.x, s.w - p.x * 2)
  view.y = clampAxis(view.y, base.h * view.scale, p.top, s.h - p.top - p.bottom)
}

/* ---------- Ajustar à tela ---------- */
function fit() {
  if (!stage.value || !imgEl.value || !imgEl.value.naturalWidth) return
  const s = stageSize()
  const p = pad()
  const availW = s.w - p.x * 2
  const availH = s.h - p.top - p.bottom
  const k = Math.min(availW / imgEl.value.naturalWidth, availH / imgEl.value.naturalHeight)
  base.w = imgEl.value.naturalWidth * k
  base.h = imgEl.value.naturalHeight * k
  view.scale = 1
  view.x = 0
  view.y = 0
  clampView()
}

const animate = (fn) => {
  animating.value = true
  fn()
  setTimeout(() => (animating.value = false), 240)
}

const reset = () => animate(fit)

/* ---------- Zoom ---------- */
function zoomTo(next, cx, cy) {
  const target = Math.min(MAX, Math.max(MIN, next))
  const ratio = target / view.scale
  // mantém o ponto sob o cursor/dedos parado enquanto aproxima
  view.x = cx - (cx - view.x) * ratio
  view.y = cy - (cy - view.y) * ratio
  view.scale = target
  clampView()
}

const zoomBy = (factor) => {
  const s = stageSize()
  animate(() => zoomTo(view.scale * factor, s.w / 2, s.h / 2))
}

function onWheel(e) {
  const unit = e.deltaMode === 1 ? 16 : 1
  const speed = e.ctrlKey ? 0.012 : 0.0018 // ctrl = pinça no touchpad
  const p = pointOnStage(e.clientX, e.clientY)
  zoomTo(view.scale * Math.exp(-e.deltaY * unit * speed), p.x, p.y)
}

function onDblClick(e) {
  const p = pointOnStage(e.clientX, e.clientY)
  animate(() => {
    if (view.scale > 1.05) fit()
    else zoomTo(3, p.x, p.y)
  })
}

/* ---------- Arrastar e pinça (mouse, caneta e toque) ---------- */
const pointers = new Map()
let pinch = null

function onPointerDown(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return
  stage.value.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()]
    pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale: view.scale }
  }
  dragging.value = pointers.size === 1
}

function onPointerMove(e) {
  const prev = pointers.get(e.pointerId)
  if (!prev) return
  const cur = { x: e.clientX, y: e.clientY }
  pointers.set(e.pointerId, cur)

  if (pointers.size === 2 && pinch) {
    const [a, b] = [...pointers.values()]
    const dist = Math.hypot(a.x - b.x, a.y - b.y)
    const mid = pointOnStage((a.x + b.x) / 2, (a.y + b.y) / 2)
    zoomTo(pinch.scale * (dist / pinch.dist), mid.x, mid.y)
  } else if (pointers.size === 1) {
    view.x += cur.x - prev.x
    view.y += cur.y - prev.y
    clampView()
  }
}

function onPointerUp(e) {
  pointers.delete(e.pointerId)
  pinch = null
  dragging.value = pointers.size === 1
  if (pointers.size === 0) dragging.value = false
}

/* ---------- Teclado ---------- */
function onKeydown(e) {
  const k = e.key
  if (k === 'Escape') return close()
  if (k === '+' || k === '=') return zoomBy(1.5)
  if (k === '-' || k === '_') return zoomBy(1 / 1.5)
  if (k === '0') return reset()

  const step = 80
  const moves = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }
  if (moves[k] && view.scale > 1.01) {
    e.preventDefault()
    view.x += moves[k][0]
    view.y += moves[k][1]
    clampView()
    return
  }

  if (k === 'Tab') {
    // mantém o foco dentro do visualizador
    const items = [...root.value.querySelectorAll('button:not([disabled])')]
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    } else if (!root.value.contains(document.activeElement)) {
      e.preventDefault()
      first.focus()
    }
  }
}

/* ---------- Abrir / fechar ---------- */
let opener = null

const close = () => emit('update:modelValue', false)

const onResize = () => fit()

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      opener = document.activeElement
      document.body.style.overflow = 'hidden'
      window.addEventListener('resize', onResize)
      await nextTick()
      root.value?.focus()
      // imagem já em cache: o evento "load" pode ter passado antes
      if (imgEl.value?.complete) fit()
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('resize', onResize)
      pointers.clear()
      pinch = null
      dragging.value = false
      opener?.focus?.()
    }
  }
)

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
.viewer {
  position: fixed;
  inset: 0;
  z-index: 3000;
  background: rgba(8, 12, 20, 0.95);
  color: #ffffff;
  outline: none;
  overscroll-behavior: contain;
}

/* ---------- Barra superior ---------- */
.viewer-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.25rem;
  background: linear-gradient(to bottom, rgba(8, 12, 20, 0.9), rgba(8, 12, 20, 0));
  pointer-events: none; /* só os botões recebem clique */
}

.viewer-title {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  color: rgba(255, 255, 255, 0.9);
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.viewer-actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--radius-pill);
  backdrop-filter: blur(10px);
  pointer-events: auto;
}

.vbtn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  height: 40px;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: var(--radius-pill);
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.vbtn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.18);
}

.vbtn:disabled {
  opacity: 0.35;
  cursor: default;
}

.vbtn:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 1px;
}

.vbtn-text {
  min-width: 64px;
  padding: 0 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.vdivider {
  width: 1px;
  height: 22px;
  margin: 0 0.15rem;
  background: rgba(255, 255, 255, 0.22);
}

/* ---------- Área da imagem ---------- */
.viewer-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  cursor: zoom-in;
  touch-action: none; /* o gesto de pinça/arrastar é nosso */
  user-select: none;
}

.viewer-stage.is-zoomed {
  cursor: grab;
}

.viewer-stage.is-dragging {
  cursor: grabbing;
}

.viewer-img {
  position: absolute;
  top: 0;
  left: 0;
  max-width: none; /* o reset global limita img a 100% da largura */
  transform-origin: 0 0;
  background: #ffffff; /* a planta é desenhada sobre fundo branco */
  border-radius: 4px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  will-change: transform;
  pointer-events: none;
}

.viewer-img.is-animating {
  transition: transform 0.22s ease;
}

/* ---------- Dica ---------- */
.viewer-hint {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1rem;
  z-index: 2;
  margin: 0;
  padding: 0 1rem;
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.85rem;
  text-align: center;
  pointer-events: none;
}

.hint-touch {
  display: none;
}

@media (hover: none) {
  .hint-mouse {
    display: none;
  }

  .hint-touch {
    display: inline;
  }
}

@media (max-width: 640px) {
  .viewer-bar {
    padding: 0.6rem 0.75rem;
  }

  .viewer-title {
    display: none;
  }

  .viewer-actions {
    margin-left: auto;
  }
}
</style>