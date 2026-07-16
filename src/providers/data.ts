import {BaseRecord, DataProvider, GetListParams, GetListResponse} from "@refinedev/core";
import {mockSubjects} from "@/mockData.ts";


export const dataProvider: DataProvider = {
    getList: async <TData extends BaseRecord = BaseRecord>({resource}: GetListParams):
        Promise<GetListResponse<TData>> => {
        if (resource !== 'subjects') {
            return {data: [] as TData[], total: 0};
        }
        return {
            data: mockSubjects as unknown as TData[] ,
            total: mockSubjects.length,
        }
    },

    getOne: async () => {
        throw new Error('This Function is not present in Mock')
    },
    create: async () => {
        throw new Error('This Function is not present in Mock')
    },
    update: async () => {
        throw new Error('This Function is not present in Mock')
    },
    deleteOne: async () => {
        throw new Error('This Function is not present in Mock')
    },

    getApiUrl: () => '',
}
