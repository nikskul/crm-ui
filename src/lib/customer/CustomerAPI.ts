import { ServerConfig } from '$lib/config/Config';
import {
    type Customer,
    CustomerSearchParams
} from '$lib/customer/CustomerType';

const prefix = ServerConfig.url + "/customer";

export const CustomerAPI = {
    base: prefix,
    search: prefix + "/search",
    changeName: prefix + "/change-full-name",
    addSpend: prefix + "/add-spend"
}

export async function getCustomers(params: CustomerSearchParams): Promise<Customer[]>{
    return await fetch(
        CustomerAPI.search,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(params)
        }
    ).then(res => res.json()
    ).catch(() => {
        return [
            {
                id: 1,
                fullName: "Ivanov Ivan Ivanovich",
                phone: "+79008001020",
                spent: 15000.00
            },
            {
                id: 2,
                fullName: "Tavrov petr",
                phone: "+79018001020",
                spent: 15000.00
            },
            {
                id: 3,
                fullName: "Natalya",
                phone: "+79028001020",
                spent: 99874662.00
            }
        ]
    });
}