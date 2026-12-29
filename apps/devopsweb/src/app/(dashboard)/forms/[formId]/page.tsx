import FormResponsesScreen from "@/src/features/form-basic/screens/FormResponsesScreen";

export default async function FormResponsesPage({
  params,
}: {
  params: Promise<{ formId: string }>;
}) {
  const { formId } = await params;
  return <FormResponsesScreen formId={formId} />;
}
