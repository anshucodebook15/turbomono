"use client";

import { FormBuilder } from "./components/FormBuilder";
import { useFormQuestions } from "./hooks/useFormQuestions";

const FormQuestionFeature = () => {
  const builder = useFormQuestions();
  return <FormBuilder builder={builder} />;
};

export default FormQuestionFeature;
