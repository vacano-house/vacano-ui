import { Controller, type FieldValues } from 'react-hook-form'

import type { FormDatePickerProps } from './types'
import { DatePicker, type DatePickerProps, type DatePickerVariant } from '../../components'

export const FormDatePicker = <T extends FieldValues = FieldValues>({
  control,
  name,
  ...props
}: FormDatePickerProps<T>) => {
  return (
    <Controller<T>
      name={name}
      control={control}
      render={({ formState, field }) => {
        const message = formState.errors[name]?.message as string | undefined
        const variant: DatePickerVariant = message ? 'error' : (props.variant ?? 'normal')

        return (
          <DatePicker
            {...({
              ...props,
              value: field.value ?? (props.range ? [null, null] : null),
              onChange: field.onChange,
              variant,
              message: message ?? props.message,
            } as DatePickerProps)}
          />
        )
      }}
    />
  )
}
