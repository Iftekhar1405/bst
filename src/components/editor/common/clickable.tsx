import clsx from "clsx";
import type { HTMLAttributes, PropsWithChildren } from "react";

export type ClickableProps = {
  active?: boolean;
} & HTMLAttributes<HTMLDivElement> &
  PropsWithChildren;

export const Clickable = ({ children, active, ...rest }: ClickableProps) => {
  return (
    <div
      {...rest}
      className={clsx(
        `cursor-pointer p-1 rounded-md hover:bg-gray-100 ${
          rest.className ?? ""
        }`,
        {
          "text-blue-600 bg-blue-100": active,
        }
      )}
    >
      {children}
    </div>
  );
};
