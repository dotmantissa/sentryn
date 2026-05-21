declare module "next" {
  export type Metadata = {
    title?: string;
    description?: string;
  };
}

declare module "next/link" {
  import * as React from "react";

  type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

  export default function Link(props: React.PropsWithChildren<LinkProps>): React.JSX.Element;
}
