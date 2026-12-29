import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

type FieldProps = { label: string; id?: string };

export function TextField({ label, id, className, name, ...props }: InputHTMLAttributes<HTMLInputElement> & FieldProps) {
  const controlId = id || name || label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="form-field" htmlFor={controlId}>
      {label}
      <input {...props} className={["form-control", className].filter(Boolean).join(" ")} id={controlId} name={name} />
    </label>
  );
}

export function TextAreaField({ label, id, className, name, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & FieldProps) {
  const controlId = id || name || label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="form-field" htmlFor={controlId}>
      {label}
      <textarea {...props} className={["form-control", className].filter(Boolean).join(" ")} id={controlId} name={name} />
    </label>
  );
}

export function SelectField({ label, id, className, name, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & FieldProps & { children: ReactNode }) {
  const controlId = id || name || label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="form-field" htmlFor={controlId}>
      {label}
      <select {...props} className={["form-control", className].filter(Boolean).join(" ")} id={controlId} name={name}>
        {children}
      </select>
    </label>
  );
}
