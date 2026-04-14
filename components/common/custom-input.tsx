import type { InputHTMLAttributes } from "react";

import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, Control, FieldPath, FieldValues } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type InputType = InputHTMLAttributes<HTMLInputElement>["type"] | "select";

interface CustomInputProps<T extends FieldValues> {
  form: {
    control: Control<T>;
  };
  name: FieldPath<T>;
  label: string;
  type: InputType;
  placeholder?: string;
  options?: { label: string; value: string }[];
}

export default function CustomInput<T extends FieldValues>({
  form,
  name,
  label,
  type,
  placeholder,
  options,
}: CustomInputProps<T>) {
  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <Field
          orientation="vertical"
          className="grid gap-2"
          data-invalid={fieldState.invalid}
        >
          <FieldLabel htmlFor={field.name} className="font-medium">
            {label}
          </FieldLabel>
          {type === "select" ? (
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <SelectTrigger
                id={field.name}
                aria-invalid={fieldState.invalid}
                className="focus-visible:ring-ring/0 h-auto! border-[#E4E4E4]! bg-transparent! p-3 shadow-none aria-invalid:ring-0"
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent className="border-[#E4E4E4]! shadow-none">
                {options?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Input
              id={field.name}
              type={type}
              placeholder={placeholder}
              className="focus-visible:ring-ring/0 h-auto border-[#E4E4E4]! bg-transparent! p-3 text-base shadow-none aria-invalid:ring-0"
              autoComplete={
                name === "password" ? "current-password" : undefined
              }
              aria-invalid={fieldState.invalid}
              {...field}
            />
          )}
          {fieldState.invalid && (
            <FieldError className="text-xs" errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  );
}
