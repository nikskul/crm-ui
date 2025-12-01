import { error, type Load } from '@sveltejs/kit';
import { customerApi } from '$lib/customer/NewCustomerAPI';
import {
    Customer,
    type CustomerSearchParams
} from '$lib/customer/CustomerType';

export const load: Load = async () => {
    let PAGE_SIZE = 10
    let searchParams: CustomerSearchParams = {
        filter: {},
        key: 0,
        limit: PAGE_SIZE,
        sorting: {
            "id": "ASC"
        }
    }

    const customerList = await customerApi.findAll(searchParams)
    let nextPage: Customer[] = []
    if (customerList.length == PAGE_SIZE) {
        searchParams.key = customerList[customerList.length-1].id
        nextPage = await customerApi.findAll(searchParams)
    }
    let nextPageHaveElements = nextPage && nextPage.length > 0

    if (customerList) {
        return { customerList, nextPageHaveElements };
    }

    error(404, 'Not found');
};