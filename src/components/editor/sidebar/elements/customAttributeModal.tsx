import { DialogTitle } from "@radix-ui/react-dialog";
import { InfoIcon } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
} from "~/components/ui/dialog";
import { Form, FormControl, FormLabel } from "~/components/ui/form";
import { SuggestVariableInput } from "../../common/suggestVariableInput";
import { Textarea } from "~/components/ui/textarea";
import type { CustomAttributeType } from "~/schema";
import { CreateKeyFromLabel } from "./utils";


type CustomAttributeModalProps = {
  fieldOptions: {
    title: string;
    value: string;
  }[];
  isOpen: boolean;
  onClose: () => void;
  createNewField: (data: CustomAttributeType) => void;
};

export const CustomAttributeModal = ({
  fieldOptions,
  isOpen,
  onClose,
  createNewField,
}: CustomAttributeModalProps) => {
  const form = useForm<CustomAttributeType>({
    defaultValues: {
      key: "",
      description: "",
      label: ''
    },
  });
  const { control, setValue, handleSubmit, reset, watch } = form;
  const onSubmit = (d: CustomAttributeType) => {
    if (!d.label.trim()) return;
    createNewField({...d, key: CreateKeyFromLabel(d.label) });
    reset({
      key: "",
      description: "",
      label: ''
    });
    onClose();
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Create new field</DialogTitle>
              <DialogDescription>
                Create new input fields for your template to combine two
                variables.
              </DialogDescription>
            </DialogHeader>
            <div className="my-4">
              <div className="flex items-center gap-2 font-xs mt-2">
                <InfoIcon size={18}/> Press / to insert Fields
              </div>
              <FormControl aria-required className="mt-4">
                <div>
                  <FormLabel>Field name</FormLabel>
                  <div className="pos-relative">
                    <Controller
                      render={({ field }) => (
                        <SuggestVariableInput
                          value={field.value}
                          fieldOptions={fieldOptions}
                          inputProps={{
                            disabled: field.disabled,
                            onChange: field.onChange,
                            onBlur: field.onBlur,
                            ref: field.ref,
                            name: field.name,
                          }}
                          onChange={(v) => setValue("label", v)}
                        />
                      )}
                      control={control}
                      name="label"
                    ></Controller>
                  </div>
                </div>
              </FormControl>
              <FormControl className="mt-4">
                <div>
                  <FormLabel>Description</FormLabel>
                  <div className="pos-relative">
                    <Controller
                      render={({ field }) => <Textarea {...field} />}
                      control={control}
                      name="description"
                    ></Controller>
                  </div>
                </div>
              </FormControl>
            </div>
            <DialogFooter>
              <Button variant="ghost" className="mr-3" onClick={onClose}>
                Close
              </Button>
              <Button type="submit">Create field</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
