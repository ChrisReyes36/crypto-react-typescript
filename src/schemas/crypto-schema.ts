import z from "zod";

export const CurrencySchema = z.object({
  code: z.string(),
  name: z.string(),
});

export const CryptoCurrencyResponseSchema = z.object({
  ID: z.number(),
  SYMBOL: z.string(),
  NAME: z.string(),
  LOGO_URL: z.string(),
});

export const CryptoCurrenciesResponseSchema = z.array(
  CryptoCurrencyResponseSchema,
);

export const CryptoResponseSchema = z.object({
  Data: z.object({
    LIST: CryptoCurrenciesResponseSchema,
  }),
});

export const PairSchema = z.object({
  currency: z.string(),
  cryptocurrency: z.string(),
});

export const CryptoPriceSchema = z.object({
  IMAGEURL: z.string(),
  PRICE: z.string(),
  HIGHDAY: z.string(),
  LOWDAY: z.string(),
  CHANGEPCT24HOUR: z.string(),
  LASTUPDATE: z.string(),
});
