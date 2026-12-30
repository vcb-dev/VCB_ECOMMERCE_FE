import { ArrowDown, ArrowUp, Trash2 } from "lucide-react"
import { useState } from "react"

import { ConfirmDialog } from "@/components/UiCustom/DialogConfirm"
import { Button } from "@/components/ui/button"

interface RowActionsProps {
  /** Names the row for screen readers, e.g. "cột 2". */
  name: string
  index: number
  count: number
  onMove: (from: number, to: number) => void
  onRemove: (index: number) => void
  confirmMessage?: string
}
/**
 * Function để hiển thị các hành động cho một dòng trong bảng
 */
export function RowActions({
  name,
  index,
  count,
  onMove,
  onRemove,
  confirmMessage,
}: RowActionsProps) {
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="flex shrink-0 gap-1">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Chuyển ${name} lên`}
        disabled={index === 0}
        onClick={() => onMove(index, index - 1)}
      >
        <ArrowUp aria-hidden />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Chuyển ${name} xuống`}
        disabled={index === count - 1}
        onClick={() => onMove(index, index + 1)}
      >
        <ArrowDown aria-hidden />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Xóa ${name}`}
        onClick={() => (confirmMessage ? setConfirming(true) : onRemove(index))}
      >
        <Trash2 aria-hidden />
      </Button>
      {confirmMessage ? (
        <ConfirmDialog
          open={confirming}
          onOpenChange={setConfirming}
          message={confirmMessage}
          onConfirm={() => {
            setConfirming(false)
            onRemove(index)
          }}
        />
      ) : null}
    </div>
  )
}
