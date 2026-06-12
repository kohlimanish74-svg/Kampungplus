export function toggleSelection(selected: string[], value: string) {
  return selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value];
}

export function optionButtonClasses(active: boolean, disabled: boolean) {
  return `option-pill${active ? ' active' : ''}${disabled ? ' disabled' : ''}`;
}
