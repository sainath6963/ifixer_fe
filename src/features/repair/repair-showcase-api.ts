import { baseApi } from '@/app/api/base-api';

export interface RepairShowcaseService {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  imageMediaId?: string;
  imageUrl?: string;
  sortOrder: number;
  active?: boolean;
  version?: number;
}

export type SaveRepairShowcaseService = Pick<
  RepairShowcaseService,
  'title' | 'slug' | 'summary' | 'description' | 'sortOrder'
> & {
  imageMediaId: string | null;
  active: boolean;
  expectedVersion?: number;
};

export const repairShowcaseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    repairShowcase: builder.query<{ items: RepairShowcaseService[] }, boolean>({
      query: (admin) => `${admin ? 'admin/' : ''}repair/showcase-services`,
      providesTags: ['RepairShowcase'],
    }),
    saveRepairShowcase: builder.mutation<
      RepairShowcaseService,
      { id?: string; body: SaveRepairShowcaseService }
    >({
      query: ({ id, body }) => ({
        url: `admin/repair/showcase-services${id ? `/${id}` : ''}`,
        method: id ? 'PATCH' : 'POST',
        body,
      }),
      invalidatesTags: ['RepairShowcase'],
    }),
  }),
});

export const { useRepairShowcaseQuery, useSaveRepairShowcaseMutation } = repairShowcaseApi;
