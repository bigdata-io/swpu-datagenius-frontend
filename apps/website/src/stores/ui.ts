import { ref } from 'vue'
import { defineStore } from 'pinia'

/** 移动端抽屉导航等界面状态 */
export const useUiStore = defineStore('ui', () => {
  const navOpen = ref(false)

  function openNav(): void {
    navOpen.value = true
  }

  function closeNav(): void {
    navOpen.value = false
  }

  function toggleNav(): void {
    navOpen.value = !navOpen.value
  }

  return { navOpen, openNav, closeNav, toggleNav }
})
