import { useEffect, useState } from "react";
import { Input } from "~/components/ui/input";
import { convertMMToPx, convertPxToMM } from "../helper/size";
import { useDndStore } from "../store/dndStore";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { CertificateTypeLabels, type CertificateType } from "../schema";

export const Layout = () => {
  const [updatedPageDetails, setUpdatedPageDetails] = useState({
    pageWidth: 0,
    pageHeight: 0,
    pageMarginTop: 0,
    pageMarginBottom: 0,
    pageMarginLeft: 0,
    pageMarginRight: 0,
  });
  const pageDetails = useDndStore((s) => s.pageDetails);
  const setTemplateType = useDndStore((s) => s.setTemplateType);
  const templateType = useDndStore(s => s.templateType)
  const updatePageDetails = useDndStore((s) => s.setPageDetails);

  useEffect(() => {
    if (pageDetails) {
      let newDetails = { ...updatedPageDetails };
      if (
        parseFloat(convertPxToMM(pageDetails.width)) !== newDetails.pageWidth
      ) {
        newDetails.pageWidth = parseFloat(convertPxToMM(pageDetails.width));
      }
      if (
        parseFloat(convertPxToMM(pageDetails.height)) !== newDetails.pageHeight
      ) {
        newDetails.pageHeight = parseFloat(convertPxToMM(pageDetails.height));
      }
      if (
        parseFloat(convertPxToMM(pageDetails.pageMarginTop ?? 0)) !==
        newDetails.pageMarginTop
      ) {
        newDetails.pageMarginTop = parseFloat(
          convertPxToMM(pageDetails.pageMarginTop ?? 0)
        );
      }
      if (
        parseFloat(convertPxToMM(pageDetails.pageMarginBottom ?? 0)) !==
        newDetails.pageMarginBottom
      ) {
        newDetails.pageMarginBottom = parseFloat(
          convertPxToMM(pageDetails.pageMarginBottom ?? 0)
        );
      }
      if (
        parseFloat(convertPxToMM(pageDetails.pageMarginRight ?? 0)) !==
        newDetails.pageMarginRight
      ) {
        newDetails.pageMarginRight = parseFloat(
          convertPxToMM(pageDetails.pageMarginRight ?? 0)
        );
      }
      if (
        parseFloat(convertPxToMM(pageDetails.pageMarginLeft ?? 0)) !==
        newDetails.pageMarginLeft
      ) {
        newDetails.pageMarginLeft = parseFloat(
          convertPxToMM(pageDetails.pageMarginLeft ?? 0)
        );
      }
      setUpdatedPageDetails(newDetails);
    }
  }, [pageDetails]);

  const handleUpdateDetail = (
    key: keyof typeof updatedPageDetails,
    value: number
  ) => {
    let newDetails = { ...updatedPageDetails };
    newDetails[key] = value;
    updatePageDetails({
      width: parseFloat(convertMMToPx(newDetails.pageWidth)),
      height: parseFloat(convertMMToPx(newDetails.pageHeight)),
      pageMarginTop: parseFloat(convertMMToPx(newDetails.pageMarginTop)),
      pageMarginBottom: parseFloat(convertMMToPx(newDetails.pageMarginBottom)),
      pageMarginLeft: parseFloat(convertMMToPx(newDetails.pageMarginLeft)),
      pageMarginRight: parseFloat(convertMMToPx(newDetails.pageMarginRight)),
    });
  };

  return (
    <div className="overflow-auto p-4 bg-white h-full">
      <h1 className="text-md mb-2">Layout</h1>

      <div>
        <div className="mt-4 font-bold">Size</div>
        <div className="mt-2">
          <div className="flex gap-1 items-end">
            <div className="grow pr-1 py-2">
              <div className="mb-2">Width (mm)</div>
              <Input
                type="number"
                step={0.1}
                value={updatedPageDetails.pageWidth || ""}
                onChange={(e) =>
                  handleUpdateDetail(
                    "pageWidth",
                    parseFloat(e.currentTarget.value || "0")
                  )
                }
              />
            </div>
            <div className="grow py-2">
              <div className="mb-2">Height (mm)</div>
              <Input
                type="number"
                step={0.1}
                value={updatedPageDetails.pageHeight || ""}
                onChange={(e) =>
                  handleUpdateDetail(
                    "pageHeight",
                    parseFloat(e.currentTarget.value || "0")
                  )
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="mt-4 font-bold">Margin (mm)</div>
        <div className="mt-2">
          <div className="flex gap-1 items-end">
            <div className="grow pr-1 py-2">
              <div className="mb-2">Top</div>
              <Input
                type="number"
                step={0.1}
                value={updatedPageDetails.pageMarginTop || ""}
                onChange={(e) =>
                  handleUpdateDetail(
                    "pageMarginTop",
                    parseFloat(e.currentTarget.value || "0")
                  )
                }
              />
            </div>
            <div className="grow py-2">
              <div className="mb-2">Left</div>
              <Input
                type="number"
                step={0.1}
                value={updatedPageDetails.pageMarginLeft || ""}
                onChange={(e) =>
                  handleUpdateDetail(
                    "pageMarginLeft",
                    parseFloat(e.currentTarget.value || "0")
                  )
                }
              />
            </div>
          </div>
          <div className="flex gap-1 items-end">
            <div className="grow pr-1 py-2">
              <div className="mb-2">Right</div>
              <Input
                type="number"
                step={0.1}
                value={updatedPageDetails.pageMarginRight || ""}
                onChange={(e) =>
                  handleUpdateDetail(
                    "pageMarginRight",
                    parseFloat(e.currentTarget.value || "0")
                  )
                }
              />
            </div>
            <div className="grow py-2">
              <div className="mb-2">Bottom</div>
              <Input
                type="number"
                step={0.1}
                value={updatedPageDetails.pageMarginBottom || ""}
                onChange={(e) =>
                  handleUpdateDetail(
                    "pageMarginBottom",
                    parseFloat(e.currentTarget.value || "0")
                  )
                }
              />
            </div>
          </div>
           <div className="flex gap-1 items-end">
            <div className="grow pr-1 py-2">
              <div className="mb-2">Template type</div>
                    <Select value={templateType} onValueChange={(val) => setTemplateType(val as CertificateType)}>
                      <SelectTrigger className="w-[130px] h-8">
                          <SelectValue placeholder='Select type' />
                      </SelectTrigger>
                      <SelectContent>
                          {Object.entries(CertificateTypeLabels).map(([value, title]) => (
                              <SelectItem key={value} value={value}>
                                  {title}
                              </SelectItem>
                          ))}
                      </SelectContent>
                  </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
