import { defineStore } from "pinia";
export type Geo = {
  lat: string
  lng: string
}

export type Address = {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: Geo
}

export type Company = {
  name: string
  catchPhrase: string
  bs: string
}
export type User = {
  id: number
  name: string
  username:string
  email: string
  address:Address
  phone:string
  website:string
  company:Company
}
export  const useUserStore=defineStore('userStore',{
    state:()=>({
        users:[] as User[]
    }),
   actions:{
    set_user(data:User[]){
        this.users=data;
    }
   }
})