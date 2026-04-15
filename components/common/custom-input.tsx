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
  disabled?: boolean;
}

export default function CustomInput<T extends FieldValues>({
  form,
  name,
  label,
  type,
  placeholder,
  options,
  disabled,
}: CustomInputProps<T>) {
  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <Field orientation="vertical" className="grid gap-2">
          <FieldLabel htmlFor={field.name} className="font-medium">
            {label}
          </FieldLabel>
          {type === "select" ? (
            <Select
              onValueChange={field.onChange}
              value={field.value || undefined}
              disabled={disabled}
            >
              <SelectTrigger
                id={field.name}
                className="focus-visible:ring-ring/0 h-auto! border-[#E4E4E4]! bg-transparent! p-3 shadow-none"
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
              disabled={disabled}
              className="focus-visible:ring-ring/0 h-auto border-[#E4E4E4]! bg-transparent! p-3 text-base shadow-none"
              autoComplete={
                name === "password" ? "current-password" : undefined
              }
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
