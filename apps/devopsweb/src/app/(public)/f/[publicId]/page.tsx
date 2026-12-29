import FormBasicRespondentFeature from "@/src/features/form-basic/respondent";

export default async function PublicSubmissionPage({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  const { publicId } = await params;
  return <FormBasicRespondentFeature key={publicId} formId={publicId} />;
}
