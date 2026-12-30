import { useEffect } from "react"

/** Hỏi trước khi click vào liên kết hoặc reload sẽ xóa dữ liệu chưa lưu */
export function useUnsavedChangesGuard(isDirty: boolean) {
  useEffect(() => {
    if (!isDirty) return

    function onBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault()
    }
    function onClick(event: MouseEvent) {
      const link = (event.target as Element).closest("a[href]")
      if (!link || link.getAttribute("target") === "_blank") return
      if (event.metaKey || event.ctrlKey || event.shiftKey) return
      if (!window.confirm("Có thay đổi chưa lưu. Rời trang và bỏ thay đổi?")) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    window.addEventListener("beforeunload", onBeforeUnload)
    // Capture phase: pha bắt phải chạy trước khi next/link bắt đầu điều hướng.
    document.addEventListener("click", onClick, true)
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload)
      document.removeEventListener("click", onClick, true)
    }
  }, [isDirty])
}
