import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/shared/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'
import { checkoutSchema, type CheckoutFormValues } from '../checkout.schema'

interface CheckoutFormProps {
  onPlaceOrder: (values: CheckoutFormValues) => void
}

const EMPTY_VALUES: CheckoutFormValues = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
}

// react-hook-form owns the field values and errors, so this form needs no
// useState. zodResolver runs checkoutSchema on blur, on change after a field
// was touched, and on submit.
function CheckoutForm({ onPlaceOrder }: CheckoutFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched',
  })

  return (
    // noValidate: the schema shows our own messages instead of the browser's.
    // On an invalid submit, react-hook-form focuses the first invalid field.
    <form noValidate onSubmit={handleSubmit(onPlaceOrder)}>
      <FieldGroup className="gap-5">
        <Field data-invalid={errors.fullName !== undefined}>
          <FieldLabel htmlFor="checkout-name">Full name</FieldLabel>
          <Input
            id="checkout-name"
            autoComplete="name"
            aria-invalid={errors.fullName !== undefined}
            aria-describedby="checkout-name-error"
            {...register('fullName')}
          />
          <FieldError id="checkout-name-error" errors={[errors.fullName]} />
        </Field>

        <Field data-invalid={errors.email !== undefined}>
          <FieldLabel htmlFor="checkout-email">Email</FieldLabel>
          <Input
            id="checkout-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email !== undefined}
            aria-describedby="checkout-email-error"
            {...register('email')}
          />
          <FieldError id="checkout-email-error" errors={[errors.email]} />
        </Field>

        <Field data-invalid={errors.phone !== undefined}>
          <FieldLabel htmlFor="checkout-phone">Phone</FieldLabel>
          <Input
            id="checkout-phone"
            type="tel"
            autoComplete="tel"
            placeholder="0501234567"
            aria-invalid={errors.phone !== undefined}
            aria-describedby="checkout-phone-error"
            {...register('phone')}
          />
          <FieldError id="checkout-phone-error" errors={[errors.phone]} />
        </Field>

        <Field data-invalid={errors.address !== undefined}>
          <FieldLabel htmlFor="checkout-address">Street address</FieldLabel>
          <Input
            id="checkout-address"
            autoComplete="street-address"
            aria-invalid={errors.address !== undefined}
            aria-describedby="checkout-address-error"
            {...register('address')}
          />
          <FieldError id="checkout-address-error" errors={[errors.address]} />
        </Field>

        <Field data-invalid={errors.city !== undefined}>
          <FieldLabel htmlFor="checkout-city">City</FieldLabel>
          <Input
            id="checkout-city"
            autoComplete="address-level2"
            aria-invalid={errors.city !== undefined}
            aria-describedby="checkout-city-error"
            {...register('city')}
          />
          <FieldError id="checkout-city-error" errors={[errors.city]} />
        </Field>

        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Placing order…' : 'Place order'}
        </Button>
      </FieldGroup>
    </form>
  )
}

export default CheckoutForm
