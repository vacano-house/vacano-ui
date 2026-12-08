import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import type { DatePickerProps } from '../../components'

/** `Omit` applied to each member of a union, so `range` keeps telling the variants apart */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

export type FormDatePickerProps<T extends FieldValues> = DistributiveOmit<
  DatePickerProps,
  'value' | 'onChange'
> & {
  name: FieldPath<T>
  control: Control<T>
}
