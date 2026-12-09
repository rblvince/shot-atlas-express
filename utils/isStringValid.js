// A string is valid when it is really a string and not empty (nor only spaces).
const isStringValid = (value) => typeof value === 'string' && value.trim().length > 0;

export default isStringValid;
