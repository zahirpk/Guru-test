export type CardProps = {
  title?: string;
  description?: string;
  course?: string;
  tags: string[];
  btn?: string;
  isShow?: boolean;
  paraShow?: boolean;
  image?: string;
  height?: string;
  width?: string;
};

export type tagPropsType = {
  tagText?: string;
};

export type btnPropsType = {
  btnName?: string;
};

export type PortFolioCard = {
  title: string;
};
/* Responsive Card  */
export type OpenProps= {
  title?: string;
  height?: {
    sm: string;
    md: string;
    lg: string;
  };
  width?: {
    sm: string;
    md: string;
    lg: string;
  };
  image?: {
    sm: string;
    md: string;
    lg: string;
  };

  rowSpan?: string;
}

export type SVGProps= {
  title?: string;
  height?: string;
  width?: string;
  rounded?:string;
  paraGraph?:string;
  image?:string;
}