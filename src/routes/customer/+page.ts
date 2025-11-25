import type { PageLoad } from './$types';
import type { Customer } from '$lib/customer/CustomerType';
import { CustomerAPI } from '$lib/customer/CustomerAPI';

export const load: PageLoad = async ({fetch}) => {

    const res = await fetch(
        CustomerAPI.search,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                filter: {},
                key: 0,
                limit: 10,
                sorting: {}
            })
        }
    );

    const customerList: Customer[] = await res.json();

    return { customerList };
}