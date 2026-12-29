import {
  FORM_BASIC_STORAGE_PREFIX,
  FORM_BASIC_STORAGE_VERSION,
} from "../constants/form-basic.constants";
import {
  formBasicCreateFormSchema,
  formBasicResponseSchema,
  formBasicSavedFormSchema,
  formBasicStorageRecordSchema,
  formBasicSubmitResponseSchema,
  createFormBasicAnswersSchema,
} from "../schemas/form-basic.schema";
import { useFormBasicSavedFormsStore } from "../store/form-basic-saved-forms.store";
import type {
  FormBasicSavedData,
  FormBasicResponse,
  FormBasicSavedForm,
  FormBasicSavedFormsActions,
  FormBasicStorageRecord,
} from "../types/form-basic.types";

const pendingCreations = new Map<string, Promise<FormBasicSavedForm>>();
const pendingSubmissions = new Map<string, Promise<FormBasicResponse>>();

function getRecordKey(record: FormBasicStorageRecord) {
  return `${FORM_BASIC_STORAGE_PREFIX}${record.kind}:${record.data.id}`;
}

function readSavedData(storage: Storage): FormBasicSavedData {
  const data: FormBasicSavedData = { forms: [], responses: [] };
  const keys = Object.keys(storage).filter((key) => key.startsWith(FORM_BASIC_STORAGE_PREFIX));

  for (const key of keys.sort()) {
    const value = storage.getItem(key);
    if (value === null) continue;

    let record: FormBasicStorageRecord;
    try {
      record = formBasicStorageRecordSchema.parse(JSON.parse(value));
    } catch (cause) {
      throw new Error(
        "Saved form data is invalid or uses an unsupported version. Restore the affected record and retry.",
        { cause },
      );
    }
    if (getRecordKey(record) !== key) {
      throw new Error("A saved record's ID does not match its storage key. Restore it and retry.");
    }

    if (record.kind === "form") data.forms.push(record.data);
    else data.responses.push(record.data);
  }

  const formIds = new Set(data.forms.map((form) => form.id));
  if (data.responses.some((response) => !formIds.has(response.formId))) {
    throw new Error("A saved response refers to an unavailable form. Restore its form and retry.");
  }
  return data;
}

// Each operation reads current records before writing one independent key.
function withStorage<T>(operation: (storage: Storage) => T): T {
  const store = useFormBasicSavedFormsStore.getState();
  store.setStorageStatus("loading");
  try {
    if (typeof window === "undefined") {
      throw new Error("Local forms are available after the page opens in a browser.");
    }
    const storage = window.localStorage;
    store.replaceSavedData(readSavedData(storage));
    const result = operation(storage);
    store.setStorageStatus("ready");
    return result;
  } catch (cause) {
    const message =
      cause instanceof Error || cause instanceof DOMException
        ? cause.message
        : "Could not access local form storage. Please retry.";
    store.setStorageStatus("error", message);
    throw new Error(message, { cause });
  }
}

export const formBasicSavedFormsService: FormBasicSavedFormsActions = {
  async initializeStorage() {
    withStorage(() => undefined);
  },

  createForm(input) {
    const parsed = formBasicCreateFormSchema.safeParse(input);
    if (!parsed.success) return Promise.reject(parsed.error);

    const requestKey = JSON.stringify(parsed.data);
    const pending = pendingCreations.get(requestKey);
    if (pending) return pending;

    const creation = Promise.resolve()
      .then(() =>
        withStorage((storage) => {
          const form = formBasicSavedFormSchema.parse({
            ...parsed.data,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
          });
          const record: FormBasicStorageRecord = {
            version: FORM_BASIC_STORAGE_VERSION,
            kind: "form",
            data: form,
          };
          const key = getRecordKey(record);
          if (storage.getItem(key) !== null) {
            throw new Error("This form ID already exists. Try creating the form again.");
          }
          storage.setItem(key, JSON.stringify(record));
          useFormBasicSavedFormsStore.getState().addSavedForm(form);
          return formBasicSavedFormSchema.parse(form);
        }),
      )
      .finally(() => pendingCreations.delete(requestKey));

    pendingCreations.set(requestKey, creation);
    return creation;
  },

  async getForm(formId) {
    return withStorage(() => {
      const form = useFormBasicSavedFormsStore.getState().forms.find((item) => item.id === formId);
      return form ? formBasicSavedFormSchema.parse(form) : null;
    });
  },

  submitResponse(input) {
    const parsed = formBasicSubmitResponseSchema.safeParse(input);
    if (!parsed.success) return Promise.reject(parsed.error);

    const requestKey = JSON.stringify({
      formId: parsed.data.formId,
      answers: Object.fromEntries(
        Object.entries(parsed.data.answers).sort(([firstId], [secondId]) =>
          firstId.localeCompare(secondId),
        ),
      ),
    });
    const pending = pendingSubmissions.get(requestKey);
    if (pending) return pending;

    const submission = Promise.resolve()
      .then(async () => {
        const form = await formBasicSavedFormsService.getForm(parsed.data.formId);
        if (!form) throw new Error("This form is unavailable. Your response could not be saved.");
        const answers = createFormBasicAnswersSchema(form.questions).parse(parsed.data.answers);
        const response = formBasicResponseSchema.parse({
          formId: form.id,
          answers,
          id: crypto.randomUUID(),
          submittedAt: new Date().toISOString(),
        });
        return formBasicSavedFormsService.saveResponse(response);
      })
      .finally(() => pendingSubmissions.delete(requestKey));

    pendingSubmissions.set(requestKey, submission);
    return submission;
  },

  async saveResponse(input) {
    const response = formBasicResponseSchema.parse(input);
    return withStorage((storage) => {
      const { forms, responses } = useFormBasicSavedFormsStore.getState();
      if (!forms.some((form) => form.id === response.formId)) {
        throw new Error("The form for this response is unavailable.");
      }
      const previous = responses.find((item) => item.id === response.id);
      if (previous) {
        const matchesPrevious =
          previous.formId === response.formId &&
          previous.submittedAt === response.submittedAt &&
          Object.keys(previous.answers).length === Object.keys(response.answers).length &&
          Object.entries(previous.answers).every(
            ([questionId, answer]) => response.answers[questionId] === answer,
          );
        if (!matchesPrevious) {
          throw new Error("This response ID already contains different answers.");
        }
        return formBasicResponseSchema.parse(previous);
      }

      const record: FormBasicStorageRecord = {
        version: FORM_BASIC_STORAGE_VERSION,
        kind: "response",
        data: response,
      };
      storage.setItem(getRecordKey(record), JSON.stringify(record));
      useFormBasicSavedFormsStore.getState().addResponse(response);
      return formBasicResponseSchema.parse(response);
    });
  },
};
