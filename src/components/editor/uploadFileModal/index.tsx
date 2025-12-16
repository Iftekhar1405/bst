import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useState, type PropsWithChildren } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { CertificateThemeFileType } from "~/schema";
import { useEditorContext } from "../providers/editorProvider";

export type UploadFileModalProps = {
  type: CertificateThemeFileType;
} & PropsWithChildren;

const UploadFileForm = z
  .object({
    fileName: z.string().min(2, {
      message: "File name must be at least 2 characters.",
    }),
    type: z.nativeEnum(CertificateThemeFileType),
    file: z.instanceof(File).nullable(),
  })
  .refine((v) => v.file, {
    message: "File name and file are required.",
  });
type UploadFileFormSchema = z.infer<typeof UploadFileForm>;

export const UploadFileModal = ({ type, children }: UploadFileModalProps) => {
  const { onSaveTemplate } = useEditorContext();
  const [isOpen, setIsOpen] = useState(false);
  const client = useQueryClient();
  const form = useForm<UploadFileFormSchema>({
    resolver: zodResolver(UploadFileForm),
    defaultValues: {
      fileName: "",
      type: CertificateThemeFileType.UPLOAD,
      file: null,
    },
  });

  const selectedFile = form.watch("file");

  const onSubmit = (data: UploadFileFormSchema) => {
    if (data.file) {
      onSaveTemplate({
        fileName: data.fileName,
        file: data.file,
        type,
      });
      setIsOpen(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("file", file);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogTitle>Upload File</DialogTitle>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name="fileName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="file"
              render={() => (
                <FormItem className="mt-4">
                  <FormLabel>File</FormLabel>
                  <FormMessage />
                  <FormControl>
                    <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center hover:border-blue-500 transition-colors">
                      <Input
                        id="photo-upload"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <label htmlFor="photo-upload" className="cursor-pointer">
                        <div className="flex flex-col items-center justify-center py-3">
                          <svg
                            className="w-10 h-10 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            ></path>
                          </svg>
                          <p className="mt-2 text-base font-medium text-gray-700">
                            Click to select photos
                          </p>
                          <p className="text-sm text-gray-500">
                            {selectedFile
                              ? `${selectedFile.name}`
                              : "JPG, PNG files"}
                          </p>
                        </div>
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="w-full mt-4" type="submit">
              Upload file
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
