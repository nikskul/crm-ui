export const currencyFormat = new Intl.NumberFormat('ru-RU', {
    currency: "RUB",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
})

export const phoneFormat = (phone: string | undefined) => {
    if (!phone) {
        return phone;
    }
    return phone.replace(/(\d)(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 ($2) $3 $4 $5')
}