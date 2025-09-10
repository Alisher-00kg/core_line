// assets/index.ts
import { FC, SVGProps } from "react";
import MainCardImage from "./images/card-image.png";

import BurgerMenu from "./icons/hamburger bar - mobile navigation.svg?react";
import Close from "./icons/x-close.svg?react";
import NewsApi from "./icons/news-api.svg?react";
import Loading from "./icons/loading.svg?react";

type IconComponent = FC<SVGProps<SVGSVGElement>>;

export { MainCardImage };

export const Icons: Record<string, IconComponent> = {
  BurgerMenu: BurgerMenu as IconComponent,
  Close: Close as IconComponent,
  NewsApi: NewsApi as IconComponent,
  Loading: Loading as IconComponent,
};
