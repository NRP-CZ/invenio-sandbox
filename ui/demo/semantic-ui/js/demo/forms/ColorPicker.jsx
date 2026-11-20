import { useField } from "formik";
import { HexColorInput, HexColorPicker } from "react-colorful";
import { Form, Label } from "semantic-ui-react";
import { useFieldData } from "@js/oarepo_ui/forms";

export const ColorPicker = ({
  fieldPath,
}) => {
  const { getFieldData } = useFieldData();
  const fieldData = getFieldData({ fieldPath, icon: "paint brush" });
  const [field, meta, { setValue }] = useField(fieldPath);
  const value = field.value || "";
  const fieldLabel = fieldData.label;
  const helpText = fieldData.helpText;
  const error = meta.error || (!meta.touched && meta.initialError);

  return (
    <Form.Field required={fieldData.required} error={!!error}>
      {fieldLabel && <label htmlFor={fieldPath}>{fieldLabel}</label>}
      {helpText && <label class="helptext">{helpText}</label>}
      <HexColorPicker color={value} onChange={setValue} />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginTop: "10px",
        }}
      >
        <div
          style={{
            width: "30px",
            height: "30px",
            backgroundColor: value || "transparent",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <HexColorInput
          id={fieldPath}
          color={value}
          onChange={setValue}
          prefixed
        />
      </div>
      {error && (
        <Label pointing prompt>
          {typeof error === "string" ? error : error.message}
        </Label>
      )}
    </Form.Field>
  );
};

export default ColorPicker;
