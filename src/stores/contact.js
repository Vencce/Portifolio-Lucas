import { defineStore } from 'pinia'
import { ref } from 'vue'

// Permite que o botão "Pedir orçamento" de um serviço já deixe
// o tipo de serviço selecionado no formulário de contato.
export const useContactStore = defineStore('contact', () => {
  const requestedService = ref('')

  const requestService = (title) => {
    requestedService.value = title
  }

  const clearRequest = () => {
    requestedService.value = ''
  }

  return { requestedService, requestService, clearRequest }
})
