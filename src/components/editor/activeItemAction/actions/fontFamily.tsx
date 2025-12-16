import debounce from "lodash/debounce";
import { ArrowLeftIcon, ArrowRightIcon, Upload } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { BiCheckCircle } from "react-icons/bi";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Separator } from "~/components/ui/separator";
import { accessibleOnClick } from "~/utills";
import { Clickable } from "../../common/clickable";
import { FontFamilyWrapper } from "../../fontFamilWrapper";
import type { EditorItem } from "../../schema";
import { useDndStore, type EditorDndStore } from "../../store/dndStore";
import { useEditorContext } from "../../providers/editorProvider";

type FontFamilyActionProps = {
  fontFamily: EditorItem["fontFamily"];
  selectFamily: (family: EditorDndStore["googleFonts"][0]) => void;
};

const PAGE_SIZE = 15;

export const FontFamilyAction = ({
  fontFamily,
  selectFamily,
}: FontFamilyActionProps) => {
  const [searchFont, setSearchFont] = useState("");
  const getGoogleFonts = useDndStore((s) => s.getGoogleFonts);
  const googleFonts = useDndStore((s) => s.googleFonts);
  const [currentPage, setCurrentPage] = useState(0);

  const [visibleFonts, setVisibleFonts] = useState<{
    fonts: EditorDndStore["googleFonts"];
    totalFonts: number;
  }>({ fonts: [], totalFonts: 0 });

  const setNewGoogleFonts = useCallback(
    debounce((searchFont: string, page: number) => {
      const filteredFonts = googleFonts.filter(
        (font) =>
          font.family === fontFamily ||
          font.family.toLowerCase().includes(searchFont.toLowerCase())
      );
      setVisibleFonts({
        fonts: filteredFonts.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
        totalFonts: filteredFonts.length,
      });
    }, 400),
    [fontFamily, googleFonts]
  );

  useEffect(() => {
    setCurrentPage(0);
    setNewGoogleFonts(searchFont, 0);
  }, [searchFont, googleFonts]);

  useEffect(() => {
    getGoogleFonts();
  }, [getGoogleFonts]);

  const handleNextPage = () => {
    setCurrentPage((prev) => prev + 1);
    setNewGoogleFonts(searchFont, currentPage + 1);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prev) => prev - 1);
    setNewGoogleFonts(searchFont, currentPage - 1);
  };

  return (
    <div>
      <Popover>
        <PopoverTrigger asChild>
          <div>
            <Clickable className="border">
              <div
                className="px-2 min-w-[100px] truncate max-w-[100px]"
                style={{
                  fontFamily: fontFamily,
                }}
              >
                {fontFamily ?? "Font family"}
              </div>
            </Clickable>
          </div>
        </PopoverTrigger>
        <PopoverContent className="mt-4">
          <div className="flex items-center gap-2">
            <Input
              type="text"
              value={searchFont}
              placeholder={`Search around ${googleFonts.length} fonts`}
              onChange={(e) => setSearchFont(e.target.value)}
            />
          </div>
          <FontFamilyWrapper
            fonts={(visibleFonts.fonts ?? [])?.map((f) => ({
              name: f.family,
              url: f.files.regular,
            }))}
          >
            <div className="mt-4">
              {visibleFonts.totalFonts === 0 ? (
                <div className="pt-4 pb-20">
                  <div>
                    No fonts found for <b>{searchFont}</b>
                  </div>
                </div>
              ) : (
                visibleFonts.fonts.map((font) => (
                  <div >
                    <div
                      style={{
                        fontFamily: `"${font.family}"`,
                      }}
                      className="px-2 flex cursor-pointer justify-between"
                      {...accessibleOnClick(() => selectFamily(font))}
                    >
                      <div>{font.family} sdfsd</div>
                      <div>
                        {font.family === fontFamily ? (
                          <BiCheckCircle className="text-green-500" size={20} />
                        ) : null}
                      </div>
                    </div>
                    <Separator className="my-2" />
                  </div>
                ))
              )}
            </div>
            <div className="flex justify-between items-center gap-2">
              <UploadCustomFontDialog />
              <div className="flex justify-end gap-2 items-center">
                <Button
                  disabled={currentPage === 0}
                  onClick={handlePreviousPage}
                  variant="outline"
                >
                  <ArrowLeftIcon size={20} />
                </Button>
                <Button
                  disabled={
                    currentPage ===
                    Math.ceil(visibleFonts.totalFonts / PAGE_SIZE) - 1
                  }
                  onClick={handleNextPage}
                  variant="outline"
                >
                  <ArrowRightIcon size={20} />
                </Button>
              </div>
            </div>
          </FontFamilyWrapper>
        </PopoverContent>
      </Popover>
    </div>
  );
};


const UploadCustomFontDialog = () => {
  const { onUploadFont } = useEditorContext();
  const [isOpen, setIsOpen] = useState(false);
  const [fontDetails, setFontDetails] = useState<{
    name: string;
    fontFamily: null | File;
  }>({
    name: '',
    fontFamily: null
  })

  const fileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFontDetails(pre => ({
        ...pre,
        fontFamily: file
      }));
      
    }
  }

  const handleUploadFont = () => {
    setIsOpen(false);
    setFontDetails({
      name: '',
      fontFamily: null
    });
    if(fontDetails.fontFamily)
    onUploadFont({
      file: fontDetails.fontFamily,
      name: fontDetails.name
    })
  }

  return <Popover onOpenChange={setIsOpen} open={isOpen}>
      <PopoverTrigger>
          <Button size='sm' variant='outline'>
            <Upload size={20} />Upload
          </Button>
      </PopoverTrigger>
      <PopoverContent align='end' side="top">
          <div className="flex flex-col gap-2">
              <div className="mt-4 font-bold">Font name</div>
              <Input value={fontDetails.name} onChange={e => setFontDetails(pre => ({
              ...pre, 
              name: e.target.value
            }))} className="w-full" type="text" />
          </div>
           <div className="mb-10 flex flex-col gap-2">
              <div className="mt-4 font-bold">File</div>
              <Input type='file'accept=".ttf,.otf,.woff,.woff2,.eot" onChange={fileInputChange}/>
          </div>
          <Button onClick={handleUploadFont} className="w-full">Add font</Button>
      </PopoverContent>
    </Popover>
      
}