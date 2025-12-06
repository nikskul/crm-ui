import {
    Customer,
    CustomerUpdateRequest,
    type CustomerSearchParams, SpendRequest, CustomerCreateRequest
} from '$lib/customer/CustomerType';
import { ServerConfig } from '$lib/config/Config';

// Exported API
export const customerApi = {
    findAll: (params: CustomerSearchParams) => findAll(params),
    create: (customer: CustomerCreateRequest) => create(customer),
    update: (customer: CustomerUpdateRequest) => update(customer),
    changeName: (customer: CustomerUpdateRequest) => changeName(customer),
    addSpend: (request: SpendRequest) => addSpend(request),
}

const prefix = ServerConfig.url + "/customer";
const url = {
    customer: prefix,
    search: prefix + "/search",
    changeName: prefix + "/change-full-name",
    changePhone: prefix + "/change-phone",
    addSpend: prefix + "/add-spend"
}

enum Method {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    PATCH = "PATCH",
    DELETE = "DELETE"
}

class OperationResult {
    status!: string
    message?: string
}

class CreateOperationResult extends OperationResult {
    id?: number
}

const defaultHeaders = {
    "Content-Type": "application/json; charset=UTF-8"
}

async function findAll(params: CustomerSearchParams): Promise<Customer[]> {
    try {
        let res = await fetch(
            url.search,
            {
                method: Method.POST,
                headers: defaultHeaders,
                body: JSON.stringify(params),
            }
        )

        if (!res.ok) {
            alert("Не удалось получить список с сервера!"
                + "\nСтатус: " + res.status
                + "\nДетали: " + res.statusText
            )
            return onSearchError();
        }

        return res.json();
    } catch (e: Error | any) {
        return onSearchError()
    }
}

async function create(customer: CustomerCreateRequest): Promise<CreateOperationResult> {
    try {
        let res = await fetch(
            url.customer,
            {
                method: Method.POST,
                headers: defaultHeaders,
                body: JSON.stringify(customer)
            }
        )

        if (!res.ok) {
            alert("Ошибка запроса на сервер!"
                + "\nСтатус: " + res.status
                + "\nДетали: " + res.statusText
            )
            return {
                status: res.status.toString(),
                message: res.statusText,
            }
        }

        return res.json()
    } catch (e: Error | any) {
        return {
            status: "ERROR",
            message: e.message,
        }
    }
}

async function changeName(customer: CustomerUpdateRequest): Promise<OperationResult> {
    try {
        let res = await fetch(
            url.changeName,
            {
                method: Method.PATCH,
                headers: defaultHeaders,
                body: JSON.stringify(customer),
            }
        )

        if (!res.ok) {
            return makeErrorOperationResult(res);
        }

        return await res.json();
    } catch (e: Error | any) {
        return {
            status: "ERROR",
            message: e.string,
        }
    }
}

async function update(customer: CustomerUpdateRequest): Promise<OperationResult> {
    try {
        let res = await fetch(
            url.customer,
            {
                method: Method.PUT,
                headers: defaultHeaders,
                body: JSON.stringify(customer),
            }
        )

        if (!res.ok) {
            return makeErrorOperationResult(res);
        }

        return await res.json();
    } catch (e: Error | any) {
        return {
            status: "ERROR",
            message: e.string,
        }
    }
}

async function addSpend(request: SpendRequest): Promise<OperationResult> {
    try {
        let res = await fetch(
            url.addSpend,
            {
                method: Method.POST,
                headers: defaultHeaders,
                body: JSON.stringify(request),
            }
        )

        if (!res.ok) {
            return makeErrorOperationResult(res);
        }

        return res.json();
    } catch (e: Error | any) {
        return {
            status: "ERROR",
            message: e.message,
        }
    }
}

function onSearchError(): Customer[] {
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
    ];
}

function makeErrorOperationResult(res: Response): OperationResult {
    return {
        status: res.status.toString(),
        message: res.statusText,
    };
}