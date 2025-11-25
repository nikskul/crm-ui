import { ServerConfig } from '$lib/config/Config';

const prefix = ServerConfig.url + "/customer";

export const CustomerAPI = {
    base: prefix,
    search: prefix + "/search",
    changeName: prefix + "/change-full-name",
    addSpend: prefix + "/add-spend"
}