import type{User} from '~/stores/userStore'
export const useUser=()=>{
    const userStore=useUserStore()

    const fetchUsers=async()=>{
        const  {data}=await useFetch<User[]>( 'https://jsonplaceholder.typicode.com/users')
        if(data.value){
            userStore.set_user(data.value);
        }

    }
    return {fetchUsers};
}