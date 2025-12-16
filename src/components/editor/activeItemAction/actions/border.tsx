import { BsBorderWidth } from "react-icons/bs";
import { IoReorderTwoSharp } from "react-icons/io5";
import { TbLineDashed } from "react-icons/tb";
import { TfiLayoutLineSolid } from "react-icons/tfi";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Slider } from "~/components/ui/slider";
import { Clickable } from "../../common/clickable";
import { RandomColorPicker } from "../../common/randomColorPicker";
import type { TemplateStyle } from "../../schema";

type BorderActionProps = {
  borderTopWidth?: TemplateStyle["border_t_w"];
  borderBottomWidth?: TemplateStyle["border_b_w"];
  borderLeftWidth?: TemplateStyle["border_l_w"];
  borderRightWidth?: TemplateStyle["border_r_w"];
  borderTopColor?: TemplateStyle["border_t_c"];
  borderBottomColor?: TemplateStyle["border_b_c"];
  borderLeftColor?: TemplateStyle["border_l_c"];
  borderRightColor?: TemplateStyle["border_r_c"];
  borderTopStyle?: TemplateStyle["borderTopStyle"];
  borderBottomStyle?: TemplateStyle["borderBottomStyle"];
  borderLeftStyle?: TemplateStyle["borderLeftStyle"];
  borderRightStyle?: TemplateStyle["borderRightStyle"];

  onChange: (props: {
    border_t_w?: TemplateStyle["border_t_w"];
    border_b_w?: TemplateStyle["border_b_w"];
    border_l_w?: TemplateStyle["border_l_w"];
    border_r_w?: TemplateStyle["border_r_w"];
    border_t_c?: TemplateStyle["border_t_c"];
    border_b_c?: TemplateStyle["border_b_c"];
    border_l_c?: TemplateStyle["border_l_c"];
    border_r_c?: TemplateStyle["border_r_c"];
    borderTopStyle?: TemplateStyle["borderTopStyle"];
    borderBottomStyle?: TemplateStyle["borderBottomStyle"];
    borderLeftStyle?: TemplateStyle["borderLeftStyle"];
    borderRightStyle?: TemplateStyle["borderRightStyle"];
  }) => void;
};

export const BorderAction = ({
  borderTopWidth,
  borderBottomWidth,
  borderLeftWidth,
  borderRightWidth,
  borderTopColor,
  borderBottomColor,
  borderLeftColor,
  borderRightColor,
  borderTopStyle,
  borderBottomStyle,
  borderLeftStyle,
  borderRightStyle,
  onChange,
}: BorderActionProps) => {
  return (
    <div>
      <Popover>
        <PopoverTrigger asChild>
          <div>
            <Clickable>
              <BsBorderWidth size={20} />
            </Clickable>
          </div>
        </PopoverTrigger>
        <PopoverContent align="start" className="mt-4">
          <div className="flex flex-col gap-4">
            <div>
              <div>Top</div>
              <div className="flex items-center gap-2 mt-2">
                <div>
                  <Clickable
                    onClick={() => {
                      borderTopStyle === "dotted"
                        ? onChange({
                            borderTopStyle: "solid",
                          })
                        : borderTopStyle === "double"
                        ? onChange({
                            borderTopStyle: "dotted",
                          })
                        : onChange({
                            borderTopStyle: "double",
                          });
                    }}
                  >
                    {borderTopStyle === "dotted" ? (
                      <TbLineDashed />
                    ) : borderTopStyle === "double" ? (
                      <IoReorderTwoSharp />
                    ) : (
                      <TfiLayoutLineSolid />
                    )}
                  </Clickable>
                </div>
                <div className="flex-grow">
                  <Slider
                    value={[borderTopWidth ?? 0]}
                    min={0}
                    max={15}
                    step={0.1}
                    onValueChange={(value) => {
                      onChange({
                        border_t_w: value[0] ?? 0,
                      });
                    }}
                  />
                </div>
                <RandomColorPicker
                  width={20}
                  height={20}
                  background={borderTopColor}
                  onChange={(color) => {
                    onChange({
                      border_t_c: color,
                    });
                  }}
                />
              </div>
            </div>

            <div>
              <div>Left</div>
              <div className="flex items-center gap-2 mt-2">
                <div>
                  <Clickable
                    onClick={() => {
                      borderLeftStyle === "dotted"
                        ? onChange({
                            borderLeftStyle: "solid",
                          })
                        : borderLeftStyle === "double"
                        ? onChange({
                            borderLeftStyle: "dotted",
                          })
                        : onChange({
                            borderLeftStyle: "double",
                          });
                    }}
                  >
                    {borderLeftStyle === "dotted" ? (
                      <TbLineDashed />
                    ) : borderLeftStyle === "double" ? (
                      <IoReorderTwoSharp />
                    ) : (
                      <TfiLayoutLineSolid />
                    )}
                  </Clickable>
                </div>
                <div className="flex-grow">
                  <Slider
                    value={[borderLeftWidth ?? 0]}
                    min={0}
                    max={15}
                    step={0.1}
                    onValueChange={(value) => {
                      onChange({
                        border_l_w: value[0] ?? 0,
                      });
                    }}
                  />
                </div>
                <RandomColorPicker
                  width={20}
                  height={20}
                  background={borderLeftColor}
                  onChange={(color) => {
                    onChange({
                      border_l_c: color,
                    });
                  }}
                />
              </div>
            </div>

            <div>
              <div>Right</div>
              <div className="flex items-center gap-2 mt-4">
                <div>
                  <Clickable
                    onClick={() => {
                      borderRightStyle === "dotted"
                        ? onChange({
                            borderRightStyle: "solid",
                          })
                        : borderRightStyle === "double"
                        ? onChange({
                            borderRightStyle: "dotted",
                          })
                        : onChange({
                            borderRightStyle: "double",
                          });
                    }}
                  >
                    {borderRightStyle === "dotted" ? (
                      <TbLineDashed />
                    ) : borderRightStyle === "double" ? (
                      <IoReorderTwoSharp />
                    ) : (
                      <TfiLayoutLineSolid />
                    )}
                  </Clickable>
                </div>
                <div className="flex-grow">
                  <Slider
                    value={[borderRightWidth ?? 0]}
                    min={0}
                    max={15}
                    step={0.1}
                    onValueChange={(value) => {
                      onChange({
                        border_r_w: value[0] ?? 0,
                      });
                    }}
                  />
                </div>
                <RandomColorPicker
                  width={20}
                  height={20}
                  background={borderRightColor}
                  onChange={(color) => {
                    onChange({
                      border_r_c: color,
                    });
                  }}
                />
              </div>
            </div>

            <div>
              <div>Bottom</div>
              <div className="flex items-center gap-2 mt-4">
                <div>
                  <Clickable
                    onClick={() => {
                      borderBottomStyle === "dotted"
                        ? onChange({
                            borderBottomStyle: "solid",
                          })
                        : borderBottomStyle === "double"
                        ? onChange({
                            borderBottomStyle: "dotted",
                          })
                        : onChange({
                            borderBottomStyle: "double",
                          });
                    }}
                  >
                    {borderBottomStyle === "dotted" ? (
                      <TbLineDashed />
                    ) : borderBottomStyle === "double" ? (
                      <IoReorderTwoSharp />
                    ) : (
                      <TfiLayoutLineSolid />
                    )}
                  </Clickable>
                </div>
                <div className="flex-grow">
                  <Slider
                    value={[borderBottomWidth ?? 0]}
                    min={0}
                    max={15}
                    step={0.1}
                    onValueChange={(value) => {
                      onChange({
                        border_b_w: value[0] ?? 0,
                      });
                    }}
                  />
                </div>
                <RandomColorPicker
                  width={20}
                  height={20}
                  background={borderBottomColor}
                  onChange={(color) => {
                    onChange({
                      border_b_c: color,
                    });
                  }}
                />
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
