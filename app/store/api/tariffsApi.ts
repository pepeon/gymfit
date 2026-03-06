import { nanoid } from 'nanoid';
import { Tariff } from '@/app/components/TariffCard';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export type TaiffDisount = Tariff & {discount: number, localId: string};

export const tariffsApi = createApi({
  reducerPath: 'tariffsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://t-core.fit-hub.pro/',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  }),
  endpoints: (builder) => ({
    getTariffs: builder.query<TaiffDisount[], void>({
      query: () => 'Test/GetTariffs',
      transformResponse: (response: unknown) => {
        let data: Tariff[] = [];
        if (typeof response === 'string') {
          try {
            data = JSON.parse(response);
          } catch (e) {
            console.error('Failed to parse response:', e);
            data = [];
          }
        }
        return data.map(item => ({
          ...item,
          // сервер возвращает дубли id
          localId: nanoid(),
          discount: Math.ceil((1 - item.price / item.full_price) * 100)
        })) as TaiffDisount[];
      },
    }),
  }),
});

export const { useGetTariffsQuery } = tariffsApi;