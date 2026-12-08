import { useCallback, useState } from 'react'

import { DEFAULT_CONFIRM_LABEL, DEFAULT_DISCARD_LABEL } from './constants'
import { StyledActions, StyledContainer, StyledDescription, StyledLabel } from './styled'
import type { NotifyConfirmationState } from './types'
import { Button } from '../Button'

type NotifyConfirmationBarProps = {
  confirmation: NotifyConfirmationState
  onDone: () => void
}

export const NotifyConfirmationBar = ({ confirmation, onDone }: NotifyConfirmationBarProps) => {
  const [isExiting, setIsExiting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { label, description, onConfirm, onDiscard, options } = confirmation
  const confirmLabel = options.confirmLabel || DEFAULT_CONFIRM_LABEL
  const discardLabel = options.discardLabel || DEFAULT_DISCARD_LABEL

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

  const handleDiscard = useCallback(() => {
    if (isLoading) return
    exit(onDiscard)
  }, [exit, isLoading, onDiscard])

  return (
    <StyledContainer $isExiting={isExiting}>
      <StyledLabel>{label}</StyledLabel>
      <StyledDescription>{description}</StyledDescription>
      <StyledActions>
        <Button
          variant="transparent"
          size="compact"
          onClick={handleDiscard}
          disabled={isLoading}
          hotkey={['Escape']}
        >
          {discardLabel}
        </Button>
        <Button
          variant="system"
          size="compact"
          onClick={handleConfirm}
          loading={isLoading}
          hotkey={['Mod', 'Enter']}
        >
          {confirmLabel}
        </Button>
      </StyledActions>
    </StyledContainer>
  )
}
