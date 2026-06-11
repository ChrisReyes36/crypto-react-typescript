import axios from "axios";
import {
  CryptoPriceSchema,
  CryptoResponseSchema,
} from "../schemas/crypto-schema";
import type { Pair } from "../types";

export async function getCryptos() {
  const URL = "https://data-api.coindesk.com/asset/v1/top/list";
  const { data } = await axios(URL, {
    params: { page: 1, page_size: 20, api_key: import.meta.env.VITE_API_KEY },
  });
  const result = CryptoResponseSchema.safeParse(data);
  if (result.success) {
    return result.data.Data.LIST;
  }
}

export async function fetchCurrencyCryptoPrice(pair: Pair) {
  const URL = "https://min-api.cryptocompare.com/data/pricemultifull";
  const {
    data: { DISPLAY },
  } = await axios(URL, {
    params: {
      fsyms: pair.cryptocurrency,
      tsyms: pair.currency,
    },
  });
  const result = CryptoPriceSchema.safeParse(
    DISPLAY[pair.cryptocurrency][pair.currency],
  );
  if (result.success) {
    return result.data;
  }
}
