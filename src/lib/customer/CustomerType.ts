export class CustomerSearchParams {
    filter: {
        name?: string;
        phone?: string;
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

export class CustomerUpdateRequest {
    id!: number;
    fullName?: string;
    phone?: string;
}

export class CustomerCreateRequest {
    fullName?: string;
    phone?: string;
    spent?: number;
}

export class SpendRequest {
    customerId!: number;
    value!: number;
}