import {
  TbBorderCornerIos,
  TbRadiusBottomLeft,
  TbRadiusBottomRight,
  TbRadiusTopLeft,
  TbRadiusTopRight,
} from "react-icons/tb";
import { Input } from "~/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Slider } from "~/components/ui/slider";
import { Clickable } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type BorderRadiusActionProps = {
  borderTopLeftRadius?: TemplateStyle["borderTopLeftRadius"];
  borderTopRightRadius?: TemplateStyle["borderTopRightRadius"];
  borderBottomLeftRadius?: TemplateStyle["borderBottomLeftRadius"];
  borderBottomRightRadius?: TemplateStyle["borderBottomRightRadius"];
  onChange: (props: {
    borderTopLeftRadius?: TemplateStyle["borderTopLeftRadius"];
    borderTopRightRadius?: TemplateStyle["borderTopRightRadius"];
    borderBottomLeftRadius?: TemplateStyle["borderBottomLeftRadius"];
    borderBottomRightRadius?: TemplateStyle["borderBottomRightRadius"];
  }) => void;
};

export const BorderRadiusAction = ({
  borderTopLeftRadius,
  borderTopRightRadius,
  borderBottomLeftRadius,
  borderBottomRightRadius,
  onChange,
}: BorderRadiusActionProps) => {
  return (
    <div>
      <Popover>
        <PopoverTrigger asChild>
          <div>
            <Clickable>
              <TbBorderCornerIos size={20} />
            </Clickable>
          </div>
        </PopoverTrigger>
        <PopoverContent align="start" className="mt-4">
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex gap-2 items-center">
                <div className="bg-gray-100 p-2 rounded-sm">
                  <TbRadiusTopLeft size={20} />
                </div>
                Top left
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Slider
                  className="w-full grow"
                  value={[borderTopLeftRadius ?? 0]}
                  min={0}
                  max={400}
                  step={0.1}
                  onValueChange={(value) => {
                    onChange({
                      borderTopLeftRadius: value[0] ?? 0,
                    });
                  }}
                />
                <div>
                  <Input
                    className="w-20"
                    type="number"
                    value={borderTopLeftRadius ?? 0}
                    onChange={(e) => {
                      onChange({
                        borderTopLeftRadius: parseInt(
                          e.currentTarget.value ?? 0
                        ),
                      });
                    }}
                  />
                </div>
              </div>
            </div>
            <div>
              <div className="flex gap-2 items-center">
                <div className="bg-gray-100 p-2 rounded-sm">
                  <TbRadiusTopRight size={20} />
                </div>
                Top Right
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Slider
                  className="w-full grow"
                  value={[borderTopRightRadius ?? 0]}
                  min={0}
                  max={400}
                  step={0.1}
                  onValueChange={(value) => {
                    onChange({
                      borderTopRightRadius: value[0] ?? 0,
                    });
                  }}
                />
                <div>
                  <Input
                    className="w-20"
                    type="number"
                    value={borderTopRightRadius ?? 0}
                    onChange={(e) => {
                      onChange({
                        borderTopRightRadius: parseInt(
                          e.currentTarget.value ?? 0
                        ),
                      });
                    }}
                  />
                </div>
              </div>
            </div>
            <div>
              <div className="flex gap-2 items-center">
                <div className="bg-gray-100 p-2 rounded-sm">
                  <TbRadiusBottomLeft size={20} />
                </div>
                Bottom left
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Slider
                  className="w-full grow"
                  value={[borderBottomLeftRadius ?? 0]}
                  min={0}
                  max={400}
                  step={0.1}
                  onValueChange={(value) => {
                    onChange({
                      borderBottomLeftRadius: value[0] ?? 0,
                    });
                  }}
                />
                <div>
                  <Input
                    className="w-20"
                    type="number"
                    value={borderBottomLeftRadius ?? 0}
                    onChange={(e) => {
                      onChange({
                        borderBottomLeftRadius: parseInt(
                          e.currentTarget.value ?? 0
                        ),
                      });
                    }}
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex gap-2 items-center">
                <div className="bg-gray-100 p-2 rounded-sm">
                  <TbRadiusBottomRight size={20} />
                </div>
                Bottom right
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Slider
                  className="w-full grow"
                  value={[borderBottomRightRadius ?? 0]}
                  min={0}
                  max={400}
                  step={0.1}
                  onValueChange={(value) => {
                    onChange({
                      borderBottomRightRadius: value[0] ?? 0,
                    });
                  }}
                />
                <div>
                  <Input
                    className="w-20"
                    type="number"
                    value={borderBottomRightRadius ?? 0}
                    onChange={(e) => {
                      onChange({
                        borderBottomRightRadius: parseInt(
                          e.currentTarget.value ?? 0
                        ),
                      });
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
