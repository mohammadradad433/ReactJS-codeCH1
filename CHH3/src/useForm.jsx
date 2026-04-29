import { useState } from "react";

export default function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues || {});
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    runValidation();
  };

  // validation (sync + async)
  const runValidation = async () => {
    if (!validate) return {};

    const result = validate(values);

    const resolvedErrors = result instanceof Promise ? await result : result;

    setErrors(resolvedErrors || {});
    return resolvedErrors || {};
  };

  // submit
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    const validationErrors = await runValidation();

    const hasErrors = Object.keys(validationErrors).length > 0;

    if (hasErrors) return;

    if (onSubmit) {
      setLoading(true);
      await onSubmit(values);
      setLoading(false);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    loading,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
}