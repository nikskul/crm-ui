export class CustomerSearchParams {
    filter: {
        name?: string;
        phone?: string;
        spent?: number;
    } = {};
    key: number = 0;
    limit: number = 10;
    sorting: Record<string, "ASC" | "DESC"> = {"id": "ASC"};
}

export class Customer {
    id!: number;
    fullName!: string;
    phone!: string;
    spent!: number;
}

export class CustomerRequest {
    id!: number;
    fullName?: string;
    phone?: string;
}

export class SpendRequest {
    customerId!: number;
    value!: number;
}