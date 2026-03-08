export type NativeName = {
  official: string;
  common: string;
};

export type Currency = {
  name: string;
  symbol: string;
};

export type Paises = {
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  flag: string;
  name: {
    common: string;
    official: string;
    nativeName?: Record<string, NativeName>;
  };
  region: string;
  subregion?: string;
  capital?: string[];
  population?: number;
  area?: number;
  languages?: Record<string, string>;
  currencies?: Record<string, Currency>;
};