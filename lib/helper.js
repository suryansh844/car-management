
export const serializeCarData = (car , wishlisted = false) => {
    return {
        ...car ,
        price  : car.price ? parseFloat(car.price.toString()) : 0,
        createdAt : car.createdAt?.toString(),
        updatedAt : car.updatedAt?.toString(),
        wishlisted : wishlisted
    }
}
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
        style : "currency",
        currency : "USD"
    }).format(amount);
}