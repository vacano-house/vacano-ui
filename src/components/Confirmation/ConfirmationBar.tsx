import { useCallback, useState } from 'react'

import { DEFAULT_CANCEL_LABEL, DEFAULT_CONFIRM_LABEL } from './constants'
import { StyledActions, StyledContainer, StyledMessage, StyledOverlay } from './styled'
import type { ConfirmationState } from './types'
import { Button } from '../Button'
import { HotkeyLayer } from '../../lib'

type ConfirmationBarProps = {
  confirmation: ConfirmationState
  onDone: () => void
}

export const ConfirmationBar = ({ confirmation, onDone }: ConfirmationBarProps) => {
  const [isExiting, setIsExiting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { message, onConfirm, onCancel, options } = confirmation
  const confirmLabel = options.confirmLabel || DEFAULT_CONFIRM_LABEL
  const cancelLabel = options.cancelLabel || DEFAULT_CANCEL_LABEL

  const exit = useCallback(
    (callback?: () => void) => {
      setIsExiting(true)
      setTimeout(() => {
        callback?.()
        onDone()
      }, 200)
    },
    [onDone],
  )

  const handleConfirm = useCallback(async () => {
    const result = onConfirm()

    if (result instanceof Promise) {
      setIsLoading(true)
      try {
        await result
      } finally {
        setIsLoading(false)
      }
    }

    exit()
  }, [exit, onConfirm])

  const handleCancel = useCallback(() => {
    if (isLoading) return
    exit(onCancel)
  }, [exit, isLoading, onCancel])

  return (
    <HotkeyLayer>
      <StyledOverlay $isExiting={isExiting} onClick={handleCancel} />
      <StyledContainer $isExiting={isExiting}>
        <StyledMessage>{message}</StyledMessage>
        <StyledActions>
          <Button
            variant="system"
            size="compact"
            onClick={handleCancel}
            disabled={isLoading}
            hotkey={['Escape']}
          >
            {cancelLabel}
          </Button>
          <Button
            variant="danger"
            size="compact"
            onClick={handleConfirm}
            loading={isLoading}
            hotkey={['Mod', 'Enter']}
          >
            {confirmLabel}
          </Button>
        </StyledActions>
      </StyledContainer>
    </HotkeyLayer>
  )
}
