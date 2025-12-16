import { RiUploadCloudLine } from "react-icons/ri";
import { Button } from "~/components/ui/button";
import { CertificateThemeFileType } from "~/schema";
import { ELEMENT_TYPES } from "../schema";
import { useDndStore } from "../store/dndStore";
import { UploadFileModal } from "../uploadFileModal";
import { ImageGridLayout, type ImageGridLayoutProps } from "./imageGridLayout";

export const EditorImages = () => {
  const templateImages = useDndStore((s) => s.templateImages);
  const addItemAction = useDndStore((s) => s.addItemAction);

  const handleSelectImage: ImageGridLayoutProps["onSelect"] = (url) => {
    addItemAction({
      x: 20,
      y: 20,
      w: 200,
      h: 200,
      type: ELEMENT_TYPES.image,
      src: url,
    });
  };

  return (
    <div className="overflow-auto p-4 bg-white h-full">
      <div className="mb-5 flex justify-between items-center">
        <h1 className="text-md">Images</h1>
        <UploadFileModal type={CertificateThemeFileType.UPLOAD}>
          <Button>
            <RiUploadCloudLine />
            Upload image
          </Button>
        </UploadFileModal>
      </div>
      <ImageGridLayout data={templateImages} onSelect={handleSelectImage} />
    </div>
  );
};
