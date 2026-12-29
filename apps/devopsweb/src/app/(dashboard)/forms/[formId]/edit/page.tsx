import FormEditScreen from "@/src/features/form-basic/screens/FormEditScreen";

export default async function EditFormPage({ params }: { params: Promise<{ formId: string }> }) {
  const { formId } = await params;
  return <FormEditScreen formId={formId} />;
}
