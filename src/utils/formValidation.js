export const InputValidation = (formData, rules) => {
  let errors = {};
  for (const field in formData) {
    const value = formData[field];
    const rule = rules[field];
    if (rule) {
      if (rule.required && !value) {
        errors[field] = rule.msg || "This field is required.";
      } else if (rule.minLength && value.length < rule.minLength) {
        errors[field] = rule.msg || `Minimum length is ${rule.minLength}.`;
      } else if (rule.regex && !rule.regex.test(value)) {
        errors[field] = rule.msg || "Invalid format.";
      }
    }
  }
  return errors;
};