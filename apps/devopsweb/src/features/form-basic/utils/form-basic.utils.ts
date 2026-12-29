import { UNTITLED_FORM_BASIC_TITLE } from "../constants/form-basic.constants";

export function getFormBasicDisplayTitle(title: string) {
  return title.trim() || UNTITLED_FORM_BASIC_TITLE;
}
