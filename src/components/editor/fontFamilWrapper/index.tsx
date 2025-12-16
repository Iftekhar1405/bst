import { useEffect } from "react";

export const FontFamilyWrapper = ({
  fonts,
  children,
}: {
  fonts: { name: string; url: string }[];
  children: React.ReactNode;
}) => {
  useEffect(() => {
    if (fonts?.length > 0) {
      fonts.forEach(({ name, url }) => {
        const font_name = new FontFace(name, `url(${url})`);
        (async () => {
          document.fonts.add(font_name);
          await font_name.load();
        })();
      });

      return () =>
        fonts.forEach(({ name, url }) => {
          const font_name = new FontFace(name, `url(${url})`);
          document.fonts.delete(font_name);
        });
    }
  }, [fonts]);

  return children;
};
