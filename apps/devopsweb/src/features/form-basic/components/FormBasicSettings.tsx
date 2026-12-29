import type { FormBasicSettingsProps } from "../types/form-basic.types";

export function FormBasicSettings({
  title,
  description,
  buttonTitle,
  onButtonTitleChange,
  onTitleChange,
  onDescriptionChange,
}: FormBasicSettingsProps) {
  return (
    <section aria-label="Form settings" className="fb-panel fb-box">
      <header className="fb-box-header">
        <h2 className="fb-heading">Settings</h2>
        <p className="fb-description">Give your form a title that people will recognize.</p>
      </header>
      <div className="fb-field">
        <div className="fb-tagged-input">
          <label htmlFor="form-basic-title" className="fb-input-tag">
            Title
          </label>
          <input
            id="form-basic-title"
            aria-label="Form title"
            className="fb-control fb-tagged-control"
            placeholder="e.g. Contact us"
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
          />
        </div>
      </div>
      <div className="fb-field">
        <div className="fb-tagged-input">
          <label htmlFor="form-basic-description" className="fb-input-tag">
            Description
          </label>
          <input
            id="form-basic-description"
            aria-label="Form description"
            className="fb-control fb-tagged-control"
            placeholder="e.g. Tell us how we can help"
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
          />
        </div>
      </div>
      <div className="fb-field">
        <div className="fb-tagged-input">
          <label htmlFor="form-basic-button-title" className="fb-input-tag">
            Button title
          </label>
          <input
            id="form-basic-button-title"
            className="fb-control fb-tagged-control"
            placeholder="e.g. Submit"
            value={buttonTitle}
            onChange={(event) => onButtonTitleChange(event.target.value)}
          />
        </div>
      </div>
    </section>
  );
}
