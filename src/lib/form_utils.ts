export const getFormErrors = (errors: FieldErrors) => {
  return errors.map((error) => error.message).join(", ");
};
