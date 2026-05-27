import type { CvFormValues } from "@/features/cv-builder/schema";
import { getTemplateFieldValue } from "@/features/cv-builder/template/utils";
import { useEffect } from "react";
import { useFormContext, type FieldPath } from "react-hook-form";

interface UseApplyPlaceholderOnTabKeyArgs {
  fieldName: FieldPath<CvFormValues> | null;
}

export function useApplyPlaceholderOnTabKey({
  fieldName
}: UseApplyPlaceholderOnTabKeyArgs) {
  const { setValue, getFieldState,  } = useFormContext<CvFormValues>();
  useEffect(() => {
    function keyDownHandler(e: globalThis.KeyboardEvent) {
      if (!fieldName) return;
      if (e.key === "Tab" && !getFieldState(fieldName).isDirty) {
        e.preventDefault();
        setValue(fieldName, getTemplateFieldValue(fieldName), { shouldDirty: true });
      }
    }

    document.addEventListener("keydown", keyDownHandler);

    return () => {
      document.removeEventListener("keydown", keyDownHandler);
    };
  }, [fieldName]);
}