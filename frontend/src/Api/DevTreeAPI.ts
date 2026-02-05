import { isAxiosError } from "axios";
import { api } from "../Config/Axios";
import type {  ProfileForm, User } from "../Views/types/ElementsRegister";
import type { UpdateProfileResponse } from "../Views/types/ElementsLogin";

export async function getUser(){

    try {
        const { data } = await api.get<User>('/user', )
        return data
    } catch (error: any){
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}

export async function updateProfile(formData: ProfileForm){

    try {
        const { data } = await api.patch<UpdateProfileResponse>('/user', formData)
        return data
    } catch (error: any){
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}


export async function uploadeImage(file: File) {

    let formData = new FormData()
    formData.append('file', file)
    try {
        // Tipado para sacar directamente "image" de data. Destructuring
        const {data: {image}}: {data: {image: string}} = await api.post('/user/image', formData)
        return image
        
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}