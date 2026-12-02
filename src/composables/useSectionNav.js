import { nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'

/*
  Problema que isto resolve:
  os links do menu e do rodapé eram <a href="#sobre">. Na página de um projeto
  (/projetos/slug) isso não leva a lugar nenhum, porque a seção "Sobre" só
  existe na home. Aqui, se o usuário estiver em outra página, voltamos para a
  home e rolamos até a seção.
*/

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A home só aparece depois da transição de página (fade), então esperamos o elemento existir.
function waitForElement(id, timeout = 2000) {
  return new Promise((resolve) => {
    const start = performance.now()
    const check = () => {
      const el = document.getElementById(id)
      if (el) return resolve(el)
      if (performance.now() - start > timeout) return resolve(null)
      requestAnimationFrame(check)
    }
    check()
  })
}

export function useSectionNav() {
  const route = useRoute()
  const router = useRouter()

  // href real (funciona com clique do meio / "abrir em nova aba"),
  // seja o roteador em modo history ou hash.
  const hrefFor = (id) => router.resolve({ path: '/', hash: `#${id}` }).href

  async function goToSection(id) {
    const comesFromAnotherPage = route.path !== '/'

    if (comesFromAnotherPage) {
      await router.push('/')
      await nextTick()
    }

    const el = await waitForElement(id)
    if (!el) return

    el.scrollIntoView({
      behavior: comesFromAnotherPage || prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    })
  }

  async function goTop() {
    if (route.path !== '/') {
      await router.push('/')
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  return { hrefFor, goToSection, goTop }
}
