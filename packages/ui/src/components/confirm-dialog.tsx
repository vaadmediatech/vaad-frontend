"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { cn } from "cn"
import { ArrowLeftIcon, ChevronRightIcon } from "lucide-react"
import { type ReactNode, useId, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "./button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./dialog"
import { Field, FieldError, FieldLabel } from "./field"
import { LoadingButton } from "./loading-button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"
import { Textarea } from "./textarea"

const customValue = "__custom__"

export type ConfirmReasonOptions = {
  label?: string
  placeholder?: string
  options: { value: string; label: string }[]
  required?: boolean
  customLabel?: string
  customPlaceholder?: string
  customReasonValue?: string
}

export type ConfirmDialogResult = {
  reason?: string
  reasonValue?: string
  note?: string
}

export type ConfirmDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description: ReactNode
  descriptionClassName?: string
  icon?: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
  reason?: ConfirmReasonOptions
  onConfirm: (result: ConfirmDialogResult) => void | Promise<void>
}

/** A confirmation with an optional predefined or custom reason. */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  descriptionClassName,
  icon,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = true,
  reason,
  onConfirm,
}: ConfirmDialogProps) {
  const [pending, setPending] = useState(false)
  return (
    <Dialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      {open && (
        <ConfirmDialogForm
          title={title}
          description={description}
          descriptionClassName={descriptionClassName}
          icon={icon}
          confirmLabel={confirmLabel}
          cancelLabel={cancelLabel}
          destructive={destructive}
          reason={reason}
          pending={pending}
          setPending={setPending}
          onCancel={() => onOpenChange(false)}
          onConfirm={async (result) => {
            await onConfirm(result)
            onOpenChange(false)
          }}
        />
      )}
    </Dialog>
  )
}

type ConfirmDialogFormProps = Omit<
  ConfirmDialogProps,
  "open" | "onOpenChange"
> & {
  confirmLabel: string
  cancelLabel: string
  destructive: boolean
  pending: boolean
  setPending: (pending: boolean) => void
  onCancel: () => void
}

function ConfirmDialogForm({
  title,
  description,
  descriptionClassName,
  icon,
  confirmLabel,
  cancelLabel,
  destructive,
  reason,
  onConfirm,
  pending,
  setPending,
  onCancel,
}: ConfirmDialogFormProps) {
  const id = useId()
  const [custom, setCustom] = useState(false)
  const schema = z
    .object({
      selected: z.string(),
      customText: z.string(),
    })
    .superRefine((values, context) => {
      if (!reason) return
      if (reason.required !== false && !values.selected) {
        context.addIssue({
          code: "custom",
          path: ["selected"],
          message: "Select a reason.",
        })
      }
      if (values.selected === customValue && !values.customText.trim()) {
        context.addIssue({
          code: "custom",
          path: ["customText"],
          message: "Enter a reason.",
        })
      }
    })
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { selected: "", customText: "" },
  })

  const submit = form.handleSubmit(async (values) => {
    setPending(true)
    try {
      await onConfirm({
        reason: reason
          ? values.selected === customValue
            ? values.customText.trim()
            : values.selected || undefined
          : undefined,
        reasonValue: reason
          ? values.selected === customValue
            ? reason.customReasonValue
            : values.selected || undefined
          : undefined,
        note:
          reason && values.selected === customValue
            ? values.customText.trim()
            : undefined,
      })
    } catch {
      form.setError("root", {
        message: "Unable to complete the action. Please try again.",
      })
    } finally {
      setPending(false)
    }
  })

  return (
    <DialogContent showCloseButton={!pending} className="gap-4 sm:max-w-md">
      <DialogTitle className="border-b border-border pr-8 pb-3">
        {title}
      </DialogTitle>
      <form noValidate onSubmit={submit} className="flex flex-col gap-4">
        <div className="flex flex-col items-center gap-3 text-center">
          {icon && (
            <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive [&_svg]:size-5">
              {icon}
            </div>
          )}
          <DialogDescription
            className={cn(
              "mx-auto max-w-[22rem] text-foreground",
              descriptionClassName
            )}
          >
            {description}
          </DialogDescription>
        </div>
        {reason &&
          (custom ? (
            <Controller
              name="customText"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={`${id}-custom`}>
                    Custom reason
                  </FieldLabel>
                  <Textarea
                    {...field}
                    className="resize-none"
                    id={`${id}-custom`}
                    autoFocus
                    placeholder={
                      reason.customPlaceholder ?? "Enter your reason"
                    }
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError errors={[fieldState.error]} />
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    className="self-start"
                    onClick={() => {
                      form.setValue("selected", "")
                      form.clearErrors()
                      setCustom(false)
                    }}
                  >
                    <ArrowLeftIcon /> Choose another reason
                  </Button>
                </Field>
              )}
            />
          ) : (
            <Controller
              name="selected"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={`${id}-reason`}>
                    {reason.label ?? "Reason"}
                  </FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value ?? "")
                      if (value === customValue) setCustom(true)
                    }}
                  >
                    <SelectTrigger
                      id={`${id}-reason`}
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue>
                        {reason.options.find(
                          (option) => option.value === field.value
                        )?.label ??
                          reason.placeholder ??
                          "Select a reason"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {reason.options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                      <SelectItem value={customValue}>
                        {reason.customLabel ?? "Custom"}{" "}
                        <ChevronRightIcon className="pointer-events-none absolute right-2 size-4" />
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          ))}
        <FieldError className="text-center">
          {form.formState.errors.root?.message}
        </FieldError>
        <div className="flex gap-3 border-t border-border pt-4">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            disabled={pending}
            onClick={onCancel}
          >
            {cancelLabel}
          </Button>
          <LoadingButton
            type="submit"
            variant={destructive ? "destructive-solid" : "default"}
            className="flex-1"
            pending={pending}
          >
            {confirmLabel}
          </LoadingButton>
        </div>
      </form>
    </DialogContent>
  )
}
