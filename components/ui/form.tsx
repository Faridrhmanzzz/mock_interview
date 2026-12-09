"use client"

import * as React from "react"
import {
    Controller,
    ControllerProps,
    FieldPath,
    FieldValues,
    FormProvider,
    useFormContext,
} from "react-hook-form"

export const Form = FormProvider

type FormFieldContextValue<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
    name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
    {} as FormFieldContextValue
)

export const FormField = <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
    ...props
}: ControllerProps<TFieldValues, TName>) => {
    return (
        <FormFieldContext.Provider value={{ name: props.name }}>
            <Controller {...props} />
        </FormFieldContext.Provider>
    )
}

export const FormItem = ({ children }: { children: React.ReactNode }) => {
    return <div className="space-y-2">{children}</div>
}

export const FormLabel = ({ children }: { children: React.ReactNode }) => {
    return <label className="text-sm font-medium">{children}</label>
}

export const FormControl = ({ children }: { children: React.ReactNode }) => {
    return <div>{children}</div>
}

export const FormDescription = ({ children }: { children: React.ReactNode }) => {
    return <p className="text-sm text-gray-500">{children}</p>
}

export interface FormMessageProps extends React.HTMLAttributes<HTMLParagraphElement> {
    name?: string
}

export const FormMessage = ({
    children,
    className,
    name: propName,
    ...props
}: FormMessageProps) => {
    const fieldContext = React.useContext(FormFieldContext)
    const { formState, getFieldState } = useFormContext()

    const fieldName = propName || fieldContext?.name
    const fieldState = fieldName ? getFieldState(fieldName, formState) : null
    const error = fieldState?.error || (fieldName ? (formState.errors as any)?.[fieldName] : null)

    const body = error ? String(error?.message) : children

    if (!body) return null

    return (
        <p className={`text-sm text-red-500 ${className || ""}`} {...props}>
            {body}
        </p>
    )
}