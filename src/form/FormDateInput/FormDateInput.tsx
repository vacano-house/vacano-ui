import { Controller, type FieldValues } from 'react-hook-form'

import type { FormDateInputProps } from './types'
import { DateInput, type DateInputProps, type DateInputVariant } from '../../components'

export const FormDateInput = <T extends FieldValues = FieldValues>({
  control,
  name,
  ...props
}: FormDateInputProps<T>) => {
  return (
    <Controller<T>
      name={name}
      control={control}
      render={({ formState, field }) => {
        const message = formState.errors[name]?.message as string | undefined
        const variant: DateInputVariant = message ? 'error' : (props.variant ?? 'normal')

        return (
          <DateInput
            {...({
              ...props,
              name: field.name,
              ref: field.ref,
              value: field.value ?? (props.range ? [null, null] : null),
              onChange: field.onChange,
              onBlur: (event: React.FocusEvent<HTMLInputElement>) => {
                field.onBlur()
                props.onBlur?.(event)
              },
              variant,
              message: message ?? props.message,
            } as DateInputProps)}
          />
        )
      }}
    />
  )
}
