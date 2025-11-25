export type CustomerSearchParams = {
    filter: {
        id: number,
        name: String,
        phone: String,
        spent: number,
    }
    key: number,
    limit: number,
    sorting: {}
};

export type Customer = {
    fullName: String,
    phone: String,
    spent: number
}