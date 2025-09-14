import axios from "axios";
export interface Address {
    _id: string,
    user: string,
    street: string,
    city: string,
    state: string,
    phoneNumber: string,
    postalCode: string,
    country: string,
    type: string
}

export interface AddressForm {

    type: string,
    user: string,
    street: string,
    city: string,
    state: string,
    phoneNumber: string,
    postalCode: string,
    country: string

}
export const addAddress = async (address: AddressForm) => {
    try {
        const res = await axios.post("/address", address)
        return res.data
    } catch (error: any) {
        throw error.response.data
    }
}
export const fetchAddressByUserId = async (id: string) => {
    try {
        const res = await axios.get(`/address/user/${id}`)
        return res.data
    } catch (error: any) {
        throw error.response.data
    }
}
export const updateAddressById = async (update: Address) => {
    try {
        const res = await axios.patch(`/address/${update._id}`, update)
        return res.data
    } catch (error: any) {
        throw error.response.data
    }
}
export const deleteAddressById = async (id: string) => {
    try {
        const res = await axios.delete(`/address/${id}`)
        return res.data
    } catch (error: any) {
        throw error.response.data
    }
}