export class CustomerFilter {
    name: string | undefined;
    phone: string | undefined;
    spent: number | undefined;
}

export class CustomerSearchParams {
    filter: CustomerFilter;
    key: number;
    limit: number;
    sorting: {};

    constructor() {
        this.filter = new CustomerFilter();
        this.key = 0;
        this.limit = 10;
        this.sorting = {
            "id": "ACK"
        }
    }
}

export class Customer {
    id!: number;
    fullName!: string;
    phone!: string;
    spent!: number;
}

export class SpendRequest {
    customerId!: number;
    spend!: number;
}