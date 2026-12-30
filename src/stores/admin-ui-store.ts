import { create } from "zustand"
import { persist } from "zustand/middleware"

interface AdminUiState {
  sidebarCollapsed: boolean
  toggleSidebar: () => void
}
/**
 * Function để tạo store cho admin UI để quản lý trạng thái của sidebar
 */
export const useAdminUiStore = create<AdminUiState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
    }),
    { name: "vcb-admin-ui" }
  )
)
